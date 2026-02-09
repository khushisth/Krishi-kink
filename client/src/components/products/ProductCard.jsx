import React from 'react';
import { Link } from 'react-router-dom';
import { FiCheckCircle } from 'react-icons/fi';
import useTranslation from '../../hooks/useTranslation';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    const { t } = useTranslation();
    const imageUrl = product.image 
        ? `${process.env.REACT_APP_UPLOAD_URL}/${product.image}`
        : '/images/placeholder-product.jpg';

    return (
        <div className="product-card">
            <Link to={`/products/${product.id}`} className="product-image-link">
                <div className="product-image">
                    <img src={imageUrl} alt={product.name} />
                    {product.is_organic && (
                        <span className="organic-badge">
                            <FiCheckCircle /> {t('products.organic')}
                        </span>
                    )}
                </div>
            </Link>
            
            <div className="product-info">
                <Link to={`/products/${product.id}`}>
                    <h3 className="product-name">{product.name}</h3>
                </Link>
                
                {product.category_name && (
                    <span className="product-category">{product.category_name}</span>
                )}
                
                <div className="product-price">
                    रू {parseFloat(product.price).toFixed(0)}
                    <span className="product-unit">/{product.unit}</span>
                </div>
                
                {product.farmer_name && (
                    <p className="product-farmer">{t('products.by')} {product.farmer_name}</p>
                )}
                
                <div className="product-actions">
                    <Link to={`/products/${product.id}`} className="btn btn-primary btn-sm">
                        {t('products.viewDetails')}
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
