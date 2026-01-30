import React, { useState, useEffect } from 'react';
import { useParams, Link, useSearchParams } from 'react-router-dom';
import { CaretLeft, CaretRight, X, ArrowLeft } from '@phosphor-icons/react';
import Footer from '../components/Footer';

const NewsDetailPage = () => {
    const { slug } = useParams();
    const [searchParams] = useSearchParams();
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedImageIndex, setSelectedImageIndex] = useState(null);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const response = await fetch(`http://localhost:5000/api/posts/${slug}`);
                if (!response.ok) {
                    if (response.status === 404) setPost(null);
                    throw new Error('Failed to fetch post');
                }
                const data = await response.json();
                setPost(data);
            } catch (error) {
                console.error('Error fetching post:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchPost();
    }, [slug]);

    useEffect(() => {
        if (!loading && post && searchParams.get('openViewer') === 'true' && post.images && post.images.length > 0) {
            setSelectedImageIndex(0);
        }
    }, [searchParams, post, loading]);

    // Lightbox logic
    const openLightbox = (index) => setSelectedImageIndex(index);
    const closeLightbox = () => setSelectedImageIndex(null);
    const nextImage = (e) => {
        e.stopPropagation();
        setSelectedImageIndex((prev) => (prev + 1) % post.images.length);
    };
    const prevImage = (e) => {
        e.stopPropagation();
        setSelectedImageIndex((prev) => (prev - 1 + post.images.length) % post.images.length);
    };

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (selectedImageIndex === null) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowRight') nextImage(e);
            if (e.key === 'ArrowLeft') prevImage(e);
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [selectedImageIndex]);

    if (loading) return <div className="min-h-screen pt-32 text-center text-white">Ładowanie...</div>;

    if (!post) {
        return (
            <div className="min-h-screen pt-32 px-6 flex flex-col items-center justify-center text-center bg-void-black text-white">
                <h2 className="text-3xl font-display font-bold mb-4">Nie znaleziono artykułu</h2>
                <Link to="/aktualnosci" className="text-safety-orange hover:underline">Wróć do aktualności</Link>
            </div>
        );
    }

    const currentImage = selectedImageIndex !== null ? post.images[selectedImageIndex] : null;

    return (
        <div className="min-h-screen bg-void-black text-silver-halide pt-12 md:pt-32 pb-20 px-6">
            <article className="max-w-4xl mx-auto">
                {/* Header */}
                <header className="mb-12 border-b border-white/10 pb-8">
                    <Link to="/aktualnosci" className="inline-flex items-center text-white/50 hover:text-safety-orange transition-colors mb-8 group">
                        <ArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform" />
                        Wróć do listy
                    </Link>

                    <div className="flex items-center gap-4 mb-6">
                        <span className="font-mono text-safety-orange tracking-widest">{new Date(post.published_at).toLocaleDateString()}</span>
                        <span className="h-px w-8 bg-white/20"></span>
                        <span className="font-mono text-white/40 uppercase tracking-widest">{post.author_name || 'Redakcja'}</span>
                    </div>

                    <h1 className="text-4xl md:text-6xl font-display font-bold leading-tight mb-8 text-white">
                        {post.title}
                    </h1>
                </header>

                {/* Featured Image */}
                {post.featured_image && (
                    <div className="mb-12 rounded-xl overflow-hidden shadow-2xl aspect-video md:aspect-[21/9]">
                        <img
                            src={post.featured_image}
                            alt={post.title}
                            className="w-full h-full object-cover"
                        />
                    </div>
                )}

                {/* Content */}
                <div className="prose prose-invert prose-lg max-w-none mb-16 opacity-90 leading-relaxed font-serif">
                    <p className="whitespace-pre-line">{post.content}</p>
                </div>

                {/* Gallery Grid */}
                {post.images && post.images.length > 0 && (
                    <div className="space-y-6">
                        <h3 className="font-mono text-xs uppercase tracking-widest text-white/40 border-b border-white/10 pb-2 mb-6">
                            Galeria zdjęć ({post.images.length})
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {post.images.map((img, index) => (
                                <div
                                    key={img.id}
                                    className={`relative group cursor-pointer overflow-hidden rounded-lg bg-gray-900 ${index === 0 && post.images.length % 2 !== 0 ? 'md:col-span-2 aspect-video' : 'aspect-[4/3]'}`}
                                    onClick={() => openLightbox(index)}
                                >
                                    <img
                                        src={img.url}
                                        alt={`Zdjęcie ${index + 1}`}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                                        <div className="opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                                            <span className="bg-white/10 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-bold border border-white/20">
                                                Powiększ
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </article>

            <Footer isDark={true} className="mt-20 max-w-4xl mx-auto border-white/20" />

            {/* Lightbox Overlay */}
            {selectedImageIndex !== null && currentImage && (
                <div
                    className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4"
                    onClick={closeLightbox}
                >
                    <button
                        onClick={closeLightbox}
                        className="absolute top-6 right-6 text-white/50 hover:text-white p-2 transition-colors z-[110]"
                    >
                        <X size={32} />
                    </button>

                    <button
                        onClick={prevImage}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white p-4 hidden md:block z-[110]"
                    >
                        <CaretLeft size={48} />
                    </button>

                    <button
                        onClick={nextImage}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white p-4 hidden md:block z-[110]"
                    >
                        <CaretRight size={48} />
                    </button>

                    <div
                        className="relative max-w-7xl max-h-[90vh] w-full flex flex-col items-center"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <img
                            src={currentImage.url}
                            alt={currentImage.caption || currentImage.title || "Zdjęcie z artykułu"}
                            className="max-h-[85vh] max-w-full object-contain rounded shadow-2xl"
                        />

                        {/* Info Box - Fixed to Screen Corner */}
                        <div
                            className="fixed top-0 left-0 m-6 max-w-xs z-[120] text-left"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="bg-black/70 backdrop-blur-md p-4 rounded-lg border border-white/10 shadow-lg transition-opacity duration-300 hover:bg-black/80">
                                <h3 className="text-white font-bold text-lg leading-tight mb-1">{post.title}</h3>
                                <p className="text-blue-300 text-sm mb-3">by {post.author_name}</p>
                                <div className="flex flex-wrap gap-2">
                                    {currentImage.tags && currentImage.tags.map((tag, idx) => (
                                        <span
                                            key={idx}
                                            className="text-[10px] tracking-wide text-gray-300 bg-white/10 px-2 py-0.5 rounded uppercase cursor-pointer hover:bg-safety-orange hover:text-void-black transition-colors duration-200"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Simple caption */}
                        <div className="mt-4 text-center">
                            <p className="text-white/60 text-sm font-mono">
                                {selectedImageIndex + 1} / {post.images.length}
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default NewsDetailPage;
