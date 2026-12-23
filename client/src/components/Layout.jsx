import React, { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth';
import { useTheme } from '../theme';
import AgentWidget from './AgentWidget';

const LINKS = [
  { to: '/', end: true, label: '阶段' },
  { to: '/plan', label: '计划' },
  { to: '/learn', label: '学新词' },
  { to: '/review', label: '复习' },
  { to: '/exam', label: '考试' },
  { to: '/packs', label: '词包' },
  { to: '/words', label: '词库' },
  { to: '/notebook', label: '生词本' },
];

export default function Layout() {
  const { user, logout } = useAuth();
  const { themes, activeTheme, switchTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [switching, setSwitching] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  function handleLogout() {
    setMenuOpen(false);
    logout();
    navigate('/login');
  }

  async function onThemeChange(e) {
    const code = e.target.value;
    if (!code || code === activeTheme?.code) return;
    setSwitching(true);
    try {
      await switchTheme(code);
      // Refresh current page data by remounting via soft navigation
      navigate(location.pathname + location.search, { replace: true });
      window.dispatchEvent(new Event('theme-changed'));
    } catch (err) {
      // eslint-disable-next-line no-alert
      alert(err.message || '切换主题失败');
    } finally {
      setSwitching(false);
    }
  }

  return (
    <div className="app-shell">
      <header className={`topbar ${menuOpen ? 'menu-open' : ''}`}>
        <div className="brand">
          <span className="brand-mark">自学英语</span>
        </div>

        <label className="theme-switch desktop-only" title="切换学习主题">
          <select
            value={activeTheme?.code || ''}
            onChange={onThemeChange}
            disabled={switching || !themes.length}
            aria-label="切换学习主题"
          >
            {themes.map((t) => (
              <option key={t.code} value={t.code}>
                {t.name}
              </option>
            ))}
          </select>
        </label>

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
          <label className="theme-switch mobile-only">
            <span className="theme-switch-label">学习主题</span>
            <select
              value={activeTheme?.code || ''}
              onChange={onThemeChange}
              disabled={switching || !themes.length}
              aria-label="切换学习主题"
            >
              {themes.map((t) => (
                <option key={t.code} value={t.code}>
                  {t.name}
                </option>
              ))}
            </select>
          </label>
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
        <Outlet key={activeTheme?.code || 'theme'} />
      </main>
      <AgentWidget />
    </div>
  );
}
