import { Navigate, Outlet, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedLayout = ({ requiredRole }) => {
    const { user, loading } = useAuth();

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center bg-black text-white">Loading...</div>;
    }

    if (!user) {
        return <Navigate to="/admin/login" replace />;
    }

    if (requiredRole && user.role !== requiredRole) {
        return <div className="min-h-screen flex items-center justify-center bg-black text-white">Access Denied</div>;
    }

    return (
        <div className="flex min-h-screen bg-neutral-900 text-white font-sans">
            {/* Simple Sidebar */}
            <aside className="w-64 bg-black border-r border-neutral-800 p-6 flex flex-col">
                <h2 className="text-xl font-bold mb-8 text-neutral-200">Admin Panel</h2>
                <nav className="flex-1 space-y-2">
                    <Link to="/admin/dashboard" className="block px-4 py-2 hover:bg-neutral-800 rounded">Dashboard</Link>
                    <Link to="/admin/posts" className="block px-4 py-2 hover:bg-neutral-800 rounded">Posts</Link>
                    {user.role === 'HEAD_ADMIN' && (
                        <Link to="/admin/users" className="block px-4 py-2 hover:bg-neutral-800 rounded">Users</Link>
                    )}
                </nav>
                <div className="mt-auto">
                    {user.avatarUrl && (
                        <img src={user.avatarUrl} alt="Profile" className="w-10 h-10 rounded-full bg-neutral-800 object-cover mb-2" />
                    )}
                    <div className="text-sm text-neutral-500 mb-2">Logged in as {user.username}</div>
                    <button
                        onClick={() => {
                            localStorage.removeItem('token');
                            window.location.href = '/admin/login';
                        }}
                        className="text-red-400 hover:text-red-300 text-sm"
                    >
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8 overflow-auto">
                <Outlet />
            </main>
        </div>
    );
};

export default ProtectedLayout;

