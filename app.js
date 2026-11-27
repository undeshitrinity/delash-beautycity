import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

// ============================================================================
// 1. SUPABASE CLIENT & CONSTANTS
// ============================================================================

const SUPABASE_URL = "https://vdkrzibhwukuccnxcqop.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_6Pll39GjIs1XAdPYUmzJEg_kYle-R4E";

const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

const PRODUCT_CATEGORIES = [
  "Household Items",
  "Hair Kits",
  "Content Kits",
  "Exercise Kits",
  "Skin Care Kits",
  "Gift Ideas",
  "Hand Bags",
  "Slippers",
  "Wedge",
  "Sandals",
  "Cosmetics",
  "Perfumes",
  "Designer Perfumes",
  "Oils"
];

const ORDER_STATUSES = [
  "Pending Payment",
  "Payment Confirmed",
  "Processing",
  "Out for Delivery",
  "Completed",
  "Cancelled"
];

const INITIAL_STORE_SETTINGS = {
  businessName: "Delash Beauty City",
  address: "185, Goldies by Mount Zion",
  hotline: "+234 800 335 2740",
  whatsappNumber: "2348003352740",
  businessHours: "Mon - Sat: 8:30 AM – 8:00 PM | Sun: 1:00 PM – 6:00 PM",
  opayBankName: "Opay Digital Services",
  opayAccountNumber: "8003352740",
  opayAccountName: "DELASH BEAUTY CITY ENTERPRISES"
};

const INITIAL_STAFF_USERS = [
  { id: "staff-1", name: "Chief Admin (CEO)", role: "Admin", pin: "1234" },
  { id: "staff-2", name: "Front Desk Cashier", role: "Cashier", pin: "0000" }
];

const INITIAL_PRODUCTS = [
  {
    id: "prod-1",
    title: "Oud Royale Elixir Designer Perfume (100ml)",
    category: "Designer Perfumes",
    retailPrice: 28500,
    wholesalePrice: 22000,
    minWholesaleQty: 6,
    stock: 24,
    description: "Long-lasting Arabian & French fusion woody-amber eau de parfum. Ideal for retail luxury buyers and boutique resellers.",
    images: [
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80"
    ],
    createdAt: "2026-11-01T10:00:00Z"
  },
  {
    id: "prod-2",
    title: "Velvet Rose & Vanilla Body Mist & Perfume Duo",
    category: "Perfumes",
    retailPrice: 9500,
    wholesalePrice: 7200,
    minWholesaleQty: 6,
    stock: 42,
    description: "Sweet floral daily wear fragrance with 12-hour skin projection. Wholesale tier unlocks at 6 pieces.",
    images: [
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=800&q=80"
    ],
    createdAt: "2026-11-02T10:00:00Z"
  },
  {
    id: "prod-3",
    title: "24K Moroccan Argan & Jojoba Glow Oil (250ml)",
    category: "Oils",
    retailPrice: 11000,
    wholesalePrice: 8500,
    minWholesaleQty: 6,
    stock: 35,
    description: "Cold-pressed hydrating body & hair oil enriched with Vitamin E for luminous, even-toned skin.",
    images: [
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=800&q=80"
    ],
    createdAt: "2026-11-03T10:00:00Z"
  },
  {
    id: "prod-4",
    title: "HD Matte Full-Coverage Liquid Foundation & Concealer Set",
    category: "Cosmetics",
    retailPrice: 14500,
    wholesalePrice: 11000,
    minWholesaleQty: 6,
    stock: 19,
    description: "Sweat-resistant, breathable skin-finish foundation paired with brightening under-eye concealer.",
    images: [
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80"
    ],
    createdAt: "2026-11-04T10:00:00Z"
  },
  {
    id: "prod-5",
    title: "Delash Complete Glass-Skin 5-Step Skincare Kit",
    category: "Skin Care Kits",
    retailPrice: 34000,
    wholesalePrice: 28000,
    minWholesaleQty: 4,
    stock: 14,
    description: "Includes Vitamin C Cleanser, Niacinamide Toner, Hyaluronic Serum, Barrier Repair Cream, and SPF 50 Sunscreen.",
    images: [
      "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1570194065650-d99fb4b38b15?auto=format&fit=crop&w=800&q=80"
    ],
    createdAt: "2026-11-05T10:00:00Z"
  },
  {
    id: "prod-6",
    title: "Creator Pro 18-Inch Ring Light & Tripod Content Kit",
    category: "Content Kits",
    retailPrice: 48000,
    wholesalePrice: 41000,
    minWholesaleQty: 3,
    stock: 8,
    description: "3 color temperatures, wireless remote shutter, dual phone holders, and carry bag for crisp beauty & lifestyle reels.",
    images: [
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80"
    ],
    createdAt: "2026-11-06T10:00:00Z"
  },
  {
    id: "prod-7",
    title: "Silk Press & Edge Control Salon Hair Kit",
    category: "Hair Kits",
    retailPrice: 22500,
    wholesalePrice: 18000,
    minWholesaleQty: 5,
    stock: 16,
    description: "Ceramic straightening comb, heat protectant serum, extreme-hold edge control, and satin bonnet.",
    images: [
      "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=800&q=80"
    ],
    createdAt: "2026-11-07T10:00:00Z"
  },
  {
    id: "prod-8",
    title: "Quilted Gold-Chain Luxury Crossbody Hand Bag",
    category: "Hand Bags",
    retailPrice: 26000,
    wholesalePrice: 21500,
    minWholesaleQty: 4,
    stock: 11,
    description: "Structured vegan leather evening & brunch bag with tarnish-free gold chain strap and interior compartments.",
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80"
    ],
    createdAt: "2026-11-08T10:00:00Z"
  },
  {
    id: "prod-9",
    title: "Plush Cloud Orthopedic Indoor/Outdoor Slippers",
    category: "Slippers",
    retailPrice: 8500,
    wholesalePrice: 6500,
    minWholesaleQty: 6,
    stock: 29,
    description: "Ultra-cushioned non-slip EVA sole slides available in versatile neutral shades.",
    images: [
      "https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=800&q=80"
    ],
    createdAt: "2026-11-09T10:00:00Z"
  },
  {
    id: "prod-10",
    title: "Sunset Espadrille Platform Wedge Heels",
    category: "Wedge",
    retailPrice: 24000,
    wholesalePrice: 19500,
    minWholesaleQty: 4,
    stock: 4,
    description: "Comfortable 3.5-inch cushioned ankle-strap wedges built for all-day elegance.",
    images: [
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80"
    ],
    createdAt: "2026-11-10T10:00:00Z"
  },
  {
    id: "prod-11",
    title: "Minimalist Strappy Gold-Buckle Flat Sandals",
    category: "Sandals",
    retailPrice: 15500,
    wholesalePrice: 12500,
    minWholesaleQty: 5,
    stock: 18,
    description: "Handcrafted breathable leatherette sandals with padded footbed for everyday chic.",
    images: [
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&q=80"
    ],
    createdAt: "2026-11-11T10:00:00Z"
  },
  {
    id: "prod-12",
    title: "Sculpt & Tone Resistance Bands + Yoga Mat Exercise Kit",
    category: "Exercise Kits",
    retailPrice: 19000,
    wholesalePrice: 15000,
    minWholesaleQty: 5,
    stock: 15,
    description: "High-density 10mm non-slip mat, 3 fabric booty resistance bands, and skipping rope.",
    images: [
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80"
    ],
    createdAt: "2026-11-12T10:00:00Z"
  },
  {
    id: "prod-13",
    title: "Aromatic Reed Diffuser & Ultrasonic Humidifier Household Set",
    category: "Household Items",
    retailPrice: 17500,
    wholesalePrice: 14000,
    minWholesaleQty: 5,
    stock: 22,
    description: "Transform your living room or bedroom into a serene luxury spa with warm LED mist.",
    images: [
      "https://images.unsplash.com/photo-1602928321679-560bb453f190?auto=format&fit=crop&w=800&q=80"
    ],
    createdAt: "2026-11-13T10:00:00Z"
  },
  {
    id: "prod-14",
    title: "Royal Pamper Hamper Luxury Gift Box",
    category: "Gift Ideas",
    retailPrice: 45000,
    wholesalePrice: 38000,
    minWholesaleQty: 3,
    stock: 9,
    description: "Curated gift box featuring mini designer perfume, scented soy candle, silk eye mask, and body shimmer oil.",
    images: [
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80"
    ],
    createdAt: "2026-11-14T10:00:00Z"
  }
];

const INITIAL_SERVICES = [
  {
    id: "srv-1",
    name: "Facial Spa",
    price: 18000,
    duration: "60 mins",
    requiresSkinFields: true,
    description: "Deep pore steam cleansing, gentle exfoliation, blackhead extraction, hydrating jelly mask, and LED light therapy."
  },
  {
    id: "srv-2",
    name: "Teeth Scaling & Whitening",
    price: 35000,
    duration: "45 mins",
    requiresSkinFields: false,
    description: "Ultrasonic plaque & tartar scaling followed by enamel-safe laser whitening for up to 6 shades brighter smile."
  },
  {
    id: "srv-3",
    name: "Skin Tag Removal",
    price: 20000,
    duration: "30 mins",
    requiresSkinFields: true,
    description: "Safe, precise, minimal-discomfort cosmetic removal of benign skin tags with soothing post-care recovery serum."
  },
  {
    id: "srv-4",
    name: "Skincare Treatments",
    price: 25000,
    duration: "75 mins",
    requiresSkinFields: true,
    description: "Targeted clinical facials including chemical peels, microneedling glow therapy, and hyperpigmentation repair."
  },
  {
    id: "srv-5",
    name: "Pimple / Dull Skin / White Patch Consultations",
    price: 10000,
    duration: "40 mins",
    requiresSkinFields: true,
    description: "One-on-one skin barrier diagnosis and customized product & treatment roadmap for acne, dullness, and white patches."
  },
  {
    id: "srv-6",
    name: "Massage & Spa Services",
    price: 22000,
    duration: "60 mins",
    requiresSkinFields: false,
    description: "Full-body Swedish, deep tissue, or hot stone aromatherapy massage to melt away stress and muscle tension."
  }
];

// ============================================================================
// 2. STATE & HELPERS
// ============================================================================

const state = {
  products: [],
  services: loadLocal("dbc_services_v1", INITIAL_SERVICES),
  orders: [],
  walkInSales: [],
  bookings: [],
  staffUsers: loadLocal("dbc_staff_v1", INITIAL_STAFF_USERS),
  storeSettings: loadLocal("dbc_settings_v1", INITIAL_STORE_SETTINGS),

  activeRoute: detectInitialRoute(),
  searchQuery: "",
  selectedCategory: "All",
  priceRange: "all",
  sortBy: "newest",

  cart: [],
  currentStaff: null,
  staffTab: "overview",
  pinBuffer: "",

  // Booking form state
  selectedServiceIds: ["srv-1"],
  locationType: "In-Store",
  skinType: "Combination",

  // Admin product modal state
  editingProductId: null,

  // Sales history filters
  historyTab: "online",
  filterDay: "",
  filterMonth: "",
  filterYear: ""
};

function detectInitialRoute() {
  const hash = window.location.hash.replace("#", "");
  const path = window.location.pathname;
  if (hash.includes("admin") || path.includes("admin")) return "admin";
  if (hash === "booking") return "booking";
  return "store";
}

function loadLocal(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveLocal(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage limits
  }
}

function formatNaira(amount) {
  return `₦${Number(amount || 0).toLocaleString("en-NG")}`;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getEffectiveUnitPrice(product, quantity) {
  if (
    product.wholesalePrice &&
    product.minWholesaleQty &&
    quantity >= Number(product.minWholesaleQty)
  ) {
    return { unitPrice: Number(product.wholesalePrice), isWholesale: true };
  }
  return { unitPrice: Number(product.retailPrice), isWholesale: false };
}

let toastTimer = null;
function showToast(message, type = "success") {
  const toastEl = document.getElementById("toast");
  const msgEl = document.getElementById("toast-message");
  toastEl.className = `toast ${type}`;
  msgEl.textContent = message;
  toastEl.classList.remove("hidden");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.add("hidden");
  }, 3600);
}

// ============================================================================
// 3. SUPABASE DATA MAPPERS & CLOUD SYNC
// ============================================================================

function mapDbProduct(row) {
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    retailPrice: Number(row.retail_price),
    wholesalePrice: row.wholesale_price != null ? Number(row.wholesale_price) : null,
    minWholesaleQty: row.min_wholesale_qty != null ? Number(row.min_wholesale_qty) : null,
    stock: Number(row.stock),
    description: row.description || "",
    images: Array.isArray(row.images) && row.images.length
      ? row.images
      : ["https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80"],
    createdAt: row.created_at || new Date().toISOString()
  };
}

function toDbProduct(prod) {
  return {
    id: prod.id,
    title: prod.title,
    category: prod.category,
    retail_price: Number(prod.retailPrice),
    wholesale_price: prod.wholesalePrice != null ? Number(prod.wholesalePrice) : null,
    min_wholesale_qty: prod.minWholesaleQty != null ? Number(prod.minWholesaleQty) : null,
    stock: Number(prod.stock),
    description: prod.description || "",
    images: prod.images || [],
    created_at: prod.createdAt || new Date().toISOString()
  };
}

function mapDbOrder(row) {
  return {
    id: row.id,
    customerName: row.customer_name,
    phone: row.phone,
    whatsapp: row.whatsapp,
    address: row.address,
    notes: row.notes || "",
    items: Array.isArray(row.items) ? row.items : [],
    total: Number(row.total),
    status: row.status,
    createdAt: row.created_at
  };
}

function mapDbWalkInSale(row) {
  return {
    id: row.id,
    customerName: row.customer_name,
    cashierName: row.cashier_name,
    paymentMethod: row.payment_method,
    status: row.status || "Payment Confirmed",
    items: Array.isArray(row.items) ? row.items : [],
    total: Number(row.total),
    createdAt: row.created_at
  };
}

function mapDbBooking(row) {
  return {
    id: row.id,
    customerName: row.customer_name,
    phone: row.phone,
    whatsapp: row.whatsapp,
    services: Array.isArray(row.services) ? row.services : [],
    total: Number(row.total),
    date: row.booking_date,
    timeSlot: row.time_slot,
    locationType: row.location_type,
    locationAddress: row.location_address,
    skinType: row.skin_type || "N/A",
    skinConcerns: row.skin_concerns || "",
    status: row.status,
    createdAt: row.created_at
  };
}

async function syncAllFromSupabase() {
  try {
    const [prodRes, ordRes, walkRes, bookRes] = await Promise.all([
      supabase.from("products").select("*").order("created_at", { ascending: false }),
      supabase.from("orders").select("*").order("created_at", { ascending: false }),
      supabase.from("walk_in_sales").select("*").order("created_at", { ascending: false }),
      supabase.from("bookings").select("*").order("created_at", { ascending: false })
    ]);

    if (!prodRes.error) {
      if (prodRes.data && prodRes.data.length > 0) {
        state.products = prodRes.data.map(mapDbProduct);
      } else {
        // Seed initial products once into empty Supabase table
        state.products = INITIAL_PRODUCTS;
        await supabase.from("products").upsert(INITIAL_PRODUCTS.map(toDbProduct));
      }
    } else {
      state.products = INITIAL_PRODUCTS;
      showToast("Supabase products table not ready yet—using starter items.", "warning");
    }

    if (!ordRes.error && ordRes.data) {
      state.orders = ordRes.data.map(mapDbOrder);
    }
    if (!walkRes.error && walkRes.data) {
      state.walkInSales = walkRes.data.map(mapDbWalkInSale);
    }
    if (!bookRes.error && bookRes.data) {
      state.bookings = bookRes.data.map(mapDbBooking);
    }
  } catch {
    state.products = INITIAL_PRODUCTS;
  }
}

async function upsertProductCloud(product) {
  const { error } = await supabase.from("products").upsert(toDbProduct(product));
  if (error) showToast(`Cloud sync error: ${error.message}`, "error");
}

async function deleteProductCloud(id) {
  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) showToast(`Cloud delete error: ${error.message}`, "error");
}

// ============================================================================
// 4. ROUTING & SHELL RENDERING
// ============================================================================

function navigateTo(route) {
  state.activeRoute = route;
  if (route === "admin") {
    window.location.hash = "/admin_2.l";
  } else if (route === "booking") {
    window.location.hash = "booking";
  } else {
    window.location.hash = "";
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
  renderApp();
}

function renderApp() {
  const publicApp = document.getElementById("public-app");
  const adminApp = document.getElementById("admin-app");

  applyBrandingText();

  if (state.activeRoute === "admin") {
    publicApp.classList.add("hidden");
    adminApp.classList.remove("hidden");
    renderAdminPortal();
  } else {
    adminApp.classList.add("hidden");
    publicApp.classList.remove("hidden");
    renderPublicStorefront();
  }
}

function applyBrandingText() {
  const s = state.storeSettings;
  document.getElementById("topbar-address").textContent = s.address;
  const hotlineLink = document.getElementById("topbar-hotline");
  hotlineLink.textContent = s.hotline;
  hotlineLink.href = `tel:${s.hotline.replace(/\s+/g, "")}`;

  document.getElementById("booking-banner-address").textContent = s.address;
  document.getElementById("footer-address").textContent = s.address;
  document.getElementById("footer-hotline").textContent = s.hotline;
  document.getElementById("footer-hours").textContent = s.businessHours;
  document.getElementById("footer-wa-link").href = `https://wa.me/${s.whatsappNumber}`;
  document.getElementById("footer-year").textContent = String(new Date().getFullYear());
  document.getElementById("pin-business-name").textContent = s.businessName;
}

// ============================================================================
// 5. PUBLIC STOREFRONT & BOOKING RENDERING
// ============================================================================

function renderPublicStorefront() {
  const isStore = state.activeRoute === "store";

  document.getElementById("nav-store-btn").classList.toggle("active", isStore);
  document.getElementById("nav-booking-btn").classList.toggle("active", !isStore);

  document.getElementById("desktop-search-wrap").classList.toggle("hidden", !isStore);
  document.getElementById("mobile-search-wrap").classList.toggle("hidden", !isStore);
  document.getElementById("desktop-category-strip").classList.toggle("hidden", !isStore);

  document.getElementById("view-store").classList.toggle("hidden", !isStore);
  document.getElementById("view-booking").classList.toggle("hidden", isStore);

  renderCategoryPills();
  updateCartBadge();

  if (isStore) {
    renderHeroServices();
    renderCatalogFilters();
    renderProductGrid();
  } else {
    renderBookingView();
  }

  renderFooterLists();
}

function renderCategoryPills() {
  const desktopContainer = document.getElementById("category-pills");
  const drawerContainer = document.getElementById("drawer-category-pills");

  const allCats = ["All", ...PRODUCT_CATEGORIES];

  desktopContainer.innerHTML = allCats
    .map((cat) => {
      const label = cat === "All" ? "All Products" : cat;
      const active = state.selectedCategory === cat ? "active" : "";
      return `<button type="button" class="cat-pill ${active}" data-cat="${escapeHtml(cat)}">${escapeHtml(label)}</button>`;
    })
    .join("");

  drawerContainer.innerHTML = allCats
    .map((cat) => {
      const active = state.selectedCategory === cat ? "active" : "";
      return `<button type="button" class="cat-pill ${active}" data-drawer-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`;
    })
    .join("");

  desktopContainer.querySelectorAll("[data-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedCategory = btn.dataset.cat;
      renderCatalogFilters();
      renderProductGrid();
      renderCategoryPills();
    });
  });

  drawerContainer.querySelectorAll("[data-drawer-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedCategory = btn.dataset.drawerCat;
      state.activeRoute = "store";
      document.getElementById("mobile-drawer").classList.add("hidden");
      renderApp();
    });
  });
}

function renderHeroServices() {
  const listEl = document.getElementById("hero-services-list");
  listEl.innerHTML = state.services
    .slice(0, 4)
    .map(
      (srv) => `
      <div class="hero-service-item" data-hero-srv="${escapeHtml(srv.id)}">
        <div>
          <strong>${escapeHtml(srv.name)}</strong>
          <small>${escapeHtml(srv.duration)}</small>
        </div>
        <span>${formatNaira(srv.price)}</span>
      </div>
    `
    )
    .join("");

  listEl.querySelectorAll("[data-hero-srv]").forEach((el) => {
    el.addEventListener("click", () => {
      state.selectedServiceIds = [el.dataset.heroSrv];
      navigateTo("booking");
    });
  });
}

function renderCatalogFilters() {
  document.getElementById("catalog-heading").textContent =
    state.selectedCategory === "All"
      ? "All Beauty & Lifestyle Products"
      : state.selectedCategory;

  const catSelect = document.getElementById("filter-category");
  catSelect.innerHTML =
    `<option value="All">All Categories (${state.products.length})</option>` +
    PRODUCT_CATEGORIES.map(
      (cat) =>
        `<option value="${escapeHtml(cat)}" ${
          state.selectedCategory === cat ? "selected" : ""
        }>${escapeHtml(cat)}</option>`
    ).join("");

  document.getElementById("filter-price").value = state.priceRange;
  document.getElementById("filter-sort").value = state.sortBy;
  document.getElementById("desktop-search-input").value = state.searchQuery;
  document.getElementById("mobile-search-input").value = state.searchQuery;
  document
    .getElementById("desktop-search-clear")
    .classList.toggle("hidden", !state.searchQuery);
}

function getFilteredProducts() {
  const q = state.searchQuery.toLowerCase().trim();
  return state.products
    .filter((p) => {
      const matchesCat =
        state.selectedCategory === "All" || p.category === state.selectedCategory;
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.description && p.description.toLowerCase().includes(q));

      let matchesPrice = true;
      if (state.priceRange === "under15k") matchesPrice = p.retailPrice < 15000;
      else if (state.priceRange === "15kto30k")
        matchesPrice = p.retailPrice >= 15000 && p.retailPrice <= 30000;
      else if (state.priceRange === "above30k") matchesPrice = p.retailPrice > 30000;

      return matchesCat && matchesQuery && matchesPrice;
    })
    .sort((a, b) => {
      if (state.sortBy === "price-asc") return a.retailPrice - b.retailPrice;
      if (state.sortBy === "price-desc") return b.retailPrice - a.retailPrice;
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
}

function renderProductGrid() {
  const grid = document.getElementById("products-grid");
  const list = getFilteredProducts();

  if (list.length === 0) {
    grid.innerHTML = `
      <div class="card" style="grid-column: 1 / -1; text-align: center; padding: 40px;">
        <h3 style="margin: 0 0 6px;">No matching products found</h3>
        <p style="color: var(--muted); margin: 0 0 16px;">Try clearing your search filter or switching categories.</p>
        <button type="button" id="reset-filters-btn" class="btn btn-orange">Reset Filters</button>
      </div>
    `;
    document.getElementById("reset-filters-btn")?.addEventListener("click", () => {
      state.selectedCategory = "All";
      state.searchQuery = "";
      state.priceRange = "all";
      renderCatalogFilters();
      renderProductGrid();
      renderCategoryPills();
    });
    return;
  }

  grid.innerHTML = list
    .map((product) => {
      const out = product.stock <= 0;
      const low = product.stock > 0 && product.stock <= 5;
      const hasWholesale =
        product.wholesalePrice &&
        product.minWholesaleQty &&
        product.wholesalePrice < product.retailPrice;

      const stockClass = out ? "out" : low ? "low" : "in";
      const stockLabel = out
        ? "Out of Stock"
        : low
        ? `Low Stock (${product.stock} left)`
        : `In Stock (${product.stock})`;

      return `
        <article class="product-card">
          <div class="product-thumb-wrap" data-open-prod="${escapeHtml(product.id)}">
            <img src="${escapeHtml(product.images[0])}" alt="${escapeHtml(product.title)}" loading="lazy" />
            ${
              hasWholesale
                ? `<span class="badge-wholesale">Wholesale: ${product.minWholesaleQty}+ @ ${formatNaira(
                    product.wholesalePrice
                  )}</span>`
                : ""
            }
            <span class="badge-stock ${stockClass}">${stockLabel}</span>
          </div>
          <div class="product-body">
            <div>
              <span class="product-cat">${escapeHtml(product.category)}</span>
              <h3 class="product-title" data-open-prod="${escapeHtml(product.id)}">${escapeHtml(
                product.title
              )}</h3>
            </div>
            <div>
              <div class="product-price-row">
                <span class="product-price">${formatNaira(product.retailPrice)}</span>
                <button type="button" class="product-details-link" data-open-prod="${escapeHtml(
                  product.id
                )}">Details</button>
              </div>
              <button
                type="button"
                class="btn btn-orange btn-full"
                data-add-cart="${escapeHtml(product.id)}"
                ${out ? "disabled" : ""}
              >
                ${out ? "Sold Out" : "Add to Cart"}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  grid.querySelectorAll("[data-open-prod]").forEach((el) => {
    el.addEventListener("click", () => openProductModal(el.dataset.openProd));
  });

  grid.querySelectorAll("[data-add-cart]").forEach((btn) => {
    btn.addEventListener("click", () => addToCart(btn.dataset.addCart, 1));
  });
}

function renderFooterLists() {
  const catList = document.getElementById("footer-categories");
  const popularCats = [
    "Designer Perfumes",
    "Perfumes",
    "Oils",
    "Cosmetics",
    "Skin Care Kits",
    "Hair Kits",
    "Hand Bags"
  ];
  catList.innerHTML = popularCats
    .map(
      (cat) =>
        `<li><button type="button" data-footer-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button></li>`
    )
    .join("");

  catList.querySelectorAll("[data-footer-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedCategory = btn.dataset.footerCat;
      navigateTo("store");
    });
  });

  const srvList = document.getElementById("footer-services");
  srvList.innerHTML = state.services
    .slice(0, 6)
    .map(
      (srv) =>
        `<li><button type="button" data-footer-srv="${escapeHtml(srv.id)}">${escapeHtml(
          srv.name
        )}</button></li>`
    )
    .join("");

  srvList.querySelectorAll("[data-footer-srv]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedServiceIds = [btn.dataset.footerSrv];
      navigateTo("booking");
    });
  });
}

// ============================================================================
// 6. PRODUCT DETAIL MODAL, CART DRAWER, OPAY CHECKOUT & WHATSAPP RECEIPT
// ============================================================================

function openModal(htmlContent) {
  const backdrop = document.getElementById("modal-backdrop");
  const box = document.getElementById("modal-box");
  box.innerHTML = htmlContent;
  backdrop.classList.remove("hidden");
}

function closeModal() {
  document.getElementById("modal-backdrop").classList.add("hidden");
  document.getElementById("modal-box").innerHTML = "";
}

function openProductModal(productId) {
  const product = state.products.find((p) => p.id === productId);
  if (!product) return;

  let activeIdx = 0;
  let qty = 1;
  let zoomed = false;

  const paint = () => {
    const { unitPrice, isWholesale } = getEffectiveUnitPrice(product, qty);
    const out = product.stock <= 0;

    openModal(`
      <div class="modal-head">
        <span class="product-cat">${escapeHtml(product.category)}</span>
        <button type="button" id="close-prod-modal" class="icon-btn">&times;</button>
      </div>
      <div style="display: grid; gap: 20px; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));">
        <div>
          <div id="detail-img-box" style="aspect-ratio: 1/1; border-radius: 16px; overflow: hidden; background: #f1f5f9; cursor: ${
            zoomed ? "zoom-out" : "zoom-in"
          };">
            <img src="${escapeHtml(product.images[activeIdx] || product.images[0])}" alt="${escapeHtml(
      product.title
    )}" style="width: 100%; height: 100%; object-fit: cover; transform: scale(${
      zoomed ? "1.5" : "1"
    }); transition: transform 0.25s ease;" />
          </div>
          ${
            product.images.length > 1
              ? `<div style="display: flex; gap: 8px; margin-top: 10px;">
                  ${product.images
                    .map(
                      (img, i) => `
                    <button type="button" data-thumb="${i}" style="width: 56px; height: 56px; border-radius: 10px; overflow: hidden; border: 2px solid ${
                        i === activeIdx ? "var(--orange)" : "transparent"
                      }; padding: 0; cursor: pointer;">
                      <img src="${escapeHtml(img)}" alt="" style="width: 100%; height: 100%; object-fit: cover;" />
                    </button>
                  `
                    )
                    .join("")}
                </div>`
              : ""
          }
        </div>
        <div style="display: flex; flex-direction: column; justify-content: space-between; gap: 16px;">
          <div>
            <h2 style="margin: 0 0 10px; font-size: 22px; font-weight: 900;">${escapeHtml(
              product.title
            )}</h2>
            <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 12px;">
              <strong style="font-size: 26px; font-weight: 900;">${formatNaira(unitPrice)}</strong>
              ${
                isWholesale
                  ? `<span class="wholesale-tag">Wholesale Active (Retail ${formatNaira(
                      product.retailPrice
                    )})</span>`
                  : ""
              }
            </div>
            ${
              product.wholesalePrice && product.minWholesaleQty
                ? `<div style="background: var(--orange-soft); border: 1px solid #fed7aa; border-radius: 14px; padding: 12px; font-size: 12px; margin-bottom: 12px;">
                    <strong style="color: var(--orange-dark);">Wholesale Bulk Tier:</strong> Buy <strong>${
                      product.minWholesaleQty
                    }+ units</strong> at <strong>${formatNaira(
                    product.wholesalePrice
                  )}</strong> each.
                  </div>`
                : ""
            }
            <p style="font-size: 13px; color: #475569; margin: 0 0 10px;">${escapeHtml(
              product.description || "Authentic item from Delash Beauty City."
            )}</p>
            <p style="font-size: 13px; font-weight: 700; color: ${
              out ? "var(--red)" : "var(--emerald)"
            };">${out ? "Out of Stock" : `${product.stock} units available`}</p>
          </div>
          ${
            !out
              ? `<div>
                  <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                    <span style="font-size: 13px; font-weight: 700;">Quantity:</span>
                    <div class="qty-box">
                      <button type="button" id="detail-dec">&minus;</button>
                      <span>${qty}</span>
                      <button type="button" id="detail-inc">+</button>
                    </div>
                  </div>
                  <button type="button" id="detail-add-btn" class="btn btn-orange btn-full">
                    Add ${qty} to Cart &mdash; ${formatNaira(unitPrice * qty)}
                  </button>
                </div>`
              : ""
          }
        </div>
      </div>
    `);

    document.getElementById("close-prod-modal")?.addEventListener("click", closeModal);
    document.getElementById("detail-img-box")?.addEventListener("click", () => {
      zoomed = !zoomed;
      paint();
    });
    document.querySelectorAll("[data-thumb]").forEach((t) => {
      t.addEventListener("click", () => {
        activeIdx = Number(t.dataset.thumb);
        zoomed = false;
        paint();
      });
    });
    document.getElementById("detail-dec")?.addEventListener("click", () => {
      qty = Math.max(1, qty - 1);
      paint();
    });
    document.getElementById("detail-inc")?.addEventListener("click", () => {
      qty = Math.min(product.stock, qty + 1);
      paint();
    });
    document.getElementById("detail-add-btn")?.addEventListener("click", () => {
      addToCart(product.id, qty);
      closeModal();
    });
  };

  paint();
}

function addToCart(productId, qtyToAdd = 1) {
  const prod = state.products.find((p) => p.id === productId);
  if (!prod || prod.stock <= 0) {
    showToast("Sorry, this item is currently out of stock.", "error");
    return;
  }

  const existing = state.cart.find((c) => c.productId === productId);
  const currentQty = existing ? existing.qty : 0;

  if (currentQty >= prod.stock) {
    showToast(`Maximum available stock (${prod.stock}) reached.`, "warning");
    return;
  }

  const nextQty = Math.min(prod.stock, currentQty + qtyToAdd);
  if (existing) {
    existing.qty = nextQty;
  } else {
    state.cart.push({ productId, qty: nextQty });
  }

  updateCartBadge();
  renderCartDrawer();
  showToast(`Added "${prod.title}" to cart!`);
}

function getEnrichedCart() {
  return state.cart
    .map((item) => {
      const product = state.products.find((p) => p.id === item.productId);
      if (!product) return null;
      const safeQty = Math.min(item.qty, product.stock);
      if (safeQty <= 0) return null;
      const { unitPrice, isWholesale } = getEffectiveUnitPrice(product, safeQty);
      const lineTotal = unitPrice * safeQty;
      const retailTotal = product.retailPrice * safeQty;
      return {
        product,
        qty: safeQty,
        unitPrice,
        isWholesale,
        lineTotal,
        savings: retailTotal - lineTotal
      };
    })
    .filter(Boolean);
}

function updateCartBadge() {
  const enriched = getEnrichedCart();
  const totalItems = enriched.reduce((sum, i) => sum + i.qty, 0);
  const badge = document.getElementById("cart-badge");
  badge.textContent = String(totalItems);
  badge.classList.toggle("hidden", totalItems === 0);
}

function openCartDrawer() {
  renderCartDrawer();
  document.getElementById("cart-backdrop").classList.remove("hidden");
  document.getElementById("cart-drawer").classList.remove("hidden");
}

function closeCartDrawer() {
  document.getElementById("cart-backdrop").classList.add("hidden");
  document.getElementById("cart-drawer").classList.add("hidden");
}

function renderCartDrawer() {
  const enriched = getEnrichedCart();
  const totalItems = enriched.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = enriched.reduce((sum, i) => sum + i.lineTotal, 0);
  const totalSavings = enriched.reduce((sum, i) => sum + i.savings, 0);

  document.getElementById("drawer-item-count").textContent = String(totalItems);

  const container = document.getElementById("cart-items-container");
  const footer = document.getElementById("cart-footer");

  if (enriched.length === 0) {
    footer.classList.add("hidden");
    container.innerHTML = `
      <div style="text-align: center; padding: 48px 16px; color: var(--muted);">
        <p style="font-weight: 800; color: var(--ink); font-size: 16px; margin: 0 0 6px;">Your bag is empty</p>
        <p style="font-size: 13px; margin: 0;">Explore perfumes, oils, skincare kits, bags, and lifestyle items.</p>
      </div>
    `;
    return;
  }

  footer.classList.remove("hidden");
  const savingsBanner = document.getElementById("cart-savings-banner");
  if (totalSavings > 0) {
    savingsBanner.classList.remove("hidden");
    document.getElementById("cart-savings-amount").textContent = `-${formatNaira(totalSavings)}`;
  } else {
    savingsBanner.classList.add("hidden");
  }
  document.getElementById("cart-subtotal-amount").textContent = formatNaira(subtotal);

  container.innerHTML = enriched
    .map(({ product, qty, unitPrice, isWholesale, lineTotal }) => {
      const needed =
        product.wholesalePrice && product.minWholesaleQty && !isWholesale
          ? product.minWholesaleQty - qty
          : 0;

      return `
        <div class="cart-item-card">
          <div class="cart-item-top">
            <img src="${escapeHtml(product.images[0])}" alt="" />
            <div class="cart-item-meta">
              <h4>${escapeHtml(product.title)}</h4>
              <strong style="font-size: 13px; color: var(--orange-dark);">${formatNaira(
                unitPrice
              )}</strong>
              ${isWholesale ? `<span class="wholesale-tag">Wholesale Discount Applied</span>` : ""}
            </div>
            <button type="button" data-rm-cart="${escapeHtml(
              product.id
            )}" style="border: 0; background: none; color: var(--muted); font-size: 16px; cursor: pointer;">&times;</button>
          </div>
          ${
            needed > 0 && product.stock >= product.minWholesaleQty
              ? `<div class="upsell-note">Add <strong>${needed} more</strong> to unlock <strong>${formatNaira(
                  product.wholesalePrice
                )}/unit</strong> wholesale price!</div>`
              : ""
          }
          <div class="cart-item-bottom">
            <div class="qty-box">
              <button type="button" data-cart-dec="${escapeHtml(product.id)}">&minus;</button>
              <span>${qty}</span>
              <button type="button" data-cart-inc="${escapeHtml(product.id)}">+</button>
            </div>
            <strong style="font-size: 13px;">${formatNaira(lineTotal)}</strong>
          </div>
        </div>
      `;
    })
    .join("");

  container.querySelectorAll("[data-rm-cart]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.cart = state.cart.filter((c) => c.productId !== btn.dataset.rmCart);
      updateCartBadge();
      renderCartDrawer();
    });
  });

  container.querySelectorAll("[data-cart-dec]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = state.cart.find((c) => c.productId === btn.dataset.cartDec);
      if (!item) return;
      if (item.qty <= 1) {
        state.cart = state.cart.filter((c) => c.productId !== item.productId);
      } else {
        item.qty -= 1;
      }
      updateCartBadge();
      renderCartDrawer();
    });
  });

  container.querySelectorAll("[data-cart-inc]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = state.cart.find((c) => c.productId === btn.dataset.cartInc);
      const prod = state.products.find((p) => p.id === btn.dataset.cartInc);
      if (!item || !prod) return;
      if (item.qty >= prod.stock) {
        showToast(`Only ${prod.stock} units available in stock.`, "warning");
        return;
      }
      item.qty += 1;
      updateCartBadge();
      renderCartDrawer();
    });
  });
}

function openCheckoutModal() {
  const enriched = getEnrichedCart();
  if (enriched.length === 0) return;

  const subtotal = enriched.reduce((sum, i) => sum + i.lineTotal, 0);
  const s = state.storeSettings;

  closeCartDrawer();

  openModal(`
    <div class="modal-head">
      <h3>Complete Your Order</h3>
      <button type="button" id="close-checkout-modal" class="icon-btn">&times;</button>
    </div>

    <div class="opay-box">
      <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap;">
        <span style="font-size: 11px; font-weight: 800; text-transform: uppercase; color: #6ee7b7;">Step 1: Opay Bank Transfer Details</span>
        <span style="background: rgba(16, 185, 129, 0.25); color: #a7f3d0; padding: 2px 10px; border-radius: 999px; font-size: 12px; font-weight: 800;">Total: ${formatNaira(
          subtotal
        )}</span>
      </div>
      <div class="opay-grid">
        <div>
          <small style="color: #94a3b8; display: block;">Bank Name</small>
          <strong>${escapeHtml(s.opayBankName)}</strong>
        </div>
        <div>
          <small style="color: #94a3b8; display: block;">Account Name</small>
          <strong>${escapeHtml(s.opayAccountName)}</strong>
        </div>
        <div class="opay-acc-row">
          <div>
            <small style="color: #94a3b8; display: block;">Account Number</small>
            <span class="opay-acc-num">${escapeHtml(s.opayAccountNumber)}</span>
          </div>
          <button type="button" id="copy-opay-btn" class="btn btn-orange">Copy Account</button>
        </div>
      </div>
      <p style="font-size: 12px; color: #d1fae5; margin: 0;">
        Transfer <strong>${formatNaira(subtotal)}</strong> via Opay or any bank app, then submit below to send your receipt on WhatsApp.
      </p>
    </div>

    <form id="checkout-form">
      <div class="form-row-2">
        <div class="field">
          <label for="co-name">Full Name *</label>
          <input type="text" id="co-name" class="input-control" required placeholder="e.g. Grace Bassey" />
        </div>
        <div class="field">
          <label for="co-phone">Phone Number *</label>
          <input type="tel" id="co-phone" class="input-control" required placeholder="e.g. 08012345678" />
        </div>
      </div>
      <div class="field">
        <label for="co-whatsapp">WhatsApp Number (optional)</label>
        <input type="tel" id="co-whatsapp" class="input-control" placeholder="Same as phone if blank" />
      </div>
      <div class="field">
        <label for="co-address">Delivery Address *</label>
        <textarea id="co-address" rows="2" class="input-control" required placeholder="Street address, landmark, city..."></textarea>
      </div>
      <div class="field">
        <label for="co-notes">Delivery Notes (Optional)</label>
        <input type="text" id="co-notes" class="input-control" placeholder="Any special delivery instructions..." />
      </div>
      <button type="submit" class="btn btn-orange btn-full">
        Place Order &amp; Generate WhatsApp Receipt (${formatNaira(subtotal)})
      </button>
    </form>
  `);

  document.getElementById("close-checkout-modal")?.addEventListener("click", closeModal);
  document.getElementById("copy-opay-btn")?.addEventListener("click", () => {
    navigator.clipboard?.writeText(s.opayAccountNumber);
    showToast("Opay account number copied!");
  });

  document.getElementById("checkout-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const freshEnriched = getEnrichedCart();
    if (freshEnriched.length === 0) return;

    for (const item of freshEnriched) {
      const liveProd = state.products.find((p) => p.id === item.product.id);
      if (!liveProd || liveProd.stock < item.qty) {
        showToast(`Insufficient stock for ${item.product.title}.`, "error");
        return;
      }
    }

    const orderId = `DBC-${Math.floor(1043 + Math.random() * 8900)}`;
    const fullName = document.getElementById("co-name").value.trim();
    const phone = document.getElementById("co-phone").value.trim();
    const whatsapp = document.getElementById("co-whatsapp").value.trim() || phone;
    const address = document.getElementById("co-address").value.trim();
    const notes = document.getElementById("co-notes").value.trim();
    const total = freshEnriched.reduce((sum, i) => sum + i.lineTotal, 0);

    const newOrder = {
      id: orderId,
      customerName: fullName,
      phone,
      whatsapp,
      address,
      notes,
      items: freshEnriched.map((i) => ({
        productId: i.product.id,
        title: i.product.title,
        qty: i.qty,
        unitPrice: i.unitPrice,
        isWholesale: i.isWholesale
      })),
      total,
      status: "Pending Payment",
      createdAt: new Date().toISOString()
    };

    // Deduct stock locally and in Supabase
    for (const item of freshEnriched) {
      const target = state.products.find((p) => p.id === item.product.id);
      if (target) {
        target.stock = Math.max(0, target.stock - item.qty);
        await upsertProductCloud(target);
      }
    }

    state.orders.unshift(newOrder);
    state.cart = [];
    updateCartBadge();
    renderProductGrid();

    await supabase.from("orders").insert([
      {
        id: newOrder.id,
        customer_name: newOrder.customerName,
        phone: newOrder.phone,
        whatsapp: newOrder.whatsapp,
        address: newOrder.address,
        notes: newOrder.notes,
        items: newOrder.items,
        total: newOrder.total,
        status: newOrder.status,
        created_at: newOrder.createdAt
      }
    ]);

    showToast(`Order ${orderId} created!`);
    openOrderSuccessModal(newOrder);
  });
}

function openOrderSuccessModal(order) {
  const itemsText = order.items
    .map(
      (i, idx) =>
        `${idx + 1}. ${i.title} x${i.qty} (${formatNaira(i.unitPrice * i.qty)})${
          i.isWholesale ? " [Wholesale]" : ""
        }`
    )
    .join("\n");

  const msg = encodeURIComponent(
    `Hello *Delash Beauty City*! 🧡\n\nI just placed an order and made my Opay transfer:\n\n` +
      `*Order ID:* ${order.id}\n*Name:* ${order.customerName}\n*Phone:* ${order.phone}\n*Delivery Address:* ${order.address}\n` +
      (order.notes ? `*Notes:* ${order.notes}\n` : "") +
      `\n*Ordered Items:*\n${itemsText}\n\n*Total Paid:* ${formatNaira(order.total)}`
  );

  const waUrl = `https://wa.me/${state.storeSettings.whatsappNumber}?text=${msg}`;

  openModal(`
    <div style="text-align: center; padding: 8px 0;">
      <p style="color: var(--orange-dark); font-size: 12px; font-weight: 800; text-transform: uppercase; margin: 0;">Order Reserved</p>
      <h3 style="font-size: 24px; font-weight: 900; margin: 6px 0;">Order ID: ${escapeHtml(
        order.id
      )}</h3>
      <p style="font-size: 13px; color: var(--muted); margin: 0 0 18px;">
        Thank you, <strong>${escapeHtml(
          order.customerName
        )}</strong>! Send your receipt details on WhatsApp to confirm payment.
      </p>
      <a href="${waUrl}" target="_blank" rel="noreferrer" class="btn btn-orange btn-full" style="background: var(--emerald); margin-bottom: 10px;">
        Send Receipt on WhatsApp &rarr;
      </a>
      <button type="button" id="close-success-modal" class="btn btn-white btn-full">Continue Shopping</button>
    </div>
  `);

  document.getElementById("close-success-modal")?.addEventListener("click", closeModal);
}

// ============================================================================
// 7. SPA & SKINCARE BOOKING VIEW
// ============================================================================

function renderBookingView() {
  const listEl = document.getElementById("booking-services-list");
  listEl.innerHTML = state.services
    .map((srv) => {
      const checked = state.selectedServiceIds.includes(srv.id);
      return `
        <div class="service-option ${checked ? "active" : ""}" data-toggle-srv="${escapeHtml(
        srv.id
      )}">
          <div>
            <h3>${checked ? "&#10003; " : ""}${escapeHtml(srv.name)}</h3>
            <p>${escapeHtml(srv.description)}</p>
            <span class="service-duration">Duration: ${escapeHtml(srv.duration)}</span>
          </div>
          <span class="service-price">${formatNaira(srv.price)}</span>
        </div>
      `;
    })
    .join("");

  listEl.querySelectorAll("[data-toggle-srv]").forEach((el) => {
    el.addEventListener("click", () => {
      const id = el.dataset.toggleSrv;
      if (state.selectedServiceIds.includes(id)) {
        state.selectedServiceIds = state.selectedServiceIds.filter((x) => x !== id);
      } else {
        state.selectedServiceIds.push(id);
      }
      renderBookingView();
    });
  });

  const chosen = state.services.filter((s) => state.selectedServiceIds.includes(s.id));
  const total = chosen.reduce((sum, s) => sum + Number(s.price), 0);
  const needsSkin = chosen.some((s) => s.requiresSkinFields);

  document.getElementById("booking-selected-count").textContent = `${chosen.length} Service(s) Selected`;
  document.getElementById("booking-total-price").textContent = formatNaira(total);
  document.getElementById("skincare-profile-box").classList.toggle("hidden", !needsSkin);

  const dateInput = document.getElementById("booking-date");
  if (!dateInput.min) {
    dateInput.min = new Date().toISOString().split("T")[0];
  }
}

// ============================================================================
// 8. STAFF PORTAL, PIN AUTH, WALK-IN POS, ORDERS, INVENTORY & HISTORY
// ============================================================================

function renderAdminPortal() {
  const pinScreen = document.getElementById("pin-login-screen");
  const workspace = document.getElementById("staff-workspace");

  const adminPin = state.staffUsers.find((u) => u.role === "Admin")?.pin || "1234";
  const cashierPin = state.staffUsers.find((u) => u.role === "Cashier")?.pin || "0000";
  document.getElementById("hint-admin-pin").textContent = adminPin;
  document.getElementById("hint-cashier-pin").textContent = cashierPin;

  if (!state.currentStaff) {
    pinScreen.classList.remove("hidden");
    workspace.classList.add("hidden");
    updatePinDots();
    return;
  }

  pinScreen.classList.add("hidden");
  workspace.classList.remove("hidden");

  const isAdmin = state.currentStaff.role === "Admin";
  if (!isAdmin && state.staffTab === "overview") {
    state.staffTab = "pos";
  }

  document.getElementById("staff-role-badge").textContent = state.currentStaff.role.toUpperCase();
  document.getElementById("staff-name-label").textContent = state.currentStaff.name;

  const navItems = [
    { id: "overview", label: "Dashboard Overview", adminOnly: true },
    { id: "pos", label: "Walk-In POS", adminOnly: false },
    { id: "orders", label: "Online Orders", adminOnly: false },
    { id: "products", label: "Products & Stock", adminOnly: false },
    { id: "bookings", label: "Spa Bookings", adminOnly: false },
    { id: "history", label: "Sales History", adminOnly: true },
    { id: "settings", label: "Settings & PINs", adminOnly: true }
  ].filter((item) => isAdmin || !item.adminOnly);

  const navEl = document.getElementById("staff-nav");
  navEl.innerHTML = navItems
    .map(
      (item) =>
        `<button type="button" class="staff-nav-btn ${
          state.staffTab === item.id ? "active" : ""
        }" data-staff-tab="${item.id}">${item.label}</button>`
    )
    .join("");

  navEl.querySelectorAll("[data-staff-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.staffTab = btn.dataset.staffTab;
      renderAdminPortal();
    });
  });

  renderStaffTabContent();
}

function updatePinDots() {
  const dots = document.querySelectorAll("#pin-login-screen .pin-dot");
  dots.forEach((dot, idx) => {
    dot.classList.toggle("filled", state.pinBuffer.length > idx);
  });
}

function submitPinAttempt() {
  const matched = state.staffUsers.find((u) => u.pin === state.pinBuffer);
  const errEl = document.getElementById("pin-error");
  if (matched) {
    state.currentStaff = matched;
    state.staffTab = matched.role === "Admin" ? "overview" : "pos";
    state.pinBuffer = "";
    errEl.classList.add("hidden");
    showToast(`Welcome back, ${matched.name}!`);
    renderAdminPortal();
  } else {
    errEl.textContent = "Invalid Staff PIN. Please try again.";
    errEl.classList.remove("hidden");
    state.pinBuffer = "";
    updatePinDots();
  }
}

function renderStaffTabContent() {
  const main = document.getElementById("staff-main");

  if (state.staffTab === "overview") {
    const confirmedOnline = state.orders.filter((o) => o.status === "Payment Confirmed");
    const onlineRev = confirmedOnline.reduce((s, o) => s + o.total, 0);
    const confirmedWalkIn = state.walkInSales.filter(
      (w) => (w.status || "Payment Confirmed") === "Payment Confirmed"
    );
    const walkInRev = confirmedWalkIn.reduce((s, w) => s + w.total, 0);
    const lowStock = state.products.filter((p) => p.stock <= 5);
    const pendingBookings = state.bookings.filter((b) => b.status === "Pending");

    main.innerHTML = `
      <h1 style="margin: 0 0 4px; font-size: 26px; font-weight: 900;">Executive Overview</h1>
      <p style="margin: 0; color: var(--muted); font-size: 13px;">Synced with Supabase for ${escapeHtml(
        state.storeSettings.businessName
      )}.</p>

      <div class="kpi-grid">
        <div class="kpi-card dark">
          <small>Total Confirmed Revenue</small>
          <strong class="metric-orange">${formatNaira(onlineRev + walkInRev)}</strong>
          <span>Online + Walk-In POS</span>
        </div>
        <div class="kpi-card">
          <small>Online Orders Revenue</small>
          <strong style="color: var(--emerald);">${formatNaira(onlineRev)}</strong>
          <span>${confirmedOnline.length} payment-confirmed orders</span>
        </div>
        <div class="kpi-card">
          <small>Walk-In POS Revenue</small>
          <strong style="color: var(--orange-dark);">${formatNaira(walkInRev)}</strong>
          <span>${confirmedWalkIn.length} in-shop sales</span>
        </div>
        <div class="kpi-card">
          <small>Catalog Products</small>
          <strong>${state.products.length}</strong>
          <span>${state.products.reduce((s, p) => s + p.stock, 0)} total units in stock</span>
        </div>
        <div class="kpi-card">
          <small>Low-Stock Alerts</small>
          <strong style="color: ${
            lowStock.length ? "var(--red)" : "var(--emerald)"
          };">${lowStock.length}</strong>
          <span>Items with &le; 5 units</span>
        </div>
        <div class="kpi-card">
          <small>Pending Spa Bookings</small>
          <strong style="color: var(--orange-dark);">${pendingBookings.length}</strong>
          <span>${state.bookings.length} total bookings</span>
        </div>
      </div>

      <div class="card">
        <h2 style="margin: 0 0 12px; font-size: 18px; font-weight: 900;">Low-Stock &amp; Out-of-Stock Watchlist</h2>
        ${
          lowStock.length === 0
            ? `<p style="color: var(--muted); font-size: 13px; margin: 0;">All products have healthy stock levels.</p>`
            : lowStock
                .map(
                  (p) => `
              <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px solid #f1f5f9;">
                <div>
                  <strong style="font-size: 13px;">${escapeHtml(p.title)}</strong>
                  <div style="font-size: 12px; color: var(--muted);">${escapeHtml(p.category)}</div>
                </div>
                <span class="badge-stock ${p.stock === 0 ? "out" : "low"}" style="position: static;">
                  ${p.stock === 0 ? "Out of Stock" : `${p.stock} left`}
                </span>
              </div>
            `
                )
                .join("")
        }
      </div>
    `;
    return;
  }

  if (state.staffTab === "pos") {
    let posCart = [];
    let paymentMethod = "Cash";

    const drawPos = () => {
      const total = posCart.reduce((sum, item) => {
        const prod = state.products.find((p) => p.id === item.productId);
        if (!prod) return sum;
        return sum + getEffectiveUnitPrice(prod, item.qty).unitPrice * item.qty;
      }, 0);

      main.innerHTML = `
        <h1 style="margin: 0 0 4px; font-size: 24px; font-weight: 900;">Walk-In Point of Sale (POS)</h1>
        <p style="margin: 0 0 18px; color: var(--muted); font-size: 13px;">Automatic wholesale pricing &amp; instant Supabase stock deduction.</p>

        <div class="pos-layout">
          <div class="card">
            <input type="text" id="pos-search" class="input-control" placeholder="Search product by title or category..." />
            <div id="pos-prod-list" class="pos-product-grid">
              ${state.products
                .map(
                  (p) => `
                <button type="button" class="pos-prod-btn" data-pos-add="${escapeHtml(
                  p.id
                )}" ${p.stock <= 0 ? "disabled" : ""}>
                  <img src="${escapeHtml(p.images[0])}" alt="" />
                  <div style="min-width: 0; flex: 1;">
                    <div style="font-weight: 800; font-size: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${escapeHtml(
                      p.title
                    )}</div>
                    <div style="font-weight: 900; font-size: 12px; color: var(--orange-dark);">${formatNaira(
                      p.retailPrice
                    )}</div>
                    <div style="font-size: 11px; color: var(--muted);">Stock: ${p.stock}</div>
                  </div>
                </button>
              `
                )
                .join("")}
            </div>
          </div>

          <div class="card">
            <h2 style="margin: 0 0 12px; font-size: 17px; font-weight: 900;">Current Walk-In Ticket</h2>
            <div style="display: grid; gap: 8px; max-height: 240px; overflow-y: auto; margin-bottom: 14px;">
              ${
                posCart.length === 0
                  ? `<p style="color: var(--muted); font-size: 13px; text-align: center; padding: 20px 0;">Tap products on the left to add them.</p>`
                  : posCart
                      .map((item) => {
                        const prod = state.products.find((p) => p.id === item.productId);
                        if (!prod) return "";
                        const { unitPrice, isWholesale } = getEffectiveUnitPrice(prod, item.qty);
                        return `
                          <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; background: var(--surface); padding: 10px; border-radius: 12px; border: 1px solid var(--border);">
                            <div style="min-width: 0; flex: 1;">
                              <div style="font-weight: 700; font-size: 12px;">${escapeHtml(
                                prod.title
                              )}</div>
                              <small style="color: var(--muted);">${formatNaira(unitPrice)} &times; ${
                          item.qty
                        } ${isWholesale ? "(Wholesale)" : ""}</small>
                            </div>
                            <strong style="font-size: 12px;">${formatNaira(
                              unitPrice * item.qty
                            )}</strong>
                          </div>
                        `;
                      })
                      .join("")
              }
            </div>

            <div class="field">
              <label for="pos-customer">Customer Name (Optional)</label>
              <input type="text" id="pos-customer" class="input-control" placeholder="Walk-In Customer" />
            </div>

            <div class="field">
              <label>Payment Method</label>
              <div class="chip-row">
                ${["Cash", "Bank Transfer", "POS Card", "Other"]
                  .map(
                    (m) => `
                  <button type="button" class="chip-btn ${
                    paymentMethod === m ? "active" : ""
                  }" data-pos-pay="${m}">${m}</button>
                `
                  )
                  .join("")}
              </div>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; margin: 14px 0;">
              <span style="font-weight: 700;">Total Payable:</span>
              <strong class="total-lg">${formatNaira(total)}</strong>
            </div>

            <button type="button" id="pos-complete-btn" class="btn btn-orange btn-full" ${
              posCart.length === 0 ? "disabled" : ""
            }>Complete Sale</button>
          </div>
        </div>
      `;

      document.querySelectorAll("[data-pos-add]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const prod = state.products.find((p) => p.id === btn.dataset.posAdd);
          if (!prod || prod.stock <= 0) return;
          const found = posCart.find((c) => c.productId === prod.id);
          if (found) {
            if (found.qty >= prod.stock) {
              showToast(`Max stock (${prod.stock}) reached.`, "warning");
              return;
            }
            found.qty += 1;
          } else {
            posCart.push({ productId: prod.id, qty: 1 });
          }
          drawPos();
        });
      });

      document.querySelectorAll("[data-pos-pay]").forEach((btn) => {
        btn.addEventListener("click", () => {
          paymentMethod = btn.dataset.posPay;
          drawPos();
        });
      });

      document.getElementById("pos-complete-btn")?.addEventListener("click", async () => {
        const saleId = `POS-${Math.floor(5002 + Math.random() * 4900)}`;
        const custName =
          document.getElementById("pos-customer").value.trim() || "Walk-In Customer";

        const items = posCart.map((c) => {
          const prod = state.products.find((p) => p.id === c.productId);
          const { unitPrice, isWholesale } = getEffectiveUnitPrice(prod, c.qty);
          prod.stock = Math.max(0, prod.stock - c.qty);
          upsertProductCloud(prod);
          return {
            productId: prod.id,
            title: prod.title,
            qty: c.qty,
            unitPrice,
            isWholesale
          };
        });

        const saleRecord = {
          id: saleId,
          customerName: custName,
          cashierName: state.currentStaff.name,
          paymentMethod,
          status: "Payment Confirmed",
          items,
          total,
          createdAt: new Date().toISOString()
        };

        state.walkInSales.unshift(saleRecord);
        await supabase.from("walk_in_sales").insert([
          {
            id: saleRecord.id,
            customer_name: saleRecord.customerName,
            cashier_name: saleRecord.cashierName,
            payment_method: saleRecord.paymentMethod,
            status: saleRecord.status,
            items: saleRecord.items,
            total: saleRecord.total,
            created_at: saleRecord.createdAt
          }
        ]);

        posCart = [];
        showToast(`Walk-In Sale ${saleId} recorded!`);
        drawPos();
      });
    };

    drawPos();
    return;
  }

  if (state.staffTab === "orders") {
    main.innerHTML = `
      <h1 style="margin: 0 0 4px; font-size: 24px; font-weight: 900;">Online Storefront Orders</h1>
      <p style="margin: 0 0 18px; color: var(--muted); font-size: 13px;">Update payment and delivery statuses.</p>
      <div style="display: grid; gap: 12px;">
        ${
          state.orders.length === 0
            ? `<div class="card">No online orders yet.</div>`
            : state.orders
                .map(
                  (o) => `
              <div class="card">
                <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px;">
                  <div>
                    <strong style="font-size: 16px;">${escapeHtml(o.id)}</strong> &mdash; <strong>${escapeHtml(
                    o.customerName
                  )}</strong> (${escapeHtml(o.phone)})
                    <div style="font-size: 12px; color: var(--muted);">Address: ${escapeHtml(
                      o.address
                    )}</div>
                  </div>
                  <div style="display: flex; align-items: center; gap: 12px;">
                    <strong style="font-size: 18px;">${formatNaira(o.total)}</strong>
                    <select class="select-control" data-order-status="${escapeHtml(o.id)}">
                      ${ORDER_STATUSES.map(
                        (st) =>
                          `<option value="${st}" ${o.status === st ? "selected" : ""}>${st}</option>`
                      ).join("")}
                    </select>
                  </div>
                </div>
              </div>
            `
                )
                .join("")
        }
      </div>
    `;

    main.querySelectorAll("[data-order-status]").forEach((sel) => {
      sel.addEventListener("change", async () => {
        const order = state.orders.find((x) => x.id === sel.dataset.orderStatus);
        if (!order) return;
        const prevStatus = order.status;
        const nextStatus = sel.value;

        if (nextStatus === "Cancelled" && prevStatus !== "Cancelled") {
          for (const item of order.items) {
            const prod = state.products.find((p) => p.id === item.productId);
            if (prod) {
              prod.stock += item.qty;
              await upsertProductCloud(prod);
            }
          }
        }

        order.status = nextStatus;
        await supabase.from("orders").update({ status: nextStatus }).eq("id", order.id);
        showToast(`Order ${order.id} updated to "${nextStatus}".`);
        renderStaffTabContent();
      });
    });
    return;
  }

  if (state.staffTab === "products") {
    const isAdmin = state.currentStaff.role === "Admin";
    main.innerHTML = `
      <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 18px;">
        <div>
          <h1 style="margin: 0; font-size: 24px; font-weight: 900;">Product &amp; Wholesale Inventory</h1>
          <p style="margin: 2px 0 0; color: var(--muted); font-size: 13px;">Synced live with Supabase across all devices.</p>
        </div>
        ${
          isAdmin
            ? `<button type="button" id="open-add-prod-btn" class="btn btn-orange">+ Add New Product</button>`
            : ""
        }
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Retail</th>
              <th>Wholesale</th>
              <th>Stock</th>
              ${isAdmin ? `<th style="text-align: right;">Actions</th>` : ""}
            </tr>
          </thead>
          <tbody>
            ${state.products
              .map(
                (p) => `
              <tr>
                <td><strong>${escapeHtml(p.title)}</strong></td>
                <td>${escapeHtml(p.category)}</td>
                <td><strong>${formatNaira(p.retailPrice)}</strong></td>
                <td>${
                  p.wholesalePrice
                    ? `${formatNaira(p.wholesalePrice)} (${p.minWholesaleQty}+)`
                    : "&mdash;"
                }</td>
                <td>${p.stock} units</td>
                ${
                  isAdmin
                    ? `<td style="text-align: right;">
                        <button type="button" class="btn btn-white" style="padding: 6px 10px; font-size: 12px;" data-edit-prod="${escapeHtml(
                          p.id
                        )}">Edit</button>
                        <button type="button" class="btn btn-white" style="padding: 6px 10px; font-size: 12px; color: var(--red);" data-del-prod="${escapeHtml(
                          p.id
                        )}">Delete</button>
                      </td>`
                    : ""
                }
              </tr>
            `
              )
              .join("")}
          </tbody>
        </table>
      </div>
    `;

    document.getElementById("open-add-prod-btn")?.addEventListener("click", () => {
      openProductFormModal(null);
    });

    main.querySelectorAll("[data-edit-prod]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const prod = state.products.find((p) => p.id === btn.dataset.editProd);
        if (prod) openProductFormModal(prod);
      });
    });

    main.querySelectorAll("[data-del-prod]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.dataset.delProd;
        state.products = state.products.filter((p) => p.id !== id);
        await deleteProductCloud(id);
        showToast("Product deleted.");
        renderStaffTabContent();
      });
    });
    return;
  }

  if (state.staffTab === "bookings") {
    main.innerHTML = `
      <h1 style="margin: 0 0 16px; font-size: 24px; font-weight: 900;">Spa &amp; Skincare Appointments</h1>
      <div style="display: grid; gap: 12px;">
        ${
          state.bookings.length === 0
            ? `<div class="card">No appointments yet.</div>`
            : state.bookings
                .map(
                  (b) => `
              <div class="card">
                <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px;">
                  <div>
                    <strong>${escapeHtml(b.id)}</strong> &mdash; <strong>${escapeHtml(
                    b.customerName
                  )}</strong> (${escapeHtml(b.phone)})
                    <div style="font-size: 12px; color: var(--muted);">${escapeHtml(
                      b.date
                    )} at ${escapeHtml(b.timeSlot)} &bull; ${escapeHtml(
                    b.locationType
                  )} (${escapeHtml(b.locationAddress)})</div>
                    <div style="font-size: 12px; margin-top: 4px;">Services: ${escapeHtml(
                      b.services.map((s) => s.name).join(", ")
                    )}</div>
                  </div>
                  <div style="display: flex; align-items: center; gap: 10px;">
                    <strong style="color: var(--orange-dark);">${formatNaira(b.total)}</strong>
                    <select class="select-control" data-bk-status="${escapeHtml(b.id)}">
                      ${["Pending", "Confirmed", "Completed", "Cancelled"]
                        .map(
                          (st) =>
                            `<option value="${st}" ${b.status === st ? "selected" : ""}>${st}</option>`
                        )
                        .join("")}
                    </select>
                  </div>
                </div>
              </div>
            `
                )
                .join("")
        }
      </div>
    `;

    main.querySelectorAll("[data-bk-status]").forEach((sel) => {
      sel.addEventListener("change", async () => {
        const bk = state.bookings.find((x) => x.id === sel.dataset.bkStatus);
        if (!bk) return;
        bk.status = sel.value;
        await supabase.from("bookings").update({ status: bk.status }).eq("id", bk.id);
        showToast(`Booking ${bk.id} updated to ${bk.status}.`);
      });
    });
    return;
  }

  if (state.staffTab === "history") {
    const records = state.historyTab === "online" ? state.orders : state.walkInSales;
    main.innerHTML = `
      <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 16px;">
        <h1 style="margin: 0; font-size: 24px; font-weight: 900;">Sales History</h1>
        <div class="chip-row">
          <button type="button" class="chip-btn ${
            state.historyTab === "online" ? "active" : ""
          }" id="hist-online-btn">Online Orders (${state.orders.length})</button>
          <button type="button" class="chip-btn ${
            state.historyTab === "walkin" ? "active" : ""
          }" id="hist-walkin-btn">Walk-In POS (${state.walkInSales.length})</button>
        </div>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>ID</th><th>Date</th><th>Customer</th><th>Status</th><th style="text-align: right;">Amount</th></tr>
          </thead>
          <tbody>
            ${
              records.length === 0
                ? `<tr><td colspan="5" style="text-align: center; color: var(--muted);">No records found.</td></tr>`
                : records
                    .map(
                      (r) => `
                  <tr>
                    <td><strong>${escapeHtml(r.id)}</strong></td>
                    <td>${escapeHtml(new Date(r.createdAt).toLocaleString())}</td>
                    <td>${escapeHtml(r.customerName)}</td>
                    <td>${escapeHtml(r.status || r.paymentMethod)}</td>
                    <td style="text-align: right;"><strong>${formatNaira(r.total)}</strong></td>
                  </tr>
                `
                    )
                    .join("")
            }
          </tbody>
        </table>
      </div>
    `;

    document.getElementById("hist-online-btn")?.addEventListener("click", () => {
      state.historyTab = "online";
      renderStaffTabContent();
    });
    document.getElementById("hist-walkin-btn")?.addEventListener("click", () => {
      state.historyTab = "walkin";
      renderStaffTabContent();
    });
    return;
  }

  if (state.staffTab === "settings") {
    const s = state.storeSettings;
    main.innerHTML = `
      <h1 style="margin: 0 0 16px; font-size: 24px; font-weight: 900;">Store Settings &amp; Staff PINs</h1>
      <form id="settings-form" class="card" style="max-width: 680px; margin-bottom: 20px;">
        <div class="form-row-2">
          <div class="field">
            <label for="set-opay-bank">Opay Bank Name</label>
            <input type="text" id="set-opay-bank" class="input-control" value="${escapeHtml(
              s.opayBankName
            )}" />
          </div>
          <div class="field">
            <label for="set-opay-num">Opay Account Number</label>
            <input type="text" id="set-opay-num" class="input-control" value="${escapeHtml(
              s.opayAccountNumber
            )}" />
          </div>
        </div>
        <div class="field">
          <label for="set-opay-name">Opay Account Name</label>
          <input type="text" id="set-opay-name" class="input-control" value="${escapeHtml(
            s.opayAccountName
          )}" />
        </div>
        <div class="form-row-2">
          <div class="field">
            <label for="set-wa">WhatsApp Number</label>
            <input type="text" id="set-wa" class="input-control" value="${escapeHtml(
              s.whatsappNumber
            )}" />
          </div>
          <div class="field">
            <label for="set-hotline">Hotline</label>
            <input type="text" id="set-hotline" class="input-control" value="${escapeHtml(
              s.hotline
            )}" />
          </div>
        </div>
        <button type="submit" class="btn btn-orange">Save Store Settings</button>
      </form>
    `;

    document.getElementById("settings-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      state.storeSettings.opayBankName = document.getElementById("set-opay-bank").value.trim();
      state.storeSettings.opayAccountNumber = document.getElementById("set-opay-num").value.trim();
      state.storeSettings.opayAccountName = document.getElementById("set-opay-name").value.trim();
      state.storeSettings.whatsappNumber = document.getElementById("set-wa").value.trim();
      state.storeSettings.hotline = document.getElementById("set-hotline").value.trim();
      saveLocal("dbc_settings_v1", state.storeSettings);
      applyBrandingText();
      showToast("Store settings saved!");
    });
  }
}

function openProductFormModal(existingProd) {
  openModal(`
    <div class="modal-head">
      <h3>${existingProd ? "Edit Product" : "Add New Product"}</h3>
      <button type="button" id="close-prod-form" class="icon-btn">&times;</button>
    </div>
    <form id="prod-form">
      <div class="field">
        <label for="pf-title">Product Title *</label>
        <input type="text" id="pf-title" class="input-control" required value="${escapeHtml(
          existingProd?.title || ""
        )}" />
      </div>
      <div class="form-row-2">
        <div class="field">
          <label for="pf-cat">Category *</label>
          <select id="pf-cat" class="input-control">
            ${PRODUCT_CATEGORIES.map(
              (c) =>
                `<option value="${escapeHtml(c)}" ${
                  existingProd?.category === c ? "selected" : ""
                }>${escapeHtml(c)}</option>`
            ).join("")}
          </select>
        </div>
        <div class="field">
          <label for="pf-stock">Stock Quantity *</label>
          <input type="number" id="pf-stock" class="input-control" min="0" required value="${
            existingProd?.stock ?? 10
          }" />
        </div>
      </div>
      <div class="form-row-2">
        <div class="field">
          <label for="pf-retail">Retail Price (₦) *</label>
          <input type="number" id="pf-retail" class="input-control" min="0" required value="${
            existingProd?.retailPrice ?? ""
          }" />
        </div>
        <div class="field">
          <label for="pf-wholesale">Wholesale Price (₦) (Optional)</label>
          <input type="number" id="pf-wholesale" class="input-control" min="0" value="${
            existingProd?.wholesalePrice ?? ""
          }" />
        </div>
      </div>
      <div class="field">
        <label for="pf-min-qty">Min Wholesale Qty</label>
        <input type="number" id="pf-min-qty" class="input-control" min="2" value="${
          existingProd?.minWholesaleQty ?? 6
        }" />
      </div>
      <div class="field">
        <label for="pf-desc">Description</label>
        <textarea id="pf-desc" rows="2" class="input-control">${escapeHtml(
          existingProd?.description || ""
        )}</textarea>
      </div>
      <div class="field">
        <label for="pf-images">Product Image URL (one per line)</label>
        <textarea id="pf-images" rows="2" class="input-control">${escapeHtml(
          (
            existingProd?.images || [
              "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80"
            ]
          ).join("\n")
        )}</textarea>
      </div>
      <button type="submit" class="btn btn-orange btn-full">Save Product to Supabase</button>
    </form>
  `);

  document.getElementById("close-prod-form")?.addEventListener("click", closeModal);

  document.getElementById("prod-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const images = document
      .getElementById("pf-images")
      .value.split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    const wholesaleVal = document.getElementById("pf-wholesale").value;
    const prodData = {
      id: existingProd?.id || `prod-${Date.now()}`,
      title: document.getElementById("pf-title").value.trim(),
      category: document.getElementById("pf-cat").value,
      retailPrice: Number(document.getElementById("pf-retail").value),
      wholesalePrice: wholesaleVal ? Number(wholesaleVal) : null,
      minWholesaleQty: wholesaleVal
        ? Number(document.getElementById("pf-min-qty").value || 6)
        : null,
      stock: Number(document.getElementById("pf-stock").value),
      description: document.getElementById("pf-desc").value.trim(),
      images: images.length
        ? images
        : ["https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80"],
      createdAt: existingProd?.createdAt || new Date().toISOString()
    };

    if (existingProd) {
      state.products = state.products.map((p) => (p.id === existingProd.id ? prodData : p));
    } else {
      state.products.unshift(prodData);
    }

    await upsertProductCloud(prodData);
    closeModal();
    showToast(existingProd ? "Product updated!" : "Product added and synced to Supabase!");
    renderStaffTabContent();
  });
}

// ============================================================================
// 9. EVENT LISTENERS & INITIALIZATION
// ============================================================================

function bindGlobalEvents() {
  document.getElementById("toast-close")?.addEventListener("click", () => {
    document.getElementById("toast").classList.add("hidden");
  });

  document.getElementById("logo-home-btn")?.addEventListener("click", () => {
    state.selectedCategory = "All";
    navigateTo("store");
  });

  document.getElementById("nav-store-btn")?.addEventListener("click", () => navigateTo("store"));
  document.getElementById("nav-booking-btn")?.addEventListener("click", () => navigateTo("booking"));
  document.getElementById("hero-booking-btn")?.addEventListener("click", () => navigateTo("booking"));
  document.getElementById("hero-all-services-btn")?.addEventListener("click", () => navigateTo("booking"));
  document.getElementById("booking-back-store-btn")?.addEventListener("click", () => navigateTo("store"));

  document.getElementById("mobile-menu-btn")?.addEventListener("click", () => {
    document.getElementById("mobile-drawer").classList.toggle("hidden");
  });

  document.getElementById("drawer-store-btn")?.addEventListener("click", () => {
    document.getElementById("mobile-drawer").classList.add("hidden");
    navigateTo("store");
  });

  document.getElementById("drawer-booking-btn")?.addEventListener("click", () => {
    document.getElementById("mobile-drawer").classList.add("hidden");
    navigateTo("booking");
  });

  document.getElementById("desktop-search-input")?.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    document
      .getElementById("desktop-search-clear")
      .classList.toggle("hidden", !state.searchQuery);
    renderProductGrid();
  });

  document.getElementById("desktop-search-clear")?.addEventListener("click", () => {
    state.searchQuery = "";
    renderCatalogFilters();
    renderProductGrid();
  });

  document.getElementById("mobile-search-input")?.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderProductGrid();
  });

  document.getElementById("filter-category")?.addEventListener("change", (e) => {
    state.selectedCategory = e.target.value;
    renderCatalogFilters();
    renderProductGrid();
    renderCategoryPills();
  });

  document.getElementById("filter-price")?.addEventListener("change", (e) => {
    state.priceRange = e.target.value;
    renderProductGrid();
  });

  document.getElementById("filter-sort")?.addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderProductGrid();
  });

  document.getElementById("open-cart-btn")?.addEventListener("click", openCartDrawer);
  document.getElementById("close-cart-btn")?.addEventListener("click", closeCartDrawer);
  document.getElementById("cart-backdrop")?.addEventListener("click", closeCartDrawer);
  document.getElementById("proceed-checkout-btn")?.addEventListener("click", openCheckoutModal);

  document.getElementById("modal-backdrop")?.addEventListener("click", (e) => {
    if (e.target.id === "modal-backdrop") closeModal();
  });

  document.getElementById("open-admin-link")?.addEventListener("click", (e) => {
    e.preventDefault();
    navigateTo("admin");
  });

  // Booking form controls
  document.getElementById("loc-instore-btn")?.addEventListener("click", () => {
    state.locationType = "In-Store";
    document.getElementById("loc-instore-btn").classList.add("active");
    document.getElementById("loc-mobile-btn").classList.remove("active");
    document.getElementById("mobile-address-wrap").classList.add("hidden");
  });

  document.getElementById("loc-mobile-btn")?.addEventListener("click", () => {
    state.locationType = "Home/Hotel";
    document.getElementById("loc-mobile-btn").classList.add("active");
    document.getElementById("loc-instore-btn").classList.remove("active");
    document.getElementById("mobile-address-wrap").classList.remove("hidden");
  });

  document.querySelectorAll("#skin-type-buttons .chip-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.skinType = btn.dataset.skin;
      document
        .querySelectorAll("#skin-type-buttons .chip-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  document.getElementById("booking-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const chosen = state.services.filter((s) => state.selectedServiceIds.includes(s.id));
    if (chosen.length === 0) {
      showToast("Please select at least one spa or skin service.", "error");
      return;
    }

    const bookingId = `BK-${Math.floor(202 + Math.random() * 8900)}`;
    const customerName = document.getElementById("booking-name").value.trim();
    const phone = document.getElementById("booking-phone").value.trim();
    const whatsapp = document.getElementById("booking-whatsapp").value.trim() || phone;
    const date = document.getElementById("booking-date").value;
    const timeSlot = document.getElementById("booking-time").value;
    const mobileAddr = document.getElementById("booking-mobile-address").value.trim();
    const skinConcerns = document.getElementById("booking-skin-concerns").value.trim();
    const total = chosen.reduce((sum, s) => sum + Number(s.price), 0);

    const newBooking = {
      id: bookingId,
      customerName,
      phone,
      whatsapp,
      services: chosen.map((s) => ({ id: s.id, name: s.name, price: s.price })),
      total,
      date,
      timeSlot,
      locationType: state.locationType,
      locationAddress: state.locationType === "In-Store" ? state.storeSettings.address : mobileAddr,
      skinType: state.skinType,
      skinConcerns,
      status: "Pending",
      createdAt: new Date().toISOString()
    };

    state.bookings.unshift(newBooking);

    await supabase.from("bookings").insert([
      {
        id: newBooking.id,
        customer_name: newBooking.customerName,
        phone: newBooking.phone,
        whatsapp: newBooking.whatsapp,
        services: newBooking.services,
        total: newBooking.total,
        booking_date: newBooking.date,
        time_slot: newBooking.timeSlot,
        location_type: newBooking.locationType,
        location_address: newBooking.locationAddress,
        skin_type: newBooking.skinType,
        skin_concerns: newBooking.skinConcerns,
        status: newBooking.status,
        created_at: newBooking.createdAt
      }
    ]);

    showToast(`Appointment ${bookingId} booked for ${date} at ${timeSlot}!`);
    e.target.reset();
    state.selectedServiceIds = ["srv-1"];
    state.locationType = "In-Store";
    state.skinType = "Combination";
    renderBookingView();
  });

  // PIN keypad
  document.querySelectorAll("#pin-login-screen .pin-key[data-digit]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (state.pinBuffer.length >= 6) return;
      state.pinBuffer += btn.dataset.digit;
      updatePinDots();
      if (state.staffUsers.some((u) => u.pin === state.pinBuffer)) {
        submitPinAttempt();
      }
    });
  });

  document.getElementById("pin-clear-btn")?.addEventListener("click", () => {
    state.pinBuffer = "";
    document.getElementById("pin-error").classList.add("hidden");
    updatePinDots();
  });

  document.getElementById("pin-enter-btn")?.addEventListener("click", submitPinAttempt);

  document.getElementById("pin-back-store-btn")?.addEventListener("click", () => navigateTo("store"));
  document.getElementById("staff-view-store-btn")?.addEventListener("click", () => navigateTo("store"));

  document.getElementById("staff-logout-btn")?.addEventListener("click", () => {
    state.currentStaff = null;
    state.pinBuffer = "";
    renderAdminPortal();
  });

  window.addEventListener("hashchange", () => {
    state.activeRoute = detectInitialRoute();
    renderApp();
  });
}

// Boot application
(async function init() {
  bindGlobalEvents();
  renderApp();
  await syncAllFromSupabase();
  renderApp();
})();
