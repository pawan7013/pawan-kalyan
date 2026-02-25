import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-content">
                <div className="footer-section">
                    <h3>Eco<span>Store</span></h3>
                    <p>Your one-stop shop for everything premium. We provide high-quality products at the best prices.</p>
                </div>
                <div className="footer-section">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><a href="/">Home</a></li>
                        <li><a href="/products">Products</a></li>
                        <li><a href="/cart">Cart</a></li>
                    </ul>
                </div>
                <div className="footer-section">
                    <h4>Categories</h4>
                    <ul>
                        <li><a href="/products?category=electronics">Electronics</a></li>
                        <li><a href="/products?category=jewelery">Jewelery</a></li>
                        <li><a href="/products?category=men's clothing">Men's Clothing</a></li>
                        <li><a href="/products?category=women's clothing">Women's Clothing</a></li>
                    </ul>
                </div>
                <div className="footer-section">
                    <h4>Contact Us</h4>
                    <p>Email: support@ecostore.com</p>
                    <p>Phone: +1 234 567 890</p>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} EcoStore. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
