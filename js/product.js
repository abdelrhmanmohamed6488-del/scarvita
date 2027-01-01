{
  const p = find(qs.get("id"));
  if (!p) { $("#main").innerHTML = `<div class="band"><h1>${T("المنتج ده مش موجود", "We can't find this product")}</h1><p>${T("ممكن يكون اتشال من المتجر.", "It may have been removed from the shop.")}</p><a class="btn" href="shop.html">${T("شوفي كل الطرح", "Shop all scarves")}</a></div>`; }
  else {
    let c = p.colors.find(x => x.img === qs.get("color")) || p.colors[0], qty = 1, t;
    const scarf = p.cat === "scarf", fb = FABRICS[p.fabric], shots = scarf ? ["m", "a", "b"] : ["m"];
    const SHOT = { m: T("على الموديل", "worn by a model"), a: T("القماش عن قرب", "fabric close-up"), b: T("الطرحة كاملة", "full scarf") };
    const back = scarf ? [`shop.html?fabric=${p.fabric}`, fb.name] : [`shop.html?cat=${p.cat}`, CATS[p.cat]];
    const row = (k, v) => `<div><dt>${k}</dt><dd>${tx(v)}</dd></div>`;
    document.title = L(p.name) + " | SCARVITA";
    $("#p").innerHTML = `<div class="gal${scarf ? "" : " one"}">${shots.map((s, i) => `<div><img id="g${i + 1}" width="800" height="1000"></div>`).join("")}</div>
<div class="info"><p class="crumb">${scarf ? `<a href="shop.html">${T("كل الطرح", "All scarves")}</a> / ` : ""}<a href="${back[0]}">${tx(back[1])}</a></p>
<h1>${tx(p.name)}</h1><p class="price">${money(p.price)}</p><p>${tx(p.desc)}</p>
<fieldset class="sw"><legend>${T("اللون:", "Colour:")} <b id="cn"></b></legend>${p.colors.map(x => `<label title="${tx(x.name)}"><input type="radio" name="c" value="${esc(x.img)}" aria-label="${tx(x.name)}"><span style="background-image:url(${dot(p, x)})"></span></label>`).join("")}<p id="cs"></p></fieldset>
<div class="buy"><div class="qty"><button id="plus" aria-label="${T("زوّد واحدة", "Add one")}">+</button><output id="q">1</output><button id="minus" aria-label="${T("قلل واحدة", "Remove one")}">−</button></div><button class="btn" id="add">${T("ضيفي للسلة", "Add to cart")}</button></div>
<p id="ok" role="status"></p>
<div id="lk"></div>
<ul class="tr"><li>${esc(shipText())}</li><li>${T("الدفع كاش عند الاستلام.", "Pay cash on delivery.")}</li><li>${tx(SHOP.exchange)}</li></ul>
<details open><summary>${T("الوصف", "Description")}</summary><p>${tx(p.story)}</p></details>
${scarf ? `<details open><summary>${T("القماش والمواصفات", "Fabric and specs")}</summary><dl>${row(T("الخامة", "Fabric"), fb.name)}${row(T("المقاس", "Size"), p.size)}${row(T("التغطية", "Coverage"), fb.cover)}${row(T("النزلة", "Drape"), fb.drape)}${row(T("التهوية", "Breathability"), fb.breath)}${row(T("الثبات", "Hold"), fb.hold)}${row(T("البندانة", "Undercap"), fb.under)}${row(T("الأنسب لـ", "Best for"), fb.best)}</dl></details>` : `<details open><summary>${T("المقاس", "Size")}</summary><p>${tx(p.size)}</p></details>`}
<details><summary>${T("العناية", "Care")}</summary><p>${tx(scarf ? fb.care : p.care)}</p></details></div>
<div class="sb" id="sb" inert><img id="bi" alt="" width="48" height="60"><p><b>${tx(p.name)}</b><span><span id="bn"></span>${SEP}${money(p.price)}</span></p><button class="btn" id="add2">${T("ضيفي للسلة", "Add to cart")}</button></div>`;
    const draw = () => {
      shots.forEach((s, i) => { const g = $("#g" + (i + 1)); g.src = pic(c.img, s); g.alt = `${L(p.name)} ${L(c.name)}${SEP}${scarf ? SHOT[s] : ""}`; });
      $("#cn").textContent = $("#bn").textContent = L(c.name); $("#bi").src = pic(c.img, "m"); $$(".sw input").forEach(i => i.checked = i.value === c.img);
      $("#cs").textContent = scarf ? L(SHADES[c.family]) : "";
      /* كمّلي اللوك: بيتغير مع لون الطرحة */
      $("#lk").innerHTML = scarf ? `<h2>${T("كمّلي اللوك", "Complete the look")}</h2><ul class="lk2">${matches(p, c).map(([q, d]) => `<li><a href="${url(q, d)}"><img src="${pic(d.img, "m")}" alt="" width="80" height="100"></a><p><a href="${url(q, d)}">${tx(q.name)}</a><span>${tx(d.name)}${SEP}${money(q.price)}</span></p><button class="btn o" data-add="${esc(q.id)},${esc(d.img)}" aria-label="${esc(addText(q, d))}">${T("ضيفي", "Add")}</button></li>`).join("")}</ul>` : "";
      history.replaceState(null, "", url(p, c));
    };
    $(".sw").onchange = e => { c = p.colors.find(x => x.img === e.target.value); draw(); shots.forEach((s, i) => { const g = $("#g" + (i + 1)); g.decode().catch(() => { }).then(() => g.animate([{ clipPath: "inset(0 0 100% 0)", transform: "scale(1.12)" }, { clipPath: "inset(0)", transform: "none" }], { duration: 800, delay: i * 110, fill: "backwards", easing: "cubic-bezier(.2,.7,.1,1)" })); }); };
    $("#plus").onclick = () => $("#q").textContent = qty = Math.min(20, qty + 1);
    $("#minus").onclick = () => $("#q").textContent = qty = Math.max(1, qty - 1);
    $("#add2").onclick = () => $("#add").click();
    new IntersectionObserver(e => { const s = !e[0].isIntersecting; $("#sb").classList.toggle("on", s); $("#sb").inert = !s; }).observe($("#add"));
    if (matchMedia("(hover:hover)").matches) $$(".gal>div").forEach(d => { d.onpointermove = e => { const r = d.getBoundingClientRect(); d.style.setProperty("--x", (e.clientX - r.left) / r.width * 100 + "%"); d.style.setProperty("--y", (e.clientY - r.top) / r.height * 100 + "%"); }; });
    $("#add").onclick = () => { Cart.add(p.id, c.img, qty); $("#ok").textContent = T("اتضافت للسلة: ", "Added to cart: ") + `${L(p.name)} ${L(c.name)}`; clearTimeout(t); t = setTimeout(() => $("#ok").textContent = "", 5000); fly($("#g1")); };
    draw();
    /* مقارنة الخامات: خامة الطرحة دي الأول */
    if (scarf) {
      const F = [p.fabric, ...Object.keys(FABRICS).filter(k => k !== p.fabric)];
      $("#cmp").hidden = false;
      $("#cmpt").innerHTML = `<table><thead><tr><td></td>${F.map((k, i) => `<th scope="col"${i ? "" : ' class="me"'}>${i ? `<a href="shop.html?fabric=${k}">${tx(FABRICS[k].name)}</a>` : tx(FABRICS[k].name)}</th>`).join("")}</tr></thead><tbody>${[["cover", "التغطية", "Coverage"], ["drape", "النزلة", "Drape"], ["hold", "الثبات", "Hold"], ["breath", "التهوية", "Breathability"], ["under", "البندانة", "Undercap"], ["best", "الأنسب لـ", "Best for"]].map(([k, a, b]) => `<tr><th scope="row">${T(a, b)}</th>${F.map((f, i) => `<td${i ? "" : ' class="me"'}>${tx(FABRICS[f][k])}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
    }
    const near = x => (x.cat === p.cat) * 2 + (x.fabric === p.fabric && scarf);
    $("#rel").innerHTML = PRODUCTS.filter(x => x !== p).sort((a, b) => near(b) - near(a)).slice(0, 4).map(x => card(x)).join("");
  }
}
