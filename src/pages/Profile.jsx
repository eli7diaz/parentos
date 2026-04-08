import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const Profile = () => {
    const { t } = useLanguage();

    return (
        <div className="container" style={{ padding: '2rem' }}>
            <section style={{ marginBottom: '2rem' }}>
                <h1 className="font-display font-bold text-4xl" style={{ marginBottom: '0.5rem', letterSpacing: '-0.025em' }}>
                    {t('profile.title')}
                </h1>
                <p style={{ color: 'var(--on-surface-variant)', maxWidth: '42rem' }}>
                    {t('profile.desc')}
                </p>
            </section>

            <div className="grid" style={{ gridTemplateColumns: '1fr', gap: '2rem', maxWidth: '48rem' }}>
                <div className="card-lowest">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                        <div style={{ width: '4rem', height: '4rem', backgroundColor: 'var(--surface-container-high)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <span className="material-symbols-outlined" style={{ fontSize: '2rem', color: '#64748b' }}>account_circle</span>
                        </div>
                        <div>
                            <h3 className="font-display font-bold text-xl">Alex Guardian</h3>
                            <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Primary Parent Account</p>
                        </div>
                    </div>
                    
                    <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Full Name</label>
                            <input 
                                type="text"
                                defaultValue="Alex Guardian"
                                style={{ width: '100%', padding: '0.75rem 1rem', backgroundColor: 'var(--surface-container-low)', borderRadius: '0.5rem', border: '1px solid var(--outline-variant)', fontSize: '0.875rem', fontWeight: 500 }}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Email Address</label>
                            <input 
                                type="email"
                                defaultValue="alex.guardian@example.com"
                                style={{ width: '100%', padding: '0.75rem 1rem', backgroundColor: 'var(--surface-container-low)', borderRadius: '0.5rem', border: '1px solid var(--outline-variant)', fontSize: '0.875rem', fontWeight: 500 }}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Phone Number</label>
                            <input 
                                type="tel"
                                defaultValue="+1 (555) 019-2834"
                                style={{ width: '100%', padding: '0.75rem 1rem', backgroundColor: 'var(--surface-container-low)', borderRadius: '0.5rem', border: '1px solid var(--outline-variant)', fontSize: '0.875rem', fontWeight: 500 }}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Time Zone</label>
                            <select style={{ width: '100%', padding: '0.75rem 1rem', backgroundColor: 'var(--surface-container-low)', borderRadius: '0.5rem', border: '1px solid var(--outline-variant)', fontSize: '0.875rem', fontWeight: 500 }}>
                                <option>Pacific Time (PT)</option>
                                <option>Eastern Time (ET)</option>
                                <option>Central Time (CT)</option>
                            </select>
                        </div>
                    </div>
                    
                    <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end' }}>
                        <button className="btn-primary">
                            {t('profile.save')}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
