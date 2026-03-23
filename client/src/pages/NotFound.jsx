import React from 'react';
import { Link } from 'react-router-dom';
import useTranslation from '../hooks/useTranslation';

const NotFound = () => {
    const { t } = useTranslation();

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center px-4">
            <div className="text-center">
                <span className="text-6xl mb-6 block">🌾</span>
                <h1 className="text-6xl font-bold text-gray-900 dark:text-white mb-2">{t('notFound.title')}</h1>
                <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mb-4">{t('notFound.heading')}</h2>
                <p className="text-gray-600 dark:text-gray-400 mb-8">{t('notFound.description')}</p>
                <Link to="/" className="inline-block px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg">
                    {t('notFound.backHome')}
                </Link>
            </div>
        </div>
    );
};

export default NotFound;
