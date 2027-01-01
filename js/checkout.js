{
  const form = $("#form"), err = $("#err"), send = $("#send"), phones = [$("#phone"), $("#phone2")];
  const fee = () => shipFee($("#gov").value);
  const sd = $("#sd"), wide = matchMedia("(min-width:761px)"), fold = () => { sd.open = wide.matches; }; wide.addEventListener("change", fold); fold();
  $("#ex").textContent = L(SHOP.exchange);
  let finished = false, busy = false, order = null;
  $("#gov").insertAdjacentHTML("beforeend", Object.keys(SHIPPING).map(g => `<option value="${esc(g)}">${esc(T(g, GOV_EN[g] || g))}</option>`).join(""));
  /* لو غيّرت اللغة وهي بتكتب، بنرجّع اللي كتبته */
  try { JSON.parse(sessionStorage.getItem("scarvita-form") || "[]").forEach(([k, v]) => { const i = form.elements[k]; if (i && k !== "pay") i.value = v; }); sessionStorage.removeItem("scarvita-form"); } catch { }
  const sum = (n, s) => money(n + (s || 0)) + (s === null ? T(" + الشحن", " + delivery") : "");
  const draw = () => {
    if (finished) return;
    const ship = fee(), has = Cart.items.length > 0;
    $("#co").hidden = !has; $("#none").hidden = has;
    $("#sl").innerHTML = cartRows(); $("#sf").innerHTML = freeBar(); $("#ss").textContent = money(Cart.total());
    $("#sm").textContent = $("#sh").textContent = ship === null ? T("اختاري المحافظة", "Choose a governorate") : ship ? money(ship) : T("مجاني", "Free");
    $("#s2").textContent = $("#st").textContent = sum(Cart.total(), ship);
  };
  document.addEventListener("cart", draw); $("#gov").onchange = draw; draw();
  /* أرقام عربي أو +20 بتتحول لشكل 01xxxxxxxxx */
  const tel = v => v.replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[^\d]/g, "").replace(/^(00)?20(?=1\d{9}$)/, "0");
  const check = i => i.setCustomValidity(!i.value.trim() || /^01[0125]\d{8}$/.test(tel(i.value)) ? "" : T("اكتبي رقم موبايل مصري من 11 رقم، زي 01012345678", "Enter an 11-digit Egyptian mobile number, like 01012345678"));
  phones.forEach(i => i.oninput = () => check(i));
  const newId = () => { const t = new Date(), p = n => String(n).padStart(2, "0"), A = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; return `SV-${p(t.getFullYear() % 100)}${p(t.getMonth() + 1)}${p(t.getDate())}-` + [...crypto.getRandomValues(new Uint8Array(5))].map(b => A[b % A.length]).join(""); };
  const fail = m => { err.textContent = m; err.hidden = false; };
  form.onsubmit = async e => {
    e.preventDefault(); if (busy) return;
    phones.forEach(check); if (!form.reportValidity()) return;
    err.hidden = true;
    const d = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, v.trim()]));
    d.phone = tel(d.phone); d.phone2 = tel(d.phone2); const ship = d.ship = fee();
    d.items = Cart.rows().map(r => ({ name: r.p.name[0], color: r.c.name[0], qty: r.qty, price: r.p.price }));
    /* نفس البيانات = نفس رقم الطلب، عشان إعادة المحاولة ما تعملش طلبين */
    const key = JSON.stringify(d); if (!order || order.key !== key) order = { key, id: newId() };
    d.id = order.id;
    const demo = !SHOP.orderUrl && SHOP.demo;   // نسخة عرض: بنكمّل لشاشة التأكيد من غير إرسال
    if (!SHOP.orderUrl && !demo) return fail(T("استقبال الطلبات لسه ما اتفعّلش، فالطلب ما اتبعتش.", "Ordering isn't switched on yet, so your order was not sent."));
    busy = true; send.disabled = true; send.textContent = T("بنبعت الطلب...", "Sending your order...");
    const total = Cart.total(), lines = Cart.rows();
    try {
      if (!demo) {
      const c = new AbortController(), t = setTimeout(() => c.abort(), 45000);
      const r = await fetch(SHOP.orderUrl, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(d), signal: c.signal });
      const j = await r.json(); clearTimeout(t);
      if (!j.ok) throw new Error(j.error);
      }
      finished = true; Cart.items = []; Cart.save();
      $("#co").hidden = true; $("#ht").textContent = demo ? T("شكل تأكيد الطلب", "Order confirmation preview") : T("طلبك وصلنا", "We got your order");
      const box = $("#done"); box.hidden = false;
      box.innerHTML = `${demo ? `<p class="dn">${T("دي نسخة تجريبية: الطلب ده ما اتبعتش ومش هيتشحن.", "This is a demo: the order was not sent and will not be shipped.")}</p>` : ""}<svg class="ck" viewBox="0 0 120 60" aria-hidden="true"><path d="M6 30C22 12 34 46 50 48S92 8 114 10"/></svg><p>${T("رقم الطلب", "Order number")}</p><p class="oid" dir="ltr">${esc(d.id)}</p><p>${T("شكراً يا", "Thank you,")} ${esc(d.name.split(" ")[0])}. ${demo ? "" : T(`هنكلمك على <bdi>${esc(d.phone)}</bdi> لتأكيد الطلب.`, `We will call <bdi>${esc(d.phone)}</bdi> to confirm.`)}</p><ul>${lines.map(l => `<li><span>${tx(l.p.name)}${SEP}${tx(l.c.name)} × ${l.qty}</span><span>${money(l.sum)}</span></li>`).join("")}<li><span>${T("الشحن", "Delivery")} (${esc(T(d.gov, GOV_EN[d.gov] || d.gov))})</span><span>${ship ? money(ship) : T("مجاني", "Free")}</span></li><li><b>${T("الدفع عند الاستلام", "Cash on delivery")}</b><b>${sum(total, ship)}</b></li></ul><a class="btn" href="shop.html">${T("كمّلي تسوق", "Keep shopping")}</a>`;
      scrollTo({ top: 0 }); box.focus({ preventScroll: true });
    } catch (x) {
      fail(x.message === "busy" ? T("فيه طلبات كتير اتبعتت من الرقم ده. جرّبي كمان ساعة.", "Too many orders from this number. Try again in an hour.") : x.message === "invalid" ? T("فيه بيانات ناقصة أو مكتوبة غلط. راجعيها وجرّبي تاني.", "Some details are missing or wrong. Check them and try again.") : T("الطلب ما اتأكدش. اتأكدي من النت ودوسي تاني، ومش هيتكرر.", "Your order wasn't confirmed. Check your connection and press again; it won't be duplicated."));
    } finally { busy = false; send.disabled = false; send.textContent = T("أكّدي الطلب", "Place order"); }
  };
}