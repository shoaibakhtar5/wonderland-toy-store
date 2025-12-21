import React, { useEffect, useState } from 'react';
import { getAnnouncements, createAnnouncement, updateAnnouncement, deleteAnnouncement, toggleAnnouncement } from '../services/api';
import { Plus, Edit2, Trash2, Power, PowerOff, Megaphone, Calendar, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNotification } from '../context/NotificationContext.js';

const AdminAnnouncements = () => {
    const [announcements, setAnnouncements] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const { success, error } = useNotification();

    // Form state
    const [title, setTitle] = useState('');
    const [message, setMessage] = useState('');
    const [isActive, setIsActive] = useState(true);
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    useEffect(() => {
        fetchAnnouncements();
    }, []);

    const fetchAnnouncements = async () => {
        setLoading(true);
        try {
            const res = await getAnnouncements();
            setAnnouncements(res.data);
        } catch (err) {
            console.error('Failed to fetch announcements:', err);
            error('Failed to load announcements');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const data = {
            title: title.trim(),
            message: message.trim(),
            is_active: isActive,
            start_date: startDate || null,
            end_date: endDate || null
        };

        try {
            if (editingId) {
                await updateAnnouncement(editingId, data);
                success('Announcement updated successfully!');
            } else {
                await createAnnouncement(data);
                success('Announcement created successfully!');
            }
            resetForm();
            fetchAnnouncements();
        } catch (err) {
            error(err.response?.data?.error || 'Failed to save announcement');
        }
    };

    const handleEdit = (announcement) => {
        setEditingId(announcement.id);
        setTitle(announcement.title);
        setMessage(announcement.message);
        setIsActive(announcement.is_active);
        setStartDate(announcement.start_date ? announcement.start_date.slice(0, 16) : '');
        setEndDate(announcement.end_date ? announcement.end_date.slice(0, 16) : '');
        setShowModal(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this announcement?')) {
            try {
                await deleteAnnouncement(id);
                success('Announcement deleted successfully!');
                fetchAnnouncements();
            } catch (err) {
                error('Failed to delete announcement');
            }
        }
    };

    const handleToggle = async (id) => {
        try {
            await toggleAnnouncement(id);
            fetchAnnouncements();
        } catch (err) {
            error('Failed to toggle announcement status');
        }
    };

    const resetForm = () => {
        setTitle('');
        setMessage('');
        setIsActive(true);
        setStartDate('');
        setEndDate('');
        setEditingId(null);
        setShowModal(false);
    };

    const getStatusBadge = (announcement) => {
        const now = new Date();
        const start = announcement.start_date ? new Date(announcement.start_date) : null;
        const end = announcement.end_date ? new Date(announcement.end_date) : null;

        if (!announcement.is_active) {
            return <span className="px-3 py-1 rounded-lg text-xs font-bold bg-gray-100 text-gray-500">Inactive</span>;
        }
        if (end && end < now) {
            return <span className="px-3 py-1 rounded-lg text-xs font-bold bg-red-100 text-red-500">Expired</span>;
        }
        if (start && start > now) {
            return <span className="px-3 py-1 rounded-lg text-xs font-bold bg-yellow-100 text-yellow-600">Scheduled</span>;
        }
        return <span className="px-3 py-1 rounded-lg text-xs font-bold bg-green-100 text-green-500">Active</span>;
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-primary"></div>
            </div>
        );
    }

    return (
        <div className="mt-16 md:mt-0">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                    <div className="p-4 bg-yellow-100 rounded-2xl">
                        <Megaphone className="w-8 h-8 text-yellow-600" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-gray-800">Announcements</h1>
                        <p className="text-gray-500 font-medium">Manage public announcements</p>
                    </div>
                </div>
                <button
                    onClick={() => setShowModal(true)}
                    className="btn btn-primary flex items-center gap-2"
                >
                    <Plus className="w-5 h-5" />
                    Create Announcement
                </button>
            </div>

            {/* Announcements List */}
            <div className="bg-white rounded-3xl shadow-soft border-2 border-white p-8">
                {announcements.length === 0 ? (
                    <div className="text-center py-12">
                        <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Megaphone className="w-10 h-10 text-gray-400" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">No Announcements Yet</h3>
                        <p className="text-gray-500">Create your first announcement to get started!</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {announcements.map((announcement, index) => (
                            <motion.div
                                key={announcement.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="border-2 border-gray-100 rounded-2xl p-6 hover:border-primary/20 transition-all"
                            >
                                <div className="flex items-start justify-between gap-4">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <h3 className="text-xl font-black text-gray-800">{announcement.title}</h3>
                                            {getStatusBadge(announcement)}
                                        </div>
                                        <p className="text-gray-600 mb-4">{announcement.message}</p>

                                        <div className="flex items-center gap-6 text-sm text-gray-400">
                                            {announcement.start_date && (
                                                <div className="flex items-center gap-2">
                                                    <Calendar className="w-4 h-4" />
                                                    <span>Start: {new Date(announcement.start_date).toLocaleDateString()}</span>
                                                </div>
                                            )}
                                            {announcement.end_date && (
                                                <div className="flex items-center gap-2">
                                                    <Calendar className="w-4 h-4" />
                                                    <span>End: {new Date(announcement.end_date).toLocaleDateString()}</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => handleToggle(announcement.id)}
                                            className={`p-2 rounded-lg transition-colors ${announcement.is_active
                                                ? 'text-green-500 hover:bg-green-50'
                                                : 'text-gray-400 hover:bg-gray-50'
                                                }`}
                                            title={announcement.is_active ? 'Deactivate' : 'Activate'}
                                        >
                                            {announcement.is_active ? <Power className="w-5 h-5" /> : <PowerOff className="w-5 h-5" />}
                                        </button>
                                        <button
                                            onClick={() => handleEdit(announcement)}
                                            className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                                        >
                                            <Edit2 className="w-5 h-5" />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(announcement.id)}
                                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>

            {/* Create/Edit Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 overflow-y-auto">
                    <div className="bg-white w-full max-w-2xl p-8 rounded-3xl shadow-xl relative animate-in zoom-in-95 duration-200 my-8">
                        <button
                            onClick={resetForm}
                            className="absolute top-4 right-4 p-2 bg-gray-100 rounded-full hover:bg-gray-200 text-gray-500"
                        >
                            ✕
                        </button>

                        <h2 className="text-2xl font-black mb-6 text-gray-800">
                            {editingId ? 'Edit Announcement' : 'Create Announcement'}
                        </h2>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-bold text-gray-600 mb-1">
                                    Title <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    className="input-field"
                                    placeholder="e.g., Winter Sale 🎉"
                                    required
                                    maxLength={255}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-600 mb-1">
                                    Message <span className="text-red-500">*</span>
                                </label>
                                <textarea
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    className="input-field h-32"
                                    placeholder="e.g., Get up to 50% off on all plush toys!"
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold text-gray-600 mb-1">
                                        Start Date (Optional)
                                    </label>
                                    <input
                                        type="datetime-local"
                                        value={startDate}
                                        onChange={(e) => setStartDate(e.target.value)}
                                        className="input-field"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-600 mb-1">
                                        End Date (Optional)
                                    </label>
                                    <input
                                        type="datetime-local"
                                        value={endDate}
                                        onChange={(e) => setEndDate(e.target.value)}
                                        className="input-field"
                                    />
                                </div>
                            </div>

                            <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-xl">
                                <input
                                    type="checkbox"
                                    id="isActive"
                                    checked={isActive}
                                    onChange={(e) => setIsActive(e.target.checked)}
                                    className="w-5 h-5 text-primary rounded focus:ring-2 focus:ring-primary"
                                />
                                <label htmlFor="isActive" className="text-sm font-bold text-gray-700 cursor-pointer">
                                    Active (visible to customers)
                                </label>
                            </div>

                            <div className="flex gap-3 mt-6">
                                <button type="submit" className="btn btn-primary flex-1">
                                    {editingId ? 'Update Announcement' : 'Create Announcement'}
                                </button>
                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="btn btn-secondary"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminAnnouncements;
