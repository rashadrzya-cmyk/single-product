let cart = [];
let wishlist = [];
let products = []; 

fetch("https://dummyjson.com/products/category/smartphones")
  .then(res => res.json())
  .then(data => {
    products = data.products.slice(0, 8); // أول ٨ منتجات
    renderProducts(products); // نعرضهم على الصفحة
  })
 

const container = document.querySelector(".products-container");
function renderProducts(list) {
  container.innerHTML = "";

  list.forEach(product => {
    const inCart = cart.includes(product.id);
    const inWishlist = wishlist.includes(product.id);

   container.innerHTML += `
  <div style="width:300px;border:1px solid #000;padding:10px">
    
    <a href="single-product.html?id=${product.id}">
      <img src="${product.thumbnail}" width="100%" height="150">
    </a>

    <a href="single-product.html?id=${product.id}" style="text-decoration:none;color:black">
      <h4>${product.title}</h4>
    </a>

    <p>${product.description}</p>
    ...
 
        <!-- زر Cart -->
        <button
          class="btn ${inCart ? 'btn-danger' : 'btn-success'} w-100 mb-2"
          onclick="toggleCart(${product.id})"
        >
          ${inCart ? 'Remove from Cart' : 'Add to Cart'}
        </button>

        <!-- زر Wishlist -->
        <button
          class="btn ${inWishlist ? 'btn-warning' : 'btn-outline-warning'} w-100"
          onclick="toggleWishlist(${product.id})"
        >
          ${inWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
        </button>

      </div>
    `;
  });
}

renderProducts(products);
function searchProducts() {
  const input = document.getElementById("searchInput");
  const text = input.value.trim().toLowerCase(); 

  if (text === "") {
    alert("Search field cannot be empty");
    return; 
  }

  const result = products.filter(product =>
    product.title.toLowerCase().includes(text)
  );

  renderProducts(result);
}

function filterByPrice() {
  const minInput = document.getElementById("minPrice");
  const maxInput = document.getElementById("maxPrice");

  const min = Number(minInput.value);
  const max = Number(maxInput.value);

  if (
    minInput.value === "" ||
    maxInput.value === "" ||
    min < 0 ||
    max < 0 ||
    max <= min
  ) {
    alert("Please enter valid prices (max > min & positive numbers)");
    return; 
  }

  const result = products.filter(product =>
    product.price_after_sale >= min &&
    product.price_after_sale <= max
  );

  renderProducts(result);
}

function addToCart(id) {
  cart.push(id);
  updateCartCount();
}

function updateCartCount() {
  document.getElementById("cartCount").innerText = cart.length;
}
function toggleCart(id) {
  if (cart.includes(id)) {
  
    cart = cart.filter(item => item !== id);
  } else {
    
    cart.push(id);
  }

  updateCartCount();
  renderProducts(products);
}
function toggleWishlist(id) {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(item => item !== id);
  } else {
    wishlist.push(id);
  }

  renderProducts(products);
}
let hours = 7;
let minutes = 23;
let seconds = 45;

const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

function updateTimer() {
    if (seconds === 0) {
        if (minutes === 0) {
            if (hours === 0) {
                clearInterval(timerInterval);
                return;
            }
            hours--;
            minutes = 59;
            seconds = 59;
        } else {
            minutes--;
            seconds = 59;
        }
    } else {
        seconds--;
    }

    hoursEl.textContent = String(hours).padStart(2, "0");
    minutesEl.textContent = String(minutes).padStart(2, "0");
    secondsEl.textContent = String(seconds).padStart(2, "0");
}

const timerInterval = setInterval(updateTimer, 1000);


const savedCart = JSON.parse(localStorage.getItem("cart"));
if (savedCart) {
  cart = savedCart;
  updateCartCount();
}


setInterval(() => {
  localStorage.setItem("cart", JSON.stringify(cart));
}, 500);


