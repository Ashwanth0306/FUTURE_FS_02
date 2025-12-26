const product = JSON.parse(localStorage.getItem("selectedProduct"));
document.getElementById("product-name").innerText = product.title;

let reviews = JSON.parse(localStorage.getItem("reviews_" + product.id)) || [];

function renderReviews() {
  const box = document.getElementById("review-list");
  box.innerHTML = "";

  reviews.forEach(r => {
    box.innerHTML += `
      <p><b>${r.user}</b> ⭐${r.stars}</p>
      <p>${r.text}</p>
      <hr>
    `;
  });

  document.getElementById("avg-rating").innerText =
    "Average Rating: " +
    (reviews.reduce((a,b)=>a+Number(b.stars),0)/reviews.length || product.rating).toFixed(1);
}

function addReview() {
  reviews.push({
    user: user.value,
    stars: stars.value,
    text: text.value
  });
  localStorage.setItem("reviews_" + product.id, JSON.stringify(reviews));
  renderReviews();
}

renderReviews();
