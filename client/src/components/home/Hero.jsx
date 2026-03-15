import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { useTranslation } from '../../hooks/useTranslation';

const Hero = () => {
    const { t } = useTranslation();

    return (
        <section className="min-h-[60vh] flex items-center bg-gradient-to-br from-primary-50 to-primary-100 dark:from-gray-900 dark:to-gray-800">
            <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white leading-tight">
                        {t('hero.title1')}
                        <span className="text-primary-600">{t('hero.titleHighlight')}</span>
                        {t('hero.title2')}
                    </h1>
                    <p className="text-lg text-gray-600 dark:text-gray-300">
                        {t('hero.description')}
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <Link to="/products" className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors">
                            {t('hero.shopNow')} <FiArrowRight />
                        </Link>
                        <Link to="/about" className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                            {t('hero.learnMore')}
                        </Link>
                    </div>
                    <div className="flex gap-8 pt-4">
                        <div className="text-center">
                            <span className="block text-2xl font-bold text-primary-600">{t('hero.stats.farmers')}</span>
                            <span className="text-sm text-gray-500 dark:text-gray-400">{t('hero.stats.farmersLabel')}</span>
                        </div>
                        <div className="text-center">
                            <span className="block text-2xl font-bold text-primary-600">{t('hero.stats.customers')}</span>
                            <span className="text-sm text-gray-500 dark:text-gray-400">{t('hero.stats.customersLabel')}</span>
                        </div>
                        <div className="text-center">
                            <span className="block text-2xl font-bold text-primary-600">{t('hero.stats.organic')}</span>
                            <span className="text-sm text-gray-500 dark:text-gray-400">{t('hero.stats.organicLabel')}</span>
                        </div>
                    </div>
                </div>
                <div className="relative">
                    <img src="/images/krishi_link_hero_image.jpg" alt="Fresh Farm Produce" className="w-full h-auto rounded-lg shadow-lg object-cover" />
                    <div className="absolute bottom-4 left-4 bg-white dark:bg-gray-800 px-4 py-2 rounded-lg shadow-md flex items-center gap-2">
                        <span>🌿</span>
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{t('hero.badge')}</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
