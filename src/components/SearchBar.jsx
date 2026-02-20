import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { MagnifyingGlass, X } from '@phosphor-icons/react';

const SearchBar = ({ expanded = false }) => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState({ posts: [], photos: [] });
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const debounceRef = useRef(null);
    const navigate = useNavigate();
    const wrapperRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const search = (q) => {
        if (!q.trim()) {
            setResults({ posts: [], photos: [] });
            setIsOpen(false);
            return;
        }

        setLoading(true);
        fetch(`/api/search?q=${encodeURIComponent(q)}`)
            .then(res => res.json())
            .then(data => {
                setResults(data);
                setIsOpen(true);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    };

    const handleChange = (e) => {
        const val = e.target.value;
        setQuery(val);

        if (debounceRef.current) clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(() => search(val), 300);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (query.trim()) {
            setIsOpen(false);
            navigate(`/szukaj?q=${encodeURIComponent(query)}`);
        }
    };

    const totalResults = results.posts.length + results.photos.length;

    return (
        <div ref={wrapperRef} className={`relative ${expanded ? 'w-full' : 'w-full max-w-md'}`}>
            <form onSubmit={handleSubmit} className="relative">
                <MagnifyingGlass className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
                <input
                    type="text"
                    value={query}
                    onChange={handleChange}
                    placeholder="Szukaj postów, zdjęć..."
                    className="w-full bg-white/5 border border-white/10 rounded-none py-3 pl-12 pr-10 font-mono text-sm text-silver-halide placeholder:text-white/30 focus:outline-none focus:border-safety-orange/50 transition-colors"
                />
                {query && (
                    <button
                        type="button"
                        onClick={() => { setQuery(''); setIsOpen(false); setResults({ posts: [], photos: [] }); }}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors"
                    >
                        <X size={16} />
                    </button>
                )}
            </form>

            {/* Dropdown results */}
            {isOpen && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-void-black border border-white/10 max-h-80 overflow-y-auto z-50 shadow-2xl">
                    {loading ? (
                        <div className="p-4 font-mono text-sm text-white/40 animate-pulse">Szukam...</div>
                    ) : totalResults === 0 ? (
                        <div className="p-4 font-mono text-sm text-white/40">Brak wyników dla "{query}"</div>
                    ) : (
                        <>
                            {results.posts.length > 0 && (
                                <div>
                                    <div className="px-4 py-2 font-mono text-[10px] text-safety-orange uppercase tracking-widest bg-white/5">
                                        Posty ({results.posts.length})
                                    </div>
                                    {results.posts.slice(0, 5).map(post => (
                                        <Link
                                            key={`p-${post.id}`}
                                            to={`/aktualnosci/${post.slug}`}
                                            className="block px-4 py-3 hover:bg-white/5 cursor-pointer transition-colors"
                                            onClick={() => setIsOpen(false)}
                                        >
                                            <span className="font-mono text-sm font-bold block">{post.title}</span>
                                            <p className="font-mono text-[11px] text-white/50 mt-0.5 line-clamp-1">{post.excerpt}</p>
                                        </Link>
                                    ))}
                                </div>
                            )}

                            {totalResults > 5 && (
                                <button
                                    onClick={() => { setIsOpen(false); navigate(`/szukaj?q=${encodeURIComponent(query)}`); }}
                                    className="w-full px-4 py-3 font-mono text-sm text-center text-safety-orange hover:bg-white/5 transition-colors border-t border-white/10"
                                >
                                    Zobacz wszystkie wyniki →
                                </button>
                            )}
                        </>
                    )}
                </div>
            )}
        </div>
    );
};

export default SearchBar;
