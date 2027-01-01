{
  const f = { fabric: FABRICS[qs.get("fabric")] ? qs.get("fabric") : "", type: ["print", "plain"].includes(qs.get("type")) ? qs.get("type") : "", color: COLORS[qs.get("color")] ? qs.get("color") : "", sort: ["low", "high"].includes(qs.get("sort")) ? qs.get("sort") : "" };
  const groups = [["fabric", "الخامة", Object.entries(FABRICS).map(([k, v]) => [k, v.name])], ["type", "الشكل", [["plain", "سادة"], ["print", "مطبوع"]]], ["color", "اللون", Object.entries(COLORS)]];
  $("#filters").innerHTML = groups.map(([k, t, o]) => `<fieldset><legend>${t}</legend>${[["", "الكل"], ...o].map(([v, n]) => `<label><input type="radio" name="${k}" value="${v}" ${f[k] === v ? "checked" : ""}><span>${esc(n)}</span></label>`).join("")}</fieldset>`).join("");
  $("#sort").value = f.sort;
  const list = $("#list"), names = on => $$(".card", list).forEach(c => c.style.viewTransitionName = on ? "c-" + c.dataset.id : "");
  /* الكروت بتتحرك لمكانها الجديد لما الفلتر يتغير */
  const go = () => { if (!Motion.on || !document.startViewTransition) return draw(); names(true); const t = document.startViewTransition(() => { draw(); names(true); }); t.finished.finally(() => names(false)); };
  const draw = () => {
    let L = PRODUCTS.filter(p => (!f.fabric || p.fabric === f.fabric) && (!f.type || p.print === (f.type === "print")))
      .map(p => [p, f.color ? p.colors.find(c => c.family === f.color) : p.colors[0]]).filter(x => x[1]);
    if (f.sort) L.sort((a, b) => (a[0].price - b[0].price) * (f.sort === "low" ? 1 : -1));
    $("#list").innerHTML = L.length ? L.map(x => card(...x)).join("") : `<p class="empty">مفيش طرح بالاختيارات دي. <button class="link" id="clear">امسحي الاختيارات</button></p>`;
    $("#n").textContent = L.length === 1 ? "موديل واحد" : L.length === 2 ? "موديلين" : L.length > 10 ? L.length + " موديل" : L.length + " موديلات";
    const q = new URLSearchParams(Object.entries(f).filter(x => x[1])).toString();
    history.replaceState(null, "", q ? "?" + q : location.pathname);
  };
  $("#filters").onchange = e => { f[e.target.name] = e.target.value; go(); };
  $("#sort").onchange = e => { f.sort = e.target.value; go(); };
  $("#list").onclick = e => { if (e.target.id === "clear") { f.fabric = f.type = f.color = ""; $$("#filters input[value='']").forEach(i => i.checked = true); draw(); } };
  draw();
}