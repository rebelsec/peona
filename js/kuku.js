/* Racik kuku: seni generatif berbenih.
   Racikan yang sama (bentuk, panjang, warna, motif, akhir, benih) selalu menghasilkan gambar yang sama,
   jadi kode di tautan WhatsApp membuka desain yang persis sama. */
const Kuku = (() => {
  const BENTUK = { almond: ["Almond", "Almond"], oval: ["Oval", "Oval"], kotak: ["Kotak", "Square"], coffin: ["Coffin", "Coffin"] };
  // [nama id, nama en, warna dasar, warna motif, warna meja]
  const WARNA = {
    krem: ["Krem susu", "Milky cream", "#f1e4d9", "#a3262c", "#d3b8a6"],
    nude: ["Nude", "Nude", "#dcb5a3", "#fffaf5", "#ecdfd6"],
    pink: ["Pink susu", "Milk pink", "#d9a09f", "#fff8f5", "#ecdfd6"],
    rose: ["Mawar pudar", "Dusty rose", "#b0777a", "#fbf1ec", "#ecdfd6"],
    lilac: ["Lilac lembut", "Soft lilac", "#c3adbd", "#fdf7f8", "#e8dcd7"],
    champagne: ["Champagne", "Champagne", "#c9a58e", "#fdf5ee", "#ecdfd6"],
    anggur: ["Merah anggur", "Wine red", "#6f1d26", "#e0b98e", "#e4d2c7"],
    espresso: ["Espresso", "Espresso", "#3a2b26", "#dcb99f", "#e4d2c7"],
  };
  const MOTIF = { polos: ["Polos", "Plain"], titik: ["Titik", "Dots"], french: ["French", "French"], bunga: ["Bunga", "Blossom"], pita: ["Pita", "Bow"], emas: ["Garis emas", "Gold line"], marmer: ["Marmer", "Marble"] };
  const AKHIR = { kilap: ["Mengilap", "Glossy"], mutiara: ["Mutiara", "Pearl"] };
  const JARI = [ // x, y dasar, putar, lebar, panjang
    [-2.35, 0.62, -0.3, 1.14, 0.92], [-1.16, 0.16, -0.12, 0.98, 1.05], [0, 0, 0, 1.02, 1.14], [1.14, 0.12, 0.11, 0.97, 1.06], [2.18, 0.5, 0.24, 0.8, 0.88],
  ];

  const acakDari = (a) => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const campur = (a, b, t) => { const A = rgb(a), B = rgb(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(",")})`; };

  function jalur(bentuk, h, L) { // h = setengah lebar, ujung ke atas
    const p = new Path2D();
    p.moveTo(-h, -h * 0.5);
    p.bezierCurveTo(-h * 0.92, h * 0.28, h * 0.92, h * 0.28, h, -h * 0.5);
    if (bentuk === "almond") { p.bezierCurveTo(h * 1.12, -L * 0.55, h * 0.62, -L * 0.93, h * 0.16, -L * 0.99); p.quadraticCurveTo(0, -L * 1.02, -h * 0.16, -L * 0.99); p.bezierCurveTo(-h * 0.62, -L * 0.93, -h * 1.12, -L * 0.55, -h, -h * 0.5); }
    else if (bentuk === "oval") { const s = Math.min(L * 0.5, h * 1.5); p.lineTo(h, -L + s); p.bezierCurveTo(h, -L + s * 0.3, h * 0.6, -L, 0, -L); p.bezierCurveTo(-h * 0.6, -L, -h, -L + s * 0.3, -h, -L + s); }
    else if (bentuk === "kotak") { const r = h * 0.28; p.lineTo(h * 0.97, -L + r); p.quadraticCurveTo(h * 0.97, -L, h * 0.97 - r, -L); p.quadraticCurveTo(0, -L - h * 0.07, -h * 0.97 + r, -L); p.quadraticCurveTo(-h * 0.97, -L, -h * 0.97, -L + r); }
    else { const w = h * 0.56, r = h * 0.12; p.bezierCurveTo(h * 1.08, -L * 0.5, h * 0.8, -L * 0.75, w, -L + r); p.quadraticCurveTo(w, -L, w - r, -L); p.lineTo(-w + r, -L); p.quadraticCurveTo(-w, -L, -w, -L + r); p.bezierCurveTo(-h * 0.8, -L * 0.75, -h * 1.08, -L * 0.5, -h, -h * 0.5); }
    p.closePath();
    return p;
  }

  /* Marmer: noise berlapis yang saling membelokkan, seperti tinta yang ditarik jarum. */
  const simpanan = new Map();
  function marmer(dasar, urat, benih) {
    const k = dasar + urat + benih;
    if (simpanan.has(k)) return simpanan.get(k);
    const r = acakDari(benih), W = 72, H = 150, g = Array.from({ length: 1024 }, r), miring = r() * 1.6 - 0.8;
    const n = (x, y) => { const X = Math.floor(x), Y = Math.floor(y), u = x - X, v = y - Y, s = u * u * (3 - 2 * u), t = v * v * (3 - 2 * v), q = (a, b) => g[((a & 31) + (b & 31) * 32)]; return (q(X, Y) * (1 - s) + q(X + 1, Y) * s) * (1 - t) + (q(X, Y + 1) * (1 - s) + q(X + 1, Y + 1) * s) * t; };
    const f = (x, y) => n(x, y) * 0.6 + n(x * 2.1 + 7, y * 2.1) * 0.27 + n(x * 4.3, y * 4.3 + 11) * 0.13;
    const c = document.createElement("canvas"); c.width = W; c.height = H;
    const o = c.getContext("2d"), d = o.createImageData(W, H), A = rgb(dasar), B = rgb(urat);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const u = x / 26, v = y / 26, a = f(u + 3, v), b = f(u, v + 9), w = f(u + a * 3.4, v + b * 3.4 + miring * u);
      const garis = Math.exp(-Math.pow((w - 0.5) * 34, 2)) * 0.95, kabut = Math.max(0, w - 0.5) * 1.5, t = Math.min(1, garis + kabut), i = (y * W + x) * 4;
      for (let j = 0; j < 3; j++) d.data[i + j] = A[j] + (B[j] - A[j]) * t;
      d.data[i + 3] = 255;
    }
    o.putImageData(d, 0, 0);
    if (simpanan.size > 80) simpanan.clear();
    simpanan.set(k, c);
    return c;
  }

  const emas = (c, h) => { const g = c.createLinearGradient(-h, 0, h, -h); g.addColorStop(0, "#b08a5e"); g.addColorStop(0.45, "#ecd3b0"); g.addColorStop(1, "#b99886"); return g; };
  function bunga(c, x, y, r, warna, putar) {
    c.save(); c.translate(x, y); c.rotate(putar); c.shadowColor = "rgba(40,10,25,.35)"; c.shadowBlur = r * 0.35; c.shadowOffsetY = r * 0.14;
    for (let i = 0; i < 5; i++) { c.save(); c.rotate((i * Math.PI * 2) / 5); const g = c.createRadialGradient(0, -r * 0.62, 0, 0, -r * 0.5, r * 0.62); g.addColorStop(0, "#fff"); g.addColorStop(1, warna); c.fillStyle = g; c.beginPath(); c.ellipse(0, -r * 0.55, r * 0.31, r * 0.47, 0, 0, 7); c.fill(); c.restore(); }
    c.fillStyle = emas(c, r * 0.2); c.beginPath(); c.arc(0, 0, r * 0.17, 0, 7); c.fill(); c.restore();
  }
  function pita(c, x, y, r, warna, putar) {
    c.save(); c.translate(x, y); c.rotate(putar); c.shadowColor = "rgba(40,10,25,.4)"; c.shadowBlur = r * 0.35; c.shadowOffsetY = r * 0.14; c.fillStyle = warna;
    for (const s of [-1, 1]) {
      c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(s * r * 0.2, r * 0.3, s * r * 0.4, r * 0.8, s * r * 0.52, r * 0.92); c.lineTo(s * r * 0.72, r * 0.6); c.bezierCurveTo(s * r * 0.45, r * 0.4, s * r * 0.2, r * 0.1, 0, 0); c.fill();
      c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(s * r * 0.35, -r * 0.75, s * r * 1.05, -r * 0.7, s * r * 0.98, -r * 0.05); c.bezierCurveTo(s * r * 0.95, r * 0.5, s * r * 0.35, r * 0.35, 0, 0); c.fill();
    }
    c.shadowBlur = c.shadowOffsetY = 0; c.fillStyle = "rgba(70,35,30,.14)";
    for (const s of [-1, 1]) { c.beginPath(); c.ellipse(s * r * 0.55, -r * 0.08, r * 0.24, r * 0.15, 0, 0, 7); c.fill(); }
    c.fillStyle = warna; c.beginPath(); c.ellipse(0, 0, r * 0.2, r * 0.25, 0, 0, 7); c.fill(); c.strokeStyle = "rgba(70,35,30,.22)"; c.lineWidth = r * 0.05; c.stroke(); c.restore();
  }

  function kuku(c, s, i, h, L, bayang = true) {
    const [, , dasar, motifW] = WARNA[s.warna], r = acakDari(s.benih * 31 + i * 977 + 5), p = jalur(s.bentuk, h, L);
    if (bayang) { c.save(); c.shadowColor = "rgba(58,34,24,.34)"; c.shadowBlur = h * 0.55 * c.getTransform().a; c.shadowOffsetX = h * 0.12 * c.getTransform().a; c.shadowOffsetY = h * 0.24 * c.getTransform().a; c.fillStyle = dasar; c.fill(p); c.restore(); }
    c.save(); c.clip(p);
    const g = c.createLinearGradient(0, h * 0.3, 0, -L); g.addColorStop(0, campur(dasar, "#5a3a30", 0.06)); g.addColorStop(0.3, dasar); g.addColorStop(1, campur(dasar, "#ffffff", 0.08)); c.fillStyle = g; c.fillRect(-h * 1.2, -L * 1.1, h * 2.4, L * 1.4);
    const unik = [1, 2, 3, 0, 4][Math.floor(acakDari(s.benih)() * 3)], hias = i === unik || i === (unik + 2) % 5;
    if (s.motif === "titik") {
      const jarak = h * (0.5 + acakDari(s.benih + 9)() * 0.28), b = h * (0.062 + acakDari(s.benih + 4)() * 0.05), geser = r() * jarak;
      c.fillStyle = motifW;
      for (let y = h * 0.2 - geser, n = 0; y > -L * 1.05; y -= jarak * 0.8, n++) for (let x = -h * 1.1 + (n % 2) * jarak * 0.5; x < h * 1.1; x += jarak) { c.beginPath(); c.arc(x + (r() - 0.5) * jarak * 0.24, y + (r() - 0.5) * jarak * 0.24, b * (0.82 + r() * 0.36), 0, 7); c.fill(); }
    } else if (s.motif === "french") {
      const d = L * (0.2 + acakDari(s.benih + 2)() * 0.16), l = h * (0.35 + r() * 0.3), m = (r() - 0.5) * h * 0.25;
      c.fillStyle = motifW; c.beginPath(); c.moveTo(-h * 1.2, -L * 1.1); c.lineTo(-h * 1.2, -L + d + l * 0.7 + m); c.quadraticCurveTo(0, -L + d - l * 0.75, h * 1.2, -L + d + l * 0.7 - m); c.lineTo(h * 1.2, -L * 1.1); c.fill();
      if (hias) { c.strokeStyle = emas(c, h); c.lineWidth = h * 0.055; c.beginPath(); c.moveTo(-h * 1.2, -L + d + l * 0.7 + m); c.quadraticCurveTo(0, -L + d - l * 0.75, h * 1.2, -L + d + l * 0.7 - m); c.stroke(); }
    } else if (s.motif === "marmer") {
      c.imageSmoothingQuality = "high"; c.drawImage(marmer(dasar, motifW, s.benih * 7 + i * 131), -h * 1.15, -L * 1.03, h * 2.3, Math.max(L * 1.03 + h * 0.35, h * 4.8));
    } else if (s.motif === "emas") {
      const banyak = hias ? 3 : 1; if (hias) { c.fillStyle = campur(motifW, "#ffffff", 0.75); c.globalAlpha = 0.94; c.fillRect(-h * 1.2, -L * 1.1, h * 2.4, L * 1.5); c.globalAlpha = 1; }
      c.strokeStyle = emas(c, h); c.lineCap = "round";
      for (let k = 0; k < banyak; k++) { const a = -L * (0.12 + r() * 0.75), b = -L * (0.12 + r() * 0.75); c.lineWidth = h * (0.045 + r() * 0.05); c.beginPath(); c.moveTo(-h * 1.2, a); c.bezierCurveTo(-h * 0.3, a - L * (r() - 0.3) * 0.5, h * 0.3, b + L * (r() - 0.3) * 0.5, h * 1.2, b); c.stroke(); }
    }
    // cahaya: sisi menggelap, lalu pantulan
    const sisi = c.createLinearGradient(-h, 0, h, 0); sisi.addColorStop(0, "rgba(51,30,25,.14)"); sisi.addColorStop(0.2, "rgba(40,5,20,0)"); sisi.addColorStop(0.76, "rgba(40,5,20,0)"); sisi.addColorStop(1, "rgba(51,30,25,.18)"); c.fillStyle = sisi; c.fillRect(-h * 1.2, -L * 1.1, h * 2.4, L * 1.5);
    if (s.akhir === "mutiara") {
      const m = c.createLinearGradient(-h, 0, h, -h * 0.6); m.addColorStop(0, "rgba(255,190,225,.16)"); m.addColorStop(0.36, "rgba(255,255,255,.62)"); m.addColorStop(0.52, "rgba(222,232,255,.42)"); m.addColorStop(0.75, "rgba(205,190,255,.18)"); m.addColorStop(1, "rgba(255,225,205,.22)"); c.fillStyle = m; c.fillRect(-h * 1.2, -L * 1.1, h * 2.4, L * 1.5);
    }
    const kuat = s.akhir === "mutiara" ? 0.3 : 0.6, kl = c.createLinearGradient(0, -L * 0.88, 0, -L * 0.16); kl.addColorStop(0, "rgba(255,255,255,0)"); kl.addColorStop(0.25, `rgba(255,255,255,${kuat})`); kl.addColorStop(1, "rgba(255,255,255,.04)");
    c.fillStyle = kl; c.beginPath(); c.moveTo(-h * 0.56, -L * 0.2); c.bezierCurveTo(-h * 0.7, -L * 0.45, -h * 0.55, -L * 0.7, -h * 0.26, -L * 0.86); c.bezierCurveTo(-h * 0.4, -L * 0.66, -h * 0.45, -L * 0.42, -h * 0.38, -L * 0.2); c.closePath(); c.fill();
    c.restore();
    if (hias && s.motif === "bunga") { bunga(c, (r() - 0.5) * h * 0.4, -L * (0.3 + r() * 0.22), h * 0.72, campur(motifW, dasar, 0.12), r() * 6); if (r() > 0.4) bunga(c, h * (r() - 0.5) * 0.7, -L * (0.66 + r() * 0.08), h * 0.3, campur(motifW, dasar, 0.12), r() * 6); }
    if (hias && s.motif === "pita") pita(c, (r() - 0.5) * h * 0.2, -L * (0.32 + r() * 0.24), h * 0.78, campur(motifW, "#dfb3ab", 0.5), (r() - 0.5) * 0.5);
  }

  /* Lukis satu tangan. sapu(i) = 0..1 menunjukkan seberapa jauh kuas sudah sampai ke ujung kuku ke-i. */
  function tangan(c, W, H, s, panjang = s.panjang, lama, sapu) {
    const u = Math.min(W / 6.6, H / 4.15);
    c.save(); c.translate(W / 2 + u * 0.14, H / 2 + u * (((1.02 + panjang * 0.32) * 1.14 - 0.85) / 2));
    JARI.forEach(([x, y, a, lw, lp], i) => {
      const h = u * 0.43 * lw, L = u * (1.02 + panjang * 0.32) * lp, t = sapu ? sapu(i) : 1;
      c.save(); c.translate(x * u, y * u); c.rotate(a);
      if (t < 1 && lama) kuku(c, lama, i, h, L);
      if (t > 0) { if (t < 1) { const ty = h * 0.4 - (L * 1.2 + h) * t; c.beginPath(); c.moveTo(-h * 3, h * 3); c.lineTo(-h * 3, ty + h * 0.5); c.quadraticCurveTo(0, ty - h * 0.6, h * 3, ty + h * 0.5); c.lineTo(h * 3, h * 3); c.clip(); } kuku(c, s, i, h, L, t === 1 || !lama); }
      c.restore();
    });
    c.restore();
  }

  function contoh(cv, s) { // satu kuku kecil untuk tombol pilihan
    const d = 2, W = 44, H = 58; cv.width = W * d; cv.height = H * d;
    const c = cv.getContext("2d"); c.scale(d, d); c.translate(W / 2, H - 9);
    const u = [1, 2, 3][Math.floor(acakDari(s.benih)() * 3)];
    kuku(c, s, u, 12, 44, false);
  }

  const kode = (s) => [s.bentuk, s.panjang, s.warna, s.motif, s.akhir, s.benih].join("-");
  function baca(t) {
    const [bentuk, p, warna, motif, akhir, b] = String(t || "").split("-"), panjang = +p, benih = +b;
    const ada = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
    return ada(BENTUK, bentuk) && ada(WARNA, warna) && ada(MOTIF, motif) && ada(AKHIR, akhir) && [1, 2, 3, 4].includes(panjang) && Number.isInteger(benih) && benih > 0 && benih < 1e4 ? { bentuk, panjang, warna, motif, akhir, benih } : null;
  }
  return { BENTUK, WARNA, MOTIF, AKHIR, tangan, contoh, kode, baca };
})();
