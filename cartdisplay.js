document.addEventListener('DOMContentLoaded', () => {
    const cartContainer = document.getElementById('cart-items-container');
    const cart = JSON.parse(localStorage.getItem('vanturaCart')) || [];

    if (cart.length === 0) {
        cartContainer.innerHTML = "<h1>Your cart is empty.</h1>";
        return;
    }

    // Loop through each item and create HTML
    cartContainer.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <img src="${item.image}" width="80">
            <div class="item-details">
                <h4>${item.name}</h4>
                <p>Size: ${item.size.toUpperCase()} | Color: ${item.color}</p>
                <p>Price: ${item.price} x ${item.qty}</p>
            </div>
            <button onclick="removeItem(${index})">Remove</button>
        </div>
    `).join('');
});

function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem('vanturaCart'));
    cart.splice(index, 1); // Remove item at this position
    localStorage.setItem('vanturaCart', JSON.stringify(cart));
    location.reload(); // Refresh page to show updated cart
}