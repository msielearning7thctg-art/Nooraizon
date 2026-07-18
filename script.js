/* ============================================================
   NOORAIZON — Vanilla JS
   No libraries. Works by opening index.html directly.
   ============================================================ */

(function () {
  "use strict";

  /* ---------- Inline SVG product/category images ---------- */
  // Generated as data-URIs so the page works with zero external assets.
  const PALETTE = {
    red: "#C8102E", redDark: "#A00D24", green: "#2D8B4E",
    gold: "#C9A84C", goldLight: "#E8D48B", dark: "#1a1a2e", gray: "#64748b",
    light: "#f1f5f9"
  };

  // Simple appliance illustrations drawn with SVG primitives.
  function svg(inner, bg) {
    const s = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'>
      <defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0' stop-color='${bg[0]}'/><stop offset='1' stop-color='${bg[1]}'/></linearGradient></defs>
      <rect width='200' height='200' fill='url(#g)'/>${inner}</svg>`;
    return "data:image/svg+xml;utf8," + encodeURIComponent(s);
  }
  const C = (c) => `fill='none' stroke='${c}' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'`;

  const ICONS = {
    airfryer: svg(`<rect x='55' y='60' width='90' height='95' rx='14' ${C(PALETTE.dark)}/>
      <rect x='55' y='60' width='90' height='24' rx='12' fill='${PALETTE.red}'/>
      <circle cx='100' cy='110' r='26' ${C(PALETTE.gray)}/>
      <circle cx='100' cy='110' r='14' fill='${PALETTE.goldLight}'/>
      <rect x='120' y='95' width='14' height='10' rx='3' fill='${PALETTE.red}'/>
      <rect x='66' y='150' width='68' height='8' rx='4' fill='${PALETTE.gray}'/>`, [PALETTE.light, "#fff"]),
    blender: svg(`<path d='M70 55 h60 l-8 55 h-44 z' ${C(PALETTE.dark)}/>
      <path d='M70 55 h60 l-3 22 h-54 z' fill='${PALETTE.red}'/>
      <rect x='82' y='112' width='36' height='22' rx='6' ${C(PALETTE.gray)}/>
      <rect x='74' y='134' width='52' height='14' rx='6' fill='${PALETTE.gold}'/>
      <circle cx='100' cy='123' r='5' fill='${PALETTE.goldLight}'/>`, [PALETTE.light, "#fff"]),
    vacuum: svg(`<circle cx='100' cy='115' r='46' ${C(PALETTE.dark)}/>
      <circle cx='100' cy='115' r='26' fill='${PALETTE.red}'/>
      <circle cx='100' cy='115' r='10' fill='${PALETTE.goldLight}'/>
      <path d='M100 69 v-22 h34' ${C(PALETTE.gray)}/>
      <circle cx='142' cy='40' r='9' fill='${PALETTE.gold}'/>
      <rect x='70' y='158' width='60' height='10' rx='5' fill='${PALETTE.gray}'/>`, [PALETTE.light, "#fff"]),
    ricecooker: svg(`<rect x='52' y='70' width='96' height='80' rx='16' ${C(PALETTE.dark)}/>
      <rect x='52' y='70' width='96' height='20' rx='10' fill='${PALETTE.green}'/>
      <ellipse cx='100' cy='112' rx='34' ry='20' ${C(PALETTE.gray)}/>
      <ellipse cx='100' cy='112' rx='20' ry='11' fill='${PALETTE.goldLight}'/>
      <circle cx='132' cy='100' r='5' fill='${PALETTE.red}'/>`, [PALETTE.light, "#fff"]),
    cooktop: svg(`<rect x='48' y='70' width='104' height='64' rx='14' ${C(PALETTE.dark)}/>
      <circle cx='78' cy='102' r='18' ${C(PALETTE.gray)}/>
      <circle cx='122' cy='102' r='18' ${C(PALETTE.gray)}/>
      <circle cx='78' cy='102' r='8' fill='${PALETTE.red}'/>
      <circle cx='122' cy='102' r='8' fill='${PALETTE.gold}'/>
      <rect x='88' y='148' width='24' height='14' rx='5' fill='${PALETTE.gray}'/>`, [PALETTE.light, "#fff"]),
    iron: svg(`<path d='M58 120 q0 -28 30 -28 h44 q14 0 14 14 l-6 34 h-82 z' ${C(PALETTE.dark)}/>
      <path d='M58 120 q0 -28 30 -28 h44 q14 0 14 14 l-2 12 h-86 z' fill='${PALETTE.red}'/>
      <circle cx='140' cy='100' r='7' fill='${PALETTE.goldLight}'/>
      <rect x='78' y='128' width='44' height='8' rx='4' fill='${PALETTE.gold}'/>`, [PALETTE.light, "#fff"]),
    purifier: svg(`<rect x='70' y='50' width='60' height='105' rx='16' ${C(PALETTE.dark)}/>
      <path d='M82 70 h36 M82 86 h36 M82 102 h36' stroke='${PALETTE.gray}' stroke-width='3' stroke-linecap='round'/>
      <circle cx='100' cy='132' r='13' fill='${PALETTE.green}'/>
      <circle cx='100' cy='132' r='6' fill='${PALETTE.goldLight}'/>
      <path d='M100 36 q-12 8 0 18 q12 -10 0 -18' fill='${PALETTE.red}'/>`, [PALETTE.light, "#fff"]),
    kettle: svg(`<path d='M62 92 h70 v34 a26 26 0 0 1 -26 26 h-18 a26 26 0 0 1 -26 -26 z' ${C(PALETTE.dark)}/>
      <path d='M62 92 h70 v14 h-70 z' fill='${PALETTE.red}'/>
      <path d='M132 100 q20 4 14 26' ${C(PALETTE.gray)}/>
      <path d='M84 70 q16 -16 32 0' ${C(PALETTE.gold)}/>
      <ellipse cx='100' cy='150' rx='40' ry='8' fill='${PALETTE.gray}'/>`, [PALETTE.light, "#fff"]),
    // category icons
    catKitchen: svg(`<path d='M40 80 h120 l-12 70 h-96 z' ${C(PALETTE.dark)}/>
      <rect x='40' y='80' width='120' height='22' rx='8' fill='${PALETTE.red}'/>
      <circle cx='72' cy='120' r='10' fill='${PALETTE.goldLight}'/>
      <circle cx='104' cy='120' r='10' fill='${PALETTE.goldLight}'/>
      <circle cx='136' cy='120' r='10' fill='${PALETTE.goldLight}'/>`, [PALETTE.light, "#fff"]),
    catCooking: svg(`<path d='M70 70 q30 -26 60 0 v40 q0 30 -30 30 t-30 -30 z' ${C(PALETTE.dark)}/>
      <path d='M70 70 q30 -26 60 0 v14 h-60 z' fill='${PALETTE.red}'/>
      <rect x='92' y='128' width='16' height='28' rx='6' fill='${PALETTE.gold}'/>`, [PALETTE.light, "#fff"]),
    catCleaning: svg(`<rect x='78' y='60' width='44' height='22' rx='8' ${C(PALETTE.dark)}/>
      <path d='M82 82 l-10 50 h56 l-10 -50' ${C(PALETTE.gray)}/>
      <path d='M82 82 l-6 30 h52 l-6 -30' fill='${PALETTE.green}'/>
      <path d='M100 60 v-18' ${C(PALETTE.gold)}/>`, [PALETTE.light, "#fff"]),
    catElectronics: svg(`<rect x='64' y='58' width='72' height='52' rx='10' ${C(PALETTE.dark)}/>
      <rect x='74' y='68' width='52' height='32' rx='5' fill='${PALETTE.goldLight}'/>
      <rect x='60' y='118' width='80' height='12' rx='5' fill='${PALETTE.red}'/>
      <circle cx='100' cy='84' r='6' fill='${PALETTE.red}'/>`, [PALETTE.light, "#fff"]),
    catStorage: svg(`<rect x='60' y='66' width='80' height='74' rx='12' ${C(PALETTE.dark)}/>
      <path d='M60 96 h80 M60 120 h80' stroke='${PALETTE.gray}' stroke-width='3'/>
      <rect x='88' y='78' width='24' height='10' rx='5' fill='${PALETTE.gold}'/>
      <rect x='88' y='104' width='24' height='10' rx='5' fill='${PALETTE.red}'/>
      <rect x='88' y='128' width='24' height='10' rx='5' fill='${PALETTE.green}'/>`, [PALETTE.light, "#fff"])
  };

  /* ---------- Data ---------- */
  const categories = [
    { name: "Kitchen", count: 156, icon: "catKitchen" },
    { name: "Cooking", count: 234, icon: "catCooking" },
    { name: "Cleaning", count: 67, icon: "catCleaning" },
    { name: "Electronics", count: 89, icon: "catElectronics" },
    { name: "Storage", count: 45, icon: "catStorage" }
  ];

  const products = [
    { name: "Smart Air Fryer Pro", cat: "Kitchen", price: 4999, old: 7999, rating: 4.8, reviews: 2341, icon: "airfryer", badge: "Best Seller" },
    { name: "Premium Blender Set", cat: "Kitchen", price: 3499, old: 5499, rating: 4.7, reviews: 1856, icon: "blender", badge: "Best Seller" },
    { name: "Robot Vacuum X1", cat: "Electronics", price: 12999, old: 18999, rating: 4.9, reviews: 987, icon: "vacuum", badge: "New" },
    { name: "Digital Rice Cooker 5L", cat: "Kitchen", price: 2999, old: 4499, rating: 4.6, reviews: 3102, icon: "ricecooker", badge: "Best Seller" },
    { name: "Smart Induction Cooktop", cat: "Cooking", price: 6499, old: 9999, rating: 4.8, reviews: 1245, icon: "cooktop", badge: "Popular" },
    { name: "Handheld Steam Iron", cat: "Cleaning", price: 1999, old: 3499, rating: 4.5, reviews: 2876, icon: "iron", badge: "Top Rated" },
    { name: "Smart Water Purifier", cat: "Electronics", price: 8999, old: 13999, rating: 4.9, reviews: 1567, icon: "purifier", badge: "Premium" },
    { name: "Electric Kettle 2.0L", cat: "Kitchen", price: 1499, old: 2499, rating: 4.7, reviews: 4523, icon: "kettle", badge: "Best Seller" }
  ];

  const why = [
    { t: "Premium Quality", d: "Every product passes strict quality checks before reaching your home.", p: "M12 2 4 6v6c0 5 3.5 8 8 10 4.5-2 8-5 8-10V6l-8-4Z" },
    { t: "Fast Delivery", d: "Get your orders delivered within 48 hours anywhere in Bangladesh.", p: "M3 7h11v8H3zM14 10h4l3 3v2h-7zM7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" },
    { t: "Cash on Delivery", d: "Pay only when your order arrives at your doorstep. Safe and simple.", p: "M3 8h18v9H3zM3 8l2-3h14l2 3M16 13h2" },
    { t: "Trusted Store", d: "Over 50,000 families choose NOORAIZON for their daily needs.", p: "M12 21s-7-4.3-9.3-8.5C1 9 2.5 5.5 6 5.5c2 0 3.2 1.2 4 2.3.8-1.1 2-2.3 4-2.3 3.5 0 5 3.5 3.3 7C19 16.7 12 21 12 21Z" },
    { t: "Secure Payment", d: "100% secure checkout with multiple trusted payment options.", p: "M12 3 5 6v6c0 4 3 7 7 9 4-2 7-5 7-9V6l-7-3Zm-1 12-3-3 1.4-1.4L11 12.2l4.6-4.6L17 9l-6 6Z" },
    { t: "Customer Support", d: "Friendly 24/7 support team ready to assist you anytime.", p: "M4 12a8 8 0 0 1 16 0v4a3 3 0 0 1-3 3h-2v-7h3M4 12v4a3 3 0 0 0 3 3h2v-7H6" }
  ];

  const reviews = [
    { name: "Fatima Rahman", loc: "Dhaka", r: 5, text: "Absolutely love the Air Fryer! It changed how I cook for my family. Quality is outstanding and delivery was super fast." },
    { name: "Kamal Hossain", loc: "Chittagong", r: 5, text: "Best kitchen products I've bought. The blender is powerful and durable. Highly recommend NOORAIZON to everyone!" },
    { name: "Nusrat Jahan", loc: "Sylhet", r: 4, text: "The robot vacuum is a game changer. Cleans every corner perfectly and customer service was very helpful." }
  ];

  /* ---------- Helpers ---------- */
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const taka = (n) => "৳" + n.toLocaleString("en-US");
  const stars = (r) => "★".repeat(r) + "☆".repeat(5 - r);

  /* ---------- Render categories ---------- */
  const catGrid = $("#catGrid");
  if (catGrid) {
    catGrid.innerHTML = categories.map((c) => `
      <a class="cat-card" href="#products" aria-label="${c.name} category">
        <div class="cat-card__icon"><img src="${ICONS[c.icon]}" alt="" loading="lazy"></div>
        <h3>${c.name}</h3>
        <p>${c.count} Products</p>
      </a>`).join("");
  }

  /* ---------- Render products ---------- */
  const productGrid = $("#productGrid");
  const noResults = $("#noResults");
  function renderProducts(list) {
    if (!productGrid) return;
    productGrid.innerHTML = list.map((p, i) => `
      <article class="product-card" data-name="${p.name.toLowerCase()}" data-cat="${p.cat.toLowerCase()}" style="transition-delay:${i * 0.04}s">
        <div class="product-card__media">
          <span class="product-card__badge">${p.badge}</span>
          <button class="product-card__wish" aria-label="Add to wishlist" type="button">
            <svg viewBox="0 0 24 24" width="18" height="18"><path fill="none" stroke="currentColor" stroke-width="1.8" d="M12 21s-7-4.3-9.3-8.5C1 9 2.5 5.5 6 5.5c2 0 3.2 1.2 4 2.3.8-1.1 2-2.3 4-2.3 3.5 0 5 3.5 3.3 7C19 16.7 12 21 12 21Z"/></svg>
          </button>
          <img src="${ICONS[p.icon]}" alt="${p.name}" loading="lazy">
        </div>
        <div class="product-card__body">
          <span class="product-card__cat">${p.cat}</span>
          <h3 class="product-card__name">${p.name}</h3>
          <div class="product-card__rating">
            <span class="stars">${stars(p.rating)}</span>
            <span>${p.rating} (${p.reviews.toLocaleString()})</span>
          </div>
          <div class="product-card__price">
            <span class="now">${taka(p.price)}</span>
            <span class="old">${taka(p.old)}</span>
          </div>
          <div class="product-card__actions">
            <button class="btn-buy" data-ripple type="button">Buy Now</button>
            <button class="btn-cart" aria-label="Add to cart" type="button">
              <svg viewBox="0 0 24 24" width="18" height="18"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M3 4h2l2.4 12.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L21 8H6"/></svg>
            </button>
          </div>
        </div>
      </article>`).join("");
    if (noResults) noResults.hidden = list.length !== 0;
  }
  renderProducts(products);

  // Inject hero/offer images
  $$("[data-svg]").forEach((el) => {
    const key = el.getAttribute("data-svg");
    if (ICONS[key]) el.src = ICONS[key];
  });

  /* ---------- Render Why Choose Us ---------- */
  const whyGrid = $("#whyGrid");
  if (whyGrid) {
    whyGrid.innerHTML = why.map((w) => `
      <div class="why-card">
        <div class="why-card__icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${w.p}"/></svg>
        </div>
        <h3>${w.t}</h3>
        <p>${w.d}</p>
      </div>`).join("");
  }

  /* ---------- Render Reviews ---------- */
  const reviewGrid = $("#reviewGrid");
  if (reviewGrid) {
    reviewGrid.innerHTML = reviews.map((r) => `
      <div class="review-card">
        <div class="review-card__quote">&ldquo;</div>
        <div class="review-card__stars">${stars(r.r)}</div>
        <p class="review-card__text">${r.text}</p>
        <div class="review-card__author">
          <div class="review-card__avatar">${r.name.split(" ").map((x) => x[0]).join("").slice(0, 2)}</div>
          <div><b>${r.name}</b><small>${r.loc}, Bangladesh</small></div>
        </div>
      </div>`).join("");
  }

  /* ---------- Toast ---------- */
  const toast = $("#toast");
  let toastTimer;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
  }

  /* ---------- Sticky navbar ---------- */
  const navbar = $("#navbar");
  function onScroll() {
    if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 40);
    if (toTop) toTop.classList.toggle("show", window.scrollY > 500);
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Back to top ---------- */
  const toTop = $("#toTop");
  if (toTop) toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* ---------- Mobile menu ---------- */
  const hamburger = $("#hamburger");
  const navLinks = $("#navLinks");
  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      hamburger.classList.toggle("open", open);
      hamburger.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        navLinks.classList.remove("open");
        hamburger.classList.remove("open");
        hamburger.setAttribute("aria-expanded", "false");
      })
    );
  }

  /* ---------- Search filter ---------- */
  const searchInput = $("#searchInput");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const q = searchInput.value.trim().toLowerCase();
      const filtered = products.filter(
        (p) => p.name.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q)
      );
      renderProducts(filtered);
      if (q) observeReveals();
    });
  }

  /* ---------- Scroll reveal ---------- */
  let revealObserver;
  function observeReveals() {
    const els = $$(".reveal:not(.visible)");
    if (!("IntersectionObserver" in window)) {
      els.forEach((e) => e.classList.add("visible"));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
      );
    }
    els.forEach((e) => revealObserver.observe(e));
  }
  observeReveals();
  window.addEventListener("load", observeReveals);

  /* ---------- Ripple effect (delegated) ---------- */
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-ripple]");
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const span = document.createElement("span");
    span.className = "ripple";
    const size = Math.max(rect.width, rect.height);
    span.style.width = span.style.height = size + "px";
    span.style.left = e.clientX - rect.left - size / 2 + "px";
    span.style.top = e.clientY - rect.top - size / 2 + "px";
    btn.appendChild(span);
    setTimeout(() => span.remove(), 600);
  });

  /* ---------- Buy Now / Add to cart feedback ---------- */
  document.addEventListener("click", (e) => {
    const buy = e.target.closest(".btn-buy");
    if (buy) {
      showToast("Redirecting to secure checkout...");
      return;
    }
    const cart = e.target.closest(".btn-cart");
    if (cart) {
      showToast("Added to cart");
      return;
    }
    const wish = e.target.closest(".product-card__wish");
    if (wish) {
      wish.classList.toggle("active");
      showToast(wish.classList.contains("active") ? "Saved to wishlist" : "Removed from wishlist");
    }
  });

  /* ---------- Newsletter validation ---------- */
  const nlForm = $("#newsletterForm");
  const nlEmail = $("#newsletterEmail");
  const nlMsg = $("#newsletterMsg");
  if (nlForm) {
    nlForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = (nlEmail.value || "").trim();
      const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
      if (!ok) {
        nlMsg.style.color = "#ffb4b4";
        nlMsg.textContent = "Please enter a valid email address.";
        nlEmail.focus();
        return;
      }
      nlMsg.style.color = "var(--gold-light)";
      nlMsg.textContent = "Thank you! You're subscribed to exclusive deals.";
      nlEmail.value = "";
    });
  }

  /* ---------- Footer year ---------- */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

})();
