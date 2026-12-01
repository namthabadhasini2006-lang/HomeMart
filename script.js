let cart = [];

const cartCountDisplay = document.getElementById("cart-count");
const cartButton = document.querySelector(".cart-btn");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotalDisplay = document.getElementById("cart-total");
const addButtons = document.querySelectorAll(".product-card button");
const checkoutButton = document.getElementById("checkout-btn");

// Add products to cart
addButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const card = button.closest(".product-card");

        const name = card.querySelector("h3").textContent;
        const priceText = card.querySelector("p").textContent;
        const price = Number(priceText.replace(/[₹,]/g, ""));

        cart.push({
            name: name,
            price: price
        });

        updateCart();

        alert(name + " added to cart! 🛒");
    });
});

// Update cart display
function updateCart() {
    cartCountDisplay.textContent = cart.length;

    cartItemsContainer.innerHTML = "";

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = "<p>Your cart is empty.</p>";
    }

    let total = 0;

    cart.forEach(function(item, index) {
        total += item.price;

        const itemElement = document.createElement("div");
        itemElement.className = "cart-item";

        itemElement.innerHTML = `
            <span>${item.name} - ₹${item.price.toLocaleString("en-IN")}</span>
            <button onclick="removeItem(${index})">Remove</button>
        `;

        cartItemsContainer.appendChild(itemElement);
    });

    cartTotalDisplay.textContent =
        "Total: ₹" + total.toLocaleString("en-IN");
}

// Remove a product
function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

// Click Cart button to go to cart section
cartButton.addEventListener("click", function() {
    document.getElementById("shopping-cart").scrollIntoView({
        behavior: "smooth"
    });
});

// Checkout button
checkoutButton.addEventListener("click", function() {
    if (cart.length === 0) {
        alert("Your cart is empty! Please add a product first.");
    } else {
        alert("Thank you for shopping at HomeMart! ❤️");
    }
});
.category-filters {
    display: flex;
    justify-content: center;
    gap: 12px;
    flex-wrap: wrap;
    margin: 10px 0 25px;
}

.filter-btn {
    padding: 10px 22px;
    border: 1px solid #314b3b;
    border-radius: 25px;
    background: white;
    color: #314b3b;
    cursor: pointer;
    transition: 0.3s;
}

.filter-btn:hover,
.filter-btn.active {
    background: #314b3b;
    color: white;
}
/* Product Search and Category Filters */

const searchInput = document.getElementById("product-search");
const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");

let selectedCategory = "all";

function filterProducts() {
    const searchText = searchInput.value.toLowerCase();

    productCards.forEach(function(card) {
        const productName = card.querySelector("h3").textContent.toLowerCase();
        const category = card.dataset.category;

        const matchesSearch = productName.includes(searchText);
        const matchesCategory =
            selectedCategory === "all" || category === selectedCategory;

        if (matchesSearch && matchesCategory) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }
    });
}

// Search
searchInput.addEventListener("input", filterProducts);

// Categories
filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        selectedCategory = button.dataset.category;

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        filterProducts();
    });
});