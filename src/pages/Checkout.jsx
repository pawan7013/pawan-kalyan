import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Truck, Receipt, CheckCircle, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';
import './Checkout.css';

const Checkout = () => {
    const { cart, totalPrice, clearCart } = useCart();
    const navigate = useNavigate();
    const [step, setStep] = useState(1); // 1: Address, 2: Payment, 3: Success
    const [formData, setFormData] = useState({
        fullName: '',
        address: '',
        city: '',
        zip: '',
        cardNumber: '',
        expiry: '',
        cvv: ''
    });

    const handleNext = (e) => {
        e.preventDefault();
        if (step === 1) {
            if (!formData.fullName || !formData.address || !formData.city || !formData.zip) {
                return toast.error('Please fill in all shipping details');
            }
            setStep(2);
        } else if (step === 2) {
            if (!formData.cardNumber || !formData.expiry || !formData.cvv) {
                return toast.error('Please fill in all payment details');
            }
            // Simulate order processing
            toast.success('Order Placed Successfully!');
            clearCart();
            setStep(3);
        }
    };

    if (cart.length === 0 && step !== 3) {
        navigate('/cart');
        return null;
    }

    if (step === 3) {
        return (
            <div className="checkout-success container">
                <CheckCircle size={100} color="#22c55e" />
                <h1>Thank You for Your Order!</h1>
                <p>Your order has been placed successfully. You will receive a confirmation email shortly.</p>
                <button className="btn btn-primary" onClick={() => navigate('/')}>Continue Shopping</button>
            </div>
        );
    }

    return (
        <div className="checkout-page container">
            <div className="checkout-steps">
                <div className={`step ${step >= 1 ? 'active' : ''}`}>1. Shipping</div>
                <div className="step-line"></div>
                <div className={`step ${step >= 2 ? 'active' : ''}`}>2. Payment</div>
            </div>

            <div className="checkout-layout">
                <div className="checkout-form-container">
                    <form onSubmit={handleNext}>
                        {step === 1 ? (
                            <div className="checkout-section">
                                <h2><Truck size={24} /> Shipping Address</h2>
                                <div className="form-grid">
                                    <div className="form-group span-2">
                                        <label>Full Name</label>
                                        <input
                                            type="text"
                                            value={formData.fullName}
                                            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <div className="form-group span-2">
                                        <label>Street Address</label>
                                        <input
                                            type="text"
                                            value={formData.address}
                                            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                            placeholder="123 Shopping St."
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>City</label>
                                        <input
                                            type="text"
                                            value={formData.city}
                                            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                                            placeholder="New York"
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>ZIP Code</label>
                                        <input
                                            type="text"
                                            value={formData.zip}
                                            onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                                            placeholder="10001"
                                        />
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="checkout-section">
                                <h2><CreditCard size={24} /> Payment Method</h2>
                                <div className="form-grid">
                                    <div className="form-group span-2">
                                        <label>Card Number</label>
                                        <input
                                            type="text"
                                            value={formData.cardNumber}
                                            onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                                            placeholder="0000 0000 0000 0000"
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Expiry Date</label>
                                        <input
                                            type="text"
                                            value={formData.expiry}
                                            onChange={(e) => setFormData({ ...formData, expiry: e.target.value })}
                                            placeholder="MM/YY"
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>CVV</label>
                                        <input
                                            type="text"
                                            value={formData.cvv}
                                            onChange={(e) => setFormData({ ...formData, cvv: e.target.value })}
                                            placeholder="123"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="checkout-actions">
                            {step === 2 && (
                                <button type="button" className="btn-back" onClick={() => setStep(1)}>
                                    <ArrowLeft size={18} /> Back to Shipping
                                </button>
                            )}
                            <button type="submit" className="btn btn-primary next-btn">
                                {step === 1 ? 'Continue to Payment' : 'Place Order'}
                            </button>
                        </div>
                    </form>
                </div>

                <div className="order-summary-sidebar">
                    <h2><Receipt size={24} /> Order Summary</h2>
                    <div className="summary-items">
                        {cart.map(item => (
                            <div key={item.id} className="summary-item">
                                <img src={item.image} alt={item.title} />
                                <div className="summary-item-info">
                                    <p>{item.title}</p>
                                    <span>Qty: {item.quantity}</span>
                                </div>
                                <p className="summary-item-price">${(item.price * item.quantity).toFixed(2)}</p>
                            </div>
                        ))}
                    </div>
                    <div className="summary-totals">
                        <div className="row">
                            <span>Subtotal</span>
                            <span>${totalPrice.toFixed(2)}</span>
                        </div>
                        <div className="row">
                            <span>Shipping</span>
                            <span>Free</span>
                        </div>
                        <div className="row total">
                            <span>Total</span>
                            <span>${totalPrice.toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
