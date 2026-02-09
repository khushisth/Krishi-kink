import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import './LanguageToggle.css';

const LanguageToggle = () => {
    const { language, switchToEnglish, switchToNepali } = useLanguage();

    return (
        <div className="language-toggle">
            <button 
                className={`lang-btn ${language === 'en' ? 'active' : ''}`}
                onClick={switchToEnglish}
                title="English"
            >
                EN
            </button>
            <button 
                className={`lang-btn ${language === 'ne' ? 'active' : ''}`}
                onClick={switchToNepali}
                title="नेपाली"
            >
                ने
            </button>
        </div>
    );
};

export default LanguageToggle;
