{
  const p = find(qs.get("id"));
  if (!p) $("#main").innerHTML = `<div class="band"><h1>الطرحة دي مش موجودة</h1><p>ممكن تكون اتشالت من المتجر.</p><a class="btn" href="shop.html">شوفي كل الطرح</a></div>`;
  else {
    let c = p.colors.find(x => x.img === qs.get("color")) || p.colors[0], qty = 1, t;
    const fb = FABRICS[p.fabric];
    document.title = p.name + " | SCARVITA";
    $("#p").innerHTML = `<div class="gal"><img id="g1" width="800" height="1000"><img id="g2" width="800" height="1000"></div>
<div class="info"><p class="crumb"><a href="shop.html">كل الطرح</a> / <a href="shop.html?fabric=${p.fabric}">${esc(fb.name)}</a></p>
<h1>${esc(p.name)}</h1><p class="price">${money(p.price)}</p><p>${esc(p.desc)}</p>
<fieldset class="sw"><legend>اللون: <b id="cn"></b></legend>${p.colors.map(x => `<label title="${esc(x.name)}"><input type="radio" name="c" value="${esc(x.img)}" aria-label="${esc(x.name)}"><span style="background-image:url(${pic(x.img, "a")})"></span></label>`).join("")}</fieldset>
<div class="buy"><div class="qty"><button id="plus" aria-label="زوّد واحدة">+</button><output id="q">1</output><button id="minus" aria-label="قلل واحدة">−</button></div><button class="btn" id="add">ضيفي للسلة</button></div>
<p id="ok" role="status"></p>
<dl><div><dt>الخامة</dt><dd>${esc(fb.name)}. ${esc(fb.note)}</dd></div><div><dt>المقاس</dt><dd>${esc(p.size)}</dd></div></dl></div>`;
    const draw = () => {
      $("#g1").src = pic(c.img, "a"); $("#g1").alt = `${p.name} ${c.name}، القماش عن قرب`;
      $("#g2").src = pic(c.img, "b"); $("#g2").alt = `${p.name} ${c.name}، الطرحة كاملة`;
      $("#cn").textContent = c.name; $$(".sw input").forEach(i => i.checked = i.value === c.img);
      history.replaceState(null, "", url(p, c));
    };
    $(".sw").onchange = e => { c = p.colors.find(x => x.img === e.target.value); draw(); };
    $("#plus").onclick = () => $("#q").textContent = qty = Math.min(20, qty + 1);
    $("#minus").onclick = () => $("#q").textContent = qty = Math.max(1, qty - 1);
    $("#add").onclick = () => { Cart.add(p.id, c.img, qty); $("#ok").textContent = `اتضافت للسلة: ${p.name} ${c.name}`; clearTimeout(t); t = setTimeout(() => $("#ok").textContent = "", 5000); drawer.showModal(); };
    draw();
    $("#rel").innerHTML = PRODUCTS.filter(x => x !== p).sort((a, b) => (b.fabric === p.fabric) - (a.fabric === p.fabric)).slice(0, 4).map(x => card(x)).join("");
  }
}