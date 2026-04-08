import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import Logo from '../components/Logo';

const AuthLayout = () => {
    const { t, language, toggleLanguage } = useLanguage();

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: 'var(--surface)',
            backgroundImage: 'radial-gradient(circle at 50% -20%, var(--primary-fixed) 0%, transparent 60%)'
        }}>
            <header style={{ padding: '2rem 3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Link to="/" style={{ textDecoration: 'none' }}>
                    <Logo />
                </Link>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <button onClick={toggleLanguage} style={{ background: 'none', border: '1px solid var(--outline)', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', cursor: 'pointer', fontWeight: 700, fontSize: '0.75rem', color: 'var(--on-surface-variant)' }}>
                        {language === 'en' ? 'ES' : 'EN'}
                    </button>
                    <Link to="/login" style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--on-surface-variant)' }}>{t('nav.logIn')}</Link>
                    <Link to="/register" className="btn-primary" style={{ padding: '0.5rem 1.25rem' }}>{t('nav.getStarted')}</Link>
                </div>
            </header>
            <main style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
                <Outlet />
            </main>
        </div>
    );
};

export default AuthLayout;
