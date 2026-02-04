document.addEventListener("DOMContentLoaded", () => {
  // ================== PRODUCTS ==================

  const products = [
    {
      name: "Salted Cashew",
      image: "./assets/pictures/717YCb8wKkL._AC_UF1000,1000_QL80_.jpg",
      delPrice: "4.50$",
      prices: "3.99$",
      slogan: "An apple a day ,keep the doctor away",
      category: "Fruits",
    },
    {
      name: "Tart Cherries",
      image: "./assets/pictures/dryFruit.jpg",
      delPrice: "6.50$",
      prices: "5.50$",
      slogan: "Tart Cherries: Nature's Tangy Delight!",
      category: "Fruits",
    },
    {
      name: "Badam Desi",
      image: "./assets/pictures/Desi-badam-5.jpg",
      delPrice: "4.50$",
      prices: "4.00$",
      slogan: "Badam Desi: Pure Goodness, Naturally Yours!",
      category: "Fruits",
    },
    {
      name: "Tensy Snack Plum",
      image: "./assets/pictures/plum1.jpg",
      delPrice: "5.99$",
      prices: "4.99$",
      slogan: "Fresh, Flavorful, and Oh-So-Plum",
      category: "Oils",
    },
    {
      name: "Black Raisins",
      image: "./assets/pictures/nutri.jpg",
      delPrice: "5.00$",
      prices: "3.99$",
      slogan: "Nature’s Tiny Treasure: Black Raisins!",
      category: "Sweets",
    },
    {
      name: "Anjeer",
      image: "./assets/pictures/anjeer.jpg",
      delPrice: "6.50$",
      prices: "5.00$",
      slogan: "A Bite of Nature’s Richness – Anjeer!",
      category: "Oils",
    },
    {
      name: "Tea",
      image: "./assets/pictures/tea.jpg",
      delPrice: "6.00$",
      prices: "4.80$",
      slogan: "Tea: Sip, Savor, and Relax!",
      category: "Fruits",
    },
    {
      name: "Sugar",
      image: "./assets/pictures/raw_sugar.jpg",
      delPrice: "4.50$",
      prices: "3.00$",
      slogan: "Sugar: The Sweet Touch for Every Taste!",
      category: "Fruits",
    },
    {
      name: "Anjeer",
      image: "./assets/pictures/anjeer1.jpg",
      delPrice: "5.00$",
      prices: "3.70$",
      slogan: "Anjeer: Packed with Fiber, Bursting with Flavor!",
      category: "Oils",
    },
    {
      name: "Fresh Honey",
      image: "./assets/pictures/honey1.png",
      delPrice: "7.50$",
      prices: "6.00$",
      slogan: "Honey: Sweetness You Can Trust!",
      category: "Fruits",
    },
    {
      name: "Cow Ghee",
      image: "./assets/pictures/cow_ghee.jpg",
      delPrice: "7.50$",
      prices: "7.00$",
      slogan: "Cow Ghee: Pure Goodness, Pure Health!",
      category: "Sweets",
    },
    {
      name: "Honey",
      image: "./assets/pictures/honey.jpg",
      delPrice: "5.99$",
      prices: "4.50$",
      slogan: "Honey: Nature’s Sweetest Gift!",
      category: "Oils",
    },
    {
      name: "Jam",
      image: "./assets/pictures/jam.jpg",
      delPrice: "6.00$",
      prices: "4.99$",
      slogan: "Jam: Spread the Joy, Taste the Love!",
      category: "Fruits",
    },
    {
      name: "Nomad Nutrition",
      image: "./assets/pictures/nomad-nutrition.jpg",
      delPrice: "6.90$",
      prices: "4.99$",
      slogan: "Nomad Nutrition: Fuel Your Adventure!",
      category: "Fruits",
    },
    {
      name: "Oat",
      image: "./assets/pictures/oat.jpg",
      delPrice: "5.50$",
      prices: "4.99$",
      slogan: "Start Strong with Nature’s Power – Oats!",
      category: "Sweets",
    },
    {
      name: "Coffee",
      image: "./assets/pictures/coffee.jpg",
      delPrice: "6.50$",
      prices: "4.99$",
      slogan: "Coffee: Fuel for Your Day, One Sip at a Time!",
      category: "Fruits",
    },
    {
      name: "Peanut Butter",
      image: "./assets/pictures/peanutbutter.jpg",
      delPrice: "5.99$",
      prices: "4.99$",
      slogan: "Rich, Creamy, and Nutty – The Joy of Peanut Butter!",
      category: "Fruits",
    },
  ];
  // ================== ELEMENTS ==================
  const bar = document.querySelector(".bar");
  const navItems = document.querySelector(".navItems");
  const allProducts = document.getElementById("allProducts");
  const categorySelect = document.getElementById("categorySelect");
  const search = document.getElementById("search");
  const loadMoreBtn = document.getElementById("loadMoreBtn");

  // ================== STATE ==================
  const ITEMS_PER_LOAD = 6;
  let visibleCount = ITEMS_PER_LOAD;
  let filteredProducts = [...products];

  // ================== NAV TOGGLE ==================
  bar?.addEventListener("click", () => {
    navItems.classList.toggle("active");
  });

  // ================== CART FUNCTIONS ==================
  function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
  }

  function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
  }

  window.addToCart = function (id, name, price, image) {
    let cart = getCart();

    const existing = cart.find((item) => item.id === id);

    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        id,
        name,
        price,
        image,
        qty: 1,
      });
    }

    saveCart(cart);
    alert(`${name} added to cart`);
  };

  // ================== RENDER PRODUCTS ==================
  function renderProducts() {
    const visibleProducts = filteredProducts.slice(0, visibleCount);

    allProducts.innerHTML = visibleProducts
      .map(
        (product, index) => `
        <div class="card">
          <img src="${product.image}" alt="${product.name}">
          <div class="cardContent">
            <h2>${product.name}</h2>
            <p class="slogan">${product.slogan}</p>
            <p class="pPrice">$${product.prices}</p>
            <div class="readandcart">
              <a href="./assets/product/eachProduct.html?p=${index}" id="btn">Read More</a>
              <button id='cart' onclick="addToCart(
                ${index},
                '${product.name}',
                '${product.prices}',
                '${product.image}'
              )">Add to Cart</button>
            </div>
          </div>
        </div>
      `,
      )
      .join("");

    loadMoreBtn.style.display =
      visibleCount < filteredProducts.length ? "inline-block" : "none";
  }

  // ================== LOAD MORE ==================
  loadMoreBtn?.addEventListener("click", () => {
    visibleCount += ITEMS_PER_LOAD;
    renderProducts();
  });

  // ================== FILTER ==================
  function applyFilters() {
    const category = categorySelect ? categorySelect.value : "all";
    const query = search ? search.value.toLowerCase() : "";

    filteredProducts = products.filter(
      (p) =>
        (category === "all" || p.category === category) &&
        p.name.toLowerCase().includes(query),
    );

    visibleCount = ITEMS_PER_LOAD;
    renderProducts();
  }

  categorySelect?.addEventListener("change", applyFilters);
  search?.addEventListener("input", applyFilters);

  // ================== INIT ==================
  renderProducts();
});
