const p = JSON.parse(localStorage.getItem("selectedProduct"));

document.getElementById("img").src = p.image;
document.getElementById("title").innerText = p.title;
document.getElementById("rating").innerText =
  "⭐ " + p.rating + " (" + p.reviews + " ratings)";
document.getElementById("price").innerText = "₹" + p.price;
document.getElementById("desc").innerText = p.description;

function addToCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(p);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Product added to cart");
  window.location.href = "cart.html";
}
function openReviews() {
  window.location.href = "reviews.html";
}
