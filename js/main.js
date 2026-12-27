(() => {
  "use strict";
  const WA = "6282173617200";
  const $ = (s, o = document) => o.querySelector(s), $$ = (s, o = document) => [...o.querySelectorAll(s)];
  const akar = document.documentElement, tenang = matchMedia("(prefers-reduced-motion: reduce)");
  const simpan = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
  const ambil = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
  const cari = new URLSearchParams(location.search);

  /* ---------- Bahasa: tiap bahasa punya halaman sendiri (/ dan /id/) ---------- */
  const en = akar.lang === "en";
  const L = (id, eng) => (en ? eng : id);
  const keBahasa = $("#bahasa");
  if (location.protocol === "file:") keBahasa.href = en ? "id/index.html" : "../index.html";
  if (location.search) keBahasa.href += location.search + location.hash;

  /* ---------- Menu HP ---------- */
  const menu = $("#menu"), tombolMenu = $("#buka-menu");
  const setMenu = (b) => { menu.classList.toggle("buka", b); $("#bar").classList.toggle("terbuka", b); tombolMenu.setAttribute("aria-expanded", String(b)); };
  tombolMenu.onclick = () => setMenu(!menu.classList.contains("buka"));
  menu.onclick = (e) => { if (e.target.closest("a")) setMenu(false); };
  addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.classList.contains("buka")) { setMenu(false); tombolMenu.focus(); } });

  /* ---------- Foto besar ---------- */
  const dlg = $("#besar"), foto = $$(".zoom"); let ke = 0;
  const tampil = (i) => { ke = (i + foto.length) % foto.length; const s = $("img", foto[ke]), d = $("img", dlg); d.src = s.getAttribute("src"); d.alt = s.alt; $("p", dlg).textContent = $("#set-" + foto[ke].dataset.set + " h3").textContent; };
  foto.forEach((b, i) => (b.onclick = () => { tampil(i); dlg.showModal(); }));
  $("#tutup").onclick = () => dlg.close();
  $("#maju").onclick = () => tampil(ke + 1);
  $("#mundur").onclick = () => tampil(ke - 1);
  dlg.onclick = (e) => { if (e.target === dlg || e.target.tagName === "IMG") dlg.close(); };
  dlg.onkeydown = (e) => { if (e.key === "ArrowRight") tampil(ke + 1); if (e.key === "ArrowLeft") tampil(ke - 1); };
  dlg.onclose = () => foto[ke].focus({ preventScroll: false });

  /* ---------- Racik kuku ---------- */
  const K = Kuku, cv = $("#kanvas"), ctx = cv.getContext("2d");
  let s = K.baca(cari.get("racik")) || { bentuk: "almond", panjang: 3, warna: "nude", motif: "emas", akhir: "kilap", benih: 31 };
  let lukisan = 0, pakai = null;
  /* Tab pilihan */
  const tab = $$('.tab [role="tab"]');
  const bukaTab = (t, fokus) => { tab.forEach((x) => { const a = x === t; x.setAttribute("aria-selected", String(a)); x.tabIndex = a ? 0 : -1; $("#" + x.getAttribute("aria-controls")).hidden = !a; }); if (fokus) t.focus(); };
  tab.forEach((t, i) => { t.onclick = () => bukaTab(t); t.onkeydown = (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); bukaTab(tab[(i + d + tab.length) % tab.length], true); } }; });
  const teks = (r) => {
    const n = (o, k) => K[o][r[k]][en ? 1 : 0], b = n("BENTUK", "bentuk").toLowerCase(), w = n("WARNA", "warna").toLowerCase(), m = n("MOTIF", "motif").toLowerCase(), a = n("AKHIR", "akhir").toLowerCase();
    return en ? `${["Short", "Medium", "Long", "Extra long"][r.panjang - 1]} ${b}, ${w}, ${m}, ${a} finish` : `${n("BENTUK", "bentuk")} ${["pendek", "sedang", "panjang", "sangat panjang"][r.panjang - 1]}, ${w}, detail ${m}, akhir ${a}`;
  };
  function ukuran() { const d = Math.min(devicePixelRatio || 1, 2), W = cv.clientWidth, H = cv.clientHeight; if (cv.width !== Math.round(W * d)) { cv.width = Math.round(W * d); cv.height = Math.round(H * d); } ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); ctx.scale(d, d); return [W, H]; }
  function lukis(lama) {
    cancelAnimationFrame(lukisan);
    
    $("#ringkas").textContent = teks(s); cv.setAttribute("aria-label", teks(s));
    if (!lama || tenang.matches) { const [W, H] = ukuran(); K.tangan(ctx, W, H, s); return; }
    const mulai = performance.now(), ini = { ...s }, sama = lama.bentuk === ini.bentuk;
    const gerak = (x) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
    (function langkah(now) {
      const t = Math.max(0, now - mulai), [W, H] = ukuran();
      if (sama && lama.panjang === ini.panjang) K.tangan(ctx, W, H, ini, ini.panjang, lama, (i) => gerak((t - i * 90) / 520));
      else K.tangan(ctx, W, H, ini, lama.panjang + (ini.panjang - lama.panjang) * gerak(t / 380));
      if (t < 900) lukisan = requestAnimationFrame(langkah);
    })(mulai);
  }
  const grup = { bentuk: K.BENTUK, warna: K.WARNA, motif: K.MOTIF, akhir: K.AKHIR };
  function opsi() {
    for (const [g, isi] of Object.entries(grup)) {
      const w = $("#o-" + g);
      if (!w.children.length) for (const k of Object.keys(isi)) {
        const l = document.createElement("label"), i = document.createElement("input"), sp = document.createElement("span");
        i.type = "radio"; i.name = "r-" + g; i.value = k;
        if (g === "warna") { const c = document.createElement("i"); c.style.background = isi[k][2]; sp.append(c); const n = document.createElement("b"); sp.append(n); }
        else { if (g !== "akhir") sp.append(document.createElement("canvas")); const n = document.createElement("b"); n.style.fontWeight = 500; sp.append(n); }
        l.append(i, sp); w.append(l);
        i.onchange = () => ubah({ [g]: k });
      }
      [...w.children].forEach((l) => {
        const i = $("input", l), nama = isi[i.value][en ? 1 : 0]; i.checked = s[g] === i.value;
        if (g === "warna") i.setAttribute("aria-label", nama); $("b", l).textContent = nama;
        const c = $("canvas", l); if (c) K.contoh(c, { ...s, ...(g === "bentuk" ? { motif: "polos" } : {}), [g]: i.value });
      });
    }
    $("#o-panjang").value = s.panjang; $("#o-panjang").setAttribute("aria-valuetext", [L("Pendek", "Short"), L("Sedang", "Medium"), L("Panjang", "Long"), L("Sangat panjang", "Extra long")][s.panjang - 1]);
  }
  function ubah(b) { const lama = s; s = { ...s, ...b }; opsi(); lukis(lama); }
  $("#o-panjang").oninput = (e) => ubah({ panjang: +e.target.value });
  const satu = (o) => { const k = Object.keys(o); return k[Math.floor(Math.random() * k.length)]; };
  $("#acak").onclick = () => ubah({ warna: satu(K.WARNA), motif: satu(K.MOTIF), akhir: satu(K.AKHIR), benih: 1 + Math.floor(Math.random() * 9998) });
  $("#alat").onsubmit = (e) => e.preventDefault();
  function tempelRacikan() {
    $("#racikan").hidden = !pakai; if (!pakai) return;
    $("#racikan-teks").textContent = teks(pakai);
    const c = $("#mini").getContext("2d"); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 220, 130); K.tangan(c, 220, 130, pakai);
  }
  const keForm = () => { $("#janji").scrollIntoView(); $('#form [name="nama"]').focus({ preventScroll: true }); };
  $("#pakai").onclick = () => { pakai = { ...s }; pilihLayanan("Custom Nail Art"); tempelRacikan(); keForm(); };
  $("#lepas").onclick = () => { pakai = null; tempelRacikan(); $('#form [name="nama"]').focus(); };
  new ResizeObserver(() => lukis()).observe(cv);
  opsi(); lukis();

  /* ---------- Isi formulir dari karya dan layanan ---------- */
  $$("[data-layanan]").forEach((a) => a.addEventListener("click", () => pilihLayanan(a.dataset.layanan)));
  $$("[data-mirip]").forEach((a) => a.addEventListener("click", () => {
    pilihLayanan("Custom Nail Art"); const c = $("#f-catatan"), baris = L(`Saya ingin yang seperti set ${a.dataset.mirip}.`, `I would like something like the ${a.dataset.mirip} set.`);
    if (!c.value.includes(baris)) c.value = c.value ? c.value + "\n" + baris : baris;
  }));

  /* ---------- Janji lewat WhatsApp ---------- */
  const form = $("#form"), tgl = $("#f-tanggal"), galat = $("#galat"), hari = new Date();
  const lokal = (v) => { const [y, m, d] = v.split("-").map(Number); return new Date(y, m - 1, d); };
  tgl.min = [hari.getFullYear(), String(hari.getMonth() + 1).padStart(2, "0"), String(hari.getDate()).padStart(2, "0")].join("-");
  /* Jam yang ditawarkan mengikuti lama layanan, supaya selesai sebelum tutup. Ubah TUTUP bila jam buka berubah. */
  const TUTUP = 18 * 60, menit = (j) => { const [a, b] = j.split(".").map(Number); return a * 60 + b; };
  const fLayanan = $("#f-layanan"), fJam = form.elements.jam, semuaJam = [...fJam.options].slice(1).map((o) => o.value);
  function aturJam() {
    const lama = +(fLayanan.selectedOptions[0]?.dataset.menit || 60), dulu = fJam.value, kini = new Date();
    const lewat = tgl.value && lokal(tgl.value).toDateString() === kini.toDateString() ? kini.getHours() * 60 + kini.getMinutes() : -1;
    const bisa = semuaJam.filter((j) => menit(j) + lama <= TUTUP && menit(j) > lewat);
    while (fJam.options.length > 1) fJam.remove(1);
    bisa.forEach((j) => fJam.add(new Option(j, j)));
    fJam.value = bisa.includes(dulu) ? dulu : "";
    if (dulu && !fJam.value) galat.textContent = L(`Jam ${dulu} tidak lagi tersedia untuk pilihan ini. Pilih jam lain.`, `${dulu} is no longer available for this choice. Choose another time.`);
    else if (tgl.value && !bisa.length) galat.textContent = L("Jam hari ini sudah habis. Pilih tanggal lain.", "There are no times left today. Choose another date.");
  }
  fLayanan.addEventListener("change", aturJam);
  tgl.addEventListener("change", () => { aturJam(); const p = tgl.value && cek.tanggal(tgl.value); if (p) { tgl.setAttribute("aria-invalid", "true"); galat.textContent = p; } });
  const pilihLayanan = (n) => { fLayanan.value = n; aturJam(); };
  const cek = {
    nama: (v) => !v && L("Mohon isi nama Anda.", "Enter your name."),
    wa: (v) => !/^\+?\d{9,15}$/.test(v.replace(/[\s().-]/g, "")) && L("Mohon periksa nomor WhatsApp Anda, contohnya 0812 3456 7890.", "Check your WhatsApp number, for example 0812 3456 7890."),
    layanan: (v) => !v && L("Mohon pilih layanan.", "Choose a service."),
    tanggal: (v) => (!v ? L("Mohon pilih tanggal.", "Choose a date.") : v < tgl.min ? L("Pilih tanggal hari ini atau sesudahnya.", "Choose today or a later date.") : lokal(v).getDay() === 0 && L("PEONA tutup hari Minggu. Pilih hari lain.", "PEONA is closed on Sundays. Choose another day.")),
    jam: (v) => !v && L("Mohon pilih jam.", "Choose a time."),
  };
  form.addEventListener("input", (e) => { if (e.target.getAttribute("aria-invalid")) { e.target.removeAttribute("aria-invalid"); galat.textContent = ""; } });
  form.onsubmit = (e) => {
    e.preventDefault();
    const d = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, String(v).trim()]));
    let pertama; galat.textContent = "";
    for (const [k, f] of Object.entries(cek)) { const p = f(d[k]), el = form.elements[k]; if (p) { el.setAttribute("aria-invalid", "true"); if (!pertama) { pertama = el; galat.textContent = p; } } else el.removeAttribute("aria-invalid"); }
    if (pertama) return pertama.focus();
    const kapan = new Intl.DateTimeFormat(L("id-ID", "en-GB"), { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(lokal(d.tanggal));
    const pesan = [
      L("Halo PEONA, saya mau buat janji.", "Hello PEONA, I would like to book a visit."), "",
      `${L("Nama", "Name")}: ${d.nama}`, `WhatsApp: ${d.wa}`, `${L("Layanan", "Service")}: ${d.layanan}`, `${L("Tanggal", "Date")}: ${kapan}`, `${L("Jam", "Time")}: ${d.jam}`,
      ...(pakai ? [`${L("Desain", "Design")}: ${teks(pakai)}`, `https://peona.id/?racik=${K.kode(pakai)}#rancang`] : []),
      ...(d.catatan ? [`${L("Catatan", "Notes")}: ${d.catatan}`] : []), "",
      L("Apakah jadwalnya masih kosong?", "Is this time still open?"),
    ].join("\n");
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(pesan)}`, "_blank", "noopener");
    $("#status").textContent = L("WhatsApp dibuka di tab baru. Tekan kirim di sana supaya pesan Anda sampai ke PEONA.", "WhatsApp opens in a new tab. Press send there so your message reaches PEONA.");
  };

  /* ---------- Tombol tempel di HP: muncul setelah pembuka, hilang di racik dan formulir ---------- */
  const terlihat = new Set(), io = new IntersectionObserver((es) => { es.forEach((x) => (x.isIntersecting ? terlihat.add(x.target) : terlihat.delete(x.target))); $("#tempel").classList.toggle("muncul", !terlihat.size); });
  [$("#atas"), $("#rancang"), $("#janji"), $("footer")].forEach((x) => io.observe(x));

  /* ---------- Kepala: hilang saat turun, kembali saat naik ---------- */
  let yLama = 0;
  addEventListener("scroll", () => { const y = scrollY, b = $("#bar"); if (Math.abs(y - yLama) < 6) return; b.classList.toggle("sembunyi", y > yLama && y - yLama < innerHeight * 0.8 && y > 200 && !menu.classList.contains("buka")); b.classList.toggle("padat", y > innerHeight * 0.8); yLama = y; }, { passive: true });
  $("#bar").addEventListener("focusin", () => $("#bar").classList.remove("sembunyi"));

    $("#tahun").textContent = new Date().getFullYear();

  /* ---------- Gerak. Tanpa ini halaman tetap lengkap. ---------- */
  const satin = $("#satin");
  const layarBesar = matchMedia("(min-width:1001px) and (hover:hover)").matches; // HP memakai gambar satin diam supaya ringan
  if (tenang.matches || !layarBesar || !Satin.mulai(satin)) satin.remove();
  if (tenang.matches || !window.gsap) return;
  gsap.registerPlugin(ScrollTrigger);
  if (layarBesar) gsap.timeline({ defaults: { ease: "power3.out" } })
    .from(".tangan", { xPercent: -14, yPercent: -10, rotation: -5, autoAlpha: 0, duration: 1.8 }, 0)
    .from(".b>span", { yPercent: 105, duration: 1.4, stagger: 0.12 }, 0.25)
    .from(".hero-kaki", { autoAlpha: 0, y: 18, duration: 1 }, 1);
  const geser = (sel, v, pemicu, opsi = {}) => $$(sel).forEach((e) => gsap.fromTo(e, v[0], { ...v[1], ease: "none", scrollTrigger: { trigger: pemicu ? e.closest(pemicu) : e, start: "top bottom", end: "bottom top", scrub: 0.6, ...opsi } }));
  gsap.to(".hero h1", { yPercent: -16, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.6 } });
  if (layarBesar) gsap.to(".hero .satin", { yPercent: 12, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  const mm = gsap.matchMedia();
  mm.add("(min-width:1001px), (orientation:landscape)", () => {
    geser(".turun", [{ yPercent: -16 }, { yPercent: 2 }], ".lembar", { end: "top top" });
    geser(".raksasa span", [{ yPercent: 45 }, { yPercent: 0 }], ".lembar", { end: "top top" });
  });
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
})();
