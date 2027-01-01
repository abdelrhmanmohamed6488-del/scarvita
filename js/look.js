/* قسم الموديلز: الصورة تنزل مع السكرول، تقف، تطلع لفوق، وبعدها تنزل اللي بعدها. ووراها حرير بيتموّج بلون كل إطلالة.
   الصور مؤقتة من Unsplash (رخصة مجانية للاستخدام التجاري: https://unsplash.com/license)
   بدّل الصور في img/m بنفس الأسماء لما تصور الموديلز بتوعك.
   pink : unsplash.com/photos/KrR7xEn4HV8   print: unsplash.com/photos/n84s3jgzhKk
   ivory: unsplash.com/photos/xZSEvSlHRv8   black: unsplash.com/photos/65v_6djIAFs */
{
  const LOOKS = [
    { img: "pink", bg: "#f18ca0", a: ["وردي", "Soft"], b: ["هادي", "pink"], text: ["لون بينوّر الوش وبيمشي مع الغامق والفاتح.", "A shade that lifts the face and works with dark or light."], link: "color=pink", go: ["شوفي الوردي", "Shop pink"], alt: ["موديل لابسة طرحة وردي وجاكيت نبيتي", "Model in a pink scarf and burgundy jacket"] },
    { img: "print", bg: "#ecd9c6", a: ["مطبوع", "Print"], b: ["على سادة", "on plain"], text: ["طرحة منقوشة مع لبس سادة، والباقي يكمّل لوحده.", "A patterned scarf with a plain outfit, and the rest falls into place."], link: "type=print", go: ["شوفي المطبوع", "Shop prints"], alt: ["موديل لابسة طرحة مطبوعة مع بلوزة بيضا", "Model in a printed scarf and white top"] },
    { img: "ivory", bg: "#fbdde3", a: ["عاجي", "Ivory"], b: ["لكل يوم", "every day"], text: ["الطرحة الفاتحة اللي بتلبسيها أكتر من أي لون تاني.", "The light scarf you reach for more than any other."], link: "color=beige", go: ["شوفي البيج والعاجي", "Shop beige and ivory"], alt: ["موديل لابسة طرحة عاجي", "Model in an ivory scarf"] },
    { img: "black", bg: "#5c1530", dark: true, a: ["أسود", "Classic"], b: ["كلاسيك", "black"], text: ["ثابت مع كل الألوان، للشغل وللخروج.", "Goes with every colour, for work or going out."], link: "color=dark", go: ["شوفي الأسود والرمادي", "Shop black and grey"], alt: ["موديل مبتسمة لابسة طرحة سودا", "Smiling model in a black scarf"] }
  ];
  const sec = $("#look"), stage = $(".stage", sec);
  stage.innerHTML = `<canvas class="silk" aria-hidden="true"></canvas>` + LOOKS.map(l => `<article class="lk${l.dark ? " dk" : ""}" style="--b:${l.bg}"><h2><span class="wa">${tx(l.a)}</span> <span class="wb">${tx(l.b)}</span></h2><div class="fr"><img src="img/m/${l.img}.webp" alt="${tx(l.alt)}" width="1000" height="1500"></div><div class="tx"><p>${tx(l.text)}</p><a class="btn" href="shop.html?${l.link}">${tx(l.go)}</a></div></article>`).join("") + `<div class="pg" aria-hidden="true">${LOOKS.map(() => "<i><b></b></i>").join("")}</div>`;
  const A = $$(".lk", stage).map(el => ({ el, fr: $(".fr", el), im: $("img", el), tx: $(".tx", el), wa: $(".wa", el), wb: $(".wb", el) })), N = A.length, bars = $$(".pg b", stage);
  const silk = Silk($(".silk", stage)), pg = $(".pg", stage);
  const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease = x => x * x * (3 - 2 * x), soft = x => 1 - Math.pow(1 - x, 3);
  let cur = null, raf = 0, last = 0, seen = false;
  const target = () => { const r = sec.getBoundingClientRect(), vh = stage.offsetHeight; return r.top > 0 ? -cl(r.top / vh) * .3 : cl(-r.top / (r.height - vh)) * N; };
  const draw = p => {
    const on = cl(Math.floor(p + .08), 0, N - 1);
    stage.style.backgroundColor = LOOKS[on].bg; silk && silk.color(LOOKS[on].bg); pg.classList.toggle("dk", !!LOOKS[on].dark);
    A.forEach((a, i) => {
      const t = p - i;
      const inn = i ? soft(cl(t / .30)) : soft(cl((t + .3) / .34));       // نزول
      const out = i < N - 1 ? ease(cl((t - .76) / .24)) : 0;               // طلوع
      a.fr.style.transform = `perspective(1400px) translate3d(0,${((-(1 - inn) - out) * 128).toFixed(2)}%,0) rotateX(${((1 - inn) * 26 - out * 20).toFixed(2)}deg) rotate(${((1 - inn) * -5 + out * 4).toFixed(2)}deg)`;
      a.im.style.transform = `translate3d(0,${-cl((t - .1) / .7) * Math.max(0, a.im.offsetHeight - a.fr.clientHeight)}px,0)`;
      const w = soft(cl((t + (i ? 0 : .3) - .10) / .24)), o = Math.min(w, 1 - cl(out / .6)), x = ((1 - w) * 90 + out * 70) * DIR;
      a.wa.style.transform = `translate3d(${x}px,0,0)`; a.wb.style.transform = `translate3d(${-x}px,0,0)`; a.wa.style.opacity = a.wb.style.opacity = o;
      const q = Math.min(soft(cl((t + (i ? 0 : .3) - .22) / .2)), 1 - cl(out / .45));
      a.tx.style.opacity = q; a.tx.style.transform = `translate3d(0,${(1 - q) * 30}px,0)`;
      a.el.style.visibility = (inn > 0 && out < 1) ? "visible" : "hidden";
      bars[i].style.transform = `scaleX(${cl(t)})`;
    });
  };
  const tick = now => {
    const t = target(), k = 1 - Math.exp(-Math.min(64, now - last || 16) / 95); last = now;
    cur = cur === null || Math.abs(t - cur) > 1.5 ? t : cur + (t - cur) * k;
    if (Math.abs(t - cur) < .0008) cur = t;
    draw(cur); raf = cur === t ? 0 : requestAnimationFrame(tick);
  };
  const kick = () => { if (!raf && Motion.on) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  const mode = () => {
    cancelAnimationFrame(raf); raf = 0; cur = null; sec.classList.toggle("live", Motion.on);
    if (!Motion.on) { stage.style.backgroundColor = ""; A.forEach(a => Object.values(a).forEach(e => { e.style.transform = e.style.opacity = e.style.visibility = ""; })); }
    else { draw(target()); kick(); }
    silk && silk.run(Motion.on && seen);
  };
  sec.style.setProperty("--n", N);
  new IntersectionObserver(e => { seen = e[0].isIntersecting; silk && silk.run(Motion.on && seen); }).observe(sec);
  addEventListener("scroll", kick, { passive: true }); addEventListener("resize", kick); document.addEventListener("motion", mode);
  mode();
}