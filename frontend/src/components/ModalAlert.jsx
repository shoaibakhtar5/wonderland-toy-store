import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, AlertCircle, CheckCircle, Info } from 'lucide-react';

/* 
 * ModalAlert Component
 * Replaces native browser alerts with a modern, centered UI.
 * Improves UX by providing clear context and preventing blocking behavior.
 */
const ModalAlert = ({ isOpen, onClose, title, message, type = 'info', onConfirm, confirmText = 'OK', cancelText = 'Cancel' }) => {

    // Determine styles based on alert type
    const getStyles = () => {
        switch (type) {
            case 'error': return { icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-50', button: 'btn-error' };
            case 'success': return { icon: CheckCircle, color: 'text-green-500', bg: 'bg-green-50', button: 'btn-success' };
            case 'warning': return { icon: AlertCircle, color: 'text-yellow-500', bg: 'bg-yellow-50', button: 'btn-warning' };
            default: return { icon: Info, color: 'text-blue-500', bg: 'bg-blue-50', button: 'btn-primary' };
        }
    };

    const styles = getStyles();
    const Icon = styles.icon;

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                    />

                    {/* Modal Content */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl p-6 border-2 border-white overflow-hidden"
                    >
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <div className="flex flex-col items-center text-center">
                            <div className={`w-16 h-16 ${styles.bg} rounded-full flex items-center justify-center mb-4`}>
                                <Icon className={`w-8 h-8 ${styles.color}`} />
                            </div>

                            <h3 className="text-2xl font-black text-gray-800 mb-2">
                                {title}
                            </h3>

                            <p className="text-gray-500 font-medium mb-8 leading-relaxed">
                                {message}
                            </p>

                            <div className="flex gap-3 w-full">
                                {onConfirm && (
                                    <button
                                        onClick={onClose}
                                        className="flex-1 py-3 rounded-xl font-bold text-gray-500 hover:bg-gray-50 hover:text-gray-700 transition-colors"
                                    >
                                        {cancelText}
                                    </button>
                                )}
                                <button
                                    onClick={() => {
                                        if (onConfirm) onConfirm();
                                        onClose();
                                    }}
                                    className={`flex-1 py-3 rounded-xl font-bold text-white shadow-lg shadow-blue-200 transition-transform active:scale-95 ${type === 'error' ? 'bg-red-500 hover:bg-red-600' : 'bg-primary hover:bg-blue-600'}`}
                                >
                                    {confirmText}
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default ModalAlert;
