import React from 'react';

const PhotoCard = ({ src, alt, rotation = 0, caption }) => {
    return (
        <div
            className="photo-frame relative bg-white p-1 pb-8 w-full max-w-sm mx-auto shadow-2xl cursor-pointer group"
            style={{ '--rotation': `${rotation}deg` }}
        >
            <div className="aspect-[4/5] overflow-hidden bg-gray-200 relative">
                <img
                    src={src}
                    alt={alt}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    loading="lazy"
                />
                {/* Grain overlay on photo itself */}
                <div className="absolute inset-0 bg-noise opacity-20 mix-blend-overlay pointer-events-none"></div>
            </div>

            {caption && (
                <div className="absolute bottom-2 left-2 right-2 font-mono text-[10px] text-black/60 uppercase tracking-widest text-center truncate">
                    {caption}
                </div>
            )}
        </div>
    );
};

export default PhotoCard;
