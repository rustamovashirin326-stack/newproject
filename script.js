const FALLBACK_IMAGE = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='500' viewBox='0 0 400 500'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' stop-color='%23ffe3ef'/%3E%3Cstop offset='100%25' stop-color='%23ffd0e3'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect fill='url(%23g)' width='400' height='500'/%3E%3Ctext x='200' y='240' text-anchor='middle' fill='%23c9a96e' font-size='48' font-family='serif'%3E✦%3C/text%3E%3Ctext x='200' y='280' text-anchor='middle' fill='%23a9748c' font-size='16' font-family='sans-serif'%3EPARFUM%3C/text%3E%3C/svg%3E";

function imgError(el) {
  el.onerror = null;
  el.src = FALLBACK_IMAGE;
}


const products = [
  {
    id: 1,
    name: "Chanel N°5",
    desc: "Klassik gul va aldehid notalari",
    price: 1250000,
    oldPrice: null,
    category: "women",
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=600&q=80",
    badge: "Mashhur"
  },
  {
    id: 2,
    name: "Dior Sauvage",
    desc: "Jasur va zamonaviy erkak atiri",
    price: 980000,
    oldPrice: 1200000,
    category: "men",
    image: "https://images.unsplash.com/photo-1698877360256-bc45ef15e072?auto=format&fit=crop&w=600&q=80",
    badge: "-18%"
  },
  {
    id: 3,
    name: "Tom Ford Black Orchid",
    desc: "Hashamatli va sirli gul hid",
    price: 1850000,
    oldPrice: null,
    category: "unisex",
    image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=600&q=80",
    badge: "Premium"
  },
  {
    id: 4,
    name: "YSL Libre",
    desc: "Erkin va jasur ayol atiri",
    price: 1100000,
    oldPrice: null,
    category: "women",
    image: "https://images.unsplash.com/photo-1624798956425-ef88fc12b540?auto=format&fit=crop&w=600&q=80",
    badge: "Yangi",
    badgeType: "new"
  },
  {
    id: 5,
    name: "Bleu de Chanel",
    desc: "Sitrus va yog'och notalari",
    price: 1350000,
    oldPrice: null,
    category: "men",
    image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=600&q=80",
    badge: null
  },
  {
    id: 6,
    name: "Maison Margiela Replica",
    desc: "Xotira va hissiyotlar atiri",
    price: 890000,
    oldPrice: 1050000,
    category: "unisex",
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=600&q=80",
    badge: "-15%"
  },
  {
    id: 7,
    name: "Gucci Bloom",
    desc: "Tuberosa va jasmin guli",
    price: 1050000,
    oldPrice: null,
    category: "women",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=80",
    badge: null
  },
  {
    id: 8,
    name: "Creed Aventus",
    desc: "Ananas va muzqaymoq notalari",
    price: 2200000,
    oldPrice: null,
    category: "men",
    image: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=600&q=80",
    badge: "Premium"
  }
];

let cart = [];
let currentSlide = 0;
let slideInterval;

const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const carouselTrack = document.getElementById('carouselTrack');
const slides = document.querySelectorAll('.carousel-slide');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const carouselDots = document.getElementById('carouselDots');
const productsGrid = document.getElementById('productsGrid');
const filterTabs = document.querySelectorAll('.filter-tab');
const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const cartOverlay = document.getElementById('cartOverlay');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartItemsCount = document.getElementById('cartItemsCount');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const toast = document.getElementById('toast');
const toastMsg = document.getElementById('toastMsg');
const newsletterForm = document.getElementById('newsletterForm');
const themeToggle = document.getElementById('themeToggle');

/* ===== AUTH (Kirish / Ro'yxatdan o'tish) elements ===== */
const accountBtn = document.getElementById('accountBtn');
const accountAvatar = document.getElementById('accountAvatar');
const authModal = document.getElementById('authModal');
const authOverlay = document.getElementById('authOverlay');
const closeAuth = document.getElementById('closeAuth');
const authTabs = document.querySelectorAll('.auth-tab');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const loginError = document.getElementById('loginError');
const registerError = document.getElementById('registerError');
const authFormsView = document.getElementById('authFormsView');
const authAccountView = document.getElementById('authAccountView');
const authAccountAvatar = document.getElementById('authAccountAvatar');
const authAccountName = document.getElementById('authAccountName');
const authAccountEmail = document.getElementById('authAccountEmail');
const logoutBtn = document.getElementById('logoutBtn');

function formatPrice(price) {
  return price.toLocaleString('uz-UZ') + " so'm";
}

function renderProducts(filter = 'all') {
  if (!productsGrid) return;
  const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);

  productsGrid.innerHTML = filtered.map(product => `
    <div class="product-card cat-${product.category}" data-category="${product.category}">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy" decoding="async" onerror="imgError(this)">
        ${product.badge ? `<span class="product-badge ${product.badgeType || ''}">${product.badge}</span>` : ''}
        <button class="product-wishlist" aria-label="Sevimlilar">♡</button>
      </div>
      <div class="product-info">
        <div class="product-category">${product.category === 'women' ? 'Ayollar' : product.category === 'men' ? 'Erkaklar' : 'Uniseks'}</div>
        <h3 class="product-name">${product.name}</h3>
        <p class="product-desc">${product.desc}</p>
        <div class="product-footer">
          <div class="product-price">
            ${formatPrice(product.price)}
            ${product.oldPrice ? `<span class="old">${formatPrice(product.oldPrice)}</span>` : ''}
          </div>
          <button class="add-to-cart" data-id="${product.id}">Sotib olish</button>
        </div>
      </div>
    </div>
  `).join('');

  document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', () => addToCart(Number(btn.dataset.id)));
  });
}

function createDots() {
  if (!carouselDots) return;
  carouselDots.innerHTML = '';
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.classList.add('dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    carouselDots.appendChild(dot);
  });
}

function goToSlide(index) {
  if (slides.length === 0) return;
  slides[currentSlide].classList.remove('active');
  document.querySelectorAll('.carousel-dots .dot')[currentSlide]?.classList.remove('active');
  currentSlide = (index + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
  document.querySelectorAll('.carousel-dots .dot')[currentSlide]?.classList.add('active');
}

function nextSlide() { goToSlide(currentSlide + 1); }
function prevSlide() { goToSlide(currentSlide - 1); }
function startAutoSlide() { slideInterval = setInterval(nextSlide, 5000); }
function resetAutoSlide() { clearInterval(slideInterval); startAutoSlide(); }

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  updateCartUI();
  showToast(`${product.name} savatga qo'shildi!`);
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  updateCartUI();
}

function updateCartUI() {
  if (!cartCount || !cartItems || !cartTotal) return;
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCount.textContent = totalItems;
  if (cartItemsCount) cartItemsCount.textContent = `(${totalItems})`;
  cartTotal.textContent = formatPrice(totalPrice);

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="cart-empty">Savat bo\'sh</p>';
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" onerror="imgError(this)">
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <span class="price">${formatPrice(item.price)} × ${item.qty}</span>
      </div>
      <button class="cart-item-remove" data-id="${item.id}">✕</button>
    </div>
  `).join('');

  document.querySelectorAll('.cart-item-remove').forEach(btn => {
    btn.addEventListener('click', () => removeFromCart(Number(btn.dataset.id)));
  });
}

function openCart() { cartModal?.classList.add('open'); document.body.style.overflow = 'hidden'; }
function closeCartModal() { cartModal?.classList.remove('open'); document.body.style.overflow = ''; }

function showToast(message) {
  if (!toast || !toastMsg) return;
  toastMsg.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

function handleScroll() { navbar?.classList.toggle('scrolled', window.scrollY > 50); }

if (hamburger) {
  hamburger.addEventListener('click', () => {
    navLinks?.classList.toggle('open');
    hamburger.classList.toggle('active');
  });
}

if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetAutoSlide(); });
if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetAutoSlide(); });

filterTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    filterTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderProducts(tab.dataset.filter);
  });
});

if (cartBtn) cartBtn.addEventListener('click', openCart);
if (closeCart) closeCart.addEventListener('click', closeCartModal);
if (cartOverlay) cartOverlay.addEventListener('click', closeCartModal);

if (checkoutBtn) {
  checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) { showToast('Savat bo\'sh! Avval mahsulot qo\'shing.'); return; }
    showToast('Buyurtmangiz qabul qilindi! Tez orada bog\'lanamiz.');
    cart = []; updateCartUI(); closeCartModal();
  });
}

if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Obuna bo\'ldingiz! Rahmat.');
    newsletterForm.reset();
  });
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark-theme');
    try { localStorage.setItem('essence-theme', isDark ? 'dark' : 'light'); } catch (e) {}
  });
}

window.addEventListener('scroll', handleScroll);

/* ==========================================================
   AUTH — Ro'yxatdan o'tish / Kirish / Chiqish
   Foydalanuvchilar brauzerning localStorage'ida saqlanadi.
   ========================================================== */

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem('essence-users')) || [];
  } catch (e) {
    return [];
  }
}

function saveUsers(users) {
  try { localStorage.setItem('essence-users', JSON.stringify(users)); } catch (e) {}
}

function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem('essence-current-user')) || null;
  } catch (e) {
    return null;
  }
}

function setCurrentUser(user) {
  try {
    if (user) localStorage.setItem('essence-current-user', JSON.stringify(user));
    else localStorage.removeItem('essence-current-user');
  } catch (e) {}
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function getInitial(name) {
  return (name || '?').trim().charAt(0).toUpperCase() || '?';
}

let authGateActive = false;

function openAuth() {
  if (!authModal) return;
  authModal.classList.add('open');
  document.body.style.overflow = 'hidden';
  refreshAuthView();
}

function closeAuthModal() {
  if (authGateActive) return; // kirish/ro'yxatdan o'tmaguncha yopilmaydi
  authModal?.classList.remove('open');
  document.body.style.overflow = '';
  if (loginError) loginError.textContent = '';
  if (registerError) registerError.textContent = '';
}

function lockSiteBehindAuth() {
  authGateActive = true;
  authModal?.classList.add('gate');
  document.body.classList.add('auth-locked');
  const headerText = document.querySelector('.auth-header p');
  if (headerText) headerText.textContent = "Davom etish uchun ro'yxatdan o'ting yoki hisobingizga kiring";
  openAuth();
  switchAuthTab('register');
}

function unlockSiteAfterAuth() {
  authGateActive = false;
  authModal?.classList.remove('gate');
  document.body.classList.remove('auth-locked');
  const headerText = document.querySelector('.auth-header p');
  if (headerText) headerText.textContent = "Hisobingizga kiring yoki yangi hisob yarating";
}

function switchAuthTab(tabName) {
  authTabs.forEach(t => t.classList.toggle('active', t.dataset.tab === tabName));
  if (loginForm) loginForm.classList.toggle('hidden', tabName !== 'login');
  if (registerForm) registerForm.classList.toggle('hidden', tabName !== 'register');
  if (loginError) loginError.textContent = '';
  if (registerError) registerError.textContent = '';
}

function refreshAuthView() {
  const user = getCurrentUser();
  if (user) {
    authFormsView?.classList.add('hidden');
    authAccountView?.classList.remove('hidden');
    if (authAccountAvatar) authAccountAvatar.textContent = getInitial(user.name);
    if (authAccountName) authAccountName.textContent = user.name;
    if (authAccountEmail) authAccountEmail.textContent = user.email;
  } else {
    authFormsView?.classList.remove('hidden');
    authAccountView?.classList.add('hidden');
  }
}

function updateAccountButton() {
  const user = getCurrentUser();
  if (!accountBtn || !accountAvatar) return;
  if (user) {
    accountBtn.classList.add('logged-in');
    accountAvatar.hidden = false;
    accountAvatar.textContent = getInitial(user.name);
    accountBtn.setAttribute('aria-label', `${user.name} — hisobim`);
  } else {
    accountBtn.classList.remove('logged-in');
    accountAvatar.hidden = true;
    accountBtn.setAttribute('aria-label', 'Hisobim');
  }
}

function handleRegisterSubmit(e) {
  e.preventDefault();
  if (!registerError) return;
  registerError.textContent = '';

  const name = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim().toLowerCase();
  const phone = document.getElementById('regPhone').value.trim();
  const password = document.getElementById('regPassword').value;
  const passwordConfirm = document.getElementById('regPasswordConfirm').value;

  if (name.length < 2) {
    registerError.textContent = "Ismingizni to'liq kiriting.";
    return;
  }
  if (!isValidEmail(email)) {
    registerError.textContent = "Email manzili noto'g'ri.";
    return;
  }
  if (password.length < 6) {
    registerError.textContent = "Parol kamida 6 ta belgidan iborat bo'lishi kerak.";
    return;
  }
  if (password !== passwordConfirm) {
    registerError.textContent = "Parollar mos kelmadi.";
    return;
  }

  const users = getUsers();
  if (users.some(u => u.email === email)) {
    registerError.textContent = "Bu email allaqachon ro'yxatdan o'tgan. Kirish bo'limidan foydalaning.";
    return;
  }

  const newUser = { name, email, phone, password };
  users.push(newUser);
  saveUsers(users);
  setCurrentUser({ name, email, phone });

  registerForm.reset();
  updateAccountButton();
  refreshAuthView();
  unlockSiteAfterAuth();
  showToast(`Xush kelibsiz, ${name}! Ro'yxatdan muvaffaqiyatli o'tdingiz.`);
  setTimeout(closeAuthModal, 900);
}

function handleLoginSubmit(e) {
  e.preventDefault();
  if (!loginError) return;
  loginError.textContent = '';

  const email = document.getElementById('loginEmail').value.trim().toLowerCase();
  const password = document.getElementById('loginPassword').value;

  const users = getUsers();
  const found = users.find(u => u.email === email && u.password === password);

  if (!found) {
    loginError.textContent = "Email yoki parol noto'g'ri.";
    return;
  }

  setCurrentUser({ name: found.name, email: found.email, phone: found.phone });
  loginForm.reset();
  updateAccountButton();
  refreshAuthView();
  unlockSiteAfterAuth();
  showToast(`Xush kelibsiz, ${found.name}!`);
  setTimeout(closeAuthModal, 900);
}

function handleLogout() {
  setCurrentUser(null);
  updateAccountButton();
  refreshAuthView();
  showToast("Hisobingizdan chiqdingiz.");
  lockSiteBehindAuth();
}

if (accountBtn) accountBtn.addEventListener('click', openAuth);
if (closeAuth) closeAuth.addEventListener('click', closeAuthModal);
if (authOverlay) authOverlay.addEventListener('click', closeAuthModal);
authTabs.forEach(tab => tab.addEventListener('click', () => switchAuthTab(tab.dataset.tab)));
if (registerForm) registerForm.addEventListener('submit', handleRegisterSubmit);
if (loginForm) loginForm.addEventListener('submit', handleLoginSubmit);
if (logoutBtn) logoutBtn.addEventListener('click', handleLogout);

function checkSlideBackgrounds() {
  document.querySelectorAll('.slide-bg').forEach(el => {
    const style = el.getAttribute('style') || '';
    const match = style.match(/url\(['"]?(.*?)['"]?\)/);
    if (!match) return;
    const url = match[1];
    const fallback = el.dataset.fallbackBg;
    const testImg = new Image();
    testImg.onload = () => {};
    testImg.onerror = () => {
      if (fallback) el.style.backgroundImage = fallback;
    };
    testImg.src = url;
  });
}

window.addEventListener('DOMContentLoaded', () => {
  createDots();
  renderProducts();
  startAutoSlide();
  handleScroll();
  checkSlideBackgrounds();
  updateAccountButton();

  // Saytga kirishdan oldin ro'yxatdan o'tish yoki login qilish shart
  if (!getCurrentUser()) {
    lockSiteBehindAuth();
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.product-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
});
