/* The NEURIS figure: a twisting veil of fine mesh around a dense core of points.
   Three regions from top to bottom stand for answers, voice and face. Repeats every LOOP seconds. */
import { type Figure, type Target, type View, createGL, rng } from "./gl";

const LOOP = 12;

/** lite draws a lighter mesh, for phones. */
export const createColumn = (cv: HTMLCanvasElement | OffscreenCanvas, lite = false): Figure | null => {
  const K = createGL(cv);
  if (!K) return null;
  const { gl, prog, mesh, target, fsq, tri, bind, bloom } = K, R = rng(23);
  const U = lite ? 204 : 300, V = lite ? 300 : 420, pts = new Float32Array((U + 1) * V * 2), li: number[] = []; let k = 0;
  for (let j = 0; j < V; j++) for (let i = 0; i <= U; i++) { pts[k++] = i / U; pts[k++] = j / (V - 1); if (i < U && j % 2 === 0) li.push(j * (U + 1) + i, j * (U + 1) + i + 1); if (j < V - 1 && i % 6 === 0) li.push(j * (U + 1) + i, (j + 1) * (U + 1) + i); }
  const M = 9000, core = new Float32Array(M * 4), ca = new Float32Array(M * 2); for (let i = 0; i < M; i++) { const h = R(), c = [.80, .47, .17][i % 3]; const y = i % 5 === 4 ? h : Math.min(1, Math.max(0, c + (R() + R() + R() - 1.5) * .13)); core.set([R(), y, Math.sqrt(R()), R()], i * 4); ca.set([R(), i % 3], i * 2); }
  // loose network at the foot
  const nd: number[][] = [], ne: number[] = []; for (let i = 0; i < 260; i++) { const a = R() * 6.283, r = 1.2 + R() * 4.6, y = -14.2 + R() ** 1.6 * 8; nd.push([Math.cos(a) * r, y, Math.sin(a) * r]); } nd.forEach((a, i) => nd.map((b, j) => [Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), j]).sort((p, q) => p[0] - q[0]).slice(1, 4).forEach(([d, j]) => { if (d < 3.4) ne.push(i, j); }));
  const common = `uniform float T,A,Sc,Foc;uniform vec2 O,M,Rt;const float TAU=6.28318;
  vec3 turn(vec3 p){float c=cos(Rt.x),s=sin(Rt.x);p.xz=mat2(c,-s,s,c)*p.xz;c=cos(Rt.y);s=sin(Rt.y);p.yz=mat2(c,-s,s,c)*p.yz;return p;}
  vec4 proj(vec3 p){float w=1.-p.z/58.;vec2 q=p.xy*Sc/w+O;return vec4(q.x/A*2.,q.y*2.,-p.z*.012,1);}
  float rad(float a,float v){float t=T*TAU,r=3.1+1.9*sin(v*9.2+.7)+1.1*sin(v*17.+1.9);r=max(r,1.25);float w=v*7.5;
    r+=1.35*sin(a*2.+w+sin(t)*.6)*(.5+.5*sin(v*6.+1.))+.75*sin(a*3.-w*1.7+t)+.42*sin(a*5.+w*2.3-t)+.26*sin(a*8.-v*31.+t*2.);
    float f=pow(max(0.,sin(a+w*.8+sin(t)*.4)),9.);return r+f*(2.7+1.4*sin(v*13.-t));}
  vec3 surf(vec2 u){float v=u.y,a=u.x*TAU;float r=rad(a,v);vec3 p=vec3(cos(a)*r,(v-.5)*31.,sin(a)*r*.85);p.x+=sin(v*5.2+T*TAU)*1.1+sin(v*11.)*.5;p.z+=cos(v*4.4)*.9;p.y+=sin(a*2.+v*14.)*.55;return p;}
  float band(float v){vec3 c=vec3(.80,.47,.17);vec3 d=(v-c)/.12;vec3 e=exp(-d*d);if(Foc>2.5)return .5+.5*max(e.x,max(e.y,e.z));return Foc<.5?e.x:Foc<1.5?e.y:e.z;}
  vec4 lens(vec4 g){vec2 e=g.xy-M;e.x*=A;float m=dot(e,e);g.xy+=normalize(e+1e-4)*vec2(1./A,1)*exp(-m*26.)*.10;return g;}`;
  const veil = prog(common + `in vec2 p;uniform float Pt,Px;out vec4 c;void main(){vec3 q=surf(p),dx=surf(p+vec2(.004,0))-q,dy=surf(p+vec2(0,.003))-q;vec3 n=normalize(turn(cross(dx,dy))),w=turn(q);gl_Position=lens(proj(w));
    float rim=pow(1.-abs(n.z),2.4),L=max(dot(n,normalize(vec3(-.7,.5,.5))),0.),b=band(p.y),end=smoothstep(0.,.10,p.y)*smoothstep(1.,.93,p.y);float pulse=exp(-pow((fract(p.y+T*2.)-.5)*14.,2.));
    vec3 col=mix(vec3(.20,.62,.58),vec3(.93,1.,.98),clamp(rim*1.1+L*.4,0.,1.));float al=(.018+rim*.34+L*L*.10)*(.55+b*.75)*(1.+pulse*.9)*(n.z>0.?1.:.55)*end;
    c=vec4(col*al*(Pt>.5?1.25:.50),1);gl_PointSize=Px*(1.+rim*.9);}`, `in vec4 c;out vec4 o;void main(){o=vec4(c.rgb,1);}`);
  const heart = prog(common + `in vec4 p;in vec2 a;uniform float Px;out vec4 c;void main(){float an=p.x*TAU+T*TAU*(a.y>.5?1.:-1.);float r=rad(an,p.y)*p.z*.72;vec3 q=vec3(cos(an)*r,(p.y-.5)*31.,sin(an)*r*.85);q.x+=sin(p.y*5.2+T*TAU)*1.1+sin(p.y*11.)*.5;q.z+=cos(p.y*4.4)*.9;vec3 w=turn(q);gl_Position=lens(proj(w));
    float b=band(p.y),tw=.5+.5*sin(T*TAU*(1.+floor(p.w*4.))+a.x*40.);vec3 pr=.5+.5*cos(TAU*(p.y*2.2+p.x+vec3(0.,.33,.67)));vec3 col=mix(vec3(.45,.95,.88),vec3(1),p.w*p.w);col=mix(col,pr*1.3,.28*smoothstep(.5,1.,a.x));
    c=vec4(col*(.20+.95*tw*p.w)*(.18+b*1.1),1);gl_PointSize=Px*(1.2+p.w*p.w*p.w*4.2);}`, `in vec4 c;out vec4 o;void main(){float d=length(gl_PointCoord-.5)*2.;o=vec4(c.rgb*smoothstep(1.,.35,d),1);}`);
  const net = prog(common + `in vec3 p;uniform float Px,Pt;out vec4 c;void main(){vec3 q=p;q.x+=sin(T*TAU+p.y)*.25+sin(.6)*1.;q.y+=cos(T*TAU+p.x)*.2;vec3 w=turn(q);gl_Position=lens(proj(w));float e=fract(sin(dot(p,vec3(12.9,78.2,37.7)))*4375.5);c=vec4(vec3(.62,.97,.91)*(Pt>.5?.75:.16)*smoothstep(-15.5,-12.,p.y),1);gl_PointSize=Px*(2.+e*e*7.);}`, `in vec4 c;uniform float Pt;out vec4 o;void main(){float d=Pt>.5?length(gl_PointCoord-.5)*2.:0.;o=vec4(c.rgb*smoothstep(1.,.6,d),1);}`);
  const back = prog(fsq, `in vec2 uv;out vec4 o;uniform float A;void main(){vec2 p=(uv-.5)*vec2(A,1);vec3 k=mix(vec3(.23,.42,.405),vec3(.010,.020,.021),smoothstep(-.75,.42,p.x+p.y*-.18));k*=.42+.58*smoothstep(-.62,.35,p.y+.12);k+=vec3(.03,.10,.095)*exp(-dot(p,p)*4.);o=vec4(k,1);}`);
  const out = prog(fsq, `in vec2 uv;out vec4 o;uniform sampler2D a,b,d;float h(vec2 p){return fract(sin(dot(p,vec2(12.99,78.23)))*43758.5);}void main(){vec3 k=texture(a,uv).rgb+texture(b,uv).rgb*.5+texture(d,uv).rgb*.55;k=1.-exp(-k*1.22);float e=smoothstep(0.,.16,uv.y)*smoothstep(1.,.86,uv.y);k=mix(vec3(.027,.043,.043),k,e);k+=(h(uv*917.)-.5)/160.;o=vec4(k,1);}`);
  const mv = mesh(veil, { p: [pts, 2] }, new Uint32Array(li)), mh = mesh(heart, { p: [core, 4], a: [ca, 2] }), mn = mesh(net, { p: [new Float32Array(nd.flat()), 3] }, new Uint32Array(ne));
  let H: Target | undefined, G: Target[] = [], W = 0, Hh = 0;
  const view: View = { k: 1, ox: -.02, oy: 0 };
  const st = { mx: 9, my: 9, rx: 0, ry: 0, tx: 0, ty: 0, foc: 3 };
  const size = (w: number, h: number) => { if (w === W && h === Hh) return; W = w; Hh = h; cv.width = w; cv.height = h; H?.free(); G.forEach(q => q.free()); H = target(w, h, true); G = [2, 2, 4, 4].map(a => target(Math.max(2, w >> a), Math.max(2, h >> a))); };
  const draw = (t: number) => {
    if (!H) return;
    const T = (t / LOOP) % 1; st.rx += (st.tx - st.rx) * .07; st.ry += (st.ty - st.ry) * .07;
    const com = (p: typeof veil) => { gl.useProgram(p.id); const u = p.u; gl.uniform1f(u('T'), T); gl.uniform1f(u('A'), W / Hh); gl.uniform1f(u('Sc'), .0335 * view.k); gl.uniform1f(u('Foc'), st.foc); gl.uniform2f(u('O'), view.ox, view.oy); gl.uniform2f(u('M'), st.mx, st.my); gl.uniform2f(u('Rt'), st.rx + Math.sin(T * 6.2832) * .25, st.ry); gl.uniform1f(u('Px'), Hh / 900); return u; };
    gl.bindFramebuffer(gl.FRAMEBUFFER, H.f); gl.viewport(0, 0, W, Hh); gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); com(back); tri(); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    com(heart); gl.bindVertexArray(mh); gl.drawArrays(gl.POINTS, 0, M); let u = com(veil); gl.bindVertexArray(mv); gl.uniform1f(u('Pt'), 0); gl.drawElements(gl.LINES, li.length, gl.UNSIGNED_INT, 0); gl.uniform1f(u('Pt'), 1); gl.drawArrays(gl.POINTS, 0, (U + 1) * V);
    u = com(net); gl.bindVertexArray(mn); gl.uniform1f(u('Pt'), 0); gl.drawElements(gl.LINES, ne.length, gl.UNSIGNED_INT, 0); gl.uniform1f(u('Pt'), 1); gl.drawArrays(gl.POINTS, 0, nd.length);
    bloom(H, G, .3); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, Hh); u = com(out); bind(H, 0); bind(G[1], 1); bind(G[3], 2); gl.uniform1i(u('a'), 0); gl.uniform1i(u('b'), 1); gl.uniform1i(u('d'), 2); tri();
  };
  return { size, draw, st, view };
};
