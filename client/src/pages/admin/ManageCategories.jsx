import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiPlus, FiEdit2, FiTrash2, FiArrowLeft, FiSearch } from 'react-icons/fi';
import { toast } from 'react-toastify';
import categoryService from '../../services/categoryService';
import Loader from '../../components/common/Loader';
import useTranslation from '../../hooks/useTranslation';

const ManageCategories = () => {
    const { t } = useTranslation();
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [editingCategory, setEditingCategory] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        image: null
    });

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const response = await categoryService.getAll();
            setCategories(response.data || []);
        } catch (error) {
            toast.error(t('admin.failed'));
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (name === 'image') {
            setFormData({ ...formData, image: files[0] });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const data = new FormData();
            data.append('name', formData.name);
            data.append('description', formData.description);
            if (formData.image) {
                data.append('image', formData.image);
            }

            if (editingCategory) {
                await categoryService.update(editingCategory.id, data);
                toast.success(t('admin.updated'));
            } else {
                await categoryService.create(data);
                toast.success(t('admin.created'));
            }

            fetchCategories();
            closeModal();
        } catch (error) {
            toast.error(error.response?.data?.message || t('admin.failed'));
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm(t('admin.confirmDelete'))) {
            try {
                await categoryService.delete(id);
                toast.success(t('admin.deleted'));
                fetchCategories();
            } catch (error) {
                toast.error(t('admin.failed'));
            }
        }
    };

    const openModal = (category = null) => {
        if (category) {
            setEditingCategory(category);
            setFormData({
                name: category.name,
                description: category.description || '',
                image: null
            });
        } else {
            setEditingCategory(null);
            setFormData({
                name: '',
                description: '',
                image: null
            });
        }
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setEditingCategory(null);
    };

    const filteredCategories = categories.filter(c => 
        c.name.toLowerCase().includes(search.toLowerCase())
    );

    if (loading) return <Loader text={t('admin.loading')} />;

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="mb-6">
                <Link to="/admin" className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 mb-4">
                    <FiArrowLeft /> {t('admin.backToDashboard')}
                </Link>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('admin.manageCategories')}</h1>
            </div>

            <div className="flex items-center justify-between mb-6 gap-4">
                <div className="flex items-center gap-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 flex-1 max-w-md">
                    <FiSearch className="text-gray-400" />
                    <input
                        type="text"
                        placeholder={t('admin.searchPlaceholder')}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="bg-transparent border-none outline-none w-full text-gray-900 dark:text-white"
                    />
                </div>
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
                            <th className="px-4 py-3 text-left text-sm font-medium text-gray-900 dark:text-white">{t('admin.image')}</th>
                            <th className="px-4 py-3 text-left text-sm font-medium text-gray-900 dark:text-white">{t('admin.name')}</th>
                            <th className="px-4 py-3 text-left text-sm font-medium text-gray-900 dark:text-white">{t('admin.description')}</th>
                            <th className="px-4 py-3 text-left text-sm font-medium text-gray-900 dark:text-white">{t('admin.totalProducts')}</th>
                            <th className="px-4 py-3 text-left text-sm font-medium text-gray-900 dark:text-white">{t('admin.actions')}</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                        {filteredCategories.map(category => (
                            <tr key={category.id}>
                                <td className="px-4 py-3">
                                    <img 
                                        src={category.image 
                                            ? `${process.env.REACT_APP_UPLOAD_URL}/${category.image}`
                                            : '/images/placeholder-category.jpg'
                                        } 
                                        alt={category.name}
                                        className="w-12 h-12 object-cover rounded"
                                    />
                                </td>
                                <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">{category.name}</td>
                                <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">{category.description || '-'}</td>
                                <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">{category.product_count || 0}</td>
                                <td className="px-4 py-3">
                                    <div className="flex items-center gap-3">
                                        <button 
                                            className="text-primary-600 hover:text-primary-700"
                                            onClick={() => openModal(category)}
                                        >
                                            <FiEdit2 />
                                        </button>
                                        <button 
                                            className="text-red-600 hover:text-red-700"
                                            onClick={() => handleDelete(category.id)}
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
                            {editingCategory ? t('admin.edit') : t('admin.addNew')}
                        </h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('admin.name')} *</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('admin.description')}</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    rows="3"
                                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                ></textarea>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('admin.image')}</label>
                                <input
                                    type="file"
                                    name="image"
                                    onChange={handleChange}
                                    accept="image/*"
                                    className="w-full text-sm text-gray-600 dark:text-gray-400"
                                />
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
                                    {t('admin.save')}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageCategories;
