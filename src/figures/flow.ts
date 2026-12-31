/* The hand of light and the services beam, drawn as strands. Everything repeats every LOOP seconds.
   Point attributes a = (distance along strand 0..1, phase, heat, mode).
   Modes: 0 drifts, 1 turns with the core, 2 shows only near the pointer, 3 stays still.
   Ported from the approved design: shaders, numbers and seeds are unchanged. */
import { type Attrs, type Figure, type Target, type View, createGL, rng } from "./gl";
import { HAND } from "./hand";

type Rand = () => number;
type Strand = { p: number[]; t0: number; t1: number; w: number; h: number; b: (t: number) => number; m?: number };
type Dot = { p: number[]; t: number; w: number; h: number; b?: number; m?: number };
type Scene = {
  lines: Strand[]; dots: Dot[]; inLines?: Strand[]; inDots?: Dot[];
  solid?: typeof HAND; C?: number[]; O: [number, number]; rock: number; light: string; sway: number; push: number;
};
const LOOP = 12;

const createFlow = (cv: HTMLCanvasElement | OffscreenCanvas, S: Scene): Figure | null => {
  const K = createGL(cv);
  if (!K) return null;
  const { gl, prog, mesh, target, fsq, tri, bind, bloom } = K;
  const common = `uniform float T,A,Sc,I;uniform vec2 O,M,Rt,Rs;uniform vec3 C;const float TAU=6.28318;
  vec3 rt(vec3 p,vec2 r){float c=cos(r.x),s=sin(r.x);p.xz=mat2(c,-s,s,c)*p.xz;c=cos(r.y);s=sin(r.y);p.yz=mat2(c,-s,s,c)*p.yz;return p;}
  vec4 proj(vec3 p){float w=1.-p.z/62.;vec2 q=p.xy*Sc/w+O;return vec4(q.x/A*2.,q.y*2.,-p.z*.012,1);}
  vec3 place(vec3 p,vec4 a){if(a.w<.5||(a.w>1.5&&a.w<2.5)){float t=a.x*a.x,w=a.y;p.x+=t*sin(T*TAU+w+p.y*.14)*.9*Sw;p.y+=t*(sin(T*TAU+p.x*.13+w*.35)*1.7+sin(T*TAU*2.+p.x*.3+w)*.45)*Sw;p.z+=t*cos(T*TAU+p.x*.1+w)*1.6*Sw;}
    if(a.w>.5&&a.w<1.5){p=rt(p-C,Rs+vec2(T*TAU,0.))+C;}return rt(p,Rt);}
  vec4 away(vec4 g,float t){vec2 e=g.xy-M;e.x*=A;g.xy+=normalize(e+1e-4)*vec2(1./A,1)*exp(-dot(e,e)*16.)*Pu*t;return g;}
  float near(vec4 g){vec2 e=g.xy-M;e.x*=A;return exp(-dot(e,e)*9.);}`.replace('uniform vec3 C;', `uniform vec3 C;const float Sw=${S.sway.toFixed(2)},Pu=${S.push.toFixed(2)};`);
  const line = prog(common + `in vec3 p;in vec4 a;in float b;out vec4 c;void main(){vec3 w=place(p,a);vec4 g=proj(w);float tw=a.w>1.5&&a.w<2.5?near(g):1.;gl_Position=a.w>.5&&a.w<1.5?g:away(g,.25+a.x);gl_Position.z-=.012;
    float ph=fract(a.x*1.15-T*(a.z>.5?2.:1.)+a.y*.159),pu=exp(-pow((ph-.5)*13.,2.))*step(.45,a.z);float k=a.w>.5&&a.w<1.5?1.:smoothstep(I*1.25,I*1.25-.2,a.x-.0001);
    float dep=smoothstep(-13.,12.,w.z)*.75+.25;vec3 col=mix(vec3(.10,.46,.45),vec3(.60,.96,.90),a.z*a.z);col=mix(col,vec3(1.),clamp(pu*.7+max(b-1.,0.)*.5,0.,1.));c=vec4(col*(.10+.14*a.z+pu*.75)*b*k*dep*tw,1);}`, `in vec4 c;out vec4 o;void main(){o=c;}`);
  const star = prog(common + `in vec3 p;in vec4 a;in float b;uniform float Px;out vec4 c;void main(){vec3 w=place(p,a);vec4 g=proj(w);float tw=a.w>1.5&&a.w<2.5?near(g):1.;gl_Position=a.w>.5&&a.w<1.5?g:away(g,a.x);gl_Position.z-=.012;tw*=.5+.5*sin(T*TAU*(1.+floor(a.z*3.))+a.y*5.);
    float k=a.w>.5&&a.w<1.5?1.:smoothstep(I*1.3,I*1.3-.3,a.x-.0001);gl_PointSize=Px*(1.1+a.z*a.z*3.+max(b-1.,0.)*7.);c=vec4(mix(vec3(.35,.88,.82),vec3(1.),a.z)*min(b,1.)*tw*k*.85*smoothstep(-15.,6.,w.z),1);}`, `in vec4 c;out vec4 o;void main(){float d=length(gl_PointCoord-.5)*2.;o=vec4(c.rgb*max(exp(-d*d*3.2)-.04,0.),1);}`);
  const skin = prog(common + `in vec3 p,n;in vec2 s;out vec3 N;out vec2 Q;void main(){Q=s;N=rt(n,Rt);gl_Position=proj(rt(p,Rt));}`, `in vec3 N;in vec2 Q;out vec4 o;uniform float T,I;void main(){vec3 n=normalize(N);float L=max(dot(n,normalize(vec3(-.45,.72,.62))),0.),F=pow(1.-abs(n.z),2.4);
    float g=Q.x*3.6+sin(Q.y*.55)*.5,w=fwidth(g),l=(1.-smoothstep(w*.5,w*1.5,abs(fract(g)-.5)))*smoothstep(1.1,.3,w);float r=Q.y*1.1,w2=fwidth(r),l2=(1.-smoothstep(w2*.4,w2*1.4,abs(fract(r)-.5)))*smoothstep(1.,.3,w2);
    vec3 teal=vec3(.07,.34,.32),mint=vec3(.55,.93,.87);float e=smoothstep(8.2,3.,Q.y),sh=pow(L,1.5);vec3 k=vec3(.003,.014,.015)+(teal*sh*.75+mint*pow(L,5.)*.30)*e+mix(teal,vec3(1),pow(L,1.3))*(l*.75+l2*.10)*(.07+sh)*mix(.6,1.,e)+mint*F*(.07+.5*L)*e;
    float sc=exp(-pow((Q.y-(9.-24.*T))*.9,2.));k+=mint*sc*(l+.08)*.6*e;float hs=fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9,78.2)))*43758.5);if(Q.y>5.+hs*2.6)discard;o=vec4(k*smoothstep(0.,.5,I),1);}`);
  const back = prog(fsq, `in vec2 uv;out vec4 o;uniform float A;uniform vec2 O;void main(){vec2 p=(uv-.5)*vec2(A,1);float d=length((p-O-vec2(${S.light}))*vec2(.72,1.));vec3 k=vec3(.006,.012,.013)+vec3(.05,.21,.20)*exp(-d*d*5.5)*.85;vec2 q=p-vec2(-A*.5,.55);k+=vec3(.06,.2,.19)*exp(-dot(q,q)*2.2)*.8;o=vec4(k,1);}`);
  const out = prog(fsq, `in vec2 uv;out vec4 o;uniform sampler2D a,b,d;float h(vec2 p){return fract(sin(dot(p,vec2(12.99,78.23)))*43758.5);}void main(){vec3 k=texture(a,uv).rgb+texture(b,uv).rgb*.55+texture(d,uv).rgb*.7;k=1.-exp(-k*1.28);vec2 q=uv-.5;k*=1.-smoothstep(.45,1.05,length(q*vec2(1.05,1.25)))*.75;k*=mix(.62,1.,smoothstep(0.,.2,uv.y));k*=1.-.5*smoothstep(.8,.98,uv.x);k+=(h(uv*917.)-.5)/200.;o=vec4(k,1);}`);

  const pack = (L: Strand[]) => {
    let n = 0, e = 0;
    for (const l of L) { n += l.p.length / 3; e += l.p.length / 3 - 1; }
    const p = new Float32Array(n * 3), a = new Float32Array(n * 4), b = new Float32Array(n), ix = new Uint32Array(e * 2);
    let k = 0, q = 0;
    for (const l of L) {
      const m = l.p.length / 3;
      p.set(l.p, k * 3);
      for (let i = 0; i < m; i++) {
        a.set([l.t0 + (l.t1 - l.t0) * i / (m - 1), l.w, l.h, l.m || 0], (k + i) * 4);
        b[k + i] = l.b(i / (m - 1));
        if (i < m - 1) { ix[q++] = k + i; ix[q++] = k + i + 1; }
      }
      k += m;
    }
    return { v: mesh(line, { p: [p, 3], a: [a, 4], b: [b, 1] }, ix), n: q };
  };
  const points = (D: Dot[]) => {
    const attrs: Attrs = {
      p: [new Float32Array(D.flatMap(d => d.p)), 3],
      a: [new Float32Array(D.flatMap(d => [d.t, d.w, d.h, d.m || 0])), 4],
      b: [new Float32Array(D.map(d => d.b ?? 1)), 1],
    };
    return { v: mesh(star, attrs), n: D.length };
  };
  const l1 = pack(S.lines), d1 = points(S.dots), l2 = S.inLines && pack(S.inLines), d2 = S.inDots && points(S.inDots), solid = S.solid, C = S.C ?? [0, 0, 0];
  const sk = solid && mesh(skin, { p: [new Float32Array(solid.p), 3], n: [new Float32Array(solid.n), 3], s: [new Float32Array(solid.s), 2] }, new Uint32Array(solid.f));

  let H: Target | undefined, G: Target[] = [], W = 0, Hh = 0;
  const st = { mx: 9, my: 9, rx: 0, ry: 0, tx: 0, ty: 0, foc: 3 };
  const view: View = { k: 1, ox: S.O[0], oy: S.O[1] };

  const size = (w: number, h: number) => {
    if (w === W && h === Hh) return;
    W = w; Hh = h; cv.width = w; cv.height = h;
    H?.free(); G.forEach(q => q.free());
    H = target(w, h, true);
    G = [2, 2, 4, 4].map(d => target(Math.max(2, w >> d), Math.max(2, h >> d)));
  };
  const draw = (t: number) => {
    if (!H) return;
    const T = (t / LOOP) % 1, sw = Math.sin(T * 6.2832);
    st.rx += (st.tx - st.rx) * .06; st.ry += (st.ty - st.ry) * .06;
    const com = (p: typeof line) => {
      gl.useProgram(p.id); const u = p.u;
      gl.uniform1f(u("T"), T); gl.uniform1f(u("A"), W / Hh); gl.uniform1f(u("Sc"), .0268 * view.k); gl.uniform1f(u("I"), 1);
      gl.uniform2f(u("O"), view.ox, view.oy); gl.uniform2f(u("M"), st.mx, st.my);
      gl.uniform2f(u("Rt"), st.rx + sw * S.rock, st.ry); gl.uniform2f(u("Rs"), st.rx, st.ry + .25);
      gl.uniform3f(u("C"), C[0], C[1], C[2]); gl.uniform1f(u("Px"), Hh / 900 * 1.25 * view.k);
      return u;
    };
    const L = (l: typeof l1) => { com(line); gl.bindVertexArray(l.v); gl.drawElements(gl.LINES, l.n, gl.UNSIGNED_INT, 0); };
    const D = (d: typeof d1) => { com(star); gl.bindVertexArray(d.v); gl.drawArrays(gl.POINTS, 0, d.n); };
    gl.bindFramebuffer(gl.FRAMEBUFFER, H.f); gl.viewport(0, 0, W, Hh);
    gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.depthMask(true); gl.clear(gl.DEPTH_BUFFER_BIT);
    com(back); tri();
    gl.enable(gl.DEPTH_TEST);
    if (solid && sk) { com(skin); gl.bindVertexArray(sk); gl.drawElements(gl.TRIANGLES, solid.f.length, gl.UNSIGNED_INT, 0); }
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.depthMask(false);
    L(l1); D(d1); if (l2) L(l2); if (d2) D(d2);
    gl.depthMask(true);
    bloom(H, G, .22);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, Hh);
    const u = com(out);
    bind(H, 0); bind(G[1], 1); bind(G[3], 2);
    gl.uniform1i(u("a"), 0); gl.uniform1i(u("b"), 1); gl.uniform1i(u("d"), 2);
    tri();
  };
  return { size, draw, st, view };
};

// strands that drift away on a smooth current
type DriftOpts = { dir: number[]; cy?: number; fan?: number; lane: number; w: number; len: number; ease?: number; n?: number };
const drift = (P: number[], D: number[], o: DriftOpts): number[] => { const n = o.n || 70, p: number[] = []; for (let s = 0; s < n; s++) { const t = s / (n - 1); p.push(...P); const [x, y] = P, w = o.w, T = [o.dir[0], o.dir[1] + (y - (o.cy || 0)) / 9 * (o.fan ?? .8) + o.lane * .38 + Math.sin(x * .2 + y * .25 + w * .22) * .6 * (.35 + t), Math.cos(x * .17 + y * .2) * .35], l = Math.hypot(...T), e = (o.ease || .09) + t * .06; D = D.map((d, i) => d + (T[i] / l - d) * e); const dl = Math.hypot(...D); P = P.map((q, i) => q + D[i] / dl * o.len * (.75 + t * 1.15)); } return p; };
const strand = (R: Rand, p: number[], t0: number, t1: number, b: (t: number) => number): Strand => ({ p, t0, t1, w: R() * 6.28, h: R(), b });
const haze = (R: Rand, D: Dot[], n: number) => { for (let i = 0; i < n; i++) D.push({ p: [(R() - .5) * 78, (R() - .5) * 44, (R() - .5) * 18], t: 1, w: R() * 6.28, h: R() * .7, b: R() < .03 ? 1.9 : .45 }); };
// nodes joined to their nearest neighbours
const web = (N: number[][], near: number, max: number) => { const e: number[][] = []; N.forEach((a, i) => N.map((b, j) => [Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), j]).sort((p, q) => p[0] - q[0]).slice(1, near + 1).forEach(([d, j]) => { if (d < max) e.push([i, j]); })); return e; };
export const createHand = (cv: HTMLCanvasElement | OffscreenCanvas) => {
  const R = rng(17), H = HAND, lines: Strand[] = [], dots: Dot[] = [], V = (i: number) => [0, 1, 2].map(k => H.p[i * 3 + k]), wr: number[] = [], sf: number[] = []; for (let i = 0; i < H.s.length / 2; i++) (H.s[i * 2 + 1] > 5.2 ? wr : sf).push(i);
  const C = [-5.2, 14.6, 2];
  for (let i = 0; i < 1500; i++) { const e = i < 1150 ? wr[R() * wr.length | 0] : sf[R() * sf.length | 0], n = [0, 1, 2].map(k => H.n[e * 3 + k]), P = V(e).map((q, k) => q + n[k] * .08 + (R() - .5) * .5), w = R() * 6.28, far = i >= 1150, L = strand(R, drift(P, [1, .1 + n[1] * .25, n[2] * .2], { dir: [1, -.12], cy: -4, fan: far ? .5 : 1.05, lane: (R() + R() - 1) * 1.7, w, len: .20 + R() ** 1.5 * .5, n: 76 }), 0, 1, t => (far ? .55 : 1.15) * Math.min(1, t * 9 + .15) * (1 - t) ** .6); lines.push(L); for (let k = 0; k < 4; k++) { const q = (R() * 75 | 0) * 3; dots.push({ p: [0, 1, 2].map(d => L.p[q + d] + (R() - .5) * 1.4), t: q / 228, w, h: R(), b: .8 }); } }
  // light gathering from the palm into the thing being built
  const up: number[] = []; for (let i = 0; i < H.s.length / 2; i++) { const s = H.s[i * 2 + 1]; if (s < 4 && s > -4.5 && H.n[i * 3 + 1] > .35) up.push(i); }
  for (let i = 0; i < 430; i++) { const tip = i < 170, e = tip ? H.tips[i % 5] : up[R() * up.length | 0], P = V(e).map(q => q + (R() - .5) * (tip ? .5 : .7)), a = R() * 6.283, v = R() * 2 - 1, q = Math.sqrt(1 - v * v), rr = 2 + R() * 2, Q = [C[0] + Math.cos(a) * q * rr, C[1] + v * rr, C[2] + Math.sin(a) * q * rr], lift = 3 + R() * 4, k1 = [P[0] + (R() - .5) * 2 + (tip ? -.8 : 0), P[1] + lift, P[2] + (R() - .5) * 2], k2 = [Q[0] + (R() - .5) * 5, Q[1] - 4 - R() * 2, Q[2] + (R() - .5) * 5], p: number[] = []; for (let s = 0; s < 46; s++) { const t = s / 45, u = 1 - t; p.push(...P.map((c, k) => u ** 3 * c + 3 * u * u * t * k1[k] + 3 * u * t * t * k2[k] + t ** 3 * Q[k])); } const L: Strand = { ...strand(R, p, .02, .5, t => (tip ? .95 : .75) * (.35 + 1.2 * (t - .5) ** 2 * 2)), m: 3 }; lines.push(L); for (let k = 0; k < 6; k++) { const q = (R() * 45 | 0) * 3; dots.push({ p: [0, 1, 2].map(d => p[q + d] + (R() - .5) * 1.1), t: .2, w: L.w, h: R(), b: R() < .07 ? 1.6 : 1, m: 3 }); } }
  const N: number[][] = []; for (let i = 0; i < 90; i++) { const u = 1 - 2 * (i + .5) / 90, t = i * 2.39996, q = Math.sqrt(1 - u * u), r = i % 3 ? 4.3 : 2.6; N.push([C[0] + Math.cos(t) * q * r, C[1] + u * r, C[2] + Math.sin(t) * q * r]); }
  const inLines: Strand[] = web(N, 5, 3.1).map(([a, b]) => ({ p: [...N[a], ...N[b]], t0: 0, t1: 1, w: R() * 6.28, h: R(), m: 1, b: () => 2.2 })); const inDots: Dot[] = N.map((p, i) => ({ p, t: 0, w: R() * 6.28, h: .5 + R() * .5, m: 1, b: i % 5 ? 1.15 : 1.9 })); for (let i = 0; i < 500; i++) { const u = R() * 2 - 1, t = R() * 6.28, q = Math.sqrt(1 - u * u), r = (i < 260 ? 1.6 : 6.4) * Math.cbrt(R()); inDots.push({ p: [C[0] + Math.cos(t) * q * r, C[1] + u * r, C[2] + Math.sin(t) * q * r], t: 0, w: R() * 6.28, h: R(), m: 1, b: .8 }); }
  haze(R, dots, 800); return createFlow(cv, { lines, dots, inLines, inDots, solid: H, C, O: [.185, -.165], rock: .05, light: '-.06,.24', sway: 1, push: .13 });
};

/** The beam of light the service cards turn around. */
export const createBeam = (cv: HTMLCanvasElement | OffscreenCanvas) => {
  const R = rng(7), lines: Strand[] = [], dots: Dot[] = [];
  for (let i = 0; i < 520; i++) {
    const a = R() * 6.283, r = .12 + R() ** 2.6 * (i < 380 ? 1.5 : 6), w = R() * 6.28, tw = 1.2 + R() * 1.8, p: number[] = [];
    for (let s = 0; s < 60; s++) { const t = s / 59, y = -23 + t * 46, q = a + t * tw * 3; p.push(Math.cos(q) * r * (1 + .5 * Math.sin(t * 9 + w)), y, Math.sin(q) * r); }
    lines.push(strand(R, p, .25, .95, () => i < 380 ? .62 : .42));
    for (let k = 0; k < 3; k++) { const q = (R() * 59 | 0) * 3; dots.push({ p: [p[q] + (R() - .5) * 2, p[q + 1], p[q + 2]], t: .5, w, h: R(), b: R() < .05 ? 1.6 : .8 }); }
  }
  haze(R, dots, 260);
  return createFlow(cv, { lines, dots, O: [0, 0], rock: .3, light: '.0,.0', sway: .35, push: .1 });
};
