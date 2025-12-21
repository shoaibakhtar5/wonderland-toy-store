import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthProvider';
import { useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartProvider';
import { FavoritesProvider } from './context/FavoritesProvider';
import { AlertProvider } from './context/AlertProvider';
import { NotificationProvider } from './context/NotificationProvider';
import MainLayout from './components/MainLayout';
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Shop from './pages/Shop';
import Collections from './pages/Collections';
import CollectionDetails from './pages/CollectionDetails';
import Favorites from './pages/Favorites';
import MyOrders from './pages/MyOrders';
import CustomerSettings from './pages/CustomerSettings';

const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  if (user && (user.role === 'full_admin' || user.role === 'partial_admin')) {
    return children;
  }
  return <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <NotificationProvider>
          <AlertProvider>
            <CartProvider>
              <FavoritesProvider>
                <Routes>
                  {/* Public Routes with Layout */}
                  <Route element={<MainLayout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/shop" element={<Shop />} />
                    <Route path="/collections" element={<Collections />} />
                    <Route path="/collections/:id" element={<CollectionDetails />} />
                    <Route path="/product/:id" element={<ProductDetails />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/checkout" element={<Checkout />} />
                    <Route path="/favorites" element={<Favorites />} />
                    <Route path="/my-orders" element={<MyOrders />} />
                    <Route path="/settings" element={<CustomerSettings />} />
                  </Route>

                  {/* Admin Route (No Navbar/Drawer) */}
                  <Route path="/admin" element={
                    <AdminRoute>
                      <AdminDashboard />
                    </AdminRoute>
                  } />
                </Routes>
              </FavoritesProvider>
            </CartProvider>
          </AlertProvider>
        </NotificationProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
