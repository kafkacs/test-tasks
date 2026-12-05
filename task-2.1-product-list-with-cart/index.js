const cart = {};

const money = (n) => "$" + n.toFixed(2);

const productGrid = document.querySelector("#product-grid");
const cartPanel = document.querySelector("#cart-panel");
const cartCount = document.querySelector("#cart-count");
const cartList = document.querySelector("#cart-list");
const cartTotal = document.querySelector("#cart-total");
const modal = document.querySelector("#modal");
const orderList = document.querySelector("#order-list");
const orderTotal = document.querySelector("#order-total");

const default_image = "./assets/images/product_not.png";


function render() {
  productGrid.innerHTML = PRODUCTS.map((p) => {
    const qty = cart[p.id] || 0;

    const control = qty
      ? `<div class="quantity-control">
           <button class="quantity-button" data-action="minus" data-id="${p.id}" data-key="m-${p.id}" aria-label="Decrease ${p.name}">−</button>
           <span>${qty}</span>
           <button class="quantity-button" data-action="plus" data-id="${p.id}" data-key="a-${p.id}" aria-label="Increase ${p.name}">+</button>
         </div>`
      : `<button class="add-button" data-action="add" data-id="${p.id}" data-key="a-${p.id}">Add to Cart</button>`;

    return `
      <article class="product-card">
        <div class="card-media">
          <img class="card-image ${qty ? "is-selected" : ""}" src="${p.image}"
  alt="${p.name}"
  onerror="this.onerror=null; this.src='${default_image}'"
">
          ${control}
        </div>
        <p class="card-category">${p.category}</p>
        <h2 class="card-name">${p.name}</h2>
        <p class="card-price">${money(p.price)}</p>
      </article>`;
  }).join("");

  const items = PRODUCTS.filter((p) => cart[p.id]);
  let count = 0;
  let total = 0;

  cartList.innerHTML = items.map((p) => {
    const qty = cart[p.id];
    count += qty;
    total += qty * p.price;

    return `
      <li class="cart-item">
        <div>
          <p class="item-name">${p.name}</p>
          <p class="item-details">
            <span class="item-qty">${qty}x</span> @ ${money(p.price)}
            <span class="item-total">${money(qty * p.price)}</span>
          </p>
        </div>
        <button class="remove-button" data-action="remove" data-id="${p.id}" data-key="r-${p.id}" aria-label="Remove ${p.name}">×</button>
      </li>`;
  }).join("");

  orderList.innerHTML = items.map((p) => `
    <li class="order-item">
      <img class="order-thumb" src="${p.image}" alt="">
      <div class="order-info">
        <p class="order-name">${p.name}</p>
        <p class="order-details"><span class="order-qty">${cart[p.id]}x</span> @ ${money(p.price)}</p>
      </div>
      <span class="order-line-total">${money(cart[p.id] * p.price)}</span>
    </li>`).join("");

  cartCount.textContent = count;
  cartTotal.textContent = money(total);
  orderTotal.textContent = money(total);
  cartPanel.classList.toggle("is-empty", count === 0);
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const action = button.dataset.action;
  const id = Number(button.dataset.id);
  let focusKey = button.dataset.key; 

  if (action === "add" || action === "plus") {
    cart[id] = (cart[id] || 0) + 1;
  }

  if (action === "minus") {
    cart[id]--;
    if (cart[id] === 0) {
      delete cart[id];
      focusKey = "a-" + id; 
    }
  }

  if (action === "remove") {
    delete cart[id];
  }

  if (action === "confirm") {
    modal.showModal();
  }

  if (action === "reset") {
    Object.keys(cart).forEach((key) => delete cart[key]);
    modal.close();
  }

  render();

  if (focusKey) {
    const next = document.querySelector(`[data-key="${focusKey}"]`);
    if (next) next.focus();
  }
});

render();