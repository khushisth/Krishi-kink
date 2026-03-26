import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiPackage, FiPlus, FiEdit2, FiTrash2, FiTruck, FiShoppingBag, FiCheck, FiX } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { useTranslation } from '../hooks/useTranslation';
import { useAuth } from '../context/AuthContext';
import productService from '../services/productService';
import orderService from '../services/orderService';
import categoryService from '../services/categoryService';
import Loader from '../components/common/Loader';

const FarmerDashboard = () => {
    const { t } = useTranslation();
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState('products');
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showProductModal, setShowProductModal] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [productForm, setProductForm] = useState({
        name: '', description: '', price: '', unit: 'kg', 
        category_id: '', stock: '', is_organic: false, image: null
    });
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        fetchData();
    }, [activeTab]);

    const fetchData = async () => {
        setLoading(true);
        try {
            if (activeTab === 'products') {
                const [productsRes, categoriesRes] = await Promise.all([
                    productService.getAllProducts({ farmer_id: user.id, limit: 100 }),
                    categoryService.getAllCategories()
                ]);
                const myProducts = (productsRes.data || []).filter(p => p.farmer_id === user.id);
                setProducts(myProducts);
                setCategories(categoriesRes.data || []);
            } else {
                const ordersRes = await orderService.getFarmerOrders();
                setOrders(ordersRes.data || []);
            }
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    const resetForm = () => {
        setProductForm({
            name: '', description: '', price: '', unit: 'kg',
            category_id: '', stock: '', is_organic: false, image: null
        });
        setEditingProduct(null);
    };

    const openAddModal = () => {
        resetForm();
        setShowProductModal(true);
    };

    const openEditModal = (product) => {
        setEditingProduct(product);
        setProductForm({
            name: product.name,
            description: product.description || '',
            price: product.price,
            unit: product.unit || 'kg',
            category_id: product.category_id || '',
            stock: product.stock,
            is_organic: product.is_organic,
            image: null
        });
        setShowProductModal(true);
    };

    const handleFormChange = (e) => {
        const { name, value, type, checked, files } = e.target;
        if (type === 'file') {
            setProductForm(prev => ({ ...prev, image: files[0] }));
        } else if (type === 'checkbox') {
            setProductForm(prev => ({ ...prev, [name]: checked }));
        } else {
            setProductForm(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmitProduct = async (e) => {
        e.preventDefault();
        setSubmitting(true);

        try {
            const formData = new FormData();
            Object.keys(productForm).forEach(key => {
                if (productForm[key] !== null && productForm[key] !== '') {
                    formData.append(key, productForm[key]);
                }
            });

            if (editingProduct) {
                await productService.updateProduct(editingProduct.id, formData);
                toast.success(t('farmerDash.productUpdated'));
            } else {
                await productService.createProduct(formData);
                toast.success(t('farmerDash.productCreated'));
            }

            setShowProductModal(false);
            resetForm();
            fetchData();
        } catch (error) {
            toast.error(error.response?.data?.message || t('farmerDash.productError'));
        } finally {
            setSubmitting(false);
        }
    };

    const handleDeleteProduct = async (productId) => {
        if (!window.confirm(t('farmerDash.confirmDelete'))) return;

        try {
            await productService.deleteProduct(productId);
            toast.success(t('farmerDash.productDeleted'));
            fetchData();
        } catch (error) {
            toast.error(t('farmerDash.deleteError'));
        }
    };

    const handleUpdateOrderStatus = async (orderId, status) => {
        try {
            await orderService.updateOrderStatus(orderId, status);
            toast.success(t('farmerDash.statusUpdated'));
            fetchData();
        } catch (error) {
            toast.error(t('farmerDash.statusError'));
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    const totalProducts = products.length;
    const totalStock = products.reduce((sum, p) => sum + (p.stock || 0), 0);
    const pendingOrders = orders.filter(o => o.status === 'pending').length;

    if (loading && products.length === 0 && orders.length === 0) {
        return <Loader text={t('common.loading')} />;
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
            <div className="max-w-7xl mx-auto px-4">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('farmerDash.dashboard')}</h1>
                    <p className="text-gray-600 dark:text-gray-400">{t('farmerDash.welcome', { name: user?.name })}</p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm flex items-center gap-4">
                        <FiPackage className="w-10 h-10 text-primary-600" />
                        <div>
                            <p className="text-2xl font-bold text-gray-900 dark:text-white">{totalProducts}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{t('farmerDash.totalProducts')}</p>
                        </div>
                    </div>
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm flex items-center gap-4">
                        <FiShoppingBag className="w-10 h-10 text-green-600" />
                        <div>
                            <p className="text-2xl font-bold text-gray-900 dark:text-white">{totalStock}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{t('farmerDash.totalStock')}</p>
                        </div>
                    </div>
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm flex items-center gap-4">
                        <FiTruck className="w-10 h-10 text-yellow-600" />
                        <div>
                            <p className="text-2xl font-bold text-gray-900 dark:text-white">{pendingOrders}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{t('farmerDash.pendingOrders')}</p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                    <Link
                        to="/farmer/help"
                        className="bg-white dark:bg-gray-800 rounded-lg p-5 shadow-sm border border-transparent hover:border-primary-300 transition-colors"
                    >
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Farmer Help Chat</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Get instant farming support and practical tips in real time.</p>
                    </Link>
                    <Link
                        to="/farmer/trainings"
                        className="bg-white dark:bg-gray-800 rounded-lg p-5 shadow-sm border border-transparent hover:border-primary-300 transition-colors"
                    >
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Trainings & Events</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Book seats in upcoming trainings and improve your farming skills.</p>
                    </Link>
                </div>

                {/* Tabs */}
                <div className="flex gap-2 mb-6">
                    <button 
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg ${activeTab === 'products' ? 'bg-primary-600 text-white' : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200'}`}
                        onClick={() => setActiveTab('products')}
                    >
                        <FiPackage /> {t('farmerDash.myProducts')}
                    </button>
                    <button 
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg ${activeTab === 'orders' ? 'bg-primary-600 text-white' : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200'}`}
                        onClick={() => setActiveTab('orders')}
                    >
                        <FiTruck /> {t('farmerDash.orders')}
                    </button>
                </div>

                {/* Products Tab */}
                {activeTab === 'products' && (
                    <div>
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">{t('farmerDash.myProducts')}</h2>
                            <button className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg" onClick={openAddModal}>
                                <FiPlus /> {t('farmerDash.addProduct')}
                            </button>
                        </div>

                        {products.length === 0 ? (
                            <div className="bg-white dark:bg-gray-800 rounded-lg p-12 shadow-sm text-center">
                                <FiPackage className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                                <p className="text-gray-600 dark:text-gray-400 mb-4">{t('farmerDash.noProducts')}</p>
                                <button className="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg" onClick={openAddModal}>
                                    {t('farmerDash.addFirstProduct')}
                                </button>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {products.map(product => (
                                    <div key={product.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-sm overflow-hidden">
                                        <img 
                                            src={product.image ? `${process.env.REACT_APP_API_URL || 'http://localhost:5000'}/${product.image}` : '/images/placeholder.jpg'} 
                                            alt={product.name}
                                            className="w-full h-40 object-cover"
                                        />
                                        <div className="p-4">
                                            <h3 className="font-medium text-gray-900 dark:text-white">{product.name}</h3>
                                            <p className="text-primary-600 font-semibold">{t('products.price')}{product.price}/{product.unit}</p>
                                            <p className="text-sm text-gray-600 dark:text-gray-400">{t('farmerDash.stock')}: {product.stock}</p>
                                            {product.is_organic && (
                                                <span className="inline-block mt-2 px-2 py-1 text-xs bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 rounded">{t('products.organic')}</span>
                                            )}
                                            <div className="flex gap-2 mt-4">
                                                <button onClick={() => openEditModal(product)} className="p-2 text-gray-600 hover:text-primary-600 dark:text-gray-400">
                                                    <FiEdit2 />
                                                </button>
                                                <button onClick={() => handleDeleteProduct(product.id)} className="p-2 text-gray-600 hover:text-red-600 dark:text-gray-400">
                                                    <FiTrash2 />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* Orders Tab */}
                {activeTab === 'orders' && (
                    <div>
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">{t('farmerDash.customerOrders')}</h2>

                        {orders.length === 0 ? (
                            <div className="bg-white dark:bg-gray-800 rounded-lg p-12 shadow-sm text-center">
                                <FiTruck className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                                <p className="text-gray-600 dark:text-gray-400">{t('farmerDash.noOrders')}</p>
                            </div>
                        ) : (
                            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm overflow-hidden">
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead className="bg-gray-50 dark:bg-gray-700">
                                            <tr>
                                                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 dark:text-gray-300">{t('farmerDash.orderNumber')}</th>
                                                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 dark:text-gray-300">{t('farmerDash.customer')}</th>
                                                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 dark:text-gray-300">{t('farmerDash.items')}</th>
                                                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 dark:text-gray-300">{t('farmerDash.date')}</th>
                                                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 dark:text-gray-300">{t('farmerDash.status')}</th>
                                                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600 dark:text-gray-300">{t('farmerDash.actions')}</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                                            {orders.map(order => (
                                                <tr key={order.id}>
                                                    <td className="px-4 py-3 text-sm font-medium text-gray-900 dark:text-white">{order.order_number}</td>
                                                    <td className="px-4 py-3">
                                                        <p className="text-sm text-gray-900 dark:text-white">{order.customer_name}</p>
                                                        <p className="text-xs text-gray-500">{order.customer_phone}</p>
                                                    </td>
                                                    <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">
                                                        {order.items?.map((item, i) => (
                                                            <div key={i}>{item.product_name} x{item.quantity}</div>
                                                        ))}
                                                    </td>
                                                    <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">{formatDate(order.created_at)}</td>
                                                    <td className="px-4 py-3">
                                                        <span className={`px-2 py-1 text-xs rounded-full ${
                                                            order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                            order.status === 'confirmed' ? 'bg-blue-100 text-blue-800' :
                                                            order.status === 'shipped' ? 'bg-purple-100 text-purple-800' :
                                                            order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                                                            'bg-gray-100 text-gray-800'
                                                        }`}>
                                                            {t(`orders.${order.status}`)}
                                                        </span>
                                                    </td>
                                                    <td className="px-4 py-3">
                                                        {order.status === 'pending' && (
                                                            <button 
                                                                className="p-2 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 rounded"
                                                                onClick={() => handleUpdateOrderStatus(order.id, 'confirmed')}
                                                                title={t('farmerDash.confirm')}
                                                            >
                                                                <FiCheck />
                                                            </button>
                                                        )}
                                                        {order.status === 'confirmed' && (
                                                            <button 
                                                                className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded"
                                                                onClick={() => handleUpdateOrderStatus(order.id, 'shipped')}
                                                                title={t('farmerDash.ship')}
                                                            >
                                                                <FiTruck />
                                                            </button>
                                                        )}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* Product Modal */}
                {showProductModal && (
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowProductModal(false)}>
                        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                                    {editingProduct ? t('farmerDash.editProduct') : t('farmerDash.addProduct')}
                                </h2>
                                <button onClick={() => setShowProductModal(false)} className="text-gray-500 hover:text-gray-700">
                                    <FiX />
                                </button>
                            </div>
                            
                            <form onSubmit={handleSubmitProduct} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('farmerDash.productName')} *</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={productForm.name}
                                        onChange={handleFormChange}
                                        required
                                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('farmerDash.price')} *</label>
                                        <input
                                            type="number"
                                            name="price"
                                            value={productForm.price}
                                            onChange={handleFormChange}
                                            min="0"
                                            step="0.01"
                                            required
                                            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('farmerDash.unit')}</label>
                                        <select name="unit" value={productForm.unit} onChange={handleFormChange} className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
                                            <option value="kg">kg</option>
                                            <option value="g">g</option>
                                            <option value="piece">piece</option>
                                            <option value="dozen">dozen</option>
                                            <option value="litre">litre</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('farmerDash.category')}</label>
                                        <select name="category_id" value={productForm.category_id} onChange={handleFormChange} className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
                                            <option value="">{t('farmerDash.selectCategory')}</option>
                                            {categories.map(cat => (
                                                <option key={cat.id} value={cat.id}>{cat.name}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('farmerDash.stock')} *</label>
                                        <input
                                            type="number"
                                            name="stock"
                                            value={productForm.stock}
                                            onChange={handleFormChange}
                                            min="0"
                                            required
                                            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('farmerDash.description')}</label>
                                    <textarea
                                        name="description"
                                        value={productForm.description}
                                        onChange={handleFormChange}
                                        rows="3"
                                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('farmerDash.image')}</label>
                                    <input
                                        type="file"
                                        name="image"
                                        accept="image/*"
                                        onChange={handleFormChange}
                                        className="w-full text-gray-600 dark:text-gray-400"
                                    />
                                </div>

                                <label className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                                    <input
                                        type="checkbox"
                                        name="is_organic"
                                        checked={productForm.is_organic}
                                        onChange={handleFormChange}
                                        className="rounded"
                                    />
                                    {t('farmerDash.isOrganic')}
                                </label>

                                <div className="flex gap-3 pt-4">
                                    <button type="button" className="flex-1 px-6 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-200" onClick={() => setShowProductModal(false)}>
                                        {t('common.cancel')}
                                    </button>
                                    <button type="submit" className="flex-1 px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg" disabled={submitting}>
                                        {submitting ? t('common.saving') : (editingProduct ? t('common.update') : t('common.create'))}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default FarmerDashboard;
