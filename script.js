let products = JSON.parse(localStorage.getItem("products")) || [
  {
    id: 1,
    name: "Canvas Print",
    description: "Beautiful wall art.",
    price: 29.99,
    image: "https://via.placeholder.com/200x150?text=Canvas"
  },
  {
    id: 2,
    name: "Sculpture",
    description: "Modern abstract sculpture.",
    price: 49.99,
    image: "https://via.placeholder.com/200x150?text=Sculpture"
  }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveData() {
  localStorage.setItem("products", JSON.stringify(products));
  localStorage.setItem("cart", JSON.stringify(cart));
}

function renderProducts() {
  const section = document.getElementById("product-section");
  section.innerHTML = "";
  products.forEach((product, index) => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <p><strong>£${product.price.toFixed(2)}</strong></p>
      <button onclick="addToCart(${index})">Add to Basket</button>
    `;
    section.appendChild(div);
  });
}

function addToCart(index) {
  cart.push(products[index]);
  document.getElementById("cart-count").textContent = cart.length;
  saveData();
}

function showCheckout() {
  document.getElementById("checkout-modal").classList.remove("hidden");
  const list = document.getElementById("cart-items");
  list.innerHTML = "";
  let total = 0;
  cart.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - £${item.price.toFixed(2)}`;
    list.appendChild(li);
    total += item.price;
  });
  document.getElementById("cart-total").textContent = total.toFixed(2);
}

function closeCheckout() {
  document.getElementById("checkout-modal").classList.add("hidden");
}

function addNewProduct() {
  const name = document.getElementById("new-name").value;
  const desc = document.getElementById("new-desc").value;
  const price = parseFloat(document.getElementById("new-price").value);
  const img = document.getElementById("new-img").value;

  if (name && desc && !isNaN(price) && img) {
    products.push({ id: Date.now(), name, description: desc, price, image: img });
    saveData();
    renderProducts();
  }
}

document.getElementById("view-cart").addEventListener("click", showCheckout);

renderProducts();
document.getElementById("cart-count").textContent = cart.length;