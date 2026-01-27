import React from 'react';

const NoiseOverlay = () => {
    return (
        <div className="fixed inset-0 z-[9999] pointer-events-none mix-blend-overlay opacity-[0.07] bg-noise"></div>
    );
};

export default NoiseOverlay;
