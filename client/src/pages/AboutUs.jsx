import React from 'react';
import ImpactStats from '../components/home/ImpactStats';
import TeamSection from '../components/home/TeamSection';
import FarmerStories from '../components/home/FarmerStories';
import { useTranslation } from '../hooks/useTranslation';
import './AboutUs.css';

const AboutUs = () => {
    const { t } = useTranslation();

    return (
        <div className="about-page">
            {/* Hero Section */}
            <section className="about-hero">
                <div className="about-hero-content">
                    <h1>{t('about.heroTitle')}</h1>
                    <p>{t('about.heroSubtitle')}</p>
                </div>
            </section>

            {/* Mission Section */}
            <section className="mission-section">
                <div className="container">
                    <div className="mission-grid">
                        <div className="mission-content">
                            <h2>{t('about.mission.title')}</h2>
                            <p>{t('about.mission.p1')}</p>
                            <p>{t('about.mission.p2')}</p>
                        </div>
                        <div className="mission-image">
                            <img src="/images/farm_vision.webp" alt="Our Mission" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="values-section">
                <div className="container">
                    <h2>{t('about.values.title')}</h2>
                    <div className="values-grid">
                        <div className="value-card">
                            <span className="value-icon">🌱</span>
                            <h3>{t('about.values.sustainability')}</h3>
                            <p>{t('about.values.sustainabilityDesc')}</p>
                        </div>
                        <div className="value-card">
                            <span className="value-icon">🤝</span>
                            <h3>{t('about.values.community')}</h3>
                            <p>{t('about.values.communityDesc')}</p>
                        </div>
                        <div className="value-card">
                            <span className="value-icon">✅</span>
                            <h3>{t('about.values.quality')}</h3>
                            <p>{t('about.values.qualityDesc')}</p>
                        </div>
                        <div className="value-card">
                            <span className="value-icon">💰</span>
                            <h3>{t('about.values.fairTrade')}</h3>
                            <p>{t('about.values.fairTradeDesc')}</p>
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
            <section className="location-section">
                <div className="container">
                    <h2>{t('about.location.title')}</h2>
                    <p className="location-subtitle">{t('about.location.address')}</p>
                    <div className="map-container">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57087.94834067885!2d87.2463889!3d26.6650000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ef6c66e80fbfa9%3A0x38094d1a7c974283!2sItahari%2C%20Nepal!5e0!3m2!1sen!2sus!4v1707048000000!5m2!1sen!2sus"
                            width="100%"
                            height="400"
                            style={{ border: 0, borderRadius: '12px' }}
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
