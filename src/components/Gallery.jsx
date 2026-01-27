import React from 'react';
import PhotoCard from './PhotoCard';

const Gallery = () => {
    const photos = [
        { id: 1, src: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=2070&auto=format&fit=crop', caption: 'NAŚWIETLANIE #1', rotation: -2 },
        { id: 2, src: 'https://images.unsplash.com/photo-1554048612-387768052bf7?q=80&w=2072&auto=format&fit=crop', caption: 'WYWOŁYWANIE #42', rotation: 1 },
        { id: 3, src: 'https://images.unsplash.com/photo-1629241604518-245362df5b21?q=80&w=1931&auto=format&fit=crop', caption: 'OBIEKTYW 50MM', rotation: -1.5 },
        { id: 4, src: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1661&auto=format&fit=crop', caption: 'CIEMNIA', rotation: 2 },
    ];

    return (
        <section id="stykowki" className="min-h-screen py-24 px-6 md:px-12 bg-neutral-900/50 border-t border-white/10">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-5xl md:text-8xl font-display font-bold mb-24 text-right pr-8 md:pr-0">
                    GALERIA ARTYSTÓW
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 md:gap-8">
                    {photos.map((photo) => (
                        <PhotoCard
                            key={photo.id}
                            src={photo.src}
                            alt={photo.caption}
                            caption={photo.caption}
                            rotation={photo.rotation}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Gallery;
