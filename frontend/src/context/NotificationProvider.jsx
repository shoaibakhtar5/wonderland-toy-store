import React, { useState, useCallback } from 'react';
import { CheckCircle, XCircle, Info, AlertTriangle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { NotificationContext } from './NotificationContext.js';

const NotificationIcon = ({ type }) => {
    const icons = {
        success: <CheckCircle className="w-6 h-6" />,
        error: <XCircle className="w-6 h-6" />,
        info: <Info className="w-6 h-6" />,
        warning: <AlertTriangle className="w-6 h-6" />
    };
    return icons[type] || icons.info;
};

const Notification = ({ notification, onClose }) => {
    const colors = {
        success: 'bg-green-500',
        error: 'bg-red-500',
        info: 'bg-blue-500',
        warning: 'bg-yellow-500'
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.8, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="bg-white rounded-2xl shadow-2xl p-6 max-w-md w-full mx-4 border-2 border-gray-100"
        >
            <div className="flex items-start gap-4">
                <div className={`${colors[notification.type]} text-white p-3 rounded-xl flex-shrink-0`}>
                    <NotificationIcon type={notification.type} />
                </div>

                <div className="flex-1 min-w-0">
                    {notification.title && (
                        <h3 className="font-black text-gray-800 text-lg mb-1">
                            {notification.title}
                        </h3>
                    )}
                    <p className="text-gray-600 font-medium">
                        {notification.message}
                    </p>
                </div>

                <button
                    onClick={onClose}
                    className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-lg hover:bg-gray-100 flex-shrink-0"
                >
                    <X className="w-5 h-5" />
                </button>
            </div>
        </motion.div>
    );
};

export const NotificationProvider = ({ children }) => {
    const [notifications, setNotifications] = useState([]);

    const showNotification = useCallback(({ type = 'info', title, message, duration = 4000 }) => {
        const id = Date.now();
        const notification = { id, type, title, message };

        setNotifications(prev => [...prev, notification]);

        if (duration > 0) {
            setTimeout(() => {
                setNotifications(prev => prev.filter(n => n.id !== id));
            }, duration);
        }

        return id;
    }, []);

    const hideNotification = useCallback((id) => {
        setNotifications(prev => prev.filter(n => n.id !== id));
    }, []);

    const success = useCallback((message, title = 'Success!') => {
        return showNotification({ type: 'success', title, message });
    }, [showNotification]);

    const error = useCallback((message, title = 'Error') => {
        return showNotification({ type: 'error', title, message });
    }, [showNotification]);

    const info = useCallback((message, title = 'Info') => {
        return showNotification({ type: 'info', title, message });
    }, [showNotification]);

    const warning = useCallback((message, title = 'Warning') => {
        return showNotification({ type: 'warning', title, message });
    }, [showNotification]);

    return (
        <NotificationContext.Provider value={{ showNotification, hideNotification, success, error, info, warning }}>
            {children}

            {/* Notification Container - Centered */}
            <div className="fixed inset-0 pointer-events-none z-[9999] flex items-start justify-center pt-20">
                <div className="flex flex-col gap-3 pointer-events-auto">
                    <AnimatePresence>
                        {notifications.map(notification => (
                            <Notification
                                key={notification.id}
                                notification={notification}
                                onClose={() => hideNotification(notification.id)}
                            />
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </NotificationContext.Provider>
    );
};
