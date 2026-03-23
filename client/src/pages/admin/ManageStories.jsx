import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiPlus, FiEdit2, FiTrash2, FiArrowLeft, FiSearch } from 'react-icons/fi';
import { toast } from 'react-toastify';
import storyService from '../../services/storyService';
import Loader from '../../components/common/Loader';
import useTranslation from '../../hooks/useTranslation';

const ManageStories = () => {
    const { t } = useTranslation();
    const [stories, setStories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [editingStory, setEditingStory] = useState(null);
    const [formData, setFormData] = useState({
        farmer_name: '',
        title: '',
        story: '',
        location: '',
        is_featured: false,
        is_active: true,
        image: null
    });

    useEffect(() => {
        fetchStories();
    }, []);

    const fetchStories = async () => {
        try {
            const response = await storyService.getAll();
            setStories(response.data || []);
        } catch (error) {
            toast.error(t('admin.failed'));
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value, type, checked, files } = e.target;
        if (type === 'file') {
            setFormData({ ...formData, image: files[0] });
        } else if (type === 'checkbox') {
            setFormData({ ...formData, [name]: checked });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const data = new FormData();
            Object.keys(formData).forEach(key => {
                if (formData[key] !== null) {
                    data.append(key, formData[key]);
                }
            });

            if (editingStory) {
                await storyService.update(editingStory.id, data);
                toast.success(t('admin.updateSuccess'));
            } else {
                await storyService.create(data);
                toast.success(t('admin.addSuccess'));
            }

            fetchStories();
            closeModal();
        } catch (error) {
            toast.error(error.response?.data?.message || t('admin.operationFailed'));
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm(t('admin.confirmDelete'))) {
            try {
                await storyService.delete(id);
                toast.success(t('admin.deleteSuccess'));
                fetchStories();
            } catch (error) {
                toast.error(t('admin.deleteFailed'));
            }
        }
    };

    const openModal = (story = null) => {
        if (story) {
            setEditingStory(story);
            setFormData({
                farmer_name: story.farmer_name,
                title: story.title,
                story: story.story,
                location: story.location || '',
                is_featured: story.is_featured,
                is_active: story.is_active,
                image: null
            });
        } else {
            setEditingStory(null);
            setFormData({
                farmer_name: '',
                title: '',
                story: '',
                location: '',
                is_featured: false,
                is_active: true,
                image: null
            });
        }
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setEditingStory(null);
    };

    const filteredStories = stories.filter(s => 
        s.farmer_name.toLowerCase().includes(search.toLowerCase()) ||
        s.title.toLowerCase().includes(search.toLowerCase())
    );

    if (loading) return <Loader text={t('admin.loading')} />;

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="mb-6">
                <Link to="/admin" className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 mb-4">
                    <FiArrowLeft /> {t('admin.backToDashboard')}
                </Link>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('admin.manageStories')}</h1>
            </div>

            <div className="flex items-center justify-between mb-6 gap-4">
                <div className="flex items-center gap-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 flex-1 max-w-md">
                    <FiSearch className="text-gray-400" />
                    <input
                        type="text"
                        placeholder={t('admin.search')}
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
                            <th className="px-4 py-3 text-left text-sm font-medium text-gray-900 dark:text-white">{t('admin.farmer')}</th>
                            <th className="px-4 py-3 text-left text-sm font-medium text-gray-900 dark:text-white">{t('admin.title')}</th>
                            <th className="px-4 py-3 text-left text-sm font-medium text-gray-900 dark:text-white">{t('admin.location')}</th>
                            <th className="px-4 py-3 text-left text-sm font-medium text-gray-900 dark:text-white">{t('admin.featured')}</th>
                            <th className="px-4 py-3 text-left text-sm font-medium text-gray-900 dark:text-white">{t('admin.status')}</th>
                            <th className="px-4 py-3 text-left text-sm font-medium text-gray-900 dark:text-white">{t('admin.actions')}</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                        {filteredStories.map(story => (
                            <tr key={story.id}>
                                <td className="px-4 py-3">
                                    <img 
                                        src={story.image 
                                            ? `${process.env.REACT_APP_UPLOAD_URL}/${story.image}`
                                            : '/images/placeholder-story.jpg'
                                        } 
                                        alt={story.farmer_name}
                                        className="w-12 h-12 object-cover rounded"
                                    />
                                </td>
                                <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">{story.farmer_name}</td>
                                <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">{story.title}</td>
                                <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">{story.location || '-'}</td>
                                <td className="px-4 py-3 text-sm">{story.is_featured ? '⭐' : '-'}</td>
                                <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">
                                    {story.is_active ? `✓ ${t('admin.active')}` : t('admin.inactive')}
                                </td>
                                <td className="px-4 py-3">
                                    <div className="flex items-center gap-3">
                                        <button 
                                            className="text-primary-600 hover:text-primary-700"
                                            onClick={() => openModal(story)}
                                        >
                                            <FiEdit2 />
                                        </button>
                                        <button 
                                            className="text-red-600 hover:text-red-700"
                                            onClick={() => handleDelete(story.id)}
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
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                            {editingStory ? t('admin.editStory') : t('admin.addStory')}
                        </h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('admin.farmerName')} *</label>
                                    <input
                                        type="text"
                                        name="farmer_name"
                                        value={formData.farmer_name}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('admin.location')}</label>
                                    <input
                                        type="text"
                                        name="location"
                                        value={formData.location}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('admin.title')} *</label>
                                <input
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('admin.story')} *</label>
                                <textarea
                                    name="story"
                                    value={formData.story}
                                    onChange={handleChange}
                                    rows="5"
                                    required
                                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                ></textarea>
                            </div>
                            <div className="flex items-center gap-6">
                                <div className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        name="is_featured"
                                        checked={formData.is_featured}
                                        onChange={handleChange}
                                        className="w-4 h-4"
                                    />
                                    <label className="text-sm text-gray-700 dark:text-gray-300">{t('admin.featuredStory')}</label>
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
                                    {editingStory ? t('admin.update') : t('admin.create')}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageStories;
