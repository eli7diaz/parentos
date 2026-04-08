import React, { useState } from 'react';

const Compliance = () => {
    const [selectedState, setSelectedState] = useState('Texas');

    const states = ['Texas', 'California', 'Florida', 'New York', 'Illinois'];

    return (
        <div className="container" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem' }}>
                <section>
                    <h1 className="font-display font-bold text-4xl" style={{ marginBottom: '0.5rem', letterSpacing: '-0.025em' }}>State Compliance Hub</h1>
                    <p style={{ color: 'var(--on-surface-variant)', maxWidth: '42rem' }}>
                        Automatically track hours and map lesson completions to your state's specific reporting requirements.
                    </p>
                </section>
                <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span className="material-symbols-outlined">download</span>
                    Export Full Portfolio PDF
                </button>
            </div>

            <div className="grid" style={{ gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 2fr)', gap: '2rem', alignItems: 'flex-start' }}>
                {/* State Configuration Sidebar */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div className="card-lowest">
                        <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Selected State</label>
                        <select 
                            value={selectedState} 
                            onChange={(e) => setSelectedState(e.target.value)}
                            style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--outline-variant)', backgroundColor: 'var(--surface-container-low)', outline: 'none', fontWeight: 600, color: 'var(--on-surface)' }}
                        >
                            {states.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                    </div>

                    <div style={{ backgroundColor: 'var(--surface-container-low)', padding: '1.5rem', borderRadius: '1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                            <span className="material-symbols-outlined" style={{ color: 'var(--primary)' }}>gavel</span>
                            <h3 className="font-display font-bold text-lg">{selectedState} Law Summary</h3>
                        </div>
                        <p style={{ fontSize: '0.875rem', color: 'var(--on-surface-variant)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                            {selectedState === 'Texas' ? "Texas requires a unified curriculum consisting of reading, spelling, grammar, mathematics, and a study of good citizenship." : `${selectedState} requirements are loaded from HSLDA database.`}
                        </p>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem', color: '#64748b', fontWeight: 700 }}>
                            <span className="material-symbols-outlined" style={{ fontSize: '1rem', color: 'var(--emerald-500)' }}>check_circle</span>
                            YOUR PORTFOLIO IS AUDIT-READY
                        </div>
                    </div>
                </div>

                {/* Reporting Data View */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div className="card-lowest">
                        <h3 className="font-display font-bold text-xl" style={{ marginBottom: '1.5rem' }}>Instructional Hours Logged</h3>
                        
                        {/* Table Mockup */}
                        <div style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <div style={{ display: 'flex', borderBottom: '1px solid var(--surface-container-high)', paddingBottom: '0.75rem', marginBottom: '0.5rem', fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>
                                <div style={{ flex: 2 }}>Subject</div>
                                <div style={{ flex: 1 }}>Required Hours</div>
                                <div style={{ flex: 1 }}>Logged Hours</div>
                                <div style={{ flex: 1 }}>Status</div>
                            </div>
                            
                            {[
                                { sub: 'Reading & Lit', req: 180, log: 145, status: 'On Track' },
                                { sub: 'Mathematics', req: 180, log: 150, status: 'On Track' },
                                { sub: 'Good Citizenship / SS', req: 90, log: 92, status: 'Completed' },
                            ].map((row, idx) => (
                                <div key={idx} style={{ display: 'flex', padding: '1rem 0', borderBottom: '1px solid var(--surface-container-low)', alignItems: 'center' }}>
                                    <div style={{ flex: 2, fontWeight: 600 }}>{row.sub}</div>
                                    <div style={{ flex: 1, color: '#64748b' }}>{row.req}h</div>
                                    <div style={{ flex: 1, fontWeight: 700, color: 'var(--on-surface)' }}>{row.log}h</div>
                                    <div style={{ flex: 1 }}>
                                        <span style={{ fontSize: '0.625rem', fontWeight: 700, padding: '0.25rem 0.5rem', borderRadius: '0.25rem', backgroundColor: row.status === 'Completed' ? 'var(--emerald-500)' : 'var(--primary-fixed)', color: row.status === 'Completed' ? '#fff' : 'var(--primary)' }}>
                                            {row.status}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="card-lowest">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h3 className="font-display font-bold text-xl">Recent Lesson Receipts</h3>
                            <button style={{ fontSize: '0.875rem', color: 'var(--primary)', fontWeight: 600 }}>View All</button>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            {['Ecosystems Virtual Lab (90m)', 'Algebraic Slopes (45m)', 'Civil War Primary Primary Sources (60m)'].map((l, i) => (
                                <div key={i} style={{ padding: '1rem', backgroundColor: 'var(--surface-container-low)', borderRadius: '0.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <p style={{ fontWeight: 600, fontSize: '0.875rem' }}>{l}</p>
                                        <p style={{ fontSize: '0.75rem', color: '#64748b' }}>Completed by Marco on March {18 - i}, 2026</p>
                                    </div>
                                    <span className="material-symbols-outlined" style={{ color: 'var(--primary)' }}>check</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Compliance;
