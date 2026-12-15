// Milk Halo: a glowing liquid-light arch (the Bae Laban store arch / logo badge), rendered in raw WebGL.
// Cobalt Rush palette: cobalt stage, milk-white core, gold warmth at the apex.

const VERT = `
attribute vec2 p;
void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uOpen;

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
  return v;
}
float arch(vec2 p, float R, float cy){
  if (p.y > cy) return abs(length(p - vec2(0.0, cy)) - R);
  return abs(abs(p.x) - R);
}

void main(){
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  uv += uMouse * 0.02;

  float aspect = uRes.x / uRes.y;
  float R = mix(0.40, 0.62, uOpen) * min(1.0, aspect * 0.78);
  float cy = mix(0.06, -0.02, uOpen);

  float t = uTime * 0.18;
  float n = fbm(uv * 2.6 + vec2(t, -t * 0.7));
  vec2 w = uv + (n - 0.5) * 0.035;
  float d = arch(w, R, cy);

  float ang = atan(w.y - cy, w.x);
  float flow = fbm(vec2(ang * 3.0 - uTime * 0.35, w.y * 3.0 + uTime * 0.2));
  float apex = smoothstep(cy - 0.35, cy + R, uv.y);
  float legs = smoothstep(-0.62, cy, uv.y);

  float core = exp(-d * 120.0) * (0.75 + 0.5 * flow);
  float glow = exp(-d * 14.0) * (0.55 + 0.6 * flow);
  float haze = exp(-d * 3.2);

  vec3 deep   = vec3(0.039, 0.102, 0.290);   // #0A1A4A navy
  vec3 royal  = vec3(0.106, 0.227, 0.612);   // #1B3A9C
  vec3 cobalt = vec3(0.165, 0.325, 0.765);   // #2A53C3
  vec3 ice    = vec3(0.62, 0.74, 1.0);
  vec3 milk   = vec3(0.98, 0.99, 1.0);       // #FAFCFF
  vec3 gold   = vec3(0.96, 0.86, 0.48);      // #F5DC7A

  // cobalt stage: bright in the middle, royal / navy at the edges
  float r = length(uv * vec2(0.8, 1.0));
  vec3 col = mix(cobalt, royal, smoothstep(0.15, 0.95, r));
  col = mix(col, deep, smoothstep(0.75, 1.35, r));

  float inside = (uv.y > cy) ? step(length(uv - vec2(0.0, cy)), R) : step(abs(uv.x), R);
  col += ice * inside * smoothstep(-0.6, cy + R, uv.y) * 0.08 * (0.6 + n);

  col += ice * haze * 0.14 * legs;
  col += mix(ice, gold, apex * 0.35) * glow * (0.28 + 0.5 * apex) * legs;
  col += milk * core * (0.7 + 1.0 * apex) * legs;

  // floor bounce
  col += royal * exp(-abs(uv.y + 0.5) * 9.0) * exp(-abs(uv.x) * 2.2) * 0.3;

  // soft shoulder so highlights roll off instead of clipping
  col = col / (1.0 + max(col - 1.0, 0.0));
  col = min(col, vec3(1.0));
  col += (hash(gl_FragCoord.xy + uTime) - 0.5) / 255.0;
  gl_FragColor = vec4(col, 1.0);
}`;

export function createHalo(canvas) {
  const gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: false, powerPreference: 'high-performance' });
  if (!gl) return null;

  const sh = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s));
    return s;
  };
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const u = {
    res: gl.getUniformLocation(prog, 'uRes'),
    time: gl.getUniformLocation(prog, 'uTime'),
    mouse: gl.getUniformLocation(prog, 'uMouse'),
    open: gl.getUniformLocation(prog, 'uOpen'),
  };

  const state = { open: 0, mx: 0, my: 0, tx: 0, ty: 0, visible: true };
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

  function resize() {
    canvas.width = Math.round(canvas.clientWidth * dpr);
    canvas.height = Math.round(canvas.clientHeight * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
  }
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  const io = new IntersectionObserver(([e]) => { state.visible = e.isIntersecting; });
  io.observe(canvas);

  const start = performance.now();
  let raf = 0;
  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (!state.visible) return;
    state.mx += (state.tx - state.mx) * 0.05;
    state.my += (state.ty - state.my) * 0.05;
    gl.uniform2f(u.res, canvas.width, canvas.height);
    gl.uniform1f(u.time, (now - start) / 1000);
    gl.uniform2f(u.mouse, state.mx, state.my);
    gl.uniform1f(u.open, state.open);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  raf = requestAnimationFrame(frame);

  return {
    setMouse(x, y) { state.tx = x; state.ty = y; },
    setOpen(v) { state.open = v; },
    destroy() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
    },
  };
}
