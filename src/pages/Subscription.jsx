import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

const Subscription = () => {
    const navigate = useNavigate();
    const { t } = useLanguage();
    const [billingCycle, setBillingCycle] = useState('annual');

    const handleSelectPlan = () => {
        // Complete registration payment/subscription flow
        navigate('/dashboard');
    };

    return (
        <div style={{ width: '100%', maxWidth: '64rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h1 className="font-display font-bold text-4xl" style={{ marginBottom: '1rem', color: 'var(--on-surface)', letterSpacing: '-0.025em' }}>{t('subscription.title')}</h1>
                <p style={{ color: '#64748b', fontSize: '1.125rem', maxWidth: '32rem', margin: '0 auto' }}>
                    {t('subscription.desc')}
                </p>

                {/* Billing Toggle */}
                <div style={{ display: 'inline-flex', backgroundColor: 'var(--surface-container-high)', padding: '0.25rem', borderRadius: '9999px', marginTop: '2rem' }}>
                    <button 
                        onClick={() => setBillingCycle('monthly')}
                        style={{ 
                            padding: '0.5rem 1.5rem', 
                            borderRadius: '9999px', 
                            fontSize: '0.875rem', 
                            fontWeight: 600,
                            backgroundColor: billingCycle === 'monthly' ? 'var(--surface-container-lowest)' : 'transparent',
                            color: billingCycle === 'monthly' ? 'var(--primary)' : '#64748b',
                            boxShadow: billingCycle === 'monthly' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                            transition: 'all 0.2s'
                        }}
                    >
                        {t('subscription.monthly')}
                    </button>
                    <button 
                        onClick={() => setBillingCycle('annual')}
                        style={{ 
                            padding: '0.5rem 1.5rem', 
                            borderRadius: '9999px', 
                            fontSize: '0.875rem', 
                            fontWeight: 600,
                            backgroundColor: billingCycle === 'annual' ? 'var(--surface-container-lowest)' : 'transparent',
                            color: billingCycle === 'annual' ? 'var(--primary)' : '#64748b',
                            boxShadow: billingCycle === 'annual' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                            transition: 'all 0.2s'
                        }}
                    >
                        {t('subscription.annual')} <span style={{ color: 'var(--emerald-600)', fontSize: '0.625rem', marginLeft: '0.25rem', backgroundColor: 'var(--emerald-500)', color: 'white', padding: '0.125rem 0.375rem', borderRadius: '0.25rem' }}>{t('subscription.save')}</span>
                    </button>
                </div>
            </div>

            <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                {/* Basic Tier */}
                <div className="card-lowest" style={{ padding: '2.5rem 2rem', border: '1px solid var(--outline-variant)' }}>
                    <h3 className="font-display font-bold text-xl" style={{ marginBottom: '0.5rem' }}>{t('subscription.essential')}</h3>
                    <div style={{ marginBottom: '2rem' }}>
                        <span className="font-display font-bold text-4xl">${billingCycle === 'annual' ? '12' : '15'}</span>
                    </div>
                    <button onClick={handleSelectPlan} className="btn-primary" style={{ width: '100%', backgroundColor: 'transparent', color: 'var(--primary)', border: '2px solid var(--primary)', boxShadow: 'none' }}>
                        {t('subscription.btnTier1')}
                    </button>
                </div>

                {/* Premium Tier */}
                <div className="card-lowest" style={{ padding: '2.5rem 2rem', border: '2px solid var(--primary)', position: 'relative', boxShadow: '0 10px 30px rgba(0, 96, 84, 0.1)' }}>
                    <div style={{ position: 'absolute', top: '-0.875rem', left: '50%', transform: 'translateX(-50%)', backgroundColor: 'var(--primary)', color: 'white', fontSize: '0.75rem', fontWeight: 700, padding: '0.25rem 1rem', borderRadius: '9999px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Most Popular</div>
                    <h3 className="font-display font-bold text-xl" style={{ marginBottom: '0.5rem', color: 'var(--primary)' }}>{t('subscription.guardian')}</h3>
                    <div style={{ marginBottom: '2rem' }}>
                        <span className="font-display font-bold text-4xl">${billingCycle === 'annual' ? '24' : '30'}</span>
                    </div>
                    <button onClick={handleSelectPlan} className="btn-primary" style={{ width: '100%' }}>
                        {t('subscription.btnTier2')}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Subscription;
