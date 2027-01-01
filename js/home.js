{
  const strips = ["satin-emerald", "chiffon-sage", "satin-champagne", "chiffon-ivory", "crepe-blush", "chiffon-rose", "cotton-berry", "crepe-wine", "chiffon-mauve", "chiffon-sky", "crepe-navy", "cotton-black"];
  $("#strips").innerHTML = strips.map((s, i) => {
    for (const p of PRODUCTS) { const c = p.colors.find(c => c.img === s); if (c) return `<a href="${url(p, c)}" style="--i:${i};background-image:url(${pic(s, "a")})"><span>${esc(c.name)}</span></a>`; }
    return "";
  }).join("");
  $("#new").innerHTML = PRODUCTS.slice(0, 8).map(p => card(p)).join("");
  $("#fab").innerHTML = Object.entries(FABRICS).map(([k, f]) => `<a href="shop.html?fabric=${k}"><img src="${pic(f.img, "a")}" alt="" width="800" height="1000" loading="lazy"><div><h3>${esc(f.name)}</h3><p>${esc(f.note)}</p></div></a>`).join("");

  /* الفيديوهات مؤقتة من Pexels (رخصة مجانية للاستخدام التجاري: https://www.pexels.com/license/)
     hero: pexels.com/video/9218257 و 9218263   r1: 8057199   r2: 9218249   r3: 9218091   r4: 9218259
     بدّل الملفات في مجلد video بنفس الأسماء لما تصوّر فيديوهاتك. */
  const REELS = [
    { v: "r1", t: "بيج مع لون زاهي", l: "color=beige", alt: "موديل لابسة طرحة بيج وبلوزة صفرا وبتقلع النضارة" },
    { v: "r2", t: "وردي هادي مع بليزر", l: "color=pink", alt: "موديل ماشية بطرحة وردي هادي وبليزر فاتح" },
    { v: "r3", t: "موف وانتي بتجهّزي لبسك", l: "color=purple", alt: "ست لابسة طرحة موف بتعلّق شنطة على بليزر" },
    { v: "r4", t: "سادة على ستايل رسمي", l: "type=plain", alt: "موديل واقفة بطرحة سادة وبليزر فاتح والمدينة وراها" }
  ];
  $("#reels").innerHTML = REELS.map(r => `<a href="shop.html?${r.l}"><video data-src="video/${r.v}.mp4" poster="video/${r.v}.webp" muted loop playsinline preload="none" aria-label="${esc(r.alt)}"></video><span>${esc(r.t)}</span></a>`).join("");
  const hv = $("#hv"); hv.dataset.src = matchMedia("(max-width:760px)").matches ? "video/hero-m.mp4" : "video/hero.mp4";
  hv.addEventListener("playing", () => hv.classList.add("on"), { once: true });
  const vids = [hv, ...$$("#reels video")], vis = new Set();
  const sync = v => { if (Motion.on && vis.has(v)) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => { }); } else v.pause(); };
  const io = new IntersectionObserver(es => es.forEach(e => { e.isIntersecting ? vis.add(e.target) : vis.delete(e.target); sync(e.target); }), { threshold: .15 });
  vids.forEach(v => { v.muted = true; io.observe(v); }); document.addEventListener("motion", () => vids.forEach(sync));
  /* الهيدر شفاف فوق الفيديو وبيبقى أبيض بعده */
  const hd = $(".top"), over = () => hd.classList.toggle("over", scrollY < 90);
  addEventListener("scroll", over, { passive: true }); over();
}