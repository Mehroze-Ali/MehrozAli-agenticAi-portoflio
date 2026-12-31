/* Small WebGL2 helpers shared by the two animated figures. */
export type Program = { id: WebGLProgram; u: (name: string) => WebGLUniformLocation | null };
export type Target = { t: WebGLTexture; f: WebGLFramebuffer; w: number; h: number; free: () => void };
export type Attrs = Record<string, [Float32Array<ArrayBuffer>, number]>;
/** Where the figure sits: size factor and offset from the centre, in canvas heights. */
export type View = { k: number; ox: number; oy: number };
export type FigureState = { mx: number; my: number; rx: number; ry: number; tx: number; ty: number; foc: number };
export type Figure = { size: (w: number, h: number) => void; draw: (t: number) => void; st: FigureState; view: View };

export const createGL = (cv: HTMLCanvasElement | OffscreenCanvas) => {
  const gl = cv.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "high-performance" }) as WebGL2RenderingContext | null;
  if (!gl) return null;
  const hdr = gl.getExtension("EXT_color_buffer_float") || gl.getExtension("EXT_color_buffer_half_float");

  const prog = (vs: string, fs: string): Program => {
    const p = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
      const o = gl.createShader(type);
      if (!o) continue;
      gl.shaderSource(o, "#version 300 es\nprecision highp float;\n" + src);
      gl.compileShader(o);
      gl.attachShader(p, o);
    }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error("Shader failed: " + gl.getProgramInfoLog(p));
    const cache: Record<string, WebGLUniformLocation | null> = {};
    return { id: p, u: n => (n in cache ? cache[n] : (cache[n] = gl.getUniformLocation(p, n))) };
  };

  const mesh = (p: Program, attrs: Attrs, index?: Uint32Array<ArrayBuffer>) => {
    const v = gl.createVertexArray();
    gl.bindVertexArray(v);
    for (const n in attrs) {
      const [data, size] = attrs[n], loc = gl.getAttribLocation(p.id, n);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      if (loc < 0) continue;
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
    }
    if (index) {
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, index, gl.STATIC_DRAW);
    }
    gl.bindVertexArray(null);
    return v;
  };

  const target = (w: number, h: number, depth = false): Target => {
    const t = gl.createTexture(), f = gl.createFramebuffer();
    gl.bindTexture(gl.TEXTURE_2D, t);
    if (hdr) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
    let r: WebGLRenderbuffer | null = null;
    if (depth) {
      r = gl.createRenderbuffer();
      gl.bindRenderbuffer(gl.RENDERBUFFER, r);
      gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, r);
    }
    return { t, f, w, h, free() { gl.deleteTexture(t); gl.deleteFramebuffer(f); if (r) gl.deleteRenderbuffer(r); } };
  };

  const fsq = "out vec2 uv;void main(){uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(uv*2.-1.,0,1);}";
  const none = gl.createVertexArray();
  const blur = prog(fsq, "in vec2 uv;out vec4 o;uniform sampler2D a;uniform vec2 d;uniform float th;void main(){vec3 c=vec3(0);float w=0.;for(int i=-6;i<=6;i++){float k=exp(-float(i*i)/16.);vec3 q=texture(a,uv+d*float(i)).rgb;c+=max(q-th,0.)*k;w+=k;}o=vec4(c/w,1);}");
  const tri = () => { gl.bindVertexArray(none); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const bind = (t: Target, i = 0) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t.t); };
  // glow: bright parts blurred at two sizes
  const bloom = (src: Target, B: Target[], th: number) => {
    gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.useProgram(blur.id);
    const u = blur.u;
    const pass = (from: Target, to: Target, dx: number, dy: number, t: number) => {
      gl.bindFramebuffer(gl.FRAMEBUFFER, to.f); gl.viewport(0, 0, to.w, to.h); bind(from);
      gl.uniform1i(u("a"), 0); gl.uniform2f(u("d"), dx / to.w, dy / to.h); gl.uniform1f(u("th"), t); tri();
    };
    pass(src, B[0], 1, 0, th); pass(B[0], B[1], 0, 1, 0); pass(B[1], B[2], 1, 0, 0); pass(B[2], B[3], 0, 1, 0);
  };
  return { gl, prog, mesh, target, fsq, tri, bind, bloom };
};

export const rng = (q: number) => () => (q = (q * 16807) % 2147483647) / 2147483647;
