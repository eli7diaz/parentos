import React from 'react';

const Logo = () => {
    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{ 
                width: '2.25rem', 
                height: '2.25rem', 
                borderRadius: '0.6rem', 
                background: 'linear-gradient(135deg, var(--primary) 0%, var(--emerald-500) 100%)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)' 
            }}>
                 <span className="material-symbols-outlined" style={{ color: 'white', fontSize: '1.25rem', fontVariationSettings: "'FILL' 1" }}>view_in_ar</span>
            </div>
            <span style={{ fontWeight: 800, fontSize: '1.5rem', letterSpacing: '-0.05em', fontFamily: 'var(--font-display)', color: 'var(--on-surface)' }}>
                Parent<span style={{ color: 'var(--primary)' }}>OS</span>
            </span>
        </div>
    );
};

export default Logo;
