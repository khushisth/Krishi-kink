import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState(() => {
        return localStorage.getItem('krishi-language') || 'en';
    });

    useEffect(() => {
        localStorage.setItem('krishi-language', language);
        document.documentElement.setAttribute('lang', language);
    }, [language]);

    const toggleLanguage = () => {
        setLanguage(prev => prev === 'en' ? 'ne' : 'en');
    };

    const switchToEnglish = () => setLanguage('en');
    const switchToNepali = () => setLanguage('ne');

    return (
        <LanguageContext.Provider value={{ 
            language, 
            setLanguage, 
            toggleLanguage,
            switchToEnglish,
            switchToNepali,
            isNepali: language === 'ne',
            isEnglish: language === 'en'
        }}>
            {children}
        </LanguageContext.Provider>
    );
};

export default LanguageContext;
