import React from 'react';
import { useCart } from '../context/CartContext.js';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
    const { cart, removeFromCart, getCartTotal, clearCart } = useCart();
    const navigate = useNavigate();

    const handleCheckout = () => {
        if (cart.length === 0) return;
        console.log('Navigating to checkout...');
        navigate('/checkout');
    };

    return (
        <div className="container">
            <h2>Your Shopping Cart</h2>
            {cart.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <>
                    <div className="card">
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr>
                                    <th align="left">Product</th>
                                    <th align="left">Price</th>
                                    <th align="left">Qty</th>
                                    <th align="left">Total</th>
                                    <th align="left">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {cart.map(item => (
                                    <tr key={item.id} style={{ borderBottom: '1px solid #eee' }}>
                                        <td style={{ padding: '10px' }}>{item.name}</td>
                                        <td>${item.price}</td>
                                        <td>{item.quantity}</td>
                                        <td>${(item.price * item.quantity).toFixed(2)}</td>
                                        <td>
                                            <button onClick={() => removeFromCart(item.id)} className="btn btn-secondary">Remove</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <div style={{ marginTop: '20px', textAlign: 'right' }}>
                            <h3>Total: ${getCartTotal()}</h3>
                            <button onClick={handleCheckout} className="btn" style={{ marginTop: '10px' }}>Proceed to Checkout</button>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default Cart;
