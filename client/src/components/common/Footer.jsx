import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiFacebook, FiInstagram, FiTwitter, FiLinkedin, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import { toast } from 'react-toastify';
import newsletterService from '../../services/newsletterService';
import { useTranslation } from '../../hooks/useTranslation';
import './Footer.css';

const Footer = () => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const { t } = useTranslation();

    const handleSubscribe = async (e) => {
        e.preventDefault();
        if (!email) {
            toast.error('Please enter your email');
            return;
        }

        setLoading(true);
        try {
            const response = await newsletterService.subscribe(email);
            toast.success(response.message);
            setEmail('');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to subscribe');
        } finally {
            setLoading(false);
        }
    };

    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-grid">
                    {/* Brand Section */}
                    <div className="footer-brand">
                        <Link to="/" className="footer-logo">
                            <span className="logo-icon">🌾</span>
                            <span className="logo-text">Krishi-link</span>
                        </Link>
                        <p className="footer-description">
                            {t('footer.description')}
                        </p>
                        <p className="footer-address">
                            📍 {t('footer.address')}<br/>
                            📞 {t('footer.phone')}
                        </p>
                        <form className="newsletter-form" onSubmit={handleSubscribe}>
                            <input
                                type="email"
                                placeholder={t('footer.newsletter.placeholder')}
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="newsletter-input"
                            />
                            <button type="submit" className="btn btn-primary btn-sm" disabled={loading}>
                                {loading ? '...' : t('footer.newsletter.subscribe')}
                            </button>
                        </form>
                    </div>

                    {/* Explore Links */}
                    <div className="footer-links">
                        <h4>{t('footer.explore')}</h4>
                        <ul>
                            <li><Link to="/products">{t('footer.links.products')}</Link></li>
                            <li><Link to="/products?category=1">{t('footer.links.categories')}</Link></li>
                            <li><Link to="/about">{t('footer.links.farmers')}</Link></li>
                            <li><Link to="/about">{t('footer.links.community')}</Link></li>
                        </ul>
                    </div>

                    {/* About Links */}
                    <div className="footer-links">
                        <h4>{t('footer.aboutNav')}</h4>
                        <ul>
                            <li><Link to="/about">{t('footer.links.ourMission')}</Link></li>
                            <li><Link to="/about">{t('footer.links.ourTeam')}</Link></li>
                            <li><Link to="/about">{t('footer.links.impact')}</Link></li>
                            <li><Link to="/about">{t('footer.links.stories')}</Link></li>
                        </ul>
                    </div>

                    {/* Support Links */}
                    <div className="footer-links">
                        <h4>{t('footer.support')}</h4>
                        <ul>
                            <li><Link to="/contact">{t('footer.links.faq')}</Link></li>
                            <li><Link to="/contact">{t('footer.links.shipping')}</Link></li>
                            <li><Link to="/contact">{t('footer.links.contactUs')}</Link></li>
                            <li><Link to="/contact">{t('footer.links.privacy')}</Link></li>
                            <li><Link to="/contact">{t('footer.links.terms')}</Link></li>
                        </ul>
                    </div>
                </div>

                {/* Footer Bottom */}
                <div className="footer-bottom">
                    <div className="footer-badges">
                        <span className="badge">🌿 {t('footer.badges.fresh')}</span>
                        <span className="badge">🔒 {t('footer.badges.secure')}</span>
                    </div>

                    <div className="social-links">
                        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><FiFacebook /></a>
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><FiInstagram /></a>
                        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FiTwitter /></a>
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"><FiLinkedin /></a>
                    </div>

                    <p className="copyright">
                        {t('footer.copyright', { year: new Date().getFullYear() })}
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
