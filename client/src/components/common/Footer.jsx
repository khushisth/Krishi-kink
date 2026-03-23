import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiFacebook, FiInstagram, FiTwitter, FiLinkedin } from 'react-icons/fi';
import { toast } from 'react-toastify';
import newsletterService from '../../services/newsletterService';
import { useTranslation } from '../../hooks/useTranslation';

const Footer = () => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const { t } = useTranslation();

    const handleSubscribe = async (e) => {
        e.preventDefault();
        if (!email) {
            toast.error(t('messages.emailRequired'));
            return;
        }

        setLoading(true);
        try {
            await newsletterService.subscribe(email);
            toast.success(t('messages.subscribeSuccess'));
            setEmail('');
        } catch (error) {
            toast.error(error.response?.data?.message || t('messages.subscribeFailed'));
        } finally {
            setLoading(false);
        }
    };

    return (
        <footer className="bg-gray-100 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
            <div className="max-w-7xl mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
                    <div>
                        <Link to="/" className="flex items-center gap-2 text-xl font-semibold text-gray-900 dark:text-white mb-4">
                            <span>🌾</span>
                            <span>Krishi-link</span>
                        </Link>
                        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                            {t('footer.description')}
                        </p>
                        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                            📍 {t('footer.address')}<br/>
                            📞 {t('footer.phone')}
                        </p>
                        <form className="flex gap-2" onSubmit={handleSubscribe}>
                            <input
                                type="email"
                                placeholder={t('footer.newsletter.placeholder')}
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="flex-1 px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                            />
                            <button type="submit" className="px-4 py-2 text-sm bg-primary-600 hover:bg-primary-700 text-white rounded-lg" disabled={loading}>
                                {loading ? '...' : t('footer.newsletter.subscribe')}
                            </button>
                        </form>
                    </div>

                    <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-4">{t('footer.explore')}</h4>
                        <ul className="space-y-2">
                            <li><Link to="/products" className="text-gray-600 dark:text-gray-400 hover:text-primary-600 text-sm">{t('footer.links.products')}</Link></li>
                            <li><Link to="/products?category=1" className="text-gray-600 dark:text-gray-400 hover:text-primary-600 text-sm">{t('footer.links.categories')}</Link></li>
                            <li><Link to="/about" className="text-gray-600 dark:text-gray-400 hover:text-primary-600 text-sm">{t('footer.links.farmers')}</Link></li>
                            <li><Link to="/about" className="text-gray-600 dark:text-gray-400 hover:text-primary-600 text-sm">{t('footer.links.community')}</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-4">{t('footer.aboutNav')}</h4>
                        <ul className="space-y-2">
                            <li><Link to="/about" className="text-gray-600 dark:text-gray-400 hover:text-primary-600 text-sm">{t('footer.links.ourMission')}</Link></li>
                            <li><Link to="/about" className="text-gray-600 dark:text-gray-400 hover:text-primary-600 text-sm">{t('footer.links.ourTeam')}</Link></li>
                            <li><Link to="/about" className="text-gray-600 dark:text-gray-400 hover:text-primary-600 text-sm">{t('footer.links.impact')}</Link></li>
                            <li><Link to="/about" className="text-gray-600 dark:text-gray-400 hover:text-primary-600 text-sm">{t('footer.links.stories')}</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-4">{t('footer.support')}</h4>
                        <ul className="space-y-2">
                            <li><Link to="/contact" className="text-gray-600 dark:text-gray-400 hover:text-primary-600 text-sm">{t('footer.links.faq')}</Link></li>
                            <li><Link to="/contact" className="text-gray-600 dark:text-gray-400 hover:text-primary-600 text-sm">{t('footer.links.shipping')}</Link></li>
                            <li><Link to="/contact" className="text-gray-600 dark:text-gray-400 hover:text-primary-600 text-sm">{t('footer.links.contactUs')}</Link></li>
                            <li><Link to="/contact" className="text-gray-600 dark:text-gray-400 hover:text-primary-600 text-sm">{t('footer.links.privacy')}</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-gray-200 dark:border-gray-700 flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex gap-3">
                        <span className="text-sm text-gray-600 dark:text-gray-400">🌿 {t('footer.badges.fresh')}</span>
                        <span className="text-sm text-gray-600 dark:text-gray-400">🔒 {t('footer.badges.secure')}</span>
                    </div>

                    <div className="flex gap-4">
                        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-primary-600"><FiFacebook size={20} /></a>
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-primary-600"><FiInstagram size={20} /></a>
                        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-primary-600"><FiTwitter size={20} /></a>
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-primary-600"><FiLinkedin size={20} /></a>
                    </div>

                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        {t('footer.copyright', { year: new Date().getFullYear() })}
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
