// Wait until the HTML page is fully loaded
document.addEventListener("DOMContentLoaded", function() {

  // Select all buttons that have the class "cart-btn"
  const cartButtons = document.querySelectorAll(".cart-btn");

  // Loop through each Add to Cart button
  cartButtons.forEach(button => {

    // Add click event listener to every button
    button.addEventListener("click", function() {

      // Show alert message when button is clicked
      alert("✅ Product added to cart!");

    });

  });

});






