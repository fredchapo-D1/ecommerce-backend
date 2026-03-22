const express = require('express');

const app = express();

let users = [];
let products = [];
let cart = [];
let orders = [];
let categories = ["Electronics", "Fashion", "Food"];

app.use(express.json());

// REGISTER
app.post('/register', (req, res) => {
  const user = {
    username: req.body.username,
    email: req.body.email,
    password: req.body.password,
    role: req.body.role || "user"
  };

  const existingUser = users.find(u => u.email === user.email);

  if (existingUser) {
    return res.json({ message: "User already exists" });
  }

  users.push(user);

  res.json({
    message: "User saved",
    users: users
  });
});

// LOGIN
app.post('/login', (req, res) => {
  const email = req.body.email;
  const password = req.body.password;

  const user = users.find(u => u.email === email);

  if (!user) {
    return res.json({ message: "User not found" });
  }

  if (user.password !== password) {
    return res.json({ message: "Invalid password" });
  }

  res.json({
    message: "Login successful",
    user: user
  });
});

// ADD PRODUCT (ADMIN ONLY)
app.post('/products', (req, res) => {
  const { email, name, price, category } = req.body;

  const user = users.find(u => u.email === email);

  if (!user || user.role !== "admin") {
    return res.json({ message: "Only admin can add products" });
  }

  if (!categories.includes(category)) {
    return res.json({ message: "Invalid category" });
  }

  const product = { name, price, category };

  products.push(product);

  res.json({
    message: "Product added",
    products: products
  });
});

// VIEW PRODUCTS
app.get('/products', (req, res) => {
  res.json(products);
});

// ADD TO CART
app.post('/cart', (req, res) => {
  const item = req.body;

  cart.push(item);

  res.json({
    message: "Item added to cart",
    cart: cart
  });
});

// VIEW CART
app.get('/cart', (req, res) => {
  res.json(cart);
});

// CHECKOUT
app.post('/checkout', (req, res) => {
  const order = {
    items: cart,
    status: "pending" 
  };

  orders.push(order);

  cart = [];

  res.json({
    message: "Order placed",
    orders: orders
  });
});

// VIEW ORDERS
app.get('/orders', (req, res) => {
  res.json(orders);
});

// UPDATE ORDER STATUS (ADMIN ONLY)
app.post('/orders/update', (req, res) => {
  const { email, index, status } = req.body;

  const user = users.find(u => u.email === email);

  if (!user || user.role !== "admin") {
    return res.json({ message: "Only admin can update orders" });
  }

  if (!orders[index]) {
    return res.json({ message: "Order not found" });
  }

  orders[index].status = status;

  res.json({
    message: "Order updated",
    orders: orders
  });
});

// VIEW USERS
app.get('/users', (req, res) => {
  res.json(users);
});

// HOME
app.get('/', (req, res) => {
  res.send('Server is running');
});

app.listen(5000, () => {
  console.log('Server running on port 5000');
});