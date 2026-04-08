import React from 'react';

const Reports = () => {
    return (
        <div className="container" style={{ padding: '2rem' }}>
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem' }}>
                <section>
                    <h1 className="font-display font-bold text-4xl" style={{ marginBottom: '0.5rem', letterSpacing: '-0.025em' }}>Academic Reports</h1>
                    <p style={{ color: 'var(--on-surface-variant)', maxWidth: '42rem' }}>
                        View comprehensive year-end transcripts, multi-child overviews, and detailed subject analysis.
                    </p>
                </section>
                <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span className="material-symbols-outlined">school</span>
                    Generate Transcripts
                </button>
            </div>

            <div className="grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
                {/* Sofia */}
                <div className="card-lowest">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                        <div style={{ width: '3rem', height: '3rem', backgroundColor: 'var(--primary-fixed)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <span className="material-symbols-outlined" style={{ color: 'var(--primary)' }}>face_3</span>
                        </div>
                        <div>
                            <h3 className="font-display font-bold text-lg">Sofia</h3>
                            <p style={{ fontSize: '0.75rem', color: '#64748b' }}>Grade 6 • General Ed</p>
                        </div>
                    </div>
                    <div style={{ height: '2px', backgroundColor: 'var(--surface-container-low)', marginBottom: '1rem' }}></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.875rem' }}>
                        <span style={{ color: '#64748b' }}>GPA Estimate</span>
                        <span style={{ fontWeight: 700 }}>3.8</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                        <span style={{ color: '#64748b' }}>Assessments Passed</span>
                        <span style={{ fontWeight: 700 }}>42/45</span>
                    </div>
                    <button style={{ width: '100%', padding: '0.75rem', marginTop: '1.5rem', backgroundColor: 'var(--surface-container-low)', borderRadius: '0.5rem', fontSize: '0.875rem', fontWeight: 600, color: 'var(--primary)' }}>
                        Detailed View
                    </button>
                </div>

                {/* Marco */}
                <div className="card-lowest" style={{ border: '1px solid rgba(245, 158, 11, 0.3)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyBetween: 'space-between', gap: '1rem', marginBottom: '1.5rem' }}>
                        <div style={{ width: '3rem', height: '3rem', backgroundColor: 'var(--amber-100)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <span className="material-symbols-outlined" style={{ color: 'var(--amber-600)' }}>face</span>
                        </div>
                        <div style={{ flex: 1 }}>
                            <h3 className="font-display font-bold text-lg">Marco</h3>
                            <p style={{ fontSize: '0.75rem', color: '#64748b' }}>Grade 8 • Active Math Gap</p>
                        </div>
                        <span className="material-symbols-outlined" style={{ color: 'var(--amber-500)', fontSize: '1.25rem' }}>warning</span>
                    </div>
                    <div style={{ height: '2px', backgroundColor: 'var(--surface-container-low)', marginBottom: '1rem' }}></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.875rem' }}>
                        <span style={{ color: '#64748b' }}>GPA Estimate</span>
                        <span style={{ fontWeight: 700 }}>3.2</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                        <span style={{ color: '#64748b' }}>Assessments Passed</span>
                        <span style={{ fontWeight: 700 }}>38/45</span>
                    </div>
                    <button style={{ width: '100%', padding: '0.75rem', marginTop: '1.5rem', backgroundColor: 'var(--surface-container-low)', borderRadius: '0.5rem', fontSize: '0.875rem', fontWeight: 600, color: 'var(--primary)' }}>
                        Detailed View
                    </button>
                </div>

                {/* Luna */}
                <div className="card-lowest">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                        <div style={{ width: '3rem', height: '3rem', backgroundColor: 'var(--primary-fixed)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <span className="material-symbols-outlined" style={{ color: 'var(--primary)' }}>face_2</span>
                        </div>
                        <div>
                            <h3 className="font-display font-bold text-lg">Luna</h3>
                            <p style={{ fontSize: '0.75rem', color: '#64748b' }}>Grade 3 • General Ed</p>
                        </div>
                    </div>
                    <div style={{ height: '2px', backgroundColor: 'var(--surface-container-low)', marginBottom: '1rem' }}></div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.875rem' }}>
                        <span style={{ color: '#64748b' }}>GPA Estimate</span>
                        <span style={{ fontWeight: 700 }}>3.9</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                        <span style={{ color: '#64748b' }}>Assessments Passed</span>
                        <span style={{ fontWeight: 700 }}>24/25</span>
                    </div>
                    <button style={{ width: '100%', padding: '0.75rem', marginTop: '1.5rem', backgroundColor: 'var(--surface-container-low)', borderRadius: '0.5rem', fontSize: '0.875rem', fontWeight: 600, color: 'var(--primary)' }}>
                        Detailed View
                    </button>
                </div>
            </div>

            <div className="card-lowest" style={{ padding: '2rem' }}>
                <h3 className="font-display font-bold text-xl" style={{ marginBottom: '1rem' }}>Historical Document Archive</h3>
                <p style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '1.5rem' }}>Securely download prior year academic transcripts and portfolios. Maintained for 7 years minimum via FR-CR-07.</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {[
                        { year: '2024-2025 Academic Year', type: 'Full Portfolio ZIP', date: 'June 10, 2025' },
                        { year: '2023-2024 Academic Year', type: 'Full Portfolio ZIP', date: 'June 12, 2024' },
                    ].map((doc, idx) => (
                        <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 1.5rem', backgroundColor: 'var(--surface-container-low)', borderRadius: '0.5rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <span className="material-symbols-outlined" style={{ color: 'var(--on-surface-variant)' }}>folder_zip</span>
                                <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>{doc.year}</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                                <span style={{ fontSize: '0.75rem', color: '#64748b' }}>{doc.date}</span>
                                <button style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '0.875rem' }}>Download</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Reports;
