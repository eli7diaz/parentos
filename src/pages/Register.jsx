import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

const Register = () => {
    const navigate = useNavigate();
    const { t } = useLanguage();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [fullName, setFullName] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // Route to subscription selection before finalizing account setup
        navigate('/subscription');
    };

    return (
        <div className="card-lowest" style={{ width: '100%', maxWidth: '30rem', padding: '3rem 2.5rem', border: '1px solid var(--outline-variant)' }}>
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                <span className="material-symbols-outlined" style={{ fontSize: '2.5rem', color: 'var(--primary)', marginBottom: '1rem', fontVariationSettings: "'FILL' 1" }}>verified_user</span>
                <h1 className="font-display font-bold text-3xl" style={{ marginBottom: '0.5rem', color: 'var(--on-surface)' }}>{t('register.title')}</h1>
                <p style={{ color: '#64748b' }}>{t('register.desc')}</p>
            </div>
            
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label htmlFor="fullName" style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--on-surface-variant)' }}>{t('register.guardian')}</label>
                    <input 
                        type="text" 
                        id="fullName" 
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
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
                        placeholder=""
                    />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label htmlFor="email" style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--on-surface-variant)' }}>{t('register.email')}</label>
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
                        placeholder=""
                    />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label htmlFor="password" style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--on-surface-variant)' }}>{t('register.password')}</label>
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
                        placeholder=""
                    />
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', marginTop: '0.5rem' }}>
                    <input type="checkbox" id="coppa" required style={{ marginTop: '0.25rem' }} />
                    <label htmlFor="coppa" style={{ fontSize: '0.75rem', color: '#64748b', lineHeight: 1.5 }}>
                        {t('register.coppa')}
                    </label>
                </div>

                <button type="submit" className="btn-primary" style={{ padding: '1rem', fontSize: '1rem', marginTop: '0.5rem' }}>
                    {t('register.btn')}
                </button>
            </form>

            <div style={{ textAlign: 'center', marginTop: '2.5rem', fontSize: '0.875rem', color: '#64748b' }}>
                {t('register.hasAccount')} <Link to="/login" style={{ fontWeight: 700, color: 'var(--primary)' }}>{t('register.loginInstead')}</Link>
            </div>
        </div>
    );
};

export default Register;
