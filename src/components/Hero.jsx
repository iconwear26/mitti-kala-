import { ArrowDown, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';

export default function Hero({ lang, t }) {
  return (
    <section id="top" className="hero-section">
      <div className="container hero-open-grid">
        <div className="hero-copy-panel">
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

          <div className="hero-scroll-hint">
            <ArrowDown size={15} />
            <span>
              {lang === 'hi'
                ? 'नीचे स्क्रॉल करें — असली कुल्हड़ में गरमा-गरम चाय 3D में चलते देखें'
                : 'Scroll down — watch steaming chai pour into our real 3D Kulhad'}
            </span>
          </div>
        </div>

        {/* Open showcase window so the Real 3D Kulhad & Story Words shine clearly behind Hero */}
        <div className="hero-backdrop-spacer" aria-hidden="true" />
      </div>
    </section>
  );
}
