// نجيب id من الرابط
const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

// نجيب بيانات المنتج
fetch(`https://dummyjson.com/products/${productId}`)
  .then(res => res.json())
  .then(product => {
    renderSingleProduct(product);
  });

function renderSingleProduct(product) {
  const container = document.getElementById("productDetails");

  const oldPrice = Math.round(
    product.price / (1 - product.discountPercentage / 100)
  );

  container.innerHTML = `
    <div class="row g-5">

      <!-- الصور -->
      <div class="col-md-6">
        <img 
          id="mainImage" 
          src="${product.thumbnail}" 
          class="img-fluid border mb-3"
        >

        <div class="d-flex gap-2 flex-wrap">
          ${product.images.map(img => `
            <img 
              src="${img}" 
              class="thumb-img"
              onclick="changeImage('${img}')"
            >
          `).join("")}
        </div>
      </div>

      <!-- تفاصيل المنتج -->
      <div class="col-md-6">

        <h2 class="fw-bold">${product.title}</h2>

        <p class="rating">
          ⭐ ${product.rating} <span class="text-muted">(reviews)</span>
        </p>

        <div class="mb-3">
          <span class="price">$${product.price}</span>
          <span class="old-price">$${oldPrice}</span>
          <span class="text-danger ms-2">
            -${product.discountPercentage}%
          </span>
        </div>

        <p class="text-muted">${product.description}</p>

        <p><strong>Availability:</strong>
          ${product.stock > 0 ? "In Stock" : "Out of Stock"}
        </p>

        <p><strong>SKU:</strong> SKU-${product.id}</p>

        <p><strong>Shipping:</strong> Free shipping</p>

        <div class="d-flex gap-3 mt-4">
          <button class="btn btn-dark px-4">Add to Cart</button>
          <button class="btn btn-outline-dark px-4">Add to Wishlist</button>
        </div>

      </div>
    </div>
  `;
}

// تغيير الصورة الرئيسية
function changeImage(src) {
  document.getElementById("mainImage").src = src;
}
