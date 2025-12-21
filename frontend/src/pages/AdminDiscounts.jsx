import React, { useState, useEffect } from 'react';
import { getProducts, applyBulkDiscount, removeBulkDiscount } from '../services/api';
import { useNotification } from '../context/NotificationContext.js';
import { Search, Tag as LucideTag, Trash2, Check, X, AlertCircle, ShoppingBag, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AdminDiscounts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedIds, setSelectedIds] = useState([]);
    const [showModal, setShowModal] = useState(false);

    // Discount Form State
    const [discountType, setDiscountType] = useState('PERCENTAGE');
    const [discountValue, setDiscountValue] = useState('0');
    const [saleStartDate, setSaleStartDate] = useState('');
    const [saleEndDate, setSaleEndDate] = useState('');
    const [isApplying, setIsApplying] = useState(false);

    const { success, error: showError } = useNotification();

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const res = await getProducts();
            setProducts(res.data);
        } catch (err) {
            showError('Failed to fetch products');
        } finally {
            setLoading(false);
        }
    };

    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.type.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const toggleSelection = (id) => {
        setSelectedIds(prev =>
            prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
        );
    };

    const toggleAll = () => {
        if (selectedIds.length === filteredProducts.length) {
            setSelectedIds([]);
        } else {
            setSelectedIds(filteredProducts.map(p => p.id));
        }
    };

    const handleApplyBulk = async (e) => {
        e.preventDefault();
        setIsApplying(true);
        try {
            const discountData = {
                discount_type: discountType,
                discount_value: parseFloat(discountValue),
                is_discount_active: true,
                sale_start_date: saleStartDate || null,
                sale_end_date: saleEndDate || null
            };
            await applyBulkDiscount(selectedIds, discountData);
            success(`Successfully applied discount to ${selectedIds.length} products!`);
            setSelectedIds([]);
            setShowModal(false);
            fetchProducts();
        } catch (err) {
            showError(err.response?.data?.error || 'Failed to apply bulk discount');
        } finally {
            setIsApplying(false);
        }
    };

    const handleRemoveBulk = async () => {
        if (!window.confirm(`Are you sure you want to remove discounts from ${selectedIds.length} products?`)) return;
        try {
            await removeBulkDiscount(selectedIds);
            success(`Discounts removed from ${selectedIds.length} products`);
            setSelectedIds([]);
            fetchProducts();
        } catch (err) {
            showError('Failed to remove discounts');
        }
    };

    if (loading) return <div className="p-12 text-center text-gray-400 font-bold">Loading products...</div>;

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-8 rounded-3xl shadow-soft border-2 border-white">
                <div>
                    <h2 className="text-3xl font-black text-gray-800 flex items-center gap-3">
                        <LucideTag className="w-8 h-8 text-secondary" />
                        Discount & Sale Management
                    </h2>
                    <p className="text-gray-500 font-medium mt-1">Manage bulk discounts and seasonal sales for your toy collection.</p>
                </div>

                <div className="relative w-full md:w-96">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="Search products by name or type..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-primary focus:bg-white transition-all outline-none font-bold text-gray-600"
                    />
                </div>
            </div>

            {/* Bulk Action Bar */}
            <AnimatePresence>
                {selectedIds.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 bg-gray-900 text-white px-8 py-4 rounded-full shadow-2xl border border-white/10 flex items-center gap-8"
                    >
                        <div className="flex items-center gap-3">
                            <span className="bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center font-black text-sm">
                                {selectedIds.length}
                            </span>
                            <span className="font-bold text-sm">Products Selected</span>
                        </div>

                        <div className="h-6 w-px bg-white/20"></div>

                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => setShowModal(true)}
                                className="flex items-center gap-2 bg-secondary text-yellow-900 px-6 py-2 rounded-full font-black text-xs hover:scale-105 transition-transform"
                            >
                                <LucideTag className="w-4 h-4" /> Apply Sale
                            </button>
                            <button
                                onClick={handleRemoveBulk}
                                className="flex items-center gap-2 bg-red-500/10 text-red-400 px-6 py-2 rounded-full font-black text-xs hover:bg-red-500 hover:text-white transition-all border border-red-500/20"
                            >
                                <Trash2 className="w-4 h-4" /> Clear Sales
                            </button>
                            <button
                                onClick={() => setSelectedIds([])}
                                className="text-gray-400 hover:text-white transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Products Table */}
            <div className="bg-white rounded-3xl shadow-soft border-2 border-white overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full text-left">
                        <thead className="bg-gray-50/50 border-b border-gray-100">
                            <tr>
                                <th className="px-6 py-5">
                                    <input
                                        type="checkbox"
                                        checked={selectedIds.length === filteredProducts.length && filteredProducts.length > 0}
                                        onChange={toggleAll}
                                        className="w-5 h-5 rounded-md border-gray-300 text-primary focus:ring-primary cursor-pointer"
                                    />
                                </th>
                                <th className="px-6 py-5 font-bold text-gray-400 uppercase tracking-wider text-xs">Product</th>
                                <th className="px-6 py-5 font-bold text-gray-400 uppercase tracking-wider text-xs">Type</th>
                                <th className="px-6 py-5 font-bold text-gray-400 uppercase tracking-wider text-xs">Current Price</th>
                                <th className="px-6 py-5 font-bold text-gray-400 uppercase tracking-wider text-xs">Active Sale</th>
                                <th className="px-6 py-5 font-bold text-gray-400 uppercase tracking-wider text-xs">Discounted</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {filteredProducts.map((p) => (
                                <tr key={p.id} className={`group hover:bg-gray-50/80 transition-all duration-200 ${selectedIds.includes(p.id) ? 'bg-blue-50/30' : ''}`}>
                                    <td className="px-6 py-4">
                                        <input
                                            type="checkbox"
                                            checked={selectedIds.includes(p.id)}
                                            onChange={() => toggleSelection(p.id)}
                                            className="w-5 h-5 rounded-md border-gray-300 text-primary focus:ring-primary cursor-pointer"
                                        />
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-gray-100 overflow-hidden border border-gray-100 flex-shrink-0">
                                                {p.image_url ? (
                                                    <img src={`http://localhost:5000${p.image_url}`} alt={p.name} className="w-full h-full object-cover" />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center text-xl">🧸</div>
                                                )}
                                            </div>
                                            <span className="font-bold text-gray-700">{p.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="px-3 py-1 bg-gray-100 text-gray-500 rounded-lg text-[10px] font-black uppercase tracking-wider">
                                            {p.type}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 font-bold text-gray-600">${p.price}</td>
                                    <td className="px-6 py-4">
                                        {p.is_discount_active ? (
                                            <div className="flex items-center gap-2">
                                                <span className="bg-secondary/20 text-secondary border border-secondary/20 px-2 py-0.5 rounded text-[10px] font-black uppercase">
                                                    {p.discount_type === 'PERCENTAGE' ? `${p.discount_value}% OFF` : `$${p.discount_value} OFF`}
                                                </span>
                                            </div>
                                        ) : (
                                            <span className="text-gray-300 text-xs font-medium italic">No active sale</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4">
                                        {p.is_discount_active ? (
                                            <span className="text-primary font-black">
                                                ${p.discount_type === 'PERCENTAGE'
                                                    ? (p.price * (1 - p.discount_value / 100)).toFixed(2)
                                                    : (p.price - p.discount_value).toFixed(2)}
                                            </span>
                                        ) : (
                                            <span className="text-gray-400 font-bold">${p.price}</span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Discount Modal */}
            <AnimatePresence>
                {showModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden"
                        >
                            <div className="bg-gradient-to-r from-secondary to-yellow-500 p-8 text-yellow-950">
                                <h3 className="text-2xl font-black">Apply Bulk Discount</h3>
                                <p className="font-bold opacity-80">Configuring sale for {selectedIds.length} selected products.</p>
                            </div>

                            <form onSubmit={handleApplyBulk} className="p-8 space-y-6">
                                <div className="grid grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-black text-gray-700 mb-2 uppercase tracking-wider">Discount Type</label>
                                        <select
                                            value={discountType}
                                            onChange={(e) => setDiscountType(e.target.value)}
                                            className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-100 rounded-2xl outline-none focus:border-secondary font-bold text-gray-600"
                                        >
                                            <option value="PERCENTAGE">Percentage (%)</option>
                                            <option value="FIXED">Fixed Amount ($)</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-black text-gray-700 mb-2 uppercase tracking-wider">Value</label>
                                        <input
                                            type="number"
                                            value={discountValue}
                                            onChange={(e) => setDiscountValue(e.target.value)}
                                            className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-100 rounded-2xl outline-none focus:border-secondary font-bold text-gray-600"
                                            placeholder="0"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-black text-gray-700 mb-2 uppercase tracking-wider">Start Date</label>
                                        <input
                                            type="datetime-local"
                                            value={saleStartDate}
                                            onChange={(e) => setSaleStartDate(e.target.value)}
                                            className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-100 rounded-2xl outline-none focus:border-secondary font-bold text-gray-600 text-sm"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-black text-gray-700 mb-2 uppercase tracking-wider">End Date</label>
                                        <input
                                            type="datetime-local"
                                            value={saleEndDate}
                                            onChange={(e) => setSaleEndDate(e.target.value)}
                                            className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-100 rounded-2xl outline-none focus:border-secondary font-bold text-gray-600 text-sm"
                                        />
                                    </div>
                                </div>

                                <div className="bg-yellow-50 p-4 rounded-2xl border border-yellow-100 flex gap-3">
                                    <AlertCircle className="w-6 h-6 text-secondary flex-shrink-0" />
                                    <p className="text-xs font-bold text-yellow-800 leading-relaxed">
                                        This will overwrite any existing individual discounts on the selected products.
                                        Sale will be activated immediately unless start date is set.
                                    </p>
                                </div>

                                <div className="flex gap-4 pt-4">
                                    <button
                                        type="button"
                                        onClick={() => setShowModal(false)}
                                        className="flex-1 py-4 px-6 bg-gray-100 text-gray-500 rounded-2xl font-black hover:bg-gray-200 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={isApplying}
                                        className="flex-1 py-4 px-6 bg-secondary text-yellow-950 rounded-2xl font-black shadow-xl shadow-secondary/20 hover:scale-[1.02] transition-all disabled:opacity-50"
                                    >
                                        {isApplying ? 'Applying...' : 'Apply Discount'}
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default AdminDiscounts;
