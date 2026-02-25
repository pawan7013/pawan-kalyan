import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, Truck, ShieldCheck, Headphones } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { getProducts, getCategories } from '../services/api';
import './Home.css';

const Home = () => {
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHomeData = async () => {
            try {
                const [productsRes, categoriesRes] = await Promise.all([
                    getProducts(),
                    getCategories(),
                ]);
                // Get 4 random products for featured section
                const shuffled = productsRes.data.sort(() => 0.5 - Math.random());
                setFeaturedProducts(shuffled.slice(0, 4));
                setCategories(categoriesRes.data);
            } catch (error) {
                console.error('Error fetching home data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchHomeData();
    }, []);

    if (loading) return <div className="loading-spinner">Loading Store...</div>;

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="container hero-container">
                    <div className="hero-content">
                        <h1>Upgrade Your Style, <br />Improve Your Life.</h1>
                        <p>Discover our curated collection of premium products from top categories. Quality guaranteed.</p>
                        <div className="hero-btns">
                            <Link to="/products" className="btn btn-primary">Shop Now <ArrowRight size={20} /></Link>
                            <Link to="/products" className="btn btn-outline">Explore More</Link>
                        </div>
                    </div>
                    <div className="hero-image">
                        <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=600" alt="Hero" />
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features container">
                <div className="feature">
                    <Truck className="feature-icon" />
                    <div>
                        <h4>Free Shipping</h4>
                        <p>On orders over $100</p>
                    </div>
                </div>
                <div className="feature">
                    <ShieldCheck className="feature-icon" />
                    <div>
                        <h4>Secure Payment</h4>
                        <p>100% secure payment</p>
                    </div>
                </div>
                <div className="feature">
                    <Headphones className="feature-icon" />
                    <div>
                        <h4>24/7 Support</h4>
                        <p>Dedicated support team</p>
                    </div>
                </div>
                <div className="feature">
                    <ShoppingBag className="feature-icon" />
                    <div>
                        <h4>Easy Returns</h4>
                        <p>30-day return policy</p>
                    </div>
                </div>
            </section>

            {/* Categories Section */}
            <section className="home-categories container">
                <div className="section-title">
                    <h2>Shop by Category</h2>
                    <div className="title-underline"></div>
                </div>
                <div className="category-grid">
                    {categories.map((cat) => (
                        <Link to={`/products?category=${cat}`} key={cat} className="category-card">
                            <h3>{cat}</h3>
                            <span>Explore Collection</span>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Featured Products */}
            <section className="featured-products container">
                <div className="section-title">
                    <h2>Featured Products</h2>
                    <div className="title-underline"></div>
                </div>
                <div className="product-grid">
                    {featuredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
                <div className="view-all">
                    <Link to="/products" className="btn btn-primary">View All Products</Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
