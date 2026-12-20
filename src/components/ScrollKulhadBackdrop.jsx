import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const STORY_STEPS = [
  {
    range: [0.0, 0.27],
    title: { hi: 'मिट्टी की सोंधी खुशबू', en: 'PURE EARTHEN AROMA' },
    sub: { hi: '100% शुद्ध नदी की मिट्टी • हस्तनिर्मित कुल्हड़', en: 'Hand-Thrown Natural River Clay' },
  },
  {
    range: [0.24, 0.62],
    title: { hi: 'गरमा-गरम कुल्हड़ चाय', en: 'POURED FRESH IN CLAY' },
    sub: { hi: 'केतली से सीधे मिट्टी के कुल्हड़ में असली स्वाद', en: 'Real Terracotta Kettle & Kulhad Craft' },
  },
  {
    range: [0.58, 0.85],
    title: { hi: 'हर घूँट में देसी स्वाद', en: 'NATURALLY ALKALINE' },
    sub: { hi: 'बिना केमिकल • बिना पॉलिश • 100% प्राकृतिक', en: 'Zero Glaze • Zero Chemicals • Eco Safe' },
  },
  {
    range: [0.80, 1.01],
    title: { hi: 'सीधे कुम्हार के चाक से', en: 'DIRECT FROM ARTISANS' },
    sub: { hi: 'खुदरा व थोक सप्लाई • +91 93521 27022', en: 'Retail & Cafe Wholesale • +91 93521 27022' },
  },
];

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(edge0, edge1, x) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

export default function ScrollKulhadBackdrop({ lang }) {
  const webglRef = useRef(null);
  const fxCanvasRef = useRef(null);
  const smoothScrollRef = useRef(0);
  const targetScrollRef = useRef(0);
  const [scrollState, setScrollState] = useState(0);

  useEffect(() => {
    const updateTargetScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetScrollRef.current = clamp01(window.scrollY / maxScroll);
    };
    updateTargetScroll();
    window.addEventListener('scroll', updateTargetScroll, { passive: true });
    window.addEventListener('resize', updateTargetScroll);

    const mount = webglRef.current;
    const fxCanvas = fxCanvasRef.current;
    if (!mount || !fxCanvas) return undefined;

    const getSize = () => ({
      w: Math.max(320, window.innerWidth),
      h: Math.max(320, window.innerHeight),
    });

    const { w: initW, h: initH } = getSize();
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, initW / initH, 0.1, 50);
    camera.position.set(0, 0, 6.2);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return undefined;
    }
    renderer.setSize(initW, initH);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    mount.innerHTML = '';
    mount.appendChild(renderer.domElement);

    // Warm golden-hour studio lighting for real-photo 3D relief
    scene.add(new THREE.AmbientLight(0xfff5e8, 1.55));
    const sunKey = new THREE.DirectionalLight(0xffe7c8, 1.05);
    sunKey.position.set(3.5, 4.0, 4.2);
    scene.add(sunKey);
    const warmRim = new THREE.PointLight(0xff9b54, 0.9, 14);
    warmRim.position.set(-3.2, 2.0, 2.5);
    scene.add(warmRim);

    const loader = new THREE.TextureLoader();
    const kulhadTex = loader.load('/images/backdrop/real-kulhad.png');
    const kulhadDepth = loader.load('/images/backdrop/real-kulhad-depth.png');
    const kettleTex = loader.load('/images/backdrop/real-kettle.png');
    const kettleDepth = loader.load('/images/backdrop/real-kettle-depth.png');

    kulhadTex.colorSpace = THREE.SRGBColorSpace;
    kettleTex.colorSpace = THREE.SRGBColorSpace;

    // Real 3D Relief Kulhad Mesh (uses real photo + cylindrical depth displacement!)
    const kulhadMat = new THREE.MeshStandardMaterial({
      map: kulhadTex,
      emissiveMap: kulhadTex,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.42,
      displacementMap: kulhadDepth,
      displacementScale: 0.58,
      transparent: true,
      alphaTest: 0.08,
      roughness: 0.85,
      metalness: 0.02,
      side: THREE.DoubleSide,
    });
    const kulhadGeo = new THREE.PlaneGeometry(2.35, 2.65, 72, 72);
    const kulhadMesh = new THREE.Mesh(kulhadGeo, kulhadMat);
    scene.add(kulhadMesh);

    // Real 3D Relief Clay Tea Kettle Mesh (swoops in to pour hot masala chai on scroll!)
    const kettleMat = new THREE.MeshStandardMaterial({
      map: kettleTex,
      emissiveMap: kettleTex,
      emissive: new THREE.Color(0xffffff),
      emissiveIntensity: 0.42,
      displacementMap: kettleDepth,
      displacementScale: 0.46,
      transparent: true,
      alphaTest: 0.08,
      roughness: 0.82,
      metalness: 0.03,
      opacity: 0,
      side: THREE.DoubleSide,
    });
    const kettleGeo = new THREE.PlaneGeometry(2.65, 1.95, 64, 64);
    const kettleMesh = new THREE.Mesh(kettleGeo, kettleMat);
    scene.add(kettleMesh);

    // Floating warm terracotta kiln dust / golden motes in 3D depth
    const particleCount = 48;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      pPositions[i * 3] = (Math.random() - 0.5) * 9.5;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 6.5;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 3.5;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xd98a4e,
      size: 0.048,
      transparent: true,
      opacity: 0.45,
    });
    const dustPoints = new THREE.Points(pGeo, pMat);
    scene.add(dustPoints);

    // 2D FX Canvas setup for photorealistic pouring masala chai stream, froth & rising steam
    const fxCtx = fxCanvas.getContext('2d');
    const resizeFx = () => {
      const { w, h } = getSize();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      fxCanvas.width = w * dpr;
      fxCanvas.height = h * dpr;
      fxCanvas.style.width = `${w}px`;
      fxCanvas.style.height = `${h}px`;
      fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    resizeFx();
    window.addEventListener('resize', resizeFx);

    // Pre-seed organic steam puffs & chai splash droplets
    const steamPuffs = Array.from({ length: 24 }, (_, idx) => ({
      offset: idx / 24,
      drift: (Math.random() - 0.5) * 38,
      size: 16 + Math.random() * 26,
      speed: 0.22 + Math.random() * 0.16,
    }));

    const droplets = Array.from({ length: 14 }, (_, idx) => ({
      phase: idx / 14,
      spread: (Math.random() - 0.5) * 26,
    }));

    const projectToScreen = (vec3) => {
      const { w, h } = getSize();
      const v = vec3.clone().project(camera);
      return {
        x: (v.x * 0.5 + 0.5) * w,
        y: (-v.y * 0.5 + 0.5) * h,
      };
    };

    let lastReactTick = 0;
    let frameId;
    const clockStart = performance.now();

    const animate = (now) => {
      frameId = requestAnimationFrame(animate);
      const tSec = (now - clockStart) * 0.001;
      const { w, h } = getSize();
      const isMobile = w < 768;

      // Smoothly scrub scroll timeline like a 60fps video
      smoothScrollRef.current += (targetScrollRef.current - smoothScrollRef.current) * 0.085;
      const s = smoothScrollRef.current;

      if (now - lastReactTick > 70) {
        lastReactTick = now;
        setScrollState((prev) => (Math.abs(prev - s) > 0.005 ? s : prev));
      }

      // --- 1. Choreograph Real 3D Kulhad across full-page scroll ---
      const baseScale = isMobile ? 0.88 : 1.15;
      const heroX = isMobile ? 0.25 : 1.45;
      const midX = isMobile ? 0.0 : -0.35;
      const endX = isMobile ? 0.15 : 1.1;

      const phase1 = smoothstep(0.0, 0.35, s);
      const phase2 = smoothstep(0.35, 0.78, s);
      const kx = THREE.MathUtils.lerp(THREE.MathUtils.lerp(heroX, midX, phase1), endX, phase2);
      const ky = Math.sin(s * Math.PI * 2) * 0.18 - 0.12;
      const kz = Math.sin(s * Math.PI) * 0.65;

      kulhadMesh.position.set(kx, ky, kz);
      kulhadMesh.scale.setScalar(baseScale * (1 + Math.sin(s * Math.PI) * 0.14));
      // Dynamic 3D perspective tilt + continuous gentle sway (looks alive like a video!)
      kulhadMesh.rotation.y = Math.sin(s * Math.PI * 2.4 + tSec * 0.35) * 0.36;
      kulhadMesh.rotation.x = Math.cos(s * Math.PI * 1.5) * 0.11 - 0.05;
      kulhadMesh.rotation.z = Math.sin(s * Math.PI * 2) * 0.06;

      // --- 2. Choreograph Real 3D Tea Kettle entering & pouring chai (0.14 -> 0.68) ---
      const pourPresence = smoothstep(0.10, 0.24, s) * (1 - smoothstep(0.56, 0.72, s));
      const kettleTilt = smoothstep(0.18, 0.34, s) * (1 - smoothstep(0.52, 0.66, s));

      kettleMat.opacity = pourPresence;
      kettleMesh.visible = pourPresence > 0.01;
      kettleMesh.scale.setScalar(baseScale * 0.92);
      kettleMesh.position.set(
        kx + (isMobile ? 0.95 : 1.55) - kettleTilt * 0.22,
        ky + 1.48 - kettleTilt * 0.26,
        kz + 0.15
      );
      // Tilt spout toward Kulhad center
      kettleMesh.rotation.z = kettleTilt * 0.44;
      kettleMesh.rotation.y = -0.18 + Math.sin(tSec * 0.5) * 0.08;
      kettleMesh.rotation.x = 0.08;

      // Move sun rim light dynamically with scroll
      sunKey.position.x = 3.5 * Math.cos(s * Math.PI);
      warmRim.position.y = 2.2 - s * 2.4;

      dustPoints.rotation.y = tSec * 0.04 + s * 0.9;
      dustPoints.position.y = Math.sin(tSec * 0.3) * 0.12;

      renderer.render(scene, camera);

      // --- 3. Render Photorealistic Masala Chai Stream, Foam Pool & Rising Steam ---
      fxCtx.clearRect(0, 0, w, h);

      const kulhadMouthWorld = new THREE.Vector3(kx, ky + 0.92 * baseScale, kz + 0.25);
      const kulhadMouth = projectToScreen(kulhadMouthWorld);

      // Spout coordinates relative to tilted kettle
      const spoutWorld = new THREE.Vector3(
        kettleMesh.position.x - 1.05 * baseScale,
        kettleMesh.position.y - 0.18 * baseScale,
        kettleMesh.position.z + 0.25
      );
      const spoutPt = projectToScreen(spoutWorld);

      const streamIntensity = smoothstep(0.20, 0.30, s) * (1 - smoothstep(0.50, 0.62, s));
      const fillLevel = smoothstep(0.24, 0.65, s);

      // Draw warm masala chai pool & froth inside the Kulhad top opening
      if (fillLevel > 0.02) {
        const poolRx = (isMobile ? 48 : 66) * (1 + Math.sin(s * Math.PI) * 0.14);
        const poolRy = poolRx * 0.24;
        const poolY = kulhadMouth.y + (isMobile ? 6 : 10);

        fxCtx.save();
        fxCtx.globalAlpha = Math.min(0.92, fillLevel * 0.95);
        const chaiGrad = fxCtx.createRadialGradient(
          kulhadMouth.x,
          poolY,
          poolRx * 0.1,
          kulhadMouth.x,
          poolY,
          poolRx
        );
        chaiGrad.addColorStop(0, '#e3a56b');
        chaiGrad.addColorStop(0.65, '#c47b3f');
        chaiGrad.addColorStop(1, '#8c4b1f');

        fxCtx.fillStyle = chaiGrad;
        fxCtx.beginPath();
        fxCtx.ellipse(kulhadMouth.x, poolY, poolRx, poolRy, 0, 0, Math.PI * 2);
        fxCtx.fill();

        // Frothy milk-chai bubble highlight ring when pouring
        if (streamIntensity > 0.05) {
          const rippleR = ((tSec * 28) % (poolRx * 0.75)) + 6;
          fxCtx.strokeStyle = `rgba(255, 236, 209, ${0.48 * streamIntensity * (1 - rippleR / poolRx)})`;
          fxCtx.lineWidth = 2.2;
          fxCtx.beginPath();
          fxCtx.ellipse(kulhadMouth.x, poolY, rippleR, rippleR * 0.26, 0, 0, Math.PI * 2);
          fxCtx.stroke();
        }
        fxCtx.restore();
      }

      // Draw golden-caramel Masala Chai pouring stream from Kettle spout into Kulhad
      if (streamIntensity > 0.02) {
        const targetX = kulhadMouth.x;
        const targetY = kulhadMouth.y + (isMobile ? 6 : 10);
        const ctrlX = (spoutPt.x + targetX) * 0.48 - 18;
        const ctrlY = (spoutPt.y + targetY) * 0.44;

        fxCtx.save();
        fxCtx.globalAlpha = streamIntensity * 0.92;

        // Outer warm chai stream
        const streamGrad = fxCtx.createLinearGradient(spoutPt.x, spoutPt.y, targetX, targetY);
        streamGrad.addColorStop(0, '#d6904f');
        streamGrad.addColorStop(0.5, '#c27438');
        streamGrad.addColorStop(1, '#e7b17a');

        fxCtx.strokeStyle = streamGrad;
        fxCtx.lineWidth = (isMobile ? 8 : 11) * streamIntensity;
        fxCtx.lineCap = 'round';
        fxCtx.beginPath();
        fxCtx.moveTo(spoutPt.x, spoutPt.y);
        fxCtx.quadraticCurveTo(ctrlX, ctrlY, targetX, targetY);
        fxCtx.stroke();

        // Inner sunlit highlight shimmer on pouring tea stream
        fxCtx.strokeStyle = 'rgba(255, 238, 210, 0.55)';
        fxCtx.lineWidth = (isMobile ? 2.6 : 3.6) * streamIntensity;
        fxCtx.beginPath();
        fxCtx.moveTo(spoutPt.x - 1, spoutPt.y);
        fxCtx.quadraticCurveTo(ctrlX - 1, ctrlY, targetX - 1, targetY);
        fxCtx.stroke();

        // Animated chai droplets along stream
        droplets.forEach((d) => {
          const p = (d.phase + tSec * 1.45) % 1;
          const inv = 1 - p;
          const dx = inv * inv * spoutPt.x + 2 * inv * p * ctrlX + p * p * targetX + d.spread * p * 0.25;
          const dy = inv * inv * spoutPt.y + 2 * inv * p * ctrlY + p * p * targetY;
          fxCtx.fillStyle = 'rgba(246, 206, 155, 0.72)';
          fxCtx.beginPath();
          fxCtx.arc(dx, dy, 2.4, 0, Math.PI * 2);
          fxCtx.fill();
        });

        fxCtx.restore();
      }

      // Draw soft rising aromatic steam from hot kulhad (0.20 -> 1.0)
      const steamAlpha = smoothstep(0.20, 0.34, s);
      if (steamAlpha > 0.02) {
        fxCtx.save();
        steamPuffs.forEach((puff) => {
          const life = (puff.offset + tSec * puff.speed) % 1;
          const sx = kulhadMouth.x + Math.sin(tSec * 1.3 + puff.offset * 10) * 18 + puff.drift * life;
          const sy = kulhadMouth.y - 12 - life * (isMobile ? 120 : 175);
          const radius = puff.size * (0.65 + life * 1.15);
          const alpha = Math.sin(life * Math.PI) * 0.22 * steamAlpha;

          const sg = fxCtx.createRadialGradient(sx, sy, 2, sx, sy, radius);
          sg.addColorStop(0, `rgba(255, 250, 244, ${alpha})`);
          sg.addColorStop(1, 'rgba(255, 250, 244, 0)');
          fxCtx.fillStyle = sg;
          fxCtx.beginPath();
          fxCtx.arc(sx, sy, radius, 0, Math.PI * 2);
          fxCtx.fill();
        });
        fxCtx.restore();
      }
    };

    frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', updateTargetScroll);
      window.removeEventListener('resize', updateTargetScroll);
      window.removeEventListener('resize', resizeFx);
      kulhadGeo.dispose();
      kulhadMat.dispose();
      kulhadTex.dispose();
      kulhadDepth.dispose();
      kettleGeo.dispose();
      kettleMat.dispose();
      kettleTex.dispose();
      kettleDepth.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
    };
  }, []);

  // Determine active poetic scroll story words for the back panel
  const activeWordIndex = Math.max(
    0,
    STORY_STEPS.findIndex((st) => scrollState >= st.range[0] && scrollState <= st.range[1])
  );
  const currentStory = STORY_STEPS[activeWordIndex] || STORY_STEPS[0];

  return (
    <div className="scroll-3d-backpanel" aria-hidden="true">
      {/* Warm Sunlit Atmospheric Gradient Backdrop */}
      <div
        className="backpanel-atmosphere"
        style={{
          backgroundPosition: `${20 + scrollState * 60}% ${15 + scrollState * 50}%`,
        }}
      />

      {/* Scroll-Driven Poetic Story Typography across the Back Panel */}
      <div
        className="backpanel-story-words"
        style={{
          transform: `translate3d(${(0.5 - scrollState) * 32}px, ${-scrollState * 36}px, 0)`,
        }}
      >
        <div className="backpanel-word-title">{currentStory.title[lang]}</div>
        <div className="backpanel-word-sub">{currentStory.sub[lang]}</div>
      </div>

      {/* Real-Photo 3D WebGL Layer */}
      <div ref={webglRef} className="backpanel-webgl" />

      {/* Chai Pouring Stream, Froth & Volumetric Steam Canvas */}
      <canvas ref={fxCanvasRef} className="backpanel-fx-canvas" />
    </div>
  );
}
