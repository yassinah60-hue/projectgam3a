/* Everwear – all website functionality */

// ===== 1. Product data =====
const APPAREL_SIZES = ["S", "M", "L", "XL"];
const PRODUCTS = [
  { id: 1, name: "Classic Cotton Tee", category: "Tops", price: 24, image: "images/classic-tee.svg", sizes: APPAREL_SIZES, description: "A soft, mid-weight tee in 100% organic cotton. Relaxed fit that keeps its shape wash after wash." },
  { id: 2, name: "Oversized Hoodie", category: "Tops", price: 59, image: "images/oversized-hoodie.svg", sizes: APPAREL_SIZES, description: "Heavy brushed fleece with a roomy hood and front pocket. Cut oversized, so size down for a regular fit." },
  { id: 3, name: "Denim Jacket", category: "Outerwear", price: 79, image: "images/denim-jacket.svg", sizes: APPAREL_SIZES, description: "Classic trucker jacket in washed blue denim. Metal buttons, two chest pockets and a slightly cropped length." },
  { id: 4, name: "Straight Jeans", category: "Bottoms", price: 64, image: "images/straight-jeans.svg", sizes: APPAREL_SIZES, description: "Mid-rise jeans with a straight leg. Made from stretch denim that is comfortable all day." },
  { id: 5, name: "Summer Dress", category: "Tops", price: 54, image: "images/summer-dress.svg", sizes: APPAREL_SIZES, description: "Light and breezy dress with a fitted waist and flowing skirt. Falls just below the knee." },
  { id: 6, name: "Everwear Cap", category: "Accessories", price: 18, image: "images/logo-cap.svg", sizes: ["One size"], description: "Six-panel cotton cap with an adjustable strap. One size fits most heads." },
  { id: 7, name: "Everyday Joggers", category: "Bottoms", price: 44, image: "images/joggers.svg", sizes: APPAREL_SIZES, description: "Tapered joggers in soft French terry with an elastic waist, drawstring and deep side pockets." },
  { id: 8, name: "Wool Scarf", category: "Accessories", price: 29, image: "images/wool-scarf.svg", sizes: ["One size"], description: "A warm, long scarf in a soft wool blend. Perfect for cold mornings." }
];
const FREE_SHIPPING_FROM = 60;
const SHIPPING_COST = 5;

// ===== 2. Helpers =====
const money = (n) => "$" + n.toFixed(2);
const findProduct = (id) => PRODUCTS.find((p) => p.id === Number(id));
const $ = (selector) => document.querySelector(selector);

function getCart() {
  try { return JSON.parse(localStorage.getItem("cart")) || []; }
  catch (e) { return []; }
}
function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

// ===== 3. Cart actions (a cart line is one product in one size) =====
function addToCart(id, size, qty = 1) {
  const cart = getCart();
  const line = cart.find((i) => i.id === id && i.size === size);
  if (line) line.qty += qty;
  else cart.push({ id, size, qty });
  saveCart(cart);
  showToast(findProduct(id).name + " (" + size + ") added to cart");
}
function changeQty(id, size, change) {
  let cart = getCart();
  const line = cart.find((i) => i.id === id && i.size === size);
  line.qty += change;
  if (line.qty < 1) cart = cart.filter((i) => i !== line);
  saveCart(cart);
  renderCart();
}
function removeFromCart(id, size) {
  saveCart(getCart().filter((i) => !(i.id === id && i.size === size)));
  renderCart();
}
function cartSubtotal() {
  return getCart().reduce((sum, i) => sum + findProduct(i.id).price * i.qty, 0);
}
function updateCartCount() {
  const count = getCart().reduce((sum, i) => sum + i.qty, 0);
  const badge = $("#cart-count");
  if (badge) badge.textContent = count;
}

// ===== 4. Shared header and footer =====
function renderLayout() {
  const page = document.body.dataset.page;
  const links = [
    ["index.html", "Home", "home"],
    ["shop.html", "Shop", "shop"],
    ["contact.html", "Contact", "contact"],
    ["cart.html", 'Cart <span class="cart-count" id="cart-count">0</span>', "cart"]
  ];
  const navHtml = links.map(([href, label, id]) =>
    `<a href="${href}" class="${page === id ? "active" : ""}">${label}</a>`).join("");
  $("#site-header").innerHTML = `
    <div class="header-inner">
      <a class="brand" href="index.html"><img src="images/logo.svg" alt="">Everwear</a>
      <button class="menu-btn" id="menu-btn" aria-label="Open menu" aria-expanded="false">&#9776;</button>
      <nav class="nav" id="nav">${navHtml}</nav>
    </div>`;
  $("#site-footer").innerHTML = `<p>&copy; ${new Date().getFullYear()} Everwear. Simple clothing, fair prices.</p>`;
  $("#menu-btn").addEventListener("click", () => {
    const open = $("#nav").classList.toggle("open");
    $("#menu-btn").setAttribute("aria-expanded", open);
  });
  updateCartCount();
}

// ===== 5. Product cards (home and shop pages) =====
function productCard(p) {
  return `
    <article class="card">
      <a href="product.html?id=${p.id}"><img src="${p.image}" alt="${p.name}"></a>
      <div class="card-body">
        <span class="category">${p.category}</span>
        <a href="product.html?id=${p.id}"><h3>${p.name}</h3></a>
        <span class="price">${money(p.price)}</span>
        <a class="btn" href="product.html?id=${p.id}">Choose size</a>
      </div>
    </article>`;
}

// ===== 6. Home page =====
function initHome() {
  $("#featured-products").innerHTML = PRODUCTS.slice(0, 4).map(productCard).join("");
}

// ===== 7. Shop page: search, filter, sort =====
function initShop() {
  const render = () => {
    const text = $("#search").value.trim().toLowerCase();
    const category = $("#category").value;
    const sort = $("#sort").value;
    let list = PRODUCTS.filter((p) =>
      (category === "all" || p.category === category) && p.name.toLowerCase().includes(text));
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);
    if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    $("#product-grid").innerHTML = list.map(productCard).join("");
    $("#no-results").hidden = list.length > 0;
  };
  ["#search", "#category", "#sort"].forEach((s) => $(s).addEventListener("input", render));
  render();
}

// ===== 8. Product detail page (size picker + quantity) =====
function initProduct() {
  const p = findProduct(new URLSearchParams(location.search).get("id"));
  const box = $("#product-detail");
  if (!p) {
    box.innerHTML = '<h1>Product not found</h1><a class="btn" href="shop.html">Back to shop</a>';
    return;
  }
  document.title = p.name + " | Everwear";
  const sizeButtons = p.sizes.map((s) => `<button class="size-btn" data-size="${s}">${s}</button>`).join("");
  box.innerHTML = `
    <a class="back-link" href="shop.html">Back to shop</a>
    <div class="detail">
      <img src="${p.image}" alt="${p.name}">
      <div>
        <span class="category">${p.category}</span>
        <h1>${p.name}</h1>
        <p class="price">${money(p.price)}</p>
        <p>${p.description}</p>
        <p class="option-label">Size</p>
        <div class="sizes" id="sizes">${sizeButtons}</div>
        <p class="size-error" id="size-error"></p>
        <span class="qty">
          <button id="minus" aria-label="Decrease quantity">-</button>
          <strong id="qty-value">1</strong>
          <button id="plus" aria-label="Increase quantity">+</button>
        </span>
        <button class="btn" id="add-btn">Add to cart</button>
      </div>
    </div>`;
  let qty = 1;
  let size = p.sizes.length === 1 ? p.sizes[0] : null; // one-size items are pre-selected
  const markSelected = () => document.querySelectorAll(".size-btn").forEach((b) =>
    b.classList.toggle("selected", b.dataset.size === size));
  markSelected();
  $("#sizes").addEventListener("click", (e) => {
    if (!e.target.dataset.size) return;
    size = e.target.dataset.size;
    $("#size-error").textContent = "";
    markSelected();
  });
  const show = () => ($("#qty-value").textContent = qty);
  $("#minus").addEventListener("click", () => { if (qty > 1) { qty--; show(); } });
  $("#plus").addEventListener("click", () => { if (qty < 10) { qty++; show(); } });
  $("#add-btn").addEventListener("click", () => {
    if (!size) { $("#size-error").textContent = "Select a size before adding to cart."; return; }
    addToCart(p.id, size, qty);
  });
}

// ===== 9. Cart page =====
function renderCart() {
  const cart = getCart();
  $("#cart-empty").hidden = cart.length > 0;
  $("#cart-content").hidden = cart.length === 0;
  $("#cart-items").innerHTML = cart.map((item) => {
    const p = findProduct(item.id);
    return `
      <div class="cart-item">
        <img src="${p.image}" alt="${p.name}">
        <div>
          <strong>${p.name}</strong><br><small>Size: ${item.size}</small><br>${money(p.price)}
          <div class="qty">
            <button onclick="changeQty(${p.id}, '${item.size}', -1)" aria-label="Decrease quantity">-</button>
            <strong>${item.qty}</strong>
            <button onclick="changeQty(${p.id}, '${item.size}', 1)" aria-label="Increase quantity">+</button>
          </div>
          <br><button class="remove" onclick="removeFromCart(${p.id}, '${item.size}')">Remove</button>
        </div>
        <strong>${money(p.price * item.qty)}</strong>
      </div>`;
  }).join("");
  const subtotal = cartSubtotal();
  const shipping = subtotal >= FREE_SHIPPING_FROM || subtotal === 0 ? 0 : SHIPPING_COST;
  $("#subtotal").textContent = money(subtotal);
  $("#shipping").textContent = shipping === 0 ? "Free" : money(shipping);
  $("#total").textContent = money(subtotal + shipping);
}

// ===== 10. Form validation =====
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
// rules: [[inputId, errorId, testFunction, errorMessage], ...]
function validate(rules) {
  let valid = true;
  rules.forEach(([inputId, errorId, test, message]) => {
    const input = $("#" + inputId);
    const ok = test(input.value.trim());
    input.classList.toggle("invalid", !ok);
    $("#" + errorId).textContent = ok ? "" : message;
    if (!ok) valid = false;
  });
  return valid;
}

function initCart() {
  renderCart();
  $("#checkout-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const ok = validate([
      ["name", "name-error", (v) => v.length >= 2, "Enter your full name."],
      ["email", "email-error", isEmail, "Enter a valid email, like name@example.com."],
      ["address", "address-error", (v) => v.length >= 8, "Enter your full delivery address."]
    ]);
    if (!ok) return;
    const orderNumber = "EW-" + Math.floor(10000 + Math.random() * 90000);
    const name = $("#name").value.trim();
    const email = $("#email").value.trim();
    saveCart([]);
    $("#cart-content").hidden = true;
    const box = $("#order-success");
    box.hidden = false;
    box.innerHTML = `<h2>Thank you, ${name}!</h2>
      <p>Order <strong>${orderNumber}</strong> is confirmed. A receipt is on its way to ${email}.</p>
      <a class="btn" href="shop.html">Keep shopping</a>`;
  });
}

// ===== 11. Contact page =====
function initContact() {
  $("#contact-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const ok = validate([
      ["c-name", "c-name-error", (v) => v.length >= 2, "Enter your name."],
      ["c-email", "c-email-error", isEmail, "Enter a valid email, like name@example.com."],
      ["c-message", "c-message-error", (v) => v.length >= 10, "Write at least 10 characters so we can help."]
    ]);
    if (!ok) return;
    $("#contact-form").hidden = true;
    const box = $("#contact-success");
    box.hidden = false;
    box.innerHTML = "<h2>Message sent</h2><p>Thanks for writing. We will reply within one working day.</p>";
  });
}

// ===== 12. Start: run the right code for the current page =====
document.addEventListener("DOMContentLoaded", () => {
  renderLayout();
  const initByPage = { home: initHome, shop: initShop, product: initProduct, cart: initCart, contact: initContact };
  const init = initByPage[document.body.dataset.page];
  if (init) init();
});
