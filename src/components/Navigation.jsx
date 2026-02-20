import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { List, X } from '@phosphor-icons/react';

const navItems = [
    { label: 'MANIFEST', path: '/#manifest' },
    { label: 'WARSZTAT', path: '/#warsztat' },
    { label: 'GALERIA ARTYSTÓW', path: '/galeria' },
    { label: 'AKTUALNOŚCI', path: '/aktualnosci' },
    { label: 'SZUKAJ', path: '/szukaj' },
    { label: 'SYGNAŁ', path: '/#sygnal' },
];

const Navigation = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
    const closeMenu = () => setIsMobileMenuOpen(false);

    return (
        <>
            {/* Mobile Header */}
            <header className="md:hidden fixed top-0 left-0 w-full h-16 bg-void-black/90 backdrop-blur-md border-b border-white/10 z-50 flex items-center justify-between px-6">
                <Link
                    to="/"
                    className="font-display font-bold text-lg tracking-tighter hover:text-safety-orange transition-colors"
                    onClick={() => {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                        closeMenu();
                    }}
                >
                    MDK5 LAB
                </Link>
                <button onClick={toggleMenu} className="text-white hover:text-safety-orange transition-colors">
                    {isMobileMenuOpen ? <X size={24} /> : <List size={24} />}
                </button>
            </header>

            {/* Mobile Menu Overlay */}
            <div className={`md:hidden fixed inset-0 z-40 bg-void-black/95 backdrop-blur-xl transition-transform duration-300 pt-20 px-6 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="flex flex-col gap-8 items-start">
                    {navItems.map((item, index) => (
                        <Link
                            key={item.label}
                            to={item.path}
                            className="font-mono text-xl tracking-widest text-silver-halide hover:text-safety-orange transition-colors"
                            onClick={closeMenu}
                        >
                            <span className="opacity-50 text-sm mr-4 text-safety-orange">0{index + 1}</span>
                            {item.label}
                        </Link>
                    ))}
                </div>
            </div>

            {/* Desktop Sidebar Navigation */}
            <nav className="hidden md:flex fixed top-0 left-0 h-screen w-24 flex-col justify-between py-8 pl-6 z-50 mix-blend-difference text-silver-halide">
                <Link
                    to="/"
                    className="font-display font-bold text-xl tracking-tighter hover:text-safety-orange transition-colors"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                    MDK5<br />LAB
                </Link>

                <div className="flex flex-col gap-8 items-start">
                    {navItems.map((item, index) => (
                        <Link
                            key={item.label}
                            to={item.path}
                            className="group relative font-mono text-sm tracking-widest writing-mode-horizontal transform-none select-none hover:text-safety-orange transition-colors duration-200"
                            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                        >
                            <span className="opacity-50 text-[10px] mr-2 group-hover:opacity-100 transition-opacity">
                                0{index + 1}
                            </span>
                            {item.label}
                        </Link>
                    ))}
                </div>

                <div className="font-mono text-[10px] opacity-50">
                    EST. {new Date().getFullYear()}
                </div>
            </nav>
        </>
    );
};

export default Navigation;
