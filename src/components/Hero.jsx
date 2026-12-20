import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';

export default function Hero({ lang, t }) {
  return (
    <section id="top" className="hero-section">
      <div className="container hero-grid">
        <div>
          <span className="hero-badge">
            <Sparkles size={14} />
            {t.hero.badge}
          </span>

          <h1 className="hero-title">
            {t.hero.titleLine1} <br />
            <span>{t.hero.titleLine2}</span>
          </h1>

          <p className="hero-desc">{t.hero.description}</p>

          <div className="hero-ctas">
            <a href="#shop" className="btn-primary">
              {t.hero.ctaPrimary}
              <ArrowRight size={17} />
            </a>
            <a href="#bulk" className="btn-secondary">
              {t.hero.ctaSecondary}
            </a>
          </div>

          <div className="hero-trust-row">
            <span className="hero-trust-item">
              <CheckCircle2 size={16} />
              {t.hero.trust1}
            </span>
            <span className="hero-trust-item">
              <CheckCircle2 size={16} />
              {t.hero.trust2}
            </span>
            <span className="hero-trust-item">
              <CheckCircle2 size={16} />
              {t.hero.trust3}
            </span>
          </div>
        </div>

        <div className="hero-media-card">
          <img
            src="/images/hero-pottery.jpg"
            alt={
              lang === 'hi'
                ? 'कुम्हार की कार्यशाला में शुद्ध मिट्टी के कुल्हड़ और बर्तन'
                : 'Handcrafted natural terracotta kulhads and clay pots in artisan workshop'
            }
          />
          <div className="hero-floating-tag">
            <Sparkles size={15} />
            <span>{t.hero.sampleNotice}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
