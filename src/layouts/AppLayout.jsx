import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import TopNav from '../components/TopNav';

const AppLayout = () => {
    return (
        <div className="app-container">
            <Sidebar />
            <div className="main-content">
                <TopNav />
                <Outlet />
            </div>

            {/* Global AI Assistant Floating Bubble */}
            <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 100, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '1rem' }}>
                <div style={{ backgroundColor: '#fff', padding: '1rem', borderRadius: '1rem 1rem 0 1rem', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', border: '1px solid #f1f5f9', maxWidth: '20rem' }}>
                    <p style={{ fontSize: '0.875rem', color: 'var(--on-surface)', lineHeight: 1.5 }}>
                        Hola, ¿cómo puedo ayudarte hoy?
                    </p>
                </div>
                <button className="btn-primary" style={{ width: '3.5rem', height: '3.5rem', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0 }}>
                    <span className="material-symbols-outlined" style={{ fontSize: '1.5rem', fontVariationSettings: "'FILL' 1" }}>smart_toy</span>
                </button>
            </div>
        </div>
    );
};

export default AppLayout;
