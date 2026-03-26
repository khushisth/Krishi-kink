import React from 'react';
import { Link } from 'react-router-dom';
import { FiCheckCircle, FiShoppingCart } from 'react-icons/fi';
import { toast } from 'react-toastify';
import useTranslation from '../../hooks/useTranslation';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

const resolveProductImage = (imagePath) => {
    if (!imagePath) return '/images/placeholder-product.jpg';
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://') || imagePath.startsWith('/')) {
        return imagePath;
    }

    return `${process.env.REACT_APP_UPLOAD_URL}/${imagePath}`;
};

const ProductCard = ({ product }) => {
    const { t } = useTranslation();
    const { addToCart } = useCart();
    const { isAuthenticated } = useAuth();
    const imageUrl = resolveProductImage(product.image);

    const handleAddToCart = async (e) => {
        e.preventDefault();
        e.stopPropagation();

        if (!isAuthenticated) {
            toast.info(t('cart.loginRequired'));
            return;
        }

        try {
            await addToCart(product.id, 1);
            toast.success(t('cart.addedToCart'));
        } catch (error) {
            toast.error(error.response?.data?.message || t('cart.addError'));
        }
    };

    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
            <Link to={`/products/${product.id}`}>
                <div className="relative h-48 bg-gray-100 dark:bg-gray-700">
                    <img src={imageUrl} alt={product.name} className="w-full h-full object-cover" />
                    {product.is_organic && (
                        <span className="absolute top-2 left-2 bg-green-500 text-white text-xs px-2 py-1 rounded flex items-center gap-1">
                            <FiCheckCircle /> {t('products.organic')}
                        </span>
                    )}
                </div>
            </Link>
            
            <div className="p-4">
                <Link to={`/products/${product.id}`}>
                    <h3 className="font-medium text-gray-900 dark:text-white hover:text-primary-600 line-clamp-1">{product.name}</h3>
                </Link>
                
                {product.category_name && (
                    <span className="text-xs text-gray-500 dark:text-gray-400">{product.category_name}</span>
                )}
                
                <div className="mt-2 text-lg font-semibold text-primary-600">
                    रू {parseFloat(product.price).toFixed(0)}
                    <span className="text-sm font-normal text-gray-500">/{product.unit}</span>
                </div>
                
                {product.farmer_name && (
                    <p className="text-xs text-gray-500 mt-1">{t('products.by')} {product.farmer_name}</p>
                )}
                
                <div className="mt-3 flex gap-2">
                    <Link to={`/products/${product.id}`} className="flex-1 text-center py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200">
                        {t('products.viewDetails')}
                    </Link>
                    {product.stock > 0 ? (
                        <button onClick={handleAddToCart} className="flex-1 py-2 text-sm bg-primary-600 hover:bg-primary-700 text-white rounded-lg flex items-center justify-center gap-1">
                            <FiShoppingCart size={14} /> {t('cart.add')}
                        </button>
                    ) : (
                        <span className="flex-1 py-2 text-sm bg-gray-200 text-gray-500 rounded-lg text-center">{t('products.outOfStock')}</span>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
