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
        background: 'var(--neutral-50)',
      }}
    >
      {/* Top Bar */}
      <div
        style={{
          background: 'white',
          borderBottom: '1px solid var(--neutral-200)',
          padding: '12px 16px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          flexShrink: 0,
        }}
      >
        <Link
          to="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '36px',
            height: '36px',
            borderRadius: '10px',
            background: 'var(--neutral-100)',
            color: 'var(--neutral-700)',
            textDecoration: 'none',
          }}
        >
          <ArrowLeft size={18} />
        </Link>

        {/* Avatar */}
        <div
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '12px',
            background: 'var(--brand-blue)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <MapPin size={20} color="white" />
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--neutral-900)' }}>
            Mapa Vivo
          </div>
          <div style={{ fontSize: '12px', color: 'var(--alert-green)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--alert-green)' }} />
            Online
          </div>
        </div>

        {/* Progress */}
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '11px', color: 'var(--neutral-400)', fontWeight: 500 }}>
            {Math.round(progress)}%
          </div>
          <div
            style={{
              width: '60px',
              height: '4px',
              borderRadius: '2px',
              background: 'var(--neutral-200)',
              marginTop: '4px',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${progress}%`,
                background: 'var(--brand-yellow)',
                borderRadius: '2px',
                transition: 'width 0.5s ease',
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
          padding: '20px 16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        {messages.map((msg, i) => (
          <div
            key={i}
            className="chat-bubble"
            style={{
              display: 'flex',
              justifyContent: msg.from === 'user' ? 'flex-end' : 'flex-start',
              animationDelay: `${i * 0.05}s`,
            }}
          >
            <div
              style={{
                maxWidth: '85%',
                padding: '12px 16px',
                borderRadius:
                  msg.from === 'user'
                    ? '16px 16px 4px 16px'
                    : '16px 16px 16px 4px',
                background: msg.from === 'user' ? 'var(--brand-blue)' : 'white',
                color: msg.from === 'user' ? 'white' : 'var(--neutral-900)',
                fontSize: '15px',
                lineHeight: 1.5,
                boxShadow: msg.from === 'user' ? 'none' : 'var(--shadow-sm)',
                border: msg.from === 'user' ? 'none' : '1px solid var(--neutral-200)',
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
                background: 'white',
                borderRadius: '16px 16px 16px 4px',
                padding: '14px 20px',
                boxShadow: 'var(--shadow-sm)',
                border: '1px solid var(--neutral-200)',
                display: 'flex',
                gap: '5px',
                alignItems: 'center',
              }}
            >
              <div className="typing-dot" style={{ width: '7px', height: '7px', borderRadius: '50%', background: 'var(--neutral-400)' }} />
              <div className="typing-dot" style={{ width: '7px', height: '7px', borderRadius: '50%', background: 'var(--neutral-400)' }} />
              <div className="typing-dot" style={{ width: '7px', height: '7px', borderRadius: '50%', background: 'var(--neutral-400)' }} />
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
              gap: '8px',
              padding: '4px 0',
            }}
          >
            {step.options.map((opt) => (
              <button
                key={opt}
                onClick={() => handleSend(opt)}
                style={{
                  padding: '10px 18px',
                  borderRadius: '100px',
                  border: '2px solid var(--brand-blue)',
                  background: 'white',
                  color: 'var(--brand-blue)',
                  fontSize: '14px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                  fontFamily: 'var(--font)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'var(--brand-blue)';
                  e.currentTarget.style.color = 'white';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'white';
                  e.currentTarget.style.color = 'var(--brand-blue)';
                }}
              >
                {CATEGORIES.find((c) => c.label === opt)?.emoji || ''} {opt}
              </button>
            ))}
          </div>
        )}

        {/* Done state */}
        {isDone && (
          <div className="chat-bubble" style={{ display: 'flex', justifyContent: 'center', padding: '16px 0' }}>
            <button
              onClick={() => navigate('/mapa')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: 'var(--brand-yellow)',
                color: 'var(--brand-blue)',
                border: 'none',
                padding: '14px 28px',
                borderRadius: '12px',
                fontSize: '15px',
                fontWeight: 700,
                cursor: 'pointer',
                fontFamily: 'var(--font)',
                boxShadow: '0 4px 16px rgba(251,185,4,0.3)',
              }}
            >
              <MapPin size={18} />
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
            background: 'white',
            borderTop: '1px solid var(--neutral-200)',
            padding: '12px 16px',
            display: 'flex',
            gap: '8px',
            alignItems: 'center',
            flexShrink: 0,
          }}
        >
          <button
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              border: '1px solid var(--neutral-200)',
              background: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'var(--neutral-600)',
              flexShrink: 0,
            }}
            title="Gravar áudio"
          >
            <Mic size={18} />
          </button>
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={step.placeholder || 'Digite aqui...'}
            style={{
              flex: 1,
              padding: '11px 16px',
              borderRadius: '12px',
              border: '1px solid var(--neutral-200)',
              fontSize: '15px',
              outline: 'none',
              fontFamily: 'var(--font)',
              background: 'var(--neutral-50)',
            }}
          />
          <button
            onClick={() => handleSend(inputValue)}
            disabled={!inputValue.trim()}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              border: 'none',
              background: inputValue.trim() ? 'var(--brand-blue)' : 'var(--neutral-200)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: inputValue.trim() ? 'pointer' : 'default',
              color: 'white',
              flexShrink: 0,
              transition: 'background 0.15s ease',
            }}
          >
            <Send size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
