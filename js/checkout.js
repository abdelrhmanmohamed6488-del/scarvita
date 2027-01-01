{
  const draw = () => {
    const has = Cart.items.length > 0;
    $("#co").hidden = !has; $("#none").hidden = has;
    $("#sl").innerHTML = cartRows(); $("#st").textContent = money(Cart.total());
  };
  document.addEventListener("cart", () => { draw(); $("#done").hidden = true; }); draw();
  $("#form").onsubmit = e => {
    e.preventDefault();
    const d = Object.fromEntries([...new FormData(e.target)].map(([k, v]) => [k, v.trim()]));
    const text = ["طلب جديد من موقع SCARVITA", "", ...Cart.rows().map(r => `• ${r.p.name}، ${r.c.name} × ${r.qty} = ${money(r.sum)}`), "", `الإجمالي: ${money(Cart.total())} (من غير الشحن)`, "", `الاسم: ${d.name}`, `الموبايل: ${d.phone}`, `العنوان: ${d.city}، ${d.address}`, ...(d.notes ? [`ملاحظات: ${d.notes}`] : [])].join("\n");
    $("#msg").value = text; $("#done").hidden = false;
    $("#dmsg").textContent = SHOP.whatsapp ? "فتحنا لك واتساب والطلب مكتوب. دوسي إرسال هناك عشان يوصلنا. لو ما فتحش، انسخي الطلب من هنا." : "رقم واتساب المحل لسه ما اتضافش، فالطلب ما اتبعتش. ده شكل الرسالة اللي هتوصل للمحل.";
    if (SHOP.whatsapp) window.open(`https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    $("#done").scrollIntoView({ block: "center" });
  };
  $("#copy").onclick = async e => { try { await navigator.clipboard.writeText($("#msg").value); } catch { $("#msg").select(); document.execCommand("copy"); } e.target.textContent = "اتنسخت"; setTimeout(() => e.target.textContent = "انسخي الرسالة", 2000); };
}