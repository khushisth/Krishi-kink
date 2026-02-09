import { useLanguage } from '../context/LanguageContext';
import translations from '../translations';

export const useTranslation = () => {
    const { language } = useLanguage();

    const t = (key, params = {}) => {
        const keys = key.split('.');
        let value = translations[language];

        for (const k of keys) {
            if (value && value[k] !== undefined) {
                value = value[k];
            } else {
                // Fallback to English
                value = translations['en'];
                for (const fallbackKey of keys) {
                    if (value && value[fallbackKey] !== undefined) {
                        value = value[fallbackKey];
                    } else {
                        return key;
                    }
                }
                break;
            }
        }

        // Replace parameters like {year} with actual values
        if (typeof value === 'string' && Object.keys(params).length > 0) {
            Object.entries(params).forEach(([paramKey, paramValue]) => {
                value = value.replace(`{${paramKey}}`, paramValue);
            });
        }

        return value;
    };

    return { t, language };
};

export default useTranslation;
