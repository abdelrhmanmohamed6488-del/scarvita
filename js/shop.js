{
  const pickOf = (k, ok) => ok(qs.get(k)) ? qs.get(k) : "";
  const f = { cat: pickOf("cat", v => v && v !== "scarf" && CATS[v]) || "scarf", fabric: pickOf("fabric", v => FABRICS[v]), type: pickOf("type", v => ["print", "plain"].includes(v)), color: pickOf("color", v => COLORS[v]), sort: pickOf("sort", v => ["low", "high"].includes(v)) };
  if (f.cat !== "scarf") f.fabric = f.type = f.color = "";
  const all = ["", T("الكل", "All")];
  const groups = [["cat", T("القسم", "Category"), Object.entries(CATS)], ["fabric", T("الخامة", "Fabric"), [all, ...Object.entries(FABRICS).map(([k, v]) => [k, v.name])]], ["type", T("الشكل", "Style"), [all, ["plain", T("سادة", "Plain")], ["print", T("مطبوع", "Printed")]]], ["color", T("اللون", "Colour"), [all, ...Object.entries(COLORS)]]];
  $("#filters").innerHTML = groups.map(([k, t, o]) => `<fieldset data-g="${k}"><legend>${t}</legend>${o.map(([v, n]) => `<label><input type="radio" name="${k}" value="${v}" ${f[k] === v ? "checked" : ""}><span>${tx(n)}</span></label>`).join("")}</fieldset>`).join("");
  $("#sort").value = f.sort;
  const list = $("#list"), names = on => $$(".card", list).forEach(c => c.style.viewTransitionName = on ? "c-" + c.dataset.id : "");
  /* الكروت بتتحرك لمكانها الجديد لما الفلتر يتغير */
  const go = () => { if (!document.startViewTransition) return draw(); names(true); const t = document.startViewTransition(() => { draw(); names(true); }); t.ready.catch(() => { }); t.finished.finally(() => names(false)); };
  const count = n => T(f.cat !== "scarf" ? `${n} ${n > 2 && n < 11 ? "منتجات" : "منتج"}` : n === 1 ? "موديل واحد" : n === 2 ? "موديلين" : n > 10 ? n + " موديل" : n + " موديلات", n === 1 ? "1 item" : n + " items");
  const draw = () => {
    const scarf = f.cat === "scarf";
    /* الطرح كارت لكل موديل، والبندانات والإكسسوارات كارت لكل لون */
    let R = PRODUCTS.filter(p => p.cat === f.cat && (!f.fabric || p.fabric === f.fabric) && (!f.type || p.print === (f.type === "print")))
      .flatMap(p => scarf ? [[p, f.color ? p.colors.find(c => c.family === f.color) : p.colors[0]]] : p.colors.map(c => [p, c])).filter(x => x[1]);
    if (f.sort) R.sort((a, b) => (a[0].price - b[0].price) * (f.sort === "low" ? 1 : -1));
    $$("#filters [data-g]").forEach(g => g.hidden = !scarf && g.dataset.g !== "cat");
    const title = scarf ? T("كل الطرح", "All scarves") : L(CATS[f.cat]); $("#sht").textContent = title; document.title = title + " | SCARVITA";
    list.innerHTML = R.length ? R.map(x => card(...x)).join("") : `<p class="empty">${T("مفيش طرح بالاختيارات دي.", "No scarves match these filters.")} <button class="link" id="clear">${T("امسحي الاختيارات", "Clear filters")}</button></p>`;
    $("#n").textContent = count(R.length);
    const q = new URLSearchParams(Object.entries(f).filter(([k, v]) => v && !(k === "cat" && scarf))).toString();
    history.replaceState(null, "", q ? "?" + q : location.pathname);
  };
  const clear = () => { f.fabric = f.type = f.color = ""; $$("#filters input[value='']").forEach(i => i.checked = true); };
  $("#filters").onchange = e => { f[e.target.name] = e.target.value; if (e.target.name === "cat") clear(); go(); };
  $("#sort").onchange = e => { f.sort = e.target.value; go(); };
  list.onclick = e => { if (e.target.id === "clear") { clear(); draw(); } };
  draw();
}
