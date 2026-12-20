import { useEffect, useRef, useState } from 'react';
import { Bot, MessageCircle, Plus, Send, Sparkles, X } from 'lucide-react';
import { generateAssistantReply } from '../utils/aiAssistant';
import { STORE_CONFIG } from '../data/storeConfig';

export default function AiChatWidget({ lang, onAddToCart, onQuickView }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState(() => [
    {
      id: 'welcome',
      role: 'bot',
      text:
        lang === 'hi'
          ? `नमस्ते! मैं ${STORE_CONFIG.brandName.hi} AI असिस्टेंट हूँ। कुल्हड़ थोक रेट, मिट्टी के बर्तन, गमले या डिलीवरी के बारे में कुछ भी पूछें!`
          : `Namaste! I'm the ${STORE_CONFIG.brandName.en} AI Craft Assistant. Ask me about kullad bulk rates, clay cookware, planters, or orders!`,
      products: [],
    },
  ]);

  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, isTyping]);

  const quickPrompts =
    lang === 'hi'
      ? ['कुल्हड़ थोक रेट क्या है?', 'खाना पकाने की हांडी दिखाएँ', 'मिट्टी बर्तन कैसे साफ़ करें?', 'डिलीवरी व पेमेंट जानकारी']
      : ['Chai kullad bulk rates?', 'Best mitti cooking handi?', 'How to season clay pots?', 'Delivery & COD details'];

  const handleSend = (customText) => {
    const query = (customText ?? input).trim();
    if (!query) return;

    const userMsg = { id: `u-${Date.now()}`, role: 'user', text: query, products: [] };
    setMessages((prev) => [...prev, userMsg]);
    if (!customText) setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const reply = generateAssistantReply(query, lang);
      setMessages((prev) => [
        ...prev,
        { id: `b-${Date.now()}`, role: 'bot', text: reply.text, products: reply.products },
      ]);
      setIsTyping(false);
    }, 260);
  };

  return (
    <div className="ai-chat-root">
      {open && (
        <section className="ai-chat-window" aria-label="MittiKala AI Customer Assistant">
          <div className="ai-chat-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <div className="ai-avatar">
                <Bot size={18} />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.94rem', lineHeight: 1.2 }}>
                  {STORE_CONFIG.brandName[lang]} AI
                </div>
                <div style={{ fontSize: '0.73rem', opacity: 0.85, display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <span className="ai-online-dot" />
                  {lang === 'hi' ? 'ऑनलाइन • हिंदी व English' : 'Online • Replies in EN / हिंदी'}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close AI chat"
              style={{ color: '#fff', padding: '0.25rem' }}
            >
              <X size={18} />
            </button>
          </div>

          <div className="ai-chat-body" ref={scrollRef}>
            {messages.map((m) => (
              <div key={m.id} className={`ai-msg-wrap ${m.role}`}>
                <div className={`ai-msg-bubble ${m.role}`}>{m.text}</div>

                {m.products && m.products.length > 0 && (
                  <div className="ai-product-suggestions">
                    {m.products.map((prod) => (
                      <div className="ai-mini-card" key={prod.id}>
                        <img
                          src={prod.image}
                          alt={prod.name[lang]}
                          onClick={() => onQuickView(prod)}
                          style={{ cursor: 'pointer' }}
                        />
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div
                            onClick={() => onQuickView(prod)}
                            style={{
                              fontWeight: 600,
                              fontSize: '0.8rem',
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              cursor: 'pointer',
                            }}
                          >
                            {prod.name[lang]}
                          </div>
                          <div style={{ fontSize: '0.76rem', color: 'var(--clay-primary)', fontWeight: 700 }}>
                            ₹{prod.price}
                          </div>
                        </div>
                        <button
                          type="button"
                          className="ai-mini-add"
                          onClick={() => onAddToCart(prod, 1)}
                          title={lang === 'hi' ? 'बैग में जोड़ें' : 'Add to bag'}
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="ai-msg-wrap bot">
                <div className="ai-msg-bubble bot" style={{ opacity: 0.7 }}>
                  {lang === 'hi' ? 'जवाब लिख रहा हूँ...' : 'Thinking...'}
                </div>
              </div>
            )}

            <div className="ai-chip-row">
              {quickPrompts.map((q) => (
                <button
                  key={q}
                  type="button"
                  className="ai-chip-btn"
                  onClick={() => handleSend(q)}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          <form
            className="ai-chat-footer"
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={lang === 'hi' ? 'अपना सवाल पूछें...' : 'Ask about prices, items, bulk...'}
            />
            <button type="submit" className="ai-send-btn" aria-label="Send message">
              <Send size={16} />
            </button>
          </form>

          <a
            href={`https://wa.me/${STORE_CONFIG.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="ai-wa-strip"
          >
            <MessageCircle size={14} />
            <span>
              {lang === 'hi'
                ? `सीधे बात करें: ${STORE_CONFIG.phone}`
                : `Direct WhatsApp Support: ${STORE_CONFIG.phone}`}
            </span>
          </a>
        </section>
      )}

      <button
        type="button"
        className="ai-fab-btn"
        onClick={() => setOpen((o) => !o)}
        aria-label="Open AI Customer Chat"
      >
        {open ? <X size={20} /> : <Sparkles size={19} />}
        <span>{lang === 'hi' ? 'AI सहायता' : 'AI Chat'}</span>
      </button>
    </div>
  );
}
