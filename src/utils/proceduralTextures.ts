import * as THREE from 'three';

function createSeededRandom(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function finalizeColorTexture(
  canvas: HTMLCanvasElement,
  repeatX = 1,
  repeatY = 1
): THREE.CanvasTexture {
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(repeatX, repeatY);
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

const textureCache = new Map<string, THREE.CanvasTexture>();

export function getConcreteTexture(
  tone: 'light' | 'warm' | 'dark' = 'light',
  repeatX = 2,
  repeatY = 2
): THREE.CanvasTexture {
  const key = `concrete-${tone}-${repeatX}-${repeatY}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const rand = createSeededRandom(tone === 'light' ? 101 : tone === 'warm' ? 202 : 303);

  const baseColor =
    tone === 'light' ? '#DED9D0' : tone === 'warm' ? '#CEC6BA' : '#58534C';
  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, size, size);

  // Subtle architectural board-formed concrete horizontal bands
  const bands = 8;
  const bandHeight = size / bands;
  for (let i = 0; i < bands; i++) {
    const shade = (rand() - 0.5) * 10;
    ctx.fillStyle =
      shade > 0 ? `rgba(255,250,242,${shade * 0.008})` : `rgba(25,22,18,${-shade * 0.008})`;
    ctx.fillRect(0, i * bandHeight, size, bandHeight);
    ctx.fillStyle = 'rgba(30,27,24,0.06)';
    ctx.fillRect(0, i * bandHeight, size, 1.5);
  }

  // Fine mineral grain
  for (let i = 0; i < 4200; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 0.6 + rand() * 1.6;
    ctx.fillStyle =
      rand() > 0.5 ? 'rgba(255,252,245,0.06)' : 'rgba(28,25,22,0.05)';
    ctx.fillRect(x, y, r, r);
  }

  // Formwork tie holes
  ctx.fillStyle = 'rgba(35,30,25,0.16)';
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 2; col++) {
      const cx = (col + 0.5) * (size / 2);
      const cy = (row + 0.5) * (size / 2);
      ctx.beginPath();
      ctx.arc(cx, cy, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = finalizeColorTexture(canvas, repeatX, repeatY);
  textureCache.set(key, tex);
  return tex;
}

export function getWoodTexture(
  tone: 'oak' | 'cedar' | 'walnut' = 'oak',
  repeatX = 2,
  repeatY = 2
): THREE.CanvasTexture {
  const key = `wood-${tone}-${repeatX}-${repeatY}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const rand = createSeededRandom(tone === 'oak' ? 404 : tone === 'cedar' ? 505 : 606);

  const palettes = {
    oak: { base: '#B58D63', dark: '#8C6742', light: '#C8A379' },
    cedar: { base: '#9B653E', dark: '#6E4223', light: '#B57B50' },
    walnut: { base: '#5E422E', dark: '#3D291C', light: '#75553E' },
  };
  const pal = palettes[tone];

  ctx.fillStyle = pal.base;
  ctx.fillRect(0, 0, size, size);

  // Planks
  const plankCount = 6;
  const plankW = size / plankCount;
  for (let p = 0; p < plankCount; p++) {
    const x0 = p * plankW;
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,245,230,0.04)' : 'rgba(20,12,6,0.05)';
    ctx.fillRect(x0, 0, plankW, size);

    // Wood grain streaks
    for (let g = 0; g < 48; g++) {
      const gx = x0 + rand() * plankW;
      const gw = 0.8 + rand() * 2.2;
      ctx.fillStyle = rand() > 0.4 ? `${pal.dark}35` : `${pal.light}30`;
      ctx.fillRect(gx, 0, gw, size);
    }

    // Subtle plank seam
    ctx.fillStyle = 'rgba(25,16,10,0.22)';
    ctx.fillRect(x0, 0, 1.5, size);
  }

  const tex = finalizeColorTexture(canvas, repeatX, repeatY);
  textureCache.set(key, tex);
  return tex;
}

export function getMicrocementTexture(
  repeatX = 4,
  repeatY = 4
): THREE.CanvasTexture {
  const key = `microcement-${repeatX}-${repeatY}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const rand = createSeededRandom(707);

  ctx.fillStyle = '#D6D0C6';
  ctx.fillRect(0, 0, size, size);

  // Soft trowel clouds
  for (let i = 0; i < 65; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 30 + rand() * 85;
    const grad = ctx.createRadialGradient(x, y, 2, x, y, r);
    const warm = rand() > 0.5;
    grad.addColorStop(0, warm ? 'rgba(242,237,229,0.12)' : 'rgba(130,122,112,0.08)');
    grad.addColorStop(1, 'rgba(214,208,198,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = finalizeColorTexture(canvas, repeatX, repeatY);
  textureCache.set(key, tex);
  return tex;
}

export function getBlueprintTexture(variant: 'plan' | 'elevation' | 'detail' = 'plan'): THREE.CanvasTexture {
  const key = `blueprint-${variant}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const w = 512;
  const h = 384;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Warm architectural cotton drafting paper
  ctx.fillStyle = '#F6F2EA';
  ctx.fillRect(0, 0, w, h);

  // Faint drafting grid
  ctx.strokeStyle = 'rgba(40, 36, 32, 0.06)';
  ctx.lineWidth = 1;
  for (let x = 24; x < w; x += 24) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 24; y < h; y += 24) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Outer architectural border & title block
  ctx.strokeStyle = '#2B2825';
  ctx.lineWidth = 2;
  ctx.strokeRect(18, 18, w - 36, h - 36);
  ctx.strokeRect(w - 148, h - 72, 130, 54);

  ctx.fillStyle = '#2B2825';
  ctx.font = 'bold 10px sans-serif';
  ctx.fillText('ESTUDIO ARQUITECTURA', w - 140, h - 52);
  ctx.font = '9px monospace';
  ctx.fillStyle = '#B85A3A';
  ctx.fillText(
    variant === 'plan' ? 'PLANTA ARQ. · ESC 1:50' : variant === 'elevation' ? 'ALZADO SUR · ESC 1:75' : 'DETALLE TECTONICO',
    w - 140,
    h - 32
  );

  ctx.strokeStyle = '#2B2825';
  ctx.lineWidth = 2.2;

  if (variant === 'plan') {
    // Architectural floor plan walls
    ctx.strokeRect(64, 58, 280, 195);
    ctx.beginPath();
    ctx.moveTo(64, 148);
    ctx.lineTo(220, 148);
    ctx.moveTo(220, 58);
    ctx.lineTo(220, 195);
    ctx.moveTo(260, 195);
    ctx.lineTo(344, 195);
    ctx.stroke();

    // Door swing arc
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = '#B85A3A';
    ctx.beginPath();
    ctx.arc(220, 195, 36, 0, Math.PI * 0.5);
    ctx.stroke();

    // Cantilevered terrace dashed projection
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = '#554F49';
    ctx.strokeRect(48, 220, 310, 62);
    ctx.setLineDash([]);
  } else if (variant === 'elevation') {
    // Ground datum line
    ctx.beginPath();
    ctx.moveTo(45, 255);
    ctx.lineTo(445, 255);
    ctx.stroke();

    // Lower volume + cantilevered upper volume
    ctx.strokeRect(90, 175, 240, 80);
    ctx.fillStyle = 'rgba(184, 90, 58, 0.12)';
    ctx.fillRect(65, 105, 295, 70);
    ctx.strokeRect(65, 105, 295, 70);

    // Sun angle vector
    ctx.strokeStyle = '#B85A3A';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(395, 65);
    ctx.lineTo(290, 175);
    ctx.stroke();
    ctx.setLineDash([]);
  } else {
    // Cantilever section detail
    ctx.fillStyle = 'rgba(43, 40, 37, 0.08)';
    ctx.fillRect(75, 95, 250, 34);
    ctx.strokeRect(75, 95, 250, 34);
    ctx.strokeRect(75, 129, 36, 140);

    // Dimension callout lines
    ctx.strokeStyle = '#B85A3A';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(75, 75);
    ctx.lineTo(325, 75);
    ctx.stroke();
  }

  const tex = finalizeColorTexture(canvas, 1, 1);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  textureCache.set(key, tex);
  return tex;
}
