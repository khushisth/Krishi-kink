import en from './en';
import ne from './ne';

const translations = {
    en,
    ne
};

export const getTranslation = (language, key) => {
    const keys = key.split('.');
    let value = translations[language];
    
    for (const k of keys) {
        if (value && value[k]) {
            value = value[k];
        } else {
            // Fallback to English if translation not found
            value = translations['en'];
            for (const fallbackKey of keys) {
                if (value && value[fallbackKey]) {
                    value = value[fallbackKey];
                } else {
                    return key; // Return key if not found
                }
            }
            break;
        }
    }
    
    return value;
};

export { en, ne };
export default translations;
