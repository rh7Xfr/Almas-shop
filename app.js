// بيانات منتجات تجريبية (تكدر تعدلها أو تضيف عليها بعدين)
const PRODUCTS = [
  {
    id: 1,
    name: "شاحن سريع أصلي 65W",
    category: "إكسسوارات",
    price: 25000,
    badge: "أصلي"
  },
  {
    id: 2,
    name: "سماعات بلوتوث لاسلكية",
    category: "إكسسوارات",
    price: 35000,
    badge: "الأكثر مبيعاً"
  },
  {
    id: 3,
    name: "هاتف Samsung Galaxy S25 Ultra",
    category: "هواتف جديدة",
    price: 1350000,
    badge: "جديد"
  },
  {
    id: 4,
    name: "هاتف iPhone 14 Pro (مستعمل نظيف)",
    category: "هواتف مستعملة",
    price: 900000,
    badge: "مستعمل"
  },
  {
    id: 5,
    name: "بطاقة شحن آسياسيل 10$",
    category: "بطاقات شحن",
    price: 15000,
    badge: "متوفر"
  },
  {
    id: 6,
    name: "خدمة تبديل شاشة وصيانة عامة",
    category: "صيانة",
    price: 45000,
    badge: "ضمان"
  }
];

let cart = [];
let activeCategory = "all";
let searchQuery = "";

document.addEventListener("DOMContentLoaded", () => {
  applyConfig();
  renderProducts();
  setupEvents();
});

// تعبئة بيانات المتجر من ملف config.js
function applyConfig() {
  if (typeof CONFIG === "undefined") return;

  const aboutEl = document.getElementById("footerAboutText");
  if (aboutEl) {
    aboutEl.textContent = `${CONFIG.storeName} - ${CONFIG.location}. توصيل متوفر بقيمة ${CONFIG.deliveryFee.toLocaleString("en-US")} ${CONFIG.currency}.`;
  }

  const hoursEl = document.getElementById("footerWorkingHours");
  if (hoursEl) {
    hoursEl.textContent = "يومياً من 9:00 صباحاً حتى 10:00 مساءً";
  }

  const statusBadge = document.getElementById("storeStatusBadge");
  if (statusBadge) {
    statusBadge.textContent = "مفتوح الآن";
  }
}

// عرض المنتجات في الصفحة
function renderProducts() {
  let grid = document.getElementById("products");
  if (!grid) {
    grid = document.querySelector(".products-grid");
  }
  if (!grid) return;

  const filtered = PRODUCTS.filter((p) => {
    const matchesCategory =
      activeCategory === "all" || p.category === activeCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery) ||
      p.category.toLowerCase().includes(searchQuery);
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; color: #64748b;">لا توجد منتجات مطابقة لبحثك حالياً.</p>`;
    return;
  }

  const currency = typeof CONFIG !== "undefined" ? CONFIG.currency : "دينار عراقي";

  grid.innerHTML = filtered
    .map(
      (product) => `
      <div style="background:#fff; border:1px solid #e2e8f0; border-radius:12px; padding:16px; display:flex; flex-direction:column; justify-content:space-between; box-shadow:0 2px 6px rgba(0,0,0,0.04);">
        <div>
          <span style="display:inline-block; background:#eff6ff; color:#2563eb; font-size:0.75rem; font-weight:700; padding:3px 10px; border-radius:999px; margin-bottom:10px;">
            ${product.badge}
          </span>
          <h3 style="font-size:1.05rem; margin-bottom:6px; color:#0f172a;">${product.name}</h3>
          <p style="font-size:0.85rem; color:#64748b; margin-bottom:12px;">القسم: ${product.category}</p>
        </div>
        <div>
          <div style="font-weight:700; color:#2563eb; font-size:1.1rem; margin-bottom:12px;">
            ${product.price.toLocaleString("en-US")} ${currency}
          </div>
          <button
            onclick="addToCart(${product.id})"
            style="width:100%; padding:10px; border:none; border-radius:8px; background:#0f172a; color:#fff; font-family:inherit; font-weight:600; cursor:pointer;">
            إضافة للسلة
          </button>
        </div>
      </div>
    `
    )
    .join("");
}

// إضافة منتج للسلة
function addToCart(productId) {
  const item = PRODUCTS.find((p) => p.id === productId);
  if (!item) return;

  cart.push(item);
  updateCartCount();
}

function updateCartCount() {
  const countEl = document.getElementById("cartCount");
  if (countEl) {
    countEl.textContent = cart.length;
  }
}

// ربط الأحداث (البحث، التصفية، السلة)
function setupEvents() {
  const searchInput = document.getElementById("searchInput");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      renderProducts();
    });
  }

  const filterButtons = document.querySelectorAll(".filter-btn");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.category || btn.textContent.trim();
      renderProducts();
    });
  });

  const cartToggle = document.getElementById("cartToggle");
  if (cartToggle) {
    cartToggle.addEventListener("click", () => {
      const currency = typeof CONFIG !== "undefined" ? CONFIG.currency : "دينار عراقي";
      const delivery = typeof CONFIG !== "undefined" ? CONFIG.deliveryFee : 5000;

      if (cart.length === 0) {
        alert("سلة التسوق فارغة حالياً.");
        return;
      }

      const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
      const total = subtotal + delivery;
      const itemsList = cart.map((i) => `- ${i.name}`).join("\n");

      alert(
        `المنتجات في السلة:\n${itemsList}\n\nالمجموع: ${subtotal.toLocaleString("en-US")} ${currency}\nالتوصيل: ${delivery.toLocaleString("en-US")} ${currency}\nالإجمالي: ${total.toLocaleString("en-US")} ${currency}`
      );
    });
  }
}
