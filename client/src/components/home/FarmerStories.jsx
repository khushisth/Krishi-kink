import React, { useState, useEffect } from 'react';
import storyService from '../../services/storyService';
import useTranslation from '../../hooks/useTranslation';

const FarmerStories = () => {
    const { t } = useTranslation();
    const [stories, setStories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStories();
    }, []);

    const fetchStories = async () => {
        try {
            const response = await storyService.getPublic();
            setStories(response.data || []);
        } catch (error) {
            console.error('Error fetching stories:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <section className="py-16 bg-gray-50 dark:bg-gray-900">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center text-gray-500 dark:text-gray-400">{t('stories.loading')}</div>
                </div>
            </section>
        );
    }

    if (stories.length === 0) {
        return null;
    }

    return (
        <section className="py-16 bg-gray-50 dark:bg-gray-900">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">{t('stories.title')}</h2>
                    <p className="text-gray-600 dark:text-gray-400">{t('stories.subtitle')}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {stories.map((story) => {
                        const imageUrl = story.image 
                            ? `${process.env.REACT_APP_UPLOAD_URL}/${story.image}`
                            : '/images/placeholder-story.jpg';

                        return (
                            <div key={story.id} className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-sm">
                                <div className="h-48 overflow-hidden">
                                    <img src={imageUrl} alt={story.farmer_name} className="w-full h-full object-cover" />
                                </div>
                                <div className="p-6">
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{story.title}</h3>
                                    <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-3 mb-4">{story.story}</p>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="font-medium text-gray-900 dark:text-white">{story.farmer_name}</span>
                                        {story.location && (
                                            <span className="text-gray-500 dark:text-gray-400">📍 {story.location}</span>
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

export default FarmerStories;
