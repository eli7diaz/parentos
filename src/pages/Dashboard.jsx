import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

const Dashboard = () => {
    const { t } = useLanguage();

    return (
        <div className="container" style={{ padding: '2rem' }}>
            {/* Alert Banner */}
            <div className="alert-warning" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span className="material-symbols-outlined" style={{ color: 'var(--amber-600)' }}>warning</span>
                    <p className="alert-warning-text">{t('dashboard.alertTitle')}</p>
                </div>
                <Link to="/marco-gap" className="btn-warning" style={{ textDecoration: 'none' }}>
                    {t('dashboard.alertDesc').substring(0, 25)}...
                </Link>
            </div>

            {/* Page Header */}
            <section style={{ marginBottom: '2rem' }}>
                <h1 className="text-4xl font-bold" style={{ marginBottom: '0.5rem', letterSpacing: '-0.025em' }}>{t('dashboard.greeting')}</h1>
                <p style={{ color: 'var(--on-surface-variant)', maxWidth: '42rem' }}>
                    {t('dashboard.date')}
                </p>
            </section>

            {/* Metrics Row */}
            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <div className="card-lowest">
                    <p className="text-xs font-bold text-slate-500 uppercase" style={{ marginBottom: '1rem', letterSpacing: '0.1em' }}>Time on Task</p>
                    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.5rem' }}>
                        <span className="text-3xl font-bold" style={{ color: 'var(--primary)' }}>4h 12m</span>
                        <span className="text-xs font-bold" style={{ color: 'var(--emerald-600)', paddingBottom: '0.25rem' }}>+12%</span>
                    </div>
                </div>

                <div className="card-lowest">
                    <p className="text-xs font-bold text-slate-500 uppercase" style={{ marginBottom: '1rem', letterSpacing: '0.1em' }}>Mastery Score</p>
                    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.5rem' }}>
                        <span className="text-3xl font-bold" style={{ color: 'var(--primary)' }}>92%</span>
                        <span className="text-xs font-bold text-slate-500" style={{ paddingBottom: '0.25rem' }}>Core</span>
                    </div>
                </div>

                <div className="card-lowest" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <p className="text-xs font-bold text-slate-500 uppercase" style={{ marginBottom: '1rem', letterSpacing: '0.1em' }}>Weekly Progress</p>
                        <span className="text-3xl font-bold" style={{ color: 'var(--primary)' }}>Tier 2</span>
                    </div>
                    <div style={{ position: 'relative', width: '64px', height: '64px' }}>
                        <svg className="w-full h-full" style={{ transform: 'rotate(-90deg)' }} viewBox="0 0 64 64">
                            <circle cx="32" cy="32" r="28" fill="transparent" stroke="#f1f5f9" strokeWidth="6" />
                            <circle cx="32" cy="32" r="28" fill="transparent" stroke="var(--primary)" strokeWidth="6" strokeDasharray="175.9" strokeDashoffset="44" />
                        </svg>
                        <span style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.625rem', fontWeight: 700 }}>75%</span>
                    </div>
                </div>
            </div>

            {/* AI Lesson Plan & Compliance */}
            <div className="grid" style={{ gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)', gap: '2rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h2 className="text-2xl font-bold font-display">{t('dashboard.focusTitle')}</h2>
                        <button style={{ color: 'var(--primary)', fontSize: '0.875rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.25rem', border: 'none', background: 'transparent' }}>
                            <span className="material-symbols-outlined" style={{ fontSize: '1.25rem' }}>refresh</span>
                        </button>
                    </div>
                    <div>
                        <div className="schedule-item">
                            <div className="schedule-time">9:00 AM</div>
                            <div className="schedule-card active-lesson">
                                <div>
                                    <h3 style={{ fontWeight: 700 }}>{t('dashboard.focus1')}</h3>
                                </div>
                                <span className="material-symbols-outlined" style={{ color: '#cbd5e1' }}>drag_indicator</span>
                            </div>
                        </div>
                        <div className="schedule-item">
                            <div className="schedule-time">10:30 AM</div>
                            <div className="schedule-card">
                                <div>
                                    <h3 style={{ fontWeight: 700 }}>{t('dashboard.focus2')}</h3>
                                </div>
                                <span className="material-symbols-outlined" style={{ color: '#cbd5e1' }}>drag_indicator</span>
                            </div>
                        </div>
                        <div className="schedule-item">
                            <div className="schedule-time">1:00 PM</div>
                            <div className="schedule-card">
                                <div>
                                    <h3 style={{ fontWeight: 700 }}>{t('dashboard.focus3')}</h3>
                                </div>
                                <span className="material-symbols-outlined" style={{ color: '#cbd5e1' }}>drag_indicator</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Compliance Sidebar Panel */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <h2 className="text-2xl font-bold font-display">{t('dashboard.recent')}</h2>
                    <div style={{ backgroundColor: 'var(--surface-container-low)', padding: '1.5rem', borderRadius: '1.5rem' }}>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <li style={{ fontSize: '0.875rem', color: 'var(--on-surface)' }}>• {t('dashboard.lunaSight')}</li>
                            <li style={{ fontSize: '0.875rem', color: 'var(--on-surface)' }}>• {t('dashboard.sofiaRead')}</li>
                            <li style={{ fontSize: '0.875rem', color: 'var(--amber-600)' }}>• {t('dashboard.marcoMath')}</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
