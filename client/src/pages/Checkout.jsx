import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiCheck, FiMapPin, FiPhone, FiUser } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { useTranslation } from '../hooks/useTranslation';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import orderService from '../services/orderService';
import Loader from '../components/common/Loader';

const Checkout = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { cart, loading: cartLoading, fetchCart } = useCart();
    const { user } = useAuth();
    
    const [formData, setFormData] = useState({
        shipping_name: '',
        shipping_phone: '',
        shipping_address: '',
        payment_method: 'cod',
        notes: ''
    });
    const [submitting, setSubmitting] = useState(false);
    const [orderPlaced, setOrderPlaced] = useState(false);
    const [orderDetails, setOrderDetails] = useState(null);

    useEffect(() => { fetchCart(); }, [fetchCart]);

    useEffect(() => {
        if (user) {
            setFormData(prev => ({
                ...prev,
                shipping_name: user.name || '',
                shipping_phone: user.phone || '',
                shipping_address: user.address || ''
            }));
        }
    }, [user]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.shipping_name || !formData.shipping_phone || !formData.shipping_address) {
            toast.error(t('checkout.fillRequired'));
            return;
        }
        setSubmitting(true);
        try {
            const response = await orderService.createOrder(formData);
            if (response.success) {
                setOrderDetails(response.data);
                setOrderPlaced(true);
                toast.success(t('checkout.orderSuccess'));
            }
        } catch (error) {
            toast.error(error.response?.data?.message || t('checkout.orderError'));
        } finally {
            setSubmitting(false);
        }
    };

    if (cartLoading) return <Loader text={t('cart.loading')} />;

    if (orderPlaced && orderDetails) {
        return (
            <div className="max-w-2xl mx-auto px-4 py-16 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <FiCheck className="text-green-600 text-3xl" />
                </div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{t('checkout.thankYou')}</h1>
                <p className="text-gray-600 dark:text-gray-400 mb-8">{t('checkout.orderPlaced')}</p>
                <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 mb-6 space-y-3">
                    <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">{t('checkout.orderNumber')}</span>
                        <strong className="text-gray-900 dark:text-white">{orderDetails.order_number}</strong>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">{t('checkout.totalPaid')}</span>
                        <strong className="text-gray-900 dark:text-white">रू{orderDetails.total_amount}</strong>
                    </div>
                </div>
                <p className="text-sm text-gray-500 mb-8">{t('checkout.confirmationMessage')}</p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Link to="/orders" className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg">{t('checkout.viewOrders')}</Link>
                    <Link to="/products" className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">{t('checkout.continueShopping')}</Link>
                </div>
            </div>
        );
    }

    if (cart.items.length === 0) {
        return (
            <div className="max-w-2xl mx-auto px-4 py-16 text-center">
                <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">{t('checkout.emptyCart')}</h2>
                <p className="text-gray-500 mb-6">{t('checkout.addItemsFirst')}</p>
                <Link to="/products" className="inline-block px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg">{t('cart.startShopping')}</Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="flex items-center gap-4 mb-8">
                <Link to="/cart" className="text-primary-600 hover:text-primary-700"><FiArrowLeft /></Link>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('checkout.title')}</h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <form className="lg:col-span-2 space-y-6" onSubmit={handleSubmit}>
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{t('checkout.shippingInfo')}</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"><FiUser /> {t('checkout.fullName')} *</label>
                                <input type="text" name="shipping_name" value={formData.shipping_name} onChange={handleChange} placeholder={t('checkout.namePlaceholder')} required className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
                            </div>
                            <div>
                                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"><FiPhone /> {t('checkout.phone')} *</label>
                                <input type="tel" name="shipping_phone" value={formData.shipping_phone} onChange={handleChange} placeholder={t('checkout.phonePlaceholder')} required className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
                            </div>
                            <div>
                                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"><FiMapPin /> {t('checkout.address')} *</label>
                                <textarea name="shipping_address" value={formData.shipping_address} onChange={handleChange} placeholder={t('checkout.addressPlaceholder')} rows="3" required className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{t('checkout.paymentMethod')}</h3>
                        <div className="space-y-3">
                            {['cod', 'esewa', 'khalti'].map(method => (
                                <label key={method} className={`flex items-center p-4 border rounded-lg cursor-pointer transition-colors ${formData.payment_method === method ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' : 'border-gray-200 dark:border-gray-700'}`}>
                                    <input type="radio" name="payment_method" value={method} checked={formData.payment_method === method} onChange={handleChange} className="mr-3" />
                                    <div>
                                        <span className="font-medium text-gray-900 dark:text-white">{method === 'cod' ? t('checkout.cod') : method.charAt(0).toUpperCase() + method.slice(1)}</span>
                                        <p className="text-sm text-gray-500">{t(`checkout.${method}Desc`)}</p>
                                    </div>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{t('checkout.orderNotes')}</h3>
                        <textarea name="notes" value={formData.notes} onChange={handleChange} placeholder={t('checkout.notesPlaceholder')} rows="2" className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
                    </div>
                </form>

                <div className="bg-white dark:bg-gray-800 rounded-lg p-6 h-fit">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{t('checkout.orderSummary')}</h3>
                    <div className="space-y-3 mb-4">
                        {cart.items.map(item => (
                            <div key={item.id} className="flex items-center gap-3">
                                <img src={item.image ? `${process.env.REACT_APP_API_URL || 'http://localhost:5000'}/${item.image}` : '/images/placeholder.jpg'} alt={item.name} className="w-12 h-12 object-cover rounded" />
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{item.name}</p>
                                    <p className="text-xs text-gray-500">{t('checkout.qty')}: {item.quantity}</p>
                                </div>
                                <span className="text-sm font-medium text-gray-900 dark:text-white">रू{(item.price * item.quantity).toFixed(0)}</span>
                            </div>
                        ))}
                    </div>
                    <div className="border-t border-gray-200 dark:border-gray-700 pt-4 space-y-2">
                        <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                            <span>{t('cart.subtotal')}</span>
                            <span>रू{cart.subtotal}</span>
                        </div>
                        <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                            <span>{t('cart.shipping')}</span>
                            <span className="text-green-500">{t('cart.freeShipping')}</span>
                        </div>
                    </div>
                    <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mt-4">
                        <div className="flex justify-between text-lg font-semibold text-gray-900 dark:text-white">
                            <span>{t('cart.total')}</span>
                            <span>रू{cart.total}</span>
                        </div>
                    </div>
                    <button onClick={handleSubmit} disabled={submitting} className="w-full mt-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg disabled:opacity-50">
                        {submitting ? t('checkout.placing') : t('checkout.placeOrder')}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
