import { MapPin, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer
      style={{
        background: 'var(--bg-surface)',
        color: 'var(--color-text)',
        borderTop: '1px solid var(--color-border)',
        padding: '40px 24px',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          maxWidth: '800px',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '16px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <MapPin size={18} color="var(--color-primary)" />
          <span style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text-main)' }}>
            Mapa Vivo
          </span>
        </div>
        <p style={{ fontSize: '13px', lineHeight: '1.6', maxWidth: '500px', color: 'var(--color-text-light)' }}>
          Inteligência Cultural Territorial Descentralizada.
          <br />
          Conectando artistas invisibilizados com o SESC e instituições culturais.
        </p>
        <div
          style={{
            width: '48px',
            height: '4px',
            background: 'var(--color-secondary)',
            borderRadius: '2px',
            margin: '4px 0',
          }}
        />
        <p style={{ fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--color-text-light)' }}>
          Feito com <Heart size={12} color="var(--alert-red)" fill="var(--alert-red)" /> para a cultura nordestina
        </p>
        <p style={{ fontSize: '11px', color: 'var(--color-text-light)', opacity: 0.85 }}>
          Ideathon SESC 2025 — Pernambuco
        </p>
      </div>
    </footer>
  );
}
