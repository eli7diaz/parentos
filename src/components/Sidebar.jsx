import React from 'react';
import { NavLink } from 'react-router-dom';
import Logo from './Logo';
import { useLanguage } from '../contexts/LanguageContext';
import '../index.css';

const Sidebar = () => {
    const { t } = useLanguage();
    return (
        <aside className="sidebar">
            <div>
                <div className="sidebar-header">
                    <Logo />
                    <p className="tagline">{t('sidebar.tagline')}</p>
                </div>
                <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    <NavLink to="/dashboard" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`} end>
                        <span className="material-symbols-outlined">dashboard</span>
                        <span>{t('sidebar.overview')}</span>
                    </NavLink>
                    <NavLink to="/sofia" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <div className="nav-item-icon-container">
                            <span className="material-symbols-outlined">face_3</span>
                            <div className="status-dot good"></div>
                        </div>
                        <span>Sofia</span>
                    </NavLink>
                    <NavLink to="/marco-gap" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <div className="nav-item-icon-container">
                            <span className="material-symbols-outlined">face</span>
                            <div className="status-dot attention"></div>
                        </div>
                        <span>Marco</span>
                    </NavLink>
                    <NavLink to="/luna" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <div className="nav-item-icon-container">
                            <span className="material-symbols-outlined">face_2</span>
                            <div className="status-dot good"></div>
                        </div>
                        <span>Luna</span>
                    </NavLink>
                    <NavLink to="/planner" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <span className="material-symbols-outlined">event_note</span>
                        <span>{t('sidebar.planner')}</span>
                    </NavLink>
                </nav>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <a href="https://parentos-phi.vercel.app/register" className="nav-item" target="_blank" rel="noopener noreferrer">
                    <span className="material-symbols-outlined" style={{ color: 'var(--primary)' }}>app_registration</span>
                    <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{t('sidebar.demo')}</span>
                </a>
                <NavLink to="/settings" className="nav-item">
                    <span className="material-symbols-outlined">settings</span>
                    <span>{t('sidebar.settings')}</span>
                </NavLink>
                <div style={{ padding: '0 1.5rem', marginTop: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.5rem 0' }}>
                        <div style={{ width: '32px', height: '32px', backgroundColor: '#e2e8f0', borderRadius: '50%' }}></div>
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <p style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--on-surface)' }}>Alex Guardian</p>
                            <p style={{ fontSize: '0.625rem', color: '#64748b' }}>{t('sidebar.premium')}</p>
                        </div>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
