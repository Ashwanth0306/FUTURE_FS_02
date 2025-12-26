function add() {
  let items = JSON.parse(localStorage.getItem("adminProducts")) || [];
  items.push({ name: name.value, price: price.value });
  localStorage.setItem("adminProducts", JSON.stringify(items));
  alert("Product added (demo)");
}
