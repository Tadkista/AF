import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CaretLeft, CaretRight } from '@phosphor-icons/react';

const Lightbox = ({ items, currentIndex, isOpen, onClose, type = 'photo' }) => {
    const [index, setIndex] = useState(currentIndex);

    useEffect(() => {
        setIndex(currentIndex);
    }, [currentIndex]);

    const goNext = useCallback(() => {
        setIndex((prev) => (prev + 1) % items.length);
    }, [items.length]);

    const goPrev = useCallback(() => {
        setIndex((prev) => (prev - 1 + items.length) % items.length);
    }, [items.length]);

    // Keyboard navigation
    useEffect(() => {
        if (!isOpen) return;

        const handleKey = (e) => {
            if (e.key === 'Escape') onClose();
            if (e.key === 'ArrowRight') goNext();
            if (e.key === 'ArrowLeft') goPrev();
        };

        window.addEventListener('keydown', handleKey);
        document.body.style.overflow = 'hidden';

        return () => {
            window.removeEventListener('keydown', handleKey);
            document.body.style.overflow = '';
        };
    }, [isOpen, onClose, goNext, goPrev]);

    if (!isOpen || !items || items.length === 0) return null;

    const currentItem = items[index];

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="fixed inset-0 z-[9998] bg-black/95 backdrop-blur-sm"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    onClick={onClose}
                >
                    {/* Close button */}
                    <button
                        className="absolute top-6 right-6 text-white/70 hover:text-safety-orange transition-colors z-10"
                        onClick={onClose}
                        aria-label="Zamknij"
                    >
                        <X size={36} weight="bold" />
                    </button>

                    {/* Prev button */}
                    {items.length > 1 && (
                        <button
                            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white/50 hover:text-safety-orange transition-colors z-10"
                            onClick={(e) => { e.stopPropagation(); goPrev(); }}
                            aria-label="Poprzednie"
                        >
                            <CaretLeft size={48} weight="bold" />
                        </button>
                    )}

                    {/* Photo info — fixed box in screen top-left corner */}
                    {type === 'photo' && (currentItem.caption || (currentItem.keywords && currentItem.keywords.length > 0)) && (
                        <div className="absolute top-6 left-6 z-10 bg-black/70 backdrop-blur-md border border-white/10 px-5 py-4 max-w-xs" onClick={(e) => e.stopPropagation()}>
                            {currentItem.caption && (
                                <p className="font-mono text-sm text-white/90 uppercase tracking-widest">
                                    {currentItem.caption}
                                </p>
                            )}
                            {currentItem.keywords && currentItem.keywords.length > 0 && (
                                <div className="flex flex-wrap gap-1.5 mt-2">
                                    {currentItem.keywords.map((kw, i) => (
                                        <span key={i} className="font-mono text-[10px] text-safety-orange border border-safety-orange/30 px-2 py-0.5 rounded">
                                            {kw}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {/* Content */}
                    <motion.div
                        key={index}
                        className={`w-full h-full flex items-center justify-center ${type === 'post' ? 'overflow-y-auto' : ''
                            }`}
                        initial={{ scale: 0.7, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.7, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {type === 'photo' ? (
                            <img
                                src={currentItem.src}
                                alt={currentItem.caption || ''}
                                className="max-h-[90vh] max-w-[90vw] object-contain"
                                onClick={onClose}
                            />
                        ) : (
                            /* Fullscreen post view */
                            <div className="w-full max-w-5xl mx-auto px-6 md:px-16 py-20" onClick={(e) => e.stopPropagation()}>
                                {/* Post header */}
                                <div className="border-l-2 border-safety-orange pl-8 md:pl-12 mb-12">
                                    <span className="font-mono text-safety-orange text-sm block mb-4">
                                        {currentItem.created_at && new Date(currentItem.created_at).toLocaleDateString('pl-PL', { day: '2-digit', month: '2-digit', year: 'numeric' })}
                                    </span>
                                    <h2 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-8 text-silver-halide leading-tight">
                                        {currentItem.title}
                                    </h2>
                                    <p className="font-mono text-sm md:text-base text-white/70 leading-relaxed max-w-3xl">
                                        {currentItem.content || currentItem.summary}
                                    </p>
                                    {currentItem.category && (
                                        <span className="inline-block mt-6 font-mono text-[10px] text-safety-orange/60 uppercase tracking-widest border border-safety-orange/20 px-3 py-1">
                                            {currentItem.category}
                                        </span>
                                    )}
                                </div>

                                {/* Post photos gallery */}
                                {currentItem.photos && currentItem.photos.length > 0 && (
                                    <div className="mt-8">
                                        <span className="font-mono text-[10px] text-white/30 uppercase tracking-widest mb-6 block">
                                            Galeria ({currentItem.photos.length})
                                        </span>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                            {currentItem.photos.map((photo) => (
                                                <div key={photo.id} className="aspect-[4/3] overflow-hidden bg-neutral-900 group relative">
                                                    <img
                                                        src={photo.src}
                                                        alt={photo.caption || ''}
                                                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                                                    />
                                                    {photo.caption && (
                                                        <div className="absolute bottom-0 left-0 right-0 bg-black/60 backdrop-blur-sm px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                            <span className="font-mono text-[10px] text-white/80 uppercase tracking-widest">
                                                                {photo.caption}
                                                            </span>
                                                        </div>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                    </motion.div>

                    {/* Next button */}
                    {items.length > 1 && (
                        <button
                            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white/50 hover:text-safety-orange transition-colors z-10"
                            onClick={(e) => { e.stopPropagation(); goNext(); }}
                            aria-label="Następne"
                        >
                            <CaretRight size={48} weight="bold" />
                        </button>
                    )}

                    {/* Counter */}
                    {items.length > 1 && (
                        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-xs text-white/40 z-10">
                            {index + 1} / {items.length}
                        </div>
                    )}
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Lightbox;
