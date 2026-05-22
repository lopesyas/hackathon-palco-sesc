import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Send, Mic, MapPin, Check } from 'lucide-react';
import { CHAT_STEPS, CATEGORIES } from '../data/mockData';

export default function ChatPage() {
  const navigate = useNavigate();
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const [currentStep, setCurrentStep] = useState(0);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [userData, setUserData] = useState({});
  const [isTyping, setIsTyping] = useState(false);
  const [isDone, setIsDone] = useState(false);

  const progress = Math.min(((currentStep) / (CHAT_STEPS.length - 1)) * 100, 100);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Initial greeting
  useEffect(() => {
    const step = CHAT_STEPS[0];
    setIsTyping(true);
    setTimeout(() => {
      setMessages([
        { from: 'system', text: step.systemMessage },
        { from: 'system', text: step.followUp },
      ]);
      setIsTyping(false);
    }, 1000);
  }, []);

  const processTemplate = (text, data) => {
    return text.replace(/\{(\w+)\}/g, (_, key) => data[key] || '');
  };

  const handleSend = (value) => {
    if (!value.trim()) return;

    const step = CHAT_STEPS[currentStep];

    // Add user message
    const newMessages = [...messages, { from: 'user', text: value }];
    setMessages(newMessages);
    setInputValue('');

    // Save data
    const newData = { ...userData, [step.field]: value };
    setUserData(newData);

    // Next step
    const nextStepIndex = currentStep + 1;
    if (nextStepIndex < CHAT_STEPS.length) {
      setIsTyping(true);
      setTimeout(() => {
        const nextStep = CHAT_STEPS[nextStepIndex];
        const msg = processTemplate(nextStep.systemMessage, newData);
        setMessages((prev) => [...prev, { from: 'system', text: msg }]);
        setIsTyping(false);
        setCurrentStep(nextStepIndex);

        if (nextStep.type === 'done') {
          setIsDone(true);
        }
      }, 800 + Math.random() * 600);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSend(inputValue);
    }
  };

  const step = CHAT_STEPS[currentStep];

  return (
    <div
      style={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#FFFDF7',
      }}
    >
      {/* Top Bar */}
      <div
        style={{
          borderBottom: '1px solid #E8EDF5',
          background: '#FFFFFF',
          padding: '16px 24px',
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          flexShrink: 0,
          zIndex: 10,
          boxShadow: '0 2px 4px rgba(0,0,0,0.02)',
        }}
      >
        <Link
          to="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '40px',
            height: '40px',
            borderRadius: '4px',
            background: '#FFFFFF',
            color: 'var(--color-primary)',
            textDecoration: 'none',
            border: '1px solid #E8EDF5',
            transition: 'transform 0.1s ease',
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
          <ArrowLeft size={20} />
        </Link>

        {/* Avatar */}
        <div
          style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            background: '#1B4FA8',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            border: '1px solid #10367A',
          }}
        >
          <MapPin size={24} color="white" />
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-main)', fontFamily: 'var(--font-serif)' }}>
            Assistente Mapa Vivo
          </div>
          <div style={{ fontSize: '13px', color: '#1B4FA8', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600 }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#F5A623' }} />
            Online
          </div>
        </div>

        {/* Progress */}
        <div style={{ textAlign: 'right', background: '#FFFFFF', padding: '8px 12px', borderRadius: '4px', border: '1px solid #E8EDF5', boxShadow: '3px 3px 0 #D0D8EC' }}>
          <div style={{ fontSize: '12px', color: 'var(--color-primary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            {Math.round(progress)}% Concluído
          </div>
          <div
            style={{
              width: '100px',
              height: '6px',
              borderRadius: '2px',
              background: '#E8EDF5',
              marginTop: '6px',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${progress}%`,
                background: '#F5A623',
                borderRadius: '2px',
                transition: 'width 0.2s ease',
              }}
            />
          </div>
        </div>
      </div>

      {/* Messages */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '24px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          maxWidth: '800px',
          margin: '0 auto',
          width: '100%',
        }}
      >
        {messages.map((msg, i) => (
          <div
            key={i}
            className="chat-bubble"
            style={{
              display: 'flex',
              justifyContent: msg.from === 'user' ? 'flex-end' : 'flex-start',
            }}
          >
            <div
              style={{
                maxWidth: '85%',
                padding: '16px 20px',
                borderRadius: '4px',
                background: msg.from === 'user' ? '#1B4FA8' : '#FFFFFF',
                color: msg.from === 'user' ? '#FFFFFF' : 'var(--text-main)',
                fontSize: '16px',
                lineHeight: 1.6,
                boxShadow: msg.from === 'user' ? '3px 3px 0 #10367A' : '3px 3px 0 #D0D8EC',
                border: msg.from === 'user' ? '1px solid #10367A' : '1px solid #E8EDF5',
              }}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {isTyping && (
          <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
            <div
              style={{
                background: '#FFFFFF',
                borderRadius: '4px',
                padding: '16px 20px',
                boxShadow: '3px 3px 0 #D0D8EC',
                border: '1px solid #E8EDF5',
                display: 'flex',
                gap: '6px',
                alignItems: 'center',
              }}
            >
              <div className="typing-dot" style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--color-primary)' }} />
              <div className="typing-dot" style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--color-primary)' }} />
              <div className="typing-dot" style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--color-primary)' }} />
            </div>
          </div>
        )}

        {/* Chips (option buttons) */}
        {!isTyping && step && step.type === 'chips' && !isDone && (
          <div
            className="chat-bubble"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '12px',
              padding: '8px 0',
              justifyContent: 'flex-end'
            }}
          >
            {step.options.map((opt) => (
              <button
                key={opt}
                onClick={() => handleSend(opt)}
                style={{
                  padding: '12px 24px',
                  borderRadius: '4px',
                  border: '1px solid #E8EDF5',
                  background: '#FFFFFF',
                  color: 'var(--color-primary)',
                  fontSize: '15px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'transform 0.1s ease',
                  fontFamily: 'var(--font)',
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
                {CATEGORIES.find((c) => c.label === opt)?.emoji || ''} {opt}
              </button>
            ))}
          </div>
        )}

        {/* Done state */}
        {isDone && (
          <div className="chat-bubble" style={{ display: 'flex', justifyContent: 'center', padding: '24px 0' }}>
            <button
              onClick={() => navigate('/mapa')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '12px',
                background: '#F5A623',
                color: '#0D1B3E',
                border: 'none',
                padding: '18px 36px',
                borderRadius: '4px',
                fontSize: '16px',
                fontWeight: 700,
                cursor: 'pointer',
                fontFamily: 'var(--font)',
                boxShadow: '3px 3px 0 #C47E10',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                transition: 'transform 0.1s ease'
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
              <MapPin size={20} />
              Ver meu perfil no Mapa
            </button>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Bar */}
      {!isDone && step && step.type === 'text' && (
        <div
          style={{
            borderTop: '1px solid #E8EDF5',
            background: '#FFFFFF',
            padding: '20px 24px',
            display: 'flex',
            gap: '12px',
            alignItems: 'center',
            flexShrink: 0,
            justifyContent: 'center',
            boxShadow: '0 -2px 4px rgba(0,0,0,0.02)',
          }}
        >
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', maxWidth: '800px', width: '100%' }}>
            <button
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '4px',
                border: '1px solid #E8EDF5',
                background: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: 'var(--color-primary)',
                flexShrink: 0,
                transition: 'transform 0.1s ease',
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
              title="Gravar áudio"
            >
              <Mic size={20} />
            </button>
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={step.placeholder || 'Digite sua resposta aqui...'}
              style={{
                flex: 1,
                padding: '16px 24px',
                borderRadius: '4px',
                border: '1px solid #E8EDF5',
                fontSize: '16px',
                outline: 'none',
                fontFamily: 'var(--font)',
                background: '#FFFFFF',
                boxShadow: 'inset 2px 2px 0 rgba(0,0,0,0.02)',
                color: 'var(--text-main)',
              }}
            />
            <button
              onClick={() => handleSend(inputValue)}
              disabled={!inputValue.trim()}
              style={{
                width: '56px',
                height: '56px',
                borderRadius: '4px',
                border: '1px solid #10367A',
                background: inputValue.trim() ? '#1B4FA8' : '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: inputValue.trim() ? 'pointer' : 'default',
                color: inputValue.trim() ? '#FFFFFF' : 'var(--neutral-400)',
                flexShrink: 0,
                transition: 'transform 0.1s ease',
                boxShadow: inputValue.trim() ? '3px 3px 0 #10367A' : '3px 3px 0 #D0D8EC',
              }}
              onMouseEnter={(e) => {
                if (inputValue.trim()) {
                  e.currentTarget.style.transform = 'translate(-2px, -2px)';
                  e.currentTarget.style.boxShadow = '5px 5px 0 #10367A';
                }
              }}
              onMouseLeave={(e) => {
                if (inputValue.trim()) {
                  e.currentTarget.style.transform = 'translate(0, 0)';
                  e.currentTarget.style.boxShadow = '3px 3px 0 #10367A';
                }
              }}
            >
              <Send size={24} style={{ marginLeft: inputValue.trim() ? '4px' : '0' }} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
