import React from 'react';
import { Link } from 'react-router-dom';

const LatestPosts = () => {
    const posts = [
        {
            id: 1,
            title: "WARSZTATY Z KOLORU",
            date: "25.01.2026",
            summary: "Zapisy na chemię C-41 otwarte. Tylko 5 miejsc."
        },
        {
            id: 2,
            title: "WYSTAWA KOŃCOWA",
            date: "12.01.2026",
            summary: "Podsumowanie semestru zimowego. Wernisaż w piątek."
        }
    ];

    return (
        <section className="py-24 px-6 md:px-12 bg-neutral-900/50 border-t border-white/10">
            <div className="max-w-4xl mx-auto">
                <div className="flex justify-between items-end mb-16">
                    <h2 className="text-4xl md:text-6xl font-display font-bold">
                        AKTUALNOŚCI
                    </h2>
                    <Link to="/aktualnosci" className="font-mono text-sm border-b border-safety-orange hover:text-safety-orange transition-colors">
                        ZOBACZ WSZYSTKIE -&gt;
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {posts.map(post => (
                        <div key={post.id} className="border border-white/10 p-8 hover:bg-white/5 transition-colors group cursor-pointer">
                            <span className="font-mono text-xs text-safety-orange mb-4 block">{post.date}</span>
                            <h3 className="text-2xl font-bold mb-4 group-hover:text-silver-halide transition-colors">{post.title}</h3>
                            <p className="font-mono text-sm opacity-60">{post.summary}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default LatestPosts;
