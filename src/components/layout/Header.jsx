import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import logoUrl from '../../assets/logo.jpeg';

export default function Header({ variant = 'default' }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isSesc = variant === 'sesc';

  const navLinks = isSesc
    ? [
        { to: '/inicio', label: 'Início' },
        { to: '/mapa', label: 'Mapa Vivo' },
        { to: '/pulso', label: 'Pulso Cultural' },
      ]
    : [
        { to: '/mapa', label: 'Mapa' },
        { to: '/cadastrar', label: 'Cadastrar' },
        { to: '/inicio', label: 'SESC' },
      ];

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '72px',
          background: 'var(--color-primary)',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 32px',
          borderBottom: '3px solid var(--color-secondary)',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
        }}
      >
        {/* Logo */}
        <Link
          to="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            textDecoration: 'none',
          }}
        >
          <div
            style={{
              background: 'var(--color-white)',
              padding: '4px 10px',
              borderRadius: '6px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: '44px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
            }}
          >
            <img 
              src={logoUrl} 
              alt="Palco Aberto" 
              style={{ height: '40px', width: 'auto', objectFit: 'contain' }} 
            />
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
          }}
          className="desktop-nav"
        >
          {navLinks.map((link) => {
            const isActive = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                style={
                  isActive
                    ? {
                        padding: '6px 14px',
                        background: 'var(--color-secondary)',
                        color: 'var(--text-main)',
                        borderRadius: '4px',
                        fontSize: '14px',
                        fontWeight: 700,
                        textDecoration: 'none',
                        boxShadow: '3px 3px 0 #C47E10',
                        transition: 'all 150ms ease-out',
                      }
                    : {
                        padding: '6px 14px',
                        color: 'rgba(255,255,255,0.75)',
                        fontSize: '14px',
                        textDecoration: 'none',
                        borderBottom: '2px solid transparent',
                        transition: 'all 150ms ease-out',
                      }
                }
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.color = 'var(--color-white)';
                    e.currentTarget.style.borderBottom = '2px solid var(--color-secondary)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.color = 'rgba(255,255,255,0.75)';
                    e.currentTarget.style.borderBottom = '2px solid transparent';
                  }
                }}
              >
                {link.label}
              </Link>
            );
          })}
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
            color: 'var(--color-white)',
          }}
          className="mobile-menu-btn"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>


      </header>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          style={{
            position: 'fixed',
            top: '56px',
            left: 0,
            right: 0,
            bottom: 0,
            background: 'var(--bg-page)',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            zIndex: 999,
          }}
        >
          {navLinks.map((link) => {
            const isActive = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                style={
                  isActive
                    ? {
                        padding: '12px 16px',
                        background: 'var(--color-secondary)',
                        color: 'var(--text-main)',
                        borderRadius: '4px',
                        fontSize: '14px',
                        fontWeight: 700,
                        textDecoration: 'none',
                        boxShadow: '3px 3px 0 #C47E10',
                      }
                    : {
                        padding: '12px 16px',
                        color: 'var(--color-text)',
                        fontSize: '16px',
                        textDecoration: 'none',
                      }
                }
              >
                {link.label}
              </Link>
            );
          })}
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
    </>
  );
}
