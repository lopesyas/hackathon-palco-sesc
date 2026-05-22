import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { cordelPatternSvg, cordelSunPath } from '../utils/cordelPattern';
import { useEffect, useState } from 'react';
import L from 'leaflet';
import { ARTISTS } from '../data/mockData';

// Custom icon creator
function createIcon(category) {
  const isAlert = category === 'alerta';
  const outerColor = isAlert ? 'var(--text-muted)' : 'var(--text-main)';
  const innerColor = isAlert ? 'var(--color-alert)' : 'var(--color-primary)';

  const svgStr = `
    <svg width="28" height="38" viewBox="0 0 28 38" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 38L3.5 22C1.5 19 0 15.5 0 12C0 4.3 6.3 -2 14 -2C21.7 -2 28 4.3 28 12C28 15.5 26.5 19 24.5 22L14 38Z" fill="${outerColor}"/>
      <g transform="translate(2, 0)">
        ${cordelSunPath(innerColor)}
      </g>
    </svg>
  `;

  return L.divIcon({
    className: '',
    html: svgStr,
    iconSize: [28, 38],
    iconAnchor: [14, 38],
  });
}

export default function LandingPage() {
  const [map, setMap] = useState(null);

  useEffect(() => {
    if (map) {
      setTimeout(() => {
        map.invalidateSize();
      }, 100);
    }
  }, [map]);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#FFFDF7', display: 'flex', flexDirection: 'column' }}>
      
      {/* NAVBAR */}
      <div
        style={{
          background: '#1B4FA8',
          height: '72px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0 32px',
          borderBottom: '3px solid #F5A623',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
        }}
      >
        <Link to="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
          <div
            style={{
              background: '#FFFFFF',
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
              src="/logo.jpeg" 
              alt="Palco Aberto" 
              style={{ height: '40px', width: 'auto', objectFit: 'contain' }} 
            />
          </div>
        </Link>
        <Link
          to="/inicio"
          style={{
            padding: '10px 20px',
            background: '#F5A623',
            color: '#0D1B3E',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            fontWeight: 700,
            fontSize: '13px',
            border: 'none',
            borderRadius: '4px',
            boxShadow: '3px 3px 0 #C47E10',
            textDecoration: 'none',
            fontFamily: 'var(--font)',
          }}
        >
          Entrar
        </Link>
      </div>

      {/* HERO */}
      <div
        style={{
          background: '#1B4FA8',
          padding: '64px 64px',
          display: 'flex',
          justifyContent: 'flex-end',
          alignItems: 'center',
        }}
      >
        <h1
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '52px',
            fontWeight: 700,
            color: '#FFFFFF',
            maxWidth: '800px',
            lineHeight: 1.15,
            textAlign: 'right',
            margin: 0,
          }}
        >
          Você nunca esteve tão perto<br/>
          <span style={{ color: '#F5A623', fontWeight: 400 }}>da cultura do seu território.</span>
        </h1>
      </div>

      {/* FAIXA DECORATIVA */}
      <div 
        style={{
          height: '60px',
          width: '100%',
          backgroundImage: `url("${cordelPatternSvg}")`,
          backgroundRepeat: 'repeat-x',
          backgroundSize: 'auto 100%',
          opacity: 0.05,
          pointerEvents: 'none',
          backgroundColor: '#1B4FA8',
        }}
      />

      {/* CONTENT AREA */}
      <div style={{ padding: '0 64px 64px 64px', backgroundColor: '#FFFDF7', flex: 1 }}>
        
        {/* MAP CONTAINER */}
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            width: '100%',
            height: '500px',
            background: '#e8e0d4',
            overflow: 'hidden',
            borderRadius: '4px',
            border: '1px solid #E8EDF5',
            boxShadow: '3px 3px 0 #D0D8EC',
            marginBottom: '32px',
            marginTop: '-30px', /* slight overlap with the decorative strip */
          }}
        >
          {/* Floating badge */}
          <div
            style={{
              position: 'absolute',
              top: '20px',
              left: '20px',
              background: '#FFFFFF',
              padding: '8px 16px',
              borderRadius: '4px',
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '0.1em',
              fontFamily: 'var(--font)',
              textTransform: 'uppercase',
              color: 'var(--color-primary)',
              zIndex: 1000,
              border: '1px solid #E8EDF5',
              boxShadow: '3px 3px 0 #D0D8EC',
            }}
          >
            Pernambuco · {ARTISTS.length} Pontos
          </div>

          <MapContainer
            center={[-8.28, -35.97]}
            zoom={8}
            style={{ width: '100%', height: '100%', zIndex: 1 }}
            zoomControl={false}
            ref={setMap}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
              url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
            />
            {ARTISTS.map((artist) => (
              <Marker
                key={artist.id}
                position={[artist.lat, artist.lng]}
                icon={createIcon(artist.category)}
              />
            ))}
          </MapContainer>
        </div>

        {/* CARDS DE REGIÃO */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '24px',
          }}
        >
          {[
            { title: 'AGRESTE', value: '21 artistas', accent: '#1B4FA8' },
            { title: 'SERTÃO', value: '14 artistas', accent: '#F5A623' },
            { title: 'MATA', value: '9 artistas', accent: '#1B4FA8' },
            { title: 'ALERTA', value: '1 movimentação', accent: '#D93025' },
          ].map((card, idx) => (
            <div
              key={idx}
              style={{
                borderTop: `3px solid ${card.accent}`,
                borderLeft: '1px solid #E8EDF5',
                borderRight: '1px solid #E8EDF5',
                borderBottom: '1px solid #E8EDF5',
                borderTopLeftRadius: 0,
                borderTopRightRadius: 0,
                borderBottomLeftRadius: '4px',
                borderBottomRightRadius: '4px',
                padding: '20px 24px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                background: '#FFFFFF',
                boxShadow: '3px 3px 0 #D0D8EC',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  marginBottom: '12px',
                }}
              >
                <div
                  style={{
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    backgroundColor: card.accent,
                  }}
                />
                <span
                  style={{
                    fontFamily: 'var(--font)',
                    fontSize: '11px',
                    fontWeight: 700,
                    color: '#6B7A99',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                  }}
                >
                  {card.title}
                </span>
              </div>
              <div
                style={{
                  fontSize: '22px',
                  fontWeight: 700,
                  color: '#0D1B3E',
                  fontFamily: 'var(--font-serif)',
                }}
              >
                {card.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
