import React from 'react';
import { Link } from 'react-router-dom';

import newsData from '../data/news.json';

const LatestPosts = () => {
    // Sort by date descending (parse "DD.MM.YYYY") and take top 2
    const latestPosts = [...newsData]
        .sort((a, b) => {
            const dateA = a.date.split('.').reverse().join('-');
            const dateB = b.date.split('.').reverse().join('-');
            return new Date(dateB) - new Date(dateA);
        })
        .slice(0, 2);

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
                    {latestPosts.map(post => (
                        <Link
                            key={post.id}
                            to={`/aktualnosci/${post.slug}`}
                            className="block border border-white/10 p-8 hover:bg-white/5 transition-colors group cursor-pointer"
                        >
                            <span className="font-mono text-xs text-safety-orange mb-4 block">{post.date}</span>
                            <h3 className="text-2xl font-bold mb-4 group-hover:text-silver-halide transition-colors">{post.title}</h3>
                            <p className="font-mono text-sm opacity-60 line-clamp-3">{post.excerpt}</p>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default LatestPosts;
