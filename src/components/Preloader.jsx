import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Preloader = ({ onComplete }) => {
    const [count, setCount] = useState(3);
    const [visible, setVisible] = useState(() => {
        return !sessionStorage.getItem('mdk5-preloader-shown');
    });

    useEffect(() => {
        if (!visible) {
            onComplete?.();
            return;
        }

        sessionStorage.setItem('mdk5-preloader-shown', 'true');

        const interval = setInterval(() => {
            setCount(prev => {
                if (prev <= 1) {
                    clearInterval(interval);
                    setTimeout(() => {
                        setVisible(false);
                        onComplete?.();
                    }, 400);
                    return 0;
                }
                return prev - 1;
            });
        }, 600);

        return () => clearInterval(interval);
    }, [visible, onComplete]);

    if (!visible) return null;

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    className="fixed inset-0 z-[10000] bg-void-black flex flex-col items-center justify-center"
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    {/* Film frame border */}
                    <div className="absolute inset-4 border border-white/10 pointer-events-none">
                        {/* Sprocket holes top */}
                        <div className="absolute -top-1 left-0 right-0 flex justify-between px-8">
                            {Array.from({ length: 8 }, (_, i) => (
                                <div key={i} className="w-4 h-2 bg-white/5 rounded-sm" />
                            ))}
                        </div>
                        {/* Sprocket holes bottom */}
                        <div className="absolute -bottom-1 left-0 right-0 flex justify-between px-8">
                            {Array.from({ length: 8 }, (_, i) => (
                                <div key={i} className="w-4 h-2 bg-white/5 rounded-sm" />
                            ))}
                        </div>
                    </div>

                    {/* Counter */}
                    <motion.div
                        key={count}
                        initial={{ scale: 2, opacity: 0, rotate: -10 }}
                        animate={{ scale: 1, opacity: 1, rotate: 0 }}
                        exit={{ scale: 0.5, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="text-center"
                    >
                        {count > 0 ? (
                            <span className="text-[10rem] md:text-[16rem] font-display font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-600 leading-none">
                                {count}
                            </span>
                        ) : (
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: [0, 1.2, 1] }}
                                transition={{ duration: 0.3 }}
                                className="w-20 h-20 rounded-full border-4 border-safety-orange flex items-center justify-center"
                            >
                                <div className="w-3 h-3 rounded-full bg-safety-orange" />
                            </motion.div>
                        )}
                    </motion.div>

                    {/* Film edge info */}
                    <div className="absolute bottom-8 left-8 font-mono text-[10px] text-white/20 uppercase tracking-widest">
                        MDK5 LAB // LOADING
                    </div>
                    <div className="absolute bottom-8 right-8 font-mono text-[10px] text-white/20 uppercase tracking-widest">
                        KODAK TRI-X 400
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Preloader;
