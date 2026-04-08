import React from 'react';
import { Link } from 'react-router-dom';

const MathGapProfile = () => {
    return (
        <div className="container" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                <Link to="/" style={{ color: 'var(--on-surface-variant)', display: 'flex', alignItems: 'center' }}>
                    <span className="material-symbols-outlined">arrow_back</span>
                </Link>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
                    <span style={{ color: '#64748b' }}>Reports</span>
                    <span className="material-symbols-outlined" style={{ fontSize: '1rem', color: '#cbd5e1' }}>chevron_right</span>
                    <span style={{ color: '#64748b' }}>Marco</span>
                    <span className="material-symbols-outlined" style={{ fontSize: '1rem', color: '#cbd5e1' }}>chevron_right</span>
                    <span style={{ color: 'var(--primary)', fontWeight: 700, borderBottom: '2px solid var(--primary)', paddingBottom: '0.125rem' }}>Math Intervention</span>
                </div>
            </div>

            <section className="grid" style={{ gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)', gap: '2rem', alignItems: 'flex-start', marginBottom: '3rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div>
                        <span style={{ display: 'inline-flex', alignItems: 'center', padding: '0.25rem 0.75rem', borderRadius: '9999px', backgroundColor: '#ffddb8', color: '#2a1700', fontSize: '0.625rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem' }}>
                            <span className="material-symbols-outlined" style={{ fontSize: '0.75rem', marginRight: '0.25rem', fontVariationSettings: "'FILL' 1" }}>warning</span>
                            Urgent Gap Detected
                        </span>
                        <h2 className="text-4xl font-display font-bold" style={{ lineHeight: 1.2, letterSpacing: '-0.025em', marginBottom: '1rem' }}>
                            Math Gap Analysis: <br /><span style={{ color: 'var(--primary)' }}>Algebraic Proficiency</span>
                        </h2>
                        <p style={{ color: 'var(--on-surface-variant)', fontSize: '1.125rem', maxWidth: '36rem' }}>
                            Marco has encountered a specific "4-day Math gap" in Algebra (TEKS 111.39) following the recent module on graphing.
                        </p>
                    </div>

                    <div style={{ backgroundColor: 'rgba(154, 97, 0, 0.1)', borderLeft: '4px solid var(--tertiary)', padding: '1.25rem', borderRadius: '0 0.75rem 0.75rem 0', display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                        <span className="material-symbols-outlined" style={{ color: 'var(--tertiary)', marginTop: '0.25rem' }}>priority_high</span>
                        <div>
                            <p className="font-display font-bold" style={{ color: '#653e00' }}>Intervention Recommended</p>
                            <p style={{ fontSize: '0.875rem', color: 'rgba(101, 62, 0, 0.8)' }}>Linear Equation mastery has dropped below the 70% threshold. Restoration path is ready for activation.</p>
                        </div>
                    </div>
                </div>

                <div className="card-lowest">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <h4 className="font-display font-bold text-sm">TEKS Compliance</h4>
                        <span style={{ fontSize: '0.625rem', fontWeight: 700, color: '#94a3b8' }}>STATE REQ.</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                            <p style={{ fontSize: '0.75rem', fontWeight: 600, color: '#64748b' }}>Algebra I (111.39)</p>
                            <p className="font-display font-bold text-xl" style={{ color: 'var(--primary)' }}>2.5<span style={{ fontSize: '0.75rem', fontWeight: 400, color: '#94a3b8', marginLeft: '0.25rem' }}>/ 10 hrs</span></p>
                        </div>
                        <div style={{ width: '100%', height: '0.5rem', backgroundColor: 'var(--surface-container-low)', borderRadius: '9999px', overflow: 'hidden' }}>
                            <div style={{ width: '25%', height: '100%', backgroundColor: 'var(--primary)', borderRadius: '9999px' }}></div>
                        </div>
                        <p style={{ fontSize: '0.625rem', color: '#94a3b8', fontStyle: 'italic', lineHeight: 1.5 }}>
                            Completion of this 3-day path adds 4.5 credits towards annual TEKS supplemental requirements.
                        </p>
                    </div>
                </div>
            </section>

            <section style={{ backgroundColor: 'var(--surface-container-low)', padding: '0.25rem', borderRadius: '1.5rem', marginBottom: '3rem' }}>
                <div className="card-lowest" style={{ padding: '2rem 3rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                <h3 className="text-3xl font-display font-bold" style={{ color: 'var(--on-surface)' }}>AI-Generated Restoration Path</h3>
                                <p style={{ color: '#64748b', fontWeight: 500, maxWidth: '42rem' }}>A personalized 3-day focused curriculum designed to close the Algebra gap and return Marco to classroom proficiency levels.</p>
                            </div>
                            <button className="btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.125rem', display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'default', opacity: 0.9 }}>
                                <span className="material-symbols-outlined">play_circle</span>
                                Intervention Active
                            </button>
                        </div>

                        <div className="grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', position: 'relative' }}>
                            <Link to="/refresher" style={{ textDecoration: 'none', color: 'inherit' }}>
                                <div style={{ position: 'relative', zIndex: 10, padding: '1.5rem', borderRadius: '0.75rem', backgroundColor: 'var(--surface-container-lowest)', border: '1px solid rgba(189, 201, 197, 0.5)', boxShadow: '0 1px 2px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', gap: '1rem', transition: 'border-color 0.2s' }}>
                                    <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%', backgroundColor: 'var(--primary-fixed)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>1</div>
                                    <h4 className="font-display font-bold text-lg">Day 1: Visual Refresher on Slopes</h4>
                                    <p style={{ fontSize: '0.875rem', color: '#64748b', lineHeight: 1.5 }}>Focuses on identifying slope types through interactive graphing games and real-world topography analogies.</p>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', paddingTop: '0.5rem' }}>
                                        <span style={{ fontSize: '0.625rem', fontWeight: 700, color: 'var(--primary)', backgroundColor: 'rgba(0,96,84,0.05)', padding: '0.25rem 0.5rem', borderRadius: '0.25rem' }}>35 MINS</span>
                                        <span style={{ fontSize: '0.625rem', fontWeight: 700, color: '#94a3b8' }}>VIDEO + INTERACTIVE</span>
                                    </div>
                                </div>
                            </Link>

                            <Link to="/practice" style={{ textDecoration: 'none', color: 'inherit' }}>
                                <div style={{ position: 'relative', zIndex: 10, padding: '1.5rem', borderRadius: '0.75rem', backgroundColor: 'var(--surface-container-lowest)', border: '1px solid rgba(189, 201, 197, 0.5)', boxShadow: '0 1px 2px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', gap: '1rem', transition: 'border-color 0.2s' }}>
                                    <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%', backgroundColor: 'var(--primary-fixed)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>2</div>
                                    <h4 className="font-display font-bold text-lg">Day 2: Guided Practice: Single Variable</h4>
                                    <p style={{ fontSize: '0.875rem', color: '#64748b', lineHeight: 1.5 }}>Step-by-step problem solving with real-time AI feedback to correct common algebraic mistakes.</p>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', paddingTop: '0.5rem' }}>
                                        <span style={{ fontSize: '0.625rem', fontWeight: 700, color: 'var(--primary)', backgroundColor: 'rgba(0,96,84,0.05)', padding: '0.25rem 0.5rem', borderRadius: '0.25rem' }}>45 MINS</span>
                                        <span style={{ fontSize: '0.625rem', fontWeight: 700, color: '#94a3b8' }}>PRACTICE SETS</span>
                                    </div>
                                </div>
                            </Link>

                            <div style={{ position: 'relative', zIndex: 10, padding: '1.5rem', borderRadius: '0.75rem', backgroundColor: 'var(--surface-container-lowest)', border: '1px solid rgba(189, 201, 197, 0.5)', boxShadow: '0 1px 2px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', gap: '1rem', opacity: 0.6 }}>
                                <div style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%', backgroundColor: '#e2e8f0', color: '#64748b', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>3</div>
                                <h4 className="font-display font-bold text-lg">Day 3: Mastery Assessment</h4>
                                <p style={{ fontSize: '0.875rem', color: '#64748b', lineHeight: 1.5 }}>Final validation quiz. Success will automatically update Marco's proficiency level to "On Track".</p>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', paddingTop: '0.5rem' }}>
                                    <span style={{ fontSize: '0.625rem', fontWeight: 700, color: '#64748b', backgroundColor: '#f1f5f9', padding: '0.25rem 0.5rem', borderRadius: '0.25rem' }}>20 MINS</span>
                                    <span style={{ fontSize: '0.625rem', fontWeight: 700, color: '#94a3b8' }}>QUIZ</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default MathGapProfile;
