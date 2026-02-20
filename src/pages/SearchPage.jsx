import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import AnimatedSection from '../components/AnimatedSection';
import Footer from '../components/Footer';

const SearchPage = () => {
    const [searchParams] = useSearchParams();
    const query = searchParams.get('q') || '';
    const [results, setResults] = useState({ posts: [], photos: [] });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (query.trim()) {
            setLoading(true);
            fetch(`/api/search?q=${encodeURIComponent(query)}`)
                .then(res => res.json())
                .then(data => {
                    setResults(data);
                    setLoading(false);
                })
                .catch(() => setLoading(false));
        }
    }, [query]);

    const formatDate = (dateStr) => {
        if (!dateStr) return '';
        return new Date(dateStr).toLocaleDateString('pl-PL', { day: '2-digit', month: '2-digit', year: 'numeric' });
    };

    return (
        <div className="min-h-screen bg-void-black text-silver-halide pt-12 md:pt-32 px-6 md:pl-32 pb-24">
            <AnimatedSection>
                <h1 className="text-4xl sm:text-6xl font-display font-bold mb-8">SZUKAJ</h1>
            </AnimatedSection>

            <div className="max-w-4xl mb-12">
                <SearchBar expanded />
            </div>

            {loading ? (
                <div className="font-mono text-sm opacity-50 animate-pulse">Szukam wyników...</div>
            ) : query.trim() === '' ? (
                <div className="font-mono text-sm opacity-40">Wpisz frazę aby wyszukać posty i zdjęcia.</div>
            ) : (
                <div className="max-w-6xl space-y-16">
                    {/* Posts results */}
                    {results.posts && results.posts.length > 0 && (
                        <AnimatedSection>
                            <div>
                                <h2 className="font-mono text-sm text-safety-orange uppercase tracking-widest mb-6">
                                    Posty ({results.posts.length})
                                </h2>
                                <div className="space-y-6">
                                    {results.posts.map(post => (
                                        <Link
                                            key={post.id}
                                            to={`/aktualnosci/${post.slug}`}
                                            className="block border border-white/10 p-6 hover:bg-white/5 transition-colors group"
                                        >
                                            <div className="flex items-center gap-4 mb-2">
                                                <span className="font-mono text-xs text-safety-orange">{formatDate(post.published_at)}</span>
                                                {post.author_name && (
                                                    <span className="font-mono text-xs text-white/40">{post.author_name}</span>
                                                )}
                                            </div>
                                            <h3 className="text-xl font-bold mb-2 group-hover:text-safety-orange transition-colors">{post.title}</h3>
                                            <p className="font-mono text-sm opacity-60 line-clamp-2">{post.excerpt || post.content}</p>
                                            {post.images && post.images.length > 0 && (
                                                <span className="font-mono text-[10px] text-white/30 mt-2 block">{post.images.length} zdjęć</span>
                                            )}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </AnimatedSection>
                    )}

                    {(!results.posts || results.posts.length === 0) && query.trim() && (
                        <div className="font-mono text-sm opacity-40 mt-8">
                            Brak wyników dla "<span className="text-safety-orange">{query}</span>"
                        </div>
                    )}
                </div>
            )}

            <Footer isDark={true} className="mt-20 max-w-6xl" />
        </div>
    );
};

export default SearchPage;
