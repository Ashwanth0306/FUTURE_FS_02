// Get cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItemsDiv = document.getElementById("cart-items");
const totalSpan = document.getElementById("total");

// Render cart items
function renderCart() {
  cartItemsDiv.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartItemsDiv.innerHTML = "<p>Your cart is empty</p>";
    totalSpan.innerText = 0;
    return;
  }

  cart.forEach((item, index) => {
    total += item.price;

    cartItemsDiv.innerHTML += `
      <div style="display:flex;align-items:center;margin:10px 0;">
        <img src="${item.image}" width="80">
        <div style="margin-left:15px;flex:1;">
          <p><b>${item.title}</b></p>
          <p>₹${item.price}</p>
        </div>
        <button onclick="removeItem(${index})">❌</button>
      </div>
      <hr>
    `;
  });

  totalSpan.innerText = total;
}

// Remove item from cart
function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

// Payment simulation
function pay() {
  if (cart.length === 0) {
    alert("Cart is empty!");
    return;
  }

  alert("Payment successful! Order placed.");
  localStorage.removeItem("cart");
  window.location.href = "invoice.html";

}

// Initial render
renderCart();
