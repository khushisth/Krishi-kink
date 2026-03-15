import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiPlus, FiEdit2, FiTrash2, FiArrowLeft, FiSearch } from 'react-icons/fi';
import { toast } from 'react-toastify';
import teamService from '../../services/teamService';
import Loader from '../../components/common/Loader';
import useTranslation from '../../hooks/useTranslation';

const ManageTeam = () => {
    const { t } = useTranslation();
    const [team, setTeam] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [editingMember, setEditingMember] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        name_ne: '',
        role: '',
        role_ne: '',
        bio: '',
        bio_ne: '',
        linkedin_url: '',
        twitter_url: '',
        display_order: 0,
        is_active: true,
        image: null
    });

    useEffect(() => {
        fetchTeam();
    }, []);

    const fetchTeam = async () => {
        try {
            const response = await teamService.getAll();
            setTeam(response.data || []);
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

            if (editingMember) {
                await teamService.update(editingMember.id, data);
                toast.success(t('admin.updateSuccess'));
            } else {
                await teamService.create(data);
                toast.success(t('admin.addSuccess'));
            }

            fetchTeam();
            closeModal();
        } catch (error) {
            toast.error(error.response?.data?.message || t('admin.operationFailed'));
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm(t('admin.confirmDelete'))) {
            try {
                await teamService.delete(id);
                toast.success(t('admin.deleteSuccess'));
                fetchTeam();
            } catch (error) {
                toast.error(t('admin.deleteFailed'));
            }
        }
    };

    const openModal = (member = null) => {
        if (member) {
            setEditingMember(member);
            setFormData({
                name: member.name,
                name_ne: member.name_ne || '',
                role: member.role,
                role_ne: member.role_ne || '',
                bio: member.bio || '',
                bio_ne: member.bio_ne || '',
                linkedin_url: member.linkedin_url || '',
                twitter_url: member.twitter_url || '',
                display_order: member.display_order || 0,
                is_active: member.is_active,
                image: null
            });
        } else {
            setEditingMember(null);
            setFormData({
                name: '',
                name_ne: '',
                role: '',
                role_ne: '',
                bio: '',
                bio_ne: '',
                linkedin_url: '',
                twitter_url: '',
                display_order: 0,
                is_active: true,
                image: null
            });
        }
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setEditingMember(null);
    };

    const filteredTeam = team.filter(m => 
        m.name.toLowerCase().includes(search.toLowerCase())
    );

    if (loading) return <Loader text={t('admin.loading')} />;

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="mb-6">
                <Link to="/admin" className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 mb-4">
                    <FiArrowLeft /> {t('admin.backToDashboard')}
                </Link>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('admin.manageTeam')}</h1>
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
                            <th className="px-4 py-3 text-left text-sm font-medium text-gray-900 dark:text-white">{t('admin.name')}</th>
                            <th className="px-4 py-3 text-left text-sm font-medium text-gray-900 dark:text-white">{t('admin.role')}</th>
                            <th className="px-4 py-3 text-left text-sm font-medium text-gray-900 dark:text-white">{t('admin.order')}</th>
                            <th className="px-4 py-3 text-left text-sm font-medium text-gray-900 dark:text-white">{t('admin.status')}</th>
                            <th className="px-4 py-3 text-left text-sm font-medium text-gray-900 dark:text-white">{t('admin.actions')}</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                        {filteredTeam.map(member => (
                            <tr key={member.id}>
                                <td className="px-4 py-3">
                                    <img 
                                        src={member.image 
                                            ? `${process.env.REACT_APP_UPLOAD_URL}/${member.image}`
                                            : '/images/placeholder-avatar.jpg'
                                        } 
                                        alt={member.name}
                                        className="w-12 h-12 object-cover rounded-full"
                                    />
                                </td>
                                <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">{member.name}</td>
                                <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">{member.role}</td>
                                <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">{member.display_order}</td>
                                <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">
                                    {member.is_active ? `✓ ${t('admin.active')}` : t('admin.inactive')}
                                </td>
                                <td className="px-4 py-3">
                                    <div className="flex items-center gap-3">
                                        <button 
                                            className="text-primary-600 hover:text-primary-700"
                                            onClick={() => openModal(member)}
                                        >
                                            <FiEdit2 />
                                        </button>
                                        <button 
                                            className="text-red-600 hover:text-red-700"
                                            onClick={() => handleDelete(member.id)}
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
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                            {editingMember ? t('admin.editTeamMember') : t('admin.addTeamMember')}
                        </h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('admin.name')} (English) *</label>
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
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('admin.name')} (नेपाली)</label>
                                    <input
                                        type="text"
                                        name="name_ne"
                                        value={formData.name_ne}
                                        onChange={handleChange}
                                        placeholder="नाम नेपालीमा"
                                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('admin.role')} (English) *</label>
                                    <input
                                        type="text"
                                        name="role"
                                        value={formData.role}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('admin.role')} (नेपाली)</label>
                                    <input
                                        type="text"
                                        name="role_ne"
                                        value={formData.role_ne}
                                        onChange={handleChange}
                                        placeholder="भूमिका नेपालीमा"
                                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('admin.bio')} (English)</label>
                                <textarea
                                    name="bio"
                                    value={formData.bio}
                                    onChange={handleChange}
                                    rows="3"
                                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                ></textarea>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('admin.bio')} (नेपाली)</label>
                                <textarea
                                    name="bio_ne"
                                    value={formData.bio_ne}
                                    onChange={handleChange}
                                    rows="3"
                                    placeholder="जीवनी नेपालीमा"
                                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                ></textarea>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('admin.linkedinUrl')}</label>
                                    <input
                                        type="url"
                                        name="linkedin_url"
                                        value={formData.linkedin_url}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('admin.twitterUrl')}</label>
                                    <input
                                        type="url"
                                        name="twitter_url"
                                        value={formData.twitter_url}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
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
                                <div className="flex items-center pt-6">
                                    <input
                                        type="checkbox"
                                        name="is_active"
                                        checked={formData.is_active}
                                        onChange={handleChange}
                                        className="w-4 h-4 mr-2"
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
                                    {editingMember ? t('admin.update') : t('admin.create')}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageTeam;
