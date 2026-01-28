import React from 'react';
import { Link } from 'react-router-dom';
import { galleryPosts } from '../data/galleryData';
import Footer from '../components/Footer';

const GalleryPage = () => {
    return (
        <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-4xl md:text-5xl font-bold mb-12 text-white tracking-tight border-b border-white/10 pb-6">
                    Galeria
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {galleryPosts.map((post) => (
                        <Link
                            to={`/galeria/${post.slug}`}
                            key={post.id}
                            className="group block relative bg-gray-900 rounded-xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-500 transform hover:-translate-y-2"
                        >
                            <div className="aspect-video w-full overflow-hidden">
                                <img
                                    src={post.coverImage}
                                    alt={post.title}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300" />
                            </div>

                            <div className="absolute bottom-0 left-0 w-full p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                                <span className="inline-block px-3 py-1 mb-3 text-xs font-semibold tracking-wider text-blue-300 uppercase bg-blue-500/10 rounded-full backdrop-blur-sm">
                                    {post.author}
                                </span>
                                <h2 className="text-2xl font-bold text-white mb-2 leading-tight group-hover:text-blue-300 transition-colors">
                                    {post.title}
                                </h2>
                                <div className="flex items-center text-gray-400 text-sm">
                                    <span>{post.date}</span>
                                    <span className="mx-2">•</span>
                                    <span>{post.images.length} zdjęć</span>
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
