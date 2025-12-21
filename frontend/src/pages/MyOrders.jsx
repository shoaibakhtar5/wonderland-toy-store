import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.js';
import { Package, Calendar, ChevronRight, ShoppingBag } from 'lucide-react';

const MyOrders = () => {
    const { user } = useAuth();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/orders/my', {
                    headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
                });
                if (!response.ok) throw new Error('Failed to fetch orders');
                const data = await response.json();
                setOrders(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    if (loading) return (
        <div className="flex justify-center items-center h-screen bg-[#f8fafc]">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
    );

    if (error) return <div className="p-8 text-center text-red-500">Error: {error}</div>;

    return (
        <div className="min-h-screen bg-[#f8fafc] py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <div className="flex items-center gap-4 mb-8">
                    <div className="p-3 bg-white rounded-2xl shadow-sm">
                        <ShoppingBag className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-gray-800">My Orders</h1>
                        <p className="text-gray-500 font-medium">Track your purchase history</p>
                    </div>
                </div>

                {orders.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center shadow-soft">
                        <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <h2 className="text-xl font-bold text-gray-800 mb-2">No orders yet</h2>
                        <p className="text-gray-500 mb-6">Looks like you haven't made any purchases yet.</p>
                        <a href="/shop" className="btn btn-primary inline-flex items-center gap-2">
                            Start Shopping
                        </a>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {orders.map((order) => (
                            <div key={order.id} className="bg-white rounded-3xl p-6 shadow-soft border-2 border-transparent hover:border-primary/10 transition-all group">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-gray-100">
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 bg-gray-50 rounded-xl">
                                            <Package className="w-6 h-6 text-gray-400" />
                                        </div>
                                        <div>
                                            <div className="text-sm text-gray-400 font-bold uppercase tracking-wider">Order #{order.id}</div>
                                            <div className="flex items-center gap-2 text-gray-500 text-sm mt-1">
                                                <Calendar className="w-4 h-4" />
                                                {new Date(order.created_at).toLocaleDateString()}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-end gap-1">
                                        <div className="text-2xl font-black text-gray-800">${order.total_price}</div>
                                        <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                                            order.status === 'shipped' ? 'bg-blue-100 text-blue-700' :
                                                order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                                                    'bg-gray-100 text-gray-700'
                                            }`}>
                                            {order.status === 'shipped' ? 'Dispatched' : order.status}
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    {order.items && order.items.map((item, idx) => (
                                        <div key={idx} className="flex justify-between items-center py-3 px-4 bg-gray-50 rounded-2xl flex-wrap gap-2">
                                            <div className="flex flex-col">
                                                <span className="font-bold text-gray-800">{item.name}</span>
                                                <span className="text-xs text-gray-400 font-bold">Qty: {item.quantity}</span>
                                            </div>
                                            <div className="flex flex-col items-end">
                                                {Number(item.discount_amount) > 0 ? (
                                                    <>
                                                        <span className="text-[10px] text-gray-400 line-through font-bold">${Number(item.original_price).toFixed(2)}</span>
                                                        <span className="text-secondary font-black">${Number(item.price).toFixed(2)}</span>
                                                    </>
                                                ) : (
                                                    <span className="font-bold text-gray-700">${Number(item.price).toFixed(2)}</span>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyOrders;
