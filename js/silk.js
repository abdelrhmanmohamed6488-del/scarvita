/* قماش حرير متحرك مرسوم بالكود (WebGL). لو الجهاز مش بيدعمه بيفضل لون الخلفية العادي. */
function Silk(canvas) {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
  if (!gl) { canvas.remove(); return null; }
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
  const p = gl.createProgram();
  gl.attachShader(p, sh(gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"));
  gl.attachShader(p, sh(gl.FRAGMENT_SHADER, `precision highp float;uniform vec2 r;uniform float t;uniform vec3 c;
float h(vec2 p){p+=.42*vec2(sin(p.y*1.6+t*.50),sin(p.x*1.2-t*.38));p+=.20*vec2(sin(p.y*3.3-t*.62+1.),cos(p.x*2.6+t*.55));
return sin(p.x*2.1+p.y*1.5+t*.28)*.46+sin(p.x*4.6-p.y*2.8+t*.46)*.11+sin(p.y*7.+p.x*2.+t*.3)*.018;}
void main(){vec2 u=gl_FragCoord.xy/r.y*1.7;float e=.012,a=h(u);vec3 n=normalize(vec3(a-h(u+vec2(e,0.)),a-h(u+vec2(0.,e)),e*1.5));
vec3 l=normalize(vec3(-.45,.55,.75));float d=dot(n,l),s=pow(max(reflect(-l,n).z,0.),14.);
gl_FragColor=vec4(c*(.80+.27*d)+mix(c,vec3(1.),.5)*s*.09,1.);}`));
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { canvas.remove(); return null; }
  gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(p, 0, "a"); gl.vertexAttribPointer(gl.getAttribLocation(p, "a"), 2, gl.FLOAT, false, 0, 0);
  const U = n => gl.getUniformLocation(p, n), ur = U("r"), ut = U("t"), uc = U("c");
  const rgb = x => [1, 3, 5].map(i => parseInt(x.slice(i, i + 2), 16) / 255);
  let col = null, to = null, t = 3, raf = 0, last = 0, sy = 0, v = 0;
  const size = () => { const k = Math.min(.6, 820 / Math.max(1, canvas.clientWidth)); const W = Math.round(canvas.clientWidth * k), H = Math.round(canvas.clientHeight * k); if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; gl.viewport(0, 0, W, H); } };
  const frame = now => {
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    v += (Math.min(2.4, Math.abs(scrollY - sy) / 26) - v) * .07; sy = scrollY;   // القماش بيسرع مع السكرول
    t += dt * (1 + v); col = col.map((x, i) => x + (to[i] - x) * Math.min(1, dt * 3.4));
    size(); gl.uniform2f(ur, canvas.width, canvas.height); gl.uniform1f(ut, t); gl.uniform3fv(uc, col); gl.drawArrays(gl.TRIANGLES, 0, 3);
    raf = requestAnimationFrame(frame);
  };
  return {
    color(x) { to = rgb(x); if (!col) col = to; },
    run(on) { if (on && !raf) { last = performance.now(); sy = scrollY; raf = requestAnimationFrame(frame); } else if (!on && raf) { cancelAnimationFrame(raf); raf = 0; } }
  };
}