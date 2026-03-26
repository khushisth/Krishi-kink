import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiArrowLeft, FiCheckCircle, FiUser, FiPackage } from 'react-icons/fi';
import productService from '../services/productService';
import Loader from '../components/common/Loader';
import useTranslation from '../hooks/useTranslation';

const resolveProductImage = (imagePath) => {
    if (!imagePath) return '/images/placeholder-product.jpg';
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://') || imagePath.startsWith('/')) {
        return imagePath;
    }

    return `${process.env.REACT_APP_UPLOAD_URL}/${imagePath}`;
};

const ProductDetail = () => {
    const { t } = useTranslation();
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchProduct = useCallback(async () => {
        try {
            setLoading(true);
            const response = await productService.getById(id);
            setProduct(response.data);
        } catch (err) {
            setError(err.response?.data?.message || t('productDetail.loadError'));
        } finally {
            setLoading(false);
        }
    }, [id, t]);

    useEffect(() => {
        fetchProduct();
    }, [fetchProduct]);

    if (loading) return <Loader text={t('productDetail.loading')} />;
    if (error) return <div className="min-h-screen flex items-center justify-center text-red-500">{error}</div>;
    if (!product) return <div className="min-h-screen flex items-center justify-center text-gray-600 dark:text-gray-400">{t('productDetail.notFound')}</div>;

    const imageUrl = resolveProductImage(product.image);

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
            <div className="max-w-5xl mx-auto px-4">
                <Link to="/products" className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 mb-6">
                    <FiArrowLeft /> {t('productDetail.backToProducts')}
                </Link>

                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm overflow-hidden">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6">
                        {/* Image */}
                        <div className="relative">
                            <img src={imageUrl} alt={product.name} className="w-full rounded-lg" />
                            {product.is_organic && (
                                <span className="absolute top-4 left-4 flex items-center gap-1 px-3 py-1 bg-green-500 text-white text-sm rounded-full">
                                    <FiCheckCircle /> {t('products.organic')}
                                </span>
                            )}
                        </div>

                        {/* Info */}
                        <div>
                            {product.category_name && (
                                <span className="inline-block px-3 py-1 text-sm bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded mb-3">
                                    {product.category_name}
                                </span>
                            )}
                            
                            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{product.name}</h1>
                            
                            <div className="text-3xl font-bold text-primary-600 mb-6">
                                रू {parseFloat(product.price).toFixed(0)}
                                <span className="text-lg font-normal text-gray-500">/{product.unit}</span>
                            </div>

                            <div className="space-y-3 mb-6">
                                {product.farmer_name && (
                                    <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                                        <FiUser className="w-5 h-5" />
                                        <span>{t('productDetail.soldBy')}: <strong className="text-gray-900 dark:text-white">{product.farmer_name}</strong></span>
                                    </div>
                                )}
                                <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                                    <FiPackage className="w-5 h-5" />
                                    <span>{t('productDetail.stock')}: <strong className="text-gray-900 dark:text-white">{product.stock > 0 ? `${product.stock} ${product.unit}` : t('productDetail.outOfStock')}</strong></span>
                                </div>
                            </div>

                            <div className="mb-8">
                                <h3 className="font-medium text-gray-900 dark:text-white mb-2">{t('productDetail.description')}</h3>
                                <p className="text-gray-600 dark:text-gray-400">{product.description || t('productDetail.noDescription')}</p>
                            </div>

                            <Link to="/contact" className="inline-block px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg">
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
