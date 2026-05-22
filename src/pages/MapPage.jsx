import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import {
  Search,
  X,
  MapPin,
  Star,
  Phone,
  Calendar,
  ChevronLeft,
  Filter,
  ArrowLeft,
  Users,
  ExternalLink,
  Mic,
  Tent,
  Music,
  Activity,
} from 'lucide-react';
import { ARTISTS, CATEGORIES } from '../data/mockData';

import { cordelSunPath } from '../utils/cordelPattern';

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

const categoryUiIcon = (id) => {
  switch (id) {
    case 'repente':
      return <Mic size={14} color="#1B4FA8" />;
    case 'mamulengo':
      return <Activity size={14} color="#1B4FA8" />;
    case 'circo':
      return <Tent size={14} color="#1B4FA8" />;
    case 'musica':
      return <Music size={14} color="#1B4FA8" />;
    default:
      return <Music size={14} color="#1B4FA8" />;
  }
};

export default function MapPage() {
  const [selectedArtist, setSelectedArtist] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategories, setActiveCategories] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  // Pernambuco center
  const center = [-8.28, -35.97];
  const zoom = 8;

  const filteredArtists = useMemo(() => {
    return ARTISTS.filter((artist) => {
      const matchesSearch =
        !searchQuery ||
        artist.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        artist.city.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        activeCategories.length === 0 || activeCategories.includes(artist.category);
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategories]);

  const toggleCategory = (id) => {
    setActiveCategories((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  return (
    <div style={{ minHeight: '100vh', background: '#FFFDF7' }}>


      <div style={{ padding: '32px 24px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '24px' }}>
          <div style={{ maxWidth: '640px' }}>
            <span style={{ display: 'inline-block', marginBottom: '12px', fontSize: '12px', fontWeight: 700, color: 'var(--color-secondary)', textTransform: 'uppercase', letterSpacing: '0.2em' }}>
              Palco Aberto
            </span>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '36px', fontWeight: 700, color: 'var(--text-main)', margin: 0, lineHeight: 1.05 }}>
              Mapa de artistas e territórios culturais
            </h1>
            <p style={{ marginTop: '16px', fontSize: '15px', lineHeight: 1.75, color: 'var(--color-text-light)', maxWidth: '560px' }}>
              Explore compromissos artísticos, linguagens culturais e presença regional em Pernambuco de forma clara, orgânica e conectada.
            </p>
          </div>
        </div>

        <div style={{ position: 'relative', background: 'var(--bg-surface)', borderRadius: '4px', border: '1.5px solid var(--color-border)', overflow: 'hidden', boxShadow: '4px 4px 0 #D0D8EC' }}>
          <div style={{ position: 'absolute', top: '18px', left: '18px', right: '18px', display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center', zIndex: 10 }}>
            <div
              style={{
                flex: '1 1 320px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                background: 'var(--bg-surface)',
                borderRadius: '4px',
                border: '1.5px solid var(--color-border)',
                padding: '10px 14px',
              }}
            >
              <Search size={16} color="var(--neutral-400)" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar artista ou cidade..."
                style={{
                  flex: 1,
                  border: 'none',
                  outline: 'none',
                  background: 'transparent',
                  fontSize: '14px',
                  fontFamily: 'var(--font)',
                }}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--neutral-400)', padding: '4px' }}
                >
                  <X size={14} />
                </button>
              )}
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '4px',
                background: showFilters ? 'var(--color-secondary)' : 'var(--bg-surface)',
                border: showFilters ? '1.5px solid var(--color-secondary)' : '1.5px solid var(--color-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: showFilters ? 'var(--text-inverse)' : 'var(--text-main)',
              }}
            >
              <Filter size={18} />
            </button>
          </div>

          {showFilters && (
            <div
              style={{
                position: 'absolute',
                top: '76px',
                left: '18px',
                right: '18px',
                zIndex: 10,
                background: 'var(--bg-surface)',
                borderRadius: '4px',
                border: '1.5px solid var(--color-border)',
                boxShadow: '4px 4px 0 var(--shadow-color)',
                padding: '16px',
              }}
            >
              <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-main)', marginBottom: '10px' }}>
                Filtrar por linguagem
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {CATEGORIES.map((cat) => {
                  const isActive = activeCategories.includes(cat.id);
                  return (
                    <button
                      key={cat.id}
                      onClick={() => toggleCategory(cat.id)}
                      style={{
                        padding: '8px 14px',
                        borderRadius: '100px',
                        border: `2px solid ${isActive ? cat.color : 'var(--neutral-200)'}`,
                        background: isActive ? cat.color : 'var(--bg-page)',
                        color: isActive ? 'white' : 'var(--text-main)',
                        fontSize: '13px',
                        fontWeight: 600,
                        cursor: 'pointer',
                        fontFamily: 'var(--font)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      {categoryUiIcon(cat.id)} {cat.label}
                    </button>
                  );
                })}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--neutral-500)', marginTop: '10px' }}>
                {filteredArtists.length} artista{filteredArtists.length !== 1 ? 's' : ''} encontrado{filteredArtists.length !== 1 ? 's' : ''}
              </div>
            </div>
          )}

          <MapContainer
            center={center}
            zoom={zoom}
            style={{ height: '640px', width: '100%' }}
            zoomControl={false}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
              url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
            />
            {filteredArtists.map((artist) => (
              <Marker
                key={artist.id}
                position={[artist.lat, artist.lng]}
                icon={createIcon(artist.category)}
                eventHandlers={{
                  click: () => setSelectedArtist(artist),
                }}
              />
            ))}
          </MapContainer>

          <div
            style={{
              position: 'absolute',
              bottom: '20px',
              left: '20px',
              zIndex: 10,
              background: 'var(--bg-surface)',
              borderRadius: '4px',
              border: '1.5px solid var(--color-border)',
              boxShadow: '4px 4px 0 var(--shadow-color)',
              padding: '10px 14px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '13px',
              fontWeight: 700,
              color: 'var(--text-main)',
            }}
          >
            <MapPin size={14} color="var(--color-primary)" />
            {filteredArtists.length} artistas no mapa
          </div>

          </div>
        </div>
      </div>

      {selectedArtist && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            right: 0,
            bottom: 0,
            width: '100%',
            maxWidth: '400px',
            zIndex: 1001,
            background: 'var(--bg-surface)',
            borderLeft: '1.5px solid var(--color-border)',
            boxShadow: '-4px 0 0 var(--color-border)',
            overflowY: 'auto',
            animation: 'bubbleIn 0.3s ease',
          }}
        >
          <button
            onClick={() => setSelectedArtist(null)}
            style={{
              position: 'absolute',
              top: '16px',
              left: '16px',
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              background: 'var(--neutral-100)',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 2,
              color: 'var(--neutral-700)',
            }}
          >
            <ChevronLeft size={18} />
          </button>

          <div
            style={{
              height: '140px',
              background: CATEGORIES.find((c) => c.id === selectedArtist.category)?.color || 'var(--brand-blue)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '48px',
              position: 'relative',
            }}
          >
            <div style={{ opacity: 0.15, position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {categoryUiIcon(selectedArtist.category)}
            </div>
          </div>

          <div style={{ padding: '24px 20px' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '4px 12px',
                borderRadius: '100px',
                background: CATEGORIES.find((c) => c.id === selectedArtist.category)?.color + '15',
                color: CATEGORIES.find((c) => c.id === selectedArtist.category)?.color,
                fontSize: '12px',
                fontWeight: 600,
                marginBottom: '12px',
              }}
            >
              {categoryUiIcon(selectedArtist.category)}
              {CATEGORIES.find((c) => c.id === selectedArtist.category)?.label}
            </div>

            <h2 style={{ fontSize: '22px', fontWeight: 700, color: 'var(--neutral-900)', marginBottom: '6px' }}>
              {selectedArtist.name}
            </h2>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '13px', color: 'var(--neutral-600)', marginBottom: '16px' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <MapPin size={13} /> {selectedArtist.city}, PE
              </span>
              <span>•</span>
              <span>{selectedArtist.yearsActive} anos atuando</span>
            </div>

            <p style={{ fontSize: '14px', color: 'var(--neutral-700)', lineHeight: 1.6, marginBottom: '20px' }}>
              {selectedArtist.bio}
            </p>

            <div
              style={{
                background: 'var(--neutral-100)',
                borderRadius: '12px',
                padding: '14px 16px',
                marginBottom: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
              }}
            >
              <Calendar size={16} color="var(--brand-blue)" />
              <div>
                <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--neutral-400)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  Próxima apresentação
                </div>
                <div style={{ fontSize: '13px', fontWeight: 500, color: 'var(--neutral-900)', marginTop: '2px' }}>
                  {selectedArtist.nextShow}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <a
                href={`https://wa.me/55${selectedArtist.phone.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  padding: '12px',
                  borderRadius: '12px',
                  background: 'var(--alert-green)',
                  color: 'white',
                  fontSize: '14px',
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                <Phone size={16} />
                Contato
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
