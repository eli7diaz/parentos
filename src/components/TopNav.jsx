import React from 'react';
import { NavLink } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import '../index.css';

const TopNav = () => {
    const { t, language, toggleLanguage } = useLanguage();
    return (
        <header className="top-nav">
            <div className="top-nav-links">
                <NavLink to="/curriculum" className={({ isActive }) => `top-nav-link ${isActive ? 'active' : ''}`}>{t('topnav.curriculum')}</NavLink>
                <NavLink to="/reports" className={({ isActive }) => `top-nav-link ${isActive ? 'active' : ''}`}>{t('topnav.reports')}</NavLink>
                <NavLink to="/compliance" className={({ isActive }) => `top-nav-link ${isActive ? 'active' : ''}`}>{t('topnav.compliance')}</NavLink>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <button onClick={toggleLanguage} style={{ background: 'none', border: '1px solid var(--outline-variant)', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer', fontWeight: 700, fontSize: '0.75rem', color: 'var(--on-surface-variant)' }}>
                    {language === 'en' ? 'ES' : 'EN'}
                </button>
                <NavLink to="/settings" style={{ color: 'var(--on-surface-variant)', cursor: 'pointer', display: 'flex' }}>
                    <span className="material-symbols-outlined">settings</span>
                </NavLink>
                <NavLink to="/notifications" style={{ color: 'var(--on-surface-variant)', cursor: 'pointer', display: 'flex' }} title={t('topnav.notifications')}>
                    <span className="material-symbols-outlined">notifications_active</span>
                </NavLink>
                <NavLink to="/profile" style={{ color: 'var(--on-surface-variant)', cursor: 'pointer', display: 'flex' }} title={t('topnav.profile')}>
                    <span className="material-symbols-outlined">account_circle</span>
                </NavLink>
            </div>
        </header>
    );
};

export default TopNav;
