import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const Notifications = () => {
    const { t } = useLanguage();

    return (
        <div className="container" style={{ padding: '2rem' }}>
            <section style={{ marginBottom: '2rem' }}>
                <h1 className="font-display font-bold text-4xl" style={{ marginBottom: '0.5rem', letterSpacing: '-0.025em' }}>
                    {t('notifications.title')}
                </h1>
                <p style={{ color: 'var(--on-surface-variant)', maxWidth: '42rem' }}>
                    {t('notifications.desc')}
                </p>
            </section>

            <div className="card-lowest" style={{ maxWidth: '48rem', textAlign: 'center', padding: '4rem 2rem' }}>
                <span className="material-symbols-outlined" style={{ fontSize: '4rem', color: 'var(--outline)', marginBottom: '1rem' }}>
                    notifications_off
                </span>
                <p style={{ color: 'var(--on-surface-variant)', fontWeight: 500, fontSize: '1.25rem' }}>
                    {t('notifications.empty')}
                </p>
            </div>
        </div>
    );
};

export default Notifications;
