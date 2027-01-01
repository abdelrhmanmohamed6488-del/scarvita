/* ============================================================
   ملف بيانات المتجر: كل الأسعار والمنتجات والأرقام بتتعدل من هنا
   ============================================================ */
const SHOP = {
  demo: true,            // خليها false لما البضاعة الحقيقية تنزل (بتشيل شريط "نسخة تجريبية")
  whatsapp: "",          // رقم الواتساب بكود الدولة من غير + ، مثال: 201000000000
  instagram: "",         // لينك صفحة انستجرام كامل
  orderUrl: "",          // لينك استقبال الطلبات من Google Apps Script (الكود في gmail/Code.gs)
  freeFrom: 600,         // شحن مجاني لو المنتجات وصلت للمبلغ ده. رقم مؤقت، و 0 يعني مقفول
  exchange: "استبدال خلال 14 يوم من الاستلام، والطرحة بحالتها من غير استخدام.",  // نص مؤقت لحد ما تحددوا السياسة
  currency: "جنيه"
};

/* مصاريف الشحن لكل محافظة. 60 رقم مؤقت للكل: غيّر رقم أي محافظة لوحدها (0 = شحن مجاني) */
const SHIPPING = {
  "القاهرة": 60, "الجيزة": 60, "القليوبية": 60, "الإسكندرية": 60,
  "البحيرة": 60, "الغربية": 60, "المنوفية": 60, "الدقهلية": 60, "الشرقية": 60, "كفر الشيخ": 60, "دمياط": 60,
  "بورسعيد": 60, "الإسماعيلية": 60, "السويس": 60,
  "الفيوم": 60, "بني سويف": 60, "المنيا": 60, "أسيوط": 60, "سوهاج": 60, "قنا": 60, "الأقصر": 60, "أسوان": 60,
  "البحر الأحمر": 60, "الوادي الجديد": 60, "مطروح": 60, "شمال سيناء": 60, "جنوب سيناء": 60
};

/* sheer شفافية، weight سُمك، grip ثبات: من 1 لـ 5. تقديرات مؤقتة للخامة عموماً، راجعها على القماش الحقيقي */
const FABRICS = {
  chiffon: { name: "شيفون", note: "خفيف وبينزل بطيات ناعمة. شفاف شوية، فالأحسن تحته بندانة.", img: "chiffon-sky", sheer: 4, weight: 1, grip: 2, under: "الأحسن تلبسي تحتها بندانة", care: "غسيل يدوي بمية باردة وتنشر من غير عصر. المكواة على أقل حرارة." },
  cotton:  { name: "قطن",   note: "ناعم وبيتنفس وبيثبت من غير دبابيس كتير. مناسب للشغل والجامعة.", img: "cotton-sand", sheer: 1, weight: 3, grip: 5, under: "مش محتاجة بندانة", care: "غسالة على برنامج هادي بمية باردة. المكواة على حرارة متوسطة." },
  crepe:   { name: "كريب",  note: "ملمسه محبب فمابيتزحلقش، وسطحه مطفي مش بيلمع.", img: "crepe-wine", sheer: 2, weight: 3, grip: 4, under: "البندانة اختيارية", care: "غسيل يدوي أو برنامج هادي. المكواة على حرارة هادية من الضهر." },
  satin:   { name: "ساتان", note: "لمعة هادية ونزلة تقيلة. للمناسبات والسهرات.", img: "satin-champagne", sheer: 1, weight: 4, grip: 1, under: "الأحسن تلبسي تحتها بندانة عشان ماتتزحلقش", care: "غسيل يدوي بمية باردة لوحدها. المكواة من الضهر على أقل حرارة." }
};

const COLORS = {
  pink: "وردي", red: "نبيتي", purple: "موف", blue: "أزرق", green: "أخضر", beige: "بيج وعاجي", dark: "أسود ورمادي"
};

/* كل لون له صورتين في img/p باسم  <img>-a.webp  (القماش)  و  <img>-b.webp  (الطرحة كاملة)
   عشان تحط صورك: سمّيها بنفس الاسم وبدّلها مكانها، أو غيّر قيمة img هنا. */
const PRODUCTS = [
  { id: "sakura", name: "طرحة ساكورا", fabric: "chiffon", print: true, price: 320, size: "180 × 70 سم", isNew: true,
    desc: "ورد كبير بألوان مائية وفروع خضرا، نفس نقشة علبة SCARVITA.",
    colors: [ { name: "عاجي", family: "beige", img: "sakura-ivory" }, { name: "وردي", family: "pink", img: "sakura-rose" } ] },
  { id: "andalus", name: "طرحة أندلس", fabric: "satin", print: true, price: 380, size: "90 × 90 سم", isNew: true,
    desc: "ورد متفرق بإطار غامق على الحرف. الإطار بيبان حلو لما تتلف على الكتف.",
    colors: [ { name: "أزرق", family: "blue", img: "andalus-blue" }, { name: "نبيتي", family: "red", img: "andalus-wine" } ] },
  { id: "chiffon-plain", name: "شيفون سادة", fabric: "chiffon", print: false, price: 190, size: "180 × 70 سم",
    desc: "الطرحة الأساسية اللي بتمشي مع كل حاجة، بخمس ألوان.",
    colors: [ { name: "وردي", family: "pink", img: "chiffon-rose" }, { name: "عاجي", family: "beige", img: "chiffon-ivory" }, { name: "زيتي فاتح", family: "green", img: "chiffon-sage" }, { name: "سماوي", family: "blue", img: "chiffon-sky", sheer: 4, weight: 1, grip: 2, under: "الأحسن تلبسي تحتها بندانة", care: "غسيل يدوي بمية باردة وتنشر من غير عصر. المكواة على أقل حرارة." }, { name: "موف", family: "purple", img: "chiffon-mauve" } ] },
  { id: "satin-plain", name: "ساتان سهرة", fabric: "satin", print: false, price: 290, size: "180 × 70 سم",
    desc: "ساتان سادة بلمعة هادية للمناسبات.",
    colors: [ { name: "زمردي", family: "green", img: "satin-emerald" }, { name: "شامبين", family: "beige", img: "satin-champagne", sheer: 1, weight: 4, grip: 1, under: "الأحسن تلبسي تحتها بندانة عشان ماتتزحلقش", care: "غسيل يدوي بمية باردة لوحدها. المكواة من الضهر على أقل حرارة." }, { name: "وردي", family: "pink", img: "satin-rose" } ] },
  { id: "garden", name: "طرحة جنينة", fabric: "cotton", print: true, price: 260, size: "180 × 70 سم", isNew: true,
    desc: "ورد صغير على أرضية فاتحة، خفيفة على العين وسهلة التنسيق.",
    colors: [ { name: "ليلكي", family: "purple", img: "garden-lilac" }, { name: "وردي", family: "pink", img: "garden-pink" } ] },
  { id: "cotton-plain", name: "قطن يومي", fabric: "cotton", print: false, price: 170, size: "180 × 80 سم",
    desc: "قطن سادة مريح لليوم الطويل.",
    colors: [ { name: "توتي", family: "red", img: "cotton-berry" }, { name: "رملي", family: "beige", img: "cotton-sand", sheer: 1, weight: 3, grip: 5, under: "مش محتاجة بندانة", care: "غسالة على برنامج هادي بمية باردة. المكواة على حرارة متوسطة." }, { name: "رمادي", family: "dark", img: "cotton-grey" }, { name: "أسود", family: "dark", img: "cotton-black" } ] },
  { id: "dots", name: "كريب منقط", fabric: "crepe", print: true, price: 240, size: "180 × 70 سم",
    desc: "نقط صغيرة على كريب مطفي.",
    colors: [ { name: "كحلي", family: "blue", img: "dots-navy" }, { name: "وردي", family: "pink", img: "dots-rose" } ] },
  { id: "crepe-plain", name: "كريب سادة", fabric: "crepe", print: false, price: 210, size: "180 × 70 سم",
    desc: "كريب ثابت على الراس ومناسب للشغل.",
    colors: [ { name: "نبيتي", family: "red", img: "crepe-wine", sheer: 2, weight: 3, grip: 4, under: "البندانة اختيارية", care: "غسيل يدوي أو برنامج هادي. المكواة على حرارة هادية من الضهر." }, { name: "كحلي", family: "blue", img: "crepe-navy" }, { name: "بينك هادي", family: "pink", img: "crepe-blush" } ] },
  { id: "stripe", name: "قطن مقلم", fabric: "cotton", print: true, price: 230, size: "180 × 80 سم",
    desc: "خطوط عريضة ورفيعة على أرضية عاجي.",
    colors: [ { name: "سماوي", family: "blue", img: "stripe-sky" }, { name: "وردي", family: "pink", img: "stripe-blush" } ] }
];