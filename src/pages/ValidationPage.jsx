import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Star,
  MapPin,
  CheckCircle2,
  Users,
  Heart,
  GraduationCap,
  Mic2,
  Home,
  UserCheck,
} from 'lucide-react';
import { ARTISTS, CATEGORIES } from '../data/mockData';

const RELATIONS = [
  { id: 'colega', label: 'Artista colega', icon: <Mic2 size={16} /> },
  { id: 'professor', label: 'Professor / Educador', icon: <GraduationCap size={16} /> },
  { id: 'produtor', label: 'Produtor cultural', icon: <Star size={16} /> },
  { id: 'comunidade', label: 'Membro da comunidade', icon: <Home size={16} /> },
  { id: 'familia', label: 'Conheço a família', icon: <Heart size={16} /> },
  { id: 'publico', label: 'Já assisti apresentação', icon: <Users size={16} /> },
];

export default function ValidationPage() {
  const { id } = useParams();
  const artist = ARTISTS.find((a) => a.id === Number(id));
  const [selectedRelation, setSelectedRelation] = useState(null);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!artist) {
    return (
      <div style={{ padding: '80px 24px', textAlign: 'center' }}>
        <p style={{ color: 'var(--neutral-600)' }}>Artista não encontrado.</p>
        <Link to="/mapa" style={{ color: 'var(--brand-blue)', marginTop: '16px', display: 'inline-block' }}>
          Voltar ao mapa
        </Link>
      </div>
    );
  }

  const cat = CATEGORIES.find((c) => c.id === artist.category);

  if (submitted) {
    return (
      <div
        style={{
          maxWidth: '480px',
          margin: '0 auto',
          padding: '60px 24px',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            width: '72px',
            height: '72px',
            borderRadius: '50%',
            background: 'var(--alert-green-light)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 24px',
          }}
        >
          <CheckCircle2 size={36} color="var(--alert-green)" />
        </div>
        <h2 style={{ fontSize: '22px', fontWeight: 700, color: 'var(--neutral-900)', marginBottom: '8px' }}>
          Validação registrada! 🎉
        </h2>
        <p style={{ fontSize: '15px', color: 'var(--neutral-600)', marginBottom: '8px', lineHeight: 1.6 }}>
          Sua validação para <strong>{artist.name}</strong> foi registrada com sucesso.
          Obrigado por fortalecer a cultura do nosso território.
        </p>
        <p style={{ fontSize: '13px', color: 'var(--neutral-400)', marginBottom: '32px' }}>
          Cada validação ajuda artistas a serem descobertos pelo SESC.
        </p>
        <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link
            to="/mapa"
            style={{
              padding: '12px 24px',
              borderRadius: '12px',
              background: 'var(--brand-blue)',
              color: 'white',
              fontWeight: 600,
              fontSize: '14px',
              textDecoration: 'none',
            }}
          >
            Voltar ao Mapa
          </Link>
          <Link
            to="/"
            style={{
              padding: '12px 24px',
              borderRadius: '12px',
              background: 'var(--neutral-100)',
              color: 'var(--neutral-700)',
              fontWeight: 600,
              fontSize: '14px',
              textDecoration: 'none',
            }}
          >
            Página Inicial
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '520px', margin: '0 auto', padding: '40px 24px 80px' }}>
      {/* Artist Card */}
      <div
        style={{
          background: 'white',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--neutral-200)',
          overflow: 'hidden',
          marginBottom: '32px',
        }}
      >
        {/* Color bar */}
        <div
          style={{
            height: '80px',
            background: cat?.color || 'var(--brand-blue)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '32px',
            position: 'relative',
          }}
        >
          <div style={{ opacity: 0.1, position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '16px 16px' }} />
          <span style={{ position: 'relative' }}>{cat?.emoji}</span>
        </div>
        <div style={{ padding: '20px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '3px 10px',
              borderRadius: '100px',
              background: cat?.color + '15',
              color: cat?.color,
              fontSize: '11px',
              fontWeight: 600,
              marginBottom: '10px',
            }}
          >
            {cat?.emoji} {cat?.label}
          </div>
          <h2 style={{ fontSize: '20px', fontWeight: 700, color: 'var(--neutral-900)', marginBottom: '6px' }}>
            {artist.name}
          </h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--neutral-600)' }}>
            <MapPin size={13} /> {artist.city} • {artist.yearsActive} anos atuando
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '10px' }}>
            <div style={{ display: 'flex', gap: '1px' }}>
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} size={14} fill="var(--brand-yellow)" color="var(--brand-yellow)" />
              ))}
            </div>
            <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--brand-blue)' }}>
              {artist.validations} validações
            </span>
          </div>
        </div>
      </div>

      {/* Validation Form */}
      <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--neutral-900)', marginBottom: '4px' }}>
        Você conhece {artist.name.split(' ')[0]}?
      </h3>
      <p style={{ fontSize: '14px', color: 'var(--neutral-600)', marginBottom: '20px' }}>
        Sua validação ajuda a fortalecer a reputação deste artista no território.
      </p>

      {/* Relation selection */}
      <div style={{ marginBottom: '20px' }}>
        <label style={{ fontSize: '13px', fontWeight: 600, color: 'var(--neutral-700)', display: 'block', marginBottom: '10px' }}>
          Qual sua relação com {artist.name.split(' ')[0]}?
        </label>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          {RELATIONS.map((rel) => {
            const isActive = selectedRelation === rel.id;
            return (
              <button
                key={rel.id}
                onClick={() => setSelectedRelation(rel.id)}
                style={{
                  padding: '12px',
                  borderRadius: '12px',
                  border: `2px solid ${isActive ? 'var(--brand-blue)' : 'var(--neutral-200)'}`,
                  background: isActive ? 'var(--brand-blue-light)' : 'white',
                  color: isActive ? 'var(--brand-blue)' : 'var(--neutral-700)',
                  fontSize: '13px',
                  fontWeight: 500,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  textAlign: 'left',
                  fontFamily: 'var(--font)',
                  transition: 'all 0.15s ease',
                }}
              >
                {rel.icon}
                {rel.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Comment */}
      <div style={{ marginBottom: '24px' }}>
        <label style={{ fontSize: '13px', fontWeight: 600, color: 'var(--neutral-700)', display: 'block', marginBottom: '8px' }}>
          Por que você valida este artista? <span style={{ fontWeight: 400, color: 'var(--neutral-400)' }}>(opcional)</span>
        </label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Ex: Conheço o trabalho dele há anos, apresenta na minha comunidade..."
          rows={3}
          style={{
            width: '100%',
            padding: '12px 14px',
            borderRadius: '12px',
            border: '1px solid var(--neutral-200)',
            fontSize: '14px',
            fontFamily: 'var(--font)',
            resize: 'vertical',
            outline: 'none',
            lineHeight: 1.5,
          }}
        />
      </div>

      {/* Submit */}
      <button
        onClick={() => setSubmitted(true)}
        disabled={!selectedRelation}
        style={{
          width: '100%',
          padding: '14px',
          borderRadius: '12px',
          border: 'none',
          background: selectedRelation ? 'var(--brand-blue)' : 'var(--neutral-200)',
          color: selectedRelation ? 'white' : 'var(--neutral-400)',
          fontSize: '16px',
          fontWeight: 700,
          cursor: selectedRelation ? 'pointer' : 'default',
          fontFamily: 'var(--font)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          transition: 'all 0.2s ease',
        }}
      >
        <UserCheck size={18} />
        Confirmar Validação
      </button>
    </div>
  );
}
