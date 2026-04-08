import React from 'react';
import { Link } from 'react-router-dom';

const Luna = () => {
    return (
        <div className="container" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                <Link to="/" style={{ color: 'var(--on-surface-variant)', display: 'flex', alignItems: 'center' }}>
                    <span className="material-symbols-outlined">arrow_back</span>
                </Link>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
                    <span style={{ color: '#64748b' }}>Learners</span>
                    <span className="material-symbols-outlined" style={{ fontSize: '1rem', color: '#cbd5e1' }}>chevron_right</span>
                    <span style={{ color: 'var(--primary)', fontWeight: 700 }}>Luna</span>
                </div>
            </div>

            <section className="grid" style={{ gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)', gap: '2rem', alignItems: 'flex-start', marginBottom: '3rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div>
                        <span style={{ display: 'inline-flex', alignItems: 'center', padding: '0.25rem 0.75rem', borderRadius: '9999px', backgroundColor: 'var(--emerald-100)', color: 'var(--emerald-700)', fontSize: '0.625rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem' }}>
                            <span className="material-symbols-outlined" style={{ fontSize: '0.75rem', marginRight: '0.25rem', fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                            Accelerated Growth
                        </span>
                        <h2 className="text-4xl font-display font-bold" style={{ lineHeight: 1.2, letterSpacing: '-0.025em', marginBottom: '1rem' }}>
                            Luna's Academic Profile <br /><span style={{ color: 'var(--primary)', fontSize: '1.5rem' }}>Grade 3 • Advanced Path</span>
                        </h2>
                        <p style={{ color: 'var(--on-surface-variant)', fontSize: '1.125rem', maxWidth: '36rem' }}>
                            Luna is pushing consistently into Grade 4 material across Science and Math. We are maintaining a 60/40 split of interactive versus guided modules.
                        </p>
                    </div>

                    <div className="grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                         <div className="card-lowest" style={{ borderTop: '4px solid var(--primary-fixed)', backgroundImage: 'linear-gradient(to right, transparent, rgba(0,96,84,0.02))' }}>
                            <p className="text-xs font-bold text-slate-500 uppercase" style={{ marginBottom: '0.5rem' }}>Fractions & Dec.</p>
                            <span className="text-3xl font-bold" style={{ color: 'var(--on-surface)' }}>98%</span>
                         </div>
                         <div className="card-lowest" style={{ borderTop: '4px solid var(--primary-fixed)' }}>
                            <p className="text-xs font-bold text-slate-500 uppercase" style={{ marginBottom: '0.5rem' }}>Earth Sciences</p>
                            <span className="text-3xl font-bold" style={{ color: 'var(--on-surface)' }}>94%</span>
                         </div>
                    </div>
                </div>

                <div className="card-lowest">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <h4 className="font-display font-bold text-sm">Today’s Top Focus</h4>
                        <span className="material-symbols-outlined" style={{ color: 'var(--primary)' }}>science</span>
                    </div>
                    <div style={{ padding: '1rem', backgroundColor: 'var(--surface-container-low)', borderRadius: '0.5rem' }}>
                        <h5 style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '0.25rem' }}>Ecosystems Virtual Lab</h5>
                        <p style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '1rem' }}>Requires Parent Guardian • 90 mins</p>
                        <div style={{ width: '100%', height: '4px', backgroundColor: 'var(--surface-container-high)', borderRadius: '9999px' }}>
                            <div style={{ width: '10%', height: '100%', backgroundColor: 'var(--primary)', borderRadius: '9999px' }}></div>
                        </div>
                    </div>
                    <button className="btn-primary" style={{ width: '100%', marginTop: '1rem', fontSize: '0.875rem', padding: '0.75rem' }}>Start Guided Lab</button>
                </div>
            </section>
        </div>
    );
};

export default Luna;
