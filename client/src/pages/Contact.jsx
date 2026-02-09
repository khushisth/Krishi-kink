import React, { useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';
import { toast } from 'react-toastify';
import contactService from '../services/contactService';
import { useTranslation } from '../hooks/useTranslation';
import './Contact.css';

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
            toast.success(response.message);
            setFormData({
                name: '',
                email: '',
                phone: '',
                subject: '',
                message: ''
            });
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to send message');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="contact-page">
            <div className="contact-container">
                <div className="contact-header">
                    <h1>{t('contact.title')}</h1>
                    <p>{t('contact.subtitle')}</p>
                </div>

                <div className="contact-grid">
                    {/* Contact Info */}
                    <div className="contact-info">
                        <h2>{t('contact.getInTouch')}</h2>
                        <p>{t('contact.getInTouchDesc')}</p>

                        <div className="contact-details">
                            <div className="contact-item">
                                <FiMapPin className="contact-icon" />
                                <div>
                                    <h4>{t('contact.address')}</h4>
                                    <p style={{ whiteSpace: 'pre-line' }}>{t('contact.addressValue')}</p>
                                </div>
                            </div>

                            <div className="contact-item">
                                <FiPhone className="contact-icon" />
                                <div>
                                    <h4>{t('contact.phone')}</h4>
                                    <p>{t('contact.phoneValue')}</p>
                                </div>
                            </div>

                            <div className="contact-item">
                                <FiMail className="contact-icon" />
                                <div>
                                    <h4>{t('contact.email')}</h4>
                                    <p>{t('contact.emailValue')}</p>
                                </div>
                            </div>
                        </div>

                        <div className="contact-hours">
                            <h4>{t('contact.businessHours')}</h4>
                            <p>{t('contact.weekdays')}</p>
                            <p>{t('contact.saturday')}</p>
                        </div>

                        <div className="contact-map">
                            <h4>{t('contact.ourLocation')}</h4>
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57087.94834067885!2d87.2463889!3d26.6650000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ef6c66e80fbfa9%3A0x38094d1a7c974283!2sItahari%2C%20Nepal!5e0!3m2!1sen!2sus!4v1707048000000!5m2!1sen!2sus"
                                width="100%"
                                height="200"
                                style={{ border: 0, borderRadius: '8px', marginTop: '12px' }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Krishi-link Location"
                            ></iframe>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="contact-form-wrapper">
                        <h2>{t('contact.form.title')}</h2>
                        <form className="contact-form" onSubmit={handleSubmit}>
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="name">{t('contact.form.name')} *</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        placeholder={t('contact.form.namePlaceholder')}
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="email">{t('contact.form.email')} *</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder={t('contact.form.emailPlaceholder')}
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="phone">{t('contact.form.phone')}</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder={t('contact.form.phonePlaceholder')}
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="subject">{t('contact.form.subject')} *</label>
                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required
                                        placeholder={t('contact.form.subjectPlaceholder')}
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="message">{t('contact.form.message')} *</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows="5"
                                    placeholder={t('contact.form.messagePlaceholder')}
                                ></textarea>
                            </div>

                            <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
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
