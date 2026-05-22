import {
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Activity,
  ArrowRight,
  ShieldAlert,
  Info
} from 'lucide-react';
import { PULSE_DATA, CATEGORIES } from '../data/mockData';

export default function PulsoPage() {
  const getStatusConfig = (status) => {
    switch (status) {
      case 'critical':
        return { color: 'var(--alert-red)', bg: 'var(--alert-red-light)', icon: <ShieldAlert size={20} />, label: 'CRÍTICO' };
      case 'warning':
        return { color: 'var(--alert-orange)', bg: 'var(--alert-orange-light)', icon: <AlertTriangle size={20} />, label: 'ATENÇÃO' };
      case 'healthy':
        return { color: 'var(--alert-green)', bg: 'var(--alert-green-light)', icon: <Activity size={20} />, label: 'SAUDÁVEL' };
      default:
        return { color: 'var(--neutral-600)', bg: 'var(--neutral-100)', icon: <Info size={20} />, label: 'INFO' };
    }
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up': return <TrendingUp size={16} color="var(--alert-green)" />;
      case 'down': return <TrendingDown size={16} color="var(--alert-red)" />;
      default: return <TrendingUp size={16} color="var(--alert-orange)" style={{ transform: 'rotate(45deg)' }} />;
    }
  };

  return (
    <div style={{ padding: '32px 24px', maxWidth: '1000px', margin: '0 auto' }}>
      
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '48px', marginTop: '16px' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'var(--brand-yellow-light)',
            color: 'var(--brand-yellow-dark)',
            padding: '6px 16px',
            borderRadius: '100px',
            fontSize: '13px',
            fontWeight: 700,
            marginBottom: '16px',
            letterSpacing: '0.5px',
          }}
        >
          <Activity size={16} /> MONITORAMENTO EM TEMPO REAL
        </div>
        <h1 style={{ fontSize: 'clamp(28px, 5vw, 40px)', fontWeight: 800, color: 'var(--neutral-900)', letterSpacing: '-1px', marginBottom: '16px' }}>
          Pulso Cultural
        </h1>
        <p style={{ fontSize: '16px', color: 'var(--neutral-600)', maxWidth: '600px', margin: '0 auto', lineHeight: 1.6 }}>
          Análise de saúde das tradições culturais baseada em dados territoriais, envelhecimento de mestres e renovação geracional.
        </p>
      </div>

      {/* List of Traditions */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {PULSE_DATA.map((item) => {
          const cat = CATEGORIES.find(c => c.id === item.category);
          const status = getStatusConfig(item.status);

          return (
            <div
              key={item.id}
              style={{
                background: 'white',
                borderRadius: '16px',
                border: `1px solid ${item.status === 'critical' ? 'var(--alert-red)' : 'var(--neutral-200)'}`,
                boxShadow: item.status === 'critical' ? '0 0 0 1px var(--alert-red)' : 'var(--shadow-sm)',
                overflow: 'hidden',
              }}
            >
              {/* Card Header */}
              <div
                style={{
                  background: status.bg,
                  padding: '16px 24px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderBottom: `1px solid ${item.status === 'critical' ? 'rgba(220,38,38,0.2)' : 'var(--neutral-200)'}`,
                  flexWrap: 'wrap',
                  gap: '12px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ fontSize: '24px' }}>{cat?.emoji}</div>
                  <h2 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--neutral-900)', margin: 0 }}>
                    {item.tradition}
                  </h2>
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    background: 'white',
                    color: status.color,
                    padding: '6px 12px',
                    borderRadius: '100px',
                    fontSize: '12px',
                    fontWeight: 700,
                    boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
                  }}
                >
                  {status.icon} {status.label}
                </div>
              </div>

              {/* Card Body */}
              <div style={{ padding: '24px' }}>
                <p style={{ fontSize: '15px', color: 'var(--neutral-700)', marginBottom: '24px', lineHeight: 1.6 }}>
                  {item.description}
                </p>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                    gap: '16px',
                    marginBottom: '24px'
                  }}
                >
                  {/* Metric: Artists */}
                  <div style={{ background: 'var(--neutral-50)', padding: '16px', borderRadius: '12px', border: '1px solid var(--neutral-100)' }}>
                    <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--neutral-500)', marginBottom: '8px', textTransform: 'uppercase' }}>
                      Grupos Ativos
                    </div>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                      <span style={{ fontSize: '24px', fontWeight: 800, color: 'var(--neutral-900)' }}>
                        {item.artistsNow}
                      </span>
                      <span style={{ fontSize: '13px', color: 'var(--neutral-500)' }}>
                        (Eram {item.artists2019} em 2019)
                      </span>
                    </div>
                    <div style={{ marginTop: '8px', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '13px', fontWeight: 600, color: item.trend === 'down' ? 'var(--alert-red)' : 'var(--alert-green)' }}>
                      {getTrendIcon(item.trend)}
                      {Math.abs(Math.round(((item.artistsNow - item.artists2019)/item.artists2019)*100))}%
                    </div>
                  </div>

                  {/* Metric: Age */}
                  <div style={{ background: 'var(--neutral-50)', padding: '16px', borderRadius: '12px', border: '1px solid var(--neutral-100)' }}>
                    <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--neutral-500)', marginBottom: '8px', textTransform: 'uppercase' }}>
                      Idade Média
                    </div>
                    <div style={{ fontSize: '24px', fontWeight: 800, color: item.avgAge > 60 ? 'var(--alert-red)' : 'var(--neutral-900)' }}>
                      {item.avgAge} <span style={{ fontSize: '16px', fontWeight: 600 }}>anos</span>
                    </div>
                  </div>

                  {/* Metric: Apprentices */}
                  <div style={{ background: 'var(--neutral-50)', padding: '16px', borderRadius: '12px', border: '1px solid var(--neutral-100)' }}>
                    <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--neutral-500)', marginBottom: '8px', textTransform: 'uppercase' }}>
                      Novos Aprendizes
                    </div>
                    <div style={{ fontSize: '24px', fontWeight: 800, color: item.newApprentices === 0 ? 'var(--alert-red)' : 'var(--neutral-900)' }}>
                      {item.newApprentices}
                    </div>
                  </div>
                </div>

                {/* Recommended Action */}
                <div
                  style={{
                    background: item.status === 'critical' ? 'var(--alert-red-light)' : 'var(--brand-blue-light)',
                    padding: '16px',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '12px'
                  }}
                >
                  <div style={{ color: item.status === 'critical' ? 'var(--alert-red)' : 'var(--brand-blue)', marginTop: '2px' }}>
                    <ArrowRight size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 700, color: item.status === 'critical' ? 'var(--alert-red)' : 'var(--brand-blue)', marginBottom: '4px' }}>
                      Ação Recomendada
                    </div>
                    <div style={{ fontSize: '14px', color: 'var(--neutral-900)', fontWeight: 500, lineHeight: 1.5 }}>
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
  );
}
