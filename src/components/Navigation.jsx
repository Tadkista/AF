import React from 'react';
import { Link } from 'react-router-dom';

const navItems = [
    { label: 'MANIFEST', path: '/#manifest' }, // Anchor for home sections
    { label: 'WARSZTAT', path: '/#warsztat' },
    { label: 'GALERIA ARTYSTÓW', path: '/galeria' },
    { label: 'AKTUALNOŚCI', path: '/aktualnosci' },
    { label: 'SYGNAŁ', path: '/#sygnal' },
];

const Navigation = () => {
    return (
        <nav className="fixed top-0 left-0 h-screen w-20 md:w-24 flex flex-col justify-between py-8 pl-6 z-50 mix-blend-difference text-silver-halide">
            <Link to="/" className="font-display font-bold text-xl tracking-tighter hover:text-safety-orange transition-colors">
                MDK5<br />LAB
            </Link>

            <div className="flex flex-col gap-8 items-start">
                {navItems.map((item, index) => (
                    item.path.startsWith('/#') ? (
                        <a
                            key={item.label}
                            href={item.path.substring(1)} // convert /#anchor to #anchor for local jumps if on home, but handled generically
                            className="group relative font-mono text-sm tracking-widest vertical-rl md:writing-mode-horizontal md:transform-none select-none hover:text-safety-orange transition-colors duration-200"
                            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                        >
                            <span className="opacity-50 text-[10px] mr-2 group-hover:opacity-100 transition-opacity">
                                0{index + 1}
                            </span>
                            {item.label}
                        </a>
                    ) : (
                        <Link
                            key={item.label}
                            to={item.path}
                            className="group relative font-mono text-sm tracking-widest vertical-rl md:writing-mode-horizontal md:transform-none select-none hover:text-safety-orange transition-colors duration-200"
                            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                        >
                            <span className="opacity-50 text-[10px] mr-2 group-hover:opacity-100 transition-opacity">
                                0{index + 1}
                            </span>
                            {item.label}
                        </Link>
                    )
                ))}
            </div>

            <div className="font-mono text-[10px] opacity-50">
                EST. 2024
            </div>
        </nav>
    );
};

export default Navigation;
