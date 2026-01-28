import React from 'react';

const Footer = ({ isDark = false, className = "" }) => {
    return (
        <footer className={`font-mono text-xs uppercase ${className} ${isDark ? 'text-silver-halide' : 'text-void-black'}`}>
            <div className={`w-full grid grid-cols-2 gap-8 text-left border-t-2 pt-8 ${isDark ? 'border-white/20' : 'border-void-black'}`}>
                <div>
                    <span className="block font-bold">LOKALIZACJA</span>
                    MDK5, BYDGOSZCZ
                </div>
                <div className="text-right">
                    <span className="block font-bold">COPYRIGHT</span>
                    © {new Date().getFullYear()} AF PROJECT
                </div>
            </div>
        </footer>
    );
};

export default Footer;
