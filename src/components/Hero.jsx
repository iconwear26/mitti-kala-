import { useState } from 'react';
import { ArrowRight, Box, CheckCircle2, Move3d, Sparkles } from 'lucide-react';
import Pottery3DCanvas, { FINISH_OPTIONS, MODEL_OPTIONS } from './Pottery3DCanvas';

export default function Hero({ lang, t }) {
  const [heroModel, setHeroModel] = useState('kulhad');
  const [heroFinish, setHeroFinish] = useState('terracotta');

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
            <a href="#studio-3d" className="btn-secondary">
              <Box size={17} />
              {lang === 'hi' ? '3D स्टूडियो खोलें' : 'Full 3D Studio'}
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

        <div className="hero-3d-stage">
          <div className="hero-3d-topbar">
            <span className="hero-3d-live-pill">
              <Move3d size={14} />
              {lang === 'hi' ? 'लाइव 3D मॉडल • 360° घुमाएँ' : 'Interactive 3D • Drag 360°'}
            </span>
            <div className="hero-3d-swatches" aria-label="Clay finish selector">
              {FINISH_OPTIONS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  title={f.label[lang]}
                  onClick={() => setHeroFinish(f.id)}
                  className={`hero-swatch ${heroFinish === f.id ? 'active' : ''}`}
                  style={{ background: f.color }}
                />
              ))}
            </div>
          </div>

          <div className="hero-3d-canvas-box">
            <Pottery3DCanvas modelId={heroModel} finishId={heroFinish} height={330} />
          </div>

          <div className="hero-3d-switcher">
            {MODEL_OPTIONS.map((m) => (
              <button
                key={m.id}
                type="button"
                className={`hero-3d-chip ${heroModel === m.id ? 'active' : ''}`}
                onClick={() => setHeroModel(m.id)}
              >
                {m.label[lang]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
