import React from 'react';
import { Routes, Route } from 'react-router-dom';
import NoiseOverlay from './components/NoiseOverlay';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import GalleryPage from './pages/GalleryPage';
import NewsPage from './pages/NewsPage';
import ScrollToTop from './components/ScrollToTop';

function App() {
    return (
        <div className="relative min-h-screen bg-void-black text-silver-halide overflow-hidden selection:bg-safety-orange selection:text-black">
            <NoiseOverlay />
            <Navigation />

            <main className="md:pl-24">
                <ScrollToTop />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/galeria" element={<GalleryPage />} />
                    <Route path="/aktualnosci" element={<NewsPage />} />
                </Routes>
            </main>
        </div>
    );
}

export default App;
