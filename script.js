const PRODUCTS = [
  {
    id: "flora-500ml",
    name: "Flora White Phenyl — 500 ml",
    urdu: "فلورا وائٹ فینائل — 500 ملی لیٹر",
    category: "home-care",
    badge: "Value pack",
    price: 100,
    image: "assets/flora-500ml-real.jpg",
    cover: false,
    desc: "Compact everyday bottle with extra cleaning power and rose fragrance.",
    details: "Ideal for kitchens, washrooms, and first-time trial. Mfg: Dec 2026 | Exp: Dec 2029.",
    available: true,
  },
  {
    id: "flora-1l",
    name: "Flora White Phenyl — 1 Liter",
    urdu: "فلورا وائٹ فینائل — 1 لیٹر",
    category: "home-care",
    badge: "Daily pack",
    price: 150,
    image: "assets/flora-1l-real.jpg",
    cover: false,
    desc: "Balanced 1 Liter bottle for daily floor mopping across rooms and washrooms.",
    details: "Extra long-lasting rose freshness with waterproof gloss-laminated bilingual wrap. Mfg: Dec 2026 | Exp: Dec 2029.",
    available: true,
  },
  {
    id: "flora-2.75l",
    name: "Flora White Phenyl — 2.75 Liters",
    urdu: "فلورا وائٹ فینائل — 2.75 لیٹرز تقریباً",
    category: "home-care",
    badge: "Best seller",
    price: 260,
    image: "assets/flora-2.75l-real.jpg",
    cover: false,
    desc: "Flagship family pack with tamper-evident red cap and lasting rose freshness.",
    details: "2.75 Liters approx. Maximum value for homes, schools, and offices in Karachi. Mfg: Dec 2026 | Exp: Dec 2029.",
    available: true,
  },
  {
    id: "bundle-starter",
    name: "Home Starter Duo (1L + 500 ml)",
    urdu: "ہوم اسٹارٹر بنڈل",
    category: "bundles",
    badge: "Save Rs. 20",
    price: 230,
    image: "assets/living-room.jpg",
    cover: true,
    desc: "1 Liter for main floors + 500 ml for kitchen and bath.",
    details: "Includes 1 × Flora 1 Liter + 1 × Flora 500 ml Rose Fragrance.",
    available: true,
  },
  {
    id: "bundle-family",
    name: "Mega Family Pack (2 × 2.75L + 1L)",
    urdu: "میگا فیملی پیک",
    category: "bundles",
    badge: "Save Rs. 50",
    price: 620,
    image: "assets/kitchen.jpg",
    cover: true,
    desc: "6.5 Liters total rose-scented cleaner for large Karachi homes.",
    details: "Includes 2 × Flora 2.75 Liters + 1 × Flora 1 Liter Rose Fragrance.",
    available: true,
  },
  {
    id: "bundle-carton",
    name: "Wholesale Carton (4 × 2.75 Liters)",
    urdu: "ہول سیل کارٹن",
    category: "bundles",
    badge: "Bulk saver",
    price: 880,
    image: "assets/bathroom.jpg",
    cover: true,
    desc: "Direct factory bundle of 4 × 2.75L bottles for shops, schools & offices.",
    details: "Includes 4 × Flora 2.75 Liters Approx. delivered across Karachi.",
    available: true,
  },
  {
    id: "altruiste-skincare",
    name: "Altruiste Botanical Face Wash",
    urdu: "اسکن کیئر — جلد آرہا ہے",
    category: "upcoming",
    badge: "Coming soon",
    price: 0,
    image: "assets/skincare-baby.jpg",
    cover: true,
    desc: "Gentle botanical daily skincare crafted for Pakistani climate.",
    details: "Launching soon under Altruiste Skincare. Tap Notify me for launch updates.",
    available: false,
  },
  {
    id: "altruiste-babycare",
    name: "Altruiste Pure Baby Lotion",
    urdu: "بیبی کیئر — جلد آرہا ہے",
    category: "upcoming",
    badge: "Coming soon",
    price: 0,
    image: "assets/skincare-baby.jpg",
    cover: true,
    desc: "Ultra-mild, nurturing baby care essentials formulated for gentle skin.",
    details: "Launching soon under Altruiste Baby Care.",
    available: false,
  },
];

const FREE_DELIVERY_THRESHOLD = 1500;
const DELIVERY_FEE = 150;
const WHATSAPP_NUMBER = "923333415230";

let cart = JSON.parse(localStorage.getItem("altruiste_cart_v1") || "[]");
let activeCategory = "all";
let searchQuery = "";

const header = document.getElementById("siteHeader");
const sbarThumb = document.getElementById("sbarThumb");
const productGrid = document.getElementById("productGrid");
const cartCountEl = document.getElementById("cartCount");
const cartItemsEl = document.getElementById("cartItems");
const cartFooterEl = document.getElementById("cartFooter");
const cartSubtotalEl = document.getElementById("cartSubtotal");
const cartDeliveryEl = document.getElementById("cartDelivery");
const cartTotalEl = document.getElementById("cartTotal");
const freeShipText = document.getElementById("freeShipText");
const freeShipFill = document.getElementById("freeShipFill");
const toastEl = document.getElementById("toast");

// Header Scroll State + Custom Right-Edge Progress Rail
function onScroll() {
  const y = window.scrollY;
  const heroH = window.innerHeight * 0.72;
  if (y > heroH) {
    header.classList.remove("is-media");
    header.classList.add("is-solid");
  } else {
    header.classList.add("is-media");
    header.classList.remove("is-solid");
  }
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  if (maxScroll > 0 && sbarThumb) {
    const pct = Math.min(1, Math.max(0, y / maxScroll));
    sbarThumb.style.top = `calc(${pct * 100}% - 3.5px)`;
  }
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Editorial IntersectionObserver Reveals
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal, .reveal-curtain").forEach((el) => observer.observe(el));

// Live Karachi Clock in Footer (Alma Residence signature touch)
function updateKarachiClock() {
  const el = document.getElementById("karachiClock");
  if (!el) return;
  try {
    const t = new Intl.DateTimeFormat("en-PK", {
      timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit", hour12: true
    }).format(new Date());
    el.textContent = `Karachi · ${t} PKT`;
  } catch {
    el.textContent = "Karachi · PKT";
  }
}
updateKarachiClock();
setInterval(updateKarachiClock, 30000);

// Toast
let toastTimer;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toastEl.hidden = true; }, 2500);
}

// Cart Logic
function saveCart() {
  localStorage.setItem("altruiste_cart_v1", JSON.stringify(cart));
  renderCart();
}
function addToCart(id, qty = 1) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p || !p.available) return;
  const ex = cart.find((i) => i.id === id);
  if (ex) ex.qty += qty;
  else cart.push({ id, qty });
  saveCart();
  showToast(`Added ${p.name} to bag`);
}
function updateQty(id, delta) {
  const item = cart.find((i) => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter((i) => i.id !== id);
  saveCart();
}
function removeFromCart(id) {
  cart = cart.filter((i) => i.id !== id);
  saveCart();
}
function getTotals() {
  let subtotal = 0, totalItems = 0;
  cart.forEach((i) => {
    const p = PRODUCTS.find((x) => x.id === i.id);
    if (p) { subtotal += p.price * i.qty; totalItems += i.qty; }
  });
  const delivery = subtotal === 0 ? 0 : (subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE);
  return { subtotal, delivery, total: subtotal + delivery, totalItems };
}

function renderProducts() {
  const list = PRODUCTS.filter((p) => {
    const okCat = activeCategory === "all" || p.category === activeCategory;
    const q = searchQuery.toLowerCase();
    const okQ = !q || p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q);
    return okCat && okQ;
  });

  if (!list.length) {
    productGrid.innerHTML = `<p class="mute" style="grid-column:1/-1;padding:28px 0;">No products found for "${searchQuery}".</p>`;
    return;
  }

  productGrid.innerHTML = list.map((p) => `
    <article class="p-card">
      <div class="p-frame">
        <img src="${p.image}" alt="${p.name}" loading="lazy" class="${p.cover ? "cover-img" : ""}" />
        <span class="p-tag">${p.badge}</span>
      </div>
      <div class="p-meta">
        <div class="p-row-top">
          <h3 class="p-name">${p.name}</h3>
          <span class="p-price">${p.available ? `Rs. ${p.price}` : "Soon"}</span>
        </div>
        <p class="p-sub">${p.desc}</p>
        <div class="p-btns">
          ${p.available
            ? `<button type="button" class="btn btn--cta" data-add="${p.id}">Add to bag</button>`
            : `<button type="button" class="btn btn--glass-dark" data-notify="${p.name}">Notify me</button>`
          }
          <button type="button" class="p-qv" data-qv="${p.id}">Details</button>
        </div>
      </div>
    </article>
  `).join("");
}

function renderCart() {
  const { subtotal, delivery, total, totalItems } = getTotals();
  cartCountEl.textContent = totalItems;
  const pct = Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100));
  freeShipFill.style.width = `${pct}%`;
  freeShipText.textContent = subtotal >= FREE_DELIVERY_THRESHOLD
    ? "Free Karachi delivery unlocked"
    : `Add Rs. ${FREE_DELIVERY_THRESHOLD - subtotal} more for free Karachi delivery`;

  if (!cart.length) {
    cartItemsEl.innerHTML = `<div class="cart-empty"><p>Your bag is empty.</p></div>`;
    cartFooterEl.hidden = true;
    return;
  }

  cartFooterEl.hidden = false;
  cartSubtotalEl.textContent = `Rs. ${subtotal}/-`;
  cartDeliveryEl.textContent = delivery === 0 ? "Free" : `Rs. ${delivery}/-`;
  cartTotalEl.textContent = `Rs. ${total}/-`;

  cartItemsEl.innerHTML = cart.map((i) => {
    const p = PRODUCTS.find((x) => x.id === i.id);
    if (!p) return "";
    return `
      <div class="cart-item">
        <img src="${p.image}" alt="${p.name}" />
        <div class="ci-info">
          <div class="ci-title">${p.name}</div>
          <div class="ci-price">Rs. ${p.price * i.qty}/-</div>
          <div class="qty-row">
            <div class="qty-box">
              <button type="button" data-dec="${p.id}" aria-label="Decrease">−</button>
              <span>${i.qty}</span>
              <button type="button" data-inc="${p.id}" aria-label="Increase">+</button>
            </div>
            <button type="button" class="rem-btn" data-rem="${p.id}">Remove</button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

// Modals & Drawers
const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");
const checkoutModal = document.getElementById("checkoutModal");
const checkoutBackdrop = document.getElementById("checkoutBackdrop");
const wholesaleModal = document.getElementById("wholesaleModal");
const wholesaleBackdrop = document.getElementById("wholesaleBackdrop");
const qvModal = document.getElementById("qvModal");
const qvBackdrop = document.getElementById("qvBackdrop");

const toggle = (el, bg, show) => { el.hidden = !show; bg.hidden = !show; if (show) toastEl.hidden = true; };

function openCheckout() {
  toggle(cartDrawer, cartBackdrop, false);
  const { delivery, total } = getTotals();
  const lines = cart.map((i) => {
    const p = PRODUCTS.find((x) => x.id === i.id);
    return `${i.qty} × ${p.name} — Rs. ${p.price * i.qty}`;
  }).join("<br>");
  document.getElementById("checkoutSummary").innerHTML =
    `<strong>Order summary</strong><br>${lines}<br><br>Delivery: ${delivery === 0 ? "Free" : "Rs. " + delivery} · <strong>Total: Rs. ${total}/-</strong>`;
  document.getElementById("checkoutForm").hidden = false;
  document.getElementById("orderSuccess").hidden = true;
  toggle(checkoutModal, checkoutBackdrop, true);
}

function openQv(id) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;
  document.getElementById("qvTitle").textContent = p.name;
  document.getElementById("qvBody").innerHTML = `
    <div class="p-frame" style="margin-bottom:16px;"><img src="${p.image}" alt="${p.name}" class="${p.cover ? "cover-img" : ""}" /></div>
    <p class="t-small mute" style="margin-bottom:8px;">${p.urdu}</p>
    <p class="t-body" style="margin-bottom:18px;">${p.details}</p>
    ${p.available
      ? `<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
           <strong style="font-size:1.35rem;color:var(--cta);">Rs. ${p.price}/-</strong>
           <button type="button" class="btn btn--cta" id="qvAdd">Add to bag ↗</button>
         </div>`
      : `<button type="button" class="btn btn--cta btn--full" id="qvNotify">Notify me on launch</button>`
    }
  `;
  toggle(qvModal, qvBackdrop, true);
  const a = document.getElementById("qvAdd");
  if (a) a.onclick = () => { addToCart(p.id); toggle(qvModal, qvBackdrop, false); toggle(cartDrawer, cartBackdrop, true); };
  const n = document.getElementById("qvNotify");
  if (n) n.onclick = () => { showToast(`Launch alert noted for ${p.name}`); toggle(qvModal, qvBackdrop, false); };
}

// Events
productGrid.addEventListener("click", (e) => {
  const a = e.target.closest("[data-add]");
  if (a) { addToCart(a.dataset.add); return; }
  const q = e.target.closest("[data-qv]");
  if (q) { openQv(q.dataset.qv); return; }
  const n = e.target.closest("[data-notify]");
  if (n) showToast(`Launch alert noted for ${n.dataset.notify}`);
});

cartItemsEl.addEventListener("click", (e) => {
  const inc = e.target.closest("[data-inc]"); if (inc) updateQty(inc.dataset.inc, 1);
  const dec = e.target.closest("[data-dec]"); if (dec) updateQty(dec.dataset.dec, -1);
  const rem = e.target.closest("[data-rem]"); if (rem) removeFromCart(rem.dataset.rem);
});

document.getElementById("openCartBtn").onclick = () => toggle(cartDrawer, cartBackdrop, true);
document.getElementById("closeCartBtn").onclick = () => toggle(cartDrawer, cartBackdrop, false);
cartBackdrop.onclick = () => toggle(cartDrawer, cartBackdrop, false);

document.getElementById("proceedCheckoutBtn").onclick = openCheckout;
document.getElementById("closeCheckoutBtn").onclick = () => toggle(checkoutModal, checkoutBackdrop, false);
checkoutBackdrop.onclick = () => toggle(checkoutModal, checkoutBackdrop, false);
document.getElementById("continueShopBtn").onclick = () => toggle(checkoutModal, checkoutBackdrop, false);

document.getElementById("openWholesaleBtn").onclick = () => toggle(wholesaleModal, wholesaleBackdrop, true);
document.getElementById("ftrWholesaleBtn").onclick = () => toggle(wholesaleModal, wholesaleBackdrop, true);
document.getElementById("closeWholesaleBtn").onclick = () => toggle(wholesaleModal, wholesaleBackdrop, false);
wholesaleBackdrop.onclick = () => toggle(wholesaleModal, wholesaleBackdrop, false);

document.getElementById("closeQvBtn").onclick = () => toggle(qvModal, qvBackdrop, false);
qvBackdrop.onclick = () => toggle(qvModal, qvBackdrop, false);

document.getElementById("wendAddBtn").onclick = () => { addToCart("flora-2.75l"); toggle(cartDrawer, cartBackdrop, true); };
document.getElementById("nextNotifyBtn").onclick = () => showToast("Skincare & Baby Care launch alerts coming soon!");

document.querySelectorAll(".tab-btn[data-category]").forEach((b) => {
  b.onclick = () => {
    document.querySelectorAll(".tab-btn[data-category]").forEach((x) => { x.classList.remove("active"); x.setAttribute("aria-selected", "false"); });
    b.classList.add("active"); b.setAttribute("aria-selected", "true");
    activeCategory = b.dataset.category;
    renderProducts();
  };
});

// Interactive Real Sticker Switcher (2.75L / 1L / 500ml)
const STICKER_SPECS = {
  "2.75l": { img: "assets/sticker-2.75l.png", text: '2.75 Liters approx. · 14.5" × 4.65" · Retail Rs. 260/-' },
  "1l":    { img: "assets/sticker-1l.png",    text: '1 Liter · 10" × 3" · Retail Rs. 150/-' },
  "500ml": { img: "assets/sticker-500ml.png", text: '500 ml · 8.4" × 2.05" · Retail Rs. 100/-' },
};
document.querySelectorAll(".tab-btn[data-sticker]").forEach((b) => {
  b.onclick = () => {
    const spec = STICKER_SPECS[b.dataset.sticker];
    if (!spec) return;
    document.querySelectorAll(".tab-btn[data-sticker]").forEach((x) => { x.classList.remove("active"); x.setAttribute("aria-selected", "false"); });
    b.classList.add("active"); b.setAttribute("aria-selected", "true");
    document.getElementById("realStickerImg").src = spec.img;
    document.getElementById("stickerSpecText").textContent = spec.text;
  };
});

document.getElementById("searchInput").addEventListener("input", (e) => {
  searchQuery = e.target.value.trim();
  renderProducts();
});

document.getElementById("checkoutForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("cName").value.trim();
  const phone = document.getElementById("cPhone").value.trim();
  const area = document.getElementById("cArea").value;
  const address = document.getElementById("cAddress").value.trim();
  const payment = document.getElementById("cPayment").value;
  const { delivery, total } = getTotals();
  const orderId = "ALT-" + Math.floor(100000 + Math.random() * 900000);
  const itemLines = cart.map((i) => {
    const p = PRODUCTS.find((x) => x.id === i.id);
    return `• ${i.qty} × ${p.name} — Rs. ${p.price * i.qty}`;
  }).join("\n");

  document.getElementById("orderIdDisplay").textContent = orderId;
  document.getElementById("orderReceipt").innerHTML =
    `<strong>${name}</strong> (${phone})<br>${area} — ${address}<br>Payment: ${payment}<br><br>${itemLines.replace(/\n/g, "<br>")}<br><br><strong>Total: Rs. ${total}/-</strong> (${delivery === 0 ? "Free delivery" : "Includes Rs. " + delivery + " delivery"})`;
  document.getElementById("whatsappOrderLink").href =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Assalam o Alaikum Altruiste!\n\n*Order ${orderId}*\nName: ${name}\nPhone: ${phone}\nArea: ${area}\nAddress: ${address}\nPayment: ${payment}\n\n${itemLines}\n\n*Total: Rs. ${total}/-*`)}`;

  document.getElementById("checkoutForm").hidden = true;
  document.getElementById("orderSuccess").hidden = false;
  cart = [];
  saveCart();
  showToast(`Order ${orderId} confirmed`);
});

document.getElementById("wholesaleForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const shop = document.getElementById("wShop").value.trim();
  const phone = document.getElementById("wPhone").value.trim();
  const area = document.getElementById("wArea").value.trim();
  const qty = document.getElementById("wQty").value;
  const msg = encodeURIComponent(`Assalam o Alaikum Altruiste,\n\n*Wholesale Inquiry*\nName/Shop: ${shop}\nPhone: ${phone}\nKarachi Area: ${area}\nEstimated Qty: ${qty}`);
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank", "noopener");
  toggle(wholesaleModal, wholesaleBackdrop, false);
});

const menuBtn = document.getElementById("menuBtn");
const mainNav = document.getElementById("mainNav");
menuBtn.onclick = () => {
  const open = mainNav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
};
mainNav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => mainNav.classList.remove("open")));

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    toggle(cartDrawer, cartBackdrop, false);
    toggle(checkoutModal, checkoutBackdrop, false);
    toggle(wholesaleModal, wholesaleBackdrop, false);
    toggle(qvModal, qvBackdrop, false);
  }
});

renderProducts();
renderCart();
