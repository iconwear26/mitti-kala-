import { useEffect, useRef, useState } from 'react';

const TOTAL_FRAMES = 64;

const STORY_STEPS = [
  {
    range: [0.0, 0.28],
    title: { hi: 'चाक से कुल्हड़ तक', en: 'FROM THE POTTER’S WHEEL' },
    sub: { hi: 'कुशल कारीगरों के हाथों से आकार लेती शुद्ध मिट्टी', en: 'Hand-Thrown Natural River Clay • Scroll to Watch' },
  },
  {
    range: [0.25, 0.56],
    title: { hi: 'मिट्टी की सोंधी खुशबू', en: 'SHAPED BY MASTER KUMHARS' },
    sub: { hi: 'बिना केमिकल • बिना पॉलिश • भट्टी में पकी मिट्टी', en: '100% Natural Kiln-Fired Terracotta' },
  },
  {
    range: [0.52, 0.82],
    title: { hi: 'गरमा-गरम कुल्हड़ चाय', en: 'STEAMING MASALA CHAI' },
    sub: { hi: 'असली भारतीय स्वाद और हर घूँट में देसी मिठास', en: 'Poured Fresh • Alkaline & Earthern Aroma' },
  },
  {
    range: [0.78, 1.01],
    title: { hi: 'हर घर और कैफे की पसंद', en: 'MITTIKALA • DIRECT SUPPLY' },
    sub: { hi: 'खुदरा व थोक ऑर्डर • कॉल / WhatsApp: +91 93521 27022', en: 'Pan-India Retail & Bulk • +91 93521 27022' },
  },
];

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

export default function ScrollKulhadBackdrop({ lang }) {
  const canvasRef = useRef(null);
  const smoothScrollRef = useRef(0);
  const targetScrollRef = useRef(0);
  const framesRef = useRef([]);
  const [scrollState, setScrollState] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');

    const updateTargetScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetScrollRef.current = clamp01(window.scrollY / maxScroll);
    };
    updateTargetScroll();
    window.addEventListener('scroll', updateTargetScroll, { passive: true });
    window.addEventListener('resize', updateTargetScroll);

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(320, window.innerWidth);
      const h = Math.max(320, window.innerHeight);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Preload frame 00 first, then load remaining 63 frames smoothly
    const loaded = new Array(TOTAL_FRAMES).fill(null);
    framesRef.current = loaded;

    const loadFrame = (idx) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = `/videos/story/frame_${String(idx).padStart(2, '0')}.webp`;
      img.onload = () => {
        loaded[idx] = img;
      };
    };

    loadFrame(0);
    for (let i = 1; i < TOTAL_FRAMES; i += 1) {
      loadFrame(i);
    }

    const drawCoverImage = (img, alpha, scaleBoost, panX) => {
      if (!img || !img.complete || img.naturalWidth === 0) return;
      const cw = window.innerWidth;
      const ch = window.innerHeight;
      const imgAspect = img.naturalWidth / img.naturalHeight;
      const boxAspect = cw / ch;

      let dw;
      let dh;
      if (boxAspect > imgAspect) {
        dw = cw * scaleBoost;
        dh = dw / imgAspect;
      } else {
        dh = ch * scaleBoost;
        dw = dh * imgAspect;
      }
      const dx = (cw - dw) / 2 + panX;
      const dy = (ch - dh) / 2;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, dx, dy, dw, dh);
      ctx.restore();
    };

    let lastReactTick = 0;
    let frameId;
    const startTime = performance.now();

    const render = (now) => {
      frameId = requestAnimationFrame(render);
      const tSec = (now - startTime) * 0.001;

      smoothScrollRef.current += (targetScrollRef.current - smoothScrollRef.current) * 0.1;
      const s = smoothScrollRef.current;

      if (now - lastReactTick > 75) {
        lastReactTick = now;
        setScrollState((prev) => (Math.abs(prev - s) > 0.004 ? s : prev));
      }

      const cw = window.innerWidth;
      const ch = window.innerHeight;
      ctx.clearRect(0, 0, cw, ch);

      const exactIdx = s * (TOTAL_FRAMES - 1);
      const idx0 = Math.min(TOTAL_FRAMES - 1, Math.floor(exactIdx));
      const idx1 = Math.min(TOTAL_FRAMES - 1, idx0 + 1);
      const blend = exactIdx - idx0;

      // Nearest ready frame fallback so scrubbing never blanks out while still streaming
      const findNearest = (target) => {
        if (loaded[target]) return loaded[target];
        for (let offset = 1; offset < TOTAL_FRAMES; offset += 1) {
          if (target - offset >= 0 && loaded[target - offset]) return loaded[target - offset];
          if (target + offset < TOTAL_FRAMES && loaded[target + offset]) return loaded[target + offset];
        }
        return null;
      };

      const img0 = findNearest(idx0);
      const img1 = findNearest(idx1);
      const subtleZoom = 1.04 + Math.sin(s * Math.PI) * 0.05 + Math.sin(tSec * 0.45) * 0.01;
      const subtlePan = Math.sin(s * Math.PI * 1.5) * -18;

      if (img0) {
        drawCoverImage(img0, 1, subtleZoom, subtlePan);
      }
      if (img1 && img1 !== img0 && blend > 0.02) {
        drawCoverImage(img1, blend, subtleZoom, subtlePan);
      }
    };

    frameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', updateTargetScroll);
      window.removeEventListener('resize', updateTargetScroll);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  const activeWordIndex = Math.max(
    0,
    STORY_STEPS.findIndex((st) => scrollState >= st.range[0] && scrollState <= st.range[1])
  );
  const currentStory = STORY_STEPS[activeWordIndex] || STORY_STEPS[0];

  return (
    <div className="scroll-3d-backpanel" aria-hidden="true">
      <canvas ref={canvasRef} className="backpanel-video-canvas" />

      {/* Warm Artisan Cream-Linen Scrim so foreground text stays super legible over real HD video */}
      <div className="backpanel-video-scrim" />

      {/* Scroll-Synchronized Editorial Story Typography */}
      <div
        className="backpanel-story-words"
        style={{
          transform: `translate3d(${(0.5 - scrollState) * 28}px, ${-scrollState * 30}px, 0)`,
        }}
      >
        <div className="backpanel-word-title">{currentStory.title[lang]}</div>
        <div className="backpanel-word-sub">{currentStory.sub[lang]}</div>
      </div>
    </div>
  );
}
