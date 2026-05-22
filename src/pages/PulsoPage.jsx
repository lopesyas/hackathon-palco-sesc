import {
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Activity,
  ArrowRight,
  ShieldAlert,
  Info,
  Mic,
  Tent,
  Music,
} from 'lucide-react';
import { PULSE_DATA, CATEGORIES } from '../data/mockData';

const traditionIcon = (category) => {
  switch (category) {
    case 'mamulengo':
      return <Activity size={24} color="#1B4FA8" />;
    case 'circo':
      return <Tent size={24} color="#1B4FA8" />;
    case 'repente':
      return <Mic size={24} color="#1B4FA8" />;
    default:
      return <Music size={24} color="#1B4FA8" />;
  }
};

export default function PulsoPage() {
  const getStatusConfig = (status) => {
    switch (status) {
      case 'critical':
        return { color: '#D93025', bg: '#FFF5F5', icon: <ShieldAlert size={20} />, label: 'CRÍTICO', border: '5px solid #D93025' };
      case 'warning':
        return { color: '#F5A623', bg: '#FFF3D6', icon: <AlertTriangle size={20} />, label: 'ATENÇÃO', border: '5px solid #1B4FA8' };
      case 'healthy':
        return { color: '#1B4FA8', bg: '#E6F1FB', icon: <Activity size={20} />, label: 'SAUDÁVEL', border: '5px solid #1B4FA8' };
      default:
        return { color: 'var(--color-text-light)', bg: '#F5F8FF', icon: <Info size={20} />, label: 'INFO', border: '5px solid #1B4FA8' };
    }
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up': return <TrendingUp size={16} color="#1B4FA8" />;
      case 'down': return <TrendingDown size={16} color="#D93025" />;
      default: return <TrendingUp size={16} color="#F5A623" style={{ transform: 'rotate(45deg)' }} />;
    }
  };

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
      <div style={{ width: '100%', maxWidth: '1000px' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '48px', marginTop: '16px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: '#E6F1FB',
              color: '#1B4FA8',
              padding: '8px 18px',
              borderRadius: '100px',
              fontSize: '12px',
              fontFamily: 'var(--font)',
              fontWeight: 600,
              marginBottom: '16px',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              boxShadow: '3px 3px 0 #D0D8EC',
              border: 'none'
            }}
          >
            <Activity size={16} /> MONITORAMENTO EM TEMPO REAL
          </div>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(36px, 5vw, 48px)', fontWeight: 800, letterSpacing: '-1px', marginBottom: '16px', color: 'var(--text-main)' }}>
            Pulso Cultural
          </h1>
          <div style={{ width: '80px', height: '4px', background: 'var(--color-secondary)', margin: '0 auto 24px', borderRadius: '2px' }} />
          <p style={{ fontSize: '16px', color: 'var(--neutral-600)', maxWidth: '640px', margin: '0 auto', lineHeight: 1.7 }}>
            Análise de saúde das tradições culturais baseada em dados territoriais, envelhecimento de mestres e renovação geracional.
          </p>
        </div>

        {/* List of Traditions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          {PULSE_DATA.map((item) => {
            const cat = CATEGORIES.find((c) => c.id === item.category);
            const status = getStatusConfig(item.status);

            return (
              <div
                key={item.id}
                style={{
                  borderRadius: '4px',
                  border: `1px solid #E8EDF5`,
                  overflow: 'hidden',
                  borderLeft: status.border,
                  transition: 'transform 0.1s ease',
                  cursor: 'default',
                  background: item.status === 'critical' ? '#FFF5F5' : '#FFFFFF',
                  boxShadow: '3px 3px 0 #D0D8EC',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translate(-2px, -2px)';
                  e.currentTarget.style.boxShadow = '5px 5px 0 #D0D8EC';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translate(0, 0)';
                  e.currentTarget.style.boxShadow = '3px 3px 0 #D0D8EC';
                }}
              >
                {/* Card Header */}
                <div
                  style={{
                    padding: '24px 32px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '12px',
                    flexWrap: 'wrap',
                    background: item.status === 'critical' ? '#FFF5F5' : '#FFFFFF',
                    borderBottom: '1px solid #E8EDF5'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: '4px', background: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #E8EDF5' }}>
                      {traditionIcon(item.category)}
                    </div>
                    <h2 style={{ fontSize: '24px', fontFamily: 'var(--font-serif)', fontWeight: 700, color: 'var(--text-main)', margin: 0 }}>
                      {item.tradition}
                    </h2>
                  </div>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      background: status.bg,
                      color: status.color,
                      padding: '3px 10px',
                      borderRadius: '20px',
                      fontSize: '11px',
                      fontFamily: 'var(--font)',
                      fontWeight: 600,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      border: 'none'
                    }}
                  >
                    {status.icon} {status.label}
                  </div>
                </div>

                {/* Card Body */}
                <div style={{ padding: '32px' }}>
                  <p style={{ fontSize: '15px', color: 'var(--neutral-700)', marginBottom: '32px', lineHeight: 1.8 }}>
                    {item.description}
                  </p>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                      gap: '24px',
                      marginBottom: '32px',
                    }}
                  >
                    <div style={{ background: '#FFFDF7', padding: '24px', borderRadius: '4px', border: '1px solid #E8EDF5' }}>
                      <div style={{ fontSize: '11px', fontFamily: 'var(--font)', fontWeight: 700, color: 'var(--neutral-600)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '8px' }}>
                        Grupos Ativos
                      </div>
                      <div style={{ fontSize: '36px', fontFamily: 'var(--font-serif)', fontWeight: 700, color: 'var(--text-main)', lineHeight: 1.1 }}>
                        {item.artistsNow}
                      </div>
                      <div style={{ fontSize: '13px', color: 'var(--neutral-600)', marginTop: '8px' }}>
                        (Eram {item.artists2019} em 2019)
                      </div>
                      <div style={{ marginTop: '16px', display: 'flex', alignItems: 'center', gap: '6px', color: item.trend === 'down' ? '#D93025' : '#1B4FA8', fontFamily: 'var(--font)', fontWeight: 600, fontSize: '13px', background: '#FFFFFF', padding: '6px 10px', borderRadius: '4px', display: 'inline-flex', border: '1px solid #E8EDF5' }}>
                        {getTrendIcon(item.trend)}
                        {Math.abs(Math.round(((item.artistsNow - item.artists2019) / item.artists2019) * 100))}%
                      </div>
                    </div>

                    <div style={{ background: '#FFFDF7', padding: '24px', borderRadius: '4px', border: '1px solid #E8EDF5' }}>
                      <div style={{ fontSize: '11px', fontFamily: 'var(--font)', fontWeight: 700, color: 'var(--neutral-600)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '8px' }}>
                        Idade Média
                      </div>
                      <div style={{ fontSize: '36px', fontFamily: 'var(--font-serif)', fontWeight: 700, color: item.avgAge > 60 ? '#D93025' : 'var(--text-main)', lineHeight: 1.1 }}>
                        {item.avgAge}
                      </div>
                      <div style={{ fontSize: '13px', color: 'var(--neutral-600)', marginTop: '8px' }}>
                        anos
                      </div>
                    </div>

                    <div style={{ background: '#FFFDF7', padding: '24px', borderRadius: '4px', border: '1px solid #E8EDF5' }}>
                      <div style={{ fontSize: '11px', fontFamily: 'var(--font)', fontWeight: 700, color: 'var(--neutral-600)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '8px' }}>
                        Novos Aprendizes
                      </div>
                      <div style={{ fontSize: '36px', fontFamily: 'var(--font-serif)', fontWeight: 700, color: item.newApprentices === 0 ? '#D93025' : 'var(--text-main)', lineHeight: 1.1 }}>
                        {item.newApprentices}
                      </div>
                    </div>
                  </div>

                  <div
                    style={{
                      background: item.status === 'critical' ? '#FFF5F5' : '#E6F1FB',
                      padding: '24px',
                      borderRadius: '4px',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '16px',
                      border: '1px solid #E8EDF5',
                    }}
                  >
                    <div style={{ color: item.status === 'critical' ? '#D93025' : '#1B4FA8', marginTop: '4px', background: '#FFFFFF', padding: '8px', borderRadius: '50%', border: '1px solid #E8EDF5' }}>
                      <ArrowRight size={20} />
                    </div>
                    <div>
                      <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--neutral-600)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '8px' }}>
                        Ação Recomendada
                      </div>
                      <div style={{ fontSize: '15px', color: 'var(--text-main)', fontWeight: 600, lineHeight: 1.6 }}>
                        {item.action}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
