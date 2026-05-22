import { Link } from 'react-router-dom';
import {
  Users,
  MapPin,
  Star,
  AlertTriangle,
  TrendingUp,
  ChevronRight,
  Filter,
} from 'lucide-react';
import { STATS, ARTISTS, CATEGORIES, REGIONS } from '../data/mockData';

export default function DashboardPage() {
  const recentArtists = [...ARTISTS].sort((a, b) => b.validations - a.validations).slice(0, 4);

  return (
    <div style={{ padding: '32px 24px', maxWidth: '1200px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '28px', fontWeight: 700, color: 'var(--neutral-900)', letterSpacing: '-0.5px' }}>
            Olá, Curadoria SESC 👋
          </h1>
          <p style={{ color: 'var(--neutral-600)', marginTop: '4px' }}>
            Visão territorial de Pernambuco • Atualizado hoje
          </p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            style={{
              padding: '10px 16px',
              borderRadius: '10px',
              border: '1px solid var(--neutral-200)',
              background: 'white',
              color: 'var(--neutral-700)',
              fontSize: '14px',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              cursor: 'pointer',
              fontFamily: 'var(--font)',
            }}
          >
            <Filter size={16} /> Filtros
          </button>
          <Link
            to="/pulso"
            style={{
              padding: '10px 20px',
              borderRadius: '10px',
              border: 'none',
              background: 'var(--brand-yellow)',
              color: 'var(--brand-blue)',
              fontSize: '14px',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              cursor: 'pointer',
              textDecoration: 'none',
            }}
          >
            <AlertTriangle size={16} />
            Ver Pulso Cultural
          </Link>
        </div>
      </div>

      {/* Metrics Row */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '16px',
          marginBottom: '32px',
        }}
      >
        {[
          { label: 'Artistas Mapeados', value: STATS.totalArtists, icon: <Users size={20} />, trend: '+12% este mês' },
          { label: 'Validações', value: STATS.totalValidations, icon: <Star size={20} />, trend: '+45 esta semana' },
          { label: 'Cidades Ativas', value: STATS.totalCities, icon: <MapPin size={20} />, trend: 'Em 4 regiões' },
          { label: 'Tradições em Risco', value: STATS.criticalAlerts, icon: <AlertTriangle size={20} />, trend: 'Ação necessária', alert: true },
        ].map((stat, i) => (
          <div
            key={i}
            style={{
              background: 'white',
              borderRadius: '16px',
              padding: '20px',
              border: stat.alert ? '1px solid var(--alert-red)' : '1px solid var(--neutral-200)',
              boxShadow: stat.alert ? '0 0 0 1px var(--alert-red)' : 'var(--shadow-sm)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  background: stat.alert ? 'var(--alert-red-light)' : 'var(--brand-blue-light)',
                  color: stat.alert ? 'var(--alert-red)' : 'var(--brand-blue)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {stat.icon}
              </div>
              {stat.alert && (
                <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--alert-red)', background: 'var(--alert-red-light)', padding: '2px 8px', borderRadius: '100px' }}>
                  URGENTE
                </span>
              )}
            </div>
            <div style={{ fontSize: '28px', fontWeight: 800, color: 'var(--neutral-900)', marginBottom: '4px' }}>
              {stat.value}
            </div>
            <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--neutral-600)', marginBottom: '8px' }}>
              {stat.label}
            </div>
            <div style={{ fontSize: '12px', color: stat.alert ? 'var(--alert-red)' : 'var(--neutral-400)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              {stat.alert ? <AlertTriangle size={12} /> : <TrendingUp size={12} />}
              {stat.trend}
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)', gap: '24px' }}>
        
        {/* Recent Artists */}
        <div style={{ background: 'white', borderRadius: '16px', border: '1px solid var(--neutral-200)', padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--neutral-900)' }}>
              Artistas em Destaque
            </h2>
            <Link to="/mapa" style={{ fontSize: '14px', fontWeight: 600, color: 'var(--brand-blue)', textDecoration: 'none' }}>
              Ver todos no mapa
            </Link>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {recentArtists.map((artist) => {
              const cat = CATEGORIES.find(c => c.id === artist.category);
              return (
                <Link
                  key={artist.id}
                  to="/mapa" // In a real app, might open a modal or specific route
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    padding: '16px',
                    borderRadius: '12px',
                    border: '1px solid var(--neutral-200)',
                    textDecoration: 'none',
                    color: 'inherit',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--brand-blue)'; e.currentTarget.style.background = 'var(--neutral-50)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--neutral-200)'; e.currentTarget.style.background = 'transparent'; }}
                >
                  <div
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '12px',
                      background: cat?.color + '20',
                      color: cat?.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '24px',
                      flexShrink: 0,
                    }}
                  >
                    {cat?.emoji}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                      <h3 style={{ fontSize: '15px', fontWeight: 600, color: 'var(--neutral-900)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {artist.name}
                      </h3>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'var(--brand-yellow-light)', color: 'var(--brand-blue)', padding: '2px 8px', borderRadius: '100px', fontSize: '12px', fontWeight: 700 }}>
                        <Star size={12} fill="var(--brand-blue)" /> {artist.validations}
                      </div>
                    </div>
                    <div style={{ fontSize: '13px', color: 'var(--neutral-600)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span>{cat?.label}</span>
                      <span>•</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '2px' }}><MapPin size={12}/> {artist.city}</span>
                      <span>•</span>
                      <span>{artist.yearsActive} anos</span>
                    </div>
                  </div>
                  <ChevronRight size={20} color="var(--neutral-400)" />
                </Link>
              );
            })}
          </div>
        </div>

        {/* Regions Overview */}
        <div style={{ background: 'white', borderRadius: '16px', border: '1px solid var(--neutral-200)', padding: '24px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--neutral-900)', marginBottom: '20px' }}>
            Regiões Mapeadas
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {REGIONS.map((region) => {
              const artistsInRegion = ARTISTS.filter(a => a.region === region.name).length;
              const percentage = Math.round((artistsInRegion / STATS.totalArtists) * 100) || 0;
              
              return (
                <div key={region.id}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>
                    <span style={{ color: 'var(--neutral-700)' }}>{region.abbrev}</span>
                    <span style={{ color: 'var(--neutral-900)' }}>{artistsInRegion} artistas</span>
                  </div>
                  <div style={{ width: '100%', height: '8px', background: 'var(--neutral-100)', borderRadius: '4px', overflow: 'hidden' }}>
                    <div
                      style={{
                        height: '100%',
                        width: `${percentage}%`,
                        background: 'var(--brand-blue)',
                        borderRadius: '4px',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          
          <div style={{ marginTop: '24px', padding: '16px', background: 'var(--brand-blue-light)', borderRadius: '12px' }}>
            <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--brand-blue)', marginBottom: '4px' }}>
              Vazio Geográfico Detectado
            </div>
            <p style={{ fontSize: '12px', color: 'var(--neutral-700)', lineHeight: 1.5, margin: 0 }}>
              Poucos registros na região do Sertão do Araripe. Sugestão: campanha de mapeamento local.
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
  );
}
