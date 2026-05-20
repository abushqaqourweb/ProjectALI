/* ============================================
   خضار وفواكه - script.js
   ============================================ */

// ---- CONFIG ----
const CONFIG = {
  whatsappNumber: "+218912345678",
  storeName: "خضار وفواكه طازجة",
  currency: "د.ل"
};

// ---- PRODUCTS DATA ----
const PRODUCTS = [
  // فواكه
  { id: 1, name: "تفاح أحمر", image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&auto=format&fit=crop", category: "fruits", price: 8.5, unit: "كجم", badge: "طازج" },
  { id: 2, name: "موز", image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&auto=format&fit=crop", category: "fruits", price: 5.0, unit: "كجم", badge: "" },
  { id: 3, name: "برتقال", image: "https://images.unsplash.com/photo-1547514701-42782101795e?w=400&auto=format&fit=crop", category: "fruits", price: 4.5, unit: "كجم", badge: "طازج" },
  { id: 4, name: "عنب أخضر", image: "https://www.jesmondfruitbarn.com.au/wp-content/uploads/2016/10/Jesmond-Fruit-Barn-Green-Grapes.jpg", category: "fruits", price: 12.0, unit: "كجم", badge: "" },
  { id: 5, name: "مانجو", image: "https://images.unsplash.com/photo-1591073113125-e46713c829ed?w=400&auto=format&fit=crop", category: "fruits", price: 15.0, unit: "كجم", badge: "موسم" },
  { id: 6, name: "فراولة", image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400&auto=format&fit=crop", category: "fruits", price: 18.0, unit: "كجم", badge: "موسم" },
  { id: 7, name: "بطيخ", image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&auto=format&fit=crop", category: "fruits", price: 3.5, unit: "كجم", badge: "" },
  { id: 8, name: "كمثرى", image: "https://images.unsplash.com/photo-1514756331096-242fdeb70d4a?w=400&auto=format&fit=crop", category: "fruits", price: 9.0, unit: "كجم", badge: "" },
  // خضروات
  { id: 9, name: "طماطم", image: "https://images.unsplash.com/photo-1558818498-28c1e002b655?w=400&auto=format&fit=crop", category: "veggies", price: 3.0, unit: "كجم", badge: "طازج" },
  { id: 10, name: "خيار", image: "https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?w=400&auto=format&fit=crop", category: "veggies", price: 2.5, unit: "كجم", badge: "" },
  { id: 11, name: "فلفل رومي", image: "https://images.unsplash.com/photo-1525607551316-4a8e16d1f9ba?w=400&auto=format&fit=crop", category: "veggies", price: 6.0, unit: "كجم", badge: "" },
  { id: 12, name: "جزر", image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&auto=format&fit=crop", category: "veggies", price: 2.0, unit: "كجم", badge: "" },
  { id: 13, name: "بصل", image: "https://images.unsplash.com/photo-1518977956812-cd3dbadaaf31?w=400&auto=format&fit=crop", category: "veggies", price: 1.5, unit: "كجم", badge: "" },
  { id: 14, name: "ثوم", image: "https://media.post.rvohealth.io/wp-content/uploads/2023/10/garlic-732x549-thumbnail.jpg", category: "veggies", price: 8.0, unit: "كجم", badge: "" },
  { id: 15, name: "بطاطس", image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&auto=format&fit=crop", category: "veggies", price: 2.0, unit: "كجم", badge: "" },
  { id: 16, name: "باذنجان", image: "https://cdn.britannica.com/64/143464-050-B0EC6714/Eggplant.jpg", category: "veggies", price: 3.5, unit: "كجم", badge: "" },
  { id: 17, name: "بروكلي", image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400&auto=format&fit=crop", category: "veggies", price: 5.0, unit: "كجم", badge: "طازج" },
  { id: 18, name: "ذرة", image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=400&auto=format&fit=crop", category: "veggies", price: 4.0, unit: "حبة", badge: "" },
  // عروض
  { id: 19, name: "سلة فواكه (5كجم)", image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=400&auto=format&fit=crop", category: "offers", price: 35.0, unit: "سلة", badge: "عرض" },
  { id: 20, name: "مكس خضروات (3كجم)", image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&auto=format&fit=crop", category: "offers", price: 14.0, unit: "كيس", badge: "عرض" },
  { id: 21, name: "عرض العائلة", image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=400&auto=format&fit=crop", category: "offers", price: 55.0, unit: "طقم", badge: "عرض" },
];

// ---- CART STATE ----
let cart = JSON.parse(localStorage.getItem("fruitCart") || "[]");
let quantities = {};

// ---- SAVE CART ----
function saveCart() {
  localStorage.setItem("fruitCart", JSON.stringify(cart));
  updateCartBadge();
}

// ---- GET CART ITEM ----
function getCartItem(id) {
  return cart.find(item => item.id === id);
}

// ---- ADD TO CART ----
function addToCart(product, qty = 1) {
  const existing = getCartItem(product.id);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ ...product, qty });
  }
  saveCart();
  showToast(`✅ تم إضافة ${product.name} إلى السلة`);
}

// ---- REMOVE FROM CART ----
function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
}

// ---- UPDATE CART QTY ----
function updateCartQty(id, newQty) {
  const item = getCartItem(id);
  if (item) {
    if (newQty <= 0) { removeFromCart(id); }
    else { item.qty = newQty; saveCart(); }
  }
}

// ---- CART TOTAL ----
function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function getCartCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

// ---- UPDATE BADGE ----
function updateCartBadge() {
  const badges = document.querySelectorAll(".cart-badge");
  const count = getCartCount();
  badges.forEach(b => {
    b.textContent = count;
    b.classList.toggle("visible", count > 0);
  });
}

// ---- TOAST ----
function showToast(message, icon = "🛒") {
  const container = document.querySelector(".toast-container");
  if (!container) return;
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<span class="toast-icon">${icon}</span><span class="toast-text">${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add("removing");
    setTimeout(() => toast.remove(), 350);
  }, 2800);
}

// ---- NAVBAR SCROLL ----
function initNavbar() {
  const navbar = document.querySelector(".navbar");
  if (!navbar) return;
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
  });

  const hamburger = document.querySelector(".nav-hamburger");
  const mobileMenu = document.querySelector(".mobile-menu");
  if (hamburger && mobileMenu) {
    hamburger.addEventListener("click", () => {
      mobileMenu.classList.toggle("open");
    });
    document.addEventListener("click", e => {
      if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
        mobileMenu.classList.remove("open");
      }
    });
  }

  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a, .mobile-menu a").forEach(a => {
    if (a.getAttribute("href") === currentPage) a.classList.add("active");
  });
}

// ---- FADE IN OBSERVER ----
function initFadeIn() {
  const els = document.querySelectorAll(".fade-in");
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
  }, { threshold: 0.15 });
  els.forEach(el => obs.observe(el));
}

// ============================================
// PRODUCTS PAGE
// ============================================
function buildProductCard(product) {
  const qty = quantities[product.id] || 1;
  const badgeHtml = product.badge
    ? `<span class="product-badge ${product.badge === "طازج" ? "fresh" : ""}">${product.badge}</span>`
    : "";
  return `
    <div class="product-card fade-in" data-id="${product.id}" data-category="${product.category}" data-name="${product.name}">
      <div class="product-img-wrap">
        <img src="${product.image}" alt="${product.name}" style="width:100%;height:180px;object-fit:cover;border-radius:12px 12px 0 0;" loading="lazy" onerror="this.style.display='none'">
        ${badgeHtml}
      </div>
      <div class="product-body">
        <div class="product-category">${categoryLabel(product.category)}</div>
        <div class="product-name">${product.name}</div>
        <div class="product-price-row">
          <span class="product-price">${product.price} ${CONFIG.currency} <span class="product-unit">/ ${product.unit}</span></span>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty(${product.id}, -1)">−</button>
          <span class="qty-value" id="qty-${product.id}">${qty}</span>
          <button class="qty-btn" onclick="changeQty(${product.id}, 1)">+</button>
        </div>
        <button class="add-to-cart-btn" onclick="handleAddToCart(${product.id})">
          🛒 إضافة للسلة
        </button>
      </div>
    </div>`;
}

function categoryLabel(cat) {
  return { fruits: "🍎 فواكه", veggies: "🥦 خضروات", offers: "🎁 عروض" }[cat] || cat;
}

function changeQty(id, delta) {
  quantities[id] = Math.max(1, (quantities[id] || 1) + delta);
  const el = document.getElementById("qty-" + id);
  if (el) el.textContent = quantities[id];
}

function handleAddToCart(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (product) addToCart(product, quantities[id] || 1);
  quantities[id] = 1;
  const el = document.getElementById("qty-" + id);
  if (el) el.textContent = 1;
}

function renderProducts(list) {
  const grid = document.getElementById("productsGrid");
  const noRes = document.getElementById("noResults");
  if (!grid) return;
  if (!list.length) {
    grid.innerHTML = "";
    if (noRes) noRes.classList.add("show");
    return;
  }
  if (noRes) noRes.classList.remove("show");
  grid.innerHTML = list.map(buildProductCard).join("");
  initFadeIn();
}

function initProductsPage() {
  const grid = document.getElementById("productsGrid");
  if (!grid) return;

  let activeFilter = "all";
  let searchQuery = "";

  function filtered() {
    return PRODUCTS.filter(p => {
      const matchCat = activeFilter === "all" || p.category === activeFilter;
      const matchSearch = p.name.includes(searchQuery);
      return matchCat && matchSearch;
    });
  }

  renderProducts(PRODUCTS);

  document.querySelectorAll(".filter-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".filter-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      activeFilter = tab.dataset.filter;
      renderProducts(filtered());
    });
  });

  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.addEventListener("input", e => {
      searchQuery = e.target.value.trim();
      renderProducts(filtered());
    });
  }
}

// ============================================
// CART PAGE
// ============================================
function renderCart() {
  const itemsContainer = document.getElementById("cartItemsContainer");
  const cartEmpty = document.getElementById("cartEmpty");
  const cartContent = document.getElementById("cartContent");
  const summaryItemsEl = document.getElementById("summaryItems");
  const totalEl = document.getElementById("cartTotal");
  const countEl = document.getElementById("cartItemCount");
  if (!itemsContainer) return;

  if (!cart.length) {
    if (cartEmpty) cartEmpty.classList.add("show");
    if (cartContent) cartContent.style.display = "none";
    return;
  }

  if (cartEmpty) cartEmpty.classList.remove("show");
  if (cartContent) cartContent.style.display = "";

  itemsContainer.innerHTML = cart.map(item => `
    <div class="cart-item fade-in" data-id="${item.id}">
      <div class="cart-item-emoji">
        <img src="${item.image}" alt="${item.name}" style="width:60px;height:60px;object-fit:cover;border-radius:10px;" onerror="this.style.display='none'">
      </div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${item.price} ${CONFIG.currency} / ${item.unit}</div>
        <div class="cart-item-controls">
          <button class="qty-btn" onclick="cartChangeQty(${item.id}, -1)">−</button>
          <span class="qty-value">${item.qty}</span>
          <button class="qty-btn" onclick="cartChangeQty(${item.id}, 1)">+</button>
        </div>
      </div>
      <div class="cart-item-total">${(item.price * item.qty).toFixed(2)} ${CONFIG.currency}</div>
      <button class="cart-remove-btn" onclick="cartRemove(${item.id})" title="حذف">✕</button>
    </div>
  `).join("");

  if (summaryItemsEl) {
    summaryItemsEl.innerHTML = cart.map(item =>
      `<div class="summary-row"><span>${item.name} × ${item.qty}</span><span>${(item.price * item.qty).toFixed(2)} ${CONFIG.currency}</span></div>`
    ).join("");
  }

  const total = getCartTotal();
  if (totalEl) totalEl.textContent = `${total.toFixed(2)} ${CONFIG.currency}`;
  if (countEl) countEl.textContent = cart.length;
  initFadeIn();
}

function cartChangeQty(id, delta) {
  const item = getCartItem(id);
  if (item) updateCartQty(id, item.qty + delta);
  renderCart();
}

function cartRemove(id) {
  removeFromCart(id);
  showToast("🗑️ تم حذف المنتج من السلة", "🗑️");
  renderCart();
}

function initCartPage() {
  if (!document.getElementById("cartItemsContainer")) return;
  renderCart();

  const form = document.getElementById("orderForm");
  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      sendWhatsAppOrder();
    });
  }
}

function sendWhatsAppOrder() {
  if (!cart.length) { showToast("❌ السلة فارغة! أضف منتجات أولاً", "❌"); return; }

  const name = document.getElementById("customerName")?.value.trim();
  const phone = document.getElementById("customerPhone")?.value.trim();
  const address = document.getElementById("customerAddress")?.value.trim();

  if (!name || !phone || !address) {
    showToast("⚠️ من فضلك أكمل بياناتك", "⚠️");
    return;
  }

  const lines = [
    `🌿 *طلب جديد من ${CONFIG.storeName}*`,
    `━━━━━━━━━━━━━━━━━`,
    `👤 *الاسم:* ${name}`,
    `📞 *الهاتف:* ${phone}`,
    `📍 *العنوان:* ${address}`,
    `━━━━━━━━━━━━━━━━━`,
    `🛒 *تفاصيل الطلب:*`,
    ...cart.map(item => `• ${item.name} × ${item.qty} = ${(item.price * item.qty).toFixed(2)} ${CONFIG.currency}`),
    `━━━━━━━━━━━━━━━━━`,
    `💰 *المجموع: ${getCartTotal().toFixed(2)} ${CONFIG.currency}*`,
    ``,
    `شكراً لطلبكم! 🙏`
  ];

  const msg = encodeURIComponent(lines.join("\n"));
  window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${msg}`, "_blank");
}

// ============================================
// CONTACT FORM
// ============================================
function initContactPage() {
  const form = document.getElementById("contactForm");
  if (!form) return;
  form.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("contactName")?.value.trim();
    const msg = document.getElementById("contactMsg")?.value.trim();
    if (!name || !msg) { showToast("⚠️ من فضلك أكمل النموذج", "⚠️"); return; }
    showToast("✅ تم إرسال رسالتك، سنرد عليك قريباً!");
    form.reset();
  });
}

// ============================================
// FEATURED PRODUCTS (index.html)
// ============================================
function initFeaturedProducts() {
  const grid = document.getElementById("featuredGrid");
  if (!grid) return;
  const featured = PRODUCTS.filter(p => p.badge || p.id <= 6).slice(0, 4);
  grid.innerHTML = featured.map(p => {
    const badgeHtml = p.badge
      ? `<span class="product-badge ${p.badge === "طازج" ? "fresh" : ""}">${p.badge}</span>` : "";
    return `
      <div class="product-card fade-in">
        <div class="product-img-wrap">
          <img src="${p.image}" alt="${p.name}" style="width:100%;height:180px;object-fit:cover;border-radius:12px 12px 0 0;" loading="lazy" onerror="this.style.display='none'">
          ${badgeHtml}
        </div>
        <div class="product-body">
          <div class="product-category">${categoryLabel(p.category)}</div>
          <div class="product-name">${p.name}</div>
          <div class="product-price-row">
            <span class="product-price">${p.price} ${CONFIG.currency} <span class="product-unit">/ ${p.unit}</span></span>
          </div>
          <div class="qty-controls">
            <button class="qty-btn" onclick="changeQty(${p.id}, -1)">−</button>
            <span class="qty-value" id="qty-${p.id}">1</span>
            <button class="qty-btn" onclick="changeQty(${p.id}, 1)">+</button>
          </div>
          <button class="add-to-cart-btn" onclick="handleAddToCart(${p.id})">🛒 إضافة للسلة</button>
        </div>
      </div>`;
  }).join("");
  initFadeIn();
}

// ============================================
// INIT
// ============================================
document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initFadeIn();
  updateCartBadge();
  initFeaturedProducts();
  initProductsPage();
  initCartPage();
  initContactPage();
});