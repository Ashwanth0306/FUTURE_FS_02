const list = document.getElementById("product-list");

function render(data) {
  list.innerHTML = "";
  data.forEach(p => {
    list.innerHTML += `
      <div class="product">
        <img src="${p.image}">
        <h4>${p.title}</h4>
        <p>⭐ ${p.rating} (${p.reviews})</p>
        <p><b>₹${p.price}</b></p>
        <button onclick="openProduct(${p.id})">View</button>
      </div>
    `;
  });
}

function openProduct(id) {
  localStorage.setItem("selectedProduct",
    JSON.stringify(products.find(p => p.id === id)));
  window.location.href = "product.html";
}

function filterCategory(cat) {
  if (cat === "All") render(products);
  else render(products.filter(p => p.category === cat));
}

render(products);
