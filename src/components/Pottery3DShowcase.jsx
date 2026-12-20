import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCw, Sparkles } from 'lucide-react';

const MODEL_OPTIONS = [
  { id: 'kulhad', label: { en: '3D Designer Kulhad', hi: '3D डिज़ाइनर कुल्हड़' } },
  { id: 'handi', label: { en: '3D Mitti Handi', hi: '3D मिट्टी हांडी' } },
  { id: 'kettle', label: { en: '3D Tea Kettle', hi: '3D चाय केतली' } },
];

const FINISH_OPTIONS = [
  { id: 'terracotta', color: '#c45a33', rim: '#d97850', label: { en: 'Red Terracotta', hi: 'लाल टेराकोटा' } },
  { id: 'smoked', color: '#3b332e', rim: '#584b43', label: { en: 'Smoked Clay', hi: 'काली स्मोक्ड मिट्टी' } },
  { id: 'festive', color: '#b84a27', rim: '#d4a348', label: { en: 'Gold Rim', hi: 'गोल्ड बॉर्डर' } },
];

function createClayBumpTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const imgData = ctx.createImageData(size, size);
  for (let i = 0; i < imgData.data.length; i += 4) {
    const grain = 118 + Math.floor(Math.random() * 44);
    imgData.data[i] = grain;
    imgData.data[i + 1] = grain;
    imgData.data[i + 2] = grain;
    imgData.data[i + 3] = 255;
  }
  ctx.putImageData(imgData, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

function buildPotteryGroup(modelId, clayMat, rimMat) {
  const group = new THREE.Group();

  if (modelId === 'kulhad') {
    const points = [
      new THREE.Vector2(0.0, -0.95),
      new THREE.Vector2(0.42, -0.95),
      new THREE.Vector2(0.46, -0.82),
      new THREE.Vector2(0.56, -0.25),
      new THREE.Vector2(0.66, 0.35),
      new THREE.Vector2(0.69, 0.42),
      new THREE.Vector2(0.68, 0.62),
      new THREE.Vector2(0.75, 0.85),
      new THREE.Vector2(0.76, 0.94),
      new THREE.Vector2(0.7, 0.95),
      new THREE.Vector2(0.64, 0.7),
      new THREE.Vector2(0.4, -0.82),
      new THREE.Vector2(0.0, -0.82),
    ];
    const geo = new THREE.LatheGeometry(points, 48);
    const body = new THREE.Mesh(geo, clayMat);
    body.castShadow = true;
    group.add(body);

    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.69, 0.032, 16, 48), rimMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 0.56;
    group.add(collar);

    const topRim = new THREE.Mesh(new THREE.TorusGeometry(0.73, 0.028, 16, 48), rimMat);
    topRim.rotation.x = Math.PI / 2;
    topRim.position.y = 0.93;
    group.add(topRim);

    for (let i = 0; i < 16; i += 1) {
      const angle = (i / 16) * Math.PI * 2;
      const rib = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.016, 1.05, 8), clayMat);
      rib.position.set(Math.cos(angle) * 0.57, -0.18, Math.sin(angle) * 0.57);
      rib.rotation.z = Math.cos(angle) * -0.16;
      rib.rotation.x = Math.sin(angle) * 0.16;
      group.add(rib);
    }
  } else if (modelId === 'handi') {
    const bodyPts = [
      new THREE.Vector2(0.0, -0.78),
      new THREE.Vector2(0.46, -0.78),
      new THREE.Vector2(0.84, -0.45),
      new THREE.Vector2(0.98, 0.0),
      new THREE.Vector2(0.86, 0.42),
      new THREE.Vector2(0.64, 0.62),
      new THREE.Vector2(0.74, 0.72),
      new THREE.Vector2(0.72, 0.77),
      new THREE.Vector2(0.58, 0.62),
      new THREE.Vector2(0.88, 0.0),
      new THREE.Vector2(0.42, -0.68),
      new THREE.Vector2(0.0, -0.68),
    ];
    const body = new THREE.Mesh(new THREE.LatheGeometry(bodyPts, 52), clayMat);
    body.castShadow = true;
    group.add(body);

    const band = new THREE.Mesh(new THREE.TorusGeometry(0.985, 0.025, 14, 52), rimMat);
    band.rotation.x = Math.PI / 2;
    band.position.y = 0.02;
    group.add(band);

    const lidPts = [
      new THREE.Vector2(0.0, 0.66),
      new THREE.Vector2(0.66, 0.74),
      new THREE.Vector2(0.7, 0.78),
      new THREE.Vector2(0.42, 0.88),
      new THREE.Vector2(0.11, 0.94),
      new THREE.Vector2(0.16, 1.07),
      new THREE.Vector2(0.0, 1.11),
    ];
    const lid = new THREE.Mesh(new THREE.LatheGeometry(lidPts, 48), rimMat);
    lid.castShadow = true;
    group.add(lid);
  } else {
    const kettlePts = [
      new THREE.Vector2(0.0, -0.78),
      new THREE.Vector2(0.48, -0.78),
      new THREE.Vector2(0.84, -0.45),
      new THREE.Vector2(0.92, -0.05),
      new THREE.Vector2(0.74, 0.36),
      new THREE.Vector2(0.46, 0.56),
      new THREE.Vector2(0.54, 0.67),
      new THREE.Vector2(0.48, 0.69),
      new THREE.Vector2(0.41, 0.55),
    ];
    const body = new THREE.Mesh(new THREE.LatheGeometry(kettlePts, 48), clayMat);
    body.castShadow = true;
    group.add(body);

    const lidPts = [
      new THREE.Vector2(0.0, 0.68),
      new THREE.Vector2(0.49, 0.68),
      new THREE.Vector2(0.32, 0.82),
      new THREE.Vector2(0.1, 0.88),
      new THREE.Vector2(0.13, 0.99),
      new THREE.Vector2(0.0, 1.02),
    ];
    group.add(new THREE.Mesh(new THREE.LatheGeometry(lidPts, 40), rimMat));

    const handleCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.62, 0.34, 0),
      new THREE.Vector3(-1.12, 0.42, 0),
      new THREE.Vector3(-1.18, -0.1, 0),
      new THREE.Vector3(-0.78, -0.42, 0),
    ]);
    const handle = new THREE.Mesh(new THREE.TubeGeometry(handleCurve, 28, 0.085, 14, false), rimMat);
    handle.castShadow = true;
    group.add(handle);

    const spoutCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.68, -0.08, 0),
      new THREE.Vector3(1.06, 0.25, 0),
      new THREE.Vector3(1.18, 0.56, 0),
    ]);
    const spout = new THREE.Mesh(new THREE.TubeGeometry(spoutCurve, 20, 0.095, 14, false), clayMat);
    spout.castShadow = true;
    group.add(spout);
  }

  return group;
}

export default function Pottery3DShowcase({ lang }) {
  const mountRef = useRef(null);
  const [activeModel, setActiveModel] = useState('kulhad');
  const [activeFinish, setActiveFinish] = useState('terracotta');
  const [autoRotate, setAutoRotate] = useState(true);
  const autoRotateRef = useRef(true);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const width = container.clientWidth || 380;
    const height = container.clientHeight || 340;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 50);
    camera.position.set(0, 0.55, 4.1);
    camera.lookAt(0, 0.05, 0);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return undefined;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Warm Artisan Studio Lighting
    scene.add(new THREE.AmbientLight(0xfff1e0, 1.35));

    const keyLight = new THREE.DirectionalLight(0xfff3e0, 2.2);
    keyLight.position.set(3.2, 4.5, 3.8);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xffcfa8, 0.85);
    fillLight.position.set(-3.5, 1.2, -2.5);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xffa66b, 1.1, 12);
    rimLight.position.set(0, 2.6, -3);
    scene.add(rimLight);

    const finish = FINISH_OPTIONS.find((f) => f.id === activeFinish) || FINISH_OPTIONS[0];
    const bumpTex = createClayBumpTexture();

    const clayMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(finish.color),
      roughness: activeFinish === 'smoked' ? 0.65 : 0.82,
      metalness: 0.04,
      bumpMap: bumpTex,
      bumpScale: 0.015,
    });

    const rimMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(finish.rim),
      roughness: activeFinish === 'festive' ? 0.32 : 0.78,
      metalness: activeFinish === 'festive' ? 0.55 : 0.05,
      bumpMap: bumpTex,
      bumpScale: 0.01,
    });

    const potteryGroup = buildPotteryGroup(activeModel, clayMat, rimMat);
    potteryGroup.rotation.x = 0.14;
    scene.add(potteryGroup);

    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(1.18, 1.24, 0.14, 48),
      new THREE.MeshStandardMaterial({ color: 0xeadbcb, roughness: 0.9 })
    );
    pedestal.position.y = -1.04;
    pedestal.receiveShadow = true;
    scene.add(pedestal);

    // Interactive Drag-to-Rotate (mouse & touch)
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let targetRotY = 0.4;
    let targetRotX = 0.14;

    const onPointerDown = (e) => {
      isDragging = true;
      prevX = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
      prevY = e.clientY ?? e.touches?.[0]?.clientY ?? 0;
    };

    const onPointerMove = (e) => {
      if (!isDragging) return;
      const cx = e.clientX ?? e.touches?.[0]?.clientX ?? prevX;
      const cy = e.clientY ?? e.touches?.[0]?.clientY ?? prevY;
      targetRotY += (cx - prevX) * 0.011;
      targetRotX = Math.max(-0.35, Math.min(0.65, targetRotX + (cy - prevY) * 0.007));
      prevX = cx;
      prevY = cy;
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const domEl = renderer.domElement;
    domEl.style.touchAction = 'none';
    domEl.style.cursor = 'grab';
    domEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 380;
      const h = container.clientHeight || 340;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let frameId;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      if (!isDragging && autoRotateRef.current) {
        targetRotY += 0.0075;
      }
      potteryGroup.rotation.y += (targetRotY - potteryGroup.rotation.y) * 0.12;
      potteryGroup.rotation.x += (targetRotX - potteryGroup.rotation.x) * 0.12;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      domEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', handleResize);
      bumpTex.dispose();
      clayMat.dispose();
      rimMat.dispose();
      renderer.dispose();
    };
  }, [activeModel, activeFinish]);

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
                ? 'उंगली या माउस से घुमाकर मॉडल को हर तरफ से देखें और अपनी पसंद का मitti फिनिश चुनें।'
                : 'Drag with your finger or mouse to spin each hand-thrown clay shape and switch kiln finishes live.'}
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

            <div style={{ marginTop: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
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
              <span style={{ fontSize: '0.8rem', color: 'rgba(250,245,238,0.65)' }}>
                {lang === 'hi' ? 'टच/माउस से 360° घुमाएँ' : 'Drag anywhere on model to rotate'}
              </span>
            </div>
          </div>

          <div className="studio-3d-viewport-wrap">
            <div ref={mountRef} className="studio-3d-canvas" aria-label="Interactive 3D Clay Viewer" />
          </div>
        </div>
      </div>
    </section>
  );
}
