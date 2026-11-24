import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

let cachedSoftwareGl: boolean | null = null;

export function detectSoftwareGl(): boolean {
  if (cachedSoftwareGl !== null) return cachedSoftwareGl;
  if (typeof document === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) {
      cachedSoftwareGl = true;
      return true;
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    cachedSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return cachedSoftwareGl;
  } catch {
    cachedSoftwareGl = true;
    return true;
  }
}

export function isWebGLAvailable(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export function createMarbleCourtyardTexture(
  baseHex: string,
  lineHex: string,
  accentHex: string,
  concentricRings: boolean,
  maxAnisotropy: number,
): { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d')!;

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  // Subtle marble veining
  for (let i = 0; i < 60; i++) {
    const x = (i * 97) % size;
    const y = (i * 53) % size;
    const w = 40 + ((i * 29) % 120);
    ctx.fillStyle = 'rgba(255,255,255,0.035)';
    ctx.fillRect(x, y, w, 2);
  }

  // Tile grid
  ctx.strokeStyle = lineHex;
  ctx.lineWidth = 1;
  const step = 32;
  for (let i = 0; i <= size; i += step) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, size);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(size, i);
    ctx.stroke();
  }

  if (concentricRings) {
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 1.6;
    [92, 134, 178, 222].forEach((r) => {
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, r, 0, Math.PI * 2);
      ctx.stroke();
    });
  }

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);
  bCtx.strokeStyle = '#404040';
  bCtx.lineWidth = 1.5;
  for (let i = 0; i <= size; i += step) {
    bCtx.beginPath();
    bCtx.moveTo(i, 0);
    bCtx.lineTo(i, size);
    bCtx.stroke();
    bCtx.beginPath();
    bCtx.moveTo(0, i);
    bCtx.lineTo(size, i);
    bCtx.stroke();
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = maxAnisotropy;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.anisotropy = maxAnisotropy;

  return { map, bumpMap };
}

export function createKiswahTexture(maxAnisotropy: number): {
  map: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const w = 512;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Deep matte obsidian woven silk base
  ctx.fillStyle = '#121110';
  ctx.fillRect(0, 0, w, h);

  // Subtle woven chevron texture
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.035)';
  ctx.lineWidth = 1;
  for (let y = 0; y < h; y += 16) {
    ctx.beginPath();
    for (let x = 0; x <= w; x += 16) {
      ctx.lineTo(x, y + (x % 32 === 0 ? 0 : 6));
    }
    ctx.stroke();
  }

  // Hizam (antique gold band near upper third)
  const bandY = 128;
  const bandH = 44;
  ctx.fillStyle = '#241C12';
  ctx.fillRect(0, bandY, w, bandH);
  ctx.strokeStyle = '#C9A45C';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, bandY + 2);
  ctx.lineTo(w, bandY + 2);
  ctx.moveTo(0, bandY + bandH - 2);
  ctx.lineTo(w, bandY + bandH - 2);
  ctx.stroke();

  // Abstract rhythmic calligraphic geometric motif along Hizam
  ctx.strokeStyle = '#DFC180';
  ctx.lineWidth = 2.2;
  for (let x = 14; x < w; x += 28) {
    ctx.beginPath();
    ctx.moveTo(x, bandY + 11);
    ctx.lineTo(x + 12, bandY + 11);
    ctx.lineTo(x + 18, bandY + 22);
    ctx.lineTo(x + 6, bandY + 33);
    ctx.lineTo(x + 22, bandY + 33);
    ctx.stroke();
  }

  // Medallions below Hizam
  [96, 256, 416].forEach((cx) => {
    ctx.strokeStyle = '#B8975A';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(cx, 225, 24, 15, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = 'rgba(184, 151, 90, 0.25)';
    ctx.fill();
  });

  // Roughness map (gold band glossier, silk cloth more matte)
  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = w;
  roughCanvas.height = h;
  const rCtx = roughCanvas.getContext('2d')!;
  rCtx.fillStyle = '#D0D0D0'; // Matte silk
  rCtx.fillRect(0, 0, w, h);
  rCtx.fillStyle = '#484848'; // Metallic gold band
  rCtx.fillRect(0, bandY, w, bandH);

  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = maxAnisotropy;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.anisotropy = maxAnisotropy;

  return { map, roughnessMap };
}

export function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 8, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(0,0,0,0.55)');
  grad.addColorStop(0.55, 'rgba(0,0,0,0.22)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

export async function loadVerifiedGlbIfConfigured(
  url: string | null,
  parentGroup: THREE.Group,
): Promise<boolean> {
  if (!url) return false;
  const loader = new GLTFLoader();
  try {
    const gltf = await loader.loadAsync(url);
    parentGroup.add(gltf.scene);
    return true;
  } catch {
    return false;
  }
}
