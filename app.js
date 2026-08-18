/* ============================================================
   Fake data layer — makes the whole site feel alive.
   ============================================================ */
const IMG = {
    hero1: "https://lh3.googleusercontent.com/aida-public/AB6AXuBRo53-pHZJCO5aqJ3_1iVvcaLq8qNEYnNqhwWhWfmi8Hi77cEGzKGy3BykKC77ANHtG_my7ReWak8XwLBmiUNZKcuugr9W5P4UNwERcccPgmTzmEy6MSsWs6MEUye1mwsHx7YIectfluXAxPSdMVrhRvNgaQvGMJSGtMNXAwmDHakwh4B1AOLgQ6dKfkrL1WIAq3xLHQhZYIgS00uyiZAWcYl3sJvQrzBgKaC1jPGDplAeNhRkJFv4",
    specialKacchi: "https://lh3.googleusercontent.com/aida-public/AB6AXuBL_T9-kEO90_ETSvyun2jO6Lxf7AitfzANbX6S_2RM_mpTMatt3hUZqYtNrhcyTJHXbkft4bQJEeNpL1MPywH4lXjTi4Xn2kExRts62dDKzhasituYjKDGHSDs1LYqMTWt4nMvBo6EX99ydfG5psoKV2VciY0BIDdKMj8OjEshEdjqKkU2ocXaMc9JTyRLFkIDIYeQTNnSAXUCtjqR3E6GJjmk_H_ffRMYaM5EIVd0F5UyX8UKFJxV",
    tehari: "https://lh3.googleusercontent.com/aida-public/AB6AXuBHT_o8lDxxOZxKQOPZaMyjuy4u5cI4ofViL9D5I9TTPJXEcI4kRd9CRDiDxMTk4VBev2AkWDTK_4WUJOVikHsNZmw3KsZu7O8NdE946xih9GrKCGtozYISsYnbrxH_K4EIUaREtP-86iSBNYm8PSWiVDgZk3QwA0TXJU_fgRanwO75Rnebodvd2MT9KDr5mfgds6T5ApLFsYMcVb6ryA1Pl-hcS39zM4-KsakWcUoFduhFngt0nF_m",
    roast: "https://lh3.googleusercontent.com/aida-public/AB6AXuAplZQkWoyOriZdeBJnF9c3r3RjoCrzXNx3WkBJquqazP3VIT3MYaQ3qVQtqabFIajWqemvaOzlDi7cFMd2r7lKov6Dt23NUnBrJw6FEwVtK6x0Ci_aFQPYTa5V5-KyR-nWWUTdta5qwwipDgKlmzrrcN8yKfvcuuy9ndkXWObhfHC8j7FtcYdUEGoKgV-VCfzbzUCbDN4UUtsTYt0c-zD1SnYqN6DzkBfIaKBQZqhD7yAu-Xb7g8aU",
    kacchiPlate: "https://lh3.googleusercontent.com/aida-public/AB6AXuBgqOtb62_Ak8ODTZPDLsqNWgrRKOxnuiFv_9VZQ_bEpjUyIEq1_dt6hdI-88xXOA1VyYBNAODoR4ZTU_lO31MhRjY9ES96VEh78VuzKSSzOogpNP_kn20NxgvgY3Ogi7QY4E9DWPLQS6ChsfXUHzLLqTSZp7F65tegBYRU5iV1an6fNGm3wcCg3H7f-7Fcn9h6S-fgZmYG2ReCorps3lBYn45afsAhtUhomeMj0H0KS689w4gbeDBB",
    borhani: "https://lh3.googleusercontent.com/aida-public/AB6AXuBrE_rrreSIY95C8yJ1gUFMOdFWMB8ePxGv1ju9wUNNWE9vXfAWmGmbAglIL6F3dGO0NNjdVF8v_qqNwFoIjXWHP5ZXfrvxTxgkJdotMnqDkZXTB2XQUjsgFDtGIdG6IZlgdWxmf2sSa49qT3IQnrfeTXobaRDtxWLJM2nWTCsYwRrVp8qLqNwL30FCshu7puQkXd8WVdwtGvpx5qkLdy3CN14gvKkLjfYwseaFYqwVr_tQ0lk3KCCA",
    rezala: "https://lh3.googleusercontent.com/aida-public/AB6AXuCRPlzcommWU-4WD-jvtdhufbuWEUZubo5zTQbj2BzkZUOjYjbhL3zJFcqqFrg_LjNpgNFgyboa7FQxAjHLKH8xtuh0nn2xtghKafvF67qJWabwg3eOpgDGJ5TS-y9WeeUlVmox27RZRMfb-Zt3S0kNzHRLgw9FScDfFFFG891vJViYYZx5YiOhN0R5rHuwUjkA4Rlw35t616PBURUI-yb3ugQH4W6pZijbU4j32wJYzpG0XLjaBSzG",
    firni: "https://lh3.googleusercontent.com/aida-public/AB6AXuBRcZASzkl0xLMZGf5VBgozSewrmJcgKGUpCgj9ZHZAS41RAggxsoNijTBYjxvM_6X8XsDzrteP6DOWIimRi_DDFa9z9xo_vLawuRfn_fbRABa_oXkfVGFJBmqXix73csbiM1lQV7AwH_G63kqA59DynwdmAWp8IYxI8R5yR3UOYFV-ho01oXOA7IeTd1j_n9foTQsZGR-kplXqEYQwex9NzZPnf47zcRCru9i0OZg3-9jbZrSEWqxw",
    g1: "https://lh3.googleusercontent.com/aida-public/AB6AXuBlxiyfRJCt8oJVurHZfvGKz60Jfab2ED0gwQH8fwtqyxYJLd24kk6atA4WiLcx0HV2K_Ok7vSTWJ5AzUN4-3SvYJQnMamuoTWl39zILP9e0xqvVVUGM0wrr7geYPKSwbeiWreAM_-Kgd2zqavWx4ueAO0fivunGz2tTl1WtBttAuPTbGPMb8vJ-MunVX2S3Vf572Qv2bSR-8QcuMtwMXprBRBJNWsdveR_BwYEkbfq_GOk-mZDFoQD",
    g2: "https://lh3.googleusercontent.com/aida-public/AB6AXuDFbYR1uLXrRz1fZxy-_25pztAG2awpT55KMlbmyE4uYcIKMfsyO-GNopRX4Ke9Vb-aYS8g2fgvWui37S41j6EFUR4Ag6AYh4JiunuqxRVzIWAb6BJavM4ZAGuwtUn8-NNq3E4_XV7HIF9ml6UDL4feZkNpsGKJH7rs4QxEhT_doPZ6KAmZDGqxjpHDaiWt0nqITNFXfkk3t1ksjmmEogsRFpGCJjLTY8CsY-UX_yfIUK66FKhRVeXs",
    g3: "https://lh3.googleusercontent.com/aida-public/AB6AXuDI4PZeDRQJmES0EthanKgEeTBKr_G2T_tKHShuOPKvvChz5ycaKyDRKEQJxweVdTnQm6Aycn22lrA9XWdFtIzEG4q1W56qQd4eQjARYlbcb4i6K8q0cJYxizBIcEVk8eSENSAz9skfDPwcd7xAvs2O0TEJgqU5-QP5LMcaBkHQKj2kJsBp3fm0FKjeKmsYqLG6kn8KhInu6FB4n-vVcYwCWmdBZG_zbH6QB91HTB1pGK46HVMkBUI3",
    g4: "https://lh3.googleusercontent.com/aida-public/AB6AXuCY-07QziLBAlK6Z03xRW6reTHqA_JR6z2Lm7seMmduQX9Pt6cb0-SbEcWZ7VhCUd0ebvWXskJ4eCJ4rYqmjHP3q6Nt-3zCtwV58mY_OApN_d1qEHuYwGpBjwTGDSDlGgPr6NhM38-TPIO9onUmIKzXcxA-L527mBPeIv8t4XYtmvGlLTfn5YiZiAsO6uflM7gQx26L976NBsdOKe7JGUQmq3AhBDHGECg9Dq1FvEOxDvzNUMDzbZZs"
};

const MENU = [
    { id: "kacchi-full", name: "Mutton Kacchi Biryani (Full)", price: 450, cat: "Kacchi", img: IMG.kacchiPlate, desc: "Slow-cooked aromatic basmati rice with tender mutton, potato, and egg.", badge: "Best Seller" },
    { id: "kacchi-half", name: "Mutton Kacchi Biryani (Half)", price: 250, cat: "Kacchi", img: IMG.g1, desc: "The classic Kacchi experience in a lighter portion — same legendary flavor." },
    { id: "special-kacchi", name: "Nani's Special Mutton Kacchi", price: 650, cat: "Kacchi", img: IMG.specialKacchi, desc: "Our signature Kacchi with double portions of tender mutton, fragrant rice, and a perfectly boiled egg.", badge: "Chef's Special" },
    { id: "beef-tehari", name: "Old Dhaka Beef Tehari", price: 350, cat: "Kacchi", img: IMG.tehari, desc: "Mustard oil infused rice with small, flavorful chunks of beef and fiery green chilies." },
    { id: "morog-polao", name: "Morog Polao", price: 320, cat: "Kacchi", img: IMG.g3, desc: "Fragrant polao rice cooked with juicy chicken — a Dhaka wedding classic.", badge: "New" },
    { id: "chicken-roast", name: "Biye Bari Chicken Roast", price: 220, cat: "Sides", img: IMG.roast, desc: "Traditional wedding-style chicken roast in a rich, sweet and savory gravy.", badge: "Recommended" },
    { id: "mutton-rezala", name: "Mutton Rezala", price: 280, cat: "Sides", img: IMG.rezala, desc: "Mutton cooked in a thick, fragrant gravy with whole spices and cream." },
    { id: "shami-kabab", name: "Shami Kabab (4 pcs)", price: 160, cat: "Sides", img: IMG.g3, desc: "Pan-fried minced beef patties with lentils and warm spices." },
    { id: "alur-dom", name: "Kacchi Alur Dom", price: 90, cat: "Sides", img: IMG.g1, desc: "The famous Kacchi potatoes — slow-cooked in spiced mutton fat." },
    { id: "salad-raita", name: "Salad & Mint Raita", price: 50, cat: "Sides", img: IMG.g4, desc: "Fresh cucumber-onion salad served with cooling mint raita." },
    { id: "firni", name: "Zafrani Firni", price: 80, cat: "Desserts", img: IMG.firni, desc: "Traditional rice pudding infused with saffron and garnished with nuts." },
    { id: "jorda", name: "Shahi Jorda", price: 120, cat: "Desserts", img: IMG.g2, desc: "Sweet saffron rice with candied fruits, nuts and tiny sweetmeats." },
    { id: "mishti-doi", name: "Mishti Doi", price: 90, cat: "Desserts", img: IMG.g2, desc: "Caramelized sweet yogurt set in clay pots — Bogra style." },
    { id: "roshmalai", name: "Roshmalai", price: 150, cat: "Desserts", img: IMG.g2, desc: "Soft cheese dumplings soaked in thickened saffron milk." },
    { id: "borhani", name: "Shahi Borhani", price: 60, cat: "Beverages", img: IMG.borhani, desc: "Spicy and tangy traditional yogurt drink with mint and spices.", badge: "Must Try" },
    { id: "mango-lassi", name: "Mango Lassi", price: 120, cat: "Beverages", img: IMG.g4, desc: "Thick creamy yogurt blended with ripe Rajshahi mangoes." },
    { id: "masala-cha", name: "Masala Cha", price: 30, cat: "Beverages", img: IMG.g3, desc: "Strong milk tea brewed with cardamom, ginger and cinnamon." },
    { id: "soft-drink", name: "Soft Drinks (500ml)", price: 40, cat: "Beverages", img: IMG.g4, desc: "Chilled Coca-Cola, Sprite or 7up to complete your feast." }
];
const CATS = ["Kacchi", "Sides", "Desserts", "Beverages"];
const SPECIAL_IDS = ["special-kacchi", "beef-tehari", "chicken-roast"];
const FAV_IDS = ["special-kacchi", "borhani", "firni"];
const BADGE_STYLE = {
    "Best Seller": { bg: "bg-primary", icon: "local_fire_department" },
    "Chef's Special": { bg: "bg-tertiary", icon: "star" },
    "Recommended": { bg: "bg-secondary", icon: "thumb_up" },
    "Must Try": { bg: "bg-secondary", icon: "favorite" },
    "New": { bg: "bg-tertiary", icon: "fiber_new" }
};

const SLIDES = [
    { img: IMG.hero1, tag: "Est. 1985", title: "The Taste of Heritage", text: "Authentic Old Dhaka style Kacchi Biryani, slow-cooked to perfection with generations-old secret spices.", cta: "Order Now" },
    { img: IMG.specialKacchi, tag: "Weekend Feast", title: "Wedding Flavors, Home Delivered", text: "Nani's Special Kacchi with double mutton — the biye bari experience without the invitation.", cta: "Try the Special" },
    { img: IMG.g2, tag: "Sweet Endings", title: "Firni, Jorda & Mishti Doi", text: "Finish your feast the Old Dhaka way with saffron-kissed traditional desserts.", cta: "Explore Desserts" }
];

const ADDRESSES = [
    { label: "Home", detail: "House 12, Road 27, Dhanmondi, Dhaka 1209", icon: "home" },
    { label: "Office", detail: "Level 4, House 79, Road 11, Banani, Dhaka 1213", icon: "apartment" }
];

const STEPS = [
    { label: "Order Placed", icon: "receipt_long" },
    { label: "Preparing", icon: "skillet" },
    { label: "On the Way", icon: "two_wheeler" },
    { label: "Delivered", icon: "home" }
];
const ETA_BY_STATUS = ["35–45 min", "30–40 min", "10–15 min", "Delivered 🎉"];

/* ============================================================
   State (persisted in localStorage)
   ============================================================ */
function store(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} }
function load(key) { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } }

let cart = load("nk_cart_v1") || { "kacchi-full": 1, "borhani": 2 };
let orders = load("nk_orders_v1") || [
    { id: "CK-2214", ts: Date.now() - 2 * 864e5, items: [{ id: "special-kacchi", qty: 2 }, { id: "borhani", qty: 2 }], subtotal: 1420, discount: 0, fee: 0, total: 1420, status: 3, payment: "bKash", address: ADDRESSES[0].detail },
    { id: "CK-1873", ts: Date.now() - 5 * 864e5, items: [{ id: "beef-tehari", qty: 1 }, { id: "shami-kabab", qty: 1 }], subtotal: 510, discount: 0, fee: 50, total: 560, status: 3, payment: "Cash on Delivery", address: ADDRESSES[1].detail }
];
let activeCat = "Kacchi";
let promo = null;
let currentPage = "home";
let selectedAddress = load("nk_addr_v1") ?? 0;
let modalAddress = selectedAddress;
let currentItemId = null;
let itemQty = 1;
let trackingOrderId = null;
let heroIndex = 0;
let heroTimer = null;
const timers = {};

const el = (id) => document.getElementById(id);
const item = (id) => MENU.find((m) => m.id === id);
const tk = (n) => "৳" + n.toLocaleString("en-IN");
const saveCart = () => store("nk_cart_v1", cart);
const saveOrders = () => store("nk_orders_v1", orders);
const fmtDate = (ts) => new Date(ts).toLocaleDateString("en-GB", { day: "numeric", month: "short" }) + ", " + new Date(ts).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });

/* ============================================================
   Pages / navigation
   ============================================================ */
function showPage(name) {
    document.querySelectorAll(".page").forEach((p) => p.classList.add("hidden"));
    el("page-" + name).classList.remove("hidden");
    currentPage = name;
    window.scrollTo({ top: 0, behavior: "instant" });
    if (name === "orders") renderOrders();
    if (name === "profile") renderProfile();
    if (name === "checkout") renderCheckout();
}
function goHome(noScroll) {
    showPage("home");
}
function navTo(id) {
    if (currentPage !== "home") showPage("home");
    setTimeout(() => scrollToId(id), 60);
}
function scrollToId(id) {
    const n = el(id);
    if (n) n.scrollIntoView({ behavior: "smooth", block: "start" });
}
function goToCart() {
    if (currentPage !== "home") { showPage("home"); setTimeout(() => scrollToId("cart-panel"), 80); }
    else scrollToId("cart-panel");
}

/* ============================================================
   Toasts
   ============================================================ */
function showToast(msg, icon) {
    const t = document.createElement("div");
    t.className = "toast bg-inverse-surface text-white rounded-xl shadow-level-2 px-4 py-3 flex items-center gap-3";
    t.innerHTML = '<span class="material-symbols-outlined text-[20px] text-primary-fixed-dim">' + (icon || "check_circle") + '</span><span class="text-sm flex-1">' + msg + "</span>";
    el("toasts").appendChild(t);
    setTimeout(() => { t.style.transition = "opacity .3s, transform .3s"; t.style.opacity = "0"; t.style.transform = "translateY(8px)"; }, 2400);
    setTimeout(() => t.remove(), 2800);
}
function fakeSubmit(e, msg) {
    e.preventDefault();
    showToast(msg, "mark_email_read");
    e.target.reset();
    return false;
}

/* ============================================================
   Hero slider
   ============================================================ */
function renderHero() {
    el("hero-slides").innerHTML = SLIDES.map((s, i) => `
    <div class="hero-slide ${i === 0 ? "active" : ""} bg-cover bg-center" style="background-image:url('${s.img}')">
      <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
      <div class="absolute bottom-0 left-0 p-6 md:p-xl w-full">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-lg">
          <div class="max-w-3xl">
            <span class="inline-block px-3 py-1 bg-primary text-white rounded-md font-label-sm text-label-sm uppercase tracking-wider mb-4">${s.tag}</span>
            <h2 class="font-display text-headline-lg-mobile md:text-display text-white mb-4 leading-tight">${s.title}</h2>
            <p class="font-body-lg text-white/90 max-w-2xl text-base md:text-lg">${s.text}</p>
            <button onclick="heroCta(${i})" class="mt-6 bg-primary text-white font-label-md text-label-md px-6 py-3 rounded-full hover:bg-primary/90 transition-colors shadow-lg inline-flex items-center gap-2">
              ${s.cta} <span class="material-symbols-outlined text-[20px]">arrow_forward</span>
            </button>
          </div>
          <div class="hidden md:flex items-center gap-md bg-white/10 backdrop-blur-md border border-white/20 rounded-xl px-6 py-4">
            <div class="flex items-center gap-xs">
              <span class="material-symbols-outlined fill text-[#FFD700]">star</span>
              <span class="font-headline-md text-headline-md text-white">4.8</span>
            </div>
            <div class="w-[1px] h-8 bg-white/20 mx-2"></div>
            <div class="flex flex-col">
              <span class="font-label-sm text-label-sm text-white/80">Delivery</span>
              <span class="font-label-md text-label-md text-white">30-45 min</span>
            </div>
          </div>
        </div>
      </div>
    </div>`).join("");
    renderHeroDots();
}
function renderHeroDots() {
    el("hero-dots").innerHTML = SLIDES.map((_, i) =>
        `<button onclick="heroGo(${i})" class="h-2 rounded-full transition-all duration-300 ${i === heroIndex ? "w-6 bg-white" : "w-2 bg-white/50 hover:bg-white/80"}" title="Slide ${i + 1}"></button>`).join("");
}
function heroGo(i) {
    heroIndex = (i + SLIDES.length) % SLIDES.length;
    document.querySelectorAll(".hero-slide").forEach((s, idx) => s.classList.toggle("active", idx === heroIndex));
    renderHeroDots();
    restartHeroTimer();
}
function heroNav(dir) { heroGo(heroIndex + dir); }
function heroCta(i) {
    if (i === 0) scrollToId("menu");
    if (i === 1) openItem("special-kacchi");
    if (i === 2) { selectCategory("Desserts"); scrollToId("menu"); }
}
function restartHeroTimer() {
    clearInterval(heroTimer);
    heroTimer = setInterval(() => heroGo(heroIndex + 1), 5000);
}

/* ============================================================
   Menu rendering
   ============================================================ */
function badgeHTML(badge, extra) {
    if (!badge) return "";
    const b = BADGE_STYLE[badge] || BADGE_STYLE["Best Seller"];
    return `<div class="absolute top-4 left-4 z-10 ${b.bg} text-white font-label-sm text-label-sm px-3 py-1 rounded-md shadow-sm flex items-center gap-1 ${extra || ""}">
      <span class="material-symbols-outlined text-[16px] fill">${b.icon}</span> ${badge}</div>`;
}
function menuCard(it) {
    const inCart = cart[it.id];
    return `
  <article class="bg-surface-container-lowest rounded-2xl shadow-level-1 overflow-hidden group smooth-shadow border border-surface-container flex flex-col h-full cursor-pointer" onclick="openItem('${it.id}')">
    <div class="overflow-hidden relative">
      ${badgeHTML(it.badge)}
      <img class="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-700" src="${it.img}" alt="${it.name}"/>
    </div>
    <div class="p-6 flex flex-col flex-1">
      <div class="flex justify-between items-start mb-2 gap-4">
        <h3 class="font-title-lg text-title-lg text-on-surface leading-tight">${it.name}</h3>
        <span class="font-title-lg text-title-lg text-primary whitespace-nowrap">${tk(it.price)}</span>
      </div>
      <p class="font-body-md text-body-md text-on-surface-variant mb-5 flex-1 line-clamp-2">${it.desc}</p>
      <button onclick="event.stopPropagation();addToCart('${it.id}')" class="w-full bg-surface-container hover:bg-primary hover:text-white text-primary font-label-md text-label-md py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors border border-primary/20 hover:border-transparent">
        <span class="material-symbols-outlined text-[20px]">${inCart ? "check" : "add"}</span> ${inCart ? inCart + " in order — add more" : "Add to Order"}
      </button>
    </div>
  </article>`;
}
function renderTabs() {
    el("category-tabs").innerHTML = CATS.map((c) =>
        `<button onclick="selectCategory('${c}')" class="whitespace-nowrap px-5 py-2 rounded-full font-label-md text-label-md transition-all ${c === activeCat ? "bg-primary text-white shadow-sm" : "text-on-surface-variant hover:bg-surface-container"}">${c}</button>`).join("");
}
function renderMenu() {
    renderTabs();
    el("menu-grid").innerHTML = MENU.filter((m) => m.cat === activeCat).map(menuCard).join("");
}
function selectCategory(cat) {
    activeCat = cat;
    renderMenu();
}
function renderSpecials() {
    el("specials-grid").innerHTML = SPECIAL_IDS.map((id) => {
        const it = item(id);
        return `
    <article class="bg-surface-container-lowest rounded-2xl shadow-level-1 overflow-hidden group hover:shadow-level-2 transition-all duration-300 relative border border-surface-container cursor-pointer" onclick="openItem('${it.id}')">
      ${badgeHTML(it.badge)}
      <div class="overflow-hidden">
        <img alt="${it.name}" class="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-700" src="${it.img}"/>
      </div>
      <div class="p-6">
        <h3 class="font-headline-md text-[22px] leading-[30px] font-bold text-on-surface mb-2">${it.name}</h3>
        <p class="font-body-md text-body-md text-on-surface-variant mb-5 line-clamp-2">${it.desc}</p>
        <div class="flex justify-between items-center">
          <span class="font-headline-md text-headline-md text-primary">${tk(it.price)}</span>
          <button onclick="event.stopPropagation();addToCart('${it.id}')" class="bg-surface-container text-primary font-label-md text-label-md px-4 py-2 rounded-full hover:bg-primary hover:text-white transition-colors flex items-center gap-1">
            <span class="material-symbols-outlined text-[20px]">add</span> Add
          </button>
        </div>
      </div>
    </article>`;
    }).join("");
}

/* ============================================================
   Cart
   ============================================================ */
function cartEntries() {
    return Object.entries(cart).map(([id, qty]) => ({ it: item(id), qty })).filter((e) => e.it);
}
function computeTotals() {
    const sub = cartEntries().reduce((s, e) => s + e.it.price * e.qty, 0);
    const discount = promo ? Math.round((sub * promo.pct) / 100) : 0;
    const fee = sub === 0 ? 0 : (sub - discount >= 1000 ? 0 : 50);
    return { sub, discount, fee, total: sub - discount + fee, count: cartEntries().reduce((s, e) => s + e.qty, 0) };
}
function addToCart(id, qty, opts) {
    qty = qty || 1;
    cart[id] = (cart[id] || 0) + qty;
    saveCart();
    renderCart();
    renderMenu();
    if (!(opts && opts.silent)) showToast("Added " + item(id).name + " to your order", "add_shopping_cart");
}
function changeQty(id, delta) {
    if (!cart[id]) return;
    cart[id] += delta;
    if (cart[id] <= 0) { delete cart[id]; showToast("Removed " + item(id).name, "delete"); }
    saveCart();
    renderCart();
    renderMenu();
    if (currentPage === "checkout") renderCheckout();
}
function removeFromCart(id) {
    delete cart[id];
    saveCart();
    renderCart();
    renderMenu();
    showToast("Removed " + item(id).name, "delete");
    if (currentPage === "checkout") renderCheckout();
}
function renderCart() {
    const t = computeTotals();
    el("cart-badge").textContent = t.count;
    el("cart-badge").style.display = t.count ? "flex" : "none";
    el("cart-chip").textContent = t.count + (t.count === 1 ? " Item" : " Items");
    if (!t.count) {
        el("cart-items").innerHTML = `
      <div class="text-center py-10">
        <span class="material-symbols-outlined text-[56px] text-surface-dim">shopping_basket</span>
        <p class="font-title-lg text-title-lg text-on-surface mt-3 mb-1">Your order is empty</p>
        <p class="text-sm text-on-surface-variant mb-5">Add something delicious from the menu.</p>
        <button onclick="scrollToId('menu')" class="bg-primary text-white font-label-md text-label-md px-5 py-2.5 rounded-full hover:bg-primary/90 transition-colors">Browse Menu</button>
      </div>`;
        el("cart-footer").innerHTML = "";
        return;
    }
    el("cart-items").innerHTML = cartEntries().map(({ it, qty }) => `
    <div class="flex items-center gap-3 py-3 border-b border-surface-container last:border-0">
      <img src="${it.img}" alt="${it.name}" class="w-14 h-14 rounded-xl object-cover shrink-0"/>
      <div class="flex-1 min-w-0">
        <h4 class="font-label-md text-label-md text-on-surface truncate">${it.name}</h4>
        <span class="text-label-sm font-label-sm text-on-surface-variant">${tk(it.price)} each</span>
        <div class="flex items-center gap-2 mt-1.5">
          <button onclick="changeQty('${it.id}',-1)" class="w-6 h-6 rounded-full bg-surface-container flex items-center justify-center text-on-surface hover:bg-primary hover:text-white transition-colors"><span class="material-symbols-outlined text-[16px]">remove</span></button>
          <span class="font-label-md text-label-md w-5 text-center">${qty}</span>
          <button onclick="changeQty('${it.id}',1)" class="w-6 h-6 rounded-full bg-surface-container flex items-center justify-center text-on-surface hover:bg-primary hover:text-white transition-colors"><span class="material-symbols-outlined text-[16px]">add</span></button>
        </div>
      </div>
      <div class="text-right shrink-0">
        <span class="font-title-lg text-base text-on-surface block">${tk(it.price * qty)}</span>
        <button onclick="removeFromCart('${it.id}')" class="text-on-surface-variant hover:text-error transition-colors" title="Remove"><span class="material-symbols-outlined text-[18px]">delete</span></button>
      </div>
    </div>`).join("");
    el("cart-footer").innerHTML = `
    <div class="bg-surface-container-low rounded-xl p-4 my-4 space-y-2">
      <div class="flex justify-between items-center">
        <span class="font-body-md text-on-surface-variant">Subtotal</span>
        <span class="font-title-lg text-base text-on-surface">${tk(t.sub)}</span>
      </div>
      ${t.discount ? `<div class="flex justify-between items-center text-secondary">
        <span class="font-body-md">Promo (${promo.code})</span><span class="font-title-lg text-base">−${tk(t.discount)}</span></div>` : ""}
      <div class="flex justify-between items-center">
        <span class="font-body-md text-on-surface-variant">Delivery Fee</span>
        <span class="font-title-lg text-base ${t.fee === 0 ? "text-secondary" : "text-on-surface"}">${t.fee === 0 ? "FREE" : tk(t.fee)}</span>
      </div>
      ${t.fee ? '<p class="text-label-sm font-label-sm text-on-surface-variant">Free delivery on orders over ৳1,000</p>' : ""}
    </div>
    <div class="flex justify-between items-end mb-4">
      <span class="font-body-md text-on-surface-variant">Total Amount</span>
      <span class="font-headline-md text-headline-md text-on-surface">${tk(t.total)}</span>
    </div>
    <button onclick="goCheckout()" class="w-full bg-primary text-white font-label-md text-[15px] py-3.5 px-6 rounded-xl shadow-lg hover:bg-primary/90 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2">
      Proceed to Checkout <span class="material-symbols-outlined text-[20px]">arrow_forward</span>
    </button>`;
}

/* ============================================================
   Item detail page
   ============================================================ */
function openItem(id) {
    const it = item(id);
    if (!it) return;
    currentItemId = id;
    itemQty = 1;
    el("item-qty").textContent = "1";
    el("item-img").src = it.img;
    el("item-img").alt = it.name;
    el("item-name").textContent = it.name;
    el("item-desc").textContent = it.desc + " Cooked to order in small batches and packed in insulated boxes so it reaches you steaming hot.";
    el("item-price").textContent = tk(it.price);
    el("item-chips").innerHTML =
        `<span class="bg-surface-container text-on-surface-variant font-label-sm text-label-sm px-3 py-1 rounded-full">${it.cat}</span>` +
        (it.badge ? `<span class="${(BADGE_STYLE[it.badge] || {}).bg || "bg-primary"} text-white font-label-sm text-label-sm px-3 py-1 rounded-full flex items-center gap-1"><span class="material-symbols-outlined text-[14px] fill">${(BADGE_STYLE[it.badge] || {}).icon || "star"}</span>${it.badge}</span>` : "");
    el("related-grid").innerHTML = MENU.filter((m) => m.cat === it.cat && m.id !== id).slice(0, 3).map(menuCard).join("");
    showPage("item");
}
function detailQty(d) {
    itemQty = Math.max(1, itemQty + d);
    el("item-qty").textContent = itemQty;
}
function detailAdd(buyNow) {
    addToCart(currentItemId, itemQty, { silent: buyNow });
    if (buyNow) goCheckout();
}

/* ============================================================
   Checkout
   ============================================================ */
function goCheckout() {
    if (!computeTotals().count) { showToast("Your order is empty — add something tasty first!", "shopping_basket"); return; }
    showPage("checkout");
}
function toggleSlot(show) {
    el("co-slot").classList.toggle("hidden", !show);
}
function renderCheckout() {
    if (!el("co-address").value) el("co-address").value = ADDRESSES[selectedAddress].detail;
    el("checkout-items").innerHTML = cartEntries().map(({ it, qty }) => `
    <div class="flex items-center gap-3">
      <img src="${it.img}" alt="${it.name}" class="w-11 h-11 rounded-lg object-cover"/>
      <div class="flex-1 min-w-0">
        <h4 class="text-sm font-semibold text-on-surface truncate">${it.name}</h4>
        <span class="text-label-sm font-label-sm text-on-surface-variant">${qty} × ${tk(it.price)}</span>
      </div>
      <span class="font-label-md text-label-md text-on-surface">${tk(it.price * qty)}</span>
    </div>`).join("");
    const t = computeTotals();
    el("checkout-totals").innerHTML = `
    <div class="flex justify-between"><span class="text-on-surface-variant">Subtotal</span><span class="font-semibold">${tk(t.sub)}</span></div>
    ${t.discount ? `<div class="flex justify-between text-secondary"><span>Promo (${promo.code}) −${promo.pct}%</span><span class="font-semibold">−${tk(t.discount)}</span></div>` : ""}
    <div class="flex justify-between"><span class="text-on-surface-variant">Delivery Fee</span><span class="font-semibold ${t.fee === 0 ? "text-secondary" : ""}">${t.fee === 0 ? "FREE" : tk(t.fee)}</span></div>
    <div class="border-t border-surface-dim pt-2 flex justify-between items-center"><span class="font-label-md text-label-md">Total</span><span class="font-headline-md text-[22px] text-primary">${tk(t.total)}</span></div>`;
    el("place-order-btn").innerHTML = 'Place Order · ' + tk(t.total) + ' <span class="material-symbols-outlined text-[20px]">arrow_forward</span>';
}
function applyPromo() {
    const code = el("promo-input").value.trim().toUpperCase();
    if (code === "NANI10") {
        promo = { code: "NANI10", pct: 10 };
        showToast("Promo applied — 10% off! 🎉", "local_offer");
    } else if (code) {
        promo = null;
        showToast("Hmm, that code doesn't work. Try NANI10.", "error");
    }
    renderCheckout();
    renderCart();
}
function placeOrder(e) {
    e.preventDefault();
    const t = computeTotals();
    if (!t.count) { showToast("Your order is empty!", "shopping_basket"); return; }
    const payment = document.querySelector('input[name="payment"]:checked').value;
    const order = {
        id: "CK-" + Math.floor(1000 + Math.random() * 9000),
        ts: Date.now(),
        items: cartEntries().map(({ it, qty }) => ({ id: it.id, qty })),
        subtotal: t.sub, discount: t.discount, fee: t.fee, total: t.total,
        status: 0,
        payment,
        address: el("co-address").value,
        name: el("co-name").value
    };
    orders.unshift(order);
    saveOrders();
    cart = {};
    promo = null;
    el("promo-input").value = "";
    saveCart();
    renderCart();
    renderMenu();
    openTracking(order.id, true);
    scheduleProgress(order.id);
    updateOrdersDot();
}

/* ============================================================
   Order tracking / success
   ============================================================ */
function trackerHTML(status) {
    const pct = (status / (STEPS.length - 1)) * 100;
    return `
    <div class="relative pt-1">
      <div class="absolute top-6 left-6 right-6 h-1 bg-surface-container-high rounded"></div>
      <div class="absolute top-6 left-6 h-1 bg-secondary rounded transition-all duration-700" style="width:calc((100% - 48px) * ${pct / 100})"></div>
      <div class="relative flex justify-between">
        ${STEPS.map((s, i) => `
          <div class="flex flex-col items-center gap-2 w-16 md:w-20">
            <div class="w-11 h-11 rounded-full flex items-center justify-center border-2 transition-colors duration-500 ${i <= status ? "bg-secondary text-white border-secondary" : "bg-surface-container-lowest text-on-surface-variant border-surface-container-high"}">
              <span class="material-symbols-outlined text-[20px] ${i <= status ? "fill" : ""}">${s.icon}</span>
            </div>
            <span class="font-label-sm text-label-sm ${i <= status ? "text-on-surface font-semibold" : "text-on-surface-variant"}">${s.label}</span>
          </div>`).join("")}
      </div>
    </div>`;
}
function openTracking(orderId, isNew) {
    const o = orders.find((x) => x.id === orderId);
    if (!o) return;
    trackingOrderId = orderId;
    el("succ-title").textContent = isNew ? "Order Confirmed!" : "Order " + o.id;
    el("succ-id").textContent = o.id;
    updateTracker(o);
    el("succ-meta").innerHTML = `
    <div class="bg-surface-container-low rounded-xl p-4">
      <span class="text-label-sm font-label-sm text-on-surface-variant uppercase tracking-wider">Deliver to</span>
      <p class="font-body-md text-on-surface mt-1">${o.address}</p>
    </div>
    <div class="bg-surface-container-low rounded-xl p-4">
      <span class="text-label-sm font-label-sm text-on-surface-variant uppercase tracking-wider">Payment · ${o.payment}</span>
      <p class="font-body-md text-on-surface mt-1">${o.items.reduce((s, i) => s + i.qty, 0)} items · <b>${tk(o.total)}</b>${o.discount ? " (saved " + tk(o.discount) + ")" : ""}</p>
    </div>`;
    showPage("success");
}
function updateTracker(o) {
    el("track-steps").innerHTML = trackerHTML(o.status);
    el("succ-eta").textContent = ETA_BY_STATUS[o.status];
}
function scheduleProgress(orderId) {
    const advance = () => {
        const o = orders.find((x) => x.id === orderId);
        if (!o || o.status >= 3) return;
        o.status++;
        saveOrders();
        if (currentPage === "success" && trackingOrderId === orderId) updateTracker(o);
        if (currentPage === "orders") renderOrders();
        updateOrdersDot();
        if (o.status === 3) showToast("Order " + o.id + " delivered — enjoy! 🍽️", "celebration");
        if (o.status < 3) timers[orderId] = setTimeout(advance, 12000);
    };
    clearTimeout(timers[orderId]);
    timers[orderId] = setTimeout(advance, 8000);
}
function updateOrdersDot() {
    const active = orders.some((o) => o.status < 3);
    el("orders-dot").classList.toggle("hidden", !active);
}

/* ============================================================
   Orders page
   ============================================================ */
const STATUS_CHIP = [
    { label: "Order Placed", cls: "bg-primary/10 text-primary" },
    { label: "Preparing", cls: "bg-tertiary/10 text-tertiary" },
    { label: "On the Way", cls: "bg-primary/10 text-primary" },
    { label: "Delivered", cls: "bg-secondary/10 text-secondary" }
];
function renderOrders() {
    if (!orders.length) {
        el("orders-list").innerHTML = `<div class="text-center py-2xl bg-surface-container-lowest rounded-3xl border border-surface-container">
      <span class="material-symbols-outlined text-[56px] text-surface-dim">receipt_long</span>
      <p class="font-title-lg text-title-lg mt-3">No orders yet</p>
      <p class="text-on-surface-variant mb-5">Your delicious history will appear here.</p>
      <button onclick="goHome()" class="bg-primary text-white font-label-md text-label-md px-6 py-2.5 rounded-full hover:bg-primary/90 transition-colors">Browse Menu</button>
    </div>`;
        return;
    }
    el("orders-list").innerHTML = orders.map((o) => {
        const chip = STATUS_CHIP[o.status];
        const itemsText = o.items.map((i) => i.qty + "× " + (item(i.id) || { name: i.id }).name).join(", ");
        const pct = ((o.status + 1) / 4) * 100;
        return `
    <div class="bg-surface-container-lowest rounded-2xl border border-surface-container shadow-level-1 p-6">
      <div class="flex flex-wrap justify-between items-start gap-3 mb-3">
        <div>
          <h4 class="font-title-lg text-title-lg text-on-surface">${o.id}</h4>
          <span class="text-label-sm font-label-sm text-on-surface-variant">${fmtDate(o.ts)} · ${o.payment}</span>
        </div>
        <span class="${chip.cls} font-label-sm text-label-sm px-3 py-1.5 rounded-full">${chip.label}</span>
      </div>
      <p class="font-body-md text-on-surface-variant mb-4">${itemsText}</p>
      <div class="h-1.5 bg-surface-container rounded-full overflow-hidden mb-4">
        <div class="h-full ${o.status === 3 ? "bg-secondary" : "bg-primary"} rounded-full transition-all duration-700" style="width:${pct}%"></div>
      </div>
      <div class="flex flex-wrap justify-between items-center gap-3">
        <span class="font-headline-md text-[22px] text-on-surface">${tk(o.total)}</span>
        <div class="flex gap-2">
          ${o.status < 3 ? `<button onclick="openTracking('${o.id}')" class="bg-primary text-white font-label-md text-label-md px-5 py-2.5 rounded-full hover:bg-primary/90 transition-colors flex items-center gap-1"><span class="material-symbols-outlined text-[18px]">location_searching</span> Track</button>` : ""}
          <button onclick="reorder('${o.id}')" class="border border-primary/30 text-primary font-label-md text-label-md px-5 py-2.5 rounded-full hover:bg-primary hover:text-white transition-colors flex items-center gap-1"><span class="material-symbols-outlined text-[18px]">replay</span> Reorder</button>
        </div>
      </div>
    </div>`;
    }).join("");
}
function reorder(orderId) {
    const o = orders.find((x) => x.id === orderId);
    if (!o) return;
    o.items.forEach((i) => { if (item(i.id)) cart[i.id] = (cart[i.id] || 0) + i.qty; });
    saveCart();
    renderCart();
    renderMenu();
    showToast("Items added back to your order!", "replay");
    goToCart();
}

/* ============================================================
   Profile page
   ============================================================ */
function renderProfile() {
    el("stat-orders").textContent = orders.length;
    el("stat-points").textContent = Math.floor(orders.reduce((s, o) => s + o.total, 0) / 50);
    el("address-list").innerHTML = ADDRESSES.map((a, i) => `
    <div class="flex items-center gap-3 border ${i === selectedAddress ? "border-primary bg-primary/5" : "border-surface-dim"} rounded-xl px-4 py-3">
      <span class="material-symbols-outlined text-primary">${a.icon}</span>
      <div class="flex-1 min-w-0">
        <span class="font-label-md text-label-md text-on-surface block">${a.label} ${i === selectedAddress ? '<span class="text-label-sm text-secondary">· Default</span>' : ""}</span>
        <span class="text-label-sm font-label-sm text-on-surface-variant">${a.detail}</span>
      </div>
      ${i !== selectedAddress ? `<button onclick="setAddress(${i})" class="text-primary font-label-sm text-label-sm hover:underline whitespace-nowrap">Set default</button>` : ""}
    </div>`).join("");
    el("fav-list").innerHTML = FAV_IDS.map((id) => {
        const it = item(id);
        return `
    <div class="flex items-center gap-3">
      <img src="${it.img}" alt="${it.name}" class="w-12 h-12 rounded-xl object-cover cursor-pointer" onclick="openItem('${it.id}')"/>
      <div class="flex-1 min-w-0 cursor-pointer" onclick="openItem('${it.id}')">
        <h4 class="font-label-md text-label-md text-on-surface truncate">${it.name}</h4>
        <span class="text-label-sm font-label-sm text-on-surface-variant">${tk(it.price)}</span>
      </div>
      <button onclick="addToCart('${it.id}')" class="bg-surface-container text-primary font-label-md text-label-md px-4 py-2 rounded-full hover:bg-primary hover:text-white transition-colors flex items-center gap-1">
        <span class="material-symbols-outlined text-[18px]">add</span> Add
      </button>
    </div>`;
    }).join("");
}
function setAddress(i) {
    selectedAddress = i;
    store("nk_addr_v1", i);
    renderProfile();
    showToast("Default address set to " + ADDRESSES[i].label, "home_pin");
}

/* ============================================================
   Location modal + notifications
   ============================================================ */
function openLocationModal() {
    modalAddress = selectedAddress;
    renderModalAddresses();
    el("location-modal").classList.remove("hidden");
    el("location-modal").classList.add("flex");
}
function closeLocationModal() {
    el("location-modal").classList.add("hidden");
    el("location-modal").classList.remove("flex");
}
function renderModalAddresses() {
    el("modal-address-list").innerHTML = ADDRESSES.map((a, i) => `
    <label class="flex items-center gap-3 border ${i === modalAddress ? "border-primary bg-primary/5" : "border-surface-dim"} rounded-xl px-4 py-3 cursor-pointer transition-colors">
      <input type="radio" name="modal-addr" class="text-primary focus:ring-primary" ${i === modalAddress ? "checked" : ""} onchange="modalAddress=${i};renderModalAddresses()"/>
      <span class="material-symbols-outlined text-primary">${a.icon}</span>
      <div><span class="font-label-md text-label-md text-on-surface block">${a.label}</span>
      <span class="text-label-sm font-label-sm text-on-surface-variant">${a.detail}</span></div>
    </label>`).join("");
}
function saveLocation() {
    selectedAddress = modalAddress;
    store("nk_addr_v1", selectedAddress);
    closeLocationModal();
    showToast("Delivering to " + ADDRESSES[selectedAddress].label + " — " + ADDRESSES[selectedAddress].detail.split(",")[1], "location_on");
}
function toggleNotifs(e) {
    if (e) e.stopPropagation();
    el("notif-panel").classList.toggle("hidden");
}
function markNotifsRead() {
    el("notif-dot").classList.add("hidden");
    showToast("All notifications marked as read", "done_all");
}
document.addEventListener("click", (e) => {
    if (!e.target.closest("#notif-wrap")) el("notif-panel").classList.add("hidden");
});
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeLocationModal(); el("notif-panel").classList.add("hidden"); }
});

/* ============================================================
   Init
   ============================================================ */
renderHero();
restartHeroTimer();
el("hero").addEventListener("mouseenter", () => clearInterval(heroTimer));
el("hero").addEventListener("mouseleave", restartHeroTimer);
renderSpecials();
renderMenu();
renderCart();
updateOrdersDot();
// Resume fake progress for any order still in flight (e.g. after a reload)
orders.filter((o) => o.status < 3).forEach((o) => scheduleProgress(o.id));
