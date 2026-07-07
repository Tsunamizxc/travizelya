/* ─── Зелия — product data & app logic ─── */

const PRODUCTS = [
  {
    id: 1,
    name: 'Сбор «Тишина»',
    category: 'сборы',
    tags: ['сборы'],
    emoji: '🌙',
    price: 185,
    weight: '50 г',
    desc: 'Мята, мелисса, валериана и цветы лаванды. Для вечернего ритуала и глубокого сна.',
    origin: 'Карпаты, луг у р. Уж',
    brew: '1 ч.л. · 200 мл · 90°C · 10 мин',
    inStock: true,
    seasonal: false,
  },
  {
    id: 2,
    name: 'Зверобой «Солнечный»',
    category: 'чаи',
    tags: ['чаи', 'цветение'],
    emoji: '☀️',
    price: 120,
    weight: '40 г',
    desc: 'Собран в фазе полного цветения. Лёгкая горчинка, послевкусие мёда.',
    origin: 'Склоны Чивчика',
    brew: '1 ч.л. · 200 мл · 85°C · 15 мин',
    inStock: true,
    seasonal: true,
  },
  {
    id: 3,
    name: 'Иван-чай ферментированный',
    category: 'чаи',
    tags: ['чаи'],
    emoji: '🍂',
    price: 145,
    weight: '60 г',
    desc: 'Ручная скрутка и ферментация 28 часов. Вкус — копчёная слива с нотками карамели.',
    origin: 'Алтай, ручей Кучерла',
    brew: '1 ч.л. · 250 мл · 95°C · 7 мин',
    inStock: true,
    seasonal: false,
  },
  {
    id: 4,
    name: 'Мята перечная',
    category: 'чаи',
    tags: ['чаи'],
    emoji: '🌿',
    price: 95,
    weight: '30 г',
    desc: 'Цельные листья, не дроблёные. Освежает и снимает тяжесть после еды.',
    origin: 'Подворье, Ужгород',
    brew: '½ ч.л. · 200 мл · 80°C · 5 мин',
    inStock: true,
    seasonal: false,
  },
  {
    id: 5,
    name: 'Сбор «Дыхание»',
    category: 'сборы',
    tags: ['сборы'],
    emoji: '🫁',
    price: 165,
    weight: '45 г',
    desc: 'Чабрец, мать-и-мачеха, корень солодки. Поддержка дыхательных путей в межсезонье.',
    origin: 'Карпаты',
    brew: '1 ч.л. · 250 мл · 90°C · 12 мин',
    inStock: true,
    seasonal: false,
  },
  {
    id: 6,
    name: 'Настойка прополиса',
    category: 'настойки',
    tags: ['настойки'],
    emoji: '🍯',
    price: 220,
    weight: '50 мл',
    desc: '20% экстракт на спирте ячменной солодки. Мягче классической настойки.',
    origin: 'Пасека «Медовий край»',
    brew: '15–20 капель · 2–3 раза в день',
    inStock: true,
    seasonal: false,
  },
  {
    id: 7,
    name: 'Масло чайного дерева',
    category: 'масла',
    tags: ['масла'],
    emoji: '💧',
    price: 280,
    weight: '10 мл',
    desc: '100% эфирное масло, паровая дистилляция. Для ингаляций и точечного нанесения.',
    origin: 'Импорт · контроль GC/MS',
    brew: '2–3 капли в аромалампу',
    inStock: true,
    seasonal: false,
  },
  {
    id: 8,
    name: 'Ромашка аптечная',
    category: 'чаи',
    tags: ['чаи', 'цветение'],
    emoji: '🌼',
    price: 110,
    weight: '35 г',
    desc: 'Только корзинки, без стеблей. Нежный вкус, подходит детям от 3 лет.',
    origin: 'Луга Закарпатья',
    brew: '1 ч.л. · 200 мл · 90°C · 8 мин',
    inStock: true,
    seasonal: true,
  },
  {
    id: 9,
    name: 'Сбор «Корни»',
    category: 'сборы',
    tags: ['сборы'],
    emoji: '🪵',
    price: 195,
    weight: '55 г',
    desc: 'Валериана, пижма, девясил. Для настоя на водяной бане — максимум полезных веществ.',
    origin: 'Алтай',
    brew: '1 ч.л. · 300 мл · водяная баня · 40 мин',
    inStock: false,
    seasonal: false,
  },
  {
    id: 10,
    name: 'Масло лаванды',
    category: 'масла',
    tags: ['масла'],
    emoji: '💜',
    price: 310,
    weight: '10 мл',
    desc: 'Высокогорная лаванда с Кавказа. Успокаивает, помогает при головной боли.',
    origin: 'Краснодарский край',
    brew: '1–2 капли на подушку или в ванну',
    inStock: true,
    seasonal: false,
  },
  {
    id: 11,
    name: 'Настойка эхинацеи',
    category: 'настойки',
    tags: ['настойки'],
    emoji: '🌸',
    price: 195,
    weight: '50 мл',
    desc: 'Корни и цветы эхинацеи пурпурной. Курсами по 3 недели в период простуд.',
    origin: 'Собственное производство',
    brew: '20 капель · 3 раза в день · до еды',
    inStock: true,
    seasonal: false,
  },
  {
    id: 12,
    name: 'Душица горная',
    category: 'чаи',
    tags: ['чаи', 'цветение'],
    emoji: '🏔️',
    price: 130,
    weight: '40 г',
    desc: 'Редкий сорт с высоты 1400 м. Пряный аромат, усиливает иммунитет.',
    origin: 'Говерла, 1400 м',
    brew: '1 ч.л. · 200 мл · 90°C · 10 мин',
    inStock: true,
    seasonal: true,
  },
];

const CART_KEY = 'zeliya-cart';

/* ─── State ─── */
let cart = loadCart();
let activeFilter = 'all';
let searchQuery = '';

/* ─── DOM refs ─── */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const productGrid = $('#productGrid');
const cartCount = $('#cartCount');
const cartItems = $('#cartItems');
const cartTotal = $('#cartTotal');
const cartDrawer = $('#cartDrawer');
const overlay = $('#overlay');
const productModal = $('#productModal');
const modalBody = $('#modalBody');
const toast = $('#toast');

/* ─── Init ─── */
document.addEventListener('DOMContentLoaded', () => {
  spawnLeaves();
  renderProducts();
  updateCartUI();
  setupScrollReveal();
  setupHeaderScroll();
  duplicateVoices();
  bindEvents();
});

/* ─── Leaves background ─── */
function spawnLeaves() {
  const field = $('#leafField');
  const icons = ['🍃', '🌿', '☘', '✿', '❧'];
  for (let i = 0; i < 12; i++) {
    const leaf = document.createElement('span');
    leaf.className = 'leaf';
    leaf.textContent = icons[i % icons.length];
    leaf.style.left = `${Math.random() * 100}%`;
    leaf.style.animationDuration = `${15 + Math.random() * 20}s`;
    leaf.style.animationDelay = `${Math.random() * 15}s`;
    field.appendChild(leaf);
  }
}

/* ─── Products ─── */
function getFilteredProducts() {
  return PRODUCTS.filter((p) => {
    const matchFilter =
      activeFilter === 'all' ||
      p.tags.includes(activeFilter) ||
      (activeFilter === 'цветение' && p.seasonal);
    const matchSearch =
      !searchQuery ||
      p.name.toLowerCase().includes(searchQuery) ||
      p.desc.toLowerCase().includes(searchQuery) ||
      p.category.includes(searchQuery);
    return matchFilter && matchSearch;
  });
}

function renderProducts() {
  const items = getFilteredProducts();
  if (!items.length) {
    productGrid.innerHTML = '<p style="grid-column:1/-1;color:var(--cream-muted);padding:2rem 0">Ничего не найдено. Попробуйте другой запрос.</p>';
    return;
  }

  productGrid.innerHTML = items
    .map(
      (p) => `
    <article class="product-card ${p.inStock ? '' : 'out-of-stock'}" data-id="${p.id}">
      <div class="product-visual">
        ${p.seasonal ? '<span class="product-badge">В сезоне</span>' : ''}
        <div class="img-placeholder" role="img" aria-label="Фото: ${p.name}"></div>
      </div>
      <div class="product-body">
        <p class="product-category">${p.category}</p>
        <h3 class="product-name">${p.name}</h3>
        <p class="product-desc">${p.desc}</p>
        <div class="product-footer">
          <div class="product-price">${p.price} ₴ <small>/ ${p.weight}</small></div>
          ${p.inStock ? `<button class="add-btn" data-add="${p.id}" aria-label="Добавить в корзину">+</button>` : '<span style="font-size:0.75rem;color:var(--cream-muted)">Нет в наличии</span>'}
        </div>
      </div>
    </article>`
    )
    .join('');
}

function openProductModal(id) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;

  if (cartDrawer.classList.contains('open')) toggleCart(false);
  $('#searchPanel').hidden = true;

  modalBody.innerHTML = `
    <div class="img-placeholder img-placeholder--modal" role="img" aria-label="Фото: ${p.name}"></div>
    <h2>${p.name}</h2>
    <p class="modal-meta">${p.category} · ${p.weight}</p>
    <p class="modal-desc">${p.desc}</p>
    <dl class="modal-details">
      <dt>Происхождение</dt><dd>${p.origin}</dd>
      <dt>Заваривание</dt><dd>${p.brew}</dd>
      <dt>Наличие</dt><dd>${p.inStock ? 'В наличии' : 'Ожидается через 2 недели'}</dd>
    </dl>
    <div class="modal-actions">
      <span class="modal-price">${p.price} ₴</span>
      ${p.inStock ? `<button class="btn btn-primary" data-add="${p.id}">В корзину</button>` : ''}
    </div>`;

  productModal.showModal();
  document.body.style.overflow = 'hidden';
}

function setBodyScrollLock() {
  const locked = productModal.open || cartDrawer.classList.contains('open');
  document.body.style.overflow = locked ? 'hidden' : '';
}

/* ─── Cart ─── */
function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function addToCart(id) {
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product || !product.inStock) return;

  const existing = cart.find((c) => c.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id, qty: 1 });
  }
  saveCart();
  updateCartUI();
  showToast(`${product.name} добавлен в корзину`);
}

function changeQty(id, delta) {
  const item = cart.find((c) => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((c) => c.id !== id);
  }
  saveCart();
  updateCartUI();
}

function removeFromCart(id) {
  cart = cart.filter((c) => c.id !== id);
  saveCart();
  updateCartUI();
}

function getCartTotal() {
  return cart.reduce((sum, item) => {
    const p = PRODUCTS.find((x) => x.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);
}

function updateCartUI() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  cartCount.textContent = count;
  cartCount.dataset.count = count;
  cartTotal.textContent = `${getCartTotal()} ₴`;

  if (!cart.length) {
    cartItems.innerHTML = '<p class="cart-empty">Корзина пуста.<br>Загляните в каталог — там ждут травы.</p>';
    return;
  }

  cartItems.innerHTML = cart
    .map((item) => {
      const p = PRODUCTS.find((x) => x.id === item.id);
      if (!p) return '';
      return `
      <div class="cart-item">
        <div class="img-placeholder img-placeholder--thumb" role="img" aria-label="Фото: ${p.name}"></div>
        <div class="cart-item-info">
          <div class="cart-item-name">${p.name}</div>
          <div class="cart-item-price">${p.price} ₴ × ${item.qty}</div>
          <button class="cart-item-remove" data-remove="${p.id}">Удалить</button>
        </div>
        <div class="cart-item-qty">
          <button data-qty="${p.id}" data-delta="-1">−</button>
          <span>${item.qty}</span>
          <button data-qty="${p.id}" data-delta="1">+</button>
        </div>
      </div>`;
    })
    .join('');
}

function toggleCart(open) {
  cartDrawer.classList.toggle('open', open);
  overlay.classList.toggle('visible', open);
  cartDrawer.setAttribute('aria-hidden', !open);
  setBodyScrollLock();
}

/* ─── Toast ─── */
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

/* ─── Scroll reveal ─── */
function setupScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  $$('.reveal').forEach((el) => observer.observe(el));
}

function setupHeaderScroll() {
  const header = $('#header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
}

/* ─── Duplicate voices for infinite scroll ─── */
function duplicateVoices() {
  const track = $('#voicesTrack');
  track.innerHTML += track.innerHTML;
}

/* ─── Events ─── */
function bindEvents() {
  // Filters
  $('#filters').addEventListener('click', (e) => {
    const chip = e.target.closest('.filter-chip');
    if (!chip) return;
    $$('.filter-chip').forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    activeFilter = chip.dataset.filter;
    renderProducts();
  });

  // Product grid
  productGrid.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-add]');
    if (addBtn) {
      e.stopPropagation();
      addToCart(Number(addBtn.dataset.add));
      return;
    }
    const card = e.target.closest('.product-card');
    if (card) openProductModal(Number(card.dataset.id));
  });

  // Modal
  modalBody.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add]');
    if (btn) addToCart(Number(btn.dataset.add));
  });
  $('#modalClose').addEventListener('click', () => productModal.close());
  productModal.addEventListener('click', (e) => {
    if (e.target === productModal) productModal.close();
  });
  productModal.addEventListener('close', setBodyScrollLock);

  // Cart
  $('#cartBtn').addEventListener('click', () => {
    if (productModal.open) productModal.close();
    toggleCart(true);
  });
  $('#cartClose').addEventListener('click', () => toggleCart(false));
  overlay.addEventListener('click', () => toggleCart(false));

  cartItems.addEventListener('click', (e) => {
    const remove = e.target.closest('[data-remove]');
    if (remove) return removeFromCart(Number(remove.dataset.remove));
    const qtyBtn = e.target.closest('[data-qty]');
    if (qtyBtn) changeQty(Number(qtyBtn.dataset.qty), Number(qtyBtn.dataset.delta));
  });

  $('#checkoutBtn').addEventListener('click', () => {
    if (!cart.length) return showToast('Корзина пуста');
    showToast('Спасибо! Мы свяжемся с вами для подтверждения заказа.');
    cart = [];
    saveCart();
    updateCartUI();
    toggleCart(false);
  });

  // Search
  const searchPanel = $('#searchPanel');
  $('#searchToggle').addEventListener('click', () => {
    searchPanel.hidden = !searchPanel.hidden;
    if (!searchPanel.hidden) $('#searchInput').focus();
  });
  $('#searchClose').addEventListener('click', () => {
    searchPanel.hidden = true;
    searchQuery = '';
    $('#searchInput').value = '';
    renderProducts();
  });
  $('#searchInput').addEventListener('input', (e) => {
    searchQuery = e.target.value.toLowerCase().trim();
    renderProducts();
  });

  // Mobile nav
  const nav = $('#nav');
  $('#burger').addEventListener('click', () => {
    nav.classList.toggle('open');
    $('#burger').classList.toggle('active');
  });
  nav.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      nav.classList.remove('open');
      $('#burger').classList.remove('active');
    });
  });

  // Season banner scroll
  $$('[data-scroll]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      if (filter) {
        activeFilter = filter;
        $$('.filter-chip').forEach((c) => {
          c.classList.toggle('active', c.dataset.filter === filter);
        });
        renderProducts();
      }
      document.querySelector(`#${btn.dataset.scroll}`)?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Contact form
  $('#contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const note = $('#formNote');
    note.hidden = false;
    note.classList.remove('error');
    note.textContent = 'Сообщение отправлено! Ответим в течение дня.';
    e.target.reset();
    showToast('Сообщение отправлено');
  });

  // Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;

    if (productModal.open) {
      productModal.close();
      return;
    }

    if (cartDrawer.classList.contains('open')) {
      toggleCart(false);
      return;
    }

    $('#searchPanel').hidden = true;
  });
}
