const urlParams = new URLSearchParams(window.location.search);
const isBuyNow = urlParams.get("buyNow") === "1";

const cart = JSON.parse(localStorage.getItem("cart")) || [];
const checkoutItem = JSON.parse(localStorage.getItem("checkoutItem")); // single product

const checkoutItems = document.getElementById("checkoutItems");
const subTotalEl = document.getElementById("subTotal");
const grandTotalEl = document.getElementById("grandTotal");

function renderCheckoutItems() {
  checkoutItems.innerHTML = "";
  let subtotal = 0;

  if (isBuyNow && checkoutItem) {
    // Buy Now flow
    const total = checkoutItem.price * checkoutItem.qty;
    subtotal += total;
    checkoutItems.innerHTML += `
      <div class="summary-item">
        <span>${checkoutItem.name} × ${checkoutItem.qty}</span>
        <span>$${total.toFixed(2)}</span>
      </div>
    `;
  } else if (!isBuyNow && cart.length > 0) {
    // Cart flow
    cart.forEach((item) => {
      const total = parseFloat(item.price) * parseInt(item.qty);
      subtotal += total;
      checkoutItems.innerHTML += `
        <div class="summary-item">
          <span>${item.name} × ${item.qty}</span>
          <span>$${total.toFixed(2)}</span>
        </div>
      `;
    });
  } else {
    checkoutItems.innerHTML = "<p>Your checkout is empty.</p>";
  }

  subTotalEl.textContent = `$${subtotal.toFixed(2)}`;
  grandTotalEl.textContent = `$${(subtotal + 5).toFixed(2)}`;
}

// Modal and order placement logic (same as before)
const placeOrderBtn = document.querySelector(".btn-success");
const modal = document.getElementById("placeOrderModal");
const modalOrderSummary = document.getElementById("modalOrderSummary");
const modalGrandTotal = document.getElementById("modalGrandTotal");
const confirmBtn = document.getElementById("confirmOrder");
const cancelBtn = document.getElementById("cancelOrder");

placeOrderBtn.addEventListener("click", () => {
  modalOrderSummary.innerHTML = "";
  let subtotal = 0;

  if (isBuyNow && checkoutItem) {
    const total = checkoutItem.price * checkoutItem.qty;
    subtotal += total;
    modalOrderSummary.innerHTML += `
      <div>
        <span>${checkoutItem.name} × ${checkoutItem.qty}</span>
        <span>$${total.toFixed(2)}</span>
      </div>
    `;
  } else if (!isBuyNow && cart.length > 0) {
    cart.forEach((item) => {
      const total = parseFloat(item.price) * parseInt(item.qty);
      subtotal += total;
      modalOrderSummary.innerHTML += `
        <div>
          <span>${item.name} × ${item.qty}</span>
          <span>$${total.toFixed(2)}</span>
        </div>
      `;
    });
  }

  modalGrandTotal.textContent = `$${(subtotal + 5).toFixed(2)}`;
  modal.style.display = "flex";
});

confirmBtn.addEventListener("click", () => {
  alert("Your order has been placed successfully!");
  if (isBuyNow && checkoutItem) localStorage.removeItem("checkoutItem");
  if (!isBuyNow && cart.length > 0) localStorage.removeItem("cart");
  window.location.href = "../../index.html";
});

cancelBtn.addEventListener("click", () => modal.style.display = "none");
window.addEventListener("click", (e) => {
  if (e.target === modal) modal.style.display = "none";
});

renderCheckoutItems();
