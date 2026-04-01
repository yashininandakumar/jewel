const products = [
  // Earrings
  {
    id: 1,
    name: "Pearl Drop Earrings",
    category: "Earrings",
    price: 1299,
    image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    name: "Resin Bloom Earrings",
    category: "Earrings",
    price: 1499,
    image: "https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    name: "Minimal Gold Hoop Earrings",
    category: "Earrings",
    price: 999,
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    name: "Crystal Arc Earrings",
    category: "Earrings",
    price: 1599,
    image: "https://images.unsplash.com/photo-1626784215021-2e39ccf971cd?auto=format&fit=crop&w=800&q=80"
  },

  // Necklaces
  {
    id: 5,
    name: "Layered Moon Necklace",
    category: "Necklaces",
    price: 1999,
    image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca6?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    name: "Minimal Bar Necklace",
    category: "Necklaces",
    price: 1699,
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80"
  },

  // Rings
  {
    id: 7,
    name: "Rose Gold Statement Ring",
    category: "Rings",
    price: 1199,
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 8,
    name: "Minimal Twist Ring",
    category: "Rings",
    price: 899,
    image: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=800&q=80"
  },

  // Bracelets
  {
    id: 9,
    name: "Resin Charm Bracelet",
    category: "Bracelets",
    price: 1399,
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 10,
    name: "Elegant Chain Bracelet",
    category: "Bracelets",
    price: 1099,
    image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=800&q=80"
  }
];

// ---------- COMMON ----------
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartCountEl = document.getElementById("cart-count");
  if (cartCountEl) cartCountEl.innerText = count;
}

function updateNavbarUser() {
  const user = JSON.parse(localStorage.getItem("loggedInUser"));
  const userDisplay = document.getElementById("user-display");

  if (userDisplay) {
    userDisplay.innerText = user ? `Hi, ${user.name}` : "Guest";
  }

  updateCartCount();
}

// ---------- PRODUCT CARD ----------
function createProductCard(product) {
  return `
    <div class="product-card">
      <img src="${product.image}" alt="${product.name}" class="product-img" />
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.category}</p>
        <p class="price">₹${product.price}</p>
        <div class="product-actions">
          <button class="action-btn cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
          <button class="action-btn buy-btn" onclick="buyNow(${product.id})">Buy Now</button>
          <button class="action-btn wishlist-btn" onclick="addToWishlist(${product.id})">❤ Wishlist</button>
        </div>
      </div>
    </div>
  `;
}

// ---------- HOME ----------
function loadFeaturedProducts() {
  const featured = document.getElementById("featuredProducts");
  if (!featured) return;

  featured.innerHTML = products.slice(0, 6).map(createProductCard).join("");
  updateCartCount();
}

// ---------- CATEGORY PAGE ----------
function loadCategoryProducts(category, elementId) {
  const container = document.getElementById(elementId);
  if (!container) return;

  const filtered = products.filter(product => product.category === category);
  container.innerHTML = filtered.map(createProductCard).join("");
  updateCartCount();
}

// ---------- SEARCH ----------
function searchProducts() {
  const input = document.getElementById("searchInput");
  const featured = document.getElementById("featuredProducts");
  if (!input || !featured) return;

  const searchText = input.value.toLowerCase();

  const filtered = products.filter(product =>
    product.name.toLowerCase().includes(searchText) ||
    product.category.toLowerCase().includes(searchText)
  );

  featured.innerHTML = filtered.map(createProductCard).join("");
}

// ---------- CART ----------
function addToCart(productId) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const product = products.find(p => p.id === productId);

  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert(product.name + " added to cart!");
}

function buyNow(productId) {
  let cart = [];
  const product = products.find(p => p.id === productId);
  cart.push({ ...product, quantity: 1 });
  localStorage.setItem("cart", JSON.stringify(cart));
  window.location.href = "checkout.html";
}

function loadCart() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");

  if (!cartItems || !cartTotal) return;

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Your cart is empty.</p>";
    cartTotal.innerText = "Total: ₹0";
    updateCartCount();
    return;
  }

  let total = 0;

  cartItems.innerHTML = cart.map(item => {
    total += item.price * item.quantity;

    return `
      <div class="cart-item">
        <div>
          <h3>${item.name}</h3>
          <p>Price: ₹${item.price}</p>
          <p>Subtotal: ₹${item.price * item.quantity}</p>
        </div>

        <div class="qty-box">
          <button class="qty-btn" onclick="changeQuantity(${item.id}, -1)">-</button>
          <span>${item.quantity}</span>
          <button class="qty-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
        </div>

        <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
      </div>
    `;
  }).join("");

  cartTotal.innerText = `Total: ₹${total}`;
  updateCartCount();
}

function changeQuantity(productId, change) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart = cart.map(item => {
    if (item.id === productId) {
      item.quantity += change;
      if (item.quantity < 1) item.quantity = 1;
    }
    return item;
  });

  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

function removeFromCart(productId) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart = cart.filter(item => item.id !== productId);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

// ---------- WISHLIST ----------
function addToWishlist(productId) {
  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  const product = products.find(p => p.id === productId);

  const exists = wishlist.find(item => item.id === productId);
  if (!exists) {
    wishlist.push(product);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    alert(product.name + " added to wishlist!");
  } else {
    alert("Already in wishlist!");
  }
}

// ---------- AUTH ----------
function signupUser(event) {
  event.preventDefault();

  const name = document.getElementById("signupName").value;
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;

  const user = { name, email, password };

  localStorage.setItem("registeredUser", JSON.stringify(user));
  alert("Signup successful! Please login.");
  window.location.href = "login.html";
}

function loginUser(event) {
  event.preventDefault();

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const registeredUser = JSON.parse(localStorage.getItem("registeredUser"));

  if (
    registeredUser &&
    registeredUser.email === email &&
    registeredUser.password === password
  ) {
    localStorage.setItem("loggedInUser", JSON.stringify(registeredUser));
    alert("Login successful!");
    window.location.href = "index.html";
  } else {
    alert("Invalid email or password!");
  }
}

function logoutUser() {
  localStorage.removeItem("loggedInUser");
  alert("Logged out successfully!");
  window.location.href = "index.html";
}

// ---------- CHECKOUT ----------
function placeOrder(event) {
  event.preventDefault();

  localStorage.removeItem("cart");
  window.location.href = "success.html";
}