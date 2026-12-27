/* Kain satin PEONA. Seni algoritmik: lipatan dibentuk dari gelombang yang saling membelokkan,
   lalu disinari dari kiri atas. Berjalan di kartu grafis, berhenti saat tidak terlihat. */
const Satin = (() => {
  const V = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
  const F = `precision highp float;
uniform vec2 r;uniform float t;uniform float g;uniform vec2 m;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float lipat(vec2 p){
  vec2 q=p;
  q+=.55*vec2(n(p*.9+vec2(t*.05,1.7)),n(p*.8+vec2(5.2,-t*.04)));
  q+=.16*vec2(n(q*2.1+3.),n(q*2.3-t*.05));
  float a=dot(q,vec2(.62,.95)),b=dot(q,vec2(-.35,1.05));
  float s=sin(a*4.6+n(q*1.3)*3.2+t*.07);
  float k=sin(b*7.4+n(q*1.7+9.)*2.6-t*.05);
  float z=sin(a*2.7+n(q*1.05+2.)*3.6),w=1.-sqrt(z*z+.035);
  return s*.26+k*.13+w*.40+n(q*3.2)*.04;
}
void main(){
  vec2 u=gl_FragCoord.xy/r.y;u.x-=r.x/r.y*.5;vec2 p=u*1.25+vec2(3.1,1.4)+m*.03;
  float e=.006,H=lipat(p),dx=lipat(p+vec2(e,0.))-H,dy=lipat(p+vec2(0.,e))-H;
  vec3 N=normalize(vec3(-dx/e*.42,-dy/e*.42,1.));
  vec3 L=normalize(vec3(-.55+m.x*.12,.62+m.y*.12,.72)),E=vec3(0.,0.,1.),B=normalize(L+E);
  float d=clamp(dot(N,L),0.,1.),sp=pow(clamp(dot(N,B),0.,1.),26.),sh=pow(clamp(dot(N,B),0.,1.),7.);
  float ao=smoothstep(-.55,.55,H);
  vec3 ge=mix(vec3(.800,.700,.635),vec3(.670,.545,.470),g),te=mix(vec3(.922,.866,.822),vec3(.800,.670,.585),g),
       te2=mix(vec3(.976,.948,.922),vec3(.890,.780,.700),g),ki=mix(vec3(1.,.988,.972),vec3(.985,.925,.870),g);
  float v=d*.78+ao*.30;
  vec3 c=mix(ge,te,smoothstep(.22,.68,v));c=mix(c,te2,smoothstep(.62,.98,v));c=mix(c,ki,sp*.55+sh*.12);
  float gr=h21(gl_FragCoord.xy)*.012-.006;
  gl_FragColor=vec4(c+gr,1.);
}`;
  function mulai(kanvas, opsi = {}) {
    const gl = kanvas.getContext("webgl", { antialias: false, alpha: true, preserveDrawingBuffer: !!opsi.diam });
    if (!gl) return null;
    const buat = (j, s) => { const o = gl.createShader(j); gl.shaderSource(o, s); gl.compileShader(o); return o; };
    const pr = gl.createProgram(); gl.attachShader(pr, buat(gl.VERTEX_SHADER, V)); gl.attachShader(pr, buat(gl.FRAGMENT_SHADER, F)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
    gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, "p"); gl.vertexAttribPointer(gl.getAttribLocation(pr, "p"), 2, gl.FLOAT, false, 0, 0);
    const U = Object.fromEntries(["r", "t", "g", "m"].map((k) => [k, gl.getUniformLocation(pr, k)]));
    let raf = 0, akhir = 0, waktu = 12, lihat = false, mx = 0, my = 0, tx = 0, ty = 0;
    const gambar = () => { gl.viewport(0, 0, kanvas.width, kanvas.height); gl.uniform2f(U.r, kanvas.width, kanvas.height); gl.uniform1f(U.t, waktu); gl.uniform1f(U.g, opsi.gelap || 0); gl.uniform2f(U.m, mx, my); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    const ukur = () => { const s = opsi.diam ? 1 : Math.min(1, 900 / kanvas.clientWidth); kanvas.width = Math.max(2, Math.round(kanvas.clientWidth * s)); kanvas.height = Math.max(2, Math.round(kanvas.clientHeight * s)); gambar(); };
    ukur();
    if (opsi.diam) return kanvas;
    const putar = (n) => { raf = requestAnimationFrame(putar); if (n - akhir < 32) return; const d = Math.min(80, n - akhir); akhir = n; waktu += d / 1000; mx += (tx - mx) * 0.04; my += (ty - my) * 0.04; gambar(); };
    const atur = () => { cancelAnimationFrame(raf); raf = 0; if (lihat && !document.hidden) raf = requestAnimationFrame(putar); };
    new ResizeObserver(ukur).observe(kanvas);
    new IntersectionObserver(([x]) => { lihat = x.isIntersecting; atur(); }).observe(kanvas);
    document.addEventListener("visibilitychange", atur);
    addEventListener("pointermove", (e) => { tx = (e.clientX / innerWidth) * 2 - 1; ty = 1 - (e.clientY / innerHeight) * 2; }, { passive: true });
    kanvas.addEventListener("webglcontextlost", () => { cancelAnimationFrame(raf); kanvas.remove(); });
    return kanvas;
  }
  return { mulai };
})();
