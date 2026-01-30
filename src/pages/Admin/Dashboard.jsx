import { useAuth } from '../../context/AuthContext';

const Dashboard = () => {
    const { user, permissions } = useAuth();

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
            <div className="bg-neutral-800 p-6 rounded-lg border border-neutral-700">
                <div className="flex items-center space-x-4 mb-4">
                    {user?.avatarUrl && (
                        <img src={user.avatarUrl} alt="Avatar" className="w-16 h-16 rounded-full object-cover bg-neutral-900" />
                    )}
                    <h2 className="text-xl font-semibold">Welcome back, {user?.fullName || user?.username}!</h2>
                </div>
                <div className="text-neutral-400">
                    <p>Role: <span className="text-white font-mono bg-neutral-900 px-2 py-0.5 rounded text-sm">{user?.role}</span></p>
                    <div className="mt-4">
                        <h3 className="text-sm uppercase tracking-wider text-neutral-500 mb-2">Your Permissions</h3>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                            {Object.entries(permissions).map(([key, value]) => {
                                if (key === 'user_id') return null;
                                return (
                                    <li key={key} className={`flex items-center ${value ? 'text-green-400' : 'text-red-400'}`}>
                                        <span className="w-2 h-2 rounded-full mr-2 bg-current"></span>
                                        {key.replace(/_/g, ' ')}: {value ? 'YES' : 'NO'}
                                    </li>
                                )
                            })}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
