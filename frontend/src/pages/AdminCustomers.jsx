import React, { useEffect, useState } from 'react';
import { getCustomers } from '../services/api';
import { User, Mail, Shield, Calendar } from 'lucide-react';

const AdminCustomers = () => {
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCustomers();
    }, []);

    const fetchCustomers = async () => {
        try {
            const { data } = await getCustomers();
            setCustomers(data);
        } catch (err) {
            console.error('Failed to fetch customers:', err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="p-8 text-center text-gray-400 font-bold">Loading Customers...</div>;

    return (
        <div className="animate-in fade-in slide-in-from-right-4">
            <div className="mb-8">
                <h2 className="text-3xl font-black text-gray-800 mb-2">Customers</h2>
                <p className="text-gray-500 font-medium">View and manage your registered users.</p>
            </div>

            <div className="bg-white rounded-3xl shadow-soft border-2 border-white overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b-2 border-gray-100 text-gray-400 text-xs font-black uppercase tracking-wider bg-gray-50/50">
                                <th className="py-5 px-6">User</th>
                                <th className="py-5 px-6">Email Address</th>
                                <th className="py-5 px-6">Role</th>
                                <th className="py-5 px-6">Joined Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {customers.map((user) => (
                                <tr key={user.id} className="hover:bg-blue-50/50 transition-colors group">
                                    <td className="py-4 px-6">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                                <User className="w-5 h-5" />
                                            </div>
                                            <span className="font-bold text-gray-700">{user.name}</span>
                                        </div>
                                    </td>
                                    <td className="py-4 px-6">
                                        <div className="flex items-center gap-2 text-gray-500 font-medium">
                                            <Mail className="w-4 h-4 text-gray-300 group-hover:text-primary transition-colors" />
                                            {user.email}
                                        </div>
                                    </td>
                                    <td className="py-4 px-6">
                                        <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-bold capitalize ${user.role === 'admin' ? 'bg-purple-100 text-purple-600' : 'bg-green-100 text-green-600'}`}>
                                            {user.role === 'admin' && <Shield className="w-3 h-3" />} {user.role}
                                        </span>
                                    </td>
                                    <td className="py-4 px-6 text-gray-400 font-bold text-sm">
                                        <div className="flex items-center gap-2">
                                            <Calendar className="w-4 h-4 text-gray-300" />
                                            {new Date(user.created_at).toLocaleDateString()}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {customers.length === 0 && (
                                <tr>
                                    <td colSpan="4" className="py-8 text-center text-gray-400 font-bold">No customers found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminCustomers;
