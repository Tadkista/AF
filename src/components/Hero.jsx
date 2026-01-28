import React, { useState, useEffect } from 'react';
import { CornersOut, List, Aperture } from '@phosphor-icons/react';

const Hero = () => {
    const [isFocused, setIsFocused] = useState(false);
    // Initialize state from sessionStorage
    const [hasRevealed, setHasRevealed] = useState(() => {
        return sessionStorage.getItem('heroRevealed') === 'true';
    });

    const handleHover = () => {
        setIsFocused(true);
        if (!hasRevealed) {
            setHasRevealed(true);
            sessionStorage.setItem('heroRevealed', 'true');
        }
    };

    // Auto-reveal on mobile/touch devices
    useEffect(() => {
        if (hasRevealed) return; // Skip if already revealed

        const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
        if (isTouchDevice) {
            const timer = setTimeout(() => {
                setHasRevealed(true);
                setIsFocused(true);
                sessionStorage.setItem('heroRevealed', 'true');
            }, 500); // Short delay to simulate "developing"
            return () => clearTimeout(timer);
        }
    }, [hasRevealed]);

    return (
        <header className="relative w-screen h-screen flex flex-col items-center justify-center overflow-hidden">
            {/* Viewfinder Grid Layer */}
            <div className="absolute inset-0 pointer-events-none">
                {/* Crosshairs */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] border border-white/10" />
                <div className="absolute top-8 left-8 text-xs font-mono text-safety-orange/80">ISO 400</div>
                <div className="absolute top-8 right-8 text-xs font-mono text-white/50">1/125s</div>
                <div className="absolute bottom-8 left-8 text-xs font-mono text-white/50">f/2.8</div>
                <div className="absolute bottom-8 right-8 text-xs font-mono text-white/50">[RAW]</div>

                {/* Center Focus Point */}
                <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${isFocused ? 'scale-90 opacity-100 text-safety-orange' : 'scale-100 opacity-50 text-white'}`}>
                    <CornersOut size={64} weight="thin" />
                </div>
            </div>

            {/* Main Content */}
            <div
                className={`relative z-10 max-w-[90rem] px-6 text-center md:-translate-x-12 transition-all duration-[2000ms] ease-out ${hasRevealed ? 'blur-0 opacity-100 scale-100' : 'blur-[12px] opacity-40 scale-105 select-none'
                    }`}
                onMouseEnter={handleHover}
                onMouseLeave={() => setIsFocused(false)}
            >
                <h1 className="text-4xl md:text-7xl lg:text-[10rem] font-display font-black leading-[0.8] tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500 hover:to-safety-orange transition-colors duration-500 cursor-default select-none mix-blend-exclusion pb-4 text-left">
                    RZECZY<br />WISTOŚĆ<br />
                    <span className="[-webkit-text-stroke:1px_rgba(255,255,255,0.2)] text-transparent italic font-light block mt-2 transform -rotate-1 text-[0.4em] tracking-widest text-right">
                        MA ZIARNO
                    </span>
                </h1>

                <p className="mt-12 max-w-lg mx-auto font-mono text-xs md:text-sm text-gray-400 uppercase tracking-widest border-l-2 border-safety-orange pl-4 text-left">
                    Nie wygładzamy. Nie retuszujemy.<br />
                    Szukamy prawdy w chemii i świetle.
                </p>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-12 flex flex-col items-center gap-2 animate-bounce opacity-50">
                <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-white to-transparent"></div>
                <span className="font-mono text-[10px]">SCROLL</span>
            </div>
        </header>
    );
};

export default Hero;
