import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        const result = await login(username, password);
        if (result.success) {
            navigate('/admin/dashboard');
        } else {
            setError(result.message);
        }
    };

    return (
        <div className="min-h-screen bg-black flex items-center justify-center text-white">
            <div className="bg-neutral-900 p-8 rounded-lg shadow-xl border border-neutral-800 w-full max-w-md">
                <h1 className="text-2xl font-bold mb-6 text-center">Admin Login</h1>

                {error && (
                    <div className="bg-red-900/50 text-red-200 p-3 rounded mb-4 text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm text-neutral-400 mb-1">Username</label>
                        <input
                            type="text"
                            className="w-full bg-black border border-neutral-700 rounded p-2 text-white focus:outline-none focus:border-neutral-500"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-neutral-400 mb-1">Password</label>
                        <input
                            type="password"
                            className="w-full bg-black border border-neutral-700 rounded p-2 text-white focus:outline-none focus:border-neutral-500"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-white text-black font-bold py-2 rounded hover:bg-neutral-200 transition-colors"
                    >
                        Sign In
                    </button>
                    <div className='mt-5 text-center'>
                        <a className="text-neutral-400 hover:text-white" href='/'>Back to Home</a>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login;
