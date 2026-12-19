 
const products = [
    {
        name: "Wireless Headphones",
        category: "electronics",
        price: 2500,
        rating: 4.5,
        icon: "🎧"
    },
    {
        name: "Smart Watch",
        category: "electronics",
        price: 4500,
        rating: 4.2,
        icon: "⌚"
    },
    {
        name: "Bluetooth Speaker",
        category: "electronics",
        price: 1800,
        rating: 4.0,
        icon: "🔊"
    },
    {
        name: "Running Shoes",
        category: "fashion",
        price: 3200,
        rating: 4.4,
        icon: "👟"
    },
    {
        name: "Casual T-Shirt",
        category: "fashion",
        price: 800,
        rating: 4.1,
        icon: "👕"
    },
    {
        name: "Backpack",
        category: "fashion",
        price: 1500,
        rating: 4.3,
        icon: "🎒"
    },
    {
        name: "Sunglasses",
        category: "accessories",
        price: 1200,
        rating: 4.0,
        icon: "🕶️"
    },
    {
        name: "Wrist Watch",
        category: "accessories",
        price: 2800,
        rating: 4.6,
        icon: "⌚"
    },
    {
        name: "Wallet",
        category: "accessories",
        price: 900,
        rating: 3.9,
        icon: "👛"
    }
];
 
const productList = document.getElementById("product-list");
const categoryFilter = document.getElementById("category");
const priceFilter = document.getElementById("max-price");
const priceValue = document.getElementById("price-value");
const sortFilter = document.getElementById("sort");
const resultCount = document.getElementById("result-count");
const noProducts = document.getElementById("no-products");
const resetButton = document.getElementById("reset");
 
function displayProducts() {
    let filteredProducts = [...products];
 
    const selectedCategory = categoryFilter.value;
    const maxPrice = Number(priceFilter.value);
    const selectedSort = sortFilter.value;
 
    if (selectedCategory !== "all") {
        filteredProducts = filteredProducts.filter(product =>
            product.category === selectedCategory
        );
    }
 
    filteredProducts = filteredProducts.filter(product =>
        product.price <= maxPrice
    );
 
    if (selectedSort === "low-high") {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (selectedSort === "high-low") {
        filteredProducts.sort((a, b) => b.price - a.price);
    } else if (selectedSort === "name") {
        filteredProducts.sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    }
 
    productList.innerHTML = "";
 
    resultCount.textContent =
        `Showing ${filteredProducts.length} products`;
 
    noProducts.classList.toggle("hidden", filteredProducts.length !== 0);
 
    filteredProducts.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";
 
        card.innerHTML = `
            <div class="product-icon">${product.icon}</div>
            <h3>${product.name}</h3>
            <p>Category: ${product.category}</p>
            <p class="price">₹${product.price}</p>
            <p>Rating: ⭐ ${product.rating}/5</p>
        `;
 
        productList.appendChild(card);
    });
}
 
categoryFilter.addEventListener("change", displayProducts);
priceFilter.addEventListener("input", () => {
    priceValue.textContent = priceFilter.value;
    displayProducts();
});
sortFilter.addEventListener("change", displayProducts);
 
resetButton.addEventListener("click", () => {
    categoryFilter.value = "all";
    priceFilter.value = 50000;
    priceValue.textContent = 50000;
    sortFilter.value = "default";
    displayProducts();
});
 
displayProducts();
 