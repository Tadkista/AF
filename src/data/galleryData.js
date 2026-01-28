import postsData from './posts.json';
import authorsData from './authors.json';

// Create a map for quick author lookup
const authorsMap = new Map(authorsData.map(a => [a.id, a]));

export const galleryPosts = postsData.map(post => {
    const author = authorsMap.get(post.authorId);
    const authorName = author ? author.name : 'Unknown Artist';

    return {
        ...post,
        author: authorName,
        images: post.images.map(img => ({
            ...img,
            author: authorName // Inherit post author
        }))
    };
});
