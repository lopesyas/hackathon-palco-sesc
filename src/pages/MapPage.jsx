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
} from 'lucide-react';
import { ARTISTS, CATEGORIES } from '../data/mockData';

// Custom icon creator
function createIcon(category) {
  const cat = CATEGORIES.find((c) => c.id === category);
  const color = cat?.color || '#0d4484';
  const emoji = cat?.emoji || '🎭';

  return L.divIcon({
    className: '',
    html: `
      <div style="
        width:38px;height:38px;border-radius:50%;
        background:${color};border:3px solid white;
        box-shadow:0 2px 8px rgba(0,0,0,0.3);
        display:flex;align-items:center;justify-content:center;
        font-size:16px;cursor:pointer;
        position:relative;
      ">
        <div style="
          position:absolute;width:100%;height:100%;border-radius:50%;
          background:${color};opacity:0.3;
          animation:pinPulse 2.5s ease-out infinite;
        "></div>
        <span style="position:relative;z-index:1;">${emoji}</span>
      </div>
    `,
    iconSize: [38, 38],
    iconAnchor: [19, 19],
  });
}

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
    <div style={{ height: '100vh', width: '100vw', position: 'relative', overflow: 'hidden' }}>
      {/* Map */}
      <MapContainer
        center={center}
        zoom={zoom}
        style={{ height: '100%', width: '100%', zIndex: 1 }}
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

      {/* Top Bar Overlay */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          padding: '16px',
          display: 'flex',
          gap: '8px',
          alignItems: 'center',
        }}
      >
        {/* Back */}
        <Link
          to="/"
          style={{
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            background: 'white',
            boxShadow: 'var(--shadow-md)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--neutral-700)',
            textDecoration: 'none',
            flexShrink: 0,
          }}
        >
          <ArrowLeft size={18} />
        </Link>

        {/* Search */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            background: 'white',
            borderRadius: '12px',
            boxShadow: 'var(--shadow-md)',
            padding: '0 14px',
            height: '44px',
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
              padding: '0 10px',
              fontSize: '14px',
              fontFamily: 'var(--font)',
              background: 'transparent',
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

        {/* Filter toggle */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          style={{
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            background: showFilters ? 'var(--brand-blue)' : 'white',
            boxShadow: 'var(--shadow-md)',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: showFilters ? 'white' : 'var(--neutral-700)',
            flexShrink: 0,
          }}
        >
          <Filter size={18} />
        </button>
      </div>

      {/* Category Filters */}
      {showFilters && (
        <div
          style={{
            position: 'absolute',
            top: '72px',
            left: '16px',
            right: '16px',
            zIndex: 1000,
            background: 'white',
            borderRadius: '14px',
            boxShadow: 'var(--shadow-lg)',
            padding: '16px',
          }}
        >
          <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--neutral-600)', marginBottom: '10px' }}>
            Filtrar por linguagem
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {CATEGORIES.map((cat) => {
              const isActive = activeCategories.includes(cat.id);
              return (
                <button
                  key={cat.id}
                  onClick={() => toggleCategory(cat.id)}
                  style={{
                    padding: '7px 14px',
                    borderRadius: '100px',
                    border: `2px solid ${isActive ? cat.color : 'var(--neutral-200)'}`,
                    background: isActive ? cat.color : 'white',
                    color: isActive ? 'white' : 'var(--neutral-700)',
                    fontSize: '13px',
                    fontWeight: 500,
                    cursor: 'pointer',
                    fontFamily: 'var(--font)',
                    transition: 'all 0.15s ease',
                  }}
                >
                  {cat.emoji} {cat.label}
                </button>
              );
            })}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--neutral-400)', marginTop: '10px' }}>
            {filteredArtists.length} artista{filteredArtists.length !== 1 ? 's' : ''} encontrado{filteredArtists.length !== 1 ? 's' : ''}
          </div>
        </div>
      )}

      {/* Artist count badge */}
      <div
        style={{
          position: 'absolute',
          bottom: '24px',
          left: '16px',
          zIndex: 1000,
          background: 'white',
          borderRadius: '12px',
          boxShadow: 'var(--shadow-md)',
          padding: '10px 16px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '13px',
          fontWeight: 600,
          color: 'var(--neutral-700)',
        }}
      >
        <MapPin size={14} color="var(--brand-blue)" />
        {filteredArtists.length} artistas no mapa
      </div>

      {/* SESC button */}
      <Link
        to="/dashboard"
        style={{
          position: 'absolute',
          bottom: '24px',
          right: '16px',
          zIndex: 1000,
          background: 'var(--brand-blue)',
          borderRadius: '12px',
          boxShadow: 'var(--shadow-md)',
          padding: '10px 16px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '13px',
          fontWeight: 600,
          color: 'white',
          textDecoration: 'none',
        }}
      >
        Dashboard SESC <ExternalLink size={13} />
      </Link>

      {/* ============================================
          ARTIST SIDEBAR
          ============================================ */}
      {selectedArtist && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            bottom: 0,
            width: '100%',
            maxWidth: '400px',
            zIndex: 1001,
            background: 'white',
            boxShadow: '-4px 0 24px rgba(0,0,0,0.12)',
            overflowY: 'auto',
            animation: 'bubbleIn 0.3s ease',
          }}
        >
          {/* Close */}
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

          {/* Header color bar */}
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
            <span style={{ position: 'relative' }}>
              {CATEGORIES.find((c) => c.id === selectedArtist.category)?.emoji}
            </span>
          </div>

          {/* Content */}
          <div style={{ padding: '24px 20px' }}>
            {/* Category badge */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '4px 12px',
                borderRadius: '100px',
                background: CATEGORIES.find((c) => c.id === selectedArtist.category)?.color + '15',
                color: CATEGORIES.find((c) => c.id === selectedArtist.category)?.color,
                fontSize: '12px',
                fontWeight: 600,
                marginBottom: '12px',
              }}
            >
              {CATEGORIES.find((c) => c.id === selectedArtist.category)?.emoji}{' '}
              {CATEGORIES.find((c) => c.id === selectedArtist.category)?.label}
            </div>

            {/* Name */}
            <h2 style={{ fontSize: '22px', fontWeight: 700, color: 'var(--neutral-900)', marginBottom: '6px' }}>
              {selectedArtist.name}
            </h2>

            {/* Location & years */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '13px', color: 'var(--neutral-600)', marginBottom: '16px' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <MapPin size={13} /> {selectedArtist.city}, PE
              </span>
              <span>•</span>
              <span>{selectedArtist.yearsActive} anos atuando</span>
            </div>

            {/* Validations */}
            <div
              style={{
                background: 'var(--brand-yellow-light)',
                borderRadius: '12px',
                padding: '14px 16px',
                marginBottom: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <div style={{ display: 'flex', gap: '2px' }}>
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    size={16}
                    fill="var(--brand-yellow)"
                    color="var(--brand-yellow)"
                  />
                ))}
              </div>
              <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--brand-blue)' }}>
                {selectedArtist.validations} validações
              </span>
            </div>

            {/* Bio */}
            <p style={{ fontSize: '14px', color: 'var(--neutral-700)', lineHeight: 1.6, marginBottom: '20px' }}>
              {selectedArtist.bio}
            </p>

            {/* Next show */}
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

            {/* Validators */}
            <div style={{ marginBottom: '24px' }}>
              <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--neutral-600)', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Users size={14} /> Validado por
              </div>
              {selectedArtist.validators.map((v, i) => (
                <div
                  key={i}
                  style={{
                    padding: '10px 14px',
                    borderRadius: '10px',
                    border: '1px solid var(--neutral-200)',
                    marginBottom: '6px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <div
                      style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '8px',
                        background: 'var(--brand-blue-light)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--brand-blue)',
                        fontSize: '12px',
                        fontWeight: 700,
                      }}
                    >
                      {v.name.charAt(0)}
                    </div>
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--neutral-900)' }}>{v.name}</div>
                      <div style={{ fontSize: '11px', color: 'var(--neutral-400)' }}>{v.role}</div>
                    </div>
                  </div>
                  <p style={{ fontSize: '12px', color: 'var(--neutral-600)', lineHeight: 1.5, fontStyle: 'italic', margin: 0 }}>
                    "{v.text}"
                  </p>
                </div>
              ))}
            </div>

            {/* Actions */}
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
              <Link
                to={`/validar/${selectedArtist.id}`}
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  padding: '12px',
                  borderRadius: '12px',
                  background: 'var(--brand-blue)',
                  color: 'white',
                  fontSize: '14px',
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                <Star size={16} />
                Validar
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
