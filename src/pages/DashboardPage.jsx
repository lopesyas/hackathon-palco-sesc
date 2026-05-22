import { Link } from 'react-router-dom';
import {
  Users,
  MapPin,
  Star,
  AlertTriangle,
  TrendingUp,
  ChevronRight,
  Filter,
  ArrowRight,
} from 'lucide-react';
import { STATS, ARTISTS, CATEGORIES, REGIONS } from '../data/mockData';

export default function DashboardPage() {
  const recentArtists = [...ARTISTS].sort((a, b) => b.validations - a.validations).slice(0, 4);
  const formatInitials = (name) => name.split(' ').slice(0, 2).map((word) => word[0]).join('').toUpperCase();

  return (
    <div 
      style={{ 
        minHeight: '100vh', 
        backgroundColor: '#FFFDF7',
        padding: '32px 24px', 
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      }}
    >
      <div style={{ width: '100%', maxWidth: '1200px' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '36px', fontWeight: 700, color: 'var(--text-main)', letterSpacing: '-0.5px' }}>
              Olá, somos o Palco Aberto
            </h1>
            <p style={{ fontFamily: 'var(--font)', fontSize: '15px', color: 'var(--neutral-600)', marginTop: '6px' }}>
              Visão territorial de Pernambuco • Atualizado hoje
            </p>
          </div>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <Link
              to="/pulso"
              style={{
                padding: '12px 24px',
                borderRadius: '4px',
                border: 'none',
                background: '#F5A623',
                color: '#0D1B3E',
                fontSize: '14px',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer',
                textDecoration: 'none',
                boxShadow: '3px 3px 0 #C47E10',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                transition: 'transform 0.1s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translate(-2px, -2px)';
                e.currentTarget.style.boxShadow = '5px 5px 0 #C47E10';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translate(0, 0)';
                e.currentTarget.style.boxShadow = '3px 3px 0 #C47E10';
              }}
            >
              <AlertTriangle size={18} />
              Ver Pulso Cultural
            </Link>
          </div>
        </div>

        {/* Metrics Row */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '24px',
            marginBottom: '40px',
          }}
        >
          {[
            {
              label: 'Artistas Mapeados',
              value: STATS.totalArtists,
              icon: <Users size={24} color="#1B4FA8" />,
              accent: '#1B4FA8',
              badge: { text: '+12% este mês', bg: '#E6F1FB', color: '#1B4FA8' },
            },
            {
              label: 'Validações',
              value: STATS.totalValidations,
              icon: <Star size={24} color="#F5A623" />,
              accent: '#F5A623',
              badge: { text: '+45 esta semana', bg: '#FFF3D6', color: '#C47E10' },
            },
            {
              label: 'Cidades Ativas',
              value: STATS.totalCities,
              icon: <MapPin size={24} color="#1B4FA8" />,
              accent: '#1B4FA8',
              badge: { text: 'Em 4 regiões', bg: '#E6F1FB', color: '#1B4FA8' },
            },
            {
              label: 'Tradições em Risco',
              value: STATS.criticalAlerts,
              icon: <AlertTriangle size={24} color="#D93025" />,
              accent: '#D93025',
              badge: { text: 'URGENTE', bg: '#D93025', color: '#FFFFFF', uppercase: true },
              alert: true,
            },
          ].map((stat, i) => (
              <div
              key={i}
              style={{
                background: stat.alert ? '#FFF5F5' : '#FFFFFF',
                borderTopLeftRadius: 0,
                borderTopRightRadius: 0,
                borderBottomLeftRadius: '4px',
                borderBottomRightRadius: '4px',
                border: '1px solid #E8EDF5',
                borderTop: `4px solid ${stat.accent}`,
                padding: '24px',
                minHeight: '160px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'transform 0.1s ease',
                cursor: 'default',
                boxShadow: '3px 3px 0 #D0D8EC',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                  <div
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '4px',
                      background: '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: '1px solid #E8EDF5',
                    }}
                  >
                    {stat.icon}
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font)',
                      fontSize: stat.badge.uppercase ? '10px' : '11px',
                      fontWeight: 600,
                      color: stat.badge.color,
                      background: stat.badge.bg,
                      padding: stat.badge.uppercase ? '3px 8px' : '3px 10px',
                      borderRadius: stat.badge.uppercase ? '3px' : '20px',
                      textTransform: stat.badge.uppercase ? 'uppercase' : 'none',
                      letterSpacing: stat.badge.uppercase ? '0.1em' : 'normal',
                    }}
                  >
                    {stat.badge.text}
                  </div>
                </div>
                <div style={{ fontSize: '48px', fontFamily: 'var(--font-serif)', color: 'var(--text-main)', fontWeight: 700, marginBottom: '4px', lineHeight: 1 }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--neutral-600)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="dashboard-grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)', gap: '32px' }}>
          
          {/* Recent Artists */}
          <div style={{ background: '#FFFFFF', border: '1px solid #E8EDF5', borderRadius: '4px', padding: '32px', boxShadow: '3px 3px 0 #D0D8EC' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <h2 style={{ fontSize: '24px', fontWeight: 700, margin: 0, fontFamily: 'var(--font-serif)' }}>Artistas em Destaque</h2>
                <div style={{ width: '60px', height: '4px', background: 'var(--color-secondary)', borderRadius: '2px', marginTop: '12px' }} />
              </div>
              <Link
                to="/mapa"
                style={{
                  color: '#1B4FA8',
                  fontWeight: 600,
                  fontSize: '14px',
                  fontFamily: 'var(--font)',
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  transition: 'all 120ms ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.textDecoration = 'underline')}
                onMouseLeave={(e) => (e.currentTarget.style.textDecoration = 'none')}
              >
                Ver todos no mapa <ArrowRight size={16} />
              </Link>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {recentArtists.map((artist, index) => {
                const cat = CATEGORIES.find((c) => c.id === artist.category);
                const initials = formatInitials(artist.name);
                const avatarBg = index % 2 === 0 ? '#1B4FA8' : '#F5A623';
                const avatarColor = index % 2 === 0 ? '#FFFFFF' : '#0D1B3E';

                return (
                  <Link
                    key={artist.id}
                    to="/mapa"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '20px',
                      padding: '14px 10px',
                      borderRadius: '4px',
                      borderBottom: index === recentArtists.length - 1 ? 'none' : '1px solid #F0F4FA',
                      textDecoration: 'none',
                      color: 'inherit',
                      transition: 'background 120ms ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = '#F5F8FF';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'transparent';
                    }}
                  >
                    <div
                      style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '50%',
                        background: avatarBg,
                        color: avatarColor,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '16px',
                        fontWeight: 700,
                        fontFamily: 'var(--font-serif)',
                        flexShrink: 0,
                      }}
                    >
                      {initials}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px', gap: '12px' }}>
                        <h3 style={{ fontSize: '18px', fontFamily: 'var(--font-serif)', fontWeight: 700, color: '#0D1B3E', margin: 0, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {artist.name}
                        </h3>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#FFF3D6', color: '#C47E10', padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 600, fontFamily: 'var(--font)' }}>
                          <Star size={12} color="#C47E10" /> {artist.validations}
                        </div>
                      </div>
                      <div style={{ fontSize: '13px', color: '#6B7A99', display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', fontFamily: 'var(--font)' }}>
                        <span style={{ fontWeight: 600, color: '#1B4FA8' }}>{cat?.label}</span>
                        <span>•</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={13} /> {artist.city}</span>
                        <span>•</span>
                        <span>{artist.yearsActive} anos</span>
                      </div>
                    </div>
                    <ChevronRight size={20} color="#A3B1C6" style={{ flexShrink: 0 }} />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Regions Overview */}
          <div style={{ background: '#FFFFFF', border: '1px solid #E8EDF5', borderRadius: '4px', padding: '32px', boxShadow: '3px 3px 0 #D0D8EC' }}>
            <div style={{ marginBottom: '24px' }}>
              <h2 style={{ fontSize: '24px', fontWeight: 700, margin: 0, fontFamily: 'var(--font-serif)' }}>Regiões Mapeadas</h2>
              <div style={{ width: '60px', height: '4px', background: 'var(--color-secondary)', borderRadius: '2px', marginTop: '12px' }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {REGIONS.map((region) => {
                const artistsInRegion = ARTISTS.filter((a) => a.region === region.name).length;
                const percentage = Math.round((artistsInRegion / STATS.totalArtists) * 100) || 0;

                return (
                  <div key={region.id}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                      <span style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-main)' }}>{region.abbrev}</span>
                      <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--neutral-600)' }}>{artistsInRegion} artistas</span>
                    </div>
                    <div style={{ width: '100%', height: '8px', background: '#E8EDF5', borderRadius: '4px', overflow: 'hidden' }}>
                      <div style={{ width: `${percentage}%`, height: '100%', background: '#1B4FA8', borderRadius: '4px' }} />
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{ marginTop: '32px', background: '#FFF8E6', borderLeft: '4px solid var(--color-secondary)', padding: '20px', borderRadius: '0 4px 4px 0', border: '1px solid #E8EDF5', borderLeftColor: 'var(--color-secondary)' }}>
              <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-main)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <AlertTriangle size={18} color="var(--color-secondary)" />
                Vazio Geográfico Detectado
              </div>
              <p style={{ fontSize: '14px', color: 'var(--neutral-700)', lineHeight: 1.6, margin: 0 }}>
                Poucos registros na região do Sertão do Araripe. Sugestão: iniciar uma campanha de mapeamento local com mediadores voluntários.
              </p>
            </div>
          </div>
        </div>
        
        <style>{`
          @media (max-width: 900px) {
            .dashboard-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </div>
  );
}
