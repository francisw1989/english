import React, { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth';

const LINKS = [
  { to: '/', end: true, label: '今日' },
  { to: '/plan', label: '计划' },
  { to: '/learn', label: '学新词' },
  { to: '/review', label: '复习' },
  { to: '/packs', label: '词包' },
];

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  function handleLogout() {
    setMenuOpen(false);
    logout();
    navigate('/login');
  }

  return (
    <div className="app-shell">
      <header className={`topbar ${menuOpen ? 'menu-open' : ''}`}>
        <div className="brand">
          <span className="brand-mark">VoltVocab</span>
          <span className="brand-sub">海外电力销售词库</span>
        </div>

        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? '关闭菜单' : '打开菜单'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span className={`menu-toggle-bars ${menuOpen ? 'open' : ''}`} />
        </button>

        <nav className={`nav ${menuOpen ? 'open' : ''}`}>
          {LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end}>
              {link.label}
            </NavLink>
          ))}
          <div className="user-chip nav-user mobile-only">
            <span className="username" title={user?.username}>
              {user?.username}
            </span>
            <button type="button" className="linkish" onClick={handleLogout}>
              退出
            </button>
          </div>
        </nav>

        <div className="user-chip desktop-only">
          <span className="username" title={user?.username}>
            {user?.username}
          </span>
          <button type="button" className="linkish" onClick={handleLogout}>
            退出
          </button>
        </div>
      </header>
      <main className="main">
        <Outlet />
      </main>
    </div>
  );
}
