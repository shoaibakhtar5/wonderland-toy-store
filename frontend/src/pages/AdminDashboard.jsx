import React, { useEffect, useState } from 'react';
import { getProducts, createProduct, deleteProduct, getStats } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, Settings, Plus, Trash2, AlertTriangle, Upload, Image as ImageIcon, LogOut, DollarSign, Package, Users } from 'lucide-react';
import AdminCustomers from './AdminCustomers';
import AdminOrders from './AdminOrders';
import AdminSettings from './AdminSettings';

const AdminDashboard = () => {
    const { logoutUser } = useAuth();
    const navigate = useNavigate();

    // API URL constant
    const API_BASE_URL = 'http://localhost:5000';

    // State
    const [activeTab, setActiveTab] = useState('orders'); // Default to orders as per requirement context? Or keep dashboard. Let's keep dashboard.
    // Changing default to 'dashboard' as it has stats.
    // Actually user asked "Open Orders Management Page" when clicked.
    // I will keep 'dashboard' as default but add 'orders'.

    const [products, setProducts] = useState([]);
    const [stats, setStats] = useState({ totalProducts: 0, lowStock: 0, revenue: 0, inventoryValue: 0 });
    const [showModal, setShowModal] = useState(false);
    const [loading, setLoading] = useState(false);

    // Product Form
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState('');
    const [stock, setStock] = useState('');
    const [type, setType] = useState('generic');
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);

    useEffect(() => {
        if (activeTab === 'dashboard') {
            fetchData();
        }
    }, [activeTab]);

    const fetchData = async () => {
        setLoading(true);
        try {
            const prodRes = await getProducts();
            setProducts(prodRes.data);
        } catch (err) {
            console.error('Failed to fetch products:', err);
        }

        try {
            const statsRes = await getStats();
            setStats(statsRes.data);
        } catch (err) {
            console.error('Failed to fetch stats:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        logoutUser();
        navigate('/login');
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleCreateProduct = async (e) => {
        e.preventDefault();
        const categoryMap = {
            'electronic': 1,
            'plush': 2,
            'board_game': 3,
            'educational': 4,
            'generic': 5
        };
        const categoryId = categoryMap[type] || 5;

        const formData = new FormData();
        formData.append('name', name);
        formData.append('description', description);
        formData.append('price', price);
        formData.append('stock', stock);
        formData.append('type', type);
        formData.append('category_id', categoryId);
        if (image) formData.append('image', image);

        try {
            await createProduct(formData);
            await fetchData(); // Wait for data to refresh to update stats immediately
            setShowModal(false);
            setName(''); setDescription(''); setPrice(''); setStock(''); setType('generic'); setImage(null); setPreview(null);
            alert('Product Created!');
        } catch (err) {
            alert('Failed to create product: ' + (err.response?.data?.error || err.message));
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure?')) {
            await deleteProduct(id);
            fetchData();
        }
    };

    // Helper to format image
    const getImageUrl = (url) => {
        if (!url) return null;
        if (url.startsWith('http')) return url;
        return `${API_BASE_URL}${url}`;
    };

    return (
        <div className="flex h-screen bg-[#f8fafc] text-gray-800 overflow-hidden font-sans">

            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-gray-100 hidden md:flex flex-col shadow-soft z-10">
                <div className="p-6">
                    <h1 className="text-2xl font-black text-gray-800 tracking-tight">
                        Wonder<span className="text-primary">land</span>
                    </h1>
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">Admin Console</p>
                </div>

                <nav className="flex-1 px-4 space-y-2">
                    <button
                        onClick={() => setActiveTab('dashboard')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-bold ${activeTab === 'dashboard' ? 'bg-primary text-white shadow-playful' : 'text-gray-500 hover:bg-gray-50 hover:text-primary'}`}
                    >
                        <LayoutDashboard className="w-5 h-5" />
                        Dashboard
                    </button>
                    <button
                        onClick={() => setActiveTab('orders')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-bold ${activeTab === 'orders' ? 'bg-primary text-white shadow-playful' : 'text-gray-500 hover:bg-gray-50 hover:text-primary'}`}
                    >
                        <Package className="w-5 h-5" />
                        Orders
                    </button>
                    <button
                        onClick={() => setActiveTab('customers')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-bold ${activeTab === 'customers' ? 'bg-primary text-white shadow-playful' : 'text-gray-500 hover:bg-gray-50 hover:text-primary'}`}
                    >
                        <Users className="w-5 h-5" />
                        Customers
                    </button>
                    <button
                        onClick={() => setActiveTab('settings')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-bold ${activeTab === 'settings' ? 'bg-primary text-white shadow-playful' : 'text-gray-500 hover:bg-gray-50 hover:text-primary'}`}
                    >
                        <Settings className="w-5 h-5" />
                        Settings
                    </button>
                </nav>

                <div className="p-4 border-t border-gray-100">
                    <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors font-bold">
                        <LogOut className="w-5 h-5" />
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto p-8 pt-24 md:pt-8 relative">

                {activeTab === 'dashboard' ? (
                    <>
                        {/* Header Stats */}
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8 mt-16 md:mt-0">
                            <div className="bg-white p-6 rounded-3xl shadow-soft border-2 border-white">
                                <h3 className="text-gray-500 text-xs font-bold uppercase mb-2">Total Products</h3>
                                <div className="text-3xl font-black text-primary">{stats.totalProducts}</div>
                            </div>
                            <div className="bg-white p-6 rounded-3xl shadow-soft border-2 border-white">
                                <h3 className="text-gray-500 text-xs font-bold uppercase mb-2">Low Stock</h3>
                                <div className="text-3xl font-black text-secondary flex items-center gap-2">
                                    {stats.lowStock} <AlertTriangle className="w-6 h-6 inline" />
                                </div>
                            </div>
                            <div className="bg-white p-6 rounded-3xl shadow-soft border-2 border-white">
                                <h3 className="text-gray-500 text-xs font-bold uppercase mb-2">Total Revenue</h3>
                                <div className="text-3xl font-black text-green-500">${stats.revenue}</div>
                            </div>
                            <div className="bg-white p-6 rounded-3xl shadow-soft border-2 border-white">
                                <h3 className="text-gray-500 text-xs font-bold uppercase mb-2">Inventory Value</h3>
                                <div className="text-3xl font-black text-blue-500 text-nowrap flex items-center gap-1"><DollarSign className="w-6 h-6" /> {stats.inventoryValue}</div>
                            </div>
                        </div>

                        {/* Product Table Section */}
                        <div className="bg-white rounded-3xl shadow-soft border-2 border-white p-8">
                            <div className="flex justify-between items-center mb-8">
                                <h2 className="text-2xl font-black text-gray-800">Inventory</h2>
                                <button onClick={() => setShowModal(true)} className="btn btn-primary flex items-center gap-2 py-2 px-4 text-sm">
                                    <Plus className="w-4 h-4" /> Add Product
                                </button>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="border-b-2 border-gray-100 text-gray-400 text-xs font-black uppercase tracking-wider">
                                            <th className="py-4 px-4">Image</th>
                                            <th className="py-4 px-4">Product</th>
                                            <th className="py-4 px-4">Type</th>
                                            <th className="py-4 px-4">Price</th>
                                            <th className="py-4 px-4">Stock</th>
                                            <th className="py-4 px-4 text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-50">
                                        {products.map(p => (
                                            <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                                                <td className="py-4 px-4">
                                                    {p.image_url ? (
                                                        <img src={getImageUrl(p.image_url)} alt={p.name} className="w-12 h-12 rounded-xl object-contain bg-gray-50 border border-gray-100" />
                                                    ) : (
                                                        <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center text-gray-400">
                                                            <ImageIcon className="w-6 h-6" />
                                                        </div>
                                                    )}
                                                </td>
                                                <td className="py-4 px-4 font-bold text-gray-700">{p.name}</td>
                                                <td className="py-4 px-4">
                                                    <span className="px-3 py-1 rounded-lg text-xs font-bold bg-blue-50 text-blue-500 capitalize">
                                                        {p.type}
                                                    </span>
                                                </td>
                                                <td className="py-4 px-4 font-bold text-gray-600">${p.price}</td>
                                                <td className="py-4 px-4">
                                                    <span className={`px-3 py-1 rounded-lg text-xs font-bold ${p.stock < 5 ? 'bg-red-100 text-red-500' : 'bg-green-100 text-green-500'}`}>
                                                        {p.stock}
                                                    </span>
                                                </td>
                                                <td className="py-4 px-4 text-right">
                                                    <button onClick={() => handleDelete(p.id)} className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </>
                ) : activeTab === 'orders' ? (
                    <AdminOrders />
                ) : activeTab === 'customers' ? (
                    <AdminCustomers />
                ) : (
                    <AdminSettings />
                )}
            </main>

            {/* Add Product Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 overflow-y-auto">
                    <div className="bg-white w-full max-w-lg p-8 rounded-3xl shadow-xl relative animate-in zoom-in-95 duration-200">
                        <button onClick={() => setShowModal(false)} className="absolute top-4 right-4 p-2 bg-gray-100 rounded-full hover:bg-gray-200 text-gray-500">✕</button>
                        <h2 className="text-2xl font-black mb-6 text-gray-800">Add New Product</h2>

                        <form onSubmit={handleCreateProduct} className="space-y-4">
                            {/* Image Upload Area */}
                            <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-2xl p-6 hover:border-primary hover:bg-blue-50 transition-all cursor-pointer relative group bg-gray-50">
                                <input
                                    type="file"
                                    onChange={handleFileChange}
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                    accept="image/*"
                                />
                                {preview ? (
                                    <div className="relative w-full h-48">
                                        <img src={preview} alt="Preview" className="w-full h-full object-contain rounded-xl" />
                                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity rounded-xl">
                                            <p className="text-white font-bold">Change Image</p>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="text-center">
                                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                                            <Upload className="w-8 h-8 text-primary" />
                                        </div>
                                        <p className="text-sm text-gray-600 font-bold">Click to upload image</p>
                                        <p className="text-xs text-gray-400">PNG, JPG, WebP up to 5MB</p>
                                    </div>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-600 mb-1">Product Name</label>
                                <input value={name} onChange={e => setName(e.target.value)} required className="input-field" placeholder="e.g. Cyber Robot" />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold text-gray-600 mb-1">Price ($)</label>
                                    <input value={price} type="number" onChange={e => setPrice(e.target.value)} required className="input-field" placeholder="0.00" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-600 mb-1">Stock</label>
                                    <input value={stock} type="number" onChange={e => setStock(e.target.value)} required className="input-field" placeholder="0" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-600 mb-1">Type</label>
                                <select value={type} onChange={e => setType(e.target.value)} className="input-field bg-gray-50 cursor-pointer">
                                    <option value="generic">Generic</option>
                                    <option value="electronic">Electronic</option>
                                    <option value="plush">Plush</option>
                                    <option value="board_game">Board Game</option>
                                    <option value="educational">Educational</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-600 mb-1">Description</label>
                                <textarea value={description} onChange={e => setDescription(e.target.value)} required className="input-field h-24" placeholder="Product details..."></textarea>
                            </div>

                            <button type="submit" className="btn btn-primary w-full mt-4">Create Product</button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
