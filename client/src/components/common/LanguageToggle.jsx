import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

const LanguageToggle = () => {
    const { language, switchToEnglish, switchToNepali } = useLanguage();

    return (
        <div className="flex rounded-lg overflow-hidden border border-gray-300 dark:border-gray-600">
            <button 
                className={`px-2 py-1 text-xs transition-colors ${language === 'en' ? 'bg-primary-600 text-white' : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200'}`}
                onClick={switchToEnglish}
                title="English"
            >
                EN
            </button>
            <button 
                className={`px-2 py-1 text-xs transition-colors ${language === 'ne' ? 'bg-primary-600 text-white' : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200'}`}
                onClick={switchToNepali}
                title="नेपाली"
            >
                ने
            </button>
        </div>
    );
};

export default LanguageToggle;
