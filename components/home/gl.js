// WebGL backdrops for the home page.
// BEAM: adapted from ThreeUI "Laser / Atmospheric Blade" (MIT, (c) Meng To). RAYS: adapted from react-bits "LightRays" (David Haz, MIT + Commons Clause).
export const BEAM = `
precision highp float;
uniform vec2 resolution;
uniform vec2 pointer;
uniform float time;
float hash21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vnoise(vec2 p){vec2 i=floor(p);vec2 f=fract(p);vec2 u=f*f*(3.0-2.0*f);return mix(mix(hash21(i),hash21(i+vec2(1.0,0.0)),u.x),mix(hash21(i+vec2(0.0,1.0)),hash21(i+vec2(1.0)),u.x),u.y);}
float fbm(vec2 p){float r=0.0;float w=0.54;for(int i=0;i<4;i++){r+=vnoise(p)*w;p=mat2(1.62,1.21,-1.21,1.62)*p+9.13;w*=0.48;}return r;}
vec2 prof(float d,float c,float g){return vec2(exp(-pow(d/c,2.0)),exp(-pow(d/g,1.25)));}
void main(){
float m=min(resolution.x,resolution.y);
vec2 p=(gl_FragCoord.xy*2.0-resolution.xy)/m;
vec2 q=pointer-0.5;
float center=resolution.x/m*0.54+q.x*0.16+sin(time*0.21)*0.025;
float tilt=q.x*0.055+sin(time*0.13)*0.018;
float d=abs(p.x-center-p.y*tilt);
float vm=smoothstep(-1.0,0.1,p.y);
vec2 beam=prof(d,0.0028,0.052);
vec2 fu=vec2(p.x*3.4,p.y*2.15-time*0.075);
fu.x+=sin(p.y*3.2-time*0.17)*0.18;
float fn=fbm(fu+q*0.35);
float fog=smoothstep(0.34,0.78,fn)*exp(-pow(d/0.24,1.35))*vm*1.15;
float md=abs(abs(p.x-center+p.y*tilt*0.35)-0.105);
vec2 mir=prof(md,0.0011,0.016);
float mm=vm*(0.35+0.65*fn);
vec3 tint=vec3(1.0,0.97,0.92);
vec3 col=vec3(0.006,0.006,0.007);
col+=tint*fog*0.34;
col+=tint*beam.y*vm*(0.48+0.06*sin(time*1.1));
col+=vec3(1.0)*beam.x*vm*1.65;
col+=tint*mir.y*mm*0.12;
col+=vec3(1.0)*mir.x*mm*0.35;
col=col/(col+vec3(0.72));
col=pow(max(col,vec3(0.0)),vec3(0.82));
gl_FragColor=vec4(col,1.0);
}`;

export const RAYS = "#version 300 es\n" + `precision highp float;
uniform vec2 resolution;
uniform float scale;
uniform float time;
uniform vec2 source;
uniform vec2 aim;
uniform float reach;
out vec4 fragColor;
const float SPREAD = 0.5;
const float LEN = 3.0;
const float SHARP = 0.9;
const float GLOW = 0.2;
const float HAZE = 0.25;
float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = p - i;
  vec2 w = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), w.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), w.x), w.y);
}
float shape(float s, float wd) {
  float e = max(mix(0.5, 0.08, SHARP), wd);
  return mix(s, smoothstep(0.62 - e, 0.62 + e, s), SHARP);
}
void main() {
  vec2 coord = vec2(gl_FragCoord.x, resolution.y - gl_FragCoord.y) / scale;
  vec2 delta = coord - source;
  float dist = length(delta);
  vec2 dir = delta / max(dist, 1e-4);
  float angle = dot(dir, aim);
  float slope = fwidth(angle) * 1.7;
  float depth = dist / reach;
  float src = exp(-depth * depth * 9.0) * 0.9 + exp(-depth * 3.2) * 0.25;
  float glow = GLOW * src * smoothstep(-0.2, 0.6, angle);
  float env = pow(max(angle, 0.0), 1.0 / SPREAD) * clamp(1.0 - dist / (reach * LEN), 0.0, 1.0) * clamp(1.0 - dist / reach, 0.5, 1.0);
  if (env * 1.6 + glow < 0.0015) {
    fragColor = vec4(0.0);
    return;
  }
  float pA = angle * 61.5764 + time * 1.5;
  float pB = -angle * 35.8929 + time * 1.5;
  float pC = angle * 38.0785 + time * 1.1;
  float pD = -angle * 30.6398 + time * 1.1;
  float sA = clamp(0.75 + 0.15 * sin(pA) + 0.2 * cos(pB), 0.0, 1.0);
  float sB = clamp(0.75 + 0.15 * sin(pC) + 0.2 * cos(pD), 0.0, 1.0);
  float wA = abs(0.15 * 36.2214 * cos(pA) + 0.2 * 21.11349 * sin(pB)) * slope;
  float wB = abs(0.15 * 22.3991 * cos(pC) + 0.2 * 18.0234 * sin(pD)) * slope;
  float ray = env * (0.5 * shape(sA, wA) + 0.4 * shape(sB, wB));
  float around = atan(aim.x * dir.y - aim.y * dir.x, angle);
  vec2 drift = vec2(around * 2.2 + time * 0.035, depth * 2.6 - time * 0.11);
  float fog = 0.65 * vnoise(drift * vec2(3.0, 1.0)) + 0.35 * vnoise(drift * vec2(7.0, 2.3) + 4.1);
  ray *= mix(1.0, 0.25 + 1.2 * fog, HAZE);
  float light = ray + glow;
  float near = clamp(1.2 - dist / (resolution.y / scale), 0.0, 1.0);
  vec3 hue = vec3(0.1, 0.3, 0.5) + near * vec3(0.8, 0.6, 0.5);
  float grain = (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  float level = light < 0.75 ? light : 0.75 + 0.25 * (1.0 - exp(-(light - 0.75) / 0.25));
  float top = max(hue.r, max(hue.g, hue.b));
  hue = mix(hue, vec3(top), smoothstep(0.8, 1.0, level) * 0.45);
  vec3 shown = clamp(hue * level, 0.0, 1.0) * level;
  fragColor = vec4(clamp(shown + grain, 0.0, level), level);
}`;

const VERT = "attribute vec2 position;void main(){gl_Position=vec4(position,0.0,1.0);}";
const VERT2 = "#version 300 es\nvoid main(){gl_Position=vec4(gl_VertexID==1?3.0:-1.0,gl_VertexID==2?3.0:-1.0,0.0,1.0);}";

// Draws one full-screen shader into a canvas; returns a cleanup function.
// kind "beam": blade of light parked on the right. kind "rays": light from above that leans toward the pointer.
export function mountGl(el, kind) {
  const rays = kind === "rays";
  const gl = el.getContext(rays ? "webgl2" : "webgl", { antialias: false, alpha: rays });
  if (!gl) return () => {};
  const sh = (type, src) => { const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); return o; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, rays ? VERT2 : VERT));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, rays ? RAYS : BEAM));
  gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return () => {};
  gl.useProgram(pr);
  if (!rays) {
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(pr, "position");
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  }
  const u = (n) => gl.getUniformLocation(pr, n);
  const uR = u("resolution"), uT = u("time"), uP = u("pointer"), uS = u("scale"), uO = u("source"), uA = u("aim"), uL = u("reach");
  const host = el.parentElement;
  const r = { raf: 0, on: true, px: 0.5, py: 0.5, tx: 0.5, ty: 0.5 };
  const move = (e) => { const b = el.getBoundingClientRect(); r.tx = (e.clientX - b.left) / b.width; r.ty = 1 - (e.clientY - b.top) / b.height; };
  host.addEventListener("pointermove", move);
  const io = new IntersectionObserver((es) => { r.on = es[0].isIntersecting; });
  io.observe(el);
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const t0 = performance.now();
  const draw = (now) => {
    const cw = el.clientWidth, ch = el.clientHeight;
    if (r.on && cw && ch) {
      const d = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.round(cw * d), h = Math.round(ch * d);
      if (el.width !== w || el.height !== h) { el.width = w; el.height = h; }
      r.px += (r.tx - r.px) * 0.06; r.py += (r.ty - r.py) * 0.06;
      gl.viewport(0, 0, w, h);
      gl.uniform2f(uR, w, h);
      gl.uniform1f(uT, still ? 9 : 9 + (now - t0) / 1000);
      if (rays) {
        // the light source sits above the top edge; its aim leans a tenth of the way to the pointer
        const sx = cw * 0.5, sy = ch * -0.2;
        let ax = r.px * cw - sx, ay = (1 - r.py) * ch - sy;
        const al = Math.hypot(ax, ay) || 1;
        ax = (ax / al) * 0.1; ay = 1 + (ay / al - 1) * 0.1;
        const bl = Math.hypot(ax, ay) || 1;
        gl.uniform1f(uS, w / cw);
        gl.uniform2f(uO, sx, sy);
        gl.uniform2f(uA, ax / bl, ay / bl);
        gl.uniform1f(uL, Math.max(cw, ch));
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      } else {
        gl.uniform2f(uP, r.px, r.py);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }
    }
    if (!still) r.raf = requestAnimationFrame(draw);
  };
  r.raf = requestAnimationFrame(draw);
  return () => { cancelAnimationFrame(r.raf); host.removeEventListener("pointermove", move); io.disconnect(); };
}
