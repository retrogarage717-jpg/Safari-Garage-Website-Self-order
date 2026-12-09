const ASSETS_DIR = "assets/";

const MENU_DATA = {
  Coffee: [
    {
      id: "americano",
      name: "Americano",
      badgeType: "classic",
      subLabel: "SIGNATURE ESPRESSO",
      price: 21000,
      strikePrice: 25000,
      rating: "4,8",
      kcal: "15 kcal",
      tag: "Classic · Low Cal",
      image: `${ASSETS_DIR}americano.png`,
      shortDesc: "Espresso blended with fresh water, creating a smooth yet bold coffee with a clean finish…",
      fullDesc: "Espresso blended with fresh water, creating a smooth yet bold coffee with a clean finish. Simple, timeless, and always a classic.",
      isCoffee: true
    },
    {
      id: "caffe-latte",
      name: "Caffé Latte",
      badgeType: "classic",
      subLabel: "ESPRESSO & MILK",
      price: 24000,
      strikePrice: 28000,
      rating: "4,9",
      kcal: "140 kcal",
      tag: "Customer Favorite",
      image: `${ASSETS_DIR}caffe-latte.png`,
      shortDesc: "A smooth combination of rich espresso and velvety steamed milk, creating a perfectly balanced taste with a creamy texture and…",
      fullDesc: "A smooth combination of rich espresso and velvety steamed milk, creating a perfectly balanced taste with a creamy texture and delicate finish.",
      isCoffee: true
    },
    {
      id: "palm-sugar-latte",
      name: "Palm Sugar Latte",
      badgeType: "signature",
      subLabel: "GULA AREN BLEND",
      price: 25000,
      strikePrice: 29000,
      rating: "4,9",
      kcal: "185 kcal",
      tag: "Best Seller",
      image: `${ASSETS_DIR}palm-sugar-latte.png`,
      shortDesc: "Rich espresso meets creamy milk and the natural sweetness of palm sugar, creating a smooth and delightful coffee",
      fullDesc: "Rich espresso meets creamy milk and the natural sweetness of palm sugar, creating a smooth and delightful coffee with warm caramel notes.",
      isCoffee: true
    },
    {
      id: "cold-brew",
      name: "Cold Brew",
      badgeType: "classic",
      subLabel: "18H SLOW STEEP",
      price: 23000,
      strikePrice: 27000,
      rating: "4,7",
      kcal: "10 kcal",
      tag: "Must Try",
      image: `${ASSETS_DIR}cold-brew.png`,
      shortDesc: "Slow-brewed for a smoother taste, with rich coffee notes, gentle acidity, and a refreshing character in every sip.",
      fullDesc: "Slow-brewed for a smoother taste, with rich coffee notes, gentle acidity, and a refreshing character in every sip.",
      isCoffee: true
    },
    {
      id: "mont-blanc",
      name: "Mont Blanc",
      badgeType: "signature",
      subLabel: "CREAM TOPPED",
      price: 27000,
      strikePrice: 31000,
      rating: "4,9",
      kcal: "210 kcal",
      tag: "Signature",
      image: `${ASSETS_DIR}mont-blanc.png`,
      shortDesc: "Rich espresso meets creamy milk, finished with a luscious layer of smooth cream for a perfectly balanced indulgence.",
      fullDesc: "Rich espresso meets creamy milk, finished with a luscious layer of smooth cream for a perfectly balanced indulgence.",
      isCoffee: true
    },
    {
      id: "iced-cappuccino",
      name: "Iced Cappuccino",
      badgeType: "classic",
      subLabel: "CHILLED FOAM",
      price: 22000,
      strikePrice: 26000,
      rating: "4,8",
      kcal: "120 kcal",
      tag: "Most Popular",
      image: `${ASSETS_DIR}iced-cappuccino.png`,
      shortDesc: "Rich espresso meets chilled milk and velvety foam, creating a refreshing twist on a timeless coffee classic.",
      fullDesc: "Rich espresso meets chilled milk and velvety foam, creating a refreshing twist on a timeless coffee classic.",
      isCoffee: true
    }
  ],
  Bakery: [
    {
      id: "beef-curry-cheese-croissant",
      name: "Beef Curry Croissant",
      badgeType: "savory",
      subLabel: "SAVORY BAKEHOUSE",
      price: 21000,
      strikePrice: 25000,
      rating: "4,8",
      kcal: "290 kcal",
      tag: "Classic · Low Cal",
      image: `${ASSETS_DIR}beef-curry-croissant.png`,
      shortDesc: "A golden, flaky croissant filled with savory beef curry and melted cheese. Bringing together rich spices, tender beef, and creamy…",
      fullDesc: "A golden, flaky croissant filled with savory beef curry and melted cheese. Bringing together rich spices, tender beef, and creamy melted cheese.",
      isCoffee: false
    },
    {
      id: "apple-pie",
      name: "Apple Pie",
      badgeType: "bakehouse",
      subLabel: "SPICED APPLE",
      price: 24000,
      strikePrice: 28000,
      rating: "4,8",
      kcal: "260 kcal",
      tag: "Customer Favorite",
      image: `${ASSETS_DIR}apple-pie.png`,
      shortDesc: "A golden, buttery pastry filled with tender apples and a hint of warm cinnamon. Perfectly baked to create a delightful balance of…",
      fullDesc: "A golden, buttery pastry filled with tender apples and a hint of warm cinnamon. Perfectly baked to create a delightful balance of sweet and tart.",
      isCoffee: false
    },
    {
      id: "croissant-butter",
      name: "Croissant Butter",
      badgeType: "classic",
      subLabel: "FRENCH LAMINATED",
      price: 25000,
      strikePrice: 29000,
      rating: "4,9",
      kcal: "240 kcal",
      tag: "Best Seller",
      image: `${ASSETS_DIR}croissant-butter.png`,
      shortDesc: "A classic French pastry made with layers of buttery dough, baked to golden perfection. Crispy on the outside, light and…",
      fullDesc: "A classic French pastry made with layers of buttery dough, baked to golden perfection. Crispy on the outside, light and airy inside.",
      isCoffee: false
    },
    {
      id: "cinnamon-rolls",
      name: "Cinnamon Rolls",
      badgeType: "sweet",
      subLabel: "GLAZED ROLL",
      price: 23000,
      strikePrice: 27000,
      rating: "4,8",
      kcal: "275 kcal",
      tag: "Must Try",
      image: `${ASSETS_DIR}cinnamon-rolls.png`,
      shortDesc: "A soft and fluffy rolled pastry filled with aromatic cinnamon sugar, baked to golden perfection and finished with a smooth, sweet glaze…",
      fullDesc: "A soft and fluffy rolled pastry filled with aromatic cinnamon sugar, baked to golden perfection and finished with a smooth, sweet glaze.",
      isCoffee: false
    },
    {
      id: "pain-au-chocolate",
      name: "Pain Au Chocolate",
      badgeType: "signature",
      subLabel: "DARK CHOCOLATE",
      price: 27000,
      strikePrice: 31000,
      rating: "4,9",
      kcal: "310 kcal",
      tag: "Signature",
      image: `${ASSETS_DIR}pain-au-chocolate.png`,
      shortDesc: "A classic French pastry made with delicate, buttery layers and filled with rich, melted chocolate. Golden and flaky on the…",
      fullDesc: "A classic French pastry made with delicate, buttery layers and filled with rich, melted chocolate. Golden and flaky on the outside.",
      isCoffee: false
    }
  ]
};

const TOPPINGS = [
  { id: "shot", label: "Extra Espresso Shot", price: 6000 },
  { id: "oat", label: "Switch To Oat Milk", price: 8000 },
  { id: "caramel", label: "Brown Sugar Caramel Drizzle", price: 5000 }
];

const TEMPS = ["Hot", "Warm", "Iced"];

const state = {
  screen: "splash",
  guestName: "",
  tableNumber: "",
  activeCategory: "Coffee",
  selectedItem: null,
  custom: {
    tempIndex: 0,
    size: "Regular",
    beans: "House Blend (Nutty)",
    sweetness: "No Sugar",
    toppings: [],
    notes: "",
    qty: 1
  },
  cart: [],
  paymentMethod: null,
  cashType: "exact",
  cashChangeAmount: "",
  pendingRemoveIndex: null,
  lastOrder: null,
  bumpCartBadge: false
};

let splashTimers = [];
let toastTimer = null;
let lastScreen = null;
let savedHomeScroll = 0;
let orderSeq = 0;

function formatRp(amount) {
  return "Rp " + Number(amount || 0).toLocaleString("id-ID");
}

function getFallbackSvgDataUri(label, isCoffee = true) {
  const bg = isCoffee ? "#3D261C" : "#6B4226";
  const accent = isCoffee ? "#D78536" : "#E8B974";
  const shortText = String(label || "SG").slice(0, 14);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240">
    <defs>
      <radialGradient id="g" cx="50%" cy="35%" r="70%">
        <stop offset="0%" stop-color="${accent}" stop-opacity="0.35"/>
        <stop offset="100%" stop-color="${bg}"/>
      </radialGradient>
    </defs>
    <rect width="240" height="240" fill="${bg}"/>
    <rect width="240" height="240" fill="url(#g)"/>
    <circle cx="120" cy="102" r="44" fill="none" stroke="${accent}" stroke-width="3" opacity="0.7"/>
    <text x="120" y="109" text-anchor="middle" fill="#FFFDF9" font-family="Georgia, serif" font-weight="bold" font-size="22">SG</text>
    <text x="120" y="176" text-anchor="middle" fill="#F6F1E9" font-family="sans-serif" font-weight="600" font-size="13">${shortText}</text>
  </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

function showToast(msg) {
  let el = document.getElementById("toast-live");
  if (!el) {
    el = document.createElement("div");
    el.id = "toast-live";
    el.className = "toast-live";
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
}

function clearSplashTimers() {
  splashTimers.forEach((t) => clearTimeout(t));
  splashTimers = [];
}

/* Preload + decode an image, trying each candidate until one works.
   Resolves with the working src, or null. Never rejects. */
function loadFirstImage(candidates) {
  return candidates.reduce((chain, src) => chain.then((found) => {
    if (found) return found;
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        (img.decode ? img.decode() : Promise.resolve()).catch(() => {}).then(() => resolve(src));
      };
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }), Promise.resolve(null));
}

const splashAssets = { emblem: null, wordmark: null };

function startSplashSequence() {
  clearSplashTimers();
  state.screen = "splash";

  // Wait (max ~1.2s) for the logos to be decoded so nothing pops in mid-animation.
  const timeout = new Promise((r) => setTimeout(r, 1200));
  const assets = Promise.all([
    loadFirstImage([`${ASSETS_DIR}logo png.png`, `${ASSETS_DIR}logo-emblem.png`]),
    loadFirstImage([`${ASSETS_DIR}logo-text-dark.png`, `${ASSETS_DIR}logo-text.png`])
  ]).then(([emblem, wordmark]) => {
    splashAssets.emblem = emblem;
    splashAssets.wordmark = wordmark;
  });

  Promise.race([assets, timeout]).then(() => {
    if (state.screen !== "splash") return;
    render();

    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    splashTimers.push(setTimeout(finishSplash, reduced ? 700 : 2500));
  });
}

/* Fade the splash out, then show the registration screen. */
function finishSplash() {
  clearSplashTimers();
  if (state.screen !== "splash") return;
  const el = document.querySelector(".splash-screen");
  if (!el) {
    state.screen = "signup";
    render();
    return;
  }
  el.classList.add("is-leaving");
  splashTimers.push(setTimeout(() => {
    if (state.screen === "splash") {
      state.screen = "signup";
      render();
    }
  }, 380));
}

function getCartCount() {
  return state.cart.reduce((sum, item) => sum + item.qty, 0);
}

function getCartSubtotal() {
  return state.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
}

function getCurrentCustomUnitPrice() {
  if (!state.selectedItem) return 0;
  const toppingsSum = state.custom.toppings.reduce((acc, tId) => {
    const found = TOPPINGS.find((t) => t.id === tId);
    return acc + (found ? found.price : 0);
  }, 0);
  return state.selectedItem.price + toppingsSum;
}

function openProductDetail(item) {
  state.selectedItem = item;
  state.custom = {
    tempIndex: 0,
    size: "Regular",
    beans: "House Blend (Nutty)",
    sweetness: "No Sugar",
    toppings: [],
    notes: "",
    qty: 1
  };
  state.screen = "detail";
  render();
}

function renderSplash() {
  const emblemSrc = splashAssets.emblem || `${ASSETS_DIR}logo-emblem.png`;
  const wordmarkSrc = splashAssets.wordmark;

  return `
    <div class="screen splash-screen" onclick="skipSplash()">
      <div class="splash-stage">
        <div class="splash-brand-row">
          <div class="splash-divider"></div>
          ${wordmarkSrc
            ? `<img src="${wordmarkSrc}" alt="Safari Garage" class="splash-wordmark-img" decoding="async" />`
            : `<div class="splash-wordmark-fallback">SAFARI<br/>GARAGE</div>`}
        </div>
        <div class="splash-emblem-wrap">
          <div class="splash-emblem-inner">
            <img
              src="${emblemSrc}"
              alt="Safari Garage Emblem"
              class="splash-logo-img"
              decoding="async"
            />
          </div>
        </div>
      </div>
      <div class="splash-skip-hint">Tap layar untuk lanjut</div>
    </div>
  `;
}

function renderSignUp() {
  return `
    <div class="screen signup-screen">
      <div class="signup-hero">
        <img
          src="${ASSETS_DIR}logo-text-light.png"
          alt="Safari Garage"
          class="signup-logo-img"
          onerror="this.style.display='none';this.nextElementSibling.style.display='block';"
        />
        <div class="signup-brand-fallback">SAFARI<br/>GARAGE</div>
        <div class="signup-subtitle">Dine-In Table Registration</div>
      </div>

      <div class="signup-card">
        <div class="signup-field-group">
          <label class="signup-label" for="guestNameInput">Name</label>
          <input
            id="guestNameInput"
            data-keep="name"
            autocomplete="given-name"
            enterkeyhint="next"
            onkeydown="if(event.key==='Enter'){document.getElementById('tableNumberInput').focus()}"
            class="signup-input"
            type="text"
            value="${escapeAttr(state.guestName)}"
            oninput="onNameInput(this.value)"
          />
        </div>

        <div class="signup-field-group">
          <label class="signup-label" for="tableNumberInput">Table Number</label>
          <input
            id="tableNumberInput"
            data-keep="table"
            inputmode="numeric"
            enterkeyhint="go"
            onkeydown="if(event.key==='Enter'){submitTableSignUp()}"
            class="signup-input"
            type="text"
            value="${escapeAttr(state.tableNumber)}"
            oninput="onTableInput(this.value)"
          />
        </div>

        <div id="signupError" class="signup-error" role="alert"></div>

        <button type="button" class="signup-btn" onclick="submitTableSignUp()">Confirm And Explore Menu</button>
      </div>
    </div>
  `;
}

function buildMenuCardsHtml(items) {
  return items.map((item, idx) => {
    const fallbackUri = getFallbackSvgDataUri(item.name, item.isCoffee);
    return `
      <button
        type="button"
        class="menu-item-card"
        style="animation-delay:${idx * 35}ms"
        onclick="openById('${item.id}')"
      >
        <img
          src="${item.image}"
          alt="${escapeAttr(item.name)}"
          class="menu-thumb"
          onerror="this.onerror=null; this.src='${fallbackUri}';"
        />
        <div class="menu-item-body">
          <div>
            <div class="menu-item-top">
              <span class="menu-item-name">${escapeHtml(item.name)}</span>
              <span class="menu-item-price">${formatRp(item.price)}</span>
            </div>
            <p class="menu-item-desc">${escapeHtml(item.shortDesc)}</p>
          </div>
          <div class="menu-item-bottom">
            <span class="menu-tag-pill">${escapeHtml(item.tag)}</span>
            <span class="menu-detail-link">Detail &rsaquo;</span>
          </div>
        </div>
      </button>
    `;
  }).join("");
}

function renderHomeMenu() {
  const items = MENU_DATA[state.activeCategory] || [];
  const totalCount = getCartCount();
  const subtotal = getCartSubtotal();
  const bumpClass = state.bumpCartBadge ? "bump" : "";
  state.bumpCartBadge = false;

  return `
    <div class="screen">
      <div class="menu-scroll-area">
        <div class="hero-banner" style="background-image: url('${ASSETS_DIR}hero-banner.png');">
          <div class="hero-scrim">
            <div class="hero-est">EST. COFFEE &amp; BAKEHOUSE</div>
            <img
              src="${ASSETS_DIR}logo-text-light.png"
              alt="Safari Garage"
              class="hero-wordmark-img"
              onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${ASSETS_DIR}mockup-logo.png';}else{this.style.display='none';this.nextElementSibling.style.display='block';}"
            />
            <div class="hero-title-fallback" style="display:none;">SAFARI<br/>GARAGE</div>
            <div class="hero-status-pill">
              <span class="dot-green"></span>
              <span>Open Today</span>
              <span class="dot-sep"></span>
              <span>07.00 - 22.00</span>
            </div>
          </div>
        </div>

        <div class="menu-sheet">
          <div class="menu-header-row">
            <h1 class="menu-heading">OUR MENU</h1>
            <span id="menuCountBadge" class="menu-count-badge">${items.length} Items</span>
          </div>
          <p class="menu-subcaption">handcrafted coffee &amp; freshly baked pastries</p>

          <div class="category-switch" data-active="${state.activeCategory}" role="tablist">
            <div class="category-glider" aria-hidden="true"></div>
            <button
              type="button"
              role="tab"
              aria-selected="${state.activeCategory === "Coffee"}"
              data-cat="Coffee"
              class="category-btn ${state.activeCategory === "Coffee" ? "active" : ""}"
              onclick="selectCategory('Coffee')"
            >Coffee</button>
            <button
              type="button"
              role="tab"
              aria-selected="${state.activeCategory === "Bakery"}"
              data-cat="Bakery"
              class="category-btn ${state.activeCategory === "Bakery" ? "active" : ""}"
              onclick="selectCategory('Bakery')"
            >Bakery</button>
          </div>

          <div id="menuListContainer" class="menu-list">
            ${buildMenuCardsHtml(items)}
          </div>
        </div>
      </div>

      <div class="fixed-bottom-bar ${totalCount ? "" : "is-empty"}" role="button" tabindex="0" onclick="goToCheckout()" onkeydown="if(event.key==='Enter')goToCheckout()">
        <div class="cart-bar-left">
          <div class="cart-count-box ${bumpClass}">${totalCount}</div>
          <span class="cart-bar-label">${totalCount ? "Lihat pesanan" : "Pilih menu dulu"}</span>
        </div>
        <div class="cart-bar-right">
          <span>${formatRp(subtotal)}</span>
          <span class="cart-arrow">&rsaquo;</span>
        </div>
      </div>
    </div>
  `;
}

function renderProductDetail() {
  const item = state.selectedItem;
  if (!item) return renderHomeMenu();

  const unitTotal = getCurrentCustomUnitPrice() * state.custom.qty;
  const tempPercent = state.custom.tempIndex === 0 ? 12 : state.custom.tempIndex === 1 ? 50 : 90;
  const fallbackUri = getFallbackSvgDataUri(item.name, item.isCoffee);

  return `
    <div class="screen">
      <div class="detail-scroll-area">
        <div class="detail-hero-wrap">
          <button type="button" class="back-pill-btn" onclick="backToMenu()">
            <span>&lsaquo;</span>
            <span>Back</span>
          </button>
          <img
            src="${item.image}"
            alt="${escapeAttr(item.name)}"
            class="detail-hero-img"
            onerror="this.onerror=null; this.src='${fallbackUri}';"
          />
        </div>

        <div class="detail-sheet">
          <div class="detail-title-banner">
            <span class="detail-product-name">${escapeHtml(item.name)}</span>
            <span class="detail-type-badge">${escapeHtml(item.badgeType)}</span>
          </div>

          <div class="detail-sub-label">${escapeHtml(item.subLabel)}</div>

          <div class="detail-price-row">
            <div class="detail-price-left">
              <span class="detail-price-now">${formatRp(item.price)}</span>
              <span class="detail-price-strike">${Number(item.strikePrice).toLocaleString("id-ID")}</span>
            </div>
            <div class="detail-meta-pills">
              <span class="detail-meta-pill">&#9733; <strong>${item.rating}</strong></span>
              <span class="detail-meta-pill">${item.kcal}</span>
            </div>
          </div>

          <p class="detail-desc">${escapeHtml(item.fullDesc)}</p>
          <div class="detail-divider"></div>

          ${item.isCoffee ? `
            <div class="temp-box">
              <div class="section-heading-line">
                <span class="section-heading-title">SERVE TEMPERATURE</span>
                <span class="section-heading-hint">*Slide to adjust</span>
              </div>
              <div class="temp-labels">
                ${TEMPS.map((t, idx) => `
                  <button
                    type="button"
                    data-temp-idx="${idx}"
                    class="temp-label-btn ${state.custom.tempIndex === idx ? "active" : ""}"
                    onclick="setTemp(${idx})"
                  >${t}</button>
                `).join("")}
              </div>
              <div class="temp-track-wrap">
                <div class="temp-rail">
                  <div id="tempFillBar" class="temp-fill" style="width:${tempPercent}%;"></div>
                  <div class="temp-ticks">
                    <span class="temp-tick"></span>
                    <span class="temp-tick"></span>
                    <span class="temp-tick"></span>
                  </div>
                </div>
              </div>
              <input
                id="tempSliderInput"
                type="range"
                min="0"
                max="2"
                step="1"
                value="${state.custom.tempIndex}"
                class="temp-slider"
                oninput="setTemp(Number(this.value))"
                aria-label="Serve Temperature"
              />
            </div>

            <div class="option-block">
              <div class="section-heading-line">
                <span class="section-heading-title">CUP SIZE</span>
                <span class="section-heading-hint">*tap to select</span>
              </div>
              <div class="two-col-grid">
                <button
                  type="button"
                  data-size="Regular"
                  class="choice-card ${state.custom.size === "Regular" ? "selected" : ""}"
                  onclick="setSize('Regular')"
                >
                  <span class="choice-title">REGULAR</span>
                  <span class="choice-sub">12 oz (355 ml)</span>
                </button>
                <button
                  type="button"
                  data-size="Large"
                  class="choice-card ${state.custom.size === "Large" ? "selected" : ""}"
                  onclick="setSize('Large')"
                >
                  <span class="choice-title">LARGE</span>
                  <span class="choice-sub">16 oz (473 ml)</span>
                </button>
              </div>
            </div>

            <div class="option-block">
              <div class="section-heading-line">
                <span class="section-heading-title">COFFEE BEANS</span>
                <span class="section-heading-hint">*tap to select</span>
              </div>
              <div class="two-col-grid">
                <button
                  type="button"
                  data-beans="House Blend (Nutty)"
                  class="choice-card ${state.custom.beans === "House Blend (Nutty)" ? "selected" : ""}"
                  onclick="setBeans('House Blend (Nutty)')"
                >
                  <span class="choice-title">House Blend (Nutty)</span>
                </button>
                <button
                  type="button"
                  data-beans="Full Arabica (Fruity)"
                  class="choice-card ${state.custom.beans === "Full Arabica (Fruity)" ? "selected" : ""}"
                  onclick="setBeans('Full Arabica (Fruity)')"
                >
                  <span class="choice-title">Full Arabica (Fruity)</span>
                </button>
              </div>
            </div>

            <div class="option-block">
              <div class="section-heading-line">
                <span class="section-heading-title">SWEETNESS LEVEL</span>
                <span class="section-heading-hint">*tap to select</span>
              </div>
              <div class="three-col-grid">
                ${["No Sugar", "Less Sugar", "Normal"].map((lvl) => `
                  <button
                    type="button"
                    data-sweetness="${lvl}"
                    class="choice-card ${state.custom.sweetness === lvl ? "selected" : ""}"
                    onclick="setSweetness('${lvl}')"
                  >
                    <span class="choice-title">${lvl}</span>
                  </button>
                `).join("")}
              </div>
            </div>

            <div class="option-block">
              <div class="section-heading-line">
                <span class="section-heading-title">EXTRA TOPPINGS</span>
              </div>
              <div class="toppings-list">
                ${TOPPINGS.map((top) => {
                  const checked = state.custom.toppings.includes(top.id);
                  return `
                    <button
                      type="button"
                      data-topping-id="${top.id}"
                      class="topping-row ${checked ? "checked" : ""}"
                      onclick="toggleTopping('${top.id}')"
                    >
                      <span class="topping-left">
                        <span class="topping-checkbox">${checked ? "&#10003;" : ""}</span>
                        <span class="topping-name">${top.label}</span>
                      </span>
                      <span class="topping-price">+ ${formatRp(top.price)}</span>
                    </button>
                  `;
                }).join("")}
              </div>
            </div>
          ` : `
            <div class="option-block">
              <div class="section-heading-line">
                <span class="section-heading-title">SERVING STYLE</span>
                <span class="section-heading-hint">*tap to select</span>
              </div>
              <div class="two-col-grid">
                <button
                  type="button"
                  data-temp-idx="1"
                  class="choice-card ${state.custom.tempIndex === 1 ? "selected" : ""}"
                  onclick="setTemp(1)"
                >
                  <span class="choice-title">WARM SERVED</span>
                  <span class="choice-sub">Freshly warmed</span>
                </button>
                <button
                  type="button"
                  data-temp-idx="0"
                  class="choice-card ${state.custom.tempIndex === 0 ? "selected" : ""}"
                  onclick="setTemp(0)"
                >
                  <span class="choice-title">ROOM / CLASSIC</span>
                  <span class="choice-sub">Original texture</span>
                </button>
              </div>
            </div>
          `}

          <div class="option-block">
            <div class="section-heading-line">
              <span class="section-heading-title">NOTES FOR BARISTA</span>
            </div>
            <textarea
              data-keep="notes"
              maxlength="140"
              class="notes-textarea"
              placeholder="*tap in here to write notes"
              oninput="setNotes(this.value)"
            >${escapeHtml(state.custom.notes)}</textarea>
          </div>
        </div>
      </div>

      <div class="add-order-bar">
        <div class="qty-stepper">
          <button type="button" class="qty-btn" onclick="changeCustomQty(-1)" aria-label="Kurangi jumlah">&minus;</button>
          <span id="detailQtyVal" class="qty-val">${state.custom.qty}</span>
          <button type="button" class="qty-btn" onclick="changeCustomQty(1)" aria-label="Tambah jumlah">+</button>
        </div>
        <button type="button" class="add-order-cta" onclick="addCustomizedToCart()">
          <span class="add-order-text">Add to order :</span>
          <span id="detailPricePill" class="add-order-price-pill">${formatRp(unitTotal)}</span>
        </button>
      </div>
    </div>
  `;
}

function syncDetailUI() {
  const item = state.selectedItem;
  if (!item) return;

  const tempPercent = state.custom.tempIndex === 0 ? 12 : state.custom.tempIndex === 1 ? 50 : 90;
  const fillBar = document.getElementById("tempFillBar");
  if (fillBar) fillBar.style.width = tempPercent + "%";

  const slider = document.getElementById("tempSliderInput");
  if (slider) slider.value = String(state.custom.tempIndex);

  document.querySelectorAll("[data-temp-idx]").forEach((el) => {
    const idx = Number(el.getAttribute("data-temp-idx"));
    el.classList.toggle("active", idx === state.custom.tempIndex);
    if (el.classList.contains("choice-card")) {
      el.classList.toggle("selected", idx === state.custom.tempIndex);
    }
  });

  document.querySelectorAll("[data-size]").forEach((el) => {
    el.classList.toggle("selected", el.getAttribute("data-size") === state.custom.size);
  });

  document.querySelectorAll("[data-beans]").forEach((el) => {
    el.classList.toggle("selected", el.getAttribute("data-beans") === state.custom.beans);
  });

  document.querySelectorAll("[data-sweetness]").forEach((el) => {
    el.classList.toggle("selected", el.getAttribute("data-sweetness") === state.custom.sweetness);
  });

  document.querySelectorAll("[data-topping-id]").forEach((el) => {
    const id = el.getAttribute("data-topping-id");
    const checked = state.custom.toppings.includes(id);
    el.classList.toggle("checked", checked);
    const box = el.querySelector(".topping-checkbox");
    if (box) box.innerHTML = checked ? "&#10003;" : "";
  });

  const qtyEl = document.getElementById("detailQtyVal");
  if (qtyEl) qtyEl.textContent = String(state.custom.qty);

  const priceEl = document.getElementById("detailPricePill");
  if (priceEl) priceEl.textContent = formatRp(getCurrentCustomUnitPrice() * state.custom.qty);
}

function renderCheckout() {
  const totalCount = getCartCount();
  const subtotal = getCartSubtotal();
  const tax = 0;
  const totalTagihan = subtotal + tax;
  const displayTable = state.tableNumber.trim() ? state.tableNumber.trim() : "Table 04";
  const cashPaidNum = Number(String(state.cashChangeAmount).replace(/\D/g, "")) || 0;
  const changeDue = cashPaidNum > totalTagihan ? cashPaidNum - totalTagihan : 0;

  return `
    <div class="screen">
      <div class="fixed-top-header">
        <button type="button" class="back-pill-btn" style="position:static;" onclick="backToMenu()">
          <span>&lsaquo;</span>
          <span>Back</span>
        </button>
        <div class="checkout-header-center">
          <span class="checkout-brand-micro">SAFARI GARAGE</span>
          <h1 class="checkout-title">CHECK OUT</h1>
        </div>
        <span class="table-pill-badge">${escapeHtml(displayTable)}</span>
      </div>

      <div class="checkout-scroll-area">
        <div class="checkout-section-head">
          <h2 class="checkout-section-title">order summary</h2>
          <span class="checkout-meta-line">${totalCount} items &bull; dine in</span>
        </div>

        <div class="summary-card">
          ${state.cart.length === 0 ? `
            <div class="summary-empty">Keranjang masih kosong (0 item). Silakan pilih menu terlebih dahulu.</div>
          ` : `
            ${state.cart.map((entry, idx) => `
              <div class="summary-item-row">
                <div class="summary-item-left">
                  <button
                    type="button"
                    class="remove-item-btn"
                    title="Kurangi / Hapus item"
                    onclick="changeCartQty(${idx}, -1)"
                    aria-label="Kurangi ${escapeAttr(entry.name)}"
                  >&minus;</button>
                  <span class="qty-mini-badge">${entry.qty}x</span>
                  <button type="button" class="remove-item-btn" onclick="changeCartQty(${idx}, 1)" aria-label="Tambah ${escapeAttr(entry.name)}">+</button>
                  <div>
                    <div class="summary-item-title">${escapeHtml(entry.name)}</div>
                    <div class="summary-item-spec">${escapeHtml(entry.specText)}</div>
                  </div>
                </div>
                <span class="summary-item-price">${formatRp(entry.unitPrice * entry.qty)}</span>
              </div>
            `).join("")}
          `}

          <div class="summary-hr"></div>
          <div class="summary-calc-row">
            <span>Subtotal</span>
            <span>${formatRp(subtotal)}</span>
          </div>
          <div class="summary-calc-row">
            <span>Value Added Tax</span>
            <span>${formatRp(tax)}</span>
          </div>
          <div class="summary-hr"></div>
          <div class="summary-total-row">
            <span style="font-size:11px;">Total Tagihan</span>
            <span style="font-size:13px;">${formatRp(totalTagihan)}</span>
          </div>
        </div>

        <h2 class="checkout-section-title">Payment Method</h2>
        <p class="checkout-subnote">*choose a payment method that's convenient for you</p>

        <!-- QRIS Card -->
        <div class="payment-card ${state.paymentMethod === "QRIS" ? "selected" : ""}" onclick="selectPaymentMethod('QRIS')">
          <div class="payment-card-header">
            <div class="payment-card-left">
              <div class="payment-icon-box">&#9635;</div>
              <div>
                <div class="payment-title-line">
                  <span class="payment-title">QRIS</span>
                  <span class="payment-badge">instant</span>
                </div>
                <div class="payment-sub">Scan &amp; instantly (GoPay, OVO, Dana, BCA, dll)</div>
              </div>
            </div>
            <span class="radio-circle ${state.paymentMethod === "QRIS" ? "checked" : ""}"></span>
          </div>

          ${state.paymentMethod === "QRIS" ? `
            <div class="qris-panel" onclick="event.stopPropagation()">
              <div class="qris-box">
                <img
                  src="${ASSETS_DIR}qr-code.png"
                  alt="QRIS Code"
                  class="qris-img"
                  onerror="this.outerHTML='<div style='font-weight:800;font-size:12px;color:#2C1810;padding:12px;'>QRIS<br/>SAFARI GARAGE</div>';"
                />
              </div>
              <p class="qris-caption">
                Scan kode QR di atas menggunakan aplikasi E-wallet atau mobile banking Anda yang bernilai ${formatRp(totalTagihan)}
              </p>
              <button type="button" class="download-qris-btn" onclick="downloadQris()">
                &#8681; Download QRIS
              </button>
            </div>
          ` : ""}
        </div>

        <!-- Cash Card -->
        <div class="payment-card ${state.paymentMethod === "Cash" ? "selected" : ""}" onclick="selectPaymentMethod('Cash')">
          <div class="payment-card-header">
            <div class="payment-card-left">
              <div class="payment-icon-box">&#128181;</div>
              <div>
                <div class="payment-title-line">
                  <span class="payment-title">Cash</span>
                  <span class="payment-badge" style="color:#626262;">(pay to waiters)</span>
                </div>
                <div class="payment-sub">pay cash directly at your table</div>
              </div>
            </div>
            <span class="radio-circle ${state.paymentMethod === "Cash" ? "checked" : ""}"></span>
          </div>

          ${state.paymentMethod === "Cash" ? `
            <div class="cash-panel" onclick="event.stopPropagation()">
              <div class="cash-condition-heading">choose your cash condition :</div>

              <div class="cash-option-box" onclick="setCashType('exact')">
                <div class="cash-option-top">
                  <span class="radio-circle ${state.cashType === "exact" ? "checked" : ""}"></span>
                  <div>
                    <div class="cash-option-title">Uang Pas (Exact Amount)</div>
                    <div class="cash-option-desc">
                      Siapkan uang pas senilai ${formatRp(totalTagihan)}. Waiters akan menuju ke table anda untuk menerima pembayaran uang pas anda.
                    </div>
                  </div>
                </div>
              </div>

              <div class="cash-option-box change-box" onclick="setCashType('change')">
                <div class="cash-option-top">
                  <span class="radio-circle ${state.cashType === "change" ? "checked" : ""}"></span>
                  <div>
                    <div class="cash-option-title">Uang Tidak Pas (butuh kembalian)</div>
                    <div class="cash-option-desc">
                      Tulis nominal uang agar waiters membawakan kembalian kepada anda :
                    </div>
                  </div>
                </div>
                <input
                  type="text"
                  class="cash-change-input"
                  data-keep="cash"
                  inputmode="numeric"
                  placeholder="Contoh: 100000"
                  value="${escapeAttr(state.cashChangeAmount)}"
                  onfocus="setCashType('change')"
                  oninput="setCashChangeAmount(this.value)"
                />
                <div id="cashChangeHint" class="cash-change-hint">
                  ${state.cashType === "change" && changeDue > 0 ? `Estimasi kembalian: ${formatRp(changeDue)}` : ""}
                </div>
              </div>
            </div>
          ` : ""}
        </div>
      </div>

      <div class="confirm-bottom-bar">
        <div class="total-payment-stack">
          <span class="total-payment-label">TOTAL PAYMENT</span>
          <span class="total-payment-val">${formatRp(totalTagihan)}</span>
        </div>
        <button type="button" class="confirm-order-btn" onclick="confirmOrder()">Confirm Order</button>
      </div>

      ${renderRemoveModal()}
    </div>
  `;
}

function renderRemoveModal() {
  if (state.pendingRemoveIndex === null) return "";
  const target = state.cart[state.pendingRemoveIndex];
  if (!target) return "";

  return `
    <div class="modal-backdrop" onclick="cancelRemoveItem()">
      <div class="remove-modal-card" onclick="event.stopPropagation()">
        <div>
          <div class="remove-modal-title">Hapus menu dari pesanan?</div>
          <div class="remove-modal-item">${target.qty}x ${escapeHtml(target.name)}</div>
        </div>
        <div class="remove-modal-actions">
          <button type="button" data-action="cancel-remove" class="modal-choice-btn" onclick="cancelRemoveItem()">Batal</button>
          <div class="modal-v-divider"></div>
          <button type="button" class="modal-choice-btn" onclick="confirmRemoveItem()">Ya, hapus</button>
        </div>
      </div>
    </div>
  `;
}

function renderConfirmed() {
  const order = state.lastOrder || {
    orderNo: "#ID-001-01",
    table: "Table 04",
    totalPaid: 0,
    method: "QRIS"
  };

  return `
    <div class="screen">
      <div class="confirm-screen">
        <div class="confirm-brand-top">SAFARI<br/>GARAGE</div>
        <img
          src="${ASSETS_DIR}badge.png"
          alt="Order Confirmed"
          class="badge-img"
          onerror="this.outerHTML='<div class='badge-circle'>&#10003;</div>';"
        />
        <div class="confirm-thanks">Thank You So Much...</div>
        <p class="confirm-desc">Your order is being prepared and will be delivered to your table soon</p>

        <div class="receipt-card">
          <div class="receipt-row-top">
            <span>Order No : <strong>${escapeHtml(order.orderNo)}</strong></span>
            <span><strong>${escapeHtml(order.table)}</strong></span>
          </div>
          <div class="receipt-row-paid">
            <span>Total Paid</span>
            <span>${formatRp(order.totalPaid)}</span>
          </div>
          <div class="receipt-method-box">
            <span class="receipt-method-left">Metode : ${escapeHtml(order.method)}</span>
            <span class="receipt-status-done">Done</span>
          </div>
          <div class="receipt-sign-1">Thank you for visiting Safari Garage</div>
          <div class="receipt-sign-2">hope you enjoy the coffee nicely and the place comfortably</div>
        </div>
      </div>

      <button type="button" class="back-menu-btn" onclick="backToMenuFromReceipt()">
        Back to Menupage
      </button>
    </div>
  `;
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeAttr(str) {
  return escapeHtml(str).replace(/'/g, "&#39;");
}

/* Event Handlers */
function skipSplash() {
  finishSplash();
}

function clearSignupError() {
  const e = document.getElementById("signupError");
  if (e) e.textContent = "";
}

function onNameInput(val) {
  state.guestName = val;
  clearSignupError();
}

function onTableInput(val) {
  state.tableNumber = val;
  clearSignupError();
}

function submitTableSignUp() {
  const errEl = document.getElementById("signupError");
  if (!state.guestName.trim() || !state.tableNumber.trim()) {
    if (errEl) errEl.textContent = "Harap isi Name dan Table Number terlebih dahulu.";
    return;
  }
  if (errEl) errEl.textContent = "";
  state.screen = "home";
  render();
}

function selectCategory(cat) {
  if (state.activeCategory === cat) return;
  state.activeCategory = cat;

  const switcher = document.querySelector(".category-switch");
  const listContainer = document.getElementById("menuListContainer");
  const badge = document.getElementById("menuCountBadge");

  if (switcher && listContainer) {
    switcher.setAttribute("data-active", cat);
    switcher.querySelectorAll(".category-btn").forEach((btn) => {
      const isAct = btn.getAttribute("data-cat") === cat;
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-selected", String(isAct));
    });
    const items = MENU_DATA[cat] || [];
    if (badge) badge.textContent = `${items.length} Items`;
    listContainer.innerHTML = buildMenuCardsHtml(items);
    return;
  }
  render();
}

function openById(id) {
  const all = [...MENU_DATA.Coffee, ...MENU_DATA.Bakery];
  const found = all.find((x) => x.id === id);
  if (found) openProductDetail(found);
}

function backToMenu() {
  state.screen = "home";
  render();
}

function setTemp(idx) {
  state.custom.tempIndex = idx;
  syncDetailUI();
}

function setSize(sz) {
  state.custom.size = sz;
  syncDetailUI();
}

function setBeans(b) {
  state.custom.beans = b;
  syncDetailUI();
}

function setSweetness(s) {
  state.custom.sweetness = s;
  syncDetailUI();
}

function toggleTopping(id) {
  const exists = state.custom.toppings.includes(id);
  if (exists) {
    state.custom.toppings = state.custom.toppings.filter((x) => x !== id);
  } else {
    state.custom.toppings.push(id);
  }
  syncDetailUI();
}

function setNotes(val) {
  state.custom.notes = val;
}

function changeCustomQty(delta) {
  const next = state.custom.qty + delta;
  if (next >= 1) {
    state.custom.qty = next;
    syncDetailUI();
  }
}

function addCustomizedToCart() {
  const item = state.selectedItem;
  if (!item) return;
  const unitPrice = getCurrentCustomUnitPrice();
  const tempName = TEMPS[state.custom.tempIndex] || "Hot";
  const parts = item.isCoffee
    ? [tempName.toLowerCase(), state.custom.size.toLowerCase(), state.custom.sweetness.toLowerCase(), state.custom.beans]
    : [tempName.toLowerCase() + " served"];
  if (state.custom.toppings.length > 0) {
    parts.push("+" + state.custom.toppings.length + " topping");
  }
  if (state.custom.notes.trim()) {
    parts.push("note: " + state.custom.notes.trim());
  }

  const specText = parts.join(" - ");
  const same = state.cart.find((c) => c.id === item.id && c.specText === specText && c.unitPrice === unitPrice);
  if (same) same.qty += state.custom.qty;
  else state.cart.push({ id: item.id, name: item.name, unitPrice, qty: state.custom.qty, specText });

  state.bumpCartBadge = true;
  state.screen = "home";
  render();
  showToast(`${state.custom.qty}x ${item.name} ditambahkan ke keranjang`);
}

function goToCheckout() {
  if (getCartCount() === 0) {
    showToast("Keranjang masih 0 item. Pilih menu dulu.");
    return;
  }
  state.screen = "checkout";
  render();
}

function selectPaymentMethod(method) {
  state.paymentMethod = state.paymentMethod === method ? null : method;
  render();
}

function setCashType(type) {
  if (state.cashType === type) return;
  state.cashType = type;
  render();
}

function setCashChangeAmount(val) {
  state.cashChangeAmount = val;
  const hint = document.getElementById("cashChangeHint");
  if (hint) {
    const total = getCartSubtotal();
    const paid = Number(String(val).replace(/\D/g, "")) || 0;
    hint.textContent = state.cashType === "change" && paid > total
      ? `Estimasi kembalian: ${formatRp(paid - total)}`
      : "";
  }
}

function downloadQris() {
  showToast("QRIS Safari Garage siap dipindai / disimpan.");
}

function changeCartQty(idx, delta) {
  const e = state.cart[idx];
  if (!e) return;
  if (e.qty + delta < 1) {
    promptRemoveItem(idx);
    return;
  }
  e.qty += delta;
  render();
}

function promptRemoveItem(idx) {
  state.pendingRemoveIndex = idx;
  render();
}

function cancelRemoveItem() {
  state.pendingRemoveIndex = null;
  render();
}

function confirmRemoveItem() {
  if (state.pendingRemoveIndex !== null) {
    state.cart.splice(state.pendingRemoveIndex, 1);
    state.pendingRemoveIndex = null;
    if (state.cart.length === 0) {
      state.screen = "home";
    }
    render();
  }
}

function confirmOrder() {
  if (getCartCount() === 0) {
    showToast("Tidak ada item di keranjang.");
    return;
  }
  if (!state.paymentMethod) {
    showToast("Pilih metode pembayaran (QRIS atau Cash) dulu.");
    return;
  }

  const rawTable = state.tableNumber.trim() || "04";
  const formattedTable = /^table/i.test(rawTable)
    ? rawTable
    : `Table ${rawTable.padStart(2, "0")}`;

  state.lastOrder = {
    orderNo: "#ID-" + String(++orderSeq).padStart(3, "0") + "-" + String(Date.now()).slice(-2),
    table: formattedTable,
    totalPaid: getCartSubtotal(),
    method: state.paymentMethod
  };

  state.cart = [];
  state.paymentMethod = null;
  state.screen = "confirmed";
  render();
}

function backToMenuFromReceipt() {
  state.screen = "home";
  render();
}

function render() {
  const app = document.getElementById("app");
  if (!app) return;

  const scroller = app.querySelector(".menu-scroll-area, .detail-scroll-area, .checkout-scroll-area");
  const scrollTop = scroller ? scroller.scrollTop : 0;
  const ae = document.activeElement;
  const focusKey = ae && ae.dataset && ae.dataset.keep ? ae.dataset.keep : null;
  const caret = focusKey ? [ae.selectionStart, ae.selectionEnd] : null;

  let html = "";
  switch (state.screen) {
    case "splash":
      html = renderSplash();
      break;
    case "signup":
      html = renderSignUp();
      break;
    case "detail":
      html = renderProductDetail();
      break;
    case "checkout":
      html = renderCheckout();
      break;
    case "confirmed":
      html = renderConfirmed();
      break;
    case "home":
    default:
      html = renderHomeMenu();
      break;
  }

  const changed = lastScreen !== state.screen;
  if (changed && lastScreen === "home") savedHomeScroll = scrollTop;
  app.innerHTML = html;

  const root = app.firstElementChild;
  const newScroller = app.querySelector(".menu-scroll-area, .detail-scroll-area, .checkout-scroll-area");
  if (newScroller) {
    if (!changed) newScroller.scrollTop = scrollTop;
    else if (state.screen === "home") newScroller.scrollTop = savedHomeScroll;
  }
  if (changed && root) root.classList.add("screen-enter");
  lastScreen = state.screen;

  if (focusKey) {
    const el = app.querySelector(`[data-keep="${focusKey}"]`);
    if (el) {
      el.focus({ preventScroll: true });
      if (caret && el.setSelectionRange) {
        try { el.setSelectionRange(caret[0], caret[1]); } catch (e) {}
      }
    }
  }
}

(function enableSmoothGestures() {
  const frame = document.getElementById("app");
  if (!frame) return;

  let touchStartX = 0;
  let touchStartY = 0;

  frame.addEventListener("touchstart", (e) => {
    const t = e.touches[0];
    touchStartX = t.clientX;
    touchStartY = t.clientY;
  }, { passive: true });

  frame.addEventListener("touchend", (e) => {
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStartX;
    const dy = Math.abs(t.clientY - touchStartY);

    if (touchStartX < 38 && dx > 80 && dy < 50) {
      const backBtn = frame.querySelector(".back-pill-btn");
      if (backBtn) backBtn.click();
    }
  }, { passive: true });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && state.pendingRemoveIndex !== null) {
      cancelRemoveItem();
    }
  });
})();

document.addEventListener("DOMContentLoaded", () => {
  startSplashSequence();
});
