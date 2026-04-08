import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

const Home = () => {
    const navigate = useNavigate();
    const { t } = useLanguage();
    const [prompt, setPrompt] = useState('');
    const [chatState, setChatState] = useState('idle'); // idle, typing, done

    const handleChat = (e) => {
        e.preventDefault();
        if(!prompt) return;
        setChatState('typing');
        setTimeout(() => {
            setChatState('done');
        }, 1500);
    };

    const handleDownload = () => {
        const profileData = {
            learner_id: "demo_usr_temp",
            detected_gap: prompt,
            focus_areas: ["Foundational Procedural Logic", "Guided Practice Integration"],
            recommended_actions: [
                "Deploy step-by-step interactive manipulatives.",
                "Introduce intermediate scaffolding before full cognitive load.",
                "Schedule 15-minute daily micro-assessments."
            ],
            compliance_mapping: "Aligned with State Educational Standard Sec. 104"
        };
        const blob = new Blob([JSON.stringify(profileData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'ParentOS_Sample_Profile.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    return (
        <div style={{ width: '100%', maxWidth: '72rem', margin: '0 auto', textAlign: 'center', padding: '4rem 1rem' }}>
            <div style={{ marginBottom: '4rem' }}>
                <div style={{ display: 'inline-block', padding: '0.35rem 1rem', borderRadius: '9999px', backgroundColor: 'var(--primary-container)', color: 'var(--on-primary-container)', fontSize: '0.875rem', fontWeight: 600, marginBottom: '1.5rem' }}>
                    {t('home.updateLive')}
                </div>
                <h1 className="font-display font-bold text-5xl" style={{ marginBottom: '1.5rem', color: 'var(--on-surface)', lineHeight: '1.1', letterSpacing: '-0.025em' }}>
                    {t('home.titleStart')} <br />
                    <span style={{ color: 'var(--primary)', backgroundImage: 'linear-gradient(90deg, var(--primary) 0%, var(--emerald-600) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{t('home.titleHighlight')}</span>
                </h1>
                <p style={{ color: '#64748b', fontSize: '1.25rem', maxWidth: '42rem', margin: '0 auto 2.5rem', lineHeight: '1.6' }}>
                    {t('home.subtitle')}
                </p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                    <button onClick={() => navigate('/register')} className="btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
                        {t('home.btnStart')}
                    </button>
                    <button onClick={() => navigate('/subscription')} style={{ padding: '1rem 2rem', fontSize: '1.125rem', backgroundColor: 'transparent', border: '1px solid var(--outline)', borderRadius: '0.5rem', color: 'var(--on-surface)', fontWeight: 600 }}>
                        {t('home.btnPricing')}
                    </button>
                </div>
            </div>

            {/* AI Assistant Demo Section */}
            <div className="card-lowest" style={{ margin: '4rem auto', padding: '3rem', textAlign: 'left', border: '1px solid var(--primary)', borderRadius: '1rem', boxShadow: '0 20px 40px rgba(0, 96, 84, 0.05)' }}>
                <h2 className="font-display font-bold text-3xl" style={{ marginBottom: '1rem', color: 'var(--on-surface)' }}>{t('home.aiTitle')}</h2>
                <p style={{ color: '#64748b', marginBottom: '2rem' }}>{t('home.aiSubtitle')}</p>
                
                <form onSubmit={handleChat} style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                    <input 
                        type="text" 
                        value={prompt}
                        onChange={e => setPrompt(e.target.value)}
                        placeholder={t('home.aiPlaceholder')}
                        style={{ flex: 1, padding: '1rem', borderRadius: '0.5rem', border: '1px solid rgba(189, 201, 197, 0.5)', fontSize: '1rem', backgroundColor: 'var(--surface)', outline: 'none' }}
                        disabled={chatState !== 'idle'}
                        required
                    />
                    <button type="submit" className="btn-primary" style={{ padding: '0 2rem' }} disabled={chatState !== 'idle'}>
                        {t('home.aiAnalyze')}
                    </button>
                </form>

                {chatState === 'typing' && (
                    <div style={{ padding: '1.5rem', backgroundColor: 'var(--surface-container-low)', borderRadius: '0.5rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <span className="material-symbols-outlined" style={{ animation: 'spin 2s linear infinite', color: 'var(--primary)' }}>autorenew</span>
                        <span style={{ color: '#64748b', fontWeight: 500 }}>{t('home.aiThinking')}</span>
                    </div>
                )}

                {chatState === 'done' && (
                    <div style={{ padding: '2rem', backgroundColor: 'var(--primary-container)', borderRadius: '0.5rem', border: '1px solid rgba(0, 96, 84, 0.2)' }}>
                        <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                            <span className="material-symbols-outlined" style={{ color: 'var(--primary)', fontSize: '2.5rem' }}>robot_2</span>
                            <div>
                                <p style={{ color: 'var(--on-primary-container)', fontWeight: 600, lineHeight: '1.6', marginBottom: '0.75rem', fontSize: '1.125rem' }}>
                                    {t('home.aiCompleteTitle')}
                                </p>
                                <p style={{ color: 'var(--on-primary-container)', opacity: 0.9, lineHeight: '1.5', marginBottom: '1rem' }}>
                                    {t('home.aiCompleteDesc1')}
                                </p>
                                <p style={{ color: 'var(--on-primary-container)', fontSize: '0.875rem', opacity: 0.8 }}>
                                    {t('home.aiCompleteDesc2')}
                                </p>
                            </div>
                        </div>
                        <button onClick={handleDownload} className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem', backgroundColor: 'var(--primary)', boxShadow: '0 4px 12px rgba(0, 96, 84, 0.2)' }}>
                            <span className="material-symbols-outlined" style={{ fontSize: '1.25rem' }}>download</span>
                            {t('home.aiDownload')}
                        </button>
                        <button onClick={() => { setChatState('idle'); setPrompt(''); }} style={{ marginTop: '1rem', marginLeft: '1rem', fontSize: '0.875rem', color: 'var(--primary)', fontWeight: 600, backgroundColor: 'transparent', border: 'none', cursor: 'pointer' }}>
                            {t('home.aiStartOver')}
                        </button>
                    </div>
                )}
            </div>

            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', textAlign: 'left', marginTop: '4rem' }}>
                <div className="card-lowest" style={{ padding: '2rem', border: '1px solid var(--outline-variant)' }}>
                    <div style={{ width: '3rem', height: '3rem', borderRadius: '0.5rem', backgroundColor: 'var(--primary-container)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                        <span className="material-symbols-outlined" style={{ color: 'var(--on-primary-container)' }}>query_stats</span>
                    </div>
                    <h3 className="font-display font-bold text-xl" style={{ marginBottom: '0.75rem', color: 'var(--on-surface)' }}>{t('home.features.analyticsTitle')}</h3>
                    <p style={{ color: '#64748b', lineHeight: '1.5' }}>{t('home.features.analyticsDesc')}</p>
                </div>

                <div className="card-lowest" style={{ padding: '2rem', border: '1px solid var(--outline-variant)' }}>
                    <div style={{ width: '3rem', height: '3rem', borderRadius: '0.5rem', backgroundColor: 'var(--primary-container)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                        <span className="material-symbols-outlined" style={{ color: 'var(--on-primary-container)' }}>fact_check</span>
                    </div>
                    <h3 className="font-display font-bold text-xl" style={{ marginBottom: '0.75rem', color: 'var(--on-surface)' }}>{t('home.features.complianceTitle')}</h3>
                    <p style={{ color: '#64748b', lineHeight: '1.5' }}>{t('home.features.complianceDesc')}</p>
                </div>

                <div className="card-lowest" style={{ padding: '2rem', border: '1px solid var(--outline-variant)' }}>
                    <div style={{ width: '3rem', height: '3rem', borderRadius: '0.5rem', backgroundColor: 'var(--primary-container)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                        <span className="material-symbols-outlined" style={{ color: 'var(--on-primary-container)' }}>robot_2</span>
                    </div>
                    <h3 className="font-display font-bold text-xl" style={{ marginBottom: '0.75rem', color: 'var(--on-surface)' }}>{t('home.features.aiPlannerTitle')}</h3>
                    <p style={{ color: '#64748b', lineHeight: '1.5' }}>{t('home.features.aiPlannerDesc')}</p>
                </div>
            </div>
        </div>
    );
};

export default Home;
