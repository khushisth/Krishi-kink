import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiPlus, FiEdit2, FiTrash2, FiArrowLeft } from 'react-icons/fi';
import { toast } from 'react-toastify';
import statsService from '../../services/statsService';
import Loader from '../../components/common/Loader';
import useTranslation from '../../hooks/useTranslation';

const ManageStats = () => {
    const { t } = useTranslation();
    const [stats, setStats] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingStat, setEditingStat] = useState(null);
    const [formData, setFormData] = useState({
        label: '',
        value: '',
        icon: '📊',
        display_order: 0,
        is_active: true
    });

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const response = await statsService.getAll();
            setStats(response.data || []);
        } catch (error) {
            toast.error(t('admin.failed'));
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        if (type === 'checkbox') {
            setFormData({ ...formData, [name]: checked });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingStat) {
                await statsService.update(editingStat.id, formData);
                toast.success(t('admin.updateSuccess'));
            } else {
                await statsService.create(formData);
                toast.success(t('admin.addSuccess'));
            }

            fetchStats();
            closeModal();
        } catch (error) {
            toast.error(error.response?.data?.message || t('admin.operationFailed'));
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm(t('admin.confirmDelete'))) {
            try {
                await statsService.delete(id);
                toast.success(t('admin.deleteSuccess'));
                fetchStats();
            } catch (error) {
                toast.error(t('admin.deleteFailed'));
            }
        }
    };

    const openModal = (stat = null) => {
        if (stat) {
            setEditingStat(stat);
            setFormData({
                label: stat.label,
                value: stat.value,
                icon: stat.icon || '📊',
                display_order: stat.display_order || 0,
                is_active: stat.is_active
            });
        } else {
            setEditingStat(null);
            setFormData({
                label: '',
                value: '',
                icon: '📊',
                display_order: 0,
                is_active: true
            });
        }
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setEditingStat(null);
    };

    if (loading) return <Loader text={t('admin.loading')} />;

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="mb-6">
                <Link to="/admin" className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 mb-4">
                    <FiArrowLeft /> {t('admin.backToDashboard')}
                </Link>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('admin.manageStats')}</h1>
            </div>

            <div className="flex items-center justify-end mb-6">
                <button 
                    className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg inline-flex items-center gap-2"
                    onClick={() => openModal()}
                >
                    <FiPlus /> {t('admin.addNew')}
                </button>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm overflow-hidden">
                <table className="w-full">
                    <thead className="bg-gray-50 dark:bg-gray-700">
                        <tr>
                            <th className="px-4 py-3 text-left text-sm font-medium text-gray-900 dark:text-white">{t('admin.icon')}</th>
                            <th className="px-4 py-3 text-left text-sm font-medium text-gray-900 dark:text-white">{t('admin.label')}</th>
                            <th className="px-4 py-3 text-left text-sm font-medium text-gray-900 dark:text-white">{t('admin.value')}</th>
                            <th className="px-4 py-3 text-left text-sm font-medium text-gray-900 dark:text-white">{t('admin.order')}</th>
                            <th className="px-4 py-3 text-left text-sm font-medium text-gray-900 dark:text-white">{t('admin.status')}</th>
                            <th className="px-4 py-3 text-left text-sm font-medium text-gray-900 dark:text-white">{t('admin.actions')}</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                        {stats.map(stat => (
                            <tr key={stat.id}>
                                <td className="px-4 py-3 text-2xl">{stat.icon}</td>
                                <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">{stat.label}</td>
                                <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">{stat.value}</td>
                                <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">{stat.display_order}</td>
                                <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">
                                    {stat.is_active ? `✓ ${t('admin.active')}` : t('admin.inactive')}
                                </td>
                                <td className="px-4 py-3">
                                    <div className="flex items-center gap-3">
                                        <button 
                                            className="text-primary-600 hover:text-primary-700"
                                            onClick={() => openModal(stat)}
                                        >
                                            <FiEdit2 />
                                        </button>
                                        <button 
                                            className="text-red-600 hover:text-red-700"
                                            onClick={() => handleDelete(stat.id)}
                                        >
                                            <FiTrash2 />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {showModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={closeModal}>
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-lg" onClick={(e) => e.stopPropagation()}>
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                            {editingStat ? t('admin.editStat') : t('admin.addStat')}
                        </h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('admin.label')} *</label>
                                    <input
                                        type="text"
                                        name="label"
                                        value={formData.label}
                                        onChange={handleChange}
                                        required
                                        placeholder="e.g., Farmers Supported"
                                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('admin.value')} *</label>
                                    <input
                                        type="text"
                                        name="value"
                                        value={formData.value}
                                        onChange={handleChange}
                                        required
                                        placeholder="e.g., 500+"
                                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('admin.icon')} (Emoji)</label>
                                    <input
                                        type="text"
                                        name="icon"
                                        value={formData.icon}
                                        onChange={handleChange}
                                        placeholder="e.g., 👨‍🌾"
                                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('admin.displayOrder')}</label>
                                    <input
                                        type="number"
                                        name="display_order"
                                        value={formData.display_order}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                    />
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    name="is_active"
                                    checked={formData.is_active}
                                    onChange={handleChange}
                                    className="w-4 h-4"
                                />
                                <label className="text-sm text-gray-700 dark:text-gray-300">{t('admin.active')}</label>
                            </div>
                            <div className="flex justify-end gap-3 pt-4">
                                <button 
                                    type="button" 
                                    className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                                    onClick={closeModal}
                                >
                                    {t('admin.cancel')}
                                </button>
                                <button 
                                    type="submit" 
                                    className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg"
                                >
                                    {editingStat ? t('admin.update') : t('admin.create')}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageStats;
