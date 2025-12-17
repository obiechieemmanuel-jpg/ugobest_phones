// ===============================
// CART SYSTEM (STABLE & FIXED)
// ===============================

// LOAD CART SAFELY
let cart = [];
try {
  cart = JSON.parse(localStorage.getItem("cart")) || [];
} catch (e) {
  cart = [];
}

const cartList = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

// SAVE CART
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// ADD TO CART (NO DUPLICATES, SAFE PRICE)
window.addToCart = function (name, price) {
  price = Number(price);

  if (isNaN(price) || price <= 0) {
    alert("Invalid price for this product");
    return;
  }

  const existingItem = cart.find(item => item.name === name);

  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({
      name,
      price,
      qty: 1
    });
  }

  saveCart();
  renderCart();
};

// REMOVE ITEM
window.removeItem = function (index) {
  if (index < 0 || index >= cart.length) return;

  cart.splice(index, 1);
  saveCart();
  renderCart();
};

// RENDER CART (NO NaN GUARANTEED)
function renderCart() {
  if (!cartList || !cartTotal) return;

  cartList.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartList.innerHTML = "<li>Your cart is empty</li>";
    cartTotal.textContent = "₦0";
    return;
  }

  cart.forEach((item, index) => {
    const price = Number(item.price);
    const qty = Number(item.qty);

    if (isNaN(price) || isNaN(qty)) return;

    const itemTotal = price * qty;
    total += itemTotal;

    const li = document.createElement("li");
    li.innerHTML = `
      <strong>${item.name}</strong><br>
      ₦${price.toLocaleString()} × ${qty}
      = ₦${itemTotal.toLocaleString()}
      <button onclick="removeItem(${index})">❌</button>
    `;
    cartList.appendChild(li);
  });

  cartTotal.textContent = "₦" + total.toLocaleString();
}

// GO TO CHECKOUT
window.goToCheckout = function () {
  if (cart.length === 0) {
    alert("Your cart is empty");
    return;
  }
  window.location.href = "checkout.html";
};

// INITIAL RENDER
renderCart();