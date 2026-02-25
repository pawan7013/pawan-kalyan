import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    return (
        <div className="product-card">
            <Link to={`/products/${product.id}`} className="product-image">
                <img src={product.image} alt={product.title} />
            </Link>
            <div className="product-info">
                <Link to={`/products/${product.id}`} className="product-category">
                    {product.category}
                </Link>
                <Link to={`/products/${product.id}`} className="product-title">
                    <h3>{product.title}</h3>
                </Link>
                <div className="product-rating">
                    <Star size={16} fill="#f59e0b" color="#f59e0b" />
                    <span>{product.rating?.rate} ({product.rating?.count})</span>
                </div>
                <div className="product-footer">
                    <span className="product-price">${product.price}</span>
                    <button
                        className="add-to-cart-btn"
                        onClick={() => addToCart(product)}
                        title="Add to Cart"
                    >
                        <ShoppingCart size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
