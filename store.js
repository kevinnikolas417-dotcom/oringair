// ============================================================
// Funções compartilhadas por todas as páginas
// ============================================================

function formatBRL(v) {
  return 'R$ ' + Number(v || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function slugifyKey(text) {
  return String(text).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-');
}

function getProducts() {
  return window.ORIGEM_PRODUCTS || [];
}

function getProductById(id) {
  return getProducts().find(function (p) { return p.id === id; }) || null;
}

// ---------- Carrinho (localStorage — por navegador/dispositivo) ----------

function getCart() {
  try {
    return JSON.parse(localStorage.getItem('origem_cart') || '[]');
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem('origem_cart', JSON.stringify(cart));
}

function addToCart(item) {
  const cart = getCart();
  const key = item.productId + '-' + slugifyKey(item.color) + '-' + slugifyKey(item.storage);
  const existing = cart.find(function (i) { return i.key === key; });
  if (existing) {
    existing.qty += 1;
  } else {
    item.key = key;
    item.qty = 1;
    cart.push(item);
  }
  saveCart(cart);
}

function updateCartQty(key, delta) {
  const cart = getCart();
  const item = cart.find(function (i) { return i.key === key; });
  if (item) item.qty = Math.max(1, item.qty + delta);
  saveCart(cart);
}

function removeFromCart(key) {
  saveCart(getCart().filter(function (i) { return i.key !== key; }));
}

function clearCart() {
  saveCart([]);
}

function cartTotal() {
  return getCart().reduce(function (s, i) { return s + i.price * i.qty; }, 0);
}

function cartCount() {
  return getCart().reduce(function (s, i) { return s + i.qty; }, 0);
}

// ---------- Ícone do carrinho no topo (toda página chama isso) ----------

function renderCartBadge() {
  const badge = document.getElementById('cart-badge');
  if (!badge) return;
  const count = cartCount();
  badge.textContent = count;
  badge.style.display = count > 0 ? 'flex' : 'none';
}

// ---------- Ilustração do aparelho (SVG/CSS, não é foto real) ----------

function glyphHTML(size, color) {
  const w = Math.round(size * 0.46);
  const h = size;
  const sw = Math.round(w * 0.83);
  const sh = Math.round(h * 0.925);
  const r = Math.round(size * 0.11);
  const sr = Math.round(size * 0.085);
  return '<div class="phone-glyph-body" style="width:' + w + 'px;height:' + h + 'px;border-radius:' + r + 'px;background:' + color + ';">' +
    '<div class="phone-glyph-screen" style="width:' + sw + 'px;height:' + sh + 'px;border-radius:' + sr + 'px;"></div></div>';
}

document.addEventListener('DOMContentLoaded', renderCartBadge);
