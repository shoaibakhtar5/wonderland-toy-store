import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import CartDrawer from '../components/CartDrawer';

const MainLayout = () => {
    const location = useLocation();
    const isAdmin = location.pathname.startsWith('/admin');

    // If we are in admin, we don't render the Navbar/Drawer here. 
    // Ideally we would split this into two layouts, but for now this works 
    // to strictly hide it as requested, or we use Outlet structure.

    // Better approach: Public Layout only. Admin Layout separate.
    // But since this replaces the global App structure:

    return (
        <>
            {!isAdmin && (
                <>
                    <Navbar />
                    <CartDrawer />
                </>
            )}

            {/* Add padding-top to prevent overlap on public pages, but not on Admin/Login where we control layout */}
            <div className={!isAdmin && !['/login', '/register'].includes(location.pathname) ? 'pt-24' : ''}>
                <Outlet />
            </div>
        </>
    );
};

export default MainLayout;
