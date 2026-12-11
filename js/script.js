// Список товаров магазина

const products = [
    {
        id: 1,
        name: "Женская куртка",
        category: "clothes",
        price: 5990,
        oldPrice: 7990,
        sizes: ["S", "M", "L"],
        color: "beige",
        image: "image/jacket.jpeg",
        badge: "Скидка",
        rating: 4.8,
        stock: true
    },
    {
        id: 2,
        name: "Элегантное платье",
        category: "clothes",
        price: 4490,
        oldPrice: 5490,
        sizes: ["S", "M", "L", "XL"],
        color: "black",
        image: "image/dress.jpeg",
        badge: "Хит",
        rating: 4.9,
        stock: true
    },
    {
        id: 3,
        name: "Базовая рубашка",
        category: "clothes",
        price: 2990,
        oldPrice: null,
        sizes: ["S", "M", "L", "XL"],
        color: "white",
        image: "image/shirt.jpeg",
        badge: "Новинка",
        rating: 4.7,
        stock: true
    },
    {
        id: 4,
        name: "Классические джинсы",
        category: "clothes",
        price: 3990,
        oldPrice: 4990,
        sizes: ["S", "M", "L"],
        color: "blue",
        image: "image/jeans.jpeg",
        badge: "Скидка",
        rating: 4.6,
        stock: true
    },
    {
        id: 5,
        name: "Кроссовки",
        category: "shoes",
        price: 6990,
        oldPrice: null,
        sizes: ["M", "L", "XL"],
        color: "white",
        image: "image/sneakers.jpeg",
        badge: "Новинка",
        rating: 4.9,
        stock: true
    },
    {
        id: 6,
        name: "Женская сумка",
        category: "accessories",
        price: 4990,
        oldPrice: 5990,
        sizes: ["S", "M"],
        color: "black",
        image: "image/bag.jpeg",
        badge: "Скидка",
        rating: 4.8,
        stock: true
    }
];

let cartCount = 0;

// Элементы страницы

const productList = document.getElementById("productList");
const productCount = document.getElementById("productCount");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const colorFilter = document.getElementById("colorFilter");
const priceFilter = document.getElementById("priceFilter");
const priceValue = document.getElementById("priceValue");
const stockFilter = document.getElementById("stockFilter");
const sortSelect = document.getElementById("sortSelect");

// Отображение товаров

function renderProducts() {
    let filteredProducts = [...products];

    const searchText = searchInput.value.toLowerCase();
    const category = categoryFilter.value;
    const color = colorFilter.value;
    const maxPrice = Number(priceFilter.value);

    const selectedSizes = Array.from(
        document.querySelectorAll(".size-filter:checked")
    ).map(input => input.value);

    filteredProducts = filteredProducts.filter(product => {
        const matchesSearch =
            product.name.toLowerCase().includes(searchText);

        const matchesCategory =
            category === "all" || product.category === category;

        const matchesColor =
            color === "all" || product.color === color;

        const matchesPrice = product.price <= maxPrice;

        const matchesSize =
            selectedSizes.length === 0 ||
            selectedSizes.some(size => product.sizes.includes(size));

        const matchesStock =
            !stockFilter.checked || product.stock;

        return matchesSearch &&
            matchesCategory &&
            matchesColor &&
            matchesPrice &&
            matchesSize &&
            matchesStock;
    });

    // Сортировка товаров

    if (sortSelect.value === "cheap") {
        filteredProducts.sort((a, b) => a.price - b.price);
    }

    if (sortSelect.value === "expensive") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    productList.innerHTML = "";

    productCount.textContent =
        `Найдено товаров: ${filteredProducts.length}`;

    if (filteredProducts.length === 0) {
        productList.innerHTML = `
            <div class="col-12">
                <p class="text-center text-muted py-5">
                    По вашему запросу товары не найдены.
                </p>
            </div>
        `;
        return;
    }

    filteredProducts.forEach(product => {
        const oldPrice = product.oldPrice
            ? `<span class="old-price">
                ${product.oldPrice.toLocaleString("ru-RU")} ₽
               </span>`
            : "";

        const card = document.createElement("div");
        card.className = "col-6 col-md-6 col-xl-4";

        card.innerHTML = `
            <div class="product-card">
                <div class="product-image-wrap">
                    <img src="${product.image}"
                         class="product-image"
                         alt="${product.name}"
                         loading="lazy"
                         onerror="this.src='https://placehold.co/600x700?text=Product'">

                    <span class="product-badge">
                        ${product.badge}
                    </span>
                </div>

                <div class="product-info">
                    <h5>${product.name}</h5>

                    <div class="product-price">
                        ${product.price.toLocaleString("ru-RU")} ₽
                        ${oldPrice}
                    </div>

                    <div class="product-sizes">
                        Размеры: ${product.sizes.join(", ")}
                    </div>

                    <div class="text-warning mb-3">
                        ★ ${product.rating}
                        <span class="text-muted small">
                            · В наличии
                        </span>
                    </div>

                    <div class="product-buttons">
                        <button class="btn btn-dark btn-sm flex-grow-1"
                            onclick="addToCart(${product.id})">
                            В корзину
                        </button>

                        <button class="btn btn-outline-dark btn-sm"
                            onclick="quickView(${product.id})"
                            aria-label="Быстрый просмотр">
                            <i class="bi bi-eye"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;

        productList.appendChild(card);
    });
}

// Добавление в корзину

function addToCart(id) {
    cartCount++;

    document.getElementById("cartCount").textContent = cartCount;

    const toast = new bootstrap.Toast(
        document.getElementById("cartToast")
    );

    toast.show();
}

// Быстрый просмотр товара

function quickView(id) {
    const product = products.find(item => item.id === id);

    const modalContent = document.getElementById("modalContent");

    modalContent.innerHTML = `
        <img src="${product.image}"
             class="img-fluid rounded mb-3"
             alt="${product.name}"
             onerror="this.src='https://placehold.co/600x700?text=Product'">

        <h4>${product.name}</h4>

        <p class="fs-4 fw-bold">
            ${product.price.toLocaleString("ru-RU")} ₽
        </p>

        <p>Размеры: ${product.sizes.join(", ")}</p>
        <p>Рейтинг: ★ ${product.rating}</p>
        <p>
            Наличие:
            ${product.stock ? "Есть в наличии" : "Нет в наличии"}
        </p>

        <button class="btn btn-dark w-100"
            onclick="addToCart(${product.id})">
            Добавить в корзину
        </button>
    `;

    const modal = new bootstrap.Modal(
        document.getElementById("productModal")
    );

    modal.show();
}

// Поиск и фильтры

searchInput.addEventListener("input", renderProducts);
categoryFilter.addEventListener("change", renderProducts);
colorFilter.addEventListener("change", renderProducts);

priceFilter.addEventListener("input", () => {
    priceValue.textContent =
        Number(priceFilter.value).toLocaleString("ru-RU") + " ₽";

    renderProducts();
});

stockFilter.addEventListener("change", renderProducts);
sortSelect.addEventListener("change", renderProducts);

document.querySelectorAll(".size-filter").forEach(input => {
    input.addEventListener("change", renderProducts);
});

// Сброс фильтров

document.getElementById("resetFilters").addEventListener("click", () => {
    searchInput.value = "";
    categoryFilter.value = "all";
    colorFilter.value = "all";
    priceFilter.value = 20000;
    priceValue.textContent = "20 000 ₽";
    stockFilter.checked = false;
    sortSelect.value = "default";

    document.querySelectorAll(".size-filter").forEach(input => {
        input.checked = false;
    });

    renderProducts();
});

// Первоначальная загрузка товаров

renderProducts();