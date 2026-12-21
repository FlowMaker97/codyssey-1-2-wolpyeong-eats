import { useState } from 'react'
import { NavLink, Outlet, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import Button from './Button'
import ToastContainer from './ToastContainer'

const NAV_ITEMS = [
  { to: '/', label: '홈', end: true },
  { to: '/restaurants', label: '맛집 목록' },
  { to: '/restaurants/new', label: '맛집 등록' },
]

export default function Layout() {
  const { theme, toggleTheme } = useTheme()
  const { user, signOut } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)

  async function handleSignOut() {
    await signOut()
    setMenuOpen(false)
  }

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        본문으로 건너뛰기
      </a>
      <header className="site-header">
        <div className="site-header-inner">
          <Link className="brand" to="/" onClick={closeMenu}>
            <span className="brand-mark" aria-hidden="true">
              W
            </span>
            <span className="brand-text">
              <strong>Wolpyeong Eats</strong>
              <small>월평동 교육장 맛집 노트</small>
            </span>
          </Link>

          <button
            type="button"
            className="nav-toggle"
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? '닫기' : '메뉴'}
          </button>

          <nav id="site-nav" className={`site-nav ${menuOpen ? 'is-open' : ''}`}>
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
                onClick={closeMenu}
              >
                {item.label}
              </NavLink>
            ))}
            {user ? (
              <NavLink
                to="/profile"
                className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
                onClick={closeMenu}
              >
                내 노트
              </NavLink>
            ) : (
              <NavLink
                to="/login"
                className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
                onClick={closeMenu}
              >
                로그인
              </NavLink>
            )}
          </nav>

          <div className="header-actions">
            <Button variant="ghost" size="sm" onClick={toggleTheme} aria-label="테마 전환">
              {theme === 'dark' ? '라이트 모드' : '다크 모드'}
            </Button>
            {user ? (
              <Button variant="secondary" size="sm" onClick={handleSignOut}>
                로그아웃
              </Button>
            ) : (
              <Link className="header-login" to="/login">
                로그인
              </Link>
            )}
          </div>
        </div>
      </header>

      <main id="main-content" className="site-main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="site-footer-inner">
          <p>월평동 교육장에서 걸어갈 수 있는 한 끼를 기록합니다.</p>
          <p>Codyssey Mission 1-2 · React SPA · Supabase</p>
        </div>
      </footer>

      <ToastContainer />
    </div>
  )
}
