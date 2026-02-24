// HERO CAROUSEL
let heroIndex = 0;
const heroSlides = document.getElementById("heroSlides");

function showHero() {
    heroSlides.style.transform = `translateX(-${heroIndex * 100}%)`;
}

function nextHero() {
    heroIndex = (heroIndex + 1) % 2;
    showHero();
}

function prevHero() {
    heroIndex = (heroIndex - 1 + 2) % 2;
    showHero();
}

// Auto hero slide
setInterval(nextHero, 4000);

// PRODUCT ROW SCROLL
// Slide the horizontal product slider by a fixed amount
function slideLeft(sliderId = 'slider') {
    const slider = document.getElementById(sliderId);
    if (!slider) return;
    slider.scrollBy({ left: -300, behavior: 'smooth' });
}

function slideRight(sliderId = 'slider') {
    const slider = document.getElementById(sliderId);
    if (!slider) return;
    slider.scrollBy({ left: 300, behavior: 'smooth' });
}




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
