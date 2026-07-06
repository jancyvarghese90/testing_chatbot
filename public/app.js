const productList = document.getElementById('product-list');
const cartButton = document.getElementById('cartButton');
const cartCount = document.getElementById('cart-count');
const cartPanel = document.getElementById('cartPanel');
const cartList = document.getElementById('cart-list');
const cartTotal = document.getElementById('cart-total');
const checkoutButton = document.getElementById('checkoutButton');
const closeCartButton = document.getElementById('closeCartButton');
const cartMessage = document.getElementById('cart-message');

async function fetchProducts() {
  const res = await fetch('/api/products');
  return res.json();
}

async function fetchCart() {
  const res = await fetch('/api/cart');
  return res.json();
}

function formatPrice(value) {
  return `$${value.toFixed(2)}`;
}

async function renderProducts() {
  const products = await fetchProducts();
  productList.innerHTML = products.map(product => `
    <article class="product-card">
      <img src="${product.image}" alt="${product.name}" />
      <div>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
      </div>
      <div class="price">${formatPrice(product.price)}</div>
      <button onclick="addToCart(${product.id})">Add to cart</button>
    </article>
  `).join('');
}

async function renderCart() {
  const cartItems = await fetchCart();
  cartCount.textContent = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  if (!cartItems.length) {
    cartList.innerHTML = '<p>Your cart is empty.</p>';
    cartTotal.textContent = '$0.00';
    return;
  }

  cartList.innerHTML = cartItems.map(item => `
    <div class="cart-item">
      <div class="cart-item-details">
        <h4>${item.product.name}</h4>
        <span>${formatPrice(item.product.price)} x ${item.quantity}</span>
        <span>Subtotal: ${formatPrice(item.product.price * item.quantity)}</span>
      </div>
      <button onclick="removeFromCart(${item.product.id})">Remove</button>
    </div>
  `).join('');

  const total = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  cartTotal.textContent = formatPrice(total);
}

async function addToCart(productId) {
  await fetch('/api/cart', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ productId, quantity: 1 })
  });
  cartMessage.textContent = 'Product added to cart!';
  cartMessage.style.color = '#16a34a';
  await renderCart();
}

async function removeFromCart(productId) {
  await fetch(`/api/cart/${productId}`, { method: 'DELETE' });
  cartMessage.textContent = 'Product removed from cart.';
  cartMessage.style.color = '#dc2626';
  await renderCart();
}

async function checkout() {
  const res = await fetch('/api/checkout', { method: 'POST' });
  const data = await res.json();
  if (res.ok) {
    cartMessage.textContent = `${data.message} Total paid: ${formatPrice(parseFloat(data.total))}`;
    cartMessage.style.color = '#16a34a';
  } else {
    cartMessage.textContent = data.error;
    cartMessage.style.color = '#dc2626';
  }
  await renderCart();
}

cartButton.addEventListener('click', () => {
  cartPanel.classList.toggle('hidden');
});
closeCartButton.addEventListener('click', () => {
  cartPanel.classList.add('hidden');
});
checkoutButton.addEventListener('click', checkout);

window.addEventListener('DOMContentLoaded', async () => {
  await renderProducts();
  await renderCart();
});
