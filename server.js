const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const products = [
  { id: 1, name: 'Stylish Sneakers', price: 79.99, description: 'Comfortable shoes for everyday wear.', image: 'https://via.placeholder.com/200?text=Sneakers' },
  { id: 2, name: 'Leather Bag', price: 54.99, description: 'Premium leather bag with elegant design.', image: 'https://via.placeholder.com/200?text=Leather+Bag' },
  { id: 3, name: 'Smart Watch', price: 129.99, description: 'Track your activity and stay connected.', image: 'https://via.placeholder.com/200?text=Smart+Watch' },
  { id: 4, name: 'Wireless Headphones', price: 99.99, description: 'Noise-cancelling headphones with rich sound.', image: 'https://via.placeholder.com/200?text=Headphones' }
];

let cart = [];

app.get('/api/products', (req, res) => {
  res.json(products);
});

app.get('/api/cart', (req, res) => {
  const cartItems = cart.map(item => {
    const product = products.find(p => p.id === item.productId);
    return {
      ...item,
      product
    };
  });
  res.json(cartItems);
});

app.post('/api/cart', (req, res) => {
  const { productId, quantity } = req.body;
  const product = products.find(p => p.id === productId);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  const existing = cart.find(item => item.productId === productId);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ productId, quantity });
  }
  res.json({ message: 'Added to cart' });
});

app.delete('/api/cart/:productId', (req, res) => {
  const productId = parseInt(req.params.productId, 10);
  cart = cart.filter(item => item.productId !== productId);
  res.json({ message: 'Removed from cart' });
});

app.post('/api/checkout', (req, res) => {
  if (!cart.length) {
    return res.status(400).json({ error: 'Cart is empty' });
  }
  const total = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.productId);
    return sum + product.price * item.quantity;
  }, 0);
  cart = [];
  res.json({ message: 'Checkout complete', total: total.toFixed(2) });
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Online shopping app running on http://localhost:${PORT}`);
});
