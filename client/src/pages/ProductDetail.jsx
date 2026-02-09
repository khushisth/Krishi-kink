import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiArrowLeft, FiCheckCircle, FiUser, FiPackage } from 'react-icons/fi';
import productService from '../services/productService';
import Loader from '../components/common/Loader';
import useTranslation from '../hooks/useTranslation';
import './ProductDetail.css';

const ProductDetail = () => {
    const { t } = useTranslation();
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchProduct();
    }, [id]);

    const fetchProduct = async () => {
        try {
            setLoading(true);
            const response = await productService.getById(id);
            setProduct(response.data);
        } catch (error) {
            setError(error.response?.data?.message || t('productDetail.loadError'));
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <Loader text={t('productDetail.loading')} />;
    if (error) return <div className="error-message">{error}</div>;
    if (!product) return <div className="error-message">{t('productDetail.notFound')}</div>;

    const imageUrl = product.image 
        ? `${process.env.REACT_APP_UPLOAD_URL}/${product.image}`
        : '/images/placeholder-product.jpg';

    return (
        <div className="product-detail-page">
            <div className="product-detail-container">
                <Link to="/products" className="back-link">
                    <FiArrowLeft /> {t('productDetail.backToProducts')}
                </Link>

                <div className="product-detail-grid">
                    <div className="product-detail-image">
                        <img src={imageUrl} alt={product.name} />
                        {product.is_organic && (
                            <span className="organic-badge">
                                <FiCheckCircle /> {t('products.organic')}
                            </span>
                        )}
                    </div>

                    <div className="product-detail-info">
                        {product.category_name && (
                            <span className="product-category">{product.category_name}</span>
                        )}
                        
                        <h1 className="product-title">{product.name}</h1>
                        
                        <div className="product-price">
                            रू {parseFloat(product.price).toFixed(0)}
                            <span className="product-unit">/{product.unit}</span>
                        </div>

                        <div className="product-meta">
                            {product.farmer_name && (
                                <div className="meta-item">
                                    <FiUser />
                                    <span>{t('productDetail.soldBy')}: <strong>{product.farmer_name}</strong></span>
                                </div>
                            )}
                            <div className="meta-item">
                                <FiPackage />
                                <span>{t('productDetail.stock')}: <strong>{product.stock > 0 ? `${product.stock} ${product.unit}` : t('productDetail.outOfStock')}</strong></span>
                            </div>
                        </div>

                        <div className="product-description">
                            <h3>{t('productDetail.description')}</h3>
                            <p>{product.description || t('productDetail.noDescription')}</p>
                        </div>

                        <div className="product-actions">
                            <Link to="/contact" className="btn btn-primary btn-lg">
                                {t('productDetail.contactToOrder')}
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
