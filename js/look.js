/* قسم الموديلز: الصورة تنزل مع السكرول، تقف، تطلع لفوق، وبعدها تنزل اللي بعدها.
   الصور مؤقتة من Unsplash (رخصة مجانية للاستخدام التجاري: https://unsplash.com/license)
   بدّل الصور في img/m بنفس الأسماء لما تصور الموديلز بتوعك.
   pink : unsplash.com/photos/KrR7xEn4HV8   print: unsplash.com/photos/n84s3jgzhKk
   ivory: unsplash.com/photos/xZSEvSlHRv8   black: unsplash.com/photos/65v_6djIAFs */
{
  const LOOKS = [
    { img: "pink", bg: "#f18ca0", title: "وردي هادي", text: "لون بينوّر الوش وبيمشي مع الغامق والفاتح.", link: "color=pink", go: "شوفي الوردي", alt: "موديل لابسة طرحة وردي وجاكيت نبيتي" },
    { img: "print", bg: "#ecd9c6", title: "مطبوع على سادة", text: "طرحة منقوشة مع لبس سادة، والباقي يكمّل لوحده.", link: "type=print", go: "شوفي المطبوع", alt: "موديل لابسة طرحة مطبوعة مع بلوزة بيضا" },
    { img: "ivory", bg: "#fbdde3", title: "عاجي لكل يوم", text: "الطرحة الفاتحة اللي بتلبسيها أكتر من أي لون تاني.", link: "color=beige", go: "شوفي البيج والعاجي", alt: "موديل لابسة طرحة عاجي" },
    { img: "black", bg: "#5c1530", dark: true, title: "أسود كلاسيك", text: "ثابت مع كل الألوان، للشغل وللخروج.", link: "color=dark", go: "شوفي الأسود والرمادي", alt: "موديل مبتسمة لابسة طرحة سودا" }
  ];
  const sec = $("#look"), stage = $(".stage", sec);
  stage.innerHTML = LOOKS.map(l => `<article class="lk${l.dark ? " dk" : ""}" style="--b:${l.bg}"><div class="fr"><img src="img/m/${l.img}.webp" alt="${esc(l.alt)}" width="1000" height="1500"></div><div class="tx"><h2>${esc(l.title)}</h2><p>${esc(l.text)}</p><a class="btn" href="shop.html?${l.link}">${esc(l.go)}</a></div></article>`).join("");
  const A = $$(".lk", stage).map(el => ({ el, fr: $(".fr", el), im: $("img", el), tx: $(".tx", el) })), N = A.length;
  /* اللي مقفّل تأثيرات الحركة في جهازه بيشوف الصور ثابتة، ومعاها زرار يشغّل الحركة لو حب */
  const calm = matchMedia("(prefers-reduced-motion: reduce)"), root = document.documentElement;
  let want = false; try { want = localStorage.getItem("scarvita-motion") === "1"; } catch { }
  const btn = document.createElement("button"); btn.className = "mo"; btn.type = "button"; sec.prepend(btn);
  const still = () => calm.matches && !want;
  const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease = x => x * x * (3 - 2 * x);
  let cur = null, raf = 0, last = 0;
  const target = () => { const r = sec.getBoundingClientRect(), vh = stage.offsetHeight; return r.top > 0 ? -cl(r.top / vh) * .3 : cl(-r.top / (r.height - vh)) * N; };
  const draw = p => {
    const on = cl(Math.floor(p + .02), 0, N - 1);
    stage.style.backgroundColor = LOOKS[on].bg;
    A.forEach((a, i) => {
      const t = p - i;
      const inn = i ? ease(cl(t / .28)) : ease(cl((t + .3) / .34));       // نزول
      const out = i < N - 1 ? ease(cl((t - .76) / .24)) : 0;               // طلوع
      a.fr.style.transform = `translate3d(0,${(-(1 - inn) - out) * 125}%,0) rotate(${((1 - inn) * -5 + out * 4).toFixed(2)}deg)`;
      a.im.style.transform = `translate3d(0,${-cl((t - .1) / .7) * Math.max(0, a.im.offsetHeight - a.fr.clientHeight)}px,0)`; // الصورة بتتحرك جوه الإطار
      const o = Math.min(cl((inn - .55) / .45), 1 - cl(out / .5));
      a.tx.style.opacity = o; a.tx.style.transform = `translate3d(0,${(1 - o) * 30}px,0)`;
      a.el.style.visibility = (inn > 0 && out < 1) ? "visible" : "hidden";
    });
  };
  const tick = now => {
    const t = target(), k = 1 - Math.exp(-Math.min(64, now - last || 16) / 90); last = now;
    cur = cur === null || Math.abs(t - cur) > 1.5 ? t : cur + (t - cur) * k;
    if (Math.abs(t - cur) < .0008) cur = t;
    draw(cur); raf = cur === t ? 0 : requestAnimationFrame(tick);
  };
  const kick = () => { if (!raf && sec.classList.contains("live")) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  const mode = () => {
    cancelAnimationFrame(raf); raf = 0; cur = null;
    root.classList.toggle("motion", want); sec.classList.toggle("live", !still());
    btn.hidden = !calm.matches; btn.textContent = want ? "وقّف الحركة" : "شغّل الحركة";
    if (still()) { stage.style.backgroundColor = ""; A.forEach(a => [a.el, a.fr, a.im, a.tx].forEach(e => { e.style.transform = e.style.opacity = e.style.visibility = ""; })); }
    else { draw(target()); kick(); }
  };
  sec.style.setProperty("--n", N);
  addEventListener("scroll", kick, { passive: true }); addEventListener("resize", kick); calm.addEventListener("change", mode);
  btn.onclick = () => { want = !want; try { localStorage.setItem("scarvita-motion", want ? "1" : "0"); } catch { } mode(); sec.scrollIntoView({ behavior: "instant" }); };
  mode();
}