/* ============================================================
   ملف بيانات المتجر: كل الأسعار والمنتجات والأرقام بتتعدل من هنا
   أي نص مكتوب كده ["عربي", "English"]: الأول للعربي والتاني للإنجليزي
   ============================================================ */
const SHOP = {
  demo: true,            // خليها false لما البضاعة الحقيقية تنزل (بتشيل شريط "نسخة تجريبية")
  whatsapp: "",          // رقم الواتساب بكود الدولة من غير + ، مثال: 201000000000
  instagram: "",         // لينك صفحة انستجرام كامل
  orderUrl: "",          // لينك استقبال الطلبات من Google Apps Script (الكود في gmail/Code.gs)
  freeFrom: 600,         // شحن مجاني لو المنتجات وصلت للمبلغ ده. رقم مؤقت، و 0 يعني مقفول
  // نص مؤقت لحد ما تحددوا السياسة
  exchange: ["استبدال خلال 14 يوم من الاستلام، والمنتج بحالته من غير استخدام.", "Exchange within 14 days of delivery, unworn and in original condition."],
  currency: ["جنيه", "EGP"]
};

/* مصاريف الشحن لكل محافظة. 60 رقم مؤقت للكل: غيّر رقم أي محافظة لوحدها (0 = شحن مجاني) */
const SHIPPING = {
  "القاهرة": 60, "الجيزة": 60, "القليوبية": 60, "الإسكندرية": 60,
  "البحيرة": 60, "الغربية": 60, "المنوفية": 60, "الدقهلية": 60, "الشرقية": 60, "كفر الشيخ": 60, "دمياط": 60,
  "بورسعيد": 60, "الإسماعيلية": 60, "السويس": 60,
  "الفيوم": 60, "بني سويف": 60, "المنيا": 60, "أسيوط": 60, "سوهاج": 60, "قنا": 60, "الأقصر": 60, "أسوان": 60,
  "البحر الأحمر": 60, "الوادي الجديد": 60, "مطروح": 60, "شمال سيناء": 60, "جنوب سيناء": 60
};
const GOV_EN = {
  "القاهرة": "Cairo", "الجيزة": "Giza", "القليوبية": "Qalyubia", "الإسكندرية": "Alexandria", "البحيرة": "Beheira", "الغربية": "Gharbia", "المنوفية": "Monufia",
  "الدقهلية": "Dakahlia", "الشرقية": "Sharqia", "كفر الشيخ": "Kafr El Sheikh", "دمياط": "Damietta", "بورسعيد": "Port Said", "الإسماعيلية": "Ismailia", "السويس": "Suez",
  "الفيوم": "Faiyum", "بني سويف": "Beni Suef", "المنيا": "Minya", "أسيوط": "Asyut", "سوهاج": "Sohag", "قنا": "Qena", "الأقصر": "Luxor", "أسوان": "Aswan",
  "البحر الأحمر": "Red Sea", "الوادي الجديد": "New Valley", "مطروح": "Matrouh", "شمال سيناء": "North Sinai", "جنوب سيناء": "South Sinai"
};

const CATS = { scarf: ["طرح", "Scarves"], band: ["بندانات", "Undercaps"], acc: ["إكسسوارات", "Accessories"] };

/* sheer شفافية، weight سُمك، grip ثبات: من 1 لـ 5.
   كل ده وصف عام ومؤقت للخامة، راجعه على القماش الحقيقي */
const FABRICS = {
  chiffon: {
    name: ["شيفون", "Chiffon"], img: "chiffon-sky", sheer: 4, weight: 1, grip: 2,
    note: ["خفيف وبينزل بطيات ناعمة. شفاف شوية، فالأحسن تحته بندانة.", "Light, with a soft, floaty fall. Slightly sheer, so wear an undercap beneath."],
    cover: ["شفاف شوية", "Semi-sheer"], drape: ["طاير وبحجم", "Floaty, with volume"], breath: ["بيدخّل هوا كويس", "Very airy"],
    hold: ["بيتزحلق، ثبتيه بمغناطيس", "Slippery: use magnets"], under: ["الأحسن معاها", "Recommended"], best: ["الصيف والمناسبات", "Summer and occasions"],
    care: ["غسيل يدوي بمية باردة وتنشر من غير عصر. المكواة على أقل حرارة.", "Hand wash cold and hang without wringing. Iron on the lowest heat."]
  },
  cotton: {
    name: ["قطن", "Cotton"], img: "cotton-sand", sheer: 1, weight: 3, grip: 5,
    note: ["ناعم وبيتنفس وبيثبت من غير دبابيس كتير. مناسب للشغل والجامعة.", "Soft, breathable, and stays put with few pins. Good for work and campus."],
    cover: ["ساتر", "Opaque"], drape: ["بيمسك شكله", "Holds its shape"], breath: ["بيتنفس طول اليوم", "Breathes all day"],
    hold: ["ثابت من غير دبابيس كتير", "Stays put with few pins"], under: ["اختيارية", "Optional"], best: ["الشغل والجامعة", "Work and campus"],
    care: ["غسالة على برنامج هادي بمية باردة. المكواة على حرارة متوسطة.", "Machine wash cold on gentle. Iron on medium heat."]
  },
  crepe: {
    name: ["كريب", "Crepe"], img: "crepe-wine", sheer: 2, weight: 3, grip: 4,
    note: ["ملمسه محبب فمابيتزحلقش، وسطحه مطفي مش بيلمع.", "A fine grain that grips, and a matte face with no shine."],
    cover: ["ساتر", "Opaque"], drape: ["نزلة ناعمة ومرتبة", "Neat, fluid fall"], breath: ["متوسط", "Medium"],
    hold: ["ثابت بدبوس واحد", "Holds with one pin"], under: ["اختيارية", "Optional"], best: ["الشغل وكل يوم", "Office and everyday"],
    care: ["غسيل يدوي أو برنامج هادي. المكواة على حرارة هادية من الضهر.", "Hand wash or gentle cycle. Iron inside out on low heat."]
  },
  satin: {
    name: ["ساتان", "Satin"], img: "satin-champagne", sheer: 1, weight: 4, grip: 1,
    note: ["لمعة هادية ونزلة تقيلة. للمناسبات والسهرات.", "A quiet sheen and a heavier fall. For evenings and occasions."],
    cover: ["ساتر بلمعة", "Opaque with a sheen"], drape: ["نزلة سايبة", "Liquid fall"], breath: ["متوسط", "Medium"],
    hold: ["بيتزحلق، ثبتيه بمغناطيس", "Slippery: use magnets"], under: ["الأحسن معاها", "Recommended"], best: ["السهرات والأفراح", "Evenings and weddings"],
    care: ["غسيل يدوي بمية باردة لوحدها. المكواة من الضهر على أقل حرارة.", "Hand wash cold, separately. Iron inside out on the lowest heat."]
  }
};

const COLORS = {
  pink: ["وردي", "Pink"], red: ["نبيتي", "Burgundy"], purple: ["موف", "Mauve"], blue: ["أزرق", "Blue"], green: ["أخضر", "Green"], beige: ["بيج وعاجي", "Beige and ivory"], dark: ["أسود ورمادي", "Black and grey"]
};
/* سطر عن اللون بيظهر في صفحة المنتج حسب عيلة اللون */
const SHADES = {
  pink: ["درجة دافية بتنوّر الوش، وبتليق مع الأبيض والرمادي والكحلي.", "A warm shade that lifts the face. Wear it with white, grey or navy."],
  red: ["لون غامق وفخم، وبيبان أحلى مع البيج والأسود.", "Deep and rich, at its best with beige and black."],
  purple: ["موف هادي بيكسر الأبيض والرمادي من غير ما يكون صارخ.", "A quiet mauve that softens white and grey outfits."],
  blue: ["لون رايق بيمشي مع الجينز والأبيض والرمادي.", "A calm blue that goes with denim, white and grey."],
  green: ["أخضر طبيعي بيليق مع البيج والبني والأبيض.", "A natural green for beige, brown and white."],
  beige: ["لون محايد بيمشي مع أي حاجة في الدولاب.", "A neutral that works with everything in your wardrobe."],
  dark: ["لون أساسي بيدخل مع أي طقم، للشغل وللخروج.", "A staple that fits any outfit, day or night."]
};

/* صور كل لون في img/p باسم:  <img>-m.webp (على الموديل)  <img>-a.webp (القماش)  <img>-b.webp (الطرحة كاملة)
   البندانات والإكسسوارات ليها صورة واحدة -m.
   عشان تحط صورك: سمّيها بنفس الاسم وبدّلها مكانها، أو غيّر قيمة img هنا.
   الصور اللي على موديلز مؤقتة: صور Pexels المجانية 7805045 و 32219939 بعد تلوين الطرحة على الكمبيوتر.
   البروش 17434770، التوكة 20867843، البنس 4515450 (pexels.com/license). */
const PRODUCTS = [
  { id: "sakura", cat: "scarf", name: ["طرحة ساكورا", "Sakura Scarf"], fabric: "chiffon", print: true, price: 320, size: ["180 × 70 سم", "180 × 70 cm"], isNew: true,
    desc: ["ورد كبير بألوان مائية وفروع خضرا، نفس نقشة علبة SCARVITA.", "Large watercolour blossoms on green branches, the same print as the SCARVITA box."],
    story: ["الشيفون خفيف فالورد بيبان طاير على الكتف مع كل حركة. سيبي طرف طويل من قدام عشان النقشة تبان كلها، ومعاها لبس سادة بلون من ألوان الورد.", "Light chiffon keeps the blossoms moving as you do. Leave one end long in front to show the full print, and pair it with a plain outfit in one of its colours."],
    colors: [{ name: ["عاجي", "Ivory"], family: "beige", img: "sakura-ivory" }, { name: ["وردي", "Rose"], family: "pink", img: "sakura-rose" }] },
  { id: "andalus", cat: "scarf", name: ["طرحة أندلس", "Andalus Scarf"], fabric: "satin", print: true, price: 380, size: ["90 × 90 سم", "90 × 90 cm"], isNew: true,
    desc: ["ورد متفرق بإطار غامق على الحرف.", "Scattered flowers framed by a deep border."],
    story: ["مربعة بتتطبق مثلث، والإطار الغامق بينزل على الصدر زي الكولة. لمعة الساتان هادية، فينفع لعزومة أو فرح من غير إكسسوارات كتير.", "A square you fold into a triangle, so the border falls across the chest like a collar. The satin sheen is soft enough for a dinner or a wedding without much jewellery."],
    colors: [{ name: ["أزرق", "Blue"], family: "blue", img: "andalus-blue" }, { name: ["نبيتي", "Burgundy"], family: "red", img: "andalus-wine" }] },
  { id: "chiffon-plain", cat: "scarf", name: ["شيفون سادة", "Plain Chiffon"], fabric: "chiffon", print: false, price: 190, size: ["180 × 70 سم", "180 × 70 cm"],
    desc: ["الطرحة الأساسية اللي بتمشي مع كل حاجة، بخمس ألوان.", "The everyday essential that goes with everything, in five shades."],
    story: ["خفيفة على الراس في الحر وبتتلف في ثواني. لفّيها مرتين عشان تدي حجم وتستر أكتر، وتحتها بندانة بنفس اللون.", "Light in the heat and wrapped in seconds. Wrap it twice for volume and coverage, over an undercap in the same shade."],
    colors: [{ name: ["وردي", "Rose"], family: "pink", img: "chiffon-rose" }, { name: ["عاجي", "Ivory"], family: "beige", img: "chiffon-ivory" }, { name: ["زيتي فاتح", "Sage"], family: "green", img: "chiffon-sage" }, { name: ["سماوي", "Sky"], family: "blue", img: "chiffon-sky" }, { name: ["موف", "Mauve"], family: "purple", img: "chiffon-mauve" }] },
  { id: "satin-plain", cat: "scarf", name: ["ساتان سهرة", "Evening Satin"], fabric: "satin", print: false, price: 290, size: ["180 × 70 سم", "180 × 70 cm"],
    desc: ["ساتان سادة بلمعة هادية للمناسبات.", "Plain satin with a quiet sheen, made for occasions."],
    story: ["بينزل تقيل ومظبوط على الكتف والنور بيلعب على الطيات. ثبتيه بمغناطيس بدل الدبوس عشان القماش ما ينسلش.", "It falls heavy and clean over the shoulder while light plays on the folds. Fix it with a magnet instead of a pin to protect the weave."],
    colors: [{ name: ["زمردي", "Emerald"], family: "green", img: "satin-emerald" }, { name: ["شامبين", "Champagne"], family: "beige", img: "satin-champagne" }, { name: ["وردي", "Rose"], family: "pink", img: "satin-rose" }] },
  { id: "garden", cat: "scarf", name: ["طرحة جنينة", "Garden Scarf"], fabric: "cotton", print: true, price: 260, size: ["180 × 70 سم", "180 × 70 cm"], isNew: true,
    desc: ["ورد صغير على أرضية فاتحة، سهلة التنسيق.", "Small flowers on a light ground, easy to style."],
    story: ["نقشة ناعمة ما بتزحمش الطقم، فتنفع للنهار وللخروج مع الجينز. القطن بيثبت مكانه، والبندانة تحته اختيارية.", "A fine print that never crowds an outfit, good for daytime and denim. Cotton stays in place, so the undercap is optional."],
    colors: [{ name: ["ليلكي", "Lilac"], family: "purple", img: "garden-lilac" }, { name: ["وردي", "Rose"], family: "pink", img: "garden-pink" }] },
  { id: "cotton-plain", cat: "scarf", name: ["قطن يومي", "Daily Cotton"], fabric: "cotton", print: false, price: 170, size: ["180 × 80 سم", "180 × 80 cm"],
    desc: ["قطن سادة مريح لليوم الطويل.", "Plain, comfortable cotton for long days."],
    story: ["أعرض شوية من باقي الطرح فبتغطي الصدر براحة. لفّة واحدة ودبوس وخلاص، وبتستحمل الغسيل المتكرر.", "Slightly wider than the others, so it covers the chest with ease. One wrap, one pin, done, and it stands up to frequent washing."],
    colors: [{ name: ["توتي", "Berry"], family: "red", img: "cotton-berry" }, { name: ["رملي", "Sand"], family: "beige", img: "cotton-sand" }, { name: ["رمادي", "Grey"], family: "dark", img: "cotton-grey" }, { name: ["أسود", "Black"], family: "dark", img: "cotton-black" }] },
  { id: "dots", cat: "scarf", name: ["كريب منقط", "Dotted Crepe"], fabric: "crepe", print: true, price: 240, size: ["180 × 70 سم", "180 × 70 cm"],
    desc: ["نقط صغيرة على كريب مطفي.", "Small dots on matte crepe."],
    story: ["نقشة كلاسيك بتدي روح لأي طقم سادة، وتنفع في الشغل. ملمس الكريب بيمسك في بعضه فاللفة بتفضل مظبوطة.", "A classic pattern that lifts a plain outfit and still suits the office. The grain grips itself, so the wrap stays neat."],
    colors: [{ name: ["كحلي", "Navy"], family: "blue", img: "dots-navy" }, { name: ["وردي", "Rose"], family: "pink", img: "dots-rose" }] },
  { id: "crepe-plain", cat: "scarf", name: ["كريب سادة", "Plain Crepe"], fabric: "crepe", print: false, price: 210, size: ["180 × 70 سم", "180 × 70 cm"],
    desc: ["كريب ثابت على الراس ومناسب للشغل.", "Crepe that stays put, made for working days."],
    story: ["سطح مطفي بيدي شكل مرتب من غير لمعة، وما بيتكرمشش بسهولة في الشنطة. لفّيها قريبة من الوش وسيبي الطرفين على الكتف.", "A matte face looks polished without shine, and it resists creasing in your bag. Wrap it close to the face and let both ends rest on the shoulder."],
    colors: [{ name: ["نبيتي", "Burgundy"], family: "red", img: "crepe-wine" }, { name: ["كحلي", "Navy"], family: "blue", img: "crepe-navy" }, { name: ["بينك هادي", "Blush"], family: "pink", img: "crepe-blush" }] },
  { id: "stripe", cat: "scarf", name: ["قطن مقلم", "Striped Cotton"], fabric: "cotton", print: true, price: 230, size: ["180 × 80 سم", "180 × 80 cm"],
    desc: ["خطوط عريضة ورفيعة على أرضية عاجي.", "Wide and fine stripes on ivory."],
    story: ["الخطوط بتطلع بالطول أو بالعرض حسب اللفة، فبتديكي أكتر من شكل بطرحة واحدة. حلوة مع قميص أبيض وجينز.", "The stripes run up or across depending on how you wrap, so one scarf gives you several looks. Lovely with a white shirt and jeans."],
    colors: [{ name: ["سماوي", "Sky"], family: "blue", img: "stripe-sky" }, { name: ["وردي", "Rose"], family: "pink", img: "stripe-blush" }] },

  /* ---------- البندانات ---------- */
  { id: "band", cat: "band", name: ["بندانة قطن", "Cotton Undercap"], price: 60, size: ["مقاس واحد بيمط", "One size, stretches"],
    desc: ["بتثبّت الطرحة وبتغطي الشعر من قدام.", "Keeps your scarf in place and covers the hairline."],
    story: ["قماش ناعم ومطاط مش بيضغط على الراس، وحرفه مسطح فمابيبانش تحت الشيفون. خدي لون قريب من الطرحة عشان يختفي، أو لون مختلف عشان يبان كطبقة تانية.", "Soft stretch that doesn't press on the head, with a flat edge that stays invisible under chiffon. Match it to your scarf to hide it, or contrast it for a layered look."],
    care: ["غسالة بمية باردة مع ألوان قريبة.", "Machine wash cold with similar colours."],
    colors: [{ name: ["أسود", "Black"], family: "dark", img: "band-black" }, { name: ["رملي", "Sand"], family: "beige", img: "band-sand" }, { name: ["أبيض", "White"], family: "beige", img: "band-white" }, { name: ["نبيتي", "Burgundy"], family: "red", img: "band-wine" }, { name: ["وردي", "Rose"], family: "pink", img: "band-rose" }] },

  /* ---------- الإكسسوارات ---------- */
  { id: "magnet", cat: "acc", name: ["مغناطيس طرح", "Scarf Magnets"], price: 90, size: ["قطعتين", "Set of two"],
    desc: ["بيثبّت الطرحة من غير ما يخرمها.", "Holds your scarf without piercing it."],
    story: ["قطعة من فوق وقطعة من تحت القماش والطرحة ثابتة. الأنسب للشيفون والساتان لأن الدبوس بينسلهم.", "One piece above the fabric, one below, and the scarf stays. Best for chiffon and satin, which pins can snag."],
    care: ["ابعديه عن الكروت البنكية والأجهزة الطبية زي منظم القلب.", "Keep away from bank cards and medical devices such as pacemakers."],
    colors: [{ name: ["دهبي", "Gold"], family: "beige", img: "magnet-gold" }, { name: ["فضي", "Silver"], family: "dark", img: "magnet-silver" }, { name: ["روز جولد", "Rose gold"], family: "pink", img: "magnet-rose" }] },
  { id: "brooch", cat: "acc", name: ["بروش وردة", "Flower Brooch"], price: 150, size: ["قطعة واحدة", "One piece"],
    desc: ["وردة دهبي بحبة لولي في النص.", "A golden flower around a single pearl."],
    story: ["حطيه على الكتف مكان ما الطرحة بتتثبت وهيبقى هو القطعة الأساسية في الطقم. جميل على ساتان سادة.", "Pin it at the shoulder where the scarf is fixed and it becomes the centre of the outfit. Beautiful on plain satin."],
    care: ["امسحيه بقماشة ناشفة وشيليه بعيد عن البرفان.", "Wipe with a dry cloth and keep away from perfume."],
    colors: [{ name: ["دهبي ولولي", "Gold and pearl"], family: "beige", img: "brooch-pearl" }] },
  { id: "scrunchie", cat: "acc", name: ["توكة ساتان", "Satin Scrunchie"], price: 45, size: ["قطعة واحدة", "One piece"],
    desc: ["بتلم الشعر تحت الطرحة وتدي حجم من ورا.", "Gathers your hair and gives the wrap shape at the back."],
    story: ["ساتان ناعم على الشعر. الحجم الكبير بيرفع الطرحة من ورا فشكل اللفة بيبقى مظبوط.", "Smooth satin that is kind to hair. Its full size lifts the scarf at the back for a better silhouette."],
    care: ["غسيل يدوي بمية باردة.", "Hand wash cold."],
    colors: [{ name: ["وردي", "Rose"], family: "pink", img: "scrunchie-pink" }, { name: ["عاجي", "Ivory"], family: "beige", img: "scrunchie-ivory" }, { name: ["نبيتي", "Burgundy"], family: "red", img: "scrunchie-wine" }] },
  { id: "clips", cat: "acc", name: ["بنس لولي", "Pearl Clips"], price: 75, size: ["طقم بنس", "Set of clips"],
    desc: ["بنس دهبي بحبات لولي لتثبيت أطراف الطرحة.", "Golden clips lined with pearls, to hold the ends of your scarf."],
    story: ["واحدة على الجنب تكفي لإطلالة ناعمة، واتنين جنب بعض للمناسبات.", "One at the side is enough for a soft look, two together for occasions."],
    care: ["امسحيها بقماشة ناشفة.", "Wipe with a dry cloth."],
    colors: [{ name: ["دهبي ولولي", "Gold and pearl"], family: "beige", img: "clips-pearl" }] }
];

/* اللي يليق مع كل طرحة: البندانة حسب لون الطرحة، والمغناطيس، وبعدهم بروش للسهرة أو توكة لليومي */
const MATCH = {
  band: { pink: "band-rose", red: "band-wine", purple: "band-white", blue: "band-white", green: "band-sand", beige: "band-sand", dark: "band-black" },
  magnet: { pink: "magnet-rose", red: "magnet-gold", purple: "magnet-silver", blue: "magnet-silver", green: "magnet-gold", beige: "magnet-gold", dark: "magnet-silver" },
  scrunchie: { pink: "scrunchie-pink", red: "scrunchie-wine", purple: "scrunchie-ivory", blue: "scrunchie-ivory", green: "scrunchie-ivory", beige: "scrunchie-ivory", dark: "scrunchie-wine" }
};
