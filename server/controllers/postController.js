import pool from '../config/db.js';
import { uploadFromBuffer } from '../utils/cloudinary.js';

// Get all posts (Public)
// Get all posts (Public)
// Get all posts (Public)
export const getPosts = async (req, res) => {
    try {
        const category = req.query.category; // Filter by category if provided
        let query = `
            SELECT p.*, u.full_name as author_name 
            FROM posts p 
            LEFT JOIN users u ON p.author_id = u.id 
            WHERE p.published_at <= NOW() 
        `;
        const params = [];

        if (category && ['aktualnosci', 'galeria'].includes(category)) {
            query += ' AND category = ?';
            params.push(category);
        }

        // Default sort is DESC (newest first)
        // For 'galeria', we might want ASC (oldest/sequential first) or DESC.
        // User requested "galeria pokazuje posty w odwrotnej kolejności", implying they want ASC 
        // if they are numbered sequentially like "Wizja Artystyczna #1", "#2"...
        if (category === 'galeria') {
            query += ' ORDER BY p.published_at ASC';
        } else {
            query += ' ORDER BY p.published_at DESC';
        }

        const [posts] = await pool.query(query, params);

        // Attach photos to each post
        // Note: In a larger app, we would optimize this to avoid N+1 queries
        for (const post of posts) {
            const [photos] = await pool.query('SELECT * FROM photos WHERE post_id = ?', [post.id]);
            post.images = photos;
        }

        res.json(posts);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Get single post
export const getPost = async (req, res) => {
    try {
        const [posts] = await pool.query(`
            SELECT p.*, u.full_name as author_name 
            FROM posts p 
            LEFT JOIN users u ON p.author_id = u.id 
            WHERE (p.id = ? OR p.slug = ?) AND p.published_at <= NOW()
        `, [req.params.id, req.params.id]);

        if (posts.length === 0) return res.status(404).json({ message: 'Post not found' });

        const post = posts[0];

        // Fetch photos
        const [photos] = await pool.query('SELECT * FROM photos WHERE post_id = ?', [post.id]);
        post.images = photos;

        res.json(post);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Create Post
export const createPost = async (req, res) => {
    const { title, content, excerpt, category, publishedAt } = req.body;
    let featuredImage = req.body.featuredImage;

    // Handle files
    // req.files is now an object: { featuredImageFile: [file], galleryImages: [file, file] }
    console.log('CreatePost Request Body:', req.body);
    console.log('CreatePost Files:', req.files); // DEBUG LOG

    if (req.files && req.files['featuredImageFile']) {
        const result = await uploadFromBuffer(req.files['featuredImageFile'][0].buffer, 'mdk5lab/posts');
        featuredImage = result.secure_url;
        console.log('Processed featuredImage:', featuredImage);
    }

    // Validate category
    if (!category || !['aktualnosci', 'galeria'].includes(category)) {
        return res.status(400).json({ message: 'Invalid category. Must be "aktualnosci" or "galeria"' });
    }

    const slug = title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '') + '-' + Date.now();
    const pubDate = publishedAt ? new Date(publishedAt) : new Date();

    try {
        const [result] = await pool.query(
            'INSERT INTO posts (title, slug, content, excerpt, featured_image, category, author_id, published_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [title, slug, content, excerpt, featuredImage, category, req.userId, pubDate]
        );
        const postId = result.insertId;

        // Handle gallery images
        if (req.files && req.files['galleryImages']) {
            const galleryFiles = req.files['galleryImages'];
            console.log(`Processing ${galleryFiles.length} gallery images...`);
            const photoPromises = galleryFiles.map(async (file) => {
                const result = await uploadFromBuffer(file.buffer, 'mdk5lab/posts_gallery');
                const url = result.secure_url;
                console.log(`Inserting photo: ${url}`);
                return pool.query('INSERT INTO photos (url, post_id) VALUES (?, ?)', [url, postId]);
            });
            await Promise.all(photoPromises);
        }

        const [currentPhotos] = await pool.query('SELECT url FROM photos WHERE post_id = ?', [postId]);
        const urls = currentPhotos.map(p => p.url);
        await pool.query('UPDATE posts SET gallery_images = ? WHERE id = ?', [JSON.stringify(urls), postId]);

        res.status(201).json({ message: 'Post created', id: postId, slug });
    } catch (error) {
        console.error('Error in createPost:', error);
        res.status(500).json({ message: 'Server error: ' + error.message });
    }
};

// Update Post
export const updatePost = async (req, res) => {
    const postId = req.params.id;
    const { title, content, excerpt, category, publishedAt } = req.body;
    let featuredImage = req.body.featuredImage;

    // Handle file upload
    if (req.files && req.files['featuredImageFile']) {
        const result = await uploadFromBuffer(req.files['featuredImageFile'][0].buffer, 'mdk5lab/posts');
        featuredImage = result.secure_url;
    }

    // Validate category if provided
    if (category && !['aktualnosci', 'galeria'].includes(category)) {
        return res.status(400).json({ message: 'Invalid category. Must be "aktualnosci" or "galeria"' });
    }

    // Check permissions
    try {
        const [rows] = await pool.query('SELECT author_id FROM posts WHERE id = ?', [postId]);
        if (rows.length === 0) return res.status(404).json({ message: 'Post not found' });

        const post = rows[0];
        const isAuthor = post.author_id == req.userId;
        const isHeadAdmin = (req.userRole === 'HEAD_ADMIN');

        // Fetch permissions but handle missing row
        const [perms] = await pool.query('SELECT * FROM user_permissions WHERE user_id = ?', [req.userId]);
        const p = perms[0] || {
            can_edit_own_posts: false,
            can_edit_others_posts: false,
            can_delete_own_posts: false,
            can_delete_others_posts: false
        };

        let canEdit = false;
        if (isHeadAdmin) {
            canEdit = true;
        } else if (isAuthor && p.can_edit_own_posts) {
            canEdit = true;
        } else if (!isAuthor && p.can_edit_others_posts) {
            canEdit = true;
        }

        if (!canEdit) {
            return res.status(403).json({ message: 'Permission denied to edit this post' });
        }

        // Build update query dynamically
        const updates = [];
        const values = [];

        if (title !== undefined) { updates.push('title = ?'); values.push(title); }
        if (content !== undefined) { updates.push('content = ?'); values.push(content); }
        if (excerpt !== undefined) { updates.push('excerpt = ?'); values.push(excerpt); }
        if (featuredImage !== undefined) { updates.push('featured_image = ?'); values.push(featuredImage); }
        if (category !== undefined) { updates.push('category = ?'); values.push(category); }
        if (publishedAt !== undefined) { updates.push('published_at = ?'); values.push(new Date(publishedAt)); }

        if (updates.length > 0) {
            await pool.query(
                `UPDATE posts SET ${updates.join(', ')} WHERE id = ?`,
                [...values, postId]
            );
        }

        // Handle gallery images appending
        if (req.files && req.files['galleryImages']) {
            const galleryFiles = req.files['galleryImages'];
            const photoPromises = galleryFiles.map(async (file) => {
                const result = await uploadFromBuffer(file.buffer, 'mdk5lab/posts_gallery');
                const url = result.secure_url;
                return pool.query('INSERT INTO photos (url, post_id) VALUES (?, ?)', [url, postId]);
            });
            await Promise.all(photoPromises);
        }

        const [currentPhotosUpdate] = await pool.query('SELECT url FROM photos WHERE post_id = ?', [postId]);
        const urlsUpdate = currentPhotosUpdate.map(p => p.url);
        await pool.query('UPDATE posts SET gallery_images = ? WHERE id = ?', [JSON.stringify(urlsUpdate), postId]);

        res.json({ message: 'Post updated' });

    } catch (error) {
        console.error('Error in updatePost:', error);
        res.status(500).json({ message: 'Server error: ' + error.message });
    }
};

// Delete Post
export const deletePost = async (req, res) => {
    const postId = req.params.id;

    try {
        const [rows] = await pool.query('SELECT author_id FROM posts WHERE id = ?', [postId]);
        if (rows.length === 0) return res.status(404).json({ message: 'Post not found' });

        const post = rows[0];
        const isAuthor = post.author_id == req.userId;
        const isHeadAdmin = req.userRole === 'HEAD_ADMIN';

        const [perms] = await pool.query('SELECT * FROM user_permissions WHERE user_id = ?', [req.userId]);
        const p = perms[0] || {};

        let canDelete = false;
        if (isHeadAdmin) {
            canDelete = true;
        } else if (isAuthor && p.can_delete_own_posts) {
            canDelete = true;
        } else if (!isAuthor && p.can_delete_others_posts) {
            canDelete = true;
        }

        if (!canDelete) {
            return res.status(403).json({ message: 'Permission denied to delete this post' });
        }

        await pool.query('DELETE FROM posts WHERE id = ?', [postId]);
        res.json({ message: 'Post deleted' });

    } catch (error) {
        console.error('Error in deletePost:', error);
        res.status(500).json({ message: 'Server error: ' + error.message });
    }
};


// Delete Post Image
export const deletePostImage = async (req, res) => {
    const { id, imageId } = req.params;

    try {
        // Check permissions
        const [posts] = await pool.query('SELECT author_id FROM posts WHERE id = ?', [id]);
        if (posts.length === 0) return res.status(404).json({ message: 'Post not found' });

        const post = posts[0];

        // Basic permission check (Head Admin or Author)
        const isAuthor = post.author_id == req.userId;
        const isHeadAdmin = req.userRole === 'HEAD_ADMIN';

        if (!isHeadAdmin && !isAuthor) {
            return res.status(403).json({ message: 'Permission denied to delete image' });
        }

        // Delete from photos table
        await pool.query('DELETE FROM photos WHERE id = ? AND post_id = ?', [imageId, id]);

        const [currentPhotosDel] = await pool.query('SELECT url FROM photos WHERE post_id = ?', [id]);
        const urlsDel = currentPhotosDel.map(p => p.url);
        await pool.query('UPDATE posts SET gallery_images = ? WHERE id = ?', [JSON.stringify(urlsDel), id]);

        res.json({ message: 'Image deleted' });
    } catch (error) {
        console.error('Error in deletePostImage:', error);
        res.status(500).json({ message: 'Server error: ' + error.message });
    }
};
