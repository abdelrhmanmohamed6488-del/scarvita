{
  /* ---------- الأقسام ---------- */
  $("#cats").innerHTML = [
    ["shop.html?type=plain", "satin-rose", ["طرح سادة", "Plain scarves"], ["شيفون وقطن وكريب وساتان", "Chiffon, cotton, crepe, satin"]],
    ["shop.html?type=print", "sakura-ivory", ["طرح مطبوعة", "Printed scarves"], ["ورد ونقط وخطوط", "Florals, dots and stripes"]],
    ["shop.html?cat=band", "band-wine", CATS.band, ["بتثبّت الطرحة وتكمّل اللون", "Hold the wrap, finish the colour"]],
    ["shop.html?cat=acc", "brooch-pearl", CATS.acc, ["مغناطيس وبروش وتوك", "Magnets, brooches, scrunchies"]]
  ].map(([h, i, t, s]) => `<a href="${h}"><img src="${pic(i, "m")}" alt="" width="800" height="1000" loading="lazy"><span><b>${tx(t)}</b>${tx(s)}</span></a>`).join("");

  /* ---------- دوّري على لونك: دوسي على اللون والموديل تلبسه ---------- */
  {
    const set = ["satin-emerald", "chiffon-sage", "satin-champagne", "chiffon-ivory", "crepe-blush", "chiffon-rose", "cotton-berry", "crepe-wine", "chiffon-mauve", "chiffon-sky", "crepe-navy", "cotton-black"]
      .map(s => { for (const p of PRODUCTS) { const c = p.colors.find(c => c.img === s); if (c) return [p, c]; } }).filter(Boolean);
    const box = $("#pick"); let now = -1, job = 0, stop = false, seen = false;
    box.innerHTML = `<a class="pv" id="pv"><img id="pa" alt="" width="800" height="1000"><img id="pb" alt="" width="800" height="1000"></a><div class="pt"><h2>${T("دوّري على لونك", "Find your colour")}</h2><p>${T("دوسي على أي لون وشوفيه على الموديل.", "Tap a colour to see it worn.")}</p>
<div class="pc" role="group" aria-label="${T("الألوان", "Colours")}">${set.map(([p, c], i) => `<button data-i="${i}" aria-pressed="false"><i style="background-image:url(${pic(c.img, "a")})"></i>${tx(c.name)}</button>`).join("")}</div><div id="pi"></div></div>`;
    const show = async i => {
      if (i === now) return; now = i; const me = ++job, [p, c] = set[i], a = $("#pa"), b = $("#pb");
      $$(".pc button", box).forEach((x, n) => x.setAttribute("aria-pressed", n === i));
      $("#pv").href = url(p, c); $("#pv").setAttribute("aria-label", `${L(p.name)} ${L(c.name)}`);
      $("#pi").innerHTML = `<h3>${tx(p.name)}${SEP}${tx(c.name)}</h3><p class="price">${money(p.price)}</p><div class="cta"><button class="btn" data-add="${esc(p.id)},${esc(c.img)}">${T("ضيفي للسلة", "Add to cart")}</button><a class="btn o" href="${url(p, c)}">${T("التفاصيل", "Details")}</a></div>${withIt(p, c)}`;
      b.src = pic(c.img, "m"); try { await b.decode(); } catch { } if (me !== job) return;
      const an = b.animate([{ clipPath: "inset(100% 0 0 0)", transform: "scale(1.1)" }, { clipPath: "inset(0)", transform: "none" }], { duration: a.src ? 800 : 1, easing: "cubic-bezier(.2,.7,.1,1)" });
      b.style.opacity = 1; try { await an.finished; } catch { } if (me !== job) return;
      a.src = b.src; try { await a.decode(); } catch { } if (me === job) b.style.opacity = 0;
    };
    box.addEventListener("click", e => { const b = e.target.closest("[data-i]"); if (b) { stop = true; show(+b.dataset.i); } });
    for (const ev of ["pointerenter", "touchstart", "focusin"]) box.addEventListener(ev, () => stop = true, { passive: true });   // الألوان بتتقلب لوحدها لحد ما حد يلمسها
    new IntersectionObserver(e => seen = e[0].isIntersecting, { threshold: .4 }).observe(box);
    setInterval(() => { if (seen && !stop && !document.hidden) show((now + 1) % set.length); }, 2600);
    show(5);
  }

  const some = cat => PRODUCTS.filter(p => p.cat === cat);
  $("#new").innerHTML = some("scarf").slice(0, 8).map(p => card(p)).join("");
  $("#extra").innerHTML = [["band", "band-rose"], ["magnet", "magnet-gold"], ["brooch", "brooch-pearl"], ["scrunchie", "scrunchie-wine"]].map(([id, im]) => card(find(id), find(id).colors.find(c => c.img === im))).join("");
  $("#fab").innerHTML = Object.entries(FABRICS).map(([k, f]) => `<a href="shop.html?fabric=${k}"><img src="${pic(f.img, "a")}" alt="" width="800" height="1000" loading="lazy"><div><h3>${tx(f.name)}</h3><p>${tx(f.note)}</p></div></a>`).join("");

  /* الفيديوهات مؤقتة من Pexels (رخصة مجانية للاستخدام التجاري: https://www.pexels.com/license/)
     hero: pexels.com/video/9218257 و 9218263   r1: 8057199   r2: 9218249   r3: 9218091   r4: 9218259
     بدّل الملفات في مجلد video بنفس الأسماء لما تصوّر فيديوهاتك. */
  const REELS = [
    { v: "r1", t: ["بيج مع لون زاهي", "Beige with a bright top"], l: "color=beige", alt: ["موديل لابسة طرحة بيج وبلوزة صفرا وبتقلع النضارة", "Model in a beige scarf and yellow blouse taking off her sunglasses"] },
    { v: "r2", t: ["وردي هادي مع بليزر", "Soft pink with a blazer"], l: "color=pink", alt: ["موديل ماشية بطرحة وردي هادي وبليزر فاتح", "Model walking in a soft pink scarf and light blazer"] },
    { v: "r3", t: ["موف وانتي بتجهّزي لبسك", "Mauve while you plan your outfit"], l: "color=purple", alt: ["ست لابسة طرحة موف بتعلّق شنطة على بليزر", "Woman in a mauve scarf hanging a bag on a blazer"] },
    { v: "r4", t: ["سادة على ستايل رسمي", "Plain with a tailored look"], l: "type=plain", alt: ["موديل واقفة بطرحة سادة وبليزر فاتح والمدينة وراها", "Model in a plain scarf and light blazer with the city behind her"] }
  ];
  $("#reels").innerHTML = REELS.map(r => `<a href="shop.html?${r.l}"><video data-src="video/${r.v}.mp4" poster="video/${r.v}.webp" muted loop playsinline preload="none" aria-label="${tx(r.alt)}"></video><span>${tx(r.t)}</span></a>`).join("");
  const hv = $("#hv"); hv.dataset.src = matchMedia("(max-width:760px)").matches ? "video/hero-m.mp4" : "video/hero.mp4";
  hv.addEventListener("playing", () => hv.classList.add("on"), { once: true });
  const io = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting: on }) => { if (!on) return v.pause(); if (!v.src) v.src = v.dataset.src; v.play().catch(() => { }); }), { threshold: .15 });
  [hv, ...$$("#reels video")].forEach(v => { v.muted = true; io.observe(v); });
  /* الهيدر شفاف فوق الفيديو وبيبقى أبيض بعده */
  const hd = $(".top"), over = () => hd.classList.toggle("over", scrollY < 90);
  addEventListener("scroll", over, { passive: true }); over();
}
