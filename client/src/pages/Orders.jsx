import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiPackage, FiX, FiChevronDown, FiChevronUp } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { useTranslation } from '../hooks/useTranslation';
import orderService from '../services/orderService';
import Loader from '../components/common/Loader';

const Orders = () => {
    const { t } = useTranslation();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [expandedOrder, setExpandedOrder] = useState(null);
    const [filter, setFilter] = useState('');

    useEffect(() => {
        fetchOrders();
    }, [filter]);

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const response = await orderService.getOrders({ status: filter || undefined });
            if (response.success) {
                setOrders(response.data);
            }
        } catch (error) {
            toast.error(t('orders.loadError'));
        } finally {
            setLoading(false);
        }
    };

    const handleCancelOrder = async (orderId) => {
        if (!window.confirm(t('orders.confirmCancel'))) return;

        try {
            await orderService.cancelOrder(orderId);
            toast.success(t('orders.cancelled'));
            fetchOrders();
        } catch (error) {
            toast.error(error.response?.data?.message || t('orders.cancelError'));
        }
    };

    const toggleOrderDetails = async (orderId) => {
        if (expandedOrder?.id === orderId) {
            setExpandedOrder(null);
        } else {
            try {
                const response = await orderService.getOrderById(orderId);
                if (response.success) {
                    setExpandedOrder(response.data);
                }
            } catch (error) {
                toast.error(t('orders.detailsError'));
            }
        }
    };

    const getStatusColor = (status) => {
        const colors = {
            pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
            confirmed: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
            processing: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
            shipped: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200',
            delivered: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
            cancelled: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
        };
        return colors[status] || 'bg-gray-100 text-gray-800';
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    if (loading) {
        return <Loader text={t('orders.loading')} />;
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('orders.title')}</h1>
                    
                    <select 
                        value={filter} 
                        onChange={(e) => setFilter(e.target.value)}
                        className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                        <option value="">{t('orders.allOrders')}</option>
                        <option value="pending">{t('orders.pending')}</option>
                        <option value="confirmed">{t('orders.confirmed')}</option>
                        <option value="processing">{t('orders.processing')}</option>
                        <option value="shipped">{t('orders.shipped')}</option>
                        <option value="delivered">{t('orders.delivered')}</option>
                        <option value="cancelled">{t('orders.cancelled')}</option>
                    </select>
                </div>

                {orders.length === 0 ? (
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-12 shadow-sm text-center">
                        <FiPackage className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{t('orders.noOrders')}</h2>
                        <p className="text-gray-600 dark:text-gray-400 mb-6">{t('orders.noOrdersMessage')}</p>
                        <Link to="/products" className="inline-block px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg">
                            {t('orders.shopNow')}
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {orders.map((order) => (
                            <div key={order.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-sm overflow-hidden">
                                <div 
                                    className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-750"
                                    onClick={() => toggleOrderDetails(order.id)}
                                >
                                    <div>
                                        <span className="font-medium text-gray-900 dark:text-white">{order.order_number}</span>
                                        <span className="ml-3 text-sm text-gray-500 dark:text-gray-400">{formatDate(order.created_at)}</span>
                                    </div>
                                    
                                    <div className="flex items-center gap-4">
                                        <span className={`px-3 py-1 text-sm rounded-full ${getStatusColor(order.status)}`}>
                                            {t(`orders.${order.status}`)}
                                        </span>
                                        <span className="font-medium text-gray-900 dark:text-white">
                                            {t('products.price')}{order.total_amount}
                                        </span>
                                        <span className="text-sm text-gray-500 dark:text-gray-400">
                                            {order.item_count} {t('orders.items')}
                                        </span>
                                        <button className="text-gray-500 hover:text-gray-700 dark:text-gray-400">
                                            {expandedOrder?.id === order.id ? <FiChevronUp /> : <FiChevronDown />}
                                        </button>
                                    </div>
                                </div>

                                {expandedOrder?.id === order.id && (
                                    <div className="border-t border-gray-200 dark:border-gray-700 p-4 space-y-6">
                                        <div>
                                            <h4 className="font-medium text-gray-900 dark:text-white mb-3">{t('orders.orderItems')}</h4>
                                            <div className="space-y-3">
                                                {expandedOrder.items.map((item, index) => (
                                                    <div key={index} className="flex items-center gap-4">
                                                        <img 
                                                            src={item.image ? `${process.env.REACT_APP_API_URL || 'http://localhost:5000'}/${item.image}` : '/images/placeholder.jpg'} 
                                                            alt={item.product_name}
                                                            className="w-12 h-12 object-cover rounded"
                                                        />
                                                        <div className="flex-1">
                                                            <span className="text-gray-900 dark:text-white">{item.product_name}</span>
                                                            <span className="block text-sm text-gray-500 dark:text-gray-400">{t('cart.by')} {item.farmer_name}</span>
                                                        </div>
                                                        <span className="text-gray-600 dark:text-gray-400">x{item.quantity}</span>
                                                        <span className="font-medium text-gray-900 dark:text-white">{t('products.price')}{item.subtotal}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        <div>
                                            <h4 className="font-medium text-gray-900 dark:text-white mb-2">{t('orders.shippingDetails')}</h4>
                                            <div className="text-gray-600 dark:text-gray-400 text-sm">
                                                <p className="font-medium text-gray-900 dark:text-white">{expandedOrder.shipping_name}</p>
                                                <p>{expandedOrder.shipping_phone}</p>
                                                <p>{expandedOrder.shipping_address}</p>
                                            </div>
                                        </div>

                                        {['pending', 'confirmed'].includes(order.status) && (
                                            <button 
                                                className="px-4 py-2 border border-red-500 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg flex items-center gap-2"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleCancelOrder(order.id);
                                                }}
                                            >
                                                <FiX /> {t('orders.cancelOrder')}
                                            </button>
                                        )}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Orders;
