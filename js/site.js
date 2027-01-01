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
const cartRows = () => Cart.rows().map((r, n) => `<li class="line"><img src="${pic(r.img, "a")}" alt="" width="72" height="90">
  <div><b>${esc(r.p.name)}</b><span>${esc(r.c.name)}</span><div class="qty"><button data-q="${n},1" aria-label="زوّد واحدة">+</button><output>${r.qty}</output><button data-q="${n},-1" aria-label="${r.qty > 1 ? "قلل واحدة" : "شيل من السلة"}">−</button></div></div>
  <strong>${money(r.sum)}</strong></li>`).join("");

/* ---------- الهيدر والفوتر والسلة الجانبية ---------- */
const page = document.body.dataset.page;
document.body.insertAdjacentHTML("afterbegin", `<a class="skip" href="#main">ادخلي على المحتوى</a>
${SHOP.demo ? `<p class="demo">نسخة تجريبية: المنتجات والصور والأسعار للعرض فقط</p>` : ""}
<header class="top"><a class="logo" href="index.html"><img src="img/logo.svg" alt="SCARVITA" width="170" height="75"></a>
<nav aria-label="القائمة الرئيسية"><a href="shop.html" ${page === "shop" ? 'aria-current="page"' : ""}>كل الطرح</a><a href="shop.html?type=print">مطبوع</a><a href="shop.html?type=plain">سادة</a><a href="index.html#fabrics">الخامات</a></nav>
<button class="bag" id="bag" aria-haspopup="dialog"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M5 8h14l1 13H4z"/><path d="M8.500 10V6.500a3.500 3.500 0 0 1 7 0V10"/></svg>السلة <span id="count">0</span></button></header>`);
document.body.insertAdjacentHTML("beforeend", `<footer><svg class="wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 60C240 0 480 0 760 46S1220 90 1440 28V91H0Z"/></svg>
<div class="foot"><img src="img/logo-white.svg" alt="SCARVITA" width="220" height="97"><nav aria-label="روابط الفوتر"><a href="shop.html">كل الطرح</a>${Object.entries(FABRICS).map(([k, f]) => `<a href="shop.html?fabric=${k}">${esc(f.name)}</a>`).join("")}${SHOP.instagram ? `<a href="${esc(SHOP.instagram)}" rel="noopener">انستجرام</a>` : ""}${SHOP.whatsapp ? `<a href="https://wa.me/${esc(SHOP.whatsapp)}" rel="noopener">واتساب</a>` : ""}</nav></div></footer>
<dialog id="drawer" aria-labelledby="dt"><div class="dh"><h2 id="dt">السلة</h2><button id="dx" aria-label="اقفلي السلة">×</button></div><ul class="lines" id="dl"></ul><div class="df" id="df"></div></dialog>`);
const drawer = $("#drawer");
function drawCart() {
  $("#count").textContent = Cart.count();
  const empty = !Cart.items.length;
  $("#dl").innerHTML = empty ? `<li class="empty">السلة فاضية. اختاري طرحة وهتلاقيها هنا.</li>` : cartRows();
  $("#df").innerHTML = empty ? `<a class="btn" href="shop.html">شوفي الطرح</a>` : `<p><span>الإجمالي</span><strong>${money(Cart.total())}</strong></p><a class="btn" href="checkout.html">كمّلي الطلب</a>`;
  document.dispatchEvent(new Event("cart"));
}
$("#bag").onclick = () => drawer.showModal();
$("#dx").onclick = () => drawer.close();
drawer.onclick = e => { if (e.target === drawer) drawer.close(); };
document.addEventListener("click", e => {
  const b = e.target.closest("[data-q]"); if (!b) return;
  const key = b.dataset.q, [n, d] = key.split(",").map(Number), host = b.closest("ul").id;
  Cart.set(n, Cart.items[n].qty + d);
  const again = $(`#${host} [data-q="${key}"]`); if (again) again.focus();
});
window.addEventListener("storage", e => { if (e.key === "scarvita-cart") { Cart.load(); drawCart(); } });

/* ---------- كارت المنتج ---------- */
const url = (p, c) => `product.html?id=${encodeURIComponent(p.id)}&color=${encodeURIComponent(c.img)}`;
const card = (p, c = p.colors[0]) => `<article class="card"><a href="${url(p, c)}"><div class="ph"><img src="${pic(c.img, "a")}" alt="${esc(p.name)} ${esc(c.name)}" width="800" height="1000" loading="lazy"><img class="alt" src="${pic(c.img, "b")}" alt="" width="800" height="1000" loading="lazy">${p.isNew ? "<i>جديد</i>" : ""}</div><h3>${esc(p.name)}</h3></a>
<p><span>${esc(FABRICS[p.fabric].name)}، ${esc(c.name)}</span><strong>${money(p.price)}</strong></p>
<div class="dots">${p.colors.map(x => `<a href="${url(p, x)}" aria-label="${esc(p.name)} ${esc(x.name)}" title="${esc(x.name)}" ${x === c ? 'class="on"' : ""} style="background-image:url(${pic(x.img, "a")})"></a>`).join("")}</div></article>`;

Cart.load(); drawCart();