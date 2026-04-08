import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

const Login = () => {
    const navigate = useNavigate();
    const { t } = useLanguage();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // Mock authentication, redirect to app
        navigate('/dashboard');
    };

    return (
        <div className="card-lowest" style={{ width: '100%', maxWidth: '28rem', padding: '3rem 2.5rem', border: '1px solid var(--outline-variant)' }}>
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                <h1 className="font-display font-bold text-3xl" style={{ marginBottom: '0.5rem', color: 'var(--on-surface)' }}>{t('login.welcome')}</h1>
                <p style={{ color: '#64748b' }}>{t('login.desc')}</p>
            </div>
            
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label htmlFor="email" style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--on-surface-variant)' }}>{t('login.email')}</label>
                    <input 
                        type="email" 
                        id="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        style={{ 
                            padding: '0.875rem 1rem', 
                            borderRadius: '0.5rem', 
                            border: '1px solid rgba(189, 201, 197, 0.5)', 
                            backgroundColor: 'var(--surface-container-low)',
                            outline: 'none',
                            fontFamily: 'inherit',
                            fontSize: '1rem'
                        }} 
                        placeholder="parent@example.com"
                    />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <label htmlFor="password" style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--on-surface-variant)' }}>{t('login.password')}</label>
                        <a href="#" style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--primary)' }}>{t('login.forgot')}</a>
                    </div>
                    <input 
                        type="password" 
                        id="password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        style={{ 
                            padding: '0.875rem 1rem', 
                            borderRadius: '0.5rem', 
                            border: '1px solid rgba(189, 201, 197, 0.5)', 
                            backgroundColor: 'var(--surface-container-low)',
                            outline: 'none',
                            fontFamily: 'inherit',
                            fontSize: '1rem'
                        }} 
                        placeholder="••••••••"
                    />
                </div>

                <button type="submit" className="btn-primary" style={{ padding: '1rem', fontSize: '1rem', marginTop: '1rem' }}>
                    {t('login.btn')}
                </button>
            </form>

            <div style={{ textAlign: 'center', marginTop: '2.5rem', fontSize: '0.875rem', color: '#64748b' }}>
                {t('login.noAccount')} <Link to="/register" style={{ fontWeight: 700, color: 'var(--primary)' }}>{t('login.startJourney')}</Link>
            </div>
        </div>
    );
};

export default Login;
