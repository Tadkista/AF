import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';

const ManagePosts = () => {
    const [posts, setPosts] = useState([]);
    const [isEditing, setIsEditing] = useState(false);
    const [currentPost, setCurrentPost] = useState(null);
    const [activeCategory, setActiveCategory] = useState('all'); // Filter
    const [lastCategory, setLastCategory] = useState('aktualnosci'); // Track last specific category
    const { user, permissions } = useAuth();

    // Form state
    const [formData, setFormData] = useState({
        title: '',
        excerpt: '',
        content: '',
        featuredImage: '',
        featuredImageFile: null,
        galleryImages: [],
        category: 'aktualnosci',
        publishedAt: ''
    });

    useEffect(() => {
        fetchPosts();
    }, []);

    const fetchPosts = async () => {
        try {
            const res = await fetch('/api/posts');
            const data = await res.json();
            console.log('Fetched posts:', data);
            setPosts(data);
        } catch (error) {
            console.error('Error fetching posts:', error);
        }
    };

    const handleEdit = (post) => {
        setCurrentPost(post);
        // Format date for datetime-local input (YYYY-MM-DDThh:mm)
        let localISOTime = '';
        if (post.published_at) {
            const date = new Date(post.published_at);
            const offset = date.getTimezoneOffset() * 60000; // offset in milliseconds
            localISOTime = (new Date(date - offset)).toISOString().slice(0, 16);
        }

        setFormData({
            title: post.title,
            excerpt: post.excerpt || '',
            content: post.content || '',
            featuredImage: post.featured_image || '',
            featuredImageFile: null,
            galleryImages: [],
            category: post.category || 'aktualnosci',
            publishedAt: localISOTime
        });
        setIsEditing(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this post?')) return;

        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`/api/posts/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (res.ok) {
                fetchPosts();
            } else {
                alert('Failed to delete');
            }
        } catch (error) {
            console.error(error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem('token');
        const url = isEditing
            ? `/api/posts/${currentPost.id}`
            : '/api/posts';
        const method = isEditing ? 'PUT' : 'POST';

        const data = new FormData();
        data.append('title', formData.title);
        data.append('excerpt', formData.excerpt);
        data.append('content', formData.content);
        data.append('category', formData.category);

        if (formData.featuredImageFile) {
            data.append('featuredImageFile', formData.featuredImageFile);
        } else if (formData.featuredImage) {
            data.append('featuredImage', formData.featuredImage);
        }

        if (formData.publishedAt) {
            data.append('publishedAt', formData.publishedAt);
        }

        // Add gallery images
        if (formData.galleryImages && formData.galleryImages.length > 0) {
            formData.galleryImages.forEach(file => {
                data.append('galleryImages', file);
            });
        }

        try {
            const res = await fetch(url, {
                method,
                headers: {
                    'Authorization': `Bearer ${token}`
                    // Do not set Content-Type for FormData, browser sets it with boundary
                },
                body: data
            });

            if (res.ok) {
                setIsEditing(false);
                setCurrentPost(null);
                const resetCat = activeCategory !== 'all' ? activeCategory : lastCategory;
                setFormData({ title: '', excerpt: '', content: '', featuredImage: '', featuredImageFile: null, galleryImages: [], category: resetCat, publishedAt: '' });
                // Reset file input manually
                const fileInput = document.getElementById('fileInput');
                if (fileInput) fileInput.value = '';
                fetchPosts();
            } else {
                const err = await res.json();
                alert(err.message);
            }
        } catch (error) {
            console.error(error);
        }
    };

    // Check permissions helper
    const hasPermissionForPost = (post) => {
        if (!user) return false;
        if (user.role === 'HEAD_ADMIN') return true;

        const isAuthor = post.author_id === user.id;

        // Check strict permissions from DB object
        if (!permissions) return false;

        const canEdit = (isAuthor && permissions.can_edit_own_posts) || (!isAuthor && permissions.can_edit_others_posts);
        const canDelete = (isAuthor && permissions.can_delete_own_posts) || (!isAuthor && permissions.can_delete_others_posts);

        return canEdit || canDelete;
    };

    // Check permissions
    const canCreate = permissions?.can_create_posts || user?.role === 'HEAD_ADMIN';

    // Filter posts by permissions first
    const visiblePosts = posts.filter(hasPermissionForPost);

    // Filter posts by category
    const filteredPosts = activeCategory === 'all'
        ? visiblePosts
        : visiblePosts.filter(p => p.category === activeCategory);

    // Sort: Gallery ASC (oldest first), others DESC (newest first). 
    if (activeCategory === 'galeria') {
        filteredPosts.sort((a, b) => new Date(a.published_at) - new Date(b.published_at));
    } else if (activeCategory !== 'all') {
        filteredPosts.sort((a, b) => new Date(b.published_at) - new Date(a.published_at));
    }

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Manage Posts</h1>

            {/* Category Tabs */}
            <div className="flex space-x-2 mb-6">
                <button
                    onClick={() => setActiveCategory('all')}
                    className={`px-4 py-2 rounded ${activeCategory === 'all'
                        ? 'bg-white text-black font-bold'
                        : 'bg-neutral-800 text-white hover:bg-neutral-700'
                        }`}
                >
                    Wszystkie
                </button>
                <button
                    onClick={() => { setActiveCategory('aktualnosci'); setLastCategory('aktualnosci'); if (!isEditing) setFormData(prev => ({ ...prev, category: 'aktualnosci' })); }}
                    className={`px-4 py-2 rounded ${activeCategory === 'aktualnosci'
                        ? 'bg-white text-black font-bold'
                        : 'bg-neutral-800 text-white hover:bg-neutral-700'
                        }`}
                >
                    Aktualności
                </button>
                <button
                    onClick={() => { setActiveCategory('galeria'); setLastCategory('galeria'); if (!isEditing) setFormData(prev => ({ ...prev, category: 'galeria' })); }}
                    className={`px-4 py-2 rounded ${activeCategory === 'galeria'
                        ? 'bg-white text-black font-bold'
                        : 'bg-neutral-800 text-white hover:bg-neutral-700'
                        }`}
                >
                    Galeria
                </button>
            </div>

            {/* Form */}
            {(canCreate || isEditing) && (
                <div className="bg-neutral-800 p-6 rounded-lg mb-8 border border-neutral-700">
                    <h2 className="text-xl font-bold mb-4">{isEditing ? 'Edit Post' : 'Create New Post'}</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm mb-1">Title</label>
                            <input
                                type="text"
                                className="w-full bg-neutral-900 border border-neutral-600 rounded p-2 text-white"
                                value={formData.title}
                                onChange={e => setFormData({ ...formData, title: e.target.value })}
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm mb-1">Excerpt</label>
                            <textarea
                                className="w-full bg-neutral-900 border border-neutral-600 rounded p-2 text-white h-20"
                                value={formData.excerpt}
                                onChange={e => setFormData({ ...formData, excerpt: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm mb-1">Content</label>
                            <textarea
                                className="w-full bg-neutral-900 border border-neutral-600 rounded p-2 text-white h-40 font-mono"
                                value={formData.content}
                                onChange={e => setFormData({ ...formData, content: e.target.value })}
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm mb-1">Kategoria</label>
                            <select
                                className="w-full bg-neutral-900 border border-neutral-600 rounded p-2 text-white"
                                value={formData.category}
                                onChange={e => setFormData({ ...formData, category: e.target.value })}
                                required
                            >
                                <option value="aktualnosci">Aktualności</option>
                                <option value="galeria">Galeria</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm mb-1">Zdjęcie wyróżniające</label>

                            {/* Option 1: File Upload */}
                            <div className="mb-2">
                                <span className="text-xs text-neutral-400 block mb-1">Prześlij plik (zapisany w /img/gallery/)</span>
                                <input
                                    id="fileInput"
                                    type="file"
                                    accept="image/*"
                                    className="w-full bg-neutral-900 border border-neutral-600 rounded p-2 text-white"
                                    onChange={e => {
                                        const file = e.target.files[0];
                                        setFormData({
                                            ...formData,
                                            featuredImageFile: file,
                                            featuredImage: '' // clear text input if file selected
                                        });
                                    }}
                                />
                            </div>

                            {/* Option 2: External URL (Fallback) */}
                            <div>
                                <span className="text-xs text-neutral-400 block mb-1">Lub wklej link (jeśli zewnętrzne)</span>
                                <input
                                    type="text"
                                    placeholder="https://..."
                                    className="w-full bg-neutral-900 border border-neutral-600 rounded p-2 text-white"
                                    value={formData.featuredImage}
                                    onChange={e => setFormData({ ...formData, featuredImage: e.target.value, featuredImageFile: null })}
                                    disabled={!!formData.featuredImageFile}
                                />
                            </div>
                        </div>

                        {/* Gallery Images Upload */}
                        <div className="border-t border-neutral-700 pt-4 mt-4">
                            <label className="block text-sm mb-1 font-bold">Galeria Zdjęć</label>
                            <span className="text-xs text-neutral-400 block mb-2">Dodaj dodatkowe zdjęcia do tego posta (możesz dodawać partiami).</span>
                            <div className="flex items-center gap-2 mb-2">
                                <label className="cursor-pointer bg-neutral-700 hover:bg-neutral-600 text-white px-3 py-1 rounded text-sm transition-colors border border-neutral-600">
                                    <span>Wybierz pliki</span>
                                    <input
                                        id="galleryInput"
                                        type="file"
                                        multiple
                                        accept="image/*"
                                        className="hidden"
                                        onChange={e => {
                                            if (e.target.files && e.target.files.length > 0) {
                                                const newFiles = Array.from(e.target.files);
                                                setFormData(prev => ({
                                                    ...prev,
                                                    galleryImages: [...(prev.galleryImages || []), ...newFiles]
                                                }));
                                                e.target.value = ''; // Reset input so same files can be selected again if needed
                                            }
                                        }}
                                    />
                                </label>
                                <span className="text-xs text-neutral-500">
                                    {formData.galleryImages && formData.galleryImages.length > 0 ? `${formData.galleryImages.length} plików oczekuje na wysyłkę` : 'Brak wybranych plików'}
                                </span>
                            </div>

                            {/* Selected Files List */}
                            {formData.galleryImages && formData.galleryImages.length > 0 && (
                                <div className="space-y-1 max-h-40 overflow-y-auto bg-black/20 p-2 rounded border border-neutral-700">
                                    {Array.from(formData.galleryImages).map((file, idx) => (
                                        <div key={idx} className="flex justify-between items-center text-xs text-gray-300 bg-neutral-800 p-1.5 rounded">
                                            <span className="truncate max-w-[80%]">{file.name}</span>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setFormData(prev => ({
                                                        ...prev,
                                                        galleryImages: prev.galleryImages.filter((_, i) => i !== idx)
                                                    }));
                                                }}
                                                className="text-red-400 hover:text-red-300 font-bold px-2"
                                            >
                                                ✗
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Existing Images Management */}
                            {isEditing && currentPost && currentPost.images && currentPost.images.length > 0 && (
                                <div className="mt-4 border-t border-neutral-700 pt-2">
                                    <span className="text-xs text-neutral-400 block mb-2">Obecne zdjęcia w galerii ({currentPost.images.length}):</span>
                                    <div className="grid grid-cols-4 gap-2 max-h-60 overflow-y-auto pr-1">
                                        {currentPost.images.map((img) => (
                                            <div key={img.id} className="relative group aspect-square bg-black rounded overflow-hidden border border-neutral-700">
                                                <img src={img.url} alt="Gallery" className="w-full h-full object-cover opacity-75 group-hover:opacity-100 transition-opacity" />
                                                <button
                                                    type="button"
                                                    className="absolute top-1 right-1 bg-red-600/80 hover:bg-red-600 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                                    title="Usuń zdjęcie"
                                                    onClick={async () => {
                                                        if (!window.confirm('Czy na pewno chcesz usunąć to zdjęcie?')) return;
                                                        try {
                                                            const token = localStorage.getItem('token');
                                                            const res = await fetch(`/api/posts/${currentPost.id}/images/${img.id}`, {
                                                                method: 'DELETE',
                                                                headers: { 'Authorization': `Bearer ${token}` }
                                                            });
                                                            if (res.ok) {
                                                                setCurrentPost(prev => ({
                                                                    ...prev,
                                                                    images: prev.images.filter(i => i.id !== img.id)
                                                                }));
                                                                fetchPosts(); // Refund list in background
                                                            } else {
                                                                alert('Failed to delete image');
                                                            }
                                                        } catch (err) {
                                                            console.error(err);
                                                        }
                                                    }}
                                                >
                                                    <span className="text-xs font-bold block w-4 h-4 flex items-center justify-center">✕</span>
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm mb-1">Data publikacji</label>
                            <input
                                type="datetime-local"
                                className="w-full bg-neutral-900 border border-neutral-600 rounded p-2 text-white"
                                value={formData.publishedAt}
                                onChange={e => setFormData({ ...formData, publishedAt: e.target.value })}
                            />
                            <p className="text-xs text-neutral-400 mt-1">
                                Jeśli ustawisz datę w przyszłości, post pojawi się na stronie dopiero po tym czasie.
                            </p>
                        </div>
                        <div className="flex space-x-2">
                            <button type="submit" className="bg-white text-black px-4 py-2 rounded font-bold hover:bg-neutral-200">
                                {isEditing ? 'Update Post' : 'Create Post'}
                            </button>
                            {isEditing && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsEditing(false);
                                        setCurrentPost(null);
                                        const cat = activeCategory !== 'all' ? activeCategory : lastCategory;
                                        setFormData({ title: '', excerpt: '', content: '', featuredImage: '', featuredImageFile: null, galleryImages: [], category: cat, publishedAt: '' });
                                    }}
                                    className="bg-neutral-600 text-white px-4 py-2 rounded hover:bg-neutral-500"
                                >
                                    Cancel
                                </button>
                            )}
                        </div>
                    </form>
                </div>
            )}

            {/* List */}
            <div className="space-y-4">
                {filteredPosts.map(post => {
                    const isAuthor = post.author_id === user?.id;
                    const canEdit = hasPermissionForPost(post);
                    const canDelete = hasPermissionForPost(post); // Simplified permissions for UI logic, specific method checks exact perms

                    return (
                        <div key={post.id} className="bg-neutral-900 p-4 rounded border border-neutral-800 flex justify-between items-start">
                            <div>
                                <div className="flex items-center space-x-2">
                                    <h3 className="text-xl font-bold">{post.title}</h3>
                                    <span className={`text-xs px-2 py-0.5 rounded ${post.category === 'galeria'
                                        ? 'bg-purple-900 text-purple-200'
                                        : 'bg-blue-900 text-blue-200'
                                        }`}>
                                        {post.category === 'galeria' ? 'Galeria' : 'Aktualności'}
                                    </span>
                                </div>
                                <p className="text-neutral-400 text-sm">By {post.author_name} • {new Date(post.published_at || post.created_at).toLocaleDateString()}</p>
                            </div>
                            <div className="flex space-x-2">
                                {canEdit && (
                                    <button
                                        onClick={() => handleEdit(post)}
                                        className="text-blue-400 hover:text-blue-300 text-sm"
                                    >
                                        Edit
                                    </button>
                                )}
                                {canDelete && (
                                    <button
                                        onClick={() => handleDelete(post.id)}
                                        className="text-red-400 hover:text-red-300 text-sm"
                                    >
                                        Delete
                                    </button>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default ManagePosts;
