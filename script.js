
/* =====================================
   ROSE GALLERY - ONLINE SHOPPING STORE
===================================== */

/* PRODUCT DETAILS */

let products = [

    {
        id: 1,
        name: "Pink Satin Scrunchie",
        price: 500,
        image: "images/pink_satin.webp",
        category: "Scrunchies",
        description: "Beautiful soft pink satin scrunchie."
    },
    {
        id: 2,
        name: "Floral Scrunchie",
        price: 600,
        image: "images/floral_new.webp",
        category: "Scrunchies",
        description: "Elegant floral scrunchie for everyday styling."
    },
    {
        id: 3,
        name: "Classic Sleepwear",
        price: 2500,
        image: "images/classic_sleepwear.webp",
        category: "Sleepwear",
        description: "Comfortable and beautiful sleepwear set."
    },
    {
        id: 4,
        name: "Rose Pink Hair Scrunchie",
        price: 450,
        image: "images/rose_pink.webp",
        category: "Scrunchies",
        description: "A lovely pink accessory for your hair."
    },
    {
        id: 5,
        name: "Garden Floral Scrunchie",
        price: 650,
        image: "images/garden_floral.webp",
        category: "Scrunchies",
        description: "Pretty floral design with a soft finish."
    },
    {
        id: 6,
        name: "Luxury Night Suit",
        price: 3200,
        image: "images/luxury_night_suit.webp",
        category: "Sleepwear",
        description: "Luxury night suit for a relaxing night."
    },
    {
        id: 7,
        name: "Everyday Pink Scrunchie",
        price: 400,
        image: "images/everyday_pink.webp",
        category: "Scrunchies",
        description: "Simple and stylish everyday scrunchie."
    },
    {
        id: 8,
        name: "Elegant Floral Hair Tie",
        price: 550,
        image: "images/elegant_floral.webp",
        category: "Hair Accessories",
        description: "Elegant floral hair accessory."
    },
    {
        id: 9,
        name: "Comfort Nightwear Set",
        price: 2800,
        image: "images/comfort_nightwear.webp",
        category: "Sleepwear",
        description: "Soft and comfortable nightwear set."
    },
    {
        id: 10,
        name: "Blush Pink Scrunchie",
        price: 500,
        image: "images/blush_pink.webp",
        category: "Scrunchies",
        description: "Beautiful blush pink hair scrunchie."
    },
    {
        id: 11,
        name: "Vintage Floral Scrunchie",
        price: 700,
        image: "images/vintage_floral.webp",
        category: "Scrunchies",
        description: "Vintage-inspired floral hair accessory."
    },
    {
        id: 12,
        name: "Soft Sleepwear Collection",
        price: 3500,
        image: "images/soft_sleepwear.webp",
        category: "Sleepwear",
        description: "A lovely collection of comfortable sleepwear."
    },
    {
        id: 13,
        name: "Pretty Pink Hair Accessory",
        price: 600,
        image: "images/pink_accessory.webp",
        category: "Hair Accessories",
        description: "A pretty accessory to complete your look."
    },
    {
        id: 14,
        name: "Floral Beauty Accessory",
        price: 750,
        image: "images/floral_accessory.webp",
        category: "Hair Accessories",
        description: "Beautiful floral accessory for your collection."
    },
    {
        id: 15,
        name: "Rose Comfort Night Suit",
        price: 3000,
        image: "images/rose_night_suit.webp",
        category: "Sleepwear",
        description: "Elegant and comfortable night suit."
    }

];


/* SHOPPING CART */

let cartItems = [];

try {
    const savedCart = JSON.parse(
        localStorage.getItem("roseGalleryCart")
    );

    if (Array.isArray(savedCart)) {
        cartItems = savedCart.filter(item =>
            products.some(product =>
                product.id === Number(item.productId)
            ) && Number(item.quantity) > 0
        );
    }
} catch (error) {
    cartItems = [];
}


/* DISPLAY PRODUCTS */

function displayProducts(productList = products) {

    const productContainer =
        document.getElementById("product-list");

    if (!productContainer) return;

    productContainer.innerHTML = "";

    if (productList.length === 0) {
        productContainer.innerHTML =
            "<p>No products found.</p>";
        return;
    }

    productList.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <img
                src="${product.image}"
                alt="${product.name}"
                class="product-image"
            >

            <h3>${product.name}</h3>

            <p>${product.description}</p>

            <p><strong>Category:</strong> ${product.category}</p>

            <h3>Rs. ${product.price.toLocaleString("en-PK")}</h3>

            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        `;

        productContainer.appendChild(card);

    });

}


/* SEARCH PRODUCTS */


let activeCategory = "All";

function searchProducts() {

    const searchInput = document.getElementById("search");
    const searchValue = searchInput.value.toLowerCase();

    const filteredProducts = products.filter(product => {

        const matchesSearch =
            product.name.toLowerCase().includes(searchValue) ||
            product.category.toLowerCase().includes(searchValue) ||
            product.description.toLowerCase().includes(searchValue);

        const matchesCategory =
            activeCategory === "All" ||
            product.category === activeCategory;

        return matchesSearch && matchesCategory;

    });

    displayProducts(filteredProducts);
}


function filterCategory(category) {

    activeCategory = category;

    searchProducts();

}



/* SAVE CART */

function saveCart() {

    localStorage.setItem(
        "roseGalleryCart",
        JSON.stringify(cartItems)
    );

}


/* ADD TO CART */

function addToCart(productId) {

    const existingItem = cartItems.find(
        item => item.productId === productId
    );

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cartItems.push({
            productId: productId,
            quantity: 1
        });

    }

    saveCart();
    renderCart();

}


/* CHANGE PRODUCT QUANTITY */

function changeQuantity(productId, amount) {

    const item = cartItems.find(
        item => item.productId === productId
    );

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {

        removeFromCart(productId);
        return;

    }

    saveCart();
    renderCart();

}


/* REMOVE PRODUCT FROM CART */

function removeFromCart(productId) {

    cartItems = cartItems.filter(
        item => item.productId !== productId
    );

    saveCart();
    renderCart();

}


/* CLEAR CART */

function clearCart() {

    cartItems = [];

    saveCart();
    renderCart();

}


/* DISPLAY CART AND TOTAL */

function renderCart() {

    const cartContainer =
        document.getElementById("cart-items");

    let total = 0;
    let totalItems = 0;

    let cartHTML = "";

    cartItems.forEach(item => {

        const product = products.find(
            product => product.id === item.productId
        );

        if (!product) return;

        const subtotal = product.price * item.quantity;

        total += subtotal;
        totalItems += item.quantity;

        cartHTML += `
            <div class="cart-item">

                <h3>${product.name}</h3>

                <p>Price: Rs. ${product.price}</p>

                <p>
                    Quantity: ${item.quantity}
                </p>

                <p>
                    Subtotal: Rs. ${subtotal.toLocaleString("en-PK")}
                </p>

                <button onclick="changeQuantity(${product.id}, -1)">
                    -
                </button>

                <button onclick="changeQuantity(${product.id}, 1)">
                    +
                </button>

                <button onclick="removeFromCart(${product.id})">
                    Remove
                </button>

            </div>
        `;

    });

    if (cartContainer) {

        cartContainer.innerHTML =
            cartHTML || "<p>Your cart is empty.</p>";

    }

    const cartCount =
        document.getElementById("cart-count");

    const navCartCount =
        document.getElementById("nav-cart-count");

    const cartTotal =
        document.getElementById("cart-total");

    const checkoutTotal =
        document.getElementById("checkout-total");

    if (cartCount) {
        cartCount.textContent = totalItems;
    }

    if (navCartCount) {
        navCartCount.textContent = totalItems;
    }

    if (cartTotal) {
        cartTotal.textContent =
            "Total: Rs. " + total.toLocaleString("en-PK");
    }

    if (checkoutTotal) {
        checkoutTotal.textContent =
            "Rs. " + total.toLocaleString("en-PK");
    }

}


/* CHECKOUT */

const checkoutForm =
    document.getElementById("checkout-form");

if (checkoutForm) {

    checkoutForm.addEventListener("submit", function(event) {

        event.preventDefault();

        if (cartItems.length === 0) {

            alert("Your shopping cart is empty!");
            return;

        }

        const customerName =
            document.getElementById("customer-name").value;

        const customerPhone =
            document.getElementById("customer-phone").value;

        const customerCity =
            document.getElementById("customer-city").value;

        const customerAddress =
            document.getElementById("customer-address").value;

        let total = 0;

        cartItems.forEach(item => {

            const product = products.find(
                product => product.id === item.productId
            );

            if (product) {
                total += product.price * item.quantity;
            }

        });

        alert(
            "Thank you, " + customerName + "!\n\n" +
            "Phone: " + customerPhone + "\n" +
            "City: " + customerCity + "\n" +
            "Address: " + customerAddress + "\n\n" +
            "Order Total: Rs. " + total.toLocaleString("en-PK") +
            "\n\nThis is a demo checkout. Your order has not been sent to the store."
        );

        checkoutForm.reset();

    });

}


/* START WEBSITE */

displayProducts();
renderCart();
