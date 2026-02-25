import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, ShoppingCart, ArrowLeft, Truck, ShieldCheck, RefreshCw } from 'lucide-react';
import { getProductById } from '../services/api';
import { useCart } from '../context/CartContext';
import './ProductDetails.css';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await getProductById(id);
                setProduct(res.data);
            } catch (error) {
                console.error('Error fetching product:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    if (loading) return <div className="loading-spinner">Loading Product Details...</div>;
    if (!product) return <div className="container">Product not found.</div>;

    return (
        <div className="product-details-page container">
            <button onClick={() => navigate(-1)} className="back-btn">
                <ArrowLeft size={20} /> Back
            </button>

            <div className="details-layout">
                <div className="details-image">
                    <img src={product.image} alt={product.title} />
                </div>

                <div className="details-info">
                    <span className="details-category">{product.category}</span>
                    <h1>{product.title}</h1>
                    <div className="details-rating">
                        <Star size={18} fill="#f59e0b" color="#f59e0b" />
                        <span>{product.rating?.rate} ({product.rating?.count} Reviews)</span>
                    </div>
                    <p className="details-price">${product.price}</p>
                    <p className="details-desc">{product.description}</p>

                    <button className="btn btn-primary add-btn" onClick={() => addToCart(product)}>
                        <ShoppingCart size={20} /> Add to Cart
                    </button>

                    <div className="details-features">
                        <div className="detail-feature">
                            <Truck size={24} />
                            <span>Free delivery on orders over $100</span>
                        </div>
                        <div className="detail-feature">
                            <ShieldCheck size={24} />
                            <span>1 year brand warranty</span>
                        </div>
                        <div className="detail-feature">
                            <RefreshCw size={24} />
                            <span>30-day easy return policy</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
