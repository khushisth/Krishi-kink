import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiMinus, FiPlus, FiTrash2, FiShoppingBag, FiArrowLeft } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { useTranslation } from '../hooks/useTranslation';
import { useCart } from '../context/CartContext';
import Loader from '../components/common/Loader';

const Cart = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { cart, loading, fetchCart, updateCartItem, removeFromCart, clearCart } = useCart();
    const [updating, setUpdating] = useState(null);

    useEffect(() => {
        fetchCart();
    }, [fetchCart]);

    const handleQuantityChange = async (itemId, newQuantity) => {
        if (newQuantity < 1) return;
        setUpdating(itemId);
        try {
            await updateCartItem(itemId, newQuantity);
        } catch (error) {
            toast.error(error.response?.data?.message || t('cart.updateError'));
        } finally {
            setUpdating(null);
        }
    };

    const handleRemoveItem = async (itemId) => {
        setUpdating(itemId);
        try {
            await removeFromCart(itemId);
            toast.success(t('cart.itemRemoved'));
        } catch (error) {
            toast.error(t('cart.removeError'));
        } finally {
            setUpdating(null);
        }
    };

    const handleClearCart = async () => {
        if (window.confirm(t('cart.confirmClear'))) {
            try {
                await clearCart();
                toast.success(t('cart.cleared'));
            } catch (error) {
                toast.error(t('cart.clearError'));
            }
        }
    };

    if (loading) {
        return <Loader text={t('cart.loading')} />;
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('cart.title')}</h1>
                <Link to="/products" className="flex items-center gap-2 text-primary-600 hover:text-primary-700">
                    <FiArrowLeft /> {t('cart.continueShopping')}
                </Link>
            </div>

            {cart.items.length === 0 ? (
                <div className="text-center py-16">
                    <FiShoppingBag className="mx-auto text-6xl text-gray-300 mb-4" />
                    <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">{t('cart.empty')}</h2>
                    <p className="text-gray-500 dark:text-gray-400 mb-6">{t('cart.emptyMessage')}</p>
                    <Link to="/products" className="inline-block px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg">
                        {t('cart.startShopping')}
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-4">
                        {cart.items.map((item) => (
                            <div key={item.id} className={`bg-white dark:bg-gray-800 rounded-lg p-4 flex flex-wrap gap-4 items-center ${updating === item.id ? 'opacity-50' : ''}`}>
                                <img 
                                    src={item.image ? `${process.env.REACT_APP_API_URL || 'http://localhost:5000'}/${item.image}` : '/images/placeholder.jpg'} 
                                    alt={item.name} 
                                    className="w-20 h-20 object-cover rounded-lg"
                                />
                                <div className="flex-1 min-w-[150px]">
                                    <Link to={`/products/${item.product_id}`} className="font-medium text-gray-900 dark:text-white hover:text-primary-600">
                                        {item.name}
                                    </Link>
                                    <p className="text-sm text-gray-500">{t('cart.by')} {item.farmer_name}</p>
                                    {item.stock < 5 && (
                                        <span className="text-xs text-orange-500">{t('cart.onlyLeft', { count: item.stock })}</span>
                                    )}
                                </div>
                                <div className="text-gray-600 dark:text-gray-400">रू{item.price}/{item.unit}</div>
                                <div className="flex items-center gap-2">
                                    <button onClick={() => handleQuantityChange(item.id, item.quantity - 1)} disabled={item.quantity <= 1 || updating === item.id} className="w-8 h-8 flex items-center justify-center border border-gray-300 dark:border-gray-600 rounded-lg disabled:opacity-50">
                                        <FiMinus size={14} />
                                    </button>
                                    <span className="w-8 text-center text-gray-900 dark:text-white">{item.quantity}</span>
                                    <button onClick={() => handleQuantityChange(item.id, item.quantity + 1)} disabled={item.quantity >= item.stock || updating === item.id} className="w-8 h-8 flex items-center justify-center border border-gray-300 dark:border-gray-600 rounded-lg disabled:opacity-50">
                                        <FiPlus size={14} />
                                    </button>
                                </div>
                                <div className="font-semibold text-gray-900 dark:text-white">रू{(item.price * item.quantity).toFixed(0)}</div>
                                <button onClick={() => handleRemoveItem(item.id)} disabled={updating === item.id} className="text-red-500 hover:text-red-600 p-2">
                                    <FiTrash2 />
                                </button>
                            </div>
                        ))}
                        <button onClick={handleClearCart} className="text-sm text-gray-500 hover:text-red-500">{t('cart.clearCart')}</button>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 h-fit">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{t('cart.orderSummary')}</h3>
                        <div className="space-y-3 mb-4">
                            <div className="flex justify-between text-gray-600 dark:text-gray-400">
                                <span>{t('cart.subtotal')}</span>
                                <span>रू{cart.subtotal}</span>
                            </div>
                            <div className="flex justify-between text-gray-600 dark:text-gray-400">
                                <span>{t('cart.shipping')}</span>
                                <span className="text-green-500">{t('cart.freeShipping')}</span>
                            </div>
                        </div>
                        <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mb-6">
                            <div className="flex justify-between text-lg font-semibold text-gray-900 dark:text-white">
                                <span>{t('cart.total')}</span>
                                <span>रू{cart.total}</span>
                            </div>
                        </div>
                        <button onClick={() => navigate('/checkout')} className="w-full py-3 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg">
                            {t('cart.proceedToCheckout')}
                        </button>
                        <p className="text-center text-xs text-gray-500 mt-3">{t('cart.secureCheckout')}</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cart;
