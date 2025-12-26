function openCart() {
  document.getElementById("sidebarCart").classList.add("show");
  renderSidebar();
}

function closeCart() {
  document.getElementById("sidebarCart").classList.remove("show");
}

function goToCart() {
  window.location.href = "cart.html";
}

function renderSidebar() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let total = 0;
  const box = document.getElementById("sidebar-items");
  box.innerHTML = "";

  cart.forEach(item => {
    total += item.price;
    box.innerHTML += `
      <div class="sidebar-item">
        <img src="${item.image}">
        <div>
          <p>${item.title}</p>
          <p>₹${item.price}</p>
        </div>
      </div>
    `;
  });

  document.getElementById("sidebar-total").innerText = total;
}
