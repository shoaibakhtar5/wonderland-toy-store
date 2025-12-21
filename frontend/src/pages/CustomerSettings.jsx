import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext.js';
import { useAlert } from '../context/AlertContext.js';
import { User, Lock, Shield, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CustomerSettings = () => {
    const { user, loginUser } = useAuth();
    const { showAlert } = useAlert();
    const navigate = useNavigate();

    // Profile Form State
    const [profile, setProfile] = useState({ name: user?.name || '', email: user?.email || '' });

    // Password Form State
    const [password, setPassword] = useState({ oldPassword: '', newPassword: '', confirmPassword: '' });

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:5000/api/customer/profile', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify(profile)
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.error || 'Failed to update profile');

            // Update local user state
            loginUser({ ...user, name: profile.name, email: profile.email }, localStorage.getItem('token'));
            showAlert('Success', 'Profile updated successfully', 'success');
        } catch (err) {
            showAlert('Error', err.message, 'error');
        }
    };

    const handleUpdatePassword = async (e) => {
        e.preventDefault();

        if (password.newPassword !== password.confirmPassword) {
            showAlert('Error', 'New passwords do not match', 'error');
            return;
        }

        try {
            const response = await fetch('http://localhost:5000/api/customer/change-password', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify({ oldPassword: password.oldPassword, newPassword: password.newPassword })
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.error || 'Failed to update password');

            showAlert('Success', 'Password updated successfully', 'success');
            setPassword({ oldPassword: '', newPassword: '', confirmPassword: '' });
        } catch (err) {
            showAlert('Error', err.message, 'error');
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-12 px-4">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="flex items-center gap-4 mb-8">
                    <button onClick={() => navigate(-1)} className="p-2 hover:bg-white/50 rounded-xl transition-colors">
                        <ArrowLeft className="w-6 h-6 text-gray-600" />
                    </button>
                    <div>
                        <h1 className="text-4xl font-black text-gray-800">My Settings</h1>
                        <p className="text-gray-500 font-medium mt-1">Manage your profile and security</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Profile Settings */}
                    <div className="bg-white p-8 rounded-3xl shadow-soft border-2 border-white">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="p-3 bg-blue-100 rounded-xl">
                                <User className="w-6 h-6 text-blue-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-800">Profile Settings</h2>
                        </div>

                        <form onSubmit={handleUpdateProfile} className="space-y-5">
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Full Name</label>
                                <input
                                    type="text"
                                    value={profile.name}
                                    onChange={e => setProfile({ ...profile, name: e.target.value })}
                                    className="input-field bg-gray-50 focus:bg-white"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Email Address</label>
                                <input
                                    type="email"
                                    value={profile.email}
                                    onChange={e => setProfile({ ...profile, email: e.target.value })}
                                    className="input-field bg-gray-50 focus:bg-white"
                                    required
                                />
                            </div>
                            <button type="submit" className="btn btn-primary w-full py-3 mt-4">
                                Update Profile
                            </button>
                        </form>
                    </div>

                    {/* Security Settings */}
                    <div className="bg-white p-8 rounded-3xl shadow-soft border-2 border-white">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="p-3 bg-purple-100 rounded-xl">
                                <Lock className="w-6 h-6 text-purple-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-800">Change Password</h2>
                        </div>

                        <form onSubmit={handleUpdatePassword} className="space-y-5">
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Current Password</label>
                                <input
                                    type="password"
                                    value={password.oldPassword}
                                    onChange={e => setPassword({ ...password, oldPassword: e.target.value })}
                                    className="input-field bg-gray-50 focus:bg-white"
                                    required
                                    placeholder="Enter current password"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">New Password</label>
                                <input
                                    type="password"
                                    value={password.newPassword}
                                    onChange={e => setPassword({ ...password, newPassword: e.target.value })}
                                    className="input-field bg-gray-50 focus:bg-white"
                                    required
                                    placeholder="Min 8 characters"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Confirm New Password</label>
                                <input
                                    type="password"
                                    value={password.confirmPassword}
                                    onChange={e => setPassword({ ...password, confirmPassword: e.target.value })}
                                    className="input-field bg-gray-50 focus:bg-white"
                                    required
                                    placeholder="Re-enter new password"
                                />
                            </div>
                            <button type="submit" className="btn btn-primary w-full py-3 mt-4">
                                Update Password
                            </button>
                        </form>
                    </div>

                    {/* Security Tip Card */}
                    <div className="bg-gradient-to-br from-primary to-purple-600 p-8 rounded-3xl shadow-soft text-white flex flex-col justify-between lg:col-span-2">
                        <div className="flex items-start gap-4">
                            <Shield className="w-8 h-8 flex-shrink-0" />
                            <div>
                                <h3 className="text-2xl font-black mb-2">Security Tips</h3>
                                <ul className="text-white/90 font-medium space-y-2">
                                    <li>• Use a strong, unique password for your account</li>
                                    <li>• Never share your password with anyone</li>
                                    <li>• Update your password regularly for better security</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CustomerSettings;
