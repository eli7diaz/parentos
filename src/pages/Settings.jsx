import React, { useState } from 'react';

const Settings = () => {
    const [language, setLanguage] = useState('English');

    return (
        <div className="container" style={{ padding: '2rem' }}>
            <section style={{ marginBottom: '2rem' }}>
                <h1 className="font-display font-bold text-4xl" style={{ marginBottom: '0.5rem', letterSpacing: '-0.025em' }}>Platform Settings</h1>
                <p style={{ color: 'var(--on-surface-variant)', maxWidth: '42rem' }}>
                    Manage your account details, billing, and platform language preferences.
                </p>
            </section>

            <div className="grid" style={{ gridTemplateColumns: '1fr', gap: '2rem', maxWidth: '48rem' }}>
                {/* Profile Settings */}
                <div className="card-lowest">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                        <div style={{ width: '4rem', height: '4rem', backgroundColor: 'var(--surface-container-high)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <span className="material-symbols-outlined" style={{ fontSize: '2rem', color: '#64748b' }}>person</span>
                        </div>
                        <div>
                            <h3 className="font-display font-bold text-xl">Alex Guardian</h3>
                            <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Primary Parent Account</p>
                        </div>
                    </div>
                    
                    <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Email Address</label>
                            <div style={{ padding: '0.75rem 1rem', backgroundColor: 'var(--surface-container-low)', borderRadius: '0.5rem', fontSize: '0.875rem', fontWeight: 500 }}>
                                alex.guardian@example.com
                            </div>
                        </div>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Phone Number</label>
                            <div style={{ padding: '0.75rem 1rem', backgroundColor: 'var(--surface-container-low)', borderRadius: '0.5rem', fontSize: '0.875rem', fontWeight: 500 }}>
                                +1 (555) 019-2834
                            </div>
                        </div>
                    </div>
                </div>

                {/* Preferences */}
                <div className="card-lowest">
                    <h3 className="font-display font-bold text-xl" style={{ marginBottom: '1.5rem' }}>Preferences</h3>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div>
                            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Platform Language</label>
                            <div style={{ display: 'inline-flex', backgroundColor: 'var(--surface-container-low)', padding: '0.25rem', borderRadius: '0.5rem' }}>
                                {['English', 'Español'].map((lang) => (
                                    <button 
                                        key={lang}
                                        onClick={() => setLanguage(lang)}
                                        style={{ 
                                            padding: '0.5rem 1.5rem', 
                                            borderRadius: '0.25rem', 
                                            fontSize: '0.875rem', 
                                            fontWeight: 600,
                                            backgroundColor: language === lang ? 'var(--surface-container-lowest)' : 'transparent',
                                            color: language === lang ? 'var(--primary)' : '#64748b',
                                            boxShadow: language === lang ? '0 1px 2px rgba(0,0,0,0.05)' : 'none',
                                            transition: 'all 0.2s'
                                        }}
                                    >
                                        {lang}
                                    </button>
                                ))}
                            </div>
                            <p style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '0.5rem' }}>Changes all UI labels and AI outputs instantly to the selected language.</p>
                        </div>
                        
                        <div style={{ height: '1px', backgroundColor: 'var(--surface-container-high)', margin: '0.5rem 0' }}></div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <h4 style={{ fontWeight: 600, fontSize: '0.875rem' }}>Weekly Progress Digests</h4>
                                <p style={{ fontSize: '0.75rem', color: '#64748b' }}>Receive Sunday 8:00 AM summary emails.</p>
                            </div>
                            <button style={{ width: '2.5rem', height: '1.25rem', backgroundColor: 'var(--primary)', borderRadius: '9999px', position: 'relative' }}>
                                <div style={{ position: 'absolute', right: '2px', top: '2px', width: '1rem', height: '1rem', backgroundColor: '#fff', borderRadius: '50%' }}></div>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Billing */}
                <div className="card-lowest">
                    <h3 className="font-display font-bold text-xl" style={{ marginBottom: '1.5rem' }}>Subscription & Billing</h3>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--surface-container-low)', padding: '1.5rem', borderRadius: '0.75rem' }}>
                        <div>
                            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary)', backgroundColor: 'var(--primary-fixed)', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Mindful Guardian Tier</span>
                            <p style={{ marginTop: '0.5rem', fontWeight: 600 }}>$24.00 / Annually</p>
                            <p style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '0.25rem' }}>Next billing date: March 20, 2027</p>
                        </div>
                        <button className="btn-primary" style={{ backgroundColor: 'transparent', color: 'var(--primary)', border: '1px solid var(--primary)', boxShadow: 'none' }}>
                            Manage Billing
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;
