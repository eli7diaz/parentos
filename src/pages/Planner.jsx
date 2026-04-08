import React, { useState } from 'react';

const Planner = () => {
    const [siblingSync, setSiblingSync] = useState(true);

    return (
        <div className="container" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem' }}>
                <section>
                    <h1 className="font-display font-bold text-4xl" style={{ marginBottom: '0.5rem', letterSpacing: '-0.025em' }}>AI Schedule Planner</h1>
                    <p style={{ color: 'var(--on-surface-variant)', maxWidth: '42rem' }}>
                        Define your available parent hours and let the AI Engine balance your children's weekly workload automatically.
                    </p>
                </section>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: siblingSync ? 'var(--primary-fixed)' : 'var(--surface-container-low)', padding: '0.5rem 1rem', borderRadius: '9999px', transition: 'background-color 0.2s' }}>
                        <span className="material-symbols-outlined" style={{ color: siblingSync ? 'var(--primary)' : '#64748b' }}>sync</span>
                        <span style={{ fontSize: '0.875rem', fontWeight: 600, color: siblingSync ? 'var(--on-primary-container)' : '#64748b' }}>Sibling Sync: {siblingSync ? 'ON' : 'OFF'}</span>
                        <button 
                            onClick={() => setSiblingSync(!siblingSync)}
                            style={{ 
                                width: '2rem', height: '1rem', 
                                backgroundColor: siblingSync ? 'var(--primary)' : '#94a3b8', 
                                borderRadius: '9999px', position: 'relative', marginLeft: '0.5rem',
                                transition: 'all 0.2s',
                                cursor: 'pointer',
                                border: 'none'
                            }}
                        >
                            <div style={{ 
                                position: 'absolute', top: '2px', 
                                left: siblingSync ? 'calc(100% - 14px)' : '2px', 
                                width: '12px', height: '12px', 
                                backgroundColor: '#fff', borderRadius: '50%',
                                transition: 'all 0.2s'
                            }}></div>
                        </button>
                    </div>
                </div>
            </div>

            <div className="card-lowest" style={{ marginBottom: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--surface-container-high)' }}>
                    <div>
                        <h3 className="font-display font-bold text-xl">Parent Availability Block</h3>
                        <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Set the hours you are available for direct 1-on-1 supervision.</p>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <select defaultValue="8:00 AM" style={{ padding: '0.5rem', borderRadius: '0.5rem', border: '1px solid var(--outline-variant)', backgroundColor: '#fff', outline: 'none' }}>
                            <option value="8:00 AM">8:00 AM</option>
                            <option value="9:00 AM">9:00 AM</option>
                        </select>
                        <span style={{ alignSelf: 'center', color: '#64748b' }}>to</span>
                        <select defaultValue="2:00 PM" style={{ padding: '0.5rem', borderRadius: '0.5rem', border: '1px solid var(--outline-variant)', backgroundColor: '#fff', outline: 'none' }}>
                            <option value="12:00 PM">12:00 PM</option>
                            <option value="2:00 PM">2:00 PM</option>
                        </select>
                    </div>
                </div>

                <div style={{ width: '100%', overflowX: 'auto' }}>
                    <div style={{ minWidth: '48rem' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(80px, 1fr) repeat(5, minmax(0, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
                            <div></div>
                            {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map(day => (
                                <div key={day} style={{ textAlign: 'center', fontWeight: 700, fontSize: '0.875rem', color: '#64748b' }}>{day}</div>
                            ))}
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(80px, 1fr) repeat(5, minmax(0, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
                            <div style={{ textAlign: 'right', fontSize: '0.75rem', fontWeight: 600, color: '#94a3b8', paddingTop: '0.5rem', paddingRight: '1rem' }}>9:00 AM</div>
                            <div style={{ backgroundColor: 'var(--amber-50)', border: '1px solid var(--amber-200)', padding: '0.75rem', borderRadius: '0.5rem' }}>
                                <p style={{ fontSize: '0.625rem', fontWeight: 700, color: 'var(--amber-700)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Marco • Math</p>
                                <p style={{ fontSize: '0.875rem', fontWeight: 600 }}>Guided Practice</p>
                                <span style={{ fontSize: '0.625rem', color: '#64748b' }}>Requires Parent</span>
                            </div>
                            <div style={{ backgroundColor: '#f1f5f9', padding: '0.75rem', borderRadius: '0.5rem' }}>
                                <p style={{ fontSize: '0.625rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Sofia • Reading</p>
                                <p style={{ fontSize: '0.875rem', fontWeight: 600 }}>Independent</p>
                            </div>
                            <div style={{ backgroundColor: '#f1f5f9', padding: '0.75rem', borderRadius: '0.5rem' }}>
                                <p style={{ fontSize: '0.625rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Sofia • Reading</p>
                                <p style={{ fontSize: '0.875rem', fontWeight: 600 }}>Independent</p>
                            </div>
                            <div style={{ backgroundColor: '#f1f5f9', padding: '0.75rem', borderRadius: '0.5rem' }}>
                                <p style={{ fontSize: '0.625rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Marco • Math</p>
                                <p style={{ fontSize: '0.875rem', fontWeight: 600 }}>Independent</p>
                            </div>
                            <div style={{ backgroundColor: '#f1f5f9', padding: '0.75rem', borderRadius: '0.5rem' }}>
                                <p style={{ fontSize: '0.625rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Luna • Science</p>
                                <p style={{ fontSize: '0.875rem', fontWeight: 600 }}>Virtual Lab</p>
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(80px, 1fr) repeat(5, minmax(0, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
                            <div style={{ textAlign: 'right', fontSize: '0.75rem', fontWeight: 600, color: '#94a3b8', paddingTop: '0.5rem', paddingRight: '1rem' }}>10:30 AM</div>
                            <div style={{ backgroundColor: '#f1f5f9', padding: '0.75rem', borderRadius: '0.5rem' }}>
                                <p style={{ fontSize: '0.625rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Sofia • Reading</p>
                                <p style={{ fontSize: '0.875rem', fontWeight: 600 }}>Independent</p>
                            </div>
                            <div style={{ backgroundColor: 'var(--amber-50)', border: '1px solid var(--amber-200)', padding: '0.75rem', borderRadius: '0.5rem' }}>
                                <p style={{ fontSize: '0.625rem', fontWeight: 700, color: 'var(--amber-700)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Luna • Reading</p>
                                <p style={{ fontSize: '0.875rem', fontWeight: 600 }}>Guided Phonics</p>
                                <span style={{ fontSize: '0.625rem', color: '#64748b' }}>Requires Parent</span>
                            </div>
                            <div style={{ backgroundColor: 'var(--amber-50)', border: '1px solid var(--amber-200)', padding: '0.75rem', borderRadius: '0.5rem' }}>
                                <p style={{ fontSize: '0.625rem', fontWeight: 700, color: 'var(--amber-700)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Marco • Science</p>
                                <p style={{ fontSize: '0.875rem', fontWeight: 600 }}>Biology Lab</p>
                                <span style={{ fontSize: '0.625rem', color: '#64748b' }}>Requires Parent</span>
                            </div>
                            <div style={{ backgroundColor: '#f1f5f9', padding: '0.75rem', borderRadius: '0.5rem' }}>
                                <p style={{ fontSize: '0.625rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Luna • Science</p>
                                <p style={{ fontSize: '0.875rem', fontWeight: 600 }}>Independent</p>
                            </div>
                            <div style={{ backgroundColor: 'var(--amber-50)', border: '1px solid var(--amber-200)', padding: '0.75rem', borderRadius: '0.5rem' }}>
                                <p style={{ fontSize: '0.625rem', fontWeight: 700, color: 'var(--amber-700)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Sofia • Science</p>
                                <p style={{ fontSize: '0.875rem', fontWeight: 600 }}>Dissection</p>
                                <span style={{ fontSize: '0.625rem', color: '#64748b' }}>Requires Parent</span>
                            </div>
                        </div>

                        {siblingSync ? (
                            <div style={{ gridColumn: '1 / -1', marginTop: '1rem', backgroundColor: 'var(--primary-container)', color: 'var(--on-primary-container)', padding: '1rem 1.5rem', borderRadius: '0.75rem', display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                                <span className="material-symbols-outlined" style={{ color: 'var(--primary)' }}>auto_awesome</span>
                                <div>
                                    <h4 style={{ fontWeight: 700, fontSize: '0.875rem', marginBottom: '0.25rem' }}>Collision Avoided</h4>
                                    <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>Sibling Sync resolved a 10:30 AM conflict on Wednesday by shifting Sofia's independent reading up by 45 minutes, allowing you to focus completely on Marco's Lab.</p>
                                </div>
                            </div>
                        ) : null}
                    </div>
                </div>
            </div>
            <button className="btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1rem' }}>Approve & Publish Week Plan</button>
        </div>
    );
};

export default Planner;
