import { useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import './AdminLayout.css';

export default function AdminLayout() {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    const currentPath = location.pathname;

    const navItems = [
        { path: '/admin/dashboard', icon: 'dashboard', label: 'Dashboard' },
        { path: '/admin/reservations', icon: 'calendar_month', label: 'Reservations' },
        { path: '/admin', icon: 'apartment', label: 'Floor Plan' },
        { path: '/admin/maintenance', icon: 'handyman', label: 'Maintenance' },
        { path: '/admin/config', icon: 'settings_applications', label: 'Configuration', iconColor: '#d4af37' },
        { path: '/admin/marketing', icon: 'campaign', label: 'Marketing', iconColor: '#ec4899' },
        { path: '/admin/community', icon: 'group', label: 'AI Community' },
        { path: '/admin/analytics', icon: 'bar_chart', label: 'Analytics' },
    ];

    return (
        <div className="admin-layout-wrapper">
            <aside className={`admin-layout-sidebar ${isCollapsed ? 'collapsed' : ''}`}>
                <div className="sidebar-header-top">
                    <a href="/" className="header-logo" style={{ textDecoration: 'none', color: '#fff' }} onClick={(e) => { e.preventDefault(); navigate('/'); }}>
                        <div className="logo-icon">
                            <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                                <path d="M39.5563 34.1455V13.8546C39.5563 15.708 36.8773 17.3437 32.7927 18.3189C30.2914 18.916 27.263 19.2655 24 19.2655C20.737 19.2655 17.7086 18.916 15.2073 18.3189C11.1227 17.3437 8.44365 15.708 8.44365 13.8546V34.1455C8.44365 35.9988 11.1227 37.6346 15.2073 38.6098C17.7086 39.2069 20.737 39.5564 24 39.5564C27.263 39.5564 30.2914 39.2069 32.7927 38.6098C36.8773 37.6346 39.5563 35.9988 39.5563 34.1455Z" fill="currentColor"></path>
                            </svg>
                        </div>
                        {!isCollapsed && <h2 style={{ fontSize: '18px', margin: 0, fontWeight: 800, letterSpacing: '-0.5px' }}>HIDE</h2>}
                    </a>

                    {/* Toggle Button explicitly visible too */}
                    {!isCollapsed && (
                        <button className="collapse-btn" onClick={() => setIsCollapsed(true)}>
                            <span className="material-symbols-outlined">menu_open</span>
                        </button>
                    )}
                    {isCollapsed && (
                        <button className="collapse-btn" onClick={() => setIsCollapsed(false)} style={{ margin: '16px auto' }}>
                            <span className="material-symbols-outlined">menu</span>
                        </button>
                    )}
                </div>

                {!isCollapsed && (
                    <div className="sidebar-profile">
                        <div className="sidebar-avatar" style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuAlF6vBSNavK2BuoDxsME1E36L3vEVnC9GybPnluRYET9qckjNDCS6qOUjfo06HEKhBdSkUc3jbhxyU8n5KfeRSKE-IAsO9Ea2FW9EJHI9TnhSpCssdCy7qT9Li0B1z-i_h5PSQd23CUCyAyFelY5lAgWCkL4kOQTX2bOq4vV3K1FiDP0ya2RQfoZbn6RIBpK03PE-EOe0sAqEAj5L33dcslUohqc2VFRRKaXKDSWN1vGu8-Q0bMGNyM24vzFTBamT2onVUuL6HDu_Z")` }}></div>
                        <div className="sidebar-profile-info">
                            <h1>HIDE Admin</h1>
                            <p>Management Portal</p>
                        </div>
                    </div>
                )}

                {isCollapsed && (
                    <div className="sidebar-profile collapsed-profile">
                        <div className="sidebar-avatar" style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuAlF6vBSNavK2BuoDxsME1E36L3vEVnC9GybPnluRYET9qckjNDCS6qOUjfo06HEKhBdSkUc3jbhxyU8n5KfeRSKE-IAsO9Ea2FW9EJHI9TnhSpCssdCy7qT9Li0B1z-i_h5PSQd23CUCyAyFelY5lAgWCkL4kOQTX2bOq4vV3K1FiDP0ya2RQfoZbn6RIBpK03PE-EOe0sAqEAj5L33dcslUohqc2VFRRKaXKDSWN1vGu8-Q0bMGNyM24vzFTBamT2onVUuL6HDu_Z")`, width: '32px', height: '32px', margin: '0 auto' }}></div>
                    </div>
                )}

                <nav className="sidebar-nav">
                    {navItems.map(item => {
                        // Some special logic for matching paths
                        const isActive = currentPath === item.path || (item.path === '/admin' && currentPath.endsWith('/admin'));

                        return (
                            <div
                                key={item.path}
                                className={`nav-item ${isActive ? 'active' : ''}`}
                                onClick={() => navigate(item.path)}
                                title={isCollapsed ? item.label : undefined}
                            >
                                <span className="material-symbols-outlined" style={{ color: item.iconColor }}>{item.icon}</span>
                                {!isCollapsed && <span>{item.label}</span>}
                            </div>
                        )
                    })}
                </nav>

                <div className="sidebar-footer">
                    <div className="nav-item">
                        <span className="material-symbols-outlined">settings</span>
                        {!isCollapsed && <span>Settings</span>}
                    </div>
                    <div className="nav-item nav-item-danger" onClick={() => navigate('/')}>
                        <span className="material-symbols-outlined">logout</span>
                        {!isCollapsed && <span>Logout</span>}
                    </div>
                </div>
            </aside>
            <main className="admin-layout-content">
                <Outlet />
            </main>
        </div>
    );
}
