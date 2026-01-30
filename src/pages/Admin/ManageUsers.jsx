import { useState, useEffect } from 'react';
import ProtectedLayout from '../../components/ProtectedLayout';

const ManageUsers = () => {
    const [users, setUsers] = useState([]);

    // Form State
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        fullName: '',
        avatar: null, // File object
        can_create_posts: true,
        can_edit_own_posts: true,
        can_delete_own_posts: false,
        can_edit_others_posts: false,
        can_delete_others_posts: false
    });

    const [editingUserId, setEditingUserId] = useState(null);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        const token = localStorage.getItem('token');
        const res = await fetch('http://localhost:5000/api/users', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) {
            const data = await res.json();
            console.log('Fetched users:', data);
            setUsers(data);
        }
    };

    const resetForm = () => {
        setFormData({
            username: '', password: '', fullName: '', avatar: null,
            can_create_posts: true, can_edit_own_posts: true, can_delete_own_posts: false, can_edit_others_posts: false, can_delete_others_posts: false
        });
        setEditingUserId(null);
    };

    const handleEditClick = (user) => {
        setEditingUserId(user.id);
        const p = user;
        setFormData({
            username: user.username,
            password: '',
            fullName: user.full_name || '',
            avatar: null, // Reset file input
            can_create_posts: !!p.can_create_posts,
            can_edit_own_posts: !!p.can_edit_own_posts,
            can_delete_own_posts: !!p.can_delete_own_posts,
            can_edit_others_posts: !!p.can_edit_others_posts,
            can_delete_others_posts: !!p.can_delete_others_posts
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem('token');

        const url = editingUserId
            ? `http://localhost:5000/api/users/${editingUserId}`
            : 'http://localhost:5000/api/users';

        const method = editingUserId ? 'PUT' : 'POST';

        const formPayload = new FormData();
        formPayload.append('fullName', formData.fullName);
        if (formData.avatar) {
            formPayload.append('avatar', formData.avatar);
        }

        const permissions = JSON.stringify({
            can_create_posts: formData.can_create_posts,
            can_edit_own_posts: formData.can_edit_own_posts,
            can_delete_own_posts: formData.can_delete_own_posts,
            can_edit_others_posts: formData.can_edit_others_posts,
            can_delete_others_posts: formData.can_delete_others_posts
        });
        formPayload.append('permissions', permissions);

        if (!editingUserId) {
            formPayload.append('username', formData.username);
            formPayload.append('password', formData.password);
        } else {
            if (formData.password) formPayload.append('password', formData.password);
        }

        try {
            const res = await fetch(url, {
                method,
                headers: {
                    // Content-Type is set automatically with FormData (boundary)
                    'Authorization': `Bearer ${token}`
                },
                body: formPayload
            });

            if (res.ok) {
                alert(editingUserId ? 'User updated' : 'User created');
                resetForm();
                fetchUsers();
            } else {
                const err = await res.json();
                alert(err.message);
            }
        } catch (error) {
            console.error(error);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete user?")) return;
        const token = localStorage.getItem('token');
        const res = await fetch(`http://localhost:5000/api/users/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) fetchUsers();
    };

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Manage Users</h1>

            {/* Form */}
            <div className="bg-neutral-800 p-6 rounded-lg mb-8 border border-neutral-700">
                <h2 className="text-xl font-bold mb-4">{editingUserId ? `Edit User` : 'Create New Admin'}</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {!editingUserId && (
                            <input
                                className="bg-neutral-900 border border-neutral-600 rounded p-2 text-white"
                                placeholder="Username"
                                value={formData.username}
                                onChange={e => setFormData({ ...formData, username: e.target.value })}
                                required
                            />
                        )}
                        <input
                            className="bg-neutral-900 border border-neutral-600 rounded p-2 text-white"
                            placeholder={editingUserId ? "New Password (leave empty to keep)" : "Password"}
                            type="password"
                            value={formData.password}
                            onChange={e => setFormData({ ...formData, password: e.target.value })}
                            required={!editingUserId}
                        />
                        <input
                            className="bg-neutral-900 border border-neutral-600 rounded p-2 text-white"
                            placeholder="Full Name"
                            value={formData.fullName}
                            onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                        />
                        <input
                            type="file"
                            accept="image/*"
                            className="bg-neutral-900 border border-neutral-600 rounded p-2 text-white"
                            onChange={e => setFormData({ ...formData, avatar: e.target.files[0] })}
                        />
                    </div>

                    <div className="border border-neutral-700 p-4 rounded bg-neutral-900/50">
                        <label className="block text-sm text-neutral-400 mb-2">Permissions</label>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
                            <label className="flex items-center space-x-2">
                                <input type="checkbox" checked={formData.can_create_posts} onChange={e => setFormData({ ...formData, can_create_posts: e.target.checked })} />
                                <span>Create Posts</span>
                            </label>
                            <label className="flex items-center space-x-2">
                                <input type="checkbox" checked={formData.can_edit_own_posts} onChange={e => setFormData({ ...formData, can_edit_own_posts: e.target.checked })} />
                                <span>Edit Own Posts</span>
                            </label>
                            <label className="flex items-center space-x-2">
                                <input type="checkbox" checked={formData.can_delete_own_posts} onChange={e => setFormData({ ...formData, can_delete_own_posts: e.target.checked })} />
                                <span>Delete Own Posts</span>
                            </label>
                            <label className="flex items-center space-x-2 text-red-300 font-bold">
                                <input type="checkbox" checked={formData.can_edit_others_posts} onChange={e => setFormData({ ...formData, can_edit_others_posts: e.target.checked })} />
                                <span>Edit ALL Posts</span>
                            </label>
                            <label className="flex items-center space-x-2 text-red-300 font-bold">
                                <input type="checkbox" checked={formData.can_delete_others_posts} onChange={e => setFormData({ ...formData, can_delete_others_posts: e.target.checked })} />
                                <span>Delete ALL Posts</span>
                            </label>
                        </div>
                    </div>

                    <div className="flex space-x-2">
                        <button type="submit" className="bg-white text-black px-4 py-2 rounded font-bold hover:bg-neutral-200">
                            {editingUserId ? 'Update User' : 'Create Admin'}
                        </button>
                        {editingUserId && (
                            <button
                                type="button"
                                onClick={resetForm}
                                className="bg-neutral-600 text-white px-4 py-2 rounded hover:bg-neutral-500"
                            >
                                Cancel Edit
                            </button>
                        )}
                    </div>
                </form>
            </div>

            {/* User List */}
            <div className="grid grid-cols-1 gap-4">
                {users.map(u => (
                    <div key={u.id} className="bg-neutral-900 p-4 rounded border border-neutral-800 flex justify-between items-center group">
                        <div className="flex items-center space-x-4">
                            {u.avatarUrl ? (
                                <>
                                    <img
                                        src={u.avatarUrl}
                                        alt={u.username}
                                        className="w-10 h-10 rounded-full bg-neutral-800 object-cover"
                                        onLoad={() => console.log('Image loaded:', u.avatarUrl)}
                                        onError={(e) => {
                                            console.error('Image failed to load:', u.avatarUrl);
                                            e.target.style.border = '2px solid red';
                                        }}
                                    />
                                </>
                            ) : (
                                <div className="w-10 h-10 rounded-full bg-neutral-700 flex items-center justify-center text-xs">
                                    {u.username?.[0]?.toUpperCase()}
                                </div>
                            )}
                            <div>
                                <div className="font-bold text-lg flex items-center">
                                    Admin {u.full_name}
                                    <span className="text-neutral-500 text-sm ml-2">(@{u.username})</span>
                                    {u.role === 'HEAD_ADMIN' && <span className="ml-2 bg-yellow-900 text-yellow-200 text-xs px-2 py-0.5 rounded">HEAD</span>}
                                </div>
                                {/* Simple Permission Summary */}
                                <div className="text-xs mt-1 text-neutral-500 flex space-x-2">
                                    {u.can_create_posts && <span className="bg-neutral-800 px-1 rounded text-neutral-400">Create</span>}
                                    {u.can_edit_others_posts && <span className="bg-red-900/30 px-1 rounded text-red-400">Edit All</span>}
                                    {u.can_delete_others_posts && <span className="bg-red-900/30 px-1 rounded text-red-400">Delete All</span>}
                                </div>
                            </div>
                        </div>
                        <div className="flex space-x-2">
                            <button
                                onClick={() => handleEditClick(u)}
                                className="px-3 py-1 bg-neutral-800 text-blue-400 rounded hover:bg-neutral-700"
                            >
                                Edit
                            </button>
                            {u.role !== 'HEAD_ADMIN' && (
                                <button onClick={() => handleDelete(u.id)} className="px-3 py-1 bg-neutral-800 text-red-500 rounded hover:bg-neutral-700">Delete</button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ManageUsers;
