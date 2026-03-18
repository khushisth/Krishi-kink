import React, { useState, useEffect } from 'react';
import { FiUser, FiMail, FiPhone, FiMapPin, FiLock, FiSave, FiEdit2 } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import authService from '../services/authService';
import useTranslation from '../hooks/useTranslation';
import Loader from '../components/common/Loader';

const Profile = () => {
    const { t } = useTranslation();
    const { user, updateUser } = useAuth();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [activeTab, setActiveTab] = useState('profile');
    const [isEditing, setIsEditing] = useState(false);
    
    const [profileData, setProfileData] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        role: '',
        created_at: ''
    });

    const [passwordData, setPasswordData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const response = await authService.getProfile();
            setProfileData(response.data);
        } catch (error) {
            toast.error(t('profile.loadError'));
        } finally {
            setLoading(false);
        }
    };

    const handleProfileChange = (e) => {
        setProfileData({ ...profileData, [e.target.name]: e.target.value });
    };

    const handlePasswordChange = (e) => {
        setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
    };

    const handleProfileSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);

        try {
            const response = await authService.updateProfile({
                name: profileData.name,
                phone: profileData.phone,
                address: profileData.address
            });
            
            setProfileData(response.data);
            updateUser(response.data);
            setIsEditing(false);
            toast.success(t('profile.updateSuccess'));
        } catch (error) {
            toast.error(error.response?.data?.message || t('profile.updateError'));
        } finally {
            setSaving(false);
        }
    };

    const handlePasswordSubmit = async (e) => {
        e.preventDefault();

        if (passwordData.newPassword !== passwordData.confirmPassword) {
            toast.error(t('auth.passwordMismatch'));
            return;
        }

        if (passwordData.newPassword.length < 6) {
            toast.error(t('auth.passwordLength'));
            return;
        }

        setSaving(true);

        try {
            await authService.changePassword({
                currentPassword: passwordData.currentPassword,
                newPassword: passwordData.newPassword
            });
            
            setPasswordData({
                currentPassword: '',
                newPassword: '',
                confirmPassword: ''
            });
            toast.success(t('profile.passwordSuccess'));
        } catch (error) {
            toast.error(error.response?.data?.message || t('profile.passwordError'));
        } finally {
            setSaving(false);
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const getRoleBadgeClass = (role) => {
        switch (role) {
            case 'admin': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
            case 'farmer': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
            default: return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
        }
    };

    if (loading) return <Loader text={t('common.loading')} />;

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
            <div className="max-w-3xl mx-auto px-4">
                {/* Header */}
                <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm mb-6">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">
                            {profileData.name?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{profileData.name}</h1>
                            <span className={`inline-block px-3 py-1 text-sm rounded-full mt-1 ${getRoleBadgeClass(profileData.role)}`}>
                                {profileData.role === 'farmer' ? t('profile.farmer') : 
                                 profileData.role === 'admin' ? t('profile.admin') : t('profile.customer')}
                            </span>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                                {t('profile.memberSince')} {formatDate(profileData.created_at)}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex gap-2 mb-6">
                    <button 
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg ${activeTab === 'profile' ? 'bg-primary-600 text-white' : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200'}`}
                        onClick={() => setActiveTab('profile')}
                    >
                        <FiUser /> {t('profile.profileInfo')}
                    </button>
                    <button 
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg ${activeTab === 'security' ? 'bg-primary-600 text-white' : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200'}`}
                        onClick={() => setActiveTab('security')}
                    >
                        <FiLock /> {t('profile.security')}
                    </button>
                </div>

                {/* Content */}
                <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
                    {activeTab === 'profile' && (
                        <div>
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">{t('profile.personalInfo')}</h2>
                                {!isEditing && (
                                    <button 
                                        className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700"
                                        onClick={() => setIsEditing(true)}
                                    >
                                        <FiEdit2 /> {t('profile.edit')}
                                    </button>
                                )}
                            </div>

                            <form onSubmit={handleProfileSubmit} className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                            <FiUser className="text-gray-400" />
                                            {t('profile.fullName')}
                                        </label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={profileData.name}
                                            onChange={handleProfileChange}
                                            disabled={!isEditing}
                                            required
                                            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white disabled:bg-gray-100 dark:disabled:bg-gray-800"
                                        />
                                    </div>

                                    <div>
                                        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                            <FiMail className="text-gray-400" />
                                            {t('profile.email')}
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={profileData.email}
                                            disabled
                                            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white"
                                        />
                                        <p className="text-xs text-gray-500 mt-1">{t('profile.emailNote')}</p>
                                    </div>

                                    <div>
                                        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                            <FiPhone className="text-gray-400" />
                                            {t('profile.phone')}
                                        </label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={profileData.phone || ''}
                                            onChange={handleProfileChange}
                                            disabled={!isEditing}
                                            placeholder={t('profile.phonePlaceholder')}
                                            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white disabled:bg-gray-100 dark:disabled:bg-gray-800"
                                        />
                                    </div>

                                    <div className="md:col-span-2">
                                        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                            <FiMapPin className="text-gray-400" />
                                            {t('profile.address')}
                                        </label>
                                        <textarea
                                            name="address"
                                            value={profileData.address || ''}
                                            onChange={handleProfileChange}
                                            disabled={!isEditing}
                                            rows="3"
                                            placeholder={t('profile.addressPlaceholder')}
                                            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white disabled:bg-gray-100 dark:disabled:bg-gray-800"
                                        />
                                    </div>
                                </div>

                                {isEditing && (
                                    <div className="flex gap-3 pt-4">
                                        <button 
                                            type="button" 
                                            className="px-6 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-200"
                                            onClick={() => {
                                                setIsEditing(false);
                                                fetchProfile();
                                            }}
                                        >
                                            {t('common.cancel')}
                                        </button>
                                        <button 
                                            type="submit" 
                                            className="flex items-center gap-2 px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg"
                                            disabled={saving}
                                        >
                                            <FiSave /> {saving ? t('profile.saving') : t('profile.saveChanges')}
                                        </button>
                                    </div>
                                )}
                            </form>
                        </div>
                    )}

                    {activeTab === 'security' && (
                        <div>
                            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">{t('profile.changePassword')}</h2>

                            <form onSubmit={handlePasswordSubmit} className="space-y-4 max-w-md">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                        {t('profile.currentPassword')}
                                    </label>
                                    <input
                                        type="password"
                                        name="currentPassword"
                                        value={passwordData.currentPassword}
                                        onChange={handlePasswordChange}
                                        required
                                        placeholder={t('profile.currentPasswordPlaceholder')}
                                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                        {t('profile.newPassword')}
                                    </label>
                                    <input
                                        type="password"
                                        name="newPassword"
                                        value={passwordData.newPassword}
                                        onChange={handlePasswordChange}
                                        required
                                        minLength="6"
                                        placeholder={t('profile.newPasswordPlaceholder')}
                                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                        {t('profile.confirmNewPassword')}
                                    </label>
                                    <input
                                        type="password"
                                        name="confirmPassword"
                                        value={passwordData.confirmPassword}
                                        onChange={handlePasswordChange}
                                        required
                                        placeholder={t('profile.confirmPasswordPlaceholder')}
                                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                    />
                                </div>

                                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                                    <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">{t('profile.passwordRequirements')}</h4>
                                    <ul className="text-sm text-gray-600 dark:text-gray-400 list-disc list-inside">
                                        <li>{t('profile.requirement1')}</li>
                                    </ul>
                                </div>

                                <button 
                                    type="submit" 
                                    className="flex items-center gap-2 px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg"
                                    disabled={saving}
                                >
                                    <FiLock /> {saving ? t('profile.updating') : t('profile.updatePassword')}
                                </button>
                            </form>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Profile;
