import React, { useState, useEffect } from 'react';
import teamService from '../../services/teamService';
import { FiLinkedin, FiTwitter } from 'react-icons/fi';
import { useTranslation } from '../../hooks/useTranslation';
import { useLanguage } from '../../context/LanguageContext';

const TeamSection = () => {
    const [team, setTeam] = useState([]);
    const [loading, setLoading] = useState(true);
    const { t } = useTranslation();
    const { language } = useLanguage();

    useEffect(() => {
        fetchTeam();
    }, []);

    const fetchTeam = async () => {
        try {
            const response = await teamService.getPublic();
            setTeam(response.data || []);
        } catch (error) {
            console.error('Error fetching team:', error);
            setTeam([]);
        } finally {
            setLoading(false);
        }
    };

    const getLocalizedField = (member, field) => {
        if (language === 'ne') {
            const neField = member[`${field}_ne`];
            return neField || member[field];
        }
        return member[field];
    };

    if (loading) {
        return (
            <section className="py-16 bg-white dark:bg-gray-800">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center text-gray-500 dark:text-gray-400">{t('common.loading')}</div>
                </div>
            </section>
        );
    }

    return (
        <section className="py-16 bg-white dark:bg-gray-800">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">{t('about.team.title')}</h2>
                    <p className="text-gray-600 dark:text-gray-400">{t('about.team.subtitle')}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {team.map((member) => {
                        const imageUrl = member.image 
                            ? (member.image.startsWith('http') ? member.image : `${process.env.REACT_APP_UPLOAD_URL}/${member.image}`)
                            : '/images/placeholder-avatar.jpg';

                        return (
                            <div key={member.id} className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6 text-center">
                                <div className="w-24 h-24 mx-auto mb-4 overflow-hidden rounded-full">
                                    <img src={imageUrl} alt={getLocalizedField(member, 'name')} className="w-full h-full object-cover" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{getLocalizedField(member, 'name')}</h3>
                                    <span className="text-sm text-primary-600">{getLocalizedField(member, 'role')}</span>
                                    {member.bio && <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 line-clamp-3">{getLocalizedField(member, 'bio')}</p>}
                                    <div className="flex justify-center gap-3 mt-4">
                                        {member.linkedin && (
                                            <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-primary-600 transition-colors">
                                                <FiLinkedin className="w-5 h-5" />
                                            </a>
                                        )}
                                        {member.twitter && (
                                            <a href={member.twitter} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-primary-600 transition-colors">
                                                <FiTwitter className="w-5 h-5" />
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default TeamSection;
