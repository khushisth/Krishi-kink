import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { useTranslation } from '../../hooks/useTranslation';
import './Hero.css';

const Hero = () => {
    const { t } = useTranslation();

    return (
        <section className="hero">
            <div className="hero-container">
                <div className="hero-content">
                    <h1>
                        {t('hero.title1')}
                        <span className="text-highlight">{t('hero.titleHighlight')}</span>
                        {t('hero.title2')}
                    </h1>
                    <p>
                        {t('hero.description')}
                    </p>
                    <div className="hero-buttons">
                        <Link to="/products" className="btn btn-primary btn-lg">
                            {t('hero.shopNow')} <FiArrowRight />
                        </Link>
                        <Link to="/about" className="btn btn-secondary btn-lg">
                            {t('hero.learnMore')}
                        </Link>
                    </div>
                    <div className="hero-stats">
                        <div className="stat-item">
                            <span className="stat-number">{t('hero.stats.farmers')}</span>
                            <span className="stat-label">{t('hero.stats.farmersLabel')}</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-number">{t('hero.stats.customers')}</span>
                            <span className="stat-label">{t('hero.stats.customersLabel')}</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-number">{t('hero.stats.organic')}</span>
                            <span className="stat-label">{t('hero.stats.organicLabel')}</span>
                        </div>
                    </div>
                </div>
                <div className="hero-image">
                    <img src="/images/krishi_link_hero_image.jpg" alt="Fresh Farm Produce" />
                    <div className="hero-badge">
                        <span>🌿</span>
                        <span>{t('hero.badge')}</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
