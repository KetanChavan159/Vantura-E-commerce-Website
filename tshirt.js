// Initialize cart from LocalStorage (if it exists)
let cart = JSON.parse(localStorage.getItem('vanturaCart')) || [];

function addToCart(button) {
    // 1. Find the specific card containing this button
    const card = button.closest('.product-card');

    // 2. Collect the data from this specific card
    const product = {
        id: Date.now(), // Unique ID for the cart
        name: card.querySelector('h3').innerText,
        price: card.querySelector('.price').innerText,
        image: card.querySelector('img').src,
        // Find the radio button that is CHECKED in this specific card
        size: card.querySelector('input[name="size"]:checked')?.value || 'Not Selected',
        color: card.querySelector('select[name="color"]').value,
        qty: parseInt(card.querySelector('input[type="number"]').value)
    };

    // 3. Start Loading Animation (Button Styling)
    const originalText = button.innerHTML;
    button.disabled = true;
    button.innerHTML = '<div class="spinner"></div>'; // Assuming you have your spinner CSS
    button.classList.add('is-loading');

    // 4. Simulate a short delay (for the loading feel)
    setTimeout(() => {
        // Add to our cart array
        cart.push(product);
        
        // Save to LocalStorage (so data persists on refresh)
        localStorage.setItem('vanturaCart', JSON.stringify(cart));

        // 5. Reset Button & Provide Feedback
        button.disabled = false;
        button.innerHTML = "Added!";
        button.classList.remove('is-loading');
        button.style.backgroundColor = "#1eff00ff"; // Change color to indicate success
        button.style.color = "white";

        console.log("Cart Updated:", cart);

        // Reset button text after 2 seconds
        setTimeout(() => {
            button.innerHTML = "Add to Cart";
            button.style.backgroundColor = ""; // Reset to original CSS
            button.style.color = "";
        }, 2000);

    }, 800);
}

function startLoading() {
    const btn = document.getElementById('submitBtn');
    
    // If already loading, don't do anything
    if(btn.classList.contains('is-loading')) return;

    btn.classList.add('is-loading');
    
    // Simulate a process
    setTimeout(() => {
        btn.classList.remove('is-loading');
        // You can change the text after loading if you want:
        // btn.querySelector('.btn-text').textContent = "Added!";
    }, 2000);
}