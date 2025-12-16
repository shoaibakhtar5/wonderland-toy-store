import React, { createContext, useContext, useState, useCallback } from 'react';
import ModalAlert from '../components/ModalAlert';

const AlertContext = createContext();

export const useAlert = () => {
    const context = useContext(AlertContext);
    if (!context) {
        throw new Error('useAlert must be used within an AlertProvider');
    }
    return context;
};

export const AlertProvider = ({ children }) => {
    const [alertState, setAlertState] = useState({
        isOpen: false,
        title: '',
        message: '',
        type: 'info',
        onConfirm: null,
        confirmText: 'OK',
        cancelText: 'Cancel'
    });

    const showAlert = useCallback((title, message, type = 'info', onConfirm = null, confirmText = 'OK') => {
        setAlertState({
            isOpen: true,
            title,
            message,
            type,
            onConfirm,
            confirmText,
            cancelText: 'Cancel'
        });
    }, []);

    const closeAlert = useCallback(() => {
        setAlertState(prev => ({ ...prev, isOpen: false }));
    }, []);

    return (
        <AlertContext.Provider value={{ showAlert, closeAlert }}>
            {children}
            <ModalAlert
                {...alertState}
                onClose={closeAlert}
            />
        </AlertContext.Provider>
    );
};
