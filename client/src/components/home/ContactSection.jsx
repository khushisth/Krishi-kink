import React, { useState } from 'react';
import { FiSend } from 'react-icons/fi';
import { toast } from 'react-toastify';
import newsletterService from '../../services/newsletterService';
import useTranslation from '../../hooks/useTranslation';

const ContactSection = () => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const { t } = useTranslation();

    const handleSubmit = async (e) => {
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
        <section className="py-20 bg-primary-600">
            <div className="max-w-7xl mx-auto px-4">
                <div className="max-w-2xl mx-auto text-center">
                    <h2 className="text-3xl font-bold text-white mb-4">{t('newsletter.title')}</h2>
                    <p className="text-primary-100 mb-8">
                        {t('newsletter.description')}
                    </p>
                    <form className="flex flex-col sm:flex-row gap-4 justify-center" onSubmit={handleSubmit}>
                        <input
                            type="email"
                            placeholder={t('newsletter.placeholder')}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="flex-1 max-w-md px-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-white text-gray-900"
                        />
                        <button 
                            type="submit" 
                            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-primary-600 font-medium rounded-lg hover:bg-primary-50 transition-colors disabled:opacity-50" 
                            disabled={loading}
                        >
                            {loading ? '...' : <><FiSend /> {t('newsletter.subscribe')}</>}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
