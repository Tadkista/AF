import React, { useState } from 'react';
import { Routes, Route, Outlet } from 'react-router-dom';
import NoiseOverlay from './components/NoiseOverlay';
import Navigation from './components/Navigation';
import Preloader from './components/Preloader';
import AccessibilityPanel from './components/AccessibilityPanel';
import Home from './pages/Home';
import GalleryPage from './pages/GalleryPage';
import PostDetailPage from './pages/PostDetailPage';
import NewsPage from './pages/NewsPage';
import NewsDetailPage from './pages/NewsDetailPage';
import SearchPage from './pages/SearchPage';
import NotFoundPage from './pages/NotFoundPage';
import ScrollToTop from './components/ScrollToTop';

import { AuthProvider } from './context/AuthContext';
import ProtectedLayout from './components/ProtectedLayout';
import Login from './pages/Admin/Login';
import Dashboard from './pages/Admin/Dashboard';
import ManagePosts from './pages/Admin/ManagePosts';
import ManageUsers from './pages/Admin/ManageUsers';

const PublicLayout = () => {
    const [preloaderDone, setPreloaderDone] = useState(false);

    return (
        <>
            <Preloader onComplete={() => setPreloaderDone(true)} />
            <div className={`relative min-h-screen bg-void-black text-silver-halide overflow-hidden selection:bg-safety-orange selection:text-black transition-opacity duration-500 ${preloaderDone ? 'opacity-100' : 'opacity-0'}`}>
                <NoiseOverlay />
                <Navigation />
                <main className="pt-20 md:pt-0 md:pl-24">
                    <ScrollToTop />
                    <Outlet />
                </main>
                <AccessibilityPanel />
            </div>
        </>
    );
};

function App() {
    return (
        <AuthProvider>
            <Routes>
                {/* Admin Routes */}
                <Route path="/admin/login" element={<Login />} />

                <Route path="/admin" element={<ProtectedLayout />}>
                    <Route path="dashboard" element={<Dashboard />} />
                    <Route path="posts" element={<ManagePosts />} />
                    <Route path="users" element={<ManageUsers />} />
                </Route>

                {/* Public Routes */}
                <Route element={<PublicLayout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/galeria" element={<GalleryPage />} />
                    <Route path="/galeria/:slug" element={<PostDetailPage />} />
                    <Route path="/aktualnosci" element={<NewsPage />} />
                    <Route path="/aktualnosci/:slug" element={<NewsDetailPage />} />
                    <Route path="/szukaj" element={<SearchPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                </Route>
            </Routes>
        </AuthProvider>
    );
}

export default App;
