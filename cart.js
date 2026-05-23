fetch("http://localhost:5000/api/cart")
  .then(res => res.json())
  .then(data => {
    const cartContainer = document.getElementById("cartItems");

    cartContainer.innerHTML = "";

    data.forEach(item => {
      const div = document.createElement("div");

      div.innerHTML = `
        <h3>${item.product_name}</h3>
        <img src="${item.image_url}" width="150"/>
        <p>Price: ₹${item.price}</p>
        <hr/>
      `;

      cartContainer.appendChild(div);
    });
  });

  div.innerHTML = `
  <h3>${item.product_name}</h3>
  <img src="${item.image_url}" width="150" />
  <p>Price: ₹${item.price}</p>
  <button onclick="deleteItem(${item.id})">Remove</button>
  <hr/>
`;
function deleteItem(id) {
  fetch(`http://localhost:5000/api/cart/${id}`, {
    method: "DELETE"
  }).then(() => location.reload());
}

let total = 0;

data.forEach(item => {
  total += item.price;
});

document.getElementById("totalPrice").innerText = "Total: ₹" + total;