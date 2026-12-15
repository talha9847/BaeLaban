// Floating toppings: pistachio bits, Lotus crumbs, chocolate drops and milk droplets drifting in depth around the hero bowl.
const KINDS = [
  { name: 'pistachio', fill: ['#9fca55', '#7da83a', '#c3de7c'], weight: 4 },
  { name: 'lotus', fill: ['#c98a45', '#a96a2e', '#e0a865'], weight: 3 },
  { name: 'choc', fill: ['#4a2616', '#3a1c10', '#5e3320'], weight: 2 },
  { name: 'milk', fill: ['#fafcff', '#ffffff', '#e4eafb'], weight: 3 },
];
const pool = KINDS.flatMap((k) => Array(k.weight).fill(k));
const rand = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[(Math.random() * arr.length) | 0];

function sprite(kind, size, blur) {
  const pad = Math.ceil(blur * 3) + 2;
  const c = document.createElement('canvas');
  c.width = c.height = Math.ceil(size + pad * 2);
  const g = c.getContext('2d');
  if (blur > 0 && 'filter' in g) g.filter = `blur(${blur}px)`;
  g.translate(c.width / 2, c.height / 2);
  const r = size / 2;
  const base = pick(kind.fill);
  if (kind.name === 'milk') {
    const grd = g.createRadialGradient(-r * 0.3, -r * 0.35, r * 0.1, 0, 0, r);
    grd.addColorStop(0, '#ffffff');
    grd.addColorStop(0.6, base);
    grd.addColorStop(1, 'rgba(200,215,255,0.85)');
    g.fillStyle = grd;
    g.beginPath();
    g.ellipse(0, 0, r, r * rand(0.8, 1), 0, 0, Math.PI * 2);
    g.fill();
  } else {
    const pts = 7 + ((Math.random() * 4) | 0);
    g.fillStyle = base;
    g.beginPath();
    for (let i = 0; i < pts; i++) {
      const a = (i / pts) * Math.PI * 2;
      const rr = r * rand(0.62, 1);
      g[i ? 'lineTo' : 'moveTo'](Math.cos(a) * rr, Math.sin(a) * rr * rand(0.7, 1));
    }
    g.closePath();
    g.fill();
    g.globalCompositeOperation = 'source-atop';
    const hl = g.createLinearGradient(-r, -r, r, r);
    hl.addColorStop(0, 'rgba(255,255,255,0.35)');
    hl.addColorStop(0.5, 'rgba(255,255,255,0)');
    hl.addColorStop(1, 'rgba(0,0,0,0.25)');
    g.fillStyle = hl;
    g.fillRect(-r, -r, size, size);
  }
  return c;
}

export function createParticles(canvas, { count = 40, depth = [0.3, 1], blurFar = 3, blurNear = 0 } = {}) {
  const g = canvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let W = 0, H = 0;
  const state = { mx: 0, my: 0, tx: 0, ty: 0, spread: 0, visible: true };

  const parts = Array.from({ length: count }, () => {
    const z = rand(depth[0], depth[1]);
    const kind = pick(pool);
    const size = (kind.name === 'milk' ? rand(6, 14) : rand(8, 20)) * (0.5 + z * 1.4);
    const blur = blurFar * (1 - z) + blurNear * z;
    return {
      z, img: sprite(kind, size, blur),
      x: Math.random(), y: Math.random(),
      vx: rand(-0.004, 0.004), vy: rand(-0.018, -0.006) * (0.5 + z),
      rot: rand(0, Math.PI * 2), vr: rand(-0.6, 0.6),
      wob: rand(0, Math.PI * 2),
    };
  });

  function resize() {
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
  }
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  const io = new IntersectionObserver(([e]) => { state.visible = e.isIntersecting; });
  io.observe(canvas);

  let last = performance.now();
  let raf = 0;
  function frame(now) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!state.visible) return;
    state.mx += (state.tx - state.mx) * 0.06;
    state.my += (state.ty - state.my) * 0.06;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, H);
    for (const p of parts) {
      p.wob += dt * 0.8;
      p.x += (p.vx + Math.sin(p.wob) * 0.002) * dt * 6;
      p.y += p.vy * dt * 6;
      p.rot += p.vr * dt;
      if (p.y < -0.08) { p.y = 1.08; p.x = Math.random(); }
      if (p.x < -0.08) p.x = 1.08; else if (p.x > 1.08) p.x = -0.08;
      const cx = p.x - 0.5, cy = p.y - 0.55;
      const sx = 0.5 + cx * (1 + state.spread * 1.4 * p.z);
      const sy = 0.55 + cy * (1 + state.spread * 1.4 * p.z);
      g.save();
      g.globalAlpha = 0.35 + p.z * 0.65;
      g.translate(sx * W + state.mx * 40 * p.z, sy * H + state.my * 30 * p.z);
      g.rotate(p.rot);
      g.drawImage(p.img, -p.img.width / 2, -p.img.height / 2);
      g.restore();
    }
  }
  raf = requestAnimationFrame(frame);

  return {
    setMouse(x, y) { state.tx = x; state.ty = y; },
    setSpread(v) { state.spread = v; },
    destroy() { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); },
  };
}
