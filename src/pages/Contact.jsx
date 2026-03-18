import React, { useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';
import { toast } from 'react-toastify';
import contactService from '../services/contactService';
import { useTranslation } from '../hooks/useTranslation';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });
    const [loading, setLoading] = useState(false);
    const { t } = useTranslation();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await contactService.send(formData);
            toast.success(response.message || t('messages.sendSuccess'));
            setFormData({
                name: '',
                email: '',
                phone: '',
                subject: '',
                message: ''
            });
        } catch (error) {
            toast.error(error.response?.data?.message || t('messages.sendFailed'));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
            <div className="max-w-7xl mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{t('contact.title')}</h1>
                    <p className="text-gray-600 dark:text-gray-400">{t('contact.subtitle')}</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Contact Info */}
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{t('contact.getInTouch')}</h2>
                        <p className="text-gray-600 dark:text-gray-400 mb-6">{t('contact.getInTouchDesc')}</p>

                        <div className="space-y-6">
                            <div className="flex gap-4">
                                <FiMapPin className="w-6 h-6 text-primary-600 flex-shrink-0" />
                                <div>
                                    <h4 className="font-medium text-gray-900 dark:text-white">{t('contact.address')}</h4>
                                    <p className="text-gray-600 dark:text-gray-400 whitespace-pre-line">{t('contact.addressValue')}</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <FiPhone className="w-6 h-6 text-primary-600 flex-shrink-0" />
                                <div>
                                    <h4 className="font-medium text-gray-900 dark:text-white">{t('contact.phone')}</h4>
                                    <p className="text-gray-600 dark:text-gray-400">{t('contact.phoneValue')}</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <FiMail className="w-6 h-6 text-primary-600 flex-shrink-0" />
                                <div>
                                    <h4 className="font-medium text-gray-900 dark:text-white">{t('contact.email')}</h4>
                                    <p className="text-gray-600 dark:text-gray-400">{t('contact.emailValue')}</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8">
                            <h4 className="font-medium text-gray-900 dark:text-white mb-2">{t('contact.businessHours')}</h4>
                            <p className="text-gray-600 dark:text-gray-400">{t('contact.weekdays')}</p>
                            <p className="text-gray-600 dark:text-gray-400">{t('contact.saturday')}</p>
                        </div>

                        <div className="mt-8">
                            <h4 className="font-medium text-gray-900 dark:text-white mb-3">{t('contact.ourLocation')}</h4>
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57087.94834067885!2d87.2463889!3d26.6650000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ef6c66e80fbfa9%3A0x38094d1a7c974283!2sItahari%2C%20Nepal!5e0!3m2!1sen!2sus!4v1707048000000!5m2!1sen!2sus"
                                width="100%"
                                height="200"
                                style={{ border: 0, borderRadius: '8px' }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Krishi-link Location"
                            ></iframe>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">{t('contact.form.title')}</h2>
                        
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                        {t('contact.form.name')} *
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        placeholder={t('contact.form.namePlaceholder')}
                                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                        {t('contact.form.email')} *
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder={t('contact.form.emailPlaceholder')}
                                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                        {t('contact.form.phone')}
                                    </label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder={t('contact.form.phonePlaceholder')}
                                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                        {t('contact.form.subject')} *
                                    </label>
                                    <input
                                        type="text"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required
                                        placeholder={t('contact.form.subjectPlaceholder')}
                                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                    {t('contact.form.message')} *
                                </label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows="5"
                                    placeholder={t('contact.form.messagePlaceholder')}
                                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                ></textarea>
                            </div>

                            <button 
                                type="submit" 
                                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg" 
                                disabled={loading}
                            >
                                {loading ? (
                                    t('contact.form.sending')
                                ) : (
                                    <>
                                        <FiSend /> {t('contact.form.send')}
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
