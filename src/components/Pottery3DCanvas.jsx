import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const MODEL_OPTIONS = [
  { id: 'kulhad', label: { en: 'Kulhad', hi: 'कुल्हड़' } },
  { id: 'handi', label: { en: 'Handi', hi: 'हांडी' } },
  { id: 'kettle', label: { en: 'Kettle', hi: 'केतली' } },
  { id: 'planter', label: { en: 'Gamla', hi: 'गमला' } },
  { id: 'kalash', label: { en: 'Kalash', hi: 'कलश' } },
];

export const FINISH_OPTIONS = [
  { id: 'terracotta', color: '#c45a33', rim: '#df7d54', label: { en: 'Red Terracotta', hi: 'लाल मिट्टी' } },
  { id: 'smoked', color: '#38302b', rim: '#5e5047', label: { en: 'Smoked Black', hi: 'काली स्मोक्ड' } },
  { id: 'festive', color: '#b84a27', rim: '#d9a441', label: { en: 'Gold Rim', hi: 'गोल्ड बॉर्डर' } },
];

export function getModelForCategory(category, productId = '') {
  if (productId.includes('kettle')) return 'kettle';
  if (category === 'kullads') return 'kulhad';
  if (category === 'cookware') return 'handi';
  if (category === 'planters') return 'planter';
  return 'kalash';
}

function createClayBumpTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const imgData = ctx.createImageData(size, size);
  for (let i = 0; i < imgData.data.length; i += 4) {
    const grain = 114 + Math.floor(Math.random() * 48);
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
    const body = new THREE.Mesh(new THREE.LatheGeometry(points, 48), clayMat);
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
  } else if (modelId === 'kettle') {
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
  } else if (modelId === 'planter') {
    const potPts = [
      new THREE.Vector2(0.0, -0.88),
      new THREE.Vector2(0.46, -0.88),
      new THREE.Vector2(0.54, -0.7),
      new THREE.Vector2(0.76, -0.1),
      new THREE.Vector2(0.82, 0.35),
      new THREE.Vector2(0.92, 0.56),
      new THREE.Vector2(0.98, 0.62),
      new THREE.Vector2(0.9, 0.66),
      new THREE.Vector2(0.82, 0.52),
      new THREE.Vector2(0.44, -0.72),
      new THREE.Vector2(0.0, -0.72),
    ];
    const body = new THREE.Mesh(new THREE.LatheGeometry(potPts, 48), clayMat);
    body.castShadow = true;
    group.add(body);

    const bellyRing = new THREE.Mesh(new THREE.TorusGeometry(0.81, 0.03, 12, 48), rimMat);
    bellyRing.rotation.x = Math.PI / 2;
    bellyRing.position.y = 0.22;
    group.add(bellyRing);

    const topCollar = new THREE.Mesh(new THREE.TorusGeometry(0.93, 0.045, 14, 48), rimMat);
    topCollar.rotation.x = Math.PI / 2;
    topCollar.position.y = 0.6;
    group.add(topCollar);

    const soil = new THREE.Mesh(
      new THREE.CylinderGeometry(0.78, 0.72, 0.1, 32),
      new THREE.MeshStandardMaterial({ color: 0x3b2a1e, roughness: 0.95 })
    );
    soil.position.y = 0.45;
    group.add(soil);

    const leafMat = new THREE.MeshStandardMaterial({ color: 0x4b7752, roughness: 0.65 });
    for (let i = 0; i < 6; i += 1) {
      const ang = (i / 6) * Math.PI * 2;
      const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.52, 8), leafMat);
      leaf.position.set(Math.cos(ang) * 0.2, 0.76, Math.sin(ang) * 0.2);
      leaf.rotation.z = -Math.cos(ang) * 0.42;
      leaf.rotation.x = Math.sin(ang) * 0.42;
      group.add(leaf);
    }
  } else {
    // Kalash / Carved Gullak
    const kalashPts = [
      new THREE.Vector2(0.0, -0.82),
      new THREE.Vector2(0.38, -0.82),
      new THREE.Vector2(0.45, -0.68),
      new THREE.Vector2(0.84, -0.25),
      new THREE.Vector2(0.88, 0.1),
      new THREE.Vector2(0.68, 0.45),
      new THREE.Vector2(0.44, 0.62),
      new THREE.Vector2(0.58, 0.76),
      new THREE.Vector2(0.54, 0.82),
      new THREE.Vector2(0.38, 0.62),
      new THREE.Vector2(0.78, 0.1),
      new THREE.Vector2(0.36, -0.68),
      new THREE.Vector2(0.0, -0.68),
    ];
    const body = new THREE.Mesh(new THREE.LatheGeometry(kalashPts, 52), clayMat);
    body.castShadow = true;
    group.add(body);

    const shoulderBand = new THREE.Mesh(new THREE.TorusGeometry(0.87, 0.032, 14, 52), rimMat);
    shoulderBand.rotation.x = Math.PI / 2;
    shoulderBand.position.y = 0.06;
    group.add(shoulderBand);

    const neckBand = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.032, 14, 48), rimMat);
    neckBand.rotation.x = Math.PI / 2;
    neckBand.position.y = 0.78;
    group.add(neckBand);
  }

  return group;
}

export default function Pottery3DCanvas({
  modelId = 'kulhad',
  finishId = 'terracotta',
  autoRotate = true,
  zoom = 1,
  height = 360,
  showPedestal = true,
}) {
  const mountRef = useRef(null);
  const autoRotateRef = useRef(autoRotate);
  const zoomRef = useRef(zoom);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    zoomRef.current = zoom;
  }, [zoom]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const getSize = () => ({
      w: Math.max(200, container.clientWidth || 380),
      h: Math.max(200, container.clientHeight || height),
    });

    const { w: initW, h: initH } = getSize();
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, initW / initH, 0.1, 50);
    const baseDist = 4.15;
    camera.position.set(0, 0.55, baseDist / zoomRef.current);
    camera.lookAt(0, 0.04, 0);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return undefined;
    }

    renderer.setSize(initW, initH);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xfff1e0, 1.4));

    const keyLight = new THREE.DirectionalLight(0xfff3e0, 2.3);
    keyLight.position.set(3.2, 4.5, 3.8);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xffcfa8, 0.9);
    fillLight.position.set(-3.5, 1.2, -2.5);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xffa66b, 1.2, 12);
    rimLight.position.set(0, 2.6, -3);
    scene.add(rimLight);

    const finish = FINISH_OPTIONS.find((f) => f.id === finishId) || FINISH_OPTIONS[0];
    const bumpTex = createClayBumpTexture();

    const clayMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(finish.color),
      roughness: finishId === 'smoked' ? 0.62 : 0.8,
      metalness: 0.05,
      bumpMap: bumpTex,
      bumpScale: 0.015,
    });

    const rimMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(finish.rim),
      roughness: finishId === 'festive' ? 0.28 : 0.76,
      metalness: finishId === 'festive' ? 0.6 : 0.06,
      bumpMap: bumpTex,
      bumpScale: 0.01,
    });

    const potteryGroup = buildPotteryGroup(modelId, clayMat, rimMat);
    potteryGroup.rotation.x = 0.14;
    scene.add(potteryGroup);

    if (showPedestal) {
      const pedestal = new THREE.Mesh(
        new THREE.CylinderGeometry(1.18, 1.24, 0.14, 48),
        new THREE.MeshStandardMaterial({ color: 0xeadbcb, roughness: 0.88 })
      );
      pedestal.position.y = -1.04;
      pedestal.receiveShadow = true;
      scene.add(pedestal);
    }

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
      targetRotY += (cx - prevX) * 0.012;
      targetRotX = Math.max(-0.4, Math.min(0.68, targetRotX + (cy - prevY) * 0.008));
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
      const { w, h } = getSize();
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    let ro;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(handleResize);
      ro.observe(container);
    }
    window.addEventListener('resize', handleResize);

    let frameId;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      if (!isDragging && autoRotateRef.current) {
        targetRotY += 0.0085;
      }
      potteryGroup.rotation.y += (targetRotY - potteryGroup.rotation.y) * 0.12;
      potteryGroup.rotation.x += (targetRotX - potteryGroup.rotation.x) * 0.12;
      const targetZ = baseDist / Math.max(0.7, Math.min(1.6, zoomRef.current));
      camera.position.z += (targetZ - camera.position.z) * 0.12;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      domEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', handleResize);
      if (ro) ro.disconnect();
      bumpTex.dispose();
      clayMat.dispose();
      rimMat.dispose();
      renderer.dispose();
    };
  }, [modelId, finishId, height, showPedestal]);

  return (
    <div
      ref={mountRef}
      style={{ width: '100%', height: `${height}px` }}
      aria-label="Interactive 3D Clay Model"
    />
  );
}
