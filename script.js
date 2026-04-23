const products = [
  {
    id: 1,
    name: 'NR Hoodie – Black',
    category: 'Hoodie',
    price: 49.90,
    rating: 4.9,
    variant: 'hoodie-black',
    description: 'Schwarzer Signature Hoodie im modernen NR Store Stil.'
  },
  {
    id: 2,
    name: 'NR Hoodie – White',
    category: 'Hoodie',
    price: 49.90,
    rating: 4.8,
    variant: 'hoodie-white',
    description: 'Weisser Hoodie mit cleanem Premium-Look.'
  },
  {
    id: 3,
    name: 'NR T-Shirt – Black',
    category: 'T-Shirt',
    price: 29.90,
    rating: 4.7,
    variant: 'shirt-black',
    description: 'Minimalistisches T-Shirt mit starkem NR Branding.'
  },
  {
    id: 4,
    name: 'NR Cap – Black',
    category: 'Accessoire',
    price: 24.90,
    rating: 4.8,
    variant: 'cap-black',
    description: 'Moderne Cap im cleanen Streetwear-Design.'
  },
  {
    id: 5,
    name: 'NR Jogger – Black',
    category: 'Jogger',
    price: 39.90,
    rating: 4.7,
    variant: 'jogger-black',
    description: 'Bequeme Jogger mit sportlicher Premium-Optik.'
  },
  {
    id: 6,
    name: 'NR Essentials Bundle',
    category: 'Bundle',
    price: 89.90,
    rating: 5.0,
    variant: 'hoodie-black',
    description: 'Starkes Einsteiger-Bundle im NR Store Look.'
  }
];

const state = { cart: [] };

const productGrid = document.getElementById("product-grid");
const cartButton = document.getElementById("cart-button");
const cartDrawer = document.getElementById("cart-drawer");
const closeCart = document.getElementById("close-cart");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const subtotalEl = document.getElementById("subtotal");
const shippingEl = document.getElementById("shipping");
const totalEl = document.getElementById("total");
const search = document.getElementById("search");

function formatCHF(amount) {
  return new Intl.NumberFormat("de-CH", {
    style: "currency",
    currency: "CHF"
  }).format(amount);
}

function productFigureClass(variant) {
  if (variant.includes("white")) return "product-figure light";
  if (variant.includes("cap")) return "product-figure cap";
  if (variant.includes("jogger")) return "product-figure jogger";
  return "product-figure";
}

function cartThumbClass(variant) {
  if (variant.includes("white")) return "cart-thumb light";
  if (variant.includes("cap")) return "cart-thumb cap";
  if (variant.includes("jogger")) return "cart-thumb jogger";
  return "cart-thumb";
}

function logoMarkup(dark = true) {
  return `
    <div class="mini-logo">
      <div class="nr"><span>${dark ? "N" : "N"}</span><span>R</span></div>
      <div class="store">STORE</div>
    </div>
  `;
}

function renderProducts(items) {
  productGrid.innerHTML = items.map(product => `
    <article class="product-card">
      <div class="product-image-wrap">
        <div class="${productFigureClass(product.variant)}">
          ${logoMarkup(!product.variant.includes("white"))}
        </div>
      </div>
      <div class="product-content">
        <div class="product-top">
          <div>
            <div class="product-name">${product.name}</div>
            <div class="product-category">${product.category}</div>
          </div>
          <div class="product-price">${formatCHF(product.price)}</div>
        </div>
        <div class="product-rating">★ ${product.rating}</div>
        <p class="product-description">${product.description}</p>
        <button class="btn btn-primary full" onclick="addToCart(${product.id})">In den Warenkorb</button>
      </div>
    </article>
  `).join("");
}

function addToCart(id) {
  const existing = state.cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    const product = products.find(p => p.id === id);
    state.cart.push({ ...product, qty: 1 });
  }
  renderCart();
}

function changeQty(id, delta) {
  state.cart = state.cart
    .map(item => item.id === id ? { ...item, qty: item.qty + delta } : item)
    .filter(item => item.qty > 0);
  renderCart();
}

function renderCart() {
  const count = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = state.cart.reduce((sum, item) => sum + item.qty * item.price, 0);
  const shipping = subtotal > 0 ? 9 : 0;
  const total = subtotal + shipping;

  cartCount.textContent = count;

  if (state.cart.length === 0) {
    cartItems.innerHTML = "<p>Dein Warenkorb ist leer.</p>";
  } else {
    cartItems.innerHTML = state.cart.map(item => `
      <div class="cart-item">
        <div class="${cartThumbClass(item.variant)}">${logoMarkup(!item.variant.includes("white"))}</div>
        <div>
          <strong>${item.name}</strong>
          <div>${formatCHF(item.price)}</div>
          <div class="qty-row">
            <button onclick="changeQty(${item.id}, -1)">−</button>
            <span>${item.qty}</span>
            <button onclick="changeQty(${item.id}, 1)">+</button>
          </div>
        </div>
        <strong>${formatCHF(item.price * item.qty)}</strong>
      </div>
    `).join("");
  }

  subtotalEl.textContent = formatCHF(subtotal);
  shippingEl.textContent = formatCHF(shipping);
  totalEl.textContent = formatCHF(total);
}

function filterProducts() {
  const q = search.value.trim().toLowerCase();
  const filtered = products.filter(product =>
    product.name.toLowerCase().includes(q) ||
    product.category.toLowerCase().includes(q) ||
    product.description.toLowerCase().includes(q)
  );
  renderProducts(filtered);
}

cartButton.addEventListener("click", () => cartDrawer.classList.remove("hidden"));
closeCart.addEventListener("click", () => cartDrawer.classList.add("hidden"));
cartDrawer.addEventListener("click", (e) => {
  if (e.target === cartDrawer) cartDrawer.classList.add("hidden");
});
search.addEventListener("input", filterProducts);

window.addToCart = addToCart;
window.changeQty = changeQty;

renderProducts(products);
renderCart();
