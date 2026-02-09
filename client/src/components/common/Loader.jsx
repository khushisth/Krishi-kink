import React from 'react';

const Loader = ({ size = 'medium', text = 'Loading...' }) => {
    const sizeClass = {
        small: '30px',
        medium: '50px',
        large: '70px'
    };

    return (
        <div className="loading-container">
            <div 
                className="spinner" 
                style={{ 
                    width: sizeClass[size], 
                    height: sizeClass[size] 
                }}
            ></div>
            {text && <p style={{ marginTop: '1rem', color: 'var(--text-light)' }}>{text}</p>}
        </div>
    );
};

export default Loader;
