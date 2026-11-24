import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { detectSoftwareGl, isWebGLAvailable } from './threeUtils';
import { BRAND_ASSETS } from '../../data/brandAssets';
import { ArchitecturalPlate } from '../ArchitecturalPlate';

function createSoftLightBeamTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, 512);
    grad.addColorStop(0, 'rgba(232, 198, 128, 0.42)');
    grad.addColorStop(0.45, 'rgba(196, 158, 92, 0.16)');
    grad.addColorStop(1, 'rgba(11, 10, 9, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 512);

    // Soften lateral edges into a feathered volumetric beam
    ctx.globalCompositeOperation = 'destination-in';
    const horiz = ctx.createLinearGradient(0, 0, 256, 0);
    horiz.addColorStop(0, 'rgba(0,0,0,0)');
    horiz.addColorStop(0.28, 'rgba(0,0,0,0.85)');
    horiz.addColorStop(0.5, 'rgba(0,0,0,1)');
    horiz.addColorStop(0.72, 'rgba(0,0,0,0.85)');
    horiz.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = horiz;
    ctx.fillRect(0, 0, 256, 512);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createDustSpriteTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 30);
    grad.addColorStop(0, 'rgba(246, 224, 174, 0.95)');
    grad.addColorStop(0.4, 'rgba(184, 151, 90, 0.45)');
    grad.addColorStop(1, 'rgba(184, 151, 90, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createDarkTravertineTexture(maxAniso: number): {
  map: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d');

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rctx = roughCanvas.getContext('2d');

  if (ctx && rctx) {
    ctx.fillStyle = '#15120F';
    ctx.fillRect(0, 0, size, size);
    rctx.fillStyle = '#525252';
    rctx.fillRect(0, 0, size, size);

    // Subtle stone slabs and brass joints
    const step = 128;
    ctx.strokeStyle = 'rgba(184, 151, 90, 0.16)';
    ctx.lineWidth = 1.5;
    rctx.strokeStyle = '#999999';
    rctx.lineWidth = 2;

    for (let i = 0; i <= size; i += step) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, size);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(size, i);
      ctx.stroke();

      rctx.beginPath();
      rctx.moveTo(i, 0);
      rctx.lineTo(i, size);
      rctx.stroke();
    }

    // Subtle horizontal travertine veining
    for (let v = 0; v < 42; v++) {
      const y = (v * 29) % size;
      ctx.fillStyle = v % 2 === 0 ? 'rgba(215, 197, 165, 0.025)' : 'rgba(5, 4, 3, 0.12)';
      ctx.fillRect(0, y, size, 3 + (v % 5));
    }
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(5, 8);
  map.anisotropy = Math.min(8, maxAniso);

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(5, 8);
  roughnessMap.anisotropy = Math.min(8, maxAniso);

  return { map, roughnessMap };
}

export function HeroSanctuaryCanvas() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [fallbackMode, setFallbackMode] = useState(false);

  // If verified high-resolution Lebbeyk hero photography is provided, render it cleanly
  if (BRAND_ASSETS.heroAtmospherePhotoUrl) {
    return (
      <div className="absolute inset-0 overflow-hidden bg-[#0B0A09]">
        <img
          src={BRAND_ASSETS.heroAtmospherePhotoUrl}
          alt="Lebbeyk Turizm mimari açılış atmosferi"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-80"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B0A09]/88 via-[#0B0A09]/45 to-[#0B0A09]/30"
        />
      </div>
    );
  }

  useEffect(() => {
    if (!isWebGLAvailable()) {
      setFallbackMode(true);
      return;
    }

    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const width = container.clientWidth || window.innerWidth || 1440;
    const height = container.clientHeight || window.innerHeight || 900;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallbackMode(true);
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = isSoftwareGl || prefersReduced ? 1.16 : 0.62;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#070605');
    scene.fog = new THREE.FogExp2('#070605', 0.022);

    // Studio IBL for subtle stone and brass highlights
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    // Off-center architectural film framing: open chiaroscuro negative space on left, luminous colonnade & dawn portal on right
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.2, 120);
    const baseCamX = -1.8;
    const baseCamY = 3.35;
    const baseCamZ = 14.4;
    camera.position.set(baseCamX, baseCamY, isSoftwareGl || prefersReduced ? baseCamZ : 16.4);
    camera.lookAt(3.8, 3.85, -14);

    const disposables: Array<{ dispose: () => void }> = [];

    // Lighting — Chiaroscuro dawn light pouring diagonally from upper right aperture
    const hemi = new THREE.HemisphereLight('#6D7F9C', '#241910', 0.68);
    scene.add(hemi);

    const dawnKey = new THREE.DirectionalLight('#F6D593', isSoftwareGl || prefersReduced ? 2.65 : 0.45);
    dawnKey.position.set(14, 18, -8);
    scene.add(dawnKey);

    const rimWarm = new THREE.PointLight('#E6BC72', isSoftwareGl || prefersReduced ? 72 : 16, 44, 1.45);
    rimWarm.position.set(3.8, 6.2, -16.5);
    scene.add(rimWarm);

    const floorBounce = new THREE.PointLight('#C79F5B', 26, 28, 1.7);
    floorBounce.position.set(3.6, 1.6, -5.5);
    scene.add(floorBounce);

    // Materials
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const floorTex = createDarkTravertineTexture(maxAniso);
    disposables.push(floorTex.map, floorTex.roughnessMap);

    const floorMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: floorTex.map,
      roughnessMap: floorTex.roughnessMap,
      roughness: 0.34,
      metalness: 0.14,
    });

    const obsidianStoneMat = new THREE.MeshStandardMaterial({
      color: '#1C1612',
      roughness: 0.74,
      metalness: 0.08,
    });

    const warmLimestoneMat = new THREE.MeshStandardMaterial({
      color: '#3A2E23',
      roughness: 0.62,
      metalness: 0.1,
    });

    const brassMat = new THREE.MeshStandardMaterial({
      color: '#C7A25B',
      roughness: 0.28,
      metalness: 0.88,
    });

    const apertureGlowMat = new THREE.MeshBasicMaterial({
      color: '#F7E1B2',
      transparent: true,
      opacity: 0.96,
      fog: false,
    });

    disposables.push(floorMat, obsidianStoneMat, warmLimestoneMat, brassMat, apertureGlowMat);

    // Monumental reflective travertine floor
    const floorGeo = new THREE.PlaneGeometry(68, 84);
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, -10);
    scene.add(floor);
    disposables.push(floorGeo);

    // Thin brass floor axial perspective guides leading toward the sanctuary light
    const naveCenterX = 3.8;
    const halfSpan = 4.6;

    const axisStripGeo = new THREE.BoxGeometry(0.06, 0.02, 36);
    const axisLeft = new THREE.Mesh(axisStripGeo, brassMat);
    axisLeft.position.set(naveCenterX - 3.2, 0.015, -5);
    const axisRight = new THREE.Mesh(axisStripGeo, brassMat);
    axisRight.position.set(naveCenterX + 3.2, 0.015, -5);
    scene.add(axisLeft, axisRight);
    disposables.push(axisStripGeo);

    // --- MONUMENTAL COLONNADE NAVE (2 receding rows of composite columns + lintels) ---
    const colBaseGeo = new THREE.BoxGeometry(1.45, 0.55, 1.45);
    const colShaftGeo = new THREE.CylinderGeometry(0.46, 0.56, 8.6, 16);
    const colCapGeo = new THREE.BoxGeometry(1.38, 0.42, 1.38);
    const colRingGeo = new THREE.TorusGeometry(0.56, 0.05, 8, 24);
    const ribBeamGeo = new THREE.BoxGeometry(10.6, 0.62, 0.88);
    disposables.push(colBaseGeo, colShaftGeo, colCapGeo, colRingGeo, ribBeamGeo);

    for (let i = 0; i < 6; i++) {
      const z = 7 - i * 5.2;

      [-1, 1].forEach((side) => {
        // Keep foreground-left space completely open so monumental display typography breathes cleanly
        if (i === 0 && side === -1) return;

        const colGroup = new THREE.Group();
        colGroup.position.set(naveCenterX + side * halfSpan, 0, z);

        const base = new THREE.Mesh(colBaseGeo, warmLimestoneMat);
        base.position.y = 0.275;
        colGroup.add(base);

        const shaft = new THREE.Mesh(colShaftGeo, obsidianStoneMat);
        shaft.position.y = 4.85;
        colGroup.add(shaft);

        const cap = new THREE.Mesh(colCapGeo, warmLimestoneMat);
        cap.position.y = 9.3;
        colGroup.add(cap);

        const ring = new THREE.Mesh(colRingGeo, brassMat);
        ring.rotation.x = Math.PI / 2;
        ring.position.y = 8.85;
        colGroup.add(ring);

        scene.add(colGroup);
      });

      if (i > 0) {
        const lintel = new THREE.Mesh(ribBeamGeo, obsidianStoneMat);
        lintel.position.set(naveCenterX, 9.75, z);
        scene.add(lintel);
      }
    }

    // --- ARCHITECTURAL LIGHT APERTURE MONOLITH AT SANCTUARY HORIZON ---
    const portalGroup = new THREE.Group();
    portalGroup.position.set(naveCenterX, 0, -20.5);

    const wallWingGeo = new THREE.BoxGeometry(5.6, 12, 1.4);
    const leftWing = new THREE.Mesh(wallWingGeo, obsidianStoneMat);
    leftWing.position.set(-4.35, 6, 0);
    const rightWing = new THREE.Mesh(wallWingGeo, obsidianStoneMat);
    rightWing.position.set(4.35, 6, 0);
    const topLintelGeo = new THREE.BoxGeometry(14.6, 2.8, 1.4);
    const topLintel = new THREE.Mesh(topLintelGeo, obsidianStoneMat);
    topLintel.position.set(0, 10.6, 0);

    // Recessed gold inner reveal frame
    const frameVertGeo = new THREE.BoxGeometry(0.14, 9.2, 1.5);
    const fLeft = new THREE.Mesh(frameVertGeo, brassMat);
    fLeft.position.set(-1.58, 4.6, 0);
    const fRight = new THREE.Mesh(frameVertGeo, brassMat);
    fRight.position.set(1.58, 4.6, 0);

    // Luminous dawn aperture slit behind the monolith
    const glowPlaneGeo = new THREE.PlaneGeometry(3.15, 9.15);
    const glowPlane = new THREE.Mesh(glowPlaneGeo, apertureGlowMat);
    glowPlane.position.set(0, 4.6, -0.35);

    portalGroup.add(leftWing, rightWing, topLintel, fLeft, fRight, glowPlane);
    scene.add(portalGroup);
    disposables.push(wallWingGeo, topLintelGeo, frameVertGeo, glowPlaneGeo);

    // --- VOLUMETRIC GOLDEN LIGHT SHAFTS (Feathered Additive Planes) ---
    const beamTex = createSoftLightBeamTexture();
    disposables.push(beamTex);
    const beamMat = new THREE.MeshBasicMaterial({
      map: beamTex,
      transparent: true,
      opacity: isSoftwareGl || prefersReduced ? 0.72 : 0.12,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      fog: false,
    });
    disposables.push(beamMat);

    const beamGeo = new THREE.PlaneGeometry(6.8, 18.5);
    disposables.push(beamGeo);

    const beam1 = new THREE.Mesh(beamGeo, beamMat);
    beam1.position.set(naveCenterX + 0.8, 5.2, -9.5);
    beam1.rotation.set(0.22, -0.28, 0.34);
    scene.add(beam1);

    const beam2 = new THREE.Mesh(beamGeo, beamMat);
    beam2.position.set(naveCenterX - 0.6, 4.8, -15.2);
    beam2.rotation.set(0.16, 0.18, 0.24);
    scene.add(beam2);

    // --- SUBTLE SUSPENDED LIGHT MOTES IN THE BEAM ---
    const dustCount = isSoftwareGl ? 45 : 95;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      // Deterministic gentle distribution (no jittery layout shifts)
      const seed = (i + 1) * 1.6180339;
      dustPositions[i * 3] = naveCenterX + ((Math.sin(seed * 7.3) * 0.5) * 9.0);
      dustPositions[i * 3 + 1] = 0.8 + ((Math.cos(seed * 3.1) * 0.5 + 0.5) * 7.2);
      dustPositions[i * 3 + 2] = -18 + ((Math.sin(seed * 2.7) * 0.5 + 0.5) * 26);
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    const dustTex = createDustSpriteTexture();
    const dustMat = new THREE.PointsMaterial({
      map: dustTex,
      size: 0.22,
      transparent: true,
      opacity: 0.58,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    scene.add(dustPoints);
    disposables.push(dustGeo, dustTex, dustMat);

    // Pointer parallax (subtle, damped)
    let targetMouseX = 0;
    let targetMouseY = 0;
    let curMouseX = 0;
    let curMouseY = 0;
    const onPointerMove = (e: PointerEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    if (!isSoftwareGl && !prefersReduced) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }

    let disposed = false;
    let frameId = 0;
    let startTime = performance.now();
    let isVisible = true;

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !isSoftwareGl && !prefersReduced) {
          scheduleFrame();
        }
      },
      { threshold: 0.05 },
    );
    io.observe(container);

    function renderOnce() {
      if (disposed) return;
      renderer.render(scene, camera);
    }

    function animate() {
      if (disposed || !isVisible) return;
      const elapsed = (performance.now() - startTime) / 1000;

      // Choreographed 2.4s opening illumination from near-black into soft golden light
      const revealT = Math.min(elapsed / 2.4, 1);
      const easedReveal = 1 - Math.pow(1 - revealT, 3);

      renderer.toneMappingExposure = 0.66 + easedReveal * 0.52;
      dawnKey.intensity = 0.45 + easedReveal * 2.2;
      rimWarm.intensity = 16 + easedReveal * 56;
      beamMat.opacity = 0.12 + easedReveal * 0.58;

      // Gentle architectural camera dolly + mouse parallax
      curMouseX += (targetMouseX - curMouseX) * 0.04;
      curMouseY += (targetMouseY - curMouseY) * 0.04;

      const driftZ = baseCamZ + (1 - easedReveal) * 2.0 - Math.sin(elapsed * 0.14) * 0.35;
      camera.position.set(
        baseCamX + curMouseX * 0.45,
        baseCamY - curMouseY * 0.25 + Math.sin(elapsed * 0.22) * 0.08,
        driftZ,
      );
      camera.lookAt(naveCenterX, 3.85, -14);

      dustPoints.rotation.y = elapsed * 0.015;
      dustPoints.position.y = Math.sin(elapsed * 0.25) * 0.18;

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    }

    function scheduleFrame() {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(animate);
    }

    if (isSoftwareGl || prefersReduced) {
      // Software WebGL renders one crisp fully-illuminated frame immediately (zero stalls)
      renderOnce();
    } else {
      renderer.compile(scene, camera);
      startTime = performance.now();
      scheduleFrame();
    }

    const resizeObserver = new ResizeObserver(() => {
      if (disposed || !container) return;
      const w = container.clientWidth || width;
      const h = container.clientHeight || height;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (isSoftwareGl || prefersReduced) {
        renderOnce();
      }
    });
    resizeObserver.observe(container);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      io.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      envTarget.dispose();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
  }, []);

  if (fallbackMode) {
    return (
      <div className="absolute inset-0">
        <ArchitecturalPlate
          variant="sanctuary-arch"
          alt="Karanlıktan mimari ışığa açılan Lebbeyk Turizm sahnesi"
          borderless
          className="h-full w-full"
        />
      </div>
    );
  }

  return (
    <div
      data-testid="hero-sanctuary-canvas"
      className="absolute inset-0 overflow-hidden bg-[#070605]"
      aria-hidden="true"
    >
      <div ref={mountRef} className="h-full w-full" />
      {/* Subtle left-edge readability vignette so monumental typography commands the viewport */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(95deg, rgba(8,7,6,0.82) 0%, rgba(8,7,6,0.44) 44%, rgba(8,7,6,0.12) 78%, rgba(8,7,6,0.52) 100%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44"
        style={{
          background: 'linear-gradient(to top, rgba(11,10,9,0.96) 0%, rgba(11,10,9,0) 100%)',
        }}
      />
    </div>
  );
}
