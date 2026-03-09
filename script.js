let count = 0;

function incrementCart() {
  count++;
  const cartCountElement = document.getElementById("cart-count");
  if (cartCountElement) {
    cartCountElement.innerText = `Cart (${count})`;
  }
  alert("Product added to cart!");
}
/* our website changes is done */

// Add event listeners if elements exist
document.addEventListener("DOMContentLoaded", () => {
  const addToCartBtn = document.querySelector(".add-to-cart-btn");
  if (addToCartBtn) {
    addToCartBtn.addEventListener("click", incrementCart);
  }

  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Message Sent!");
      contactForm.reset();
    });
  }
});
