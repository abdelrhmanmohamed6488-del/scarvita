/* بيتحمل في الهيد قبل ما الصفحة تترسم: اللغة والحركة.
   الحركة شغالة دايماً. اللغة عربي، ولو اختارت إنجليزي بنفتكرها. */
window.EN = (() => { try { return localStorage.getItem("scarvita-lang") === "en"; } catch { return false; } })();
window.T = (ar, en) => EN ? en : ar;
window.Motion = { on: true };
{
  const r = document.documentElement; r.classList.add("motion");
  if (EN) {
    r.lang = "en"; r.dir = "ltr"; r.classList.add("wait");   // الصفحة بتظهر بعد الترجمة (site.js)
    setTimeout(() => r.classList.remove("wait"), 3000);
    document.head.insertAdjacentHTML("beforeend", `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Marcellus&display=swap">`);
  }
}
