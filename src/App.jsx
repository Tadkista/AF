import React from 'react';
import { Routes, Route } from 'react-router-dom';
import NoiseOverlay from './components/NoiseOverlay';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import GalleryPage from './pages/GalleryPage';
import PostDetailPage from './pages/PostDetailPage';
import NewsPage from './pages/NewsPage';
import NewsDetailPage from './pages/NewsDetailPage';
import ScrollToTop from './components/ScrollToTop';

function App() {
    return (
        <div className="relative min-h-screen bg-void-black text-silver-halide overflow-hidden selection:bg-safety-orange selection:text-black">
            <NoiseOverlay />
            <Navigation />

            <main className="pt-20 md:pt-0 md:pl-24">
                <ScrollToTop />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/galeria" element={<GalleryPage />} />
                    <Route path="/galeria/:slug" element={<PostDetailPage />} />
                    <Route path="/aktualnosci" element={<NewsPage />} />
                    <Route path="/aktualnosci/:slug" element={<NewsDetailPage />} />
                </Routes>
            </main>
        </div>
    );
}

export default App;
