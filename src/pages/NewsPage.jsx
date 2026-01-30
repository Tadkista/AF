import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';

const NewsPage = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/posts?category=aktualnosci');
                if (!response.ok) throw new Error('Failed to fetch news');
                const data = await response.json();
                setPosts(data);
            } catch (error) {
                console.error('Error fetching news:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, []);

    if (loading) return <div className="min-h-screen pt-32 text-center text-white">Ładowanie aktualności...</div>;

    return (
        <div className="min-h-screen bg-void-black text-silver-halide pt-12 md:pt-32 px-6 md:pl-32 pb-20">
            <h1 className="text-6xl font-display font-bold mb-16 tracking-tighter">AKTUALNOŚCI</h1>

            <div className="border-l border-safety-orange/50 pl-8 space-y-20 max-w-5xl">
                {posts.map((post) => (
                    <article key={post.id} className="group relative">
                        <Link to={`/aktualnosci/${post.slug}`} className="block">
                            <div className="flex flex-col md:flex-row gap-8 items-start">
                                {/* Text Content */}
                                <div className="flex-1 order-2 md:order-1">
                                    <div className="flex items-center gap-4 mb-3">
                                        <span className="font-mono text-safety-orange text-xs tracking-widest">{new Date(post.published_at).toLocaleDateString()}</span>
                                        <span className="h-px w-8 bg-white/20"></span>
                                        <span className="font-mono text-white/40 text-xs uppercase tracking-widest">{post.author_name || 'Redakcja'}</span>
                                    </div>

                                    <h2 className="text-4xl font-bold mb-6 group-hover:text-white text-gray-200 transition-colors leading-tight">
                                        {post.title}
                                    </h2>

                                    <p className="font-mono text-sm opacity-60 leading-relaxed mb-6 max-w-xl group-hover:opacity-80 transition-opacity">
                                        {post.excerpt}
                                    </p>

                                    <span className="inline-block text-xs font-bold uppercase tracking-widest border-b border-safety-orange pb-1 text-safety-orange">
                                        Czytaj dalej
                                    </span>
                                </div>

                                {/* Image Preview */}
                                {(post.featured_image || (post.images && post.images.length > 0)) && (
                                    <div className="order-1 md:order-2 w-full md:w-72 flex-shrink-0">
                                        <Link
                                            to={`/aktualnosci/${post.slug}?openViewer=true`}
                                            className="block relative aspect-[4/3] rounded-lg overflow-hidden bg-gray-900 shadow-xl group-hover:shadow-2xl transition-all duration-300 group-hover:-translate-y-1 ring-1 ring-white/10 group-hover:ring-white/30"
                                            onClick={(e) => e.stopPropagation()}
                                        >
                                            <img
                                                src={post.featured_image || post.images[0].url}
                                                alt={post.title}
                                                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105 filter grayscale hover:grayscale-0"
                                            />

                                            {/* Count Overlay if more than 1 image */}
                                            {post.images && post.images.length > 0 && (
                                                <div className="absolute inset-0 bg-black/40 hover:bg-black/20 transition-colors flex items-center justify-center pointer-events-none">
                                                    <div className="backdrop-blur-sm bg-black/60 px-4 py-2 rounded-full border border-white/20 flex items-center gap-2 hover:bg-safety-orange hover:border-safety-orange transition-all duration-300">
                                                        <span className="text-xs font-bold text-white uppercase tracking-wider">
                                                            Zobacz zdjęcia
                                                        </span>
                                                        <span className="bg-white text-black text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                                                            {post.images.length}
                                                        </span>
                                                    </div>
                                                </div>
                                            )}
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </Link>
                    </article>
                ))}
            </div>
            <Footer isDark={true} className="mt-20 border-white/20" />
        </div>
    );
};

export default NewsPage;
