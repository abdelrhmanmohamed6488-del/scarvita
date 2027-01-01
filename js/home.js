{
  const strips = ["satin-emerald", "chiffon-sage", "satin-champagne", "chiffon-ivory", "crepe-blush", "chiffon-rose", "cotton-berry", "crepe-wine", "chiffon-mauve", "chiffon-sky", "crepe-navy", "cotton-black"];
  $("#strips").innerHTML = strips.map(s => {
    for (const p of PRODUCTS) { const c = p.colors.find(c => c.img === s); if (c) return `<a href="${url(p, c)}" style="background-image:url(${pic(s, "a")})"><span>${esc(c.name)}</span></a>`; }
    return "";
  }).join("");
  $("#new").innerHTML = PRODUCTS.slice(0, 8).map(p => card(p)).join("");
  $("#fab").innerHTML = Object.entries(FABRICS).map(([k, f]) => `<a href="shop.html?fabric=${k}"><img src="${pic(f.img, "a")}" alt="" width="800" height="1000" loading="lazy"><div><h3>${esc(f.name)}</h3><p>${esc(f.note)}</p></div></a>`).join("");
}