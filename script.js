
/* Products */

let products = [

    {
        name: "Pink Scrunchie",
        price: 500,
        image: "images/pink_scrunchie.webp",
        description: "Beautiful soft pink scrunchie for everyday styling."
    },

    {
        name: "Floral Scrunchie",
        price: 600,
        image: "images/floral_scrunchie.webp",
        description: "Elegant floral scrunchie with a lovely design."
    },

    {
        name: "Sleepwear",
        price: 2500,
        image: "images/sleepwear.webp",
        description: "Comfortable and beautiful sleepwear for relaxing."
    }

];

/* Cart Variables */

let cartCount = 0;
let cartTotal = 0;
let cartItems = [];

/* Display Products */

let productList = document.getElementById("product-list");

/* Display Products */

function displayProducts(productArray) {

    productList.innerHTML = "";

    for (let product of productArray) {

        productList.innerHTML += `

            <div class="product-card">

                <img src="${product.image}"
                     alt="${product.name}"
                     class="product-image">

                <h3>${product.name}</h3>

                <p>${product.description}</p>

                <p>Price: Rs. ${product.price}</p>

                <button onclick="addToCart(${product.price})">
                    Add to Cart
                </button>

            </div>

        `;
    }

}

displayProducts(products);

         

/* Add to Cart */

function addToCart(price) {

    cartCount++;

    cartTotal += price;

    let product = products.find(p => p.price === price);

    cartItems.push(product);

    document.getElementById("cart-count").innerText = cartCount;

    document.getElementById("cart-total").innerText = cartTotal;

    document.getElementById("cart-items").innerHTML = "";

    for (let item of cartItems) {

        document.getElementById("cart-items").innerHTML +=
            `<p>${item.name} - Rs. ${item.price}</p>`;

    }
    document.getElementById("checkout-total").innerText = cartTotal;

    alert("Product added to cart!");

}

/* Clear Cart */

function clearCart() {

    cartCount = 0;
    cartTotal = 0;
    cartItems = [];

    document.getElementById("cart-count").innerText = 0;

    document.getElementById("cart-total").innerText = 0;

    document.getElementById("cart-items").innerHTML = "Your cart is empty.";

}
document.getElementById("checkout-total").innerText = 0;
/* Search Products */

function searchProducts() {

    let searchValue = document
        .getElementById("search")
        .value.toLowerCase();

    let filteredProducts = products.filter(function(product) {

        return product.name.toLowerCase().includes(searchValue);

    });

    displayProducts(filteredProducts);

}

/* LESSON 13 - CHECKOUT FUNCTION */

document.getElementById("checkout-form").addEventListener("submit", function(event) {

    event.preventDefault();

    if (cartItems.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let customerName = document.getElementById("customer-name").value;
    let customerPhone = document.getElementById("customer-phone").value;
    let customerAddress = document.getElementById("customer-address").value;

    document.getElementById("checkout-total").innerText = cartTotal;

    alert(
        "Thank you, " + customerName +
        "! Your order has been received.\n" +
        "Phone: " + customerPhone +
        "\nAddress: " + customerAddress +
        "\nTotal: Rs. " + cartTotal
    );

});
