import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';

const GalleryPage = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/posts?category=galeria');
                if (!response.ok) throw new Error('Failed to fetch posts');
                const data = await response.json();
                setPosts(data);
            } catch (error) {
                console.error('Error fetching gallery posts:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, []);

    if (loading) {
        return <div className="min-h-screen pt-32 text-center text-white">Ładowanie galerii...</div>;
    }

    return (
        <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-4xl md:text-5xl font-bold mb-12 text-white tracking-tight border-b border-white/10 pb-6">
                    Galeria
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {posts.map((post) => (
                        <Link
                            to={`/galeria/${post.slug}`}
                            key={post.id}
                            className="group block relative bg-gray-900 rounded-xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-500 transform hover:-translate-y-2"
                        >
                            <div className="aspect-video w-full overflow-hidden">
                                {post.featured_image ? (
                                    <img
                                        src={post.featured_image}
                                        alt={post.title}
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
                                    />
                                ) : (
                                    <div className="w-full h-full bg-gray-800 flex items-center justify-center text-gray-500">
                                        No Image
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300" />
                            </div>

                            <div className="absolute bottom-0 left-0 w-full p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                                <span className="inline-block px-3 py-1 mb-3 text-xs font-semibold tracking-wider text-blue-300 uppercase bg-blue-500/10 rounded-full backdrop-blur-sm">
                                    {post.author_name || 'Autor nieznany'}
                                </span>
                                <h2 className="text-2xl font-bold text-white mb-2 leading-tight group-hover:text-blue-300 transition-colors">
                                    {post.title}
                                </h2>
                                <div className="flex items-center text-gray-400 text-sm">
                                    <span>{new Date(post.published_at).toLocaleDateString()}</span>
                                    <span className="mx-2">•</span>
                                    <span>{post.images ? post.images.length : 0} zdjęć</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>

            <Footer isDark={true} className="mt-20 max-w-7xl mx-auto" />
        </div>
    );
};

export default GalleryPage;
