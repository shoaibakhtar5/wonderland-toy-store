import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext.js';
import { useAlert } from '../context/AlertContext.js';
import { Shield, Plus, Users, Trash2 } from 'lucide-react';

const AdminSettings = () => {
    const { user } = useAuth();
    const { showAlert } = useAlert();
    const [admins, setAdmins] = useState([]);
    const [loading, setLoading] = useState(true);

    // Create Admin Form State
    const [newAdmin, setNewAdmin] = useState({ name: '', email: '', password: '' });

    // Update Credentials Form State
    const [credentials, setCredentials] = useState({ newEmail: '', oldPassword: '', newPassword: '' });

    const fetchAdmins = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/admin/list', {
                headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
            });
            if (response.ok) {
                const data = await response.json();
                setAdmins(data);
            }
        } catch (error) {
            console.error("Failed to fetch admins", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAdmins();
    }, []);

    const handleCreateAdmin = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:5000/api/admin/create', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify(newAdmin)
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.error || 'Failed to create admin');

            showAlert('Success', 'Admin created successfully', 'success');
            setNewAdmin({ name: '', email: '', password: '' });
            fetchAdmins();
        } catch (err) {
            showAlert('Error', err.message, 'error');
        }
    };

    const handleDeleteAdmin = async (adminId) => {
        if (!window.confirm("Are you sure you want to delete this admin? This action cannot be undone.")) return;

        try {
            const response = await fetch(`http://localhost:5000/api/admin/${adminId}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.error || 'Failed to delete admin');

            showAlert('Success', 'Admin deleted successfully', 'success');
            fetchAdmins(); // Refresh list
        } catch (err) {
            showAlert('Error', err.message, 'error');
        }
    };

    const handleUpdateCredentials = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:5000/api/admin/update-credentials', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify(credentials)
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.error || 'Failed to update credentials');

            showAlert('Success', 'Credentials updated successfully', 'success');
            setCredentials({ newEmail: '', oldPassword: '', newPassword: '' });
        } catch (err) {
            showAlert('Error', err.message, 'error');
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">

            {/* Header */}
            <div>
                <h2 className="text-3xl font-black text-gray-800">Admin Settings</h2>
                <p className="text-gray-500 font-medium mt-1">Manage admin access and your security settings.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* Admin Team Section - Only visible to Full Admins */}
                {user.role === 'full_admin' && (
                    <div className="bg-white p-8 rounded-3xl shadow-soft border-2 border-white lg:col-span-2">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="p-3 bg-purple-100 rounded-xl">
                                <Users className="w-6 h-6 text-purple-600" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-800">Admin Team</h3>
                        </div>

                        {/* Create Admin Form */}
                        <form onSubmit={handleCreateAdmin} className="bg-gray-50/50 p-6 rounded-2xl mb-8 border border-gray-100">
                            <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Add New Admin</h4>
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                <input
                                    type="text"
                                    placeholder="Full Name"
                                    value={newAdmin.name}
                                    onChange={(e) => setNewAdmin({ ...newAdmin, name: e.target.value })}
                                    className="input-field bg-white"
                                    required
                                />
                                <input
                                    type="email"
                                    placeholder="Email Address"
                                    value={newAdmin.email}
                                    onChange={(e) => setNewAdmin({ ...newAdmin, email: e.target.value })}
                                    className="input-field bg-white"
                                    required
                                />
                                <input
                                    type="password"
                                    placeholder="Password"
                                    value={newAdmin.password}
                                    onChange={(e) => setNewAdmin({ ...newAdmin, password: e.target.value })}
                                    className="input-field bg-white"
                                    required
                                />
                                <select
                                    value={newAdmin.role}
                                    onChange={(e) => setNewAdmin({ ...newAdmin, role: e.target.value })}
                                    className="input-field bg-white cursor-pointer"
                                >
                                    <option value="partial_admin">Low Control</option>
                                    <option value="full_admin">Full Access</option>
                                </select>
                            </div>
                            {/* Helper Text for Role */}
                            <div className="mt-2 text-xs text-gray-400 pl-1">
                                {newAdmin.role === 'full_admin' ? (
                                    <span className="text-purple-500 font-bold">Full Access: Can manage admins, settings, and orders.</span>
                                ) : (
                                    <span>Low Control: Can manage products and view orders only.</span>
                                )}
                            </div>
                            <button type="submit" className="btn btn-primary w-full mt-4 shadow-lg shadow-blue-200">
                                <Plus className="w-5 h-5" />
                                Create Account
                            </button>
                        </form>

                        <div className="border-t border-gray-100 pt-6">
                            <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Team Members</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {loading ? (
                                    <div className="text-center py-4 text-gray-400">Loading team...</div>
                                ) : (
                                    admins.map(admin => (
                                        <div key={admin.id} className="flex items-center justify-between p-4 rounded-2xl border border-gray-100 bg-white hover:border-purple-100 hover:shadow-sm transition-all group">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-100 to-purple-50 flex items-center justify-center text-purple-600 font-bold">
                                                    {admin.name.charAt(0).toUpperCase()}
                                                </div>
                                                <div>
                                                    <div className="font-bold text-gray-800">{admin.name}</div>
                                                    <div className="text-xs text-gray-400">{admin.email}</div>
                                                    <div className="text-[10px] font-bold uppercase tracking-wider text-purple-400 mt-1">{admin.role === 'full_admin' ? 'Full Access' : 'Low Control'}</div>
                                                </div>
                                            </div>

                                            {/* Delete Button (Only validation done on backend as well, but hide from UI if self) */}
                                            {user.role === 'full_admin' && user.id !== admin.id && (
                                                <button
                                                    onClick={() => handleDeleteAdmin(admin.id)}
                                                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors opacity-0 group-hover:opacity-100"
                                                    title="Delete Admin"
                                                >
                                                    <Trash2 className="w-5 h-5" />
                                                </button>
                                            )}
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {/* Security Section (Visible to all, for self-update) */}
                <div className={`bg-white p-8 rounded-3xl shadow-soft border-2 border-white ${user.role !== 'full_admin' ? 'lg:col-span-2' : ''}`}>
                    <div className="flex items-center gap-4 mb-6">
                        <div className="p-3 bg-blue-100 rounded-xl">
                            <Shield className="w-6 h-6 text-blue-600" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-800">My Security</h3>
                    </div>

                    <form onSubmit={handleUpdateCredentials} className="space-y-5">
                        <div>
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">New Email (Optional)</label>
                            <input
                                type="email"
                                placeholder={user?.email}
                                value={credentials.newEmail}
                                onChange={e => setCredentials({ ...credentials, newEmail: e.target.value })}
                                className="input-field bg-gray-50 focus:bg-white"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Current Password</label>
                            <input
                                type="password"
                                value={credentials.oldPassword}
                                onChange={e => setCredentials({ ...credentials, oldPassword: e.target.value })}
                                className="input-field bg-gray-50 focus:bg-white"
                                required
                                placeholder="Verify your identity"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">New Password</label>
                            <input
                                type="password"
                                value={credentials.newPassword}
                                onChange={e => setCredentials({ ...credentials, newPassword: e.target.value })}
                                className="input-field bg-gray-50 focus:bg-white"
                                required
                                placeholder="Min 8 characters"
                            />
                        </div>
                        <button type="submit" className="btn btn-primary w-full py-3 mt-2">
                            Update Credentials
                        </button>
                    </form>
                </div>

                <div className="bg-gradient-to-br from-primary to-purple-600 p-8 rounded-3xl shadow-soft text-white flex flex-col justify-between lg:col-span-1">
                    <div>
                        <h3 className="text-2xl font-black mb-2">Pro Tip</h3>
                        <p className="text-white/80 font-medium">Regularly rotating your admin password enhances system security.</p>
                    </div>
                    <div className="mt-8 bg-white/20 backdrop-blur-md rounded-xl p-4">
                        <p className="text-sm font-bold">Last Login: {new Date().toLocaleDateString()}</p>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default AdminSettings;
