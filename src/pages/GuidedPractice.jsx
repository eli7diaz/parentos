import React from 'react';
import { Link } from 'react-router-dom';

const GuidedPractice = () => {
    return (
        <div className="container" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                <Link to="/marco-gap" style={{ color: 'var(--on-surface-variant)', display: 'flex', alignItems: 'center' }}>
                    <span className="material-symbols-outlined">arrow_back</span>
                </Link>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
                    <span style={{ color: '#64748b' }}>Intervention Plan</span>
                    <span className="material-symbols-outlined" style={{ fontSize: '1rem', color: '#cbd5e1' }}>chevron_right</span>
                    <span style={{ color: 'var(--primary)', fontWeight: 700, borderBottom: '2px solid var(--primary)', paddingBottom: '0.125rem' }}>Day 2: Guided Practice</span>
                </div>
            </div>

            <div className="grid" style={{ gridTemplateColumns: '1fr', gap: '2rem' }}>
                <div className="card-lowest" style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
                    <span className="material-symbols-outlined" style={{ fontSize: '4rem', color: 'var(--primary)', marginBottom: '1.5rem', fontVariationSettings: "'FILL' 1" }}>draw</span>
                    <h1 className="font-display font-bold text-3xl" style={{ marginBottom: '1rem', color: 'var(--on-surface)' }}>Step-by-Step Problem Solving</h1>
                    <p style={{ color: '#64748b', maxWidth: '32rem', marginBottom: '2rem', lineHeight: 1.6 }}>
                        This activity involves real-time AI feedback to correct algebraic mistakes. Let Marco connect the concepts learned on Day 1 through these 10 practice sets.
                    </p>
                    <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                        <button className="btn-primary" style={{ padding: '0.75rem 2rem', fontSize: '1rem', backgroundColor: '#fff', color: 'var(--primary)', border: '1px solid rgba(0, 96, 84, 0.2)', boxShadow: 'none' }}>
                            Preview Questions
                        </button>
                        <button className="btn-primary" style={{ padding: '0.75rem 2rem', fontSize: '1rem' }}>
                            Start Session
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GuidedPractice;
