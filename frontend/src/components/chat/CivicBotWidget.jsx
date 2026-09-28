import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  MessageSquareCode, 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  ArrowRight, 
  Globe, 
  Loader2,
  CheckCircle2
} from 'lucide-react';
import chatService from '../../services/chatService';

export default function CivicBotWidget({ defaultMunicipality = 'PMC' }) {
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'bot',
      text: `Hello! I am **Statitude CivicBot**. Ask me any question about Maharashtra government procedures (e.g. Birth Certificates, Gumasta licenses, Passports, or Trade licenses in Pune or Mumbai).`,
      timestamp: new Date().toISOString(),
      suggestions: [
        "How to apply for Birth Certificate in Pune?",
        "Documents required for Mumbai Gumasta License",
        "Step-by-step fresh Passport process in Maharashtra",
        "PCMC Trade license fees and timings"
      ]
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [language, setLanguage] = useState('en');
  const [loading, setLoading] = useState(false);
  const [botStatus, setBotStatus] = useState({ status: 'online' });
  const messagesEndRef = useRef(null);

  useEffect(() => {
    chatService.getChatStatus().then(setBotStatus);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async (textToSend) => {
    const text = (textToSend || inputText).trim();
    if (!text) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toISOString()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setLoading(true);

    try {
      const response = await chatService.sendMessage(text, language, defaultMunicipality);
      const botMsg = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: response.reply,
        matchedTask: response.matchedTask,
        suggestions: response.suggestions,
        timestamp: response.timestamp || new Date().toISOString()
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-err-${Date.now()}`,
          sender: 'bot',
          text: 'Sorry, I encountered a temporary connection issue. Please try again.',
          timestamp: new Date().toISOString()
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chat-window" style={{ height: '420px' }}>
      {/* Header */}
      <div className="chat-header" style={{ padding: '0.65rem 0.85rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'linear-gradient(135deg, #3b82f6, #10b981)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Bot size={16} color="white" />
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '5px' }}>
              Statitude CivicBot
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#10b981', display: 'inline-block' }} />
            </div>
            <span style={{ fontSize: '0.68rem', color: '#94a3b8' }}>
              NLU Maharashtra Bureaucracy Engine
            </span>
          </div>
        </div>

        {/* Language selector */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', background: 'rgba(255,255,255,0.1)', padding: '0.15rem 0.45rem', borderRadius: 'var(--radius-sm)' }}>
          <Globe size={12} color="#94a3b8" />
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            style={{ background: 'transparent', border: 'none', color: 'white', fontSize: '0.72rem', outline: 'none', cursor: 'pointer' }}
          >
            <option value="en" style={{ color: '#000' }}>English</option>
            <option value="hi" style={{ color: '#000' }}>हिन्दी (Hindi)</option>
            <option value="mr" style={{ color: '#000' }}>मराठी (Marathi)</option>
          </select>
        </div>
      </div>

      {/* Messages */}
      <div className="chat-messages" style={{ padding: '0.75rem', gap: '0.55rem' }}>
        {messages.map((msg) => (
          <div key={msg.id} style={{ display: 'flex', flexDirection: 'column', alignItems: msg.sender === 'user' ? 'flex-end' : 'flex-start' }}>
            <div className={`chat-bubble ${msg.sender === 'user' ? 'chat-bubble-user' : 'chat-bubble-bot'}`} style={{ padding: '0.5rem 0.75rem', fontSize: '0.8rem' }}>
              <div style={{ whiteSpace: 'pre-wrap' }}>
                {msg.text.split('**').map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : part))}
              </div>

              {/* Matched task deep-link card */}
              {msg.matchedTask && (
                <div style={{ marginTop: '0.55rem', padding: '0.55rem 0.75rem', background: '#FFFFFF', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)', boxShadow: 'var(--shadow-sm)' }}>
                  <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--primary-700)', textTransform: 'uppercase', marginBottom: '2px' }}>
                    {msg.matchedTask.municipality} · {msg.matchedTask.city}
                  </div>
                  <strong style={{ fontSize: '0.825rem', color: 'var(--text-main)', display: 'block', marginBottom: '3px' }}>
                    {msg.matchedTask.title}
                  </strong>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '6px' }}>
                    {msg.matchedTask.steps.length} steps · Est. Fee: ₹{msg.matchedTask.totalCost}
                  </div>
                  <Link to={`/tasks/${msg.matchedTask._id}`} className="btn btn-primary btn-sm" style={{ width: '100%', fontSize: '0.72rem', padding: '0.25rem 0.5rem' }}>
                    View Official Roadmap &amp; Graph <ArrowRight size={11} />
                  </Link>
                </div>
              )}
            </div>

            {/* Suggestions Chips */}
            {msg.suggestions && msg.suggestions.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.35rem', maxWidth: '85%' }}>
                {msg.suggestions.map((sug, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handleSend(sug)}
                    className="suggestion-pill"
                    style={{ fontSize: '0.7rem', padding: '0.2rem 0.55rem' }}
                  >
                    <Sparkles size={10} color="var(--primary-600)" /> {sug}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="chat-bubble chat-bubble-bot" style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '0.5rem 0.75rem' }}>
            <Loader2 size={14} style={{ animation: 'spin 1s linear infinite' }} />
            <span style={{ fontSize: '0.78rem' }}>CivicBot is checking Maharashtra statutory charters...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="chat-input-bar"
        style={{ padding: '0.5rem 0.65rem' }}
      >
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={language === 'mr' ? 'आपला प्रश्न इथे विचारा...' : language === 'hi' ? 'अपना प्रश्न यहाँ लिखें...' : 'Ask about any civic procedure, office timings, or documents...'}
          style={{ flex: 1, border: '1px solid var(--border-default)', borderRadius: 'var(--radius-full)', padding: '0.45rem 0.95rem', outline: 'none', fontSize: '0.825rem' }}
        />
        <button
          type="submit"
          disabled={!inputText.trim() || loading}
          className="btn btn-primary"
          style={{ borderRadius: 'var(--radius-full)', width: 34, height: 34, padding: 0 }}
        >
          <Send size={15} />
        </button>
      </form>
    </div>
  );
}
