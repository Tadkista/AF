import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { CaretLeft, CaretRight, X } from '@phosphor-icons/react';
import Footer from '../components/Footer';

const PostDetailPage = () => {
    const { slug } = useParams();
    const navigate = useNavigate();
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedImageIndex, setSelectedImageIndex] = useState(null);
    const [zoom, setZoom] = useState(1);
    const [pan, setPan] = useState({ x: 0, y: 0 });
    const isDragging = useRef(false);
    const dragStart = useRef({ x: 0, y: 0 });
    const panStart = useRef({ x: 0, y: 0 });

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const response = await fetch(`/api/posts/${slug}`);
                if (!response.ok) {
                    if (response.status === 404) {
                        setPost(null);
                    }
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

    const openLightbox = useCallback((index) => { setSelectedImageIndex(index); setZoom(1); setPan({ x: 0, y: 0 }); }, []);
    const closeLightbox = useCallback(() => { setSelectedImageIndex(null); setZoom(1); setPan({ x: 0, y: 0 }); }, []);

    const nextImage = useCallback((e) => {
        if (e) e.stopPropagation();
        setSelectedImageIndex((prev) => {
            if (!post || !post.images) return prev;
            return (prev + 1) % post.images.length;
        });
    }, [post]);

    const prevImage = useCallback((e) => {
        if (e) e.stopPropagation();
        setSelectedImageIndex((prev) => {
            if (!post || !post.images) return prev;
            return (prev - 1 + post.images.length) % post.images.length;
        });
    }, [post]);

    // Keyboard navigation — must be before any early returns
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (selectedImageIndex === null) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowRight') nextImage(e);
            if (e.key === 'ArrowLeft') prevImage(e);
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [selectedImageIndex, closeLightbox, nextImage, prevImage]);

    // Lock body scroll + handle wheel zoom when lightbox is open
    useEffect(() => {
        if (selectedImageIndex !== null) {
            document.body.style.overflow = 'hidden';
            const handleWheel = (e) => {
                e.preventDefault();
                setZoom(prev => Math.min(5, Math.max(0.5, prev + (e.deltaY > 0 ? -0.15 : 0.15))));
            };
            window.addEventListener('wheel', handleWheel, { passive: false });
            return () => {
                document.body.style.overflow = '';
                window.removeEventListener('wheel', handleWheel);
            };
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [selectedImageIndex]);

    const currentImage = (post && post.images && selectedImageIndex !== null) ? post.images[selectedImageIndex] : null;

    if (loading) return <div className="min-h-screen pt-32 text-center text-white">Ładowanie...</div>;

    if (!post) {
        return (
            <div className="min-h-screen pt-32 text-center text-white bg-void-black">
                <h2 className="text-2xl mb-4">Post nie znaleziony</h2>
                <Link to="/galeria" className="text-blue-400 hover:text-blue-300">Wróć do galerii</Link>
            </div>
        );
    }

    return (
        <>
            <div className="min-h-screen bg-void-black text-silver-halide pt-12 md:pt-24 px-6 md:pl-24">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <Link to="/galeria" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors group">
                        <CaretLeft size={20} className="mr-2 transform group-hover:-translate-x-1 transition-transform" />
                        Powrót do galerii
                    </Link>

                    <header className="mb-12 border-b border-white/10 pb-8">
                        <div className="flex items-center gap-3 mb-3">
                            <span className="px-3 py-1 text-xs font-bold tracking-wider text-blue-400 uppercase bg-blue-500/10 rounded-full">
                                {post.author_name || 'Nieznany'}
                            </span>
                            <span className="text-gray-500 text-sm">{new Date(post.published_at).toLocaleDateString()}</span>
                        </div>
                        <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">{post.title}</h1>
                        <p className="text-gray-300 text-lg max-w-3xl leading-relaxed">{post.excerpt || post.description}</p>
                    </header>

                    {/* Featured Image (Cover) */}
                    {post.featured_image && (
                        <div className="mb-12 rounded-xl overflow-hidden shadow-2xl aspect-video md:aspect-[21/9]">
                            <img
                                src={post.featured_image}
                                alt={post.title}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {post.images.map((img, index) => (
                            <div
                                key={index}
                                onClick={() => openLightbox(index)}
                                className="relative aspect-square cursor-pointer overflow-hidden rounded-xl bg-gray-900 group shadow-lg hover:shadow-xl transition-all"
                            >
                                <img
                                    src={img.url}
                                    alt={img.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                                    <span className="text-white font-medium bg-black/50 px-4 py-2 rounded-lg backdrop-blur-sm transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                                        Powiększ
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <Footer isDark={true} className="mt-20 max-w-7xl mx-auto" />
            </div>

            {/* Lightbox Overlay */}
            {selectedImageIndex !== null && currentImage && (
                <div
                    className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center"
                    onClick={closeLightbox}
                >
                    {/* Close Button */}
                    <button
                        onClick={closeLightbox}
                        className="absolute top-6 right-6 text-gray-400 hover:text-white p-2 hover:bg-white/10 rounded-full transition-all focus:outline-none"
                    >
                        <X size={32} />
                    </button>

                    {/* Navigation Buttons */}
                    <button
                        onClick={prevImage}
                        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white/50 hover:text-white hover:bg-white/10 p-4 rounded-full transition-all focus:outline-none hidden sm:block"
                    >
                        <CaretLeft size={48} />
                    </button>

                    <button
                        onClick={nextImage}
                        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white/50 hover:text-white hover:bg-white/10 p-4 rounded-full transition-all focus:outline-none hidden sm:block"
                    >
                        <CaretRight size={48} />
                    </button>

                    {/* Main Content */}
                    <div
                        className="relative max-w-7xl w-full h-full p-4 md:p-12 flex flex-col items-center justify-center pointer-events-none"
                    >
                        <div
                            className="relative w-auto h-auto max-w-full max-h-[85vh] pointer-events-auto"
                            onClick={(e) => e.stopPropagation()}
                            onMouseDown={(e) => {
                                if (zoom > 1 && e.button === 0) {
                                    isDragging.current = true;
                                    dragStart.current = { x: e.clientX, y: e.clientY };
                                    panStart.current = { ...pan };
                                    e.preventDefault();
                                }
                            }}
                            onMouseMove={(e) => {
                                if (isDragging.current) {
                                    setPan({
                                        x: panStart.current.x + (e.clientX - dragStart.current.x),
                                        y: panStart.current.y + (e.clientY - dragStart.current.y)
                                    });
                                }
                            }}
                            onMouseUp={() => { isDragging.current = false; }}
                            onMouseLeave={() => { isDragging.current = false; }}
                        >
                            <img
                                src={currentImage.url}
                                alt={currentImage.title}
                                style={{ transform: `scale(${zoom}) translate(${pan.x / zoom}px, ${pan.y / zoom}px)`, transition: isDragging.current ? 'none' : 'transform 0.15s ease-out' }}
                                className={`max-w-full max-h-[85vh] object-contain shadow-2xl rounded-sm select-none ${zoom > 1 ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in'}`}
                                draggable={false}
                            />
                        </div>
                    </div>

                    {/* Info Box - Fixed to Screen Corner */}
                    <div
                        className="fixed top-0 left-0 m-6 max-w-xs z-[110]"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="bg-black/70 backdrop-blur-md p-4 rounded-lg border border-white/10 shadow-lg text-left transition-opacity duration-300 hover:bg-black/80">
                            {currentImage.title && <h3 className="text-white font-bold text-lg leading-tight mb-1">{currentImage.title}</h3>}
                            {currentImage.author && <p className="text-blue-300 text-sm mb-3">by {currentImage.author}</p>}
                            {currentImage.tags && currentImage.tags.length > 0 && (
                                <div className="flex flex-wrap gap-2">
                                    {(typeof currentImage.tags === 'string' ? currentImage.tags.split(',') : currentImage.tags).map((tag, idx) => (
                                        <span
                                            key={idx}
                                            className="text-[10px] tracking-wide text-gray-300 bg-white/10 px-2 py-0.5 rounded uppercase cursor-pointer hover:bg-safety-orange hover:text-void-black transition-colors duration-200"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )
            }
        </>
    );
};

export default PostDetailPage;
