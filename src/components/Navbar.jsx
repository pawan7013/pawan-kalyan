import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
    const { totalItems } = useCart();
    const { user, logout } = useAuth();
    const [isOpen, setIsOpen] = React.useState(false);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="container nav-container">
                <Link to="/" className="nav-logo">
                    Eco<span>Store</span>
                </Link>

                <div className={`nav-links ${isOpen ? 'active' : ''}`}>
                    <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
                    <Link to="/products" onClick={() => setIsOpen(false)}>Products</Link>
                    {user ? (
                        <>
                            <span className="nav-user"><User size={20} /> {user.name}</span>
                            <button onClick={handleLogout} className="nav-icon-btn"><LogOut size={20} /></button>
                        </>
                    ) : (
                        <Link to="/login" onClick={() => setIsOpen(false)}>Login</Link>
                    )}
                    <Link to="/cart" className="nav-cart" onClick={() => setIsOpen(false)}>
                        <ShoppingCart size={24} />
                        {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
                    </Link>
                </div>

                <button className="nav-toggle" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
