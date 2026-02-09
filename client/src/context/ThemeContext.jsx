import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};

export const ThemeProvider = ({ children }) => {
    const [isDark, setIsDark] = useState(() => {
        const saved = localStorage.getItem('krishi-theme');
        if (saved) {
            return saved === 'dark';
        }
        // Check system preference
        return window.matchMedia('(prefers-color-scheme: dark)').matches;
    });

    useEffect(() => {
        localStorage.setItem('krishi-theme', isDark ? 'dark' : 'light');
        document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
        
        if (isDark) {
            document.body.classList.add('dark-mode');
            document.body.classList.remove('light-mode');
        } else {
            document.body.classList.add('light-mode');
            document.body.classList.remove('dark-mode');
        }
    }, [isDark]);

    const toggleTheme = () => setIsDark(prev => !prev);
    const setLightMode = () => setIsDark(false);
    const setDarkMode = () => setIsDark(true);

    return (
        <ThemeContext.Provider value={{ 
            isDark, 
            toggleTheme,
            setLightMode,
            setDarkMode,
            theme: isDark ? 'dark' : 'light'
        }}>
            {children}
        </ThemeContext.Provider>
    );
};

export default ThemeContext;
