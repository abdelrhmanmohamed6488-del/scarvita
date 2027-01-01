"use strict";
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const money = n => n.toLocaleString("en-US") + " " + SHOP.currency;
const pic = (img, v) => `img/p/${esc(img)}-${v}.webp`;
const find = id => PRODUCTS.find(p => p.id === id);
const qs = new URLSearchParams(location.search);

/* ---------- السلة: بنخزن الكود والعدد بس، والسعر دايماً من data.js ---------- */
const Cart = {
  items: [],
  load() {
    let raw = [];
    try { raw = JSON.parse(localStorage.getItem("scarvita-cart")) || []; } catch { }
    this.items = (Array.isArray(raw) ? raw : []).filter(i => i && find(i.id) && find(i.id).colors.some(c => c.img === i.img))
      .map(i => ({ id: i.id, img: i.img, qty: Math.min(20, Math.max(1, parseInt(i.qty) || 1)) }));
  },
  save() { try { localStorage.setItem("scarvita-cart", JSON.stringify(this.items)); } catch { } drawCart(); },
  add(id, img, qty) {
    const i = this.items.find(x => x.img === img && x.id === id);
    if (i) i.qty = Math.min(20, i.qty + qty); else this.items.push({ id, img, qty });
    this.save();
  },
  set(n, qty) { if (qty < 1) this.items.splice(n, 1); else this.items[n].qty = Math.min(20, qty); this.save(); },
  rows() { return this.items.map(i => { const p = find(i.id); return { ...i, p, c: p.colors.find(c => c.img === i.img), sum: p.price * i.qty }; }); },
  count() { return this.items.reduce((a, i) => a + i.qty, 0); },
  total() { return this.rows().reduce((a, r) => a + r.sum, 0); }
};
/* الشحن: المحافظة، ولو السعر واحد للكل بيظهر من غير اختيار. null يعني لسه مش معروف */
const FEES = [...new Set(Object.values(SHIPPING))];
const shipFee = g => SHOP.freeFrom && Cart.total() >= SHOP.freeFrom ? 0 : g ? SHIPPING[g] : FEES.length === 1 ? FEES[0] : null;
const shipText = () => { const a = Math.min(...FEES), b = Math.max(...FEES); return (a === b ? `التوصيل ${money(a)} لكل المحافظات` : `التوصيل من ${money(a)} لـ ${money(b)} حسب المحافظة`) + (SHOP.freeFrom ? `، ومجاني من ${money(SHOP.freeFrom)}` : "") + "."; };
const freeBar = () => { if (!SHOP.freeFrom) return ""; const l = SHOP.freeFrom - Cart.total(); return `<div class="fb"><p>${l > 0 ? `فاضلك <b>${money(l)}</b> والشحن يبقى مجاني` : "وصلتي للشحن المجاني"}</p><i><b style="transform:scaleX(${Math.min(1, Cart.total() / SHOP.freeFrom)})"></b></i></div>`; };
const cartRows = () => Cart.rows().map((r, n) => `<li class="line"><img src="${pic(r.img, "a")}" alt="" width="72" height="90">
  <div><b>${esc(r.p.name)}</b><span>${esc(r.c.name)}</span><div class="qty"><button data-q="${n},1" aria-label="زوّد واحدة">+</button><output>${r.qty}</output><button data-q="${n},-1" aria-label="${r.qty > 1 ? "قلل واحدة" : "شيل من السلة"}">−</button></div></div>
  <strong>${money(r.sum)}</strong></li>`).join("");

/* ---------- الهيدر والفوتر والسلة الجانبية ---------- */
const page = document.body.dataset.page;
document.body.insertAdjacentHTML("afterbegin", `<a class="skip" href="#main">ادخلي على المحتوى</a>
${SHOP.demo ? `<p class="demo">نسخة تجريبية: المنتجات والصور والأسعار للعرض فقط</p>` : ""}
<header class="top"><button class="ham" id="ham" aria-label="افتحي القائمة" aria-haspopup="dialog"><i></i><i></i></button><a class="logo" href="index.html"><img class="l1" src="img/logo.svg" alt="SCARVITA" width="170" height="75"><img class="l2" src="img/logo-white.svg" alt="" width="170" height="75"></a>
<nav aria-label="القائمة الرئيسية"><a href="shop.html" ${page === "shop" ? 'aria-current="page"' : ""}>كل الطرح</a><a href="shop.html?type=print">مطبوع</a><a href="shop.html?type=plain">سادة</a><a href="index.html#fabrics">الخامات</a></nav>
<button class="bag" id="bag" aria-haspopup="dialog"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M5 8h14l1 13H4z"/><path d="M8.500 10V6.500a3.500 3.500 0 0 1 7 0V10"/></svg><em>السلة</em> <span id="count">0</span></button></header>`);
document.body.insertAdjacentHTML("beforeend", `<footer><svg class="wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 60C240 0 480 0 760 46S1220 90 1440 28V91H0Z"/></svg>
<div class="foot"><img src="img/logo-white.svg" alt="SCARVITA" width="220" height="97"><nav aria-label="روابط الفوتر"><a href="shop.html">كل الطرح</a>${Object.entries(FABRICS).map(([k, f]) => `<a href="shop.html?fabric=${k}">${esc(f.name)}</a>`).join("")}${SHOP.instagram ? `<a href="${esc(SHOP.instagram)}" rel="noopener">انستجرام</a>` : ""}${SHOP.whatsapp ? `<a href="https://wa.me/${esc(SHOP.whatsapp)}" rel="noopener">واتساب</a>` : ""}</nav><button class="mot" data-motion></button></div></footer>
<dialog id="menu" aria-label="القائمة"><button id="mx" aria-label="اقفلي القائمة">×</button><nav>${[["shop.html", "كل الطرح"], ["shop.html?type=print", "مطبوع"], ["shop.html?type=plain", "سادة"], ...Object.entries(FABRICS).map(([k, f]) => [`shop.html?fabric=${k}`, f.name])].map(([h, t], i) => `<a href="${h}" style="--i:${i}"${i > 2 ? ' class="s"' : ""}>${esc(t)}</a>`).join("")}</nav></dialog>
<dialog id="drawer" aria-labelledby="dt"><div class="dh"><h2 id="dt">السلة</h2><button id="dx" aria-label="اقفلي السلة">×</button></div><div id="fb"></div><ul class="lines" id="dl"></ul><div class="df" id="df"></div></dialog>`);
const drawer = $("#drawer");
function drawCart() {
  $("#count").textContent = Cart.count();
  const empty = !Cart.items.length;
  $("#dl").innerHTML = empty ? `<li class="empty">السلة فاضية. اختاري طرحة وهتلاقيها هنا.</li>` : cartRows();
  $("#fb").innerHTML = empty ? "" : freeBar();
  $("#df").innerHTML = empty ? `<a class="btn" href="shop.html">شوفي الطرح</a>` : `<p><span>المنتجات</span><strong>${money(Cart.total())}</strong></p><p class="n">${shipFee() === 0 ? "الشحن مجاني" : shipFee() ? `الشحن ${money(shipFee())}` : "الشحن حسب المحافظة"}، والدفع عند الاستلام.</p><div class="two"><a class="btn" href="checkout.html">كمّلي الطلب</a><button class="btn o" id="keep">كمّلي تسوق</button></div>`;
  document.dispatchEvent(new Event("cart"));
}
$("#bag").onclick = () => drawer.showModal();
$("#dx").onclick = () => drawer.close();
drawer.onclick = e => { if (e.target === drawer) drawer.close(); };
document.addEventListener("click", e => {
  if (e.target.id === "keep") return drawer.close();
  const qa = e.target.closest("[data-add]");
  if (qa) { const [id, img] = qa.dataset.add.split(","); Cart.add(id, img, 1); return fly($("img", qa.closest(".card"))); }
  const im = e.target.closest(".card a"), g = $("#g1");   // الصورة اللي اتداس عليها بتتحول لصورة صفحة المنتج
  if (im) { $$(".ph img").forEach(x => x.style.viewTransitionName = ""); if (g) g.style.viewTransitionName = "none"; $(".ph img", im.closest(".card")).style.viewTransitionName = "pimg"; }
  const b = e.target.closest("[data-q]"); if (!b) return;
  const key = b.dataset.q, [n, d] = key.split(",").map(Number), host = b.closest("ul").id;
  Cart.set(n, Cart.items[n].qty + d);
  const again = $(`#${host} [data-q="${key}"]`); if (again) again.focus();
});
window.addEventListener("storage", e => { if (e.key === "scarvita-cart") { Cart.load(); drawCart(); } });

/* ---------- القائمة وزرار الحركة ---------- */
const menu = $("#menu"); $("#ham").onclick = () => menu.showModal(); $("#mx").onclick = () => menu.close();
const motLabel = () => $$("[data-motion]").forEach(b => b.innerHTML = Motion.on ? `<svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M3 2h3.500v12H3zM9.500 2H13v12H9.500z"/></svg>وقّف الحركة` : `<svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M3 1.500 14 8 3 14.500z"/></svg>شغّل الحركة`);
document.addEventListener("click", e => { if (e.target.closest("[data-motion]")) Motion.set(!Motion.on); });
document.addEventListener("motion", motLabel); motLabel();

/* ---------- الطرحة بتطير للسلة وبعدها السلة تفتح ---------- */
const fly = async img => {
  if (Motion.on && img) {
    const a = img.getBoundingClientRect(), b = $("#bag").getBoundingClientRect(), c = img.cloneNode();
    c.className = "fly"; c.removeAttribute("id"); c.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`; document.body.append(c);
    const x = b.left + b.width / 2 - a.left - a.width / 2, y = b.top + b.height / 2 - a.top - a.height / 2;
    try { await c.animate([{ transform: "none", borderRadius: "6px" }, { transform: `translate(${x * .35}px,${y * .55 - 40}px) scale(.45) rotate(-8deg)`, borderRadius: "40px", offset: .5 }, { transform: `translate(${x}px,${y}px) scale(.04) rotate(12deg)`, borderRadius: "200px", opacity: .6 }], { duration: 720, easing: "cubic-bezier(.5,0,.25,1)" }).finished; } catch { }
    c.remove(); $("#bag").animate([{ transform: "scale(1)" }, { transform: "scale(1.18)" }, { transform: "scale(1)" }], { duration: 320, easing: "ease-out" });
  }
  if (!drawer.open) drawer.showModal();
};

/* ---------- كارت المنتج ---------- */
const url = (p, c) => `product.html?id=${encodeURIComponent(p.id)}&color=${encodeURIComponent(c.img)}`;
const card = (p, c = p.colors[0]) => `<article class="card" data-id="${esc(p.id)}"><div class="pw"><a href="${url(p, c)}" tabindex="-1" aria-hidden="true"><div class="ph"><img src="${pic(c.img, "a")}" alt="" width="800" height="1000" loading="lazy"><img class="alt" src="${pic(c.img, "b")}" alt="" width="800" height="1000" loading="lazy">${p.isNew ? "<i>جديد</i>" : ""}</div></a><button class="qa" data-add="${esc(p.id)},${esc(c.img)}" aria-label="ضيفي ${esc(p.name)} ${esc(c.name)} للسلة"><svg viewBox="0 0 16 16" width="16" height="16" stroke="currentColor" stroke-width="1.800" aria-hidden="true"><path d="M8 2v12M2 8h12"/></svg><span>ضيفي للسلة</span></button></div><h3><a href="${url(p, c)}">${esc(p.name)}</a></h3>
<p><span>${esc(FABRICS[p.fabric].name)}، ${esc(c.name)}</span><strong>${money(p.price)}</strong></p>
<div class="dots">${p.colors.map(x => `<a href="${url(p, x)}" aria-label="${esc(p.name)} ${esc(x.name)}" title="${esc(x.name)}" ${x === c ? 'class="on"' : ""} style="background-image:url(${pic(x.img, "a")})"></a>`).join("")}</div></article>`;

Cart.load(); drawCart();