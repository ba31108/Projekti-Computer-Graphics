import * as THREE from "three";

function makeCanvasTexture(draw, size = 512, repeatX = 1, repeatY = 1) {
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");

  draw(ctx, size);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);

  tex.anisotropy = 8;
  return tex;
}

// --- ASPHALT ---
export function createAsphaltMaterial() {
  const map = makeCanvasTexture((ctx, s) => {
    ctx.fillStyle = "#262626";
    ctx.fillRect(0, 0, s, s);

    // noise
    for (let i = 0; i < 30000; i++) {
      const x = (Math.random() * s) | 0;
      const y = (Math.random() * s) | 0;
      const v = 30 + (Math.random() * 40) | 0;
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(x, y, 1, 1);
    }

    // cracks
    ctx.strokeStyle = "rgba(10,10,10,0.35)";
    ctx.lineWidth = 2;
    for (let k = 0; k < 12; k++) {
      ctx.beginPath();
      ctx.moveTo(Math.random() * s, Math.random() * s);
      for (let t = 0; t < 6; t++) {
        ctx.lineTo(Math.random() * s, Math.random() * s);
      }
      ctx.stroke();
    }
  }, 512, 4, 2);

  return new THREE.MeshStandardMaterial({
    map,
    roughness: 1,
    metalness: 0,
    color: 0xffffff,
  });
}

// --- GRASS/GROUND ---
export function createGrassMaterial() {
  const map = makeCanvasTexture((ctx, s) => {
    ctx.fillStyle = "#4f6f45";
    ctx.fillRect(0, 0, s, s);

    // speckles
    for (let i = 0; i < 25000; i++) {
      const x = (Math.random() * s) | 0;
      const y = (Math.random() * s) | 0;

      const g = 70 + (Math.random() * 90) | 0;
      const r = 40 + (Math.random() * 40) | 0;
      const b = 30 + (Math.random() * 30) | 0;

      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.fillRect(x, y, 1, 1);
    }
  }, 512, 10, 10);

  return new THREE.MeshStandardMaterial({
    map,
    roughness: 1,
    metalness: 0,
    color: 0xffffff,
  });
}

// --- INDUSTRIAL WALL (corrugated-ish) ---
export function createWallMaterial() {
  const map = makeCanvasTexture((ctx, s) => {
    ctx.fillStyle = "#cfcfcf";
    ctx.fillRect(0, 0, s, s);

    // vertical ribs
    for (let x = 0; x < s; x += 16) {
      ctx.fillStyle = "rgba(255,255,255,0.10)";
      ctx.fillRect(x, 0, 6, s);

      ctx.fillStyle = "rgba(0,0,0,0.07)";
      ctx.fillRect(x + 6, 0, 2, s);
    }

    // dirt gradient bottom
    const grad = ctx.createLinearGradient(0, s, 0, s * 0.4);
    grad.addColorStop(0, "rgba(60,60,60,0.35)");
    grad.addColorStop(1, "rgba(60,60,60,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, s, s);
  }, 512, 2, 1);

  return new THREE.MeshStandardMaterial({
    map,
    roughness: 0.9,
    metalness: 0.05,
    color: 0xffffff,
  });
}
