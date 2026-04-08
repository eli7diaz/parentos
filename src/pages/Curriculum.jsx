import React, { useState } from 'react';

const Curriculum = () => {
    const [isDragging, setIsDragging] = useState(false);
    const [uploadedFiles, setUploadedFiles] = useState([
        { name: 'Saxon_Math_Grade_4.pdf', status: 'Ingested', date: 'March 18, 2026', size: '4.2 MB' },
        { name: 'US_History_Module_A.csv', status: 'Syncing', date: 'March 20, 2026', size: '1.1 MB' }
    ]);

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        const files = Array.from(e.dataTransfer.files);
        if (files.length > 0) {
            setUploadedFiles(prev => [
                { name: files[0].name, status: 'Processing AI', date: 'Just now', size: (files[0].size / 1024 / 1024).toFixed(1) + ' MB' },
                ...prev
            ]);
        }
    };

    return (
        <div className="container" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem' }}>
                <section>
                    <h1 className="font-display font-bold text-4xl" style={{ marginBottom: '0.5rem', letterSpacing: '-0.025em' }}>Offline Curriculum Hub</h1>
                    <p style={{ color: 'var(--on-surface-variant)', maxWidth: '42rem' }}>
                        Upload third-party workbooks, lesson plans, or PDFs. ParentOS's AI Engine will parse them into daily interactive schedules synced with your state compliance parameters.
                    </p>
                </section>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button className="btn-primary" style={{ backgroundColor: 'var(--surface-container-low)', color: 'var(--primary)', boxShadow: 'none' }}>Download Template</button>
                    <button className="btn-primary">Browse Files</button>
                </div>
            </div>

            <div className="grid" style={{ gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '2rem' }}>
                {/* Drag and Drop Zone */}
                <div 
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    style={{ 
                        border: isDragging ? '2px dashed var(--primary)' : '2px dashed var(--outline-variant)', 
                        backgroundColor: isDragging ? 'rgba(0, 96, 84, 0.05)' : 'var(--surface-container-lowest)',
                        borderRadius: '1.5rem',
                        padding: '4rem 2rem',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        textAlign: 'center',
                        transition: 'all 0.3s ease',
                        minHeight: '24rem'
                    }}
                >
                    <div style={{ width: '5rem', height: '5rem', backgroundColor: 'var(--surface-container-low)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', color: isDragging ? 'var(--primary)' : '#64748b', transition: 'color 0.3s ease' }}>
                        <span className="material-symbols-outlined" style={{ fontSize: '2.5rem' }}>upload_file</span>
                    </div>
                    <h3 className="font-display font-bold text-2xl" style={{ marginBottom: '0.5rem' }}>Drag & Drop your curriculum files here</h3>
                    <p style={{ color: '#64748b', fontSize: '0.875rem', marginBottom: '1.5rem', maxWidth: '18rem' }}>Supports .pdf, .csv, and .docx formats up to 50MB per file.</p>
                    <p style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '0.875rem', cursor: 'pointer' }}>Or click to browse from your device</p>
                </div>

                {/* Processing and Active Queue */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <h3 className="font-display font-bold text-xl">Ingestion Queue</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {uploadedFiles.map((file, idx) => (
                            <div key={idx} className="card-lowest" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <span className="material-symbols-outlined" style={{ color: 'var(--on-surface-variant)', fontSize: '2rem', opacity: 0.8 }}>
                                        {file.name.endsWith('.pdf') ? 'picture_as_pdf' : 'quick_reference_all'}
                                    </span>
                                    <div>
                                        <p className="font-bold" style={{ fontSize: '1rem' }}>{file.name}</p>
                                        <p style={{ fontSize: '0.75rem', color: '#64748b' }}>{file.size} • {file.date}</p>
                                    </div>
                                </div>
                                
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    {file.status === 'Ingested' ? (
                                        <span style={{ fontSize: '0.625rem', fontWeight: 700, padding: '0.25rem 0.5rem', borderRadius: '0.25rem', backgroundColor: 'var(--emerald-500)', color: '#fff', textTransform: 'uppercase' }}>
                                            Active
                                        </span>
                                    ) : file.status === 'Syncing' ? (
                                        <span style={{ fontSize: '0.625rem', fontWeight: 700, padding: '0.25rem 0.5rem', borderRadius: '0.25rem', backgroundColor: 'var(--amber-100)', color: 'var(--amber-700)', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                            <span className="material-symbols-outlined" style={{ fontSize: '0.75rem' }}>sync type</span>
                                            Syncing
                                        </span>
                                    ) : (
                                        <span style={{ fontSize: '0.625rem', fontWeight: 700, padding: '0.25rem 0.5rem', borderRadius: '0.25rem', backgroundColor: 'var(--primary-fixed)', color: 'var(--primary)', textTransform: 'uppercase' }}>
                                            AI Processing
                                        </span>
                                    )}
                                    <span className="material-symbols-outlined" style={{ color: 'var(--on-surface-variant)', cursor: 'pointer', fontSize: '1.25rem' }}>more_vert</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div style={{ backgroundColor: 'var(--primary-container)', color: 'var(--on-primary)', padding: '1.5rem', borderRadius: '1.5rem', marginTop: '1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                            <span className="material-symbols-outlined" style={{ marginTop: '0.25rem' }}>auto_awesome</span>
                            <div>
                                <p style={{ fontWeight: 700, marginBottom: '0.5rem' }}>AI Alignment</p>
                                <p style={{ fontSize: '0.875rem', opacity: 0.9, lineHeight: 1.5 }}>When you upload a 3rd party PDF module, the AI Planning Engine will automatically slice the document into standard 45-minute lesson blocks mapped to your learner's schedule.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Curriculum;
