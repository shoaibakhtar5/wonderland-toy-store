import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useAlert } from '../context/AlertContext';
import { Package } from 'lucide-react';

const AdminOrders = () => {
    const { user } = useAuth();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const { showAlert } = useAlert();

    const fetchOrders = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/admin/orders', {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            });
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.error || 'Failed to fetch orders');
            }
            const data = await response.json();
            setOrders(data);
        } catch (err) {
            // Only show alert if it's not just "no orders" or simple fetch fail, maybe just log or small toast
            // But for consistency with previous code:
            if (err.message !== 'Failed to fetch orders') { // Avoid spamming on load
                setError(err.message);
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const handleDispatch = async (orderId) => {
        try {
            const response = await fetch(`http://localhost:5000/api/admin/orders/${orderId}/dispatch`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            });
            if (!response.ok) throw new Error('Failed to dispatch order');

            // Update local state
            setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: 'shipped' } : o));

            showAlert('Success', 'Order dispatched successfully!', 'success');
        } catch (err) {
            showAlert('Error', err.message, 'error');
        }
    };

    if (loading) return <div className="p-4 text-center">Loading orders...</div>;
    if (error) return <div className="p-4 text-center text-red-500">{error}</div>;

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-black text-gray-800">Order Management</h2>
                    <p className="text-gray-500 font-medium mt-1">Track and manage customer orders.</p>
                </div>
                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100">
                    <span className="flex h-3 w-3 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                    </span>
                    <span className="text-sm font-bold text-gray-600">Live Updates</span>
                </div>
            </div>

            <div className="bg-white rounded-3xl shadow-soft border-2 border-white overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full text-left no-scrollbar">
                        <thead className="bg-gray-50/50 border-b border-gray-100">
                            <tr>
                                <th className="px-6 py-5 font-bold text-gray-400 uppercase tracking-wider text-xs">Order ID</th>
                                <th className="px-6 py-5 font-bold text-gray-400 uppercase tracking-wider text-xs">Customer</th>
                                <th className="px-6 py-5 font-bold text-gray-400 uppercase tracking-wider text-xs">Date</th>
                                <th className="px-6 py-5 font-bold text-gray-400 uppercase tracking-wider text-xs">Items</th>
                                <th className="px-6 py-5 font-bold text-gray-400 uppercase tracking-wider text-xs">Amount</th>
                                <th className="px-6 py-5 font-bold text-gray-400 uppercase tracking-wider text-xs">Status</th>
                                <th className="px-6 py-5 font-bold text-gray-400 uppercase tracking-wider text-xs text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {orders.map((order) => (
                                <tr key={order.id} className="group hover:bg-gray-50/80 transition-all duration-200">
                                    <td className="px-6 py-4 font-black text-gray-700">#{order.id}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-400 to-blue-600 flex items-center justify-center text-white font-bold text-xs">
                                                {order.customer_name ? order.customer_name.charAt(0).toUpperCase() : 'U'}
                                            </div>
                                            <div>
                                                <div className="font-bold text-gray-700">{order.customer_name || 'Unknown'}</div>
                                                <div className="text-xs text-gray-400 font-medium">{order.shipping_city || 'N/A'}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm font-medium text-gray-500">{new Date(order.created_at).toLocaleDateString()}</td>
                                    <td className="px-6 py-4 text-sm font-medium text-gray-500">
                                        {/* Placeholder for items count if available, or just icon */}
                                        <span className="flex items-center gap-1">
                                            <Package className="w-4 h-4 text-gray-300" />
                                            View
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 font-bold text-gray-700">${Number(order.total_price).toFixed(2)}</td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border ${order.status === 'pending' ? 'bg-amber-50 text-amber-600 border-amber-100' :
                                            order.status === 'shipped' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                                                order.status === 'delivered' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                                                    'bg-gray-50 text-gray-600 border-gray-100'
                                            }`}>
                                            <span className={`w-1.5 h-1.5 rounded-full ${order.status === 'pending' ? 'bg-amber-500' :
                                                order.status === 'shipped' ? 'bg-blue-500' :
                                                    order.status === 'delivered' ? 'bg-emerald-500' :
                                                        'bg-gray-500'
                                                }`}></span>
                                            {order.status === 'shipped' ? 'Dispatched' : order.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        {order.status === 'pending' ? (
                                            user.role === 'full_admin' ? (
                                                <button
                                                    onClick={() => handleDispatch(order.id)}
                                                    className="btn bg-gray-900 text-white hover:bg-black text-xs py-2 px-4 shadow-lg shadow-gray-200"
                                                >
                                                    Dispatch Order
                                                </button>
                                            ) : (
                                                <span className="text-gray-400 text-xs italic">View Only</span>
                                            )
                                        ) : (
                                            <span className="text-gray-300 font-medium text-xs">Completed</span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {orders.length === 0 && (
                        <div className="flex flex-col items-center justify-center py-16">
                            <div className="bg-gray-50 p-4 rounded-full mb-4">
                                <Package className="w-8 h-8 text-gray-300" />
                            </div>
                            <h3 className="text-gray-900 font-bold text-lg">No orders yet</h3>
                            <p className="text-gray-500 text-sm">When customers purchase items, they will appear here.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminOrders;
