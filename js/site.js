"use strict";
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const L = x => Array.isArray(x) ? x[EN ? 1 : 0] : x, tx = x => esc(L(x));   // النص باللغة الحالية
const DIR = EN ? -1 : 1, SEP = T("، ", ", ");
const money = n => T(`${n.toLocaleString("en-US")} ${L(SHOP.currency)}`, `${L(SHOP.currency)} ${n.toLocaleString("en-US")}`);
const pic = (img, v) => `img/p/${esc(img)}-${v}.webp`;
const find = id => PRODUCTS.find(p => p.id === id);
const qs = new URLSearchParams(location.search);

/* ---------- ترجمة النصوص المكتوبة في صفحات HTML ---------- */
if (EN) {
  $$("[data-en]").forEach(e => e.textContent = e.dataset.en);
  $$("[data-en-alt]").forEach(e => e.alt = e.dataset.enAlt);
  $$("[data-en-label]").forEach(e => e.setAttribute("aria-label", e.dataset.enLabel));
}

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
const shipText = () => {
  const a = money(Math.min(...FEES)), b = money(Math.max(...FEES)), f = SHOP.freeFrom && money(SHOP.freeFrom);
  return (a === b ? T(`التوصيل ${a} لكل المحافظات`, `Delivery ${a} to all governorates`) : T(`التوصيل من ${a} لـ ${b} حسب المحافظة`, `Delivery ${a} to ${b} depending on governorate`)) + (f ? T(`، ومجاني من ${f}`, `, free from ${f}`) : "") + ".";
};
const freeBar = () => { if (!SHOP.freeFrom) return ""; const l = SHOP.freeFrom - Cart.total(), m = `<b>${money(l)}</b>`; return `<div class="fb"><p>${l > 0 ? T(`فاضلك ${m} والشحن يبقى مجاني`, `${m} away from free delivery`) : T("وصلتي للشحن المجاني", "You've got free delivery")}</p><i><b style="transform:scaleX(${Math.min(1, Cart.total() / SHOP.freeFrom)})"></b></i></div>`; };
const cartRows = () => Cart.rows().map((r, n) => `<li class="line"><img src="${pic(r.img, "m")}" alt="" width="72" height="90">
  <div><b>${tx(r.p.name)}</b><span>${tx(r.c.name)}</span><div class="qty"><button data-q="${n},1" aria-label="${T("زوّد واحدة", "Add one")}">+</button><output>${r.qty}</output><button data-q="${n},-1" aria-label="${r.qty > 1 ? T("قلل واحدة", "Remove one") : T("شيل من السلة", "Remove from cart")}">−</button></div></div>
  <strong>${money(r.sum)}</strong></li>`).join("");

/* ---------- الهيدر والفوتر والسلة الجانبية ---------- */
const page = document.body.dataset.page;
const LINKS = [["shop.html", T("كل الطرح", "All scarves")], ["shop.html?type=print", T("مطبوع", "Printed")], ["shop.html?type=plain", T("سادة", "Plain")], ["shop.html?cat=band", L(CATS.band)], ["shop.html?cat=acc", L(CATS.acc)]];
const here = page === "shop" ? "shop.html" + (qs.get("cat") && qs.get("cat") !== "scarf" ? "?cat=" + qs.get("cat") : qs.get("type") ? "?type=" + qs.get("type") : "") : "";
const navs = LINKS.map(([h, t]) => `<a href="${h}"${h === here ? ' aria-current="page"' : ""}>${esc(t)}</a>`).join("");
document.body.insertAdjacentHTML("afterbegin", `<a class="skip" href="#main">${T("ادخلي على المحتوى", "Skip to content")}</a>
${SHOP.demo ? `<p class="demo">${T("نسخة تجريبية: المنتجات والصور والأسعار للعرض فقط", "Demo version: products, photos and prices are for display only")}</p>` : ""}
<header class="top"><button class="ham" id="ham" aria-label="${T("افتحي القائمة", "Open menu")}" aria-haspopup="dialog"><i></i><i></i></button><a class="logo" href="index.html"><img class="l1" src="img/logo.svg" alt="SCARVITA" width="170" height="75"><img class="l2" src="img/logo-white.svg" alt="" width="170" height="75"></a>
<nav aria-label="${T("القائمة الرئيسية", "Main menu")}">${navs}</nav>
<div class="end"><button class="lang" data-lang lang="${T("en", "ar")}" aria-label="${T("Switch to English", "حوّل للعربي")}">${T("EN", "عربي")}</button><button class="bag" id="bag" aria-haspopup="dialog"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M5 8h14l1 13H4z"/><path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10"/></svg><em>${T("السلة", "Cart")}</em> <span id="count">0</span></button></div></header>`);
document.body.insertAdjacentHTML("beforeend", `<footer><svg class="wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 60C240 0 480 0 760 46S1220 90 1440 28V91H0Z"/></svg>
<div class="foot"><img src="img/logo-white.svg" alt="SCARVITA" width="220" height="97"><nav aria-label="${T("روابط الفوتر", "Footer links")}">${navs}${SHOP.instagram ? `<a href="${esc(SHOP.instagram)}" rel="noopener">${T("انستجرام", "Instagram")}</a>` : ""}${SHOP.whatsapp ? `<a href="https://wa.me/${esc(SHOP.whatsapp)}" rel="noopener">${T("واتساب", "WhatsApp")}</a>` : ""}</nav><button class="lang" data-lang lang="${T("en", "ar")}">${T("English", "العربية")}</button></div></footer>
<dialog id="menu" aria-label="${T("القائمة", "Menu")}"><button id="mx" aria-label="${T("اقفلي القائمة", "Close menu")}">×</button><nav>${[...LINKS, ...Object.entries(FABRICS).map(([k, f]) => [`shop.html?fabric=${k}`, L(f.name)])].map(([h, t], i) => `<a href="${h}" style="--i:${i}"${i >= LINKS.length ? ' class="s"' : ""}>${esc(t)}</a>`).join("")}</nav></dialog>
<dialog id="drawer" aria-labelledby="dt"><div class="dh"><h2 id="dt">${T("السلة", "Your cart")}</h2><button id="dx" aria-label="${T("اقفلي السلة", "Close cart")}">×</button></div><div id="fb"></div><ul class="lines" id="dl"></ul><div class="df" id="df"></div></dialog>`);
const drawer = $("#drawer");
function drawCart() {
  $("#count").textContent = Cart.count();
  const empty = !Cart.items.length, s = shipFee();
  $("#dl").innerHTML = empty ? `<li class="empty">${T("السلة فاضية. اختاري طرحة وهتلاقيها هنا.", "Your cart is empty. Pick a scarf and it will show up here.")}</li>` : cartRows();
  $("#fb").innerHTML = empty ? "" : freeBar();
  $("#df").innerHTML = empty ? `<a class="btn" href="shop.html">${T("شوفي الطرح", "Shop scarves")}</a>` : `<p><span>${T("المنتجات", "Subtotal")}</span><strong>${money(Cart.total())}</strong></p><p class="n">${s === 0 ? T("الشحن مجاني", "Free delivery") : s ? T(`الشحن ${money(s)}`, `Delivery ${money(s)}`) : T("الشحن حسب المحافظة", "Delivery depends on governorate")}${T("، والدفع عند الاستلام.", ", cash on delivery.")}</p><div class="two"><a class="btn" href="checkout.html">${T("كمّلي الطلب", "Checkout")}</a><button class="btn o" id="keep">${T("كمّلي تسوق", "Keep shopping")}</button></div>`;
  document.dispatchEvent(new Event("cart"));
}
$("#bag").onclick = () => drawer.showModal();
$("#dx").onclick = () => drawer.close();
drawer.onclick = e => { if (e.target === drawer) drawer.close(); };
document.addEventListener("click", e => {
  if (e.target.id === "keep") return drawer.close();
  if (e.target.closest("[data-lang]")) {   // بنحفظ اللي اتكتب في الفورم قبل ما اللغة تتغير
    try { localStorage.setItem("scarvita-lang", EN ? "ar" : "en"); const f = $("#form"); if (f) sessionStorage.setItem("scarvita-form", JSON.stringify([...new FormData(f)])); } catch { }
    return location.reload();
  }
  const qa = e.target.closest("[data-add]");
  if (qa) { const [id, img] = qa.dataset.add.split(","); Cart.add(id, img, 1); return fly($("img", qa) || $("img", qa.closest("li,.card,.pick"))); }
  const im = e.target.closest(".card a"), g = $("#g1");   // الصورة اللي اتداس عليها بتتحول لصورة صفحة المنتج
  if (im) { $$(".ph img").forEach(x => x.style.viewTransitionName = ""); if (g) g.style.viewTransitionName = "none"; $(".ph img", im.closest(".card")).style.viewTransitionName = "pimg"; }
  const b = e.target.closest("[data-q]"); if (!b) return;
  const key = b.dataset.q, [n, d] = key.split(",").map(Number), host = b.closest("ul").id;
  Cart.set(n, Cart.items[n].qty + d);
  const again = $(`#${host} [data-q="${key}"]`); if (again) again.focus();
});
window.addEventListener("storage", e => { if (e.key === "scarvita-cart") { Cart.load(); drawCart(); } });
const menu = $("#menu"); $("#ham").onclick = () => menu.showModal(); $("#mx").onclick = () => menu.close();

/* ---------- المنتج بيطير للسلة وبعدها السلة تفتح ---------- */
const fly = async img => {
  if (img) {
    const a = img.getBoundingClientRect(), b = $("#bag").getBoundingClientRect(), c = img.cloneNode();
    c.className = "fly"; c.removeAttribute("id"); c.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`; document.body.append(c);
    const x = b.left + b.width / 2 - a.left - a.width / 2, y = b.top + b.height / 2 - a.top - a.height / 2;
    try { await c.animate([{ transform: "none", borderRadius: "6px" }, { transform: `translate(${x * .35}px,${y * .55 - 40}px) scale(.45) rotate(-8deg)`, borderRadius: "40px", offset: .5 }, { transform: `translate(${x}px,${y}px) scale(.04) rotate(12deg)`, borderRadius: "200px", opacity: .6 }], { duration: 720, easing: "cubic-bezier(.5,0,.25,1)" }).finished; } catch { }
    c.remove(); $("#bag").animate([{ transform: "scale(1)" }, { transform: "scale(1.18)" }, { transform: "scale(1)" }], { duration: 320, easing: "ease-out" });
  }
  if (!drawer.open) drawer.showModal();
};

/* ---------- اللي يليق مع الطرحة ---------- */
const matches = (p, c) => {
  if (p.cat !== "scarf") return [];
  const at = (id, img) => { const q = find(id); return q && [q, q.colors.find(x => x.img === img) || q.colors[0]]; };
  return [at("band", MATCH.band[c.family]), at("magnet", MATCH.magnet[c.family]), ["satin", "chiffon"].includes(p.fabric) ? at("brooch") : at("scrunchie", MATCH.scrunchie[c.family])].filter(Boolean);
};
const addText = (p, c) => T(`ضيفي ${L(p.name)} ${L(c.name)} للسلة`, `Add ${L(p.name)}, ${L(c.name)}, to cart`);
const withIt = (p, c) => { const m = matches(p, c); return m.length ? `<div class="wi"><b>${T("يليق معاها", "Pairs with")}</b><ul>${m.map(([q, d]) => `<li><button data-add="${esc(q.id)},${esc(d.img)}" aria-label="${esc(addText(q, d))}" title="${tx(q.name)}${SEP}${tx(d.name)}"><span><img src="${pic(d.img, "m")}" alt="" width="80" height="100" loading="lazy"></span>${money(q.price)}</button></li>`).join("")}</ul></div>` : ""; };

/* ---------- كارت المنتج ---------- */
const url = (p, c) => `product.html?id=${encodeURIComponent(p.id)}&color=${encodeURIComponent(c.img)}`;
const dot = (p, x) => p.cat === "scarf" ? pic(x.img, "a") : pic(x.img, "m");
const card = (p, c = p.colors[0]) => `<article class="card" data-id="${esc(p.id)}-${esc(c.img)}"><div class="pw"><a href="${url(p, c)}" tabindex="-1" aria-hidden="true"><div class="ph"><img src="${pic(c.img, "m")}" alt="" width="800" height="1000" loading="lazy">${p.cat === "scarf" ? `<img class="alt" src="${pic(c.img, "a")}" alt="" width="800" height="1000" loading="lazy">` : ""}${p.isNew ? `<i>${T("جديد", "New")}</i>` : ""}</div></a><button class="qa" data-add="${esc(p.id)},${esc(c.img)}" aria-label="${esc(addText(p, c))}"><svg viewBox="0 0 16 16" width="16" height="16" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M8 2v12M2 8h12"/></svg><span>${T("ضيفي للسلة", "Add to cart")}</span></button></div><h3><a href="${url(p, c)}">${tx(p.name)}</a></h3>
<p><span>${p.fabric ? tx(FABRICS[p.fabric].name) + SEP : ""}${tx(c.name)}</span><strong>${money(p.price)}</strong></p>
${p.cat === "scarf" ? `<div class="dots">${p.colors.map(x => `<a href="${url(p, x)}" aria-label="${tx(p.name)} ${tx(x.name)}" title="${tx(x.name)}" ${x === c ? 'class="on"' : ""} style="background-image:url(${dot(p, x)})"></a>`).join("")}</div>${withIt(p, c)}` : ""}</article>`;

Cart.load(); drawCart(); document.documentElement.classList.remove("wait");
