document.addEventListener("DOMContentLoaded", () => {
  const cartContainer = document.getElementById("cartItems");
  const totalPriceEl = document.getElementById("totalPrice");

  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  function renderCart() {
    cartContainer.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
      cartContainer.innerHTML = "<p>Your cart is empty</p>";
      totalPriceEl.textContent = "";
      return;
    }

    cart.forEach((item, index) => {
      const price = parseFloat(item.price);
      const qty = parseInt(item.qty);

      if (isNaN(price) || isNaN(qty)) {
        console.warn("Invalid cart item skipped:", item);
        return;
      }

      total += price * qty;

      // console.log(item);
      cartContainer.innerHTML += `
      <div class="cart-item">
        <img src="/${item.image}" alt="${item.name}">
        <div class="cart-details">
          <h4>${item.name}</h4>
          <p>
          $${price.toFixed(2)} × ${qty} =
          <strong>$${(price * qty).toFixed(2)}</strong>
          </p>
          <button onclick="increaseQty(${index})">+</button>
          <button onclick="decreaseQty(${index})">-</button>
          <button onclick="removeItem(${index})">Remove</button>
        </div>
      </div>
    `;
    });
    const checkoutBtn = document.querySelector(".cart-actions a.btn-success");
    if (checkoutBtn) {
      checkoutBtn.style.pointerEvents = total === 0 ? "none" : "auto";
      checkoutBtn.style.opacity = total === 0 ? "0.5" : "1";
    }

    totalPriceEl.textContent = "Total: $" + total.toFixed(2);
  }

  window.increaseQty = (index) => {
    cart[index].qty++;
    updateCart();
  };

  window.decreaseQty = (index) => {
    if (cart[index].qty > 1) {
      cart[index].qty--;
    }
    updateCart();
  };

  window.removeItem = (index) => {
    cart.splice(index, 1);
    updateCart();
  };

  function updateCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
  }

  renderCart();
});
