import { useEffect, useRef, useState } from 'react';

const TOTAL_FRAMES = 64;

const STORY_STEPS = [
  {
    range: [0.0, 0.24],
    title: { hi: 'शुद्ध मिट्टी का कुल्हड़', en: 'EARTHEN CLAY KULHAD' },
    sub: {
      hi: 'असली पके कुल्हड़ • चाय डलते देखने के लिए नीचे स्क्रॉल करें',
      en: 'Natural Kiln-Fired Terracotta • Scroll to Pour Hot Chai',
    },
  },
  {
    range: [0.24, 0.56],
    title: { hi: 'गरमा-गरम चाय की धार', en: 'POURING STEAMING CHAI' },
    sub: {
      hi: 'ताज़ा मसाला चाय सीधे असली मिट्टी के कुल्हड़ में',
      en: 'Hot Masala Chai Flowing Straight Into Real Clay Kulhads',
    },
  },
  {
    range: [0.56, 0.82],
    title: { hi: 'सोंधी मिट्टी की खुशबू', en: 'DESI KULHAD AROMA' },
    sub: {
      hi: 'हर घूँट में मिट्टी की मिठास और पारंपरिक स्वाद',
      en: 'Warm Porous Clay Infuses Every Sip With Authentic Taste',
    },
  },
  {
    range: [0.82, 1.01],
    title: { hi: 'सीधे कारीगर से ऑर्डर', en: 'MITTIKALA • DIRECT SUPPLY' },
    sub: {
      hi: 'खुदरा व थोक सप्लाई • कॉल / WhatsApp: +91 93521 27022',
      en: 'Pan-India Retail & Bulk • +91 93521 27022',
    },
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

    let viewportW = Math.max(320, window.innerWidth);
    let viewportH = Math.max(320, window.innerHeight);

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const box = canvas.parentElement?.getBoundingClientRect();
      viewportW = Math.max(320, Math.round(box?.width || window.innerWidth));
      viewportH = Math.max(320, Math.round(box?.height || window.innerHeight));
      canvas.width = Math.round(viewportW * dpr);
      canvas.height = Math.round(viewportH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    const ro = typeof ResizeObserver !== 'undefined' && canvas.parentElement
      ? new ResizeObserver(resizeCanvas)
      : null;
    if (ro && canvas.parentElement) {
      ro.observe(canvas.parentElement);
    }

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
      const cw = viewportW;
      const ch = viewportH;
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

      const cw = viewportW;
      const ch = viewportH;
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
      if (ro) ro.disconnect();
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
