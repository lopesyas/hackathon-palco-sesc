import { MapPin, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer
      style={{
        background: 'var(--neutral-900)',
        color: 'rgba(255,255,255,0.6)',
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
          <MapPin size={18} color="var(--brand-yellow)" />
          <span style={{ fontSize: '16px', fontWeight: 600, color: 'white' }}>
            Mapa Vivo
          </span>
        </div>
        <p style={{ fontSize: '13px', lineHeight: '1.6', maxWidth: '500px' }}>
          Inteligência Cultural Territorial Descentralizada.
          <br />
          Conectando artistas invisibilizados com o SESC e instituições culturais.
        </p>
        <div
          style={{
            width: '48px',
            height: '2px',
            background: 'var(--brand-yellow)',
            borderRadius: '1px',
            margin: '4px 0',
          }}
        />
        <p style={{ fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>
          Feito com <Heart size={12} color="var(--alert-red)" fill="var(--alert-red)" /> para a cultura nordestina
        </p>
        <p style={{ fontSize: '11px', opacity: 0.5 }}>
          Ideathon SESC 2025 — Pernambuco
        </p>
      </div>
    </footer>
  );
}
