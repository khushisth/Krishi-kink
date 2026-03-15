import React from 'react';
import ImpactStats from '../components/home/ImpactStats';
import TeamSection from '../components/home/TeamSection';
import FarmerStories from '../components/home/FarmerStories';
import { useTranslation } from '../hooks/useTranslation';

const AboutUs = () => {
    const { t } = useTranslation();

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            {/* Hero Section */}
            <section className="bg-primary-600 py-20">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-4xl font-bold text-white mb-4">{t('about.heroTitle')}</h1>
                    <p className="text-xl text-primary-100 max-w-2xl mx-auto">{t('about.heroSubtitle')}</p>
                </div>
            </section>

            {/* Mission Section */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{t('about.mission.title')}</h2>
                            <p className="text-gray-600 dark:text-gray-400 mb-4">{t('about.mission.p1')}</p>
                            <p className="text-gray-600 dark:text-gray-400">{t('about.mission.p2')}</p>
                        </div>
                        <div>
                            <img src="/images/farm_vision.webp" alt="Our Mission" className="rounded-lg w-full" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-16 bg-white dark:bg-gray-800">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-12">{t('about.values.title')}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6 text-center">
                            <span className="text-4xl mb-4 block">🌱</span>
                            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{t('about.values.sustainability')}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{t('about.values.sustainabilityDesc')}</p>
                        </div>
                        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6 text-center">
                            <span className="text-4xl mb-4 block">🤝</span>
                            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{t('about.values.community')}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{t('about.values.communityDesc')}</p>
                        </div>
                        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6 text-center">
                            <span className="text-4xl mb-4 block">✅</span>
                            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{t('about.values.quality')}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{t('about.values.qualityDesc')}</p>
                        </div>
                        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6 text-center">
                            <span className="text-4xl mb-4 block">💰</span>
                            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{t('about.values.fairTrade')}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{t('about.values.fairTradeDesc')}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Impact Stats */}
            <ImpactStats />

            {/* Team Section */}
            <TeamSection />

            {/* Farmer Stories */}
            <FarmerStories />

            {/* Location Section */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-2">{t('about.location.title')}</h2>
                    <p className="text-gray-600 dark:text-gray-400 text-center mb-8">{t('about.location.address')}</p>
                    <div className="rounded-lg overflow-hidden">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57087.94834067885!2d87.2463889!3d26.6650000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ef6c66e80fbfa9%3A0x38094d1a7c974283!2sItahari%2C%20Nepal!5e0!3m2!1sen!2sus!4v1707048000000!5m2!1sen!2sus"
                            width="100%"
                            height="400"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Krishi-link Location - Itahari, Nepal"
                        ></iframe>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutUs;
