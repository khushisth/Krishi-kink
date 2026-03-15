import React, { useState, useEffect } from 'react';
import statsService from '../../services/statsService';
import useTranslation from '../../hooks/useTranslation';

const ImpactStats = () => {
    const { t } = useTranslation();
    const [stats, setStats] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const response = await statsService.getPublic();
            setStats(response.data || []);
        } catch (error) {
            console.error('Error fetching stats:', error);
            setStats([
                { id: 1, labelKey: 'farmersSupported', value: '५००+', icon: '👨‍🌾' },
                { id: 2, labelKey: 'productsSold', value: '१००००+', icon: '📦' },
                { id: 3, labelKey: 'happyCustomers', value: '५०००+', icon: '😊' },
                { id: 4, labelKey: 'communitiesReached', value: '१००+', icon: '🏘️' }
            ]);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <section className="py-16 bg-gray-50 dark:bg-gray-900">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center text-gray-500 dark:text-gray-400">{t('impactSection.loading')}</div>
                </div>
            </section>
        );
    }

    return (
        <section className="py-16 bg-gray-50 dark:bg-gray-900">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">{t('impactSection.title')}</h2>
                    <p className="text-gray-600 dark:text-gray-400">{t('impactSection.subtitle')}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat) => (
                        <div key={stat.id} className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm text-center">
                            <span className="text-4xl mb-4 block">{stat.icon}</span>
                            <h3 className="text-4xl font-bold text-primary-600 mb-2">{stat.value}</h3>
                            <p className="text-gray-600 dark:text-gray-400">
                                {stat.labelKey ? t(`impactSection.${stat.labelKey}`) : stat.label}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ImpactStats;
