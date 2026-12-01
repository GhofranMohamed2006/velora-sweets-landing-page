const PHONE = "201201107430";

const P = [
  { c: "e", n: "رموش الست", d: "خيوط رقيقة مقرمشة محشوة بالقشطة والمكسرات.", p: "120 ج.م / 250 جم", e: "🍯", img: "assets/remoshElst.jpg", g: "#f6c26b,#e08a3c" },
  { c: "e", n: "كنافة", d: "كنافة طازة بالقشطة أو المكسرات وسيرب خفيف.", p: "150 ج.م / 250 جم", e: "🥮", img: "assets/konafa.jpg", g: "#f3b96a,#d97b29" },
  { c: "e", n: "بسبوسة", d: "بسبوسة ذهبية طرية بجوز الهند والسيرب.", p: "90 ج.م / 250 جم", e: "🟨", img: "assets/basbosa.jpg", g: "#fadf8a,#e9b02f" },
  { c: "e", n: "أصابع زينب", d: "أصابع مقرمشة بالشيرة وطعم أصيل.", p: "100 ج.م / 250 جم", e: "🍡", img: "assets/swabeaZeinab.jpg", g: "#f7c98b,#e59a3c" },
  { c: "e", n: "بلح الشام", d: "بلح الشام الذهبي المقرمش من برّه والطري من جوّه.", p: "80 ج.م / 250 جم", e: "🍩", img: "assets/balahElsham.jpg", g: "#f5be7a,#d98a2f" },
  { c: "w", n: "تشيز كيك", d: "قاعدة بسكويت وكريمة تشيز ناعمة بصوص الفراولة.", p: "70 ج.م / قطعة", e: "🍰", img: "assets/cheeseCake.jpg", g: "#f9c5d1,#e8869b" },
  { c: "w", n: "تيراميسو", d: "طبقات ماسكاربوني وقهوة وكاكاو بطعم إيطالي.", p: "75 ج.م / كوب", e: "☕", img: "assets/tiramesue.jpg", g: "#d9b99b,#8d6544" },
  { c: "w", n: "براونيز", d: "براونيز شوكولاتة غنية مقرمشة من برّه وطرية من جوّه.", p: "60 ج.م / قطعة", e: "🍫", img: "assets/brownies.jpg", g: "#8b5a3c,#4a2a1a" },
  { c: "w", n: "مولتن كيك", d: "كيكة شوكولاتة ساخنة بقلب سايح.", p: "65 ج.م / قطعة", e: "🌋", img: "assets/moltenCake.jpg", g: "#a0522d,#4e2412" },
  { c: "w", n: "سينابون", d: "لفّات القرفة الطرية بصوص الكريمة.", p: "55 ج.م / قطعة", e: "🌀", img: "assets/sinabon.jpg", g: "#f0cfa6,#c98b52" },
  { c: "w", n: "كوكيز", d: "كوكيز كبيرة بقطع الشوكولاتة، مقرمشة ومشبّعة.", p: "35 ج.م / قطعة", e: "🍪", img: "assets/cookies.jpg", g: "#e8c18a,#b97a3b" }
];

const link = m => "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(m);
const grid = document.getElementById("grid");

function show(c) {
  grid.innerHTML = P
    .filter(x => x.c === c)
    .map(x => `
      <article class="card">
        <div class="pic" style="background:linear-gradient(135deg,${x.g})">
          ${x.img ? `<img src="${x.img}" alt="${x.n}" loading="lazy" onerror="this.remove()">` : x.e}
        </div>
        <div class="info">
          <h3>${x.n}</h3>
          <p>${x.d}</p>
          <span class="price">${x.p}</span>
          <a class="btn" href="${link("مرحباً Velora Sweets، عايز/ة أطلب: " + x.n)}" target="_blank" rel="noopener">اطلب الآن</a>
        </div>
      </article>
    `)
    .join("");
}

document.querySelectorAll(".tab").forEach(t => {
  t.onclick = () => {
    document.querySelectorAll(".tab").forEach(b => b.classList.remove("on"));
    t.classList.add("on");
    show(t.dataset.c);
  };
});

document.querySelectorAll("[data-order]").forEach(a => {
  a.href = link(a.dataset.order);
  a.target = "_blank";
  a.rel = "noopener";
});

show("e");
