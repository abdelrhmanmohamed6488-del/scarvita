{
  const p = find(qs.get("id"));
  if (!p) $("#main").innerHTML = `<div class="band"><h1>الطرحة دي مش موجودة</h1><p>ممكن تكون اتشالت من المتجر.</p><a class="btn" href="shop.html">شوفي كل الطرح</a></div>`;
  else {
    let c = p.colors.find(x => x.img === qs.get("color")) || p.colors[0], qty = 1, t;
    const fb = FABRICS[p.fabric];
    document.title = p.name + " | SCARVITA";
    $("#p").innerHTML = `<div class="gal"><div><img id="g1" width="800" height="1000"></div><div><img id="g2" width="800" height="1000"></div></div>
<div class="info"><p class="crumb"><a href="shop.html">كل الطرح</a> / <a href="shop.html?fabric=${p.fabric}">${esc(fb.name)}</a></p>
<h1>${esc(p.name)}</h1><p class="price">${money(p.price)}</p><p>${esc(p.desc)}</p>
<fieldset class="sw"><legend>اللون: <b id="cn"></b></legend>${p.colors.map(x => `<label title="${esc(x.name)}"><input type="radio" name="c" value="${esc(x.img)}" aria-label="${esc(x.name)}"><span style="background-image:url(${pic(x.img, "a")})"></span></label>`).join("")}</fieldset>
<div class="buy"><div class="qty"><button id="plus" aria-label="زوّد واحدة">+</button><output id="q">1</output><button id="minus" aria-label="قلل واحدة">−</button></div><button class="btn" id="add">ضيفي للسلة</button></div>
<p id="ok" role="status"></p>
<ul class="tr"><li>${esc(shipText())}</li><li>الدفع كاش عند الاستلام.</li><li>${esc(SHOP.exchange)}</li></ul>
<div class="spec"><h2>القماش: ${esc(fb.name)}</h2><p>${esc(fb.note)}</p>${[["الشفافية", fb.sheer, "ساترة", "شفافة"], ["السُمك", fb.weight, "خفيفة", "تقيلة"], ["الثبات", fb.grip, "ناعمة بتتزحلق", "ثابتة"]].map(([n, v, a, b]) => `<div class="mt"><b>${n}</b><div><i role="img" aria-label="${v} من 5"><u style="--v:${v}"></u></i><p><span>${a}</span><span>${b}</span></p></div></div>`).join("")}</div>
<details open><summary>المقاس والبندانة</summary><p>${esc(p.size)}. ${esc(fb.under)}.</p></details><details><summary>الغسيل والعناية</summary><p>${esc(fb.care)}</p></details></div>
<div class="sb" id="sb" inert><img id="bi" alt="" width="48" height="60"><p><b>${esc(p.name)}</b><span><span id="bn"></span>، ${money(p.price)}</span></p><button class="btn" id="add2">ضيفي للسلة</button></div>`;
    const draw = () => {
      $("#g1").src = pic(c.img, "a"); $("#g1").alt = `${p.name} ${c.name}، القماش عن قرب`;
      $("#g2").src = pic(c.img, "b"); $("#g2").alt = `${p.name} ${c.name}، الطرحة كاملة`;
      $("#cn").textContent = $("#bn").textContent = c.name; $("#bi").src = pic(c.img, "a"); $$(".sw input").forEach(i => i.checked = i.value === c.img);
      history.replaceState(null, "", url(p, c));
    };
    $(".sw").onchange = e => { c = p.colors.find(x => x.img === e.target.value); draw(); if (Motion.on) ["#g1", "#g2"].forEach((s, i) => $(s).decode().catch(() => { }).then(() => $(s).animate([{ clipPath: "inset(0 0 100% 0)", transform: "scale(1.120)" }, { clipPath: "inset(0)", transform: "none" }], { duration: 800, delay: i * 110, fill: "backwards", easing: "cubic-bezier(.2,.7,.1,1)" }))); };
    $("#plus").onclick = () => $("#q").textContent = qty = Math.min(20, qty + 1);
    $("#minus").onclick = () => $("#q").textContent = qty = Math.max(1, qty - 1);
    $("#add2").onclick = () => $("#add").click();
    new IntersectionObserver(e => { const s = !e[0].isIntersecting; $("#sb").classList.toggle("on", s); $("#sb").inert = !s; }).observe($("#add"));
    if (matchMedia("(hover:hover)").matches) $$(".gal>div").forEach(d => { d.onpointermove = e => { const r = d.getBoundingClientRect(); d.style.setProperty("--x", (e.clientX - r.left) / r.width * 100 + "%"); d.style.setProperty("--y", (e.clientY - r.top) / r.height * 100 + "%"); }; });
    $("#add").onclick = () => { Cart.add(p.id, c.img, qty); $("#ok").textContent = `اتضافت للسلة: ${p.name} ${c.name}`; clearTimeout(t); t = setTimeout(() => $("#ok").textContent = "", 5000); fly($("#g1")); };
    draw();
    $("#rel").innerHTML = PRODUCTS.filter(x => x !== p).sort((a, b) => (b.fabric === p.fabric) - (a.fabric === p.fabric)).slice(0, 4).map(x => card(x)).join("");
  }
}