import React, { useState, useEffect } from 'react';
import storyService from '../../services/storyService';
import './FarmerStories.css';

const FarmerStories = () => {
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
            <section className="stories-section">
                <div className="stories-container">
                    <div className="loading-text">Loading stories...</div>
                </div>
            </section>
        );
    }

    if (stories.length === 0) {
        return null;
    }

    return (
        <section className="stories-section">
            <div className="stories-container">
                <div className="stories-header">
                    <h2>Farmer Stories</h2>
                    <p>Real stories from our farming partners</p>
                </div>
                <div className="stories-grid">
                    {stories.map((story) => {
                        const imageUrl = story.image 
                            ? `${process.env.REACT_APP_UPLOAD_URL}/${story.image}`
                            : '/images/placeholder-story.jpg';

                        return (
                            <div key={story.id} className="story-card">
                                <div className="story-image">
                                    <img src={imageUrl} alt={story.farmer_name} />
                                </div>
                                <div className="story-content">
                                    <h3>{story.title}</h3>
                                    <p className="story-text">{story.story}</p>
                                    <div className="story-author">
                                        <span className="author-name">{story.farmer_name}</span>
                                        {story.location && (
                                            <span className="author-location">📍 {story.location}</span>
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
