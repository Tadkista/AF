import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const filmFrames = Array.from({ length: 12 }, (_, i) => i);

const NotFoundPage = () => {
    return (
        <div className="min-h-screen bg-void-black text-silver-halide flex flex-col items-center justify-center relative overflow-hidden px-6">
            {/* Film strip animation */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
                <motion.div
                    className="flex gap-1 absolute top-1/2 -translate-y-1/2"
                    animate={{ x: [0, -600] }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                >
                    {[...filmFrames, ...filmFrames].map((_, i) => (
                        <div key={i} className="flex-shrink-0">
                            {/* Film frame */}
                            <div className="w-32 h-24 border border-white/20 relative">
                                {/* Sprocket holes */}
                                <div className="absolute -top-2 left-2 w-3 h-3 rounded-sm bg-white/10" />
                                <div className="absolute -top-2 right-2 w-3 h-3 rounded-sm bg-white/10" />
                                <div className="absolute -bottom-2 left-2 w-3 h-3 rounded-sm bg-white/10" />
                                <div className="absolute -bottom-2 right-2 w-3 h-3 rounded-sm bg-white/10" />
                                {/* Empty/damaged frame */}
                                <div className="absolute inset-1 bg-gradient-to-br from-white/5 to-transparent" />
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>

            {/* Glitch text */}
            <motion.div
                className="relative z-10 text-center"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
            >
                <motion.h1
                    className="text-6xl sm:text-8xl md:text-[12rem] font-display font-black leading-none text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-700"
                    animate={{
                        textShadow: [
                            '0 0 0px rgba(255,95,31,0)',
                            '2px 0 0px rgba(255,95,31,0.5)',
                            '-2px 0 0px rgba(0,255,255,0.3)',
                            '0 0 0px rgba(255,95,31,0)',
                        ],
                    }}
                    transition={{ duration: 0.3, repeat: Infinity, repeatDelay: 3 }}
                >
                    404
                </motion.h1>

                <div className="mt-6 space-y-2">
                    <p className="font-display font-bold text-xl sm:text-2xl md:text-3xl uppercase tracking-wider">
                        Klisza pusta
                    </p>
                    <p className="font-mono text-xs sm:text-sm text-white/50 uppercase tracking-widest">
                        // NEGATYW USZKODZONY // KLATKA NIE ZNALEZIONA //
                    </p>
                </div>

                <motion.div
                    className="mt-8 w-full max-w-sm mx-auto h-[1px] bg-gradient-to-r from-transparent via-safety-orange to-transparent"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                />

                <Link
                    to="/"
                    className="inline-block mt-8 border-2 border-safety-orange px-8 py-3 font-mono text-sm uppercase tracking-widest text-safety-orange hover:bg-safety-orange hover:text-void-black transition-all duration-300"
                >
                    Przewiń kliszę →
                </Link>

                <p className="mt-6 font-mono text-[10px] text-white/20 uppercase">
                    ERR::FRAME_NOT_EXPOSED | ISO ??? | f/— | —s
                </p>
            </motion.div>
        </div>
    );
};

export default NotFoundPage;
