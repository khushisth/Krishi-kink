import React, { useState } from 'react';
import { FiSend } from 'react-icons/fi';
import { toast } from 'react-toastify';
import newsletterService from '../../services/newsletterService';
import './ContactSection.css';

const ContactSection = () => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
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
        <section className="contact-section">
            <div className="contact-section-container">
                <div className="contact-section-content">
                    <h2>Stay Connected</h2>
                    <p>
                        Subscribe to our newsletter and be the first to know about 
                        new products, seasonal harvests, and exclusive offers.
                    </p>
                    <form className="subscribe-form" onSubmit={handleSubmit}>
                        <input
                            type="email"
                            placeholder="Enter your email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <button type="submit" className="btn btn-primary" disabled={loading}>
                            {loading ? '...' : <><FiSend /> Subscribe</>}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
