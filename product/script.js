// Load cart count on page load
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
});

// Update cart count badge based on actual cartItems array
function updateCartCount() {
  let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
  let cartCountEl = document.getElementById("cart-count");
  if (cartCountEl) {
    cartCountEl.innerText = cartItems.length;
  }
}

// Add to cart function
function addToCart(product) {
  let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
  cartItems.push(product);
  localStorage.setItem("cartItems", JSON.stringify(cartItems));
  
  // Update cart count badge on current page
  updateCartCount();
}
