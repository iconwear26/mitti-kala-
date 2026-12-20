import { useState } from 'react';
import { RotateCw, Sparkles, ZoomIn, ZoomOut } from 'lucide-react';
import Pottery3DCanvas, { FINISH_OPTIONS, MODEL_OPTIONS } from './Pottery3DCanvas';

export default function Pottery3DShowcase({ lang }) {
  const [activeModel, setActiveModel] = useState('kettle');
  const [activeFinish, setActiveFinish] = useState('terracotta');
  const [autoRotate, setAutoRotate] = useState(true);
  const [zoom, setZoom] = useState(1);

  return (
    <section id="studio-3d" className="section-pad studio-3d-band">
      <div className="container">
        <div className="studio-3d-card">
          <div className="studio-3d-controls">
            <span className="hero-badge" style={{ background: 'rgba(232, 168, 100, 0.18)', color: '#f3b366' }}>
              <Sparkles size={14} />
              {lang === 'hi' ? 'इंटरैक्टिव 3D पॉटरी स्टूडियो' : 'Interactive 3D Pottery Studio'}
            </span>

            <h2 className="section-title" style={{ color: '#fff', marginTop: '0.35rem' }}>
              {lang === 'hi' ? 'हर कोण से मिट्टी की कारीगरी देखें (360° 3D)' : 'Inspect Craftsmanship in 360° 3D'}
            </h2>

            <p style={{ color: 'rgba(250,245,238,0.8)', marginTop: '0.65rem', fontSize: '0.95rem' }}>
              {lang === 'hi'
                ? 'उंगली या माउस से घुमाकर मॉडल को हर तरफ से देखें, ज़ूम करें और अपनी पसंद का मिट्टी फिनिश चुनें।'
                : 'Drag with your finger or mouse to spin each hand-thrown clay shape, zoom in, and switch kiln finishes live.'}
            </p>

            <div style={{ marginTop: '1.35rem' }}>
              <span className="studio-label">
                {lang === 'hi' ? '1. 3D मॉडल चुनें:' : '1. Select 3D Model:'}
              </span>
              <div className="studio-pill-row">
                {MODEL_OPTIONS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className={`studio-pill ${activeModel === m.id ? 'active' : ''}`}
                    onClick={() => setActiveModel(m.id)}
                  >
                    {m.label[lang]}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginTop: '1.1rem' }}>
              <span className="studio-label">
                {lang === 'hi' ? '2. मिट्टी फिनिश चुनें:' : '2. Choose Clay Finish:'}
              </span>
              <div className="studio-pill-row">
                {FINISH_OPTIONS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    className={`studio-pill ${activeFinish === f.id ? 'active' : ''}`}
                    onClick={() => setActiveFinish(f.id)}
                  >
                    <span
                      style={{
                        width: 12,
                        height: 12,
                        borderRadius: '50%',
                        background: f.color,
                        border: '1px solid rgba(255,255,255,0.5)',
                        display: 'inline-block',
                      }}
                    />
                    {f.label[lang]}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginTop: '1.2rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.6rem' }}>
              <button
                type="button"
                className="studio-pill"
                onClick={() => setAutoRotate((r) => !r)}
              >
                <RotateCw size={14} />
                {autoRotate
                  ? lang === 'hi'
                    ? 'ऑटो-रोटेट चालू'
                    : 'Auto-Spin: On'
                  : lang === 'hi'
                    ? 'ऑटो-रोटेट बंद'
                    : 'Auto-Spin: Paused'}
              </button>

              <button
                type="button"
                className="studio-pill"
                onClick={() => setZoom((z) => Math.min(1.45, +(z + 0.15).toFixed(2)))}
                aria-label="Zoom in"
              >
                <ZoomIn size={14} />
              </button>
              <button
                type="button"
                className="studio-pill"
                onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.15).toFixed(2)))}
                aria-label="Zoom out"
              >
                <ZoomOut size={14} />
              </button>
            </div>
          </div>

          <div className="studio-3d-viewport-wrap">
            <Pottery3DCanvas
              modelId={activeModel}
              finishId={activeFinish}
              autoRotate={autoRotate}
              zoom={zoom}
              height={360}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
