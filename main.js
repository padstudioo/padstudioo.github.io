// PAD Studio — interaksi frontend
// Ganti nomor di bawah dengan nomor WhatsApp resmi PAD Studio, format internasional tanpa +, spasi, atau tanda hubung.
const PAD_WHATSAPP_NUMBER = "6282373980499";

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Tutup menu" : "Buka menu");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }));
  }

  const filters = document.querySelectorAll(".filter-button");
  const cards = document.querySelectorAll(".collection-grid .product-card");
  const count = document.querySelector("#result-count");
  filters.forEach(button => button.addEventListener("click", () => {
    filters.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const category = button.dataset.filter;
    let visible = 0;
    cards.forEach(card => {
      const matches = category === "all" || (card.dataset.category || "").split(" ").includes(category);
      card.hidden = !matches;
      if (matches) visible++;
    });
    if (count) count.textContent = `Selected pieces · ${visible}`;
  }));

  const products = {
    "lounge-chair": {
      "code": "PS—001 / LOUNGE",
      "title": "Lounge Chair",
      "category": "Lounge",
      "short": "Rangka hitam mengkilap dengan dudukan merah marun.",
      "description": "Lounge Chair adalah kursi lounge dengan rangka hitam mengkilap dan dudukan berpelapis merah marun. Material, warna, dan ukuran akhir dapat dibahas sesuai kebutuhan ruang Anda.",
      "material": "Akan dikonfirmasi",
      "dimension": "Tinggi 83 · Alas 70 × 62 · Tinggi dudukan 45",
      "look": "kursi lounge dengan rangka hitam mengkilap dan dudukan berpelapis merah marun",
      "idx": "PS—001",
      "images": [
        "assets/images/products/lounge-chair-1.jpg",
        "assets/images/products/lounge-chair-2.jpg",
        "assets/images/products/lounge-chair-3.jpg",
        "assets/images/products/lounge-chair-4.jpg",
        "assets/images/products/lounge-chair-5.jpg"
      ]
    },
    "dining-chair": {
      "code": "PS—002 / DINING",
      "title": "Dining Chair",
      "category": "Dining",
      "short": "Rangka hitam bersudut dengan bantalan abu-abu muda.",
      "description": "Dining Chair adalah kursi makan dengan rangka hitam bersudut dan bantalan abu-abu muda. Material, warna, dan ukuran akhir dapat dibahas sesuai kebutuhan ruang Anda.",
      "material": "Akan dikonfirmasi",
      "dimension": "Tinggi 85 · Alas 45 × 43 · Tinggi dudukan 45",
      "look": "kursi makan dengan rangka hitam bersudut dan bantalan abu-abu muda",
      "idx": "PS—002",
      "images": [
        "assets/images/products/dining-chair-1.jpg",
        "assets/images/products/dining-chair-2.jpg",
        "assets/images/products/dining-chair-3.jpg",
        "assets/images/products/dining-chair-4.jpg",
        "assets/images/products/dining-chair-5.jpg"
      ]
    },
    "lounge-chair-ii": {
      "code": "PS—003 / LOUNGE",
      "title": "Lounge Chair II",
      "category": "Lounge",
      "short": "Rangka putih melengkung dengan dudukan cokelat tua.",
      "description": "Lounge Chair II adalah kursi lounge dengan rangka putih melengkung dan dudukan berpelapis cokelat tua. Material, warna, dan ukuran akhir dapat dibahas sesuai kebutuhan ruang Anda.",
      "material": "Akan dikonfirmasi",
      "dimension": "Tinggi 75 · Alas 53 × 53 · Tinggi dudukan 40",
      "look": "kursi lounge dengan rangka putih melengkung dan dudukan berpelapis cokelat tua",
      "idx": "PS—003",
      "images": [
        "assets/images/products/lounge-chair-ii-1.jpg",
        "assets/images/products/lounge-chair-ii-2.jpg",
        "assets/images/products/lounge-chair-ii-3.jpg",
        "assets/images/products/lounge-chair-ii-4.jpg",
        "assets/images/products/lounge-chair-ii-5.jpg"
      ]
    },
    "dining-chair-ii": {
      "code": "PS—004 / DINING",
      "title": "Dining Chair II",
      "category": "Dining",
      "short": "Rangka logam dengan sandaran silinder cokelat.",
      "description": "Dining Chair II adalah kursi makan dengan rangka logam dan sandaran silinder berpelapis cokelat. Material, warna, dan ukuran akhir dapat dibahas sesuai kebutuhan ruang Anda.",
      "material": "Akan dikonfirmasi",
      "dimension": "Tinggi 80 · Alas 50 × 50 · Tinggi dudukan 50",
      "look": "kursi makan dengan rangka logam dan sandaran silinder berpelapis cokelat",
      "idx": "PS—004",
      "images": [
        "assets/images/products/dining-chair-ii-1.jpg",
        "assets/images/products/dining-chair-ii-2.jpg",
        "assets/images/products/dining-chair-ii-3.jpg",
        "assets/images/products/dining-chair-ii-4.jpg",
        "assets/images/products/dining-chair-ii-5.jpg"
      ]
    },
    "bat-stool": {
      "code": "PS—005 / STOOL",
      "title": "Bat Stool",
      "category": "Stool",
      "short": "Rangka hitam dengan dudukan dan sandaran putih.",
      "description": "Bat Stool adalah bangku tinggi dengan rangka hitam serta dudukan dan sandaran berpelapis putih. Material, warna, dan ukuran akhir dapat dibahas sesuai kebutuhan ruang Anda.",
      "material": "Akan dikonfirmasi",
      "dimension": "Tinggi 90 · Alas 35 × 38 · Tinggi dudukan 70",
      "look": "bangku tinggi dengan rangka hitam serta dudukan dan sandaran berpelapis putih",
      "idx": "PS—005",
      "images": [
        "assets/images/products/bat-stool-1.jpg",
        "assets/images/products/bat-stool-2.jpg",
        "assets/images/products/bat-stool-3.jpg",
        "assets/images/products/bat-stool-4.jpg"
      ]
    }
  };

  const detailImage = document.querySelector("#detail-image");
  if (detailImage) {
    const requested = new URLSearchParams(window.location.search).get("id");
    const id = products[requested] ? requested : "lounge-chair";
    const product = products[id];
    document.title = `${product.title} — PAD Studio`;
    document.querySelector("#breadcrumb-name").textContent = product.title;
    document.querySelector("#detail-code").textContent = product.code;
    document.querySelector("#detail-title").textContent = product.title;
    document.querySelector("#detail-short").textContent = product.short;
    document.querySelector("#detail-description").textContent = product.description;
    document.querySelector("#detail-category").textContent = product.category;
    document.querySelector("#detail-material").textContent = product.material;
    document.querySelector("#detail-dimension").textContent = product.dimension;

    // Galeri foto: thumbnail untuk berpindah antar foto
    const thumbs = document.querySelector("#detail-thumbs");
    const caption = document.querySelector("#detail-caption");
    const total = product.images.length;
    const showPhoto = i => {
      detailImage.src = product.images[i];
      detailImage.alt = `${product.title}: ${product.look}, foto ${i + 1} dari ${total}${i === total - 1 ? " (diagram dimensi)" : ""}`;
      if (caption) caption.textContent = `PAD STUDIO · ${String(i + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
      thumbs.querySelectorAll("button").forEach((b, k) => b.setAttribute("aria-current", String(k === i)));
    };
    product.images.forEach((src, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-label", `Lihat foto ${i + 1} dari ${total}`);
      b.innerHTML = `<img src="${src}" alt="" loading="lazy">`;
      b.addEventListener("click", () => showPhoto(i));
      thumbs.appendChild(b);
    });
    showPhoto(0);

    // Produk lain
    const related = document.querySelector("#related-products");
    if (related) related.innerHTML = (() => { const keys = Object.keys(products); const at = keys.indexOf(id); return [1, 2, 3].map(n => keys[(at + n) % keys.length]).map(k => [k, products[k]]); })().map(([k, p]) =>
      `<a class="product-card" href="product-detail.html?id=${k}"><div class="product-image"><img src="${p.images[0]}" alt="${p.title}: ${p.look}" loading="lazy"><span class="view-product">View piece <i class="arw" aria-hidden="true"></i></span></div><div class="product-meta"><div><h3>${p.title}</h3><p>${p.category} · Made to order</p></div><span><i class="arw" aria-hidden="true"></i></span></div></a>`).join("");
    const message = `Halo PAD Studio, saya tertarik dengan ${product.title}. Bisa saya mendapatkan informasi detail, pilihan material, dimensi, dan estimasi pengerjaan?`;
    document.querySelectorAll(".whatsapp-link").forEach(link => {
      link.href = `https://wa.me/${PAD_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    });
  } else {
    document.querySelectorAll(".whatsapp-link, .footer-cta[href='#']").forEach(link => {
      link.href = `https://wa.me/${PAD_WHATSAPP_NUMBER}?text=${encodeURIComponent("Halo PAD Studio, saya ingin berkonsultasi mengenai furnitur custom.")}`;
      link.target = "_blank";
      link.rel = "noreferrer";
    });
  }
});

// Hero slider: indikator, geser (mouse & sentuh), keyboard, dan geser otomatis. Tanpa tombol panah.
document.addEventListener("DOMContentLoaded", () => {
  const hero = document.querySelector("#hero");
  if (!hero) return;
  const track = hero.querySelector(".hero-track");
  const slides = [...hero.querySelectorAll(".hero-slide")];
  const dotsBox = hero.querySelector(".hero-dots");
  const counter = document.querySelector("#hero-counter");
  const total = slides.length;
  const pad = n => String(n).padStart(2, "0");
  let current = 0;

  // Geser otomatis: ubah angka ini untuk mengatur jeda (milidetik)
  const AUTOPLAY_MS = 3500;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let timer = null, hovering = false, focused = false;
  const stop = () => { clearInterval(timer); timer = null; };
  const start = () => {
    stop();
    if (reduceMotion || hovering || focused || document.hidden || document.documentElement.classList.contains("splash-pending")) return;
    timer = setInterval(() => goTo(current + 1), AUTOPLAY_MS);
  };

  const dots = slides.map((_, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", `Ke slide ${i + 1} dari ${total}`);
    b.addEventListener("click", () => goTo(i));
    dotsBox.appendChild(b);
    return b;
  });

  function goTo(index) {
    current = (index + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    slides.forEach((s, i) => s.toggleAttribute("inert", i !== current));
    dots.forEach((d, i) => d.setAttribute("aria-current", String(i === current)));
    if (counter) counter.textContent = `${pad(current + 1)} / ${pad(total)}`;
    start(); // setiap pindah slide, hitung ulang jeda
  }

  // Geser dengan mouse atau sentuh (scroll vertikal halaman tetap normal)
  let startX = 0, startY = 0, tracking = false, dragged = false;
  hero.addEventListener("pointerdown", e => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    startX = e.clientX; startY = e.clientY; tracking = true; dragged = false;
  });
  window.addEventListener("pointerup", e => {
    if (!tracking) return;
    tracking = false;
    const dx = e.clientX - startX, dy = e.clientY - startY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      dragged = true;
      goTo(dx < 0 ? current + 1 : current - 1);
    }
  });
  window.addEventListener("pointercancel", () => { tracking = false; });
  // Cegah tautan terbuka tidak sengaja setelah menggeser
  hero.addEventListener("click", e => { if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false; } }, true);

  // Berhenti saat kursor di atas hero, saat fokus keyboard, saat disentuh, atau saat tab tidak aktif
  hero.addEventListener("mouseenter", () => { hovering = true; stop(); });
  hero.addEventListener("mouseleave", () => { hovering = false; start(); });
  hero.addEventListener("focusin", () => { focused = true; stop(); });
  hero.addEventListener("focusout", () => { focused = false; start(); });
  hero.addEventListener("pointerdown", stop);
  window.addEventListener("pointerup", start);
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
  document.addEventListener("splashdone", start);

  hero.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") goTo(current - 1);
    if (e.key === "ArrowRight") goTo(current + 1);
  });

  goTo(0);
});


// Animasi masuk saat scroll: elemen muncul perlahan ketika masuk ke layar.
// Tidak aktif jika pengunjung memilih "kurangi animasi" atau browser tidak mendukung.
document.addEventListener("DOMContentLoaded", () => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

  // Daftar elemen yang dianimasikan. Ubah/tambah selector di sini.
  const targets = [
    ".intro .section-label", ".intro h2", ".intro-side",
    ".section-heading",
    ".product-card",
    ".statement > *",
    ".craft-banner-copy > *",
    ".page-hero > *", ".page-hero-bottom",
    ".collection-toolbar",
    ".about-hero > *", ".about-copy > *", ".about-values > div",
    ".process-feature", ".process-list article",
    ".contact-heading", ".contact-details > div", ".contact-image",
    ".detail-gallery", ".detail-copy",
    ".contact-strip > *"
  ];

  const els = [...new Set(targets.flatMap(sel => [...document.querySelectorAll(sel)]))];
  if (!els.length) return;

  document.documentElement.classList.add("reveal-on");

  // Jeda bertahap (stagger) untuk elemen bersaudara, maksimal 4 langkah
  const counters = new Map();
  els.forEach(el => {
    const n = counters.get(el.parentElement) || 0;
    counters.set(el.parentElement, n + 1);
    el.style.setProperty("--rd", `${Math.min(n, 4) * 90}ms`);
    el.classList.add("reveal");
  });

  // Setelah animasi selesai, lepas kelasnya agar gaya asli (misalnya hover) kembali normal
  const cleanup = el => {
    el.classList.remove("reveal", "in-view");
    el.style.removeProperty("--rd");
  };

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      io.unobserve(el);
      el.classList.add("in-view");
      el.addEventListener("transitionend", e => { if (e.target === el && e.propertyName === "opacity") cleanup(el); });
      setTimeout(() => cleanup(el), 1800); // cadangan jika transitionend tidak terpicu
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

  // Tunggu splash screen selesai (jika sedang tampil) sebelum mulai mengamati
  const begin = () => els.forEach(el => io.observe(el));
  if (document.documentElement.classList.contains("splash-pending")) document.addEventListener("splashdone", begin, { once: true });
  else begin();
});


// Splash screen: logo muncul lalu keluar. Tampil sekali per sesi browser (tidak diulang saat pindah halaman).
// Klik layar untuk melewati. Lihat juga skrip kecil di <head> index.html.
document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  if (!root.classList.contains("splash-pending")) return;

  const el = document.createElement("div");
  el.className = "splash";
  el.setAttribute("aria-hidden", "true");
  el.innerHTML = '<div class="splash-inner"><img src="assets/images/logo.png" alt=""><span class="splash-line"></span></div>';
  document.body.appendChild(el);

  let left = false;
  const leave = () => {
    if (left) return;
    left = true;
    try { sessionStorage.setItem("padSplash", "1"); } catch (e) {}
    root.classList.remove("splash-pending"); // halaman terlihat saat splash naik
    el.classList.add("leave");
    document.dispatchEvent(new Event("splashdone"));
    setTimeout(() => el.remove(), 1100);
  };
  el.addEventListener("click", leave);
  setTimeout(leave, 2200); // lama tampil logo (milidetik)
});
