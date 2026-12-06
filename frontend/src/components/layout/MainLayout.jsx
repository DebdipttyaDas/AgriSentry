import React, { useEffect, useRef, useState } from 'react';
import { Outlet, Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import Lenis from 'lenis';
import {
  BookOpen,
  LayoutGrid,
  LogOut,
  ScanLine,
  Sprout,
  Tractor,
  User,
  UserCog
} from 'lucide-react';
import { ClickSpark } from '../reactbits';
import farmerAvatar from '../../assets/images/farmer-rajesh.jpg';
import './MainLayout.css';

const LANGUAGES = [
  { code: 'EN', label: 'EN' },
  { code: 'HI', label: 'हिंदी' },
  { code: 'BN', label: 'বাং' }
];

const NAV_LABELS = {
  EN: {
    subtitle: 'Digital Krishi',
    dashboard: 'Dashboard',
    aiScan: 'AI Scan',
    myFarm: 'My Farm',
    learn: 'Learn',
    profile: 'Profile',
    myProfile: 'My Profile',
    logout: 'Logout'
  },
  HI: {
    subtitle: 'डिजिटल कृषि',
    dashboard: 'डैशबोर्ड',
    aiScan: 'AI स्कैन',
    myFarm: 'मेरा खेत',
    learn: 'सीखें',
    profile: 'प्रोफ़ाइल',
    myProfile: 'मेरी प्रोफ़ाइल',
    logout: 'लॉग आउट'
  },
  BN: {
    subtitle: 'ডিজিটাল কৃষি',
    dashboard: 'ড্যাশবোর্ড',
    aiScan: 'AI স্ক্যান',
    myFarm: 'আমার খামার',
    learn: 'শিখুন',
    profile: 'প্রোফাইল',
    myProfile: 'আমার প্রোফাইল',
    logout: 'লগ আউট'
  }
};

const MainLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [lang, setLang] = useState('EN');
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 0.9,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });

    let rafId = 0;
    const raf = time => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onOutsideClick = event => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    if (menuOpen) {
      document.addEventListener('mousedown', onOutsideClick);
    }
    return () => document.removeEventListener('mousedown', onOutsideClick);
  }, [menuOpen]);

  const handleLogout = () => {
    localStorage.removeItem('agrisentry_token');
    navigate('/login');
  };

  const t = NAV_LABELS[lang] || NAV_LABELS.EN;

  const isRouteGroup = prefix => location.pathname === prefix || location.pathname.startsWith(`${prefix}/`);

  return (
    <div className="ag-shell-backdrop">
      <div className="ag-app-frame">
        <ClickSpark
          sparkColor={['#10b981', '#0b6e3b', '#86efac']}
          sparkSize={9}
          sparkRadius={22}
          sparkCount={6}
          sparkWidth={1.8}
          duration={380}
        >
          {/* Sticky Top App Header */}
          <header className="ag-topbar">
            <div className="ag-topbar-inner">
              <Link to="/dashboard" className="ag-brand-link" aria-label="AgriSentry Home">
                <div className="ag-brand-mark">
                  <Sprout size={19} color="#ffffff" strokeWidth={2.2} />
                </div>
                <div className="ag-brand-text">
                  <span className="ag-brand-name">AgriSentry</span>
                  <span className="ag-brand-sub">{t.subtitle}</span>
                </div>
              </Link>

              <nav className="ag-desktop-nav" aria-label="Desktop Navigation">
                <NavLink
                  to="/dashboard"
                  className={`ag-desktop-nav-link ${isRouteGroup('/dashboard') ? 'active' : ''}`}
                >
                  <LayoutGrid size={16} />
                  <span>{t.dashboard}</span>
                </NavLink>
                <NavLink
                  to="/diagnosis/new"
                  className="ag-desktop-nav-link scan-cta"
                >
                  <ScanLine size={16} />
                  <span>{t.aiScan}</span>
                </NavLink>
                <NavLink
                  to="/farm"
                  className={`ag-desktop-nav-link ${isRouteGroup('/farm') ? 'active' : ''}`}
                >
                  <Tractor size={16} />
                  <span>{t.myFarm}</span>
                </NavLink>
                <NavLink
                  to="/learn"
                  className={`ag-desktop-nav-link ${isRouteGroup('/learn') ? 'active' : ''}`}
                >
                  <BookOpen size={16} />
                  <span>{t.learn}</span>
                </NavLink>
                <NavLink
                  to="/profile"
                  className={`ag-desktop-nav-link ${isRouteGroup('/profile') ? 'active' : ''}`}
                >
                  <UserCog size={16} />
                  <span>{t.profile}</span>
                </NavLink>
              </nav>

              <div className="ag-topbar-right" ref={menuRef}>
                <div className="ag-lang-pill" role="group" aria-label="Language switcher">
                  {LANGUAGES.map((item, idx) => (
                    <React.Fragment key={item.code}>
                      <button
                        type="button"
                        className={`ag-lang-btn ${lang === item.code ? 'active' : ''}`}
                        onClick={() => setLang(item.code)}
                      >
                        {item.label}
                      </button>
                      {idx < LANGUAGES.length - 1 && <span className="ag-lang-sep">/</span>}
                    </React.Fragment>
                  ))}
                </div>

                <button
                  type="button"
                  className="ag-avatar-wrap"
                  onClick={() => setMenuOpen(prev => !prev)}
                  aria-label="Farmer account menu"
                  aria-expanded={menuOpen}
                >
                  <img src={farmerAvatar} alt="Rajesh" className="ag-avatar-img" />
                  <span className="ag-online-dot" aria-hidden="true" />
                </button>

                {menuOpen && (
                  <div className="ag-profile-menu" role="menu">
                    <div className="ag-profile-menu-header">
                      <div className="ag-profile-menu-name">Rajesh Mondal</div>
                      <div className="ag-profile-menu-loc">Nadia Field Station</div>
                    </div>
                    <Link to="/profile" className="ag-profile-menu-item" role="menuitem">
                      <User size={15} />
                      <span>{t.myProfile}</span>
                    </Link>
                    <button
                      type="button"
                      className="ag-profile-menu-item danger"
                      onClick={handleLogout}
                      role="menuitem"
                    >
                      <LogOut size={15} />
                      <span>{t.logout}</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </header>

          {/* Main Page Content */}
          <main className="ag-main-content">
            <Outlet context={{ lang, setLang }} />
          </main>

          {/* Fixed Bottom Navigation */}
          <nav className="ag-bottom-nav-wrap" aria-label="Primary Bottom Navigation">
            <div className="ag-bottom-nav">
              <NavLink
                to="/dashboard"
                className={`ag-nav-item ${isRouteGroup('/dashboard') ? 'active' : ''}`}
              >
                <LayoutGrid size={20} strokeWidth={isRouteGroup('/dashboard') ? 2.3 : 1.9} />
                <span>{t.dashboard}</span>
              </NavLink>

              <NavLink
                to="/diagnosis/new"
                className="ag-nav-item-center"
                aria-label={t.aiScan}
              >
                <span className="ag-scan-fab">
                  <ScanLine size={23} strokeWidth={2.2} />
                </span>
                <span>{t.aiScan}</span>
              </NavLink>

              <NavLink
                to="/farm"
                className={`ag-nav-item ${isRouteGroup('/farm') ? 'active' : ''}`}
              >
                <Tractor size={20} strokeWidth={isRouteGroup('/farm') ? 2.3 : 1.9} />
                <span>{t.myFarm}</span>
              </NavLink>

              <NavLink
                to="/learn"
                className={`ag-nav-item ${isRouteGroup('/learn') ? 'active' : ''}`}
              >
                <BookOpen size={20} strokeWidth={isRouteGroup('/learn') ? 2.3 : 1.9} />
                <span>{t.learn}</span>
              </NavLink>

              <NavLink
                to="/profile"
                className={`ag-nav-item ${isRouteGroup('/profile') ? 'active' : ''}`}
              >
                <UserCog size={20} strokeWidth={isRouteGroup('/profile') ? 2.3 : 1.9} />
                <span>{t.profile}</span>
              </NavLink>
            </div>
          </nav>
        </ClickSpark>
      </div>
    </div>
  );
};

export default MainLayout;
