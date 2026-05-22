import { Link } from 'react-router-dom';
import {
  MapPin,
  MessageCircle,
  Users,
  Map,
  ArrowRight,
  ChevronDown,
  Star,
  Shield,
  Heart,
  TrendingUp,
  AlertTriangle,
} from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import { STATS } from '../data/mockData';

export default function LandingPage() {
  return (
    <div>
      <Header />

      {/* ============================================
          HERO SECTION
          ============================================ */}
      <section
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          padding: '120px 24px 60px',
          position: 'relative',
          overflow: 'hidden',
        }}
        className="hero-bg"
      >
        {/* Background pattern */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: 0.06,
            backgroundImage: `radial-gradient(circle at 25% 25%, white 1px, transparent 1px),
                              radial-gradient(circle at 75% 75%, white 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />

        {/* Badge */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(255,255,255,0.12)',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: '100px',
            padding: '6px 16px',
            marginBottom: '32px',
            position: 'relative',
          }}
        >
          <div
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: 'var(--brand-yellow)',
              animation: 'pinPulse 2s ease infinite',
            }}
          />
          <span style={{ color: 'rgba(255,255,255,0.9)', fontSize: '13px', fontWeight: 500 }}>
            Inteligência Cultural Territorial
          </span>
        </div>

        {/* Title */}
        <h1
          style={{
            color: 'white',
            fontSize: 'clamp(36px, 7vw, 64px)',
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: '-1.5px',
            marginBottom: '20px',
            maxWidth: '700px',
            position: 'relative',
          }}
        >
          Mapa{' '}
          <span style={{ color: 'var(--brand-yellow)' }}>Vivo</span>
        </h1>

        {/* Subtitle */}
        <p
          style={{
            color: 'rgba(255,255,255,0.8)',
            fontSize: 'clamp(16px, 2.5vw, 20px)',
            maxWidth: '540px',
            lineHeight: 1.6,
            marginBottom: '40px',
            position: 'relative',
          }}
        >
          Conectando artistas invisibilizados com o SESC através de inteligência
          comunitária e territorial.
        </p>

        {/* CTAs */}
        <div
          style={{
            display: 'flex',
            gap: '12px',
            flexWrap: 'wrap',
            justifyContent: 'center',
            position: 'relative',
          }}
        >
          <Link
            to="/cadastrar"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'var(--brand-yellow)',
              color: 'var(--brand-blue)',
              padding: '14px 28px',
              borderRadius: '12px',
              fontSize: '16px',
              fontWeight: 700,
              textDecoration: 'none',
              boxShadow: '0 4px 16px rgba(251,185,4,0.4)',
              transition: 'all 0.2s ease',
            }}
          >
            <MessageCircle size={18} />
            Sou Artista
          </Link>
          <Link
            to="/mapa"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(255,255,255,0.12)',
              border: '1px solid rgba(255,255,255,0.3)',
              color: 'white',
              padding: '14px 28px',
              borderRadius: '12px',
              fontSize: '16px',
              fontWeight: 600,
              textDecoration: 'none',
              transition: 'all 0.2s ease',
            }}
          >
            <Map size={18} />
            Explorar Mapa
          </Link>
        </div>

        {/* Scroll indicator */}
        <div
          style={{
            position: 'absolute',
            bottom: '32px',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '4px',
            opacity: 0.5,
          }}
        >
          <span style={{ color: 'white', fontSize: '11px', fontWeight: 500 }}>
            Saiba mais
          </span>
          <ChevronDown size={16} color="white" style={{ animation: 'typingDot 1.5s ease infinite' }} />
        </div>
      </section>

      {/* ============================================
          COMO FUNCIONA
          ============================================ */}
      <section
        style={{
          padding: 'clamp(60px, 10vw, 100px) 24px',
          maxWidth: '1100px',
          margin: '0 auto',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <div className="section-divider" style={{ margin: '0 auto 16px' }} />
          <h2 style={{ fontSize: 'clamp(24px, 4vw, 32px)', fontWeight: 700, color: 'var(--neutral-900)', letterSpacing: '-0.5px' }}>
            Como funciona
          </h2>
          <p style={{ color: 'var(--neutral-600)', fontSize: '16px', marginTop: '8px' }}>
            Três camadas. Uma revolução.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px',
          }}
        >
          {[
            {
              icon: <MessageCircle size={28} />,
              step: '01',
              title: 'Registro Acessível',
              text: 'Artista conversa com a IA no WhatsApp. Sem formulários, sem burocracia. Apenas conversa natural.',
              color: 'var(--brand-blue)',
              bgColor: 'var(--brand-blue-light)',
            },
            {
              icon: <Users size={28} />,
              step: '02',
              title: 'Validação Comunitária',
              text: 'Professores, produtores e comunidade validam o artista. Inteligência coletiva territorial.',
              color: '#9333ea',
              bgColor: '#f3e8ff',
            },
            {
              icon: <Map size={28} />,
              step: '03',
              title: 'Descoberta pelo SESC',
              text: 'Artista aparece no Mapa Vivo com validações reais. SESC encontra, contacta e programa.',
              color: 'var(--alert-green)',
              bgColor: 'var(--alert-green-light)',
            },
          ].map((item, i) => (
            <div
              key={i}
              style={{
                background: 'white',
                borderRadius: 'var(--radius-lg)',
                padding: '32px 28px',
                border: '1px solid var(--neutral-200)',
                transition: 'all 0.2s ease',
                cursor: 'default',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    background: item.bgColor,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: item.color,
                  }}
                >
                  {item.icon}
                </div>
                <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--neutral-400)' }}>
                  PASSO {item.step}
                </span>
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px', color: 'var(--neutral-900)' }}>
                {item.title}
              </h3>
              <p style={{ fontSize: '14px', color: 'var(--neutral-600)', lineHeight: 1.6 }}>
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================
          IMPACTO — NÚMEROS
          ============================================ */}
      <section
        style={{
          background: 'var(--neutral-100)',
          padding: 'clamp(48px, 8vw, 80px) 24px',
        }}
      >
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
              gap: '16px',
              textAlign: 'center',
            }}
          >
            {[
              { value: `${STATS.totalArtists}+`, label: 'Artistas mapeados', icon: <Star size={20} /> },
              { value: `${STATS.totalValidations}+`, label: 'Validações comunitárias', icon: <Shield size={20} /> },
              { value: `${STATS.totalCities}`, label: 'Cidades ativas', icon: <MapPin size={20} /> },
              { value: `${STATS.criticalAlerts}`, label: 'Tradições em risco', icon: <AlertTriangle size={20} /> },
            ].map((stat, i) => (
              <div key={i} style={{ padding: '24px 16px' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    marginBottom: '8px',
                    color: 'var(--brand-yellow)',
                  }}
                >
                  {stat.icon}
                </div>
                <div
                  style={{
                    fontSize: 'clamp(28px, 5vw, 36px)',
                    fontWeight: 800,
                    color: 'var(--brand-blue)',
                    letterSpacing: '-1px',
                  }}
                >
                  {stat.value}
                </div>
                <div style={{ fontSize: '13px', color: 'var(--neutral-600)', marginTop: '4px' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          CORDEL — SEÇÃO EMOCIONAL
          ============================================ */}
      <section
        style={{
          padding: 'clamp(60px, 10vw, 100px) 24px',
          maxWidth: '700px',
          margin: '0 auto',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            background: 'var(--brand-yellow-light)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 24px',
            fontSize: '24px',
          }}
        >
          🎭
        </div>
        <blockquote
          style={{
            fontSize: 'clamp(18px, 3vw, 22px)',
            fontWeight: 400,
            color: 'var(--neutral-700)',
            lineHeight: 1.8,
            fontStyle: 'italic',
            borderLeft: '4px solid var(--brand-yellow)',
            paddingLeft: '24px',
            textAlign: 'left',
            margin: '0 auto 32px',
          }}
        >
          "Muita arte existe viva
          <br />
          nas ruas do meu lugar,
          <br />
          mas por falta de caminho,
          <br />
          ninguém consegue enxergar."
        </blockquote>
        <p style={{ fontSize: '14px', color: 'var(--neutral-600)' }}>
          Não é falta de talento. É falta de quem escute.
        </p>
      </section>

      {/* ============================================
          PULSO CULTURAL TEASER
          ============================================ */}
      <section
        style={{
          background: 'var(--brand-blue)',
          padding: 'clamp(48px, 8vw, 80px) 24px',
        }}
      >
        <div
          style={{
            maxWidth: '800px',
            margin: '0 auto',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(220, 38, 38, 0.15)',
              border: '1px solid rgba(220, 38, 38, 0.3)',
              borderRadius: '100px',
              padding: '6px 16px',
              marginBottom: '24px',
            }}
          >
            <AlertTriangle size={14} color="#fca5a5" />
            <span style={{ color: '#fca5a5', fontSize: '13px', fontWeight: 600 }}>
              Alerta Pulso Cultural
            </span>
          </div>
          <h2
            style={{
              color: 'white',
              fontSize: 'clamp(22px, 4vw, 30px)',
              fontWeight: 700,
              marginBottom: '16px',
              letterSpacing: '-0.5px',
            }}
          >
            Mamulengo tinha 12 grupos em 2019.
            <br />
            <span style={{ color: 'var(--brand-yellow)' }}>Hoje restam 3.</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '16px', maxWidth: '500px', margin: '0 auto 32px', lineHeight: 1.6 }}>
            O Pulso Cultural monitora a saúde de tradições em tempo real.
            Porque preservar cultura é agir antes que seja tarde.
          </p>
          <Link
            to="/pulso"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'var(--brand-yellow)',
              color: 'var(--brand-blue)',
              padding: '12px 24px',
              borderRadius: '10px',
              fontSize: '14px',
              fontWeight: 700,
              textDecoration: 'none',
            }}
          >
            Ver Pulso Cultural <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* ============================================
          CTA FINAL
          ============================================ */}
      <section style={{ padding: 'clamp(60px, 10vw, 100px) 24px', textAlign: 'center' }}>
        <h2
          style={{
            fontSize: 'clamp(22px, 4vw, 30px)',
            fontWeight: 700,
            color: 'var(--neutral-900)',
            letterSpacing: '-0.5px',
            marginBottom: '12px',
          }}
        >
          A cultura do seu território merece ser vista.
        </h2>
        <p style={{ color: 'var(--neutral-600)', fontSize: '16px', maxWidth: '500px', margin: '0 auto 32px' }}>
          Cadastre-se, valide artistas da sua comunidade, ou explore o mapa cultural de Pernambuco.
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link
            to="/cadastrar"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'var(--brand-blue)',
              color: 'white',
              padding: '14px 28px',
              borderRadius: '12px',
              fontSize: '16px',
              fontWeight: 700,
              textDecoration: 'none',
            }}
          >
            <MessageCircle size={18} />
            Cadastrar Artista
          </Link>
          <Link
            to="/dashboard"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'white',
              color: 'var(--brand-blue)',
              padding: '14px 28px',
              borderRadius: '12px',
              fontSize: '16px',
              fontWeight: 600,
              textDecoration: 'none',
              border: '2px solid var(--brand-blue)',
            }}
          >
            Acesso SESC
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
