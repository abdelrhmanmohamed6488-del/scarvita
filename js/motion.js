/* مفتاح الحركة للموقع كله. بيتحمل في الهيد قبل ما الصفحة تترسم.
   اللي مقفّل الحركة في جهازه بيشوف الموقع ثابت، ويقدر يشغّلها من زرار "شغّل الحركة". */
window.Motion = (() => {
  const root = document.documentElement, calm = matchMedia("(prefers-reduced-motion: reduce)");
  let s = null; try { s = localStorage.getItem("scarvita-motion"); } catch { }
  const M = {
    on: s === null ? !calm.matches : s === "1",
    set(v) { M.on = v; try { localStorage.setItem("scarvita-motion", v ? "1" : "0"); } catch { } root.classList.toggle("motion", v); document.dispatchEvent(new Event("motion")); }
  };
  root.classList.toggle("motion", M.on);
  for (const ev of ["pagereveal", "pageswap"]) addEventListener(ev, e => { if (e.viewTransition && !M.on) e.viewTransition.skipTransition(); });
  return M;
})();