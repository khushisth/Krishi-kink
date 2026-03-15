import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
    FiPackage, FiGrid, FiUsers, FiBook, FiMail, 
    FiBarChart2, FiUserPlus 
} from 'react-icons/fi';
import useTranslation from '../../hooks/useTranslation';

const Dashboard = () => {
    const { t } = useTranslation();
    const [stats, setStats] = useState({
        products: 0,
        categories: 0,
        users: 0,
        messages: 0
    });

    useEffect(() => {
        setStats({
            products: 14,
            categories: 5,
            users: 3,
            messages: 0
        });
    }, []);

    const menuItems = [
        { 
            title: t('admin.manageProducts'), 
            icon: <FiPackage />, 
            path: '/admin/products',
            count: stats.products
        },
        { 
            title: t('admin.manageCategories'), 
            icon: <FiGrid />, 
            path: '/admin/categories',
            count: stats.categories
        },
        { 
            title: t('admin.manageTeam'), 
            icon: <FiUsers />, 
            path: '/admin/team',
            count: null
        },
        { 
            title: t('admin.farmerStories'), 
            icon: <FiBook />, 
            path: '/admin/stories',
            count: null
        },
        { 
            title: t('admin.contactMessages'), 
            icon: <FiMail />, 
            path: '/admin/messages',
            count: stats.messages
        },
        { 
            title: t('admin.impactStats'), 
            icon: <FiBarChart2 />, 
            path: '/admin/stats',
            count: null
        },
        { 
            title: t('admin.manageUsers'), 
            icon: <FiUserPlus />, 
            path: '/admin/users',
            count: stats.users
        }
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('admin.dashboard')}</h1>
                <p className="text-gray-600 dark:text-gray-400 mt-1">{t('admin.welcome')}</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
                    <FiPackage className="text-2xl text-primary-600 mb-2" />
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{stats.products}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{t('admin.totalProducts')}</p>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
                    <FiGrid className="text-2xl text-primary-600 mb-2" />
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{stats.categories}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{t('admin.categories')}</p>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
                    <FiUsers className="text-2xl text-primary-600 mb-2" />
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{stats.users}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{t('admin.registeredUsers')}</p>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
                    <FiMail className="text-2xl text-primary-600 mb-2" />
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{stats.messages}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{t('admin.newMessages')}</p>
                </div>
            </div>

            <div>
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{t('admin.quickActions')}</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {menuItems.map((item, index) => (
                        <Link 
                            key={index} 
                            to={item.path} 
                            className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
                        >
                            <div className="text-2xl text-primary-600 mb-3">{item.icon}</div>
                            <h3 className="font-medium text-gray-900 dark:text-white">{item.title}</h3>
                            {item.count !== null && (
                                <span className="text-sm text-gray-500 dark:text-gray-400">{item.count} {t('admin.items')}</span>
                            )}
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
