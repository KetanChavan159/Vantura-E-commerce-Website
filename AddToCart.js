document.addEventListener("DOMContentLoaded", function () {
    const cartButtons = document.querySelectorAll(".buy-btn");

    cartButtons.forEach((button) => {
        button.addEventListener("click", function () {
            const productCard = button.closest(".product-card");

            // Get product details
            const productName = productCard.querySelector("h3").innerText;
            const productPrice = productCard.querySelector(".price").innerText;
            const productImage = productCard.querySelector("img").getAttribute("src");

            // Get selected size
            const selectedSize = productCard.querySelector('input[type="radio"]:checked');
            const size = selectedSize ? selectedSize.value.toUpperCase() : "M";

            // Get selected color
            const color = productCard.querySelector('select[name="color"]').value;

            // Get quantity
            const qtyInput = productCard.querySelector('input[type="number"]');
            const quantity = parseInt(qtyInput.value) || 1;

            // Create product object
            const product = {
                name: productName,
                price: productPrice,
                image: productImage,
                size: size,
                color: color,
                quantity: quantity
            };

            // Get existing cart from localStorage
            let cart = JSON.parse(localStorage.getItem("cart")) || [];

            // Check if same product already exists (same name + size + color)
            const existingProductIndex = cart.findIndex(item =>
                item.name === product.name &&
                item.size === product.size &&
                item.color === product.color
            );

            if (existingProductIndex !== -1) {
                // If product already in cart, increase quantity
                cart[existingProductIndex].quantity += quantity;
            } else {
                // Otherwise add new product
                cart.push(product);
            }

            // Save back to localStorage
            localStorage.setItem("cart", JSON.stringify(cart));

            // Success message
            alert(`${productName} added to cart! 🛒`);
        });
    });
});