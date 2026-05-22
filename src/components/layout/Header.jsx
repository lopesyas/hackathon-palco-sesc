import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, MapPin } from 'lucide-react';

export default function Header({ variant = 'default' }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isSesc = variant === 'sesc';

  const navLinks = isSesc
    ? [
        { to: '/dashboard', label: 'Dashboard' },
        { to: '/mapa', label: 'Mapa Vivo' },
        { to: '/pulso', label: 'Pulso Cultural' },
      ]
    : [
        { to: '/mapa', label: 'Mapa' },
        { to: '/cadastrar', label: 'Cadastrar' },
        { to: '/dashboard', label: 'SESC' },
      ];

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '72px',
        background: 'rgba(255,255,255,0.95)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--neutral-200)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 24px',
      }}
    >
      {/* Logo */}
      <Link
        to="/"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          textDecoration: 'none',
          color: 'var(--brand-blue)',
        }}
      >
        <div
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '10px',
            background: 'var(--brand-blue)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <MapPin size={20} color="white" />
        </div>
        <span style={{ fontSize: '18px', fontWeight: 700, letterSpacing: '-0.3px' }}>
          Mapa Vivo
        </span>
        {isSesc && (
          <span
            style={{
              fontSize: '11px',
              fontWeight: 600,
              background: 'var(--brand-yellow)',
              color: 'var(--brand-blue)',
              padding: '2px 8px',
              borderRadius: '6px',
              marginLeft: '4px',
            }}
          >
            SESC
          </span>
        )}
      </Link>

      {/* Desktop Nav */}
      <nav
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}
        className="desktop-nav"
      >
        {navLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            style={{
              padding: '8px 16px',
              borderRadius: '10px',
              fontSize: '14px',
              fontWeight: 500,
              textDecoration: 'none',
              color:
                location.pathname === link.to
                  ? 'var(--brand-blue)'
                  : 'var(--neutral-700)',
              background:
                location.pathname === link.to
                  ? 'var(--brand-blue-light)'
                  : 'transparent',
              transition: 'all 0.2s ease',
            }}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      {/* Mobile hamburger */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          display: 'none',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: '8px',
          color: 'var(--neutral-700)',
        }}
        className="mobile-menu-btn"
        aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
      >
        {menuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          style={{
            position: 'fixed',
            top: '72px',
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(255,255,255,0.98)',
            backdropFilter: 'blur(12px)',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            zIndex: 999,
          }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              style={{
                padding: '16px 20px',
                borderRadius: '12px',
                fontSize: '16px',
                fontWeight: 500,
                textDecoration: 'none',
                color:
                  location.pathname === link.to
                    ? 'var(--brand-blue)'
                    : 'var(--neutral-700)',
                background:
                  location.pathname === link.to
                    ? 'var(--brand-blue-light)'
                    : 'var(--neutral-100)',
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}

      <style>{`
        @media (min-width: 768px) {
          .mobile-menu-btn { display: none !important; }
        }
        @media (max-width: 767px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </header>
  );
}
