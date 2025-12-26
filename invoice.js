const cart = JSON.parse(localStorage.getItem("cart")) || [];
let sum = 0;

rows.innerHTML = cart.map(i => {
  sum += i.price;
  return `<tr><td>${i.title}</td><td>₹${i.price}</td></tr>`;
}).join("");

total.innerText = sum;
date.innerText = new Date().toLocaleString();

localStorage.removeItem("cart");
