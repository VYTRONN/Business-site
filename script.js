const products = [
  { name: "iPhone 14", price: "₦900,000", img: "https://via.placeholder.com/200" },
  { name: "Laptop", price: "₦450,000", img: "https://via.placeholder.com/200" },
  { name: "Sneakers", price: "₦80,000", img: "https://via.placeholder.com/200" },
  { name: "Headphones", price: "₦50,000", img: "https://via.placeholder.com/200" }
];

let cartCount = 0;

function displayProducts() {
  const container = document.getElementById("product-list");

  products.forEach((p) => {
    const div = document.createElement("div");
    div.className = "product";

    div.innerHTML = `
      <img src="${p.img}" />
      <h3>${p.name}</h3>
      <p>${p.price}</p>
      <button onclick="addToCart()">Add to Cart</button>
    `;

    container.appendChild(div);
  });
}

function addToCart() {
  cartCount++;
  document.getElementById("cart-count").innerText = cartCount;
}

function scrollToProducts() {
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
}

function sendMessage(e) {
  e.preventDefault();
  alert("Message sent!");
}

displayProducts();