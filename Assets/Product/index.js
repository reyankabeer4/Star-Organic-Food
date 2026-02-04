// Cache DOM elements
const bar = document.querySelector(".bar");
const navItems = document.querySelector(".navItems");
const allProducts = document.getElementById("allProducts");
const categorySelect = document.getElementById("categorySelect");
const search = document.getElementById("search");

// Product Data
const products = [
  {
    name: "Salted Cashew",
    image: "../pictures/717YCb8wKkL._AC_UF1000,1000_QL80_.jpg",
    delPrice: "4.50$",
    prices: "3.99$",
    slogan: "An apple a day ,keep the doctor away",
    category: "Fruits",
  },
  {
    name: "Tart Cherries",
    image: "../pictures/dryFruit.jpg",
    delPrice: "6.50$",
    prices: "5.50$",
    slogan: "Tart Cherries: Nature's Tangy Delight!",
    category: "Fruits",
  },
  {
    name: "Badam Desi",
    image: "../pictures/Desi-badam-5.jpg",
    delPrice: "4.50$",
    prices: "4.00$",
    slogan: "Badam Desi: Pure Goodness, Naturally Yours!",
    category: "Fruits",
  },
  {
    name: "Tensy Snack Plum",
    image: "../pictures/plum1.jpg",
    delPrice: "5.99$",
    prices: "4.99$",
    slogan: "Fresh, Flavorful, and Oh-So-Plum",
    category: "Oils",
  },
  {
    name: "Black Raisins",
    image: "../pictures/nutri.jpg",
    delPrice: "5.00$",
    prices: "3.99$",
    slogan: "Nature’s Tiny Treasure: Black Raisins!",
    category: "Sweets",
  },
  {
    name: "Anjeer",
    image: "../pictures/anjeer.jpg",
    delPrice: "6.50$",
    prices: "5.00$",
    slogan: "A Bite of Nature’s Richness – Anjeer!",
    category: "Oils",
  },
  {
    name: "Tea",
    image: "../pictures/tea.jpg",
    delPrice: "6.00$",
    prices: "4.80$",
    slogan: "Tea: Sip, Savor, and Relax!",
    category: "Fruits",
  },
  {
    name: "Sugar",
    image: "../pictures/raw_sugar.jpg",
    delPrice: "4.50$",
    prices: "3.00$",
    slogan: "Sugar: The Sweet Touch for Every Taste!",
    category: "Fruits",
  },
  {
    name: "Anjeer",
    image: "../pictures/anjeer1.jpg",
    delPrice: "5.00$",
    prices: "3.70$",
    slogan: "Anjeer: Packed with Fiber, Bursting with Flavor!",
    category: "Oils",
  },
  {
    name: "Fresh Honey",
    image: "../pictures/honey1.png",
    delPrice: "7.50$",
    prices: "6.00$",
    slogan: "Honey: Sweetness You Can Trust!",
    category: "Fruits",
  },
  {
    name: "Cow Ghee",
    image: "../pictures/cow_ghee.jpg",
    delPrice: "7.50$",
    prices: "7.00$",
    slogan: "Cow Ghee: Pure Goodness, Pure Health!",
    category: "Sweets",
  },
  {
    name: "Honey",
    image: "../pictures/honey.jpg",
    delPrice: "5.99$",
    prices: "4.50$",
    slogan: "Honey: Nature’s Sweetest Gift!",
    category: "Oils",
  },
  {
    name: "Jam",
    image: "../pictures/jam.jpg",
    delPrice: "6.00$",
    prices: "4.99$",
    slogan: "Jam: Spread the Joy, Taste the Love!",
    category: "Fruits",
  },
  {
    name: "Nomad Nutrition",
    image: "../pictures/nomad-nutrition.jpg",
    delPrice: "6.90$",
    prices: "4.99$",
    slogan: "Nomad Nutrition: Fuel Your Adventure!",
    category: "Fruits",
  },
  {
    name: "Oat",
    image: "../pictures/oat.jpg",
    delPrice: "5.50$",
    prices: "4.99$",
    slogan: "Start Strong with Nature’s Power – Oats!",
    category: "Sweets",
  },
  {
    name: "Coffee",
    image: "../pictures/coffee.jpg",
    delPrice: "6.50$",
    prices: "4.99$",
    slogan: "Coffee: Fuel for Your Day, One Sip at a Time!",
    category: "Fruits",
  },
  {
    name: "Peanut Butter",
    image: "../pictures/peanutbutter.jpg",
    delPrice: "5.99$",
    prices: "4.99$",
    slogan: "Rich, Creamy, and Nutty – The Joy of Peanut Butter!",
    category: "Fruits",
  },
];

// Function to render products
// function renderProducts(productsToDisplay) {
//   allProducts.innerHTML = productsToDisplay
//     .map(
//       ({ name, image, delPrice, prices, slogan }) => `
//         <div class="card">
//           <img src="${image}" alt="${name}" />
//           <div class="cardContent">
//             <h2 id="pName">${name}</h2>
//             <p>${slogan}</p>
//             <h2>${prices}</h2>
//             <div>
//               <a href="./eachProduct.html?p=${products.indexOf({name,})}" id="btn">Read More</a>
//               <button onclick="alert('Added to Cart')">Add to Cart</button>
//             </div>
//           </div>
//         </div>`
//     )
//     .join("");
// }


// Function to render products
function renderProducts(productsToDisplay) {
  allProducts.innerHTML = productsToDisplay
    .map(
      (product, index) => `
        <div class="card">
          <img src="${product.image}" alt="${product.name}" />
          <div class="cardContent">
            <h2>${product.name}</h2>
            <p class="slogan">${product.slogan}</p>
            <p class="pPrice">${product.prices}</p>
            <div class="readandcart">
              <a href="./eachProduct.html?p=${index}" id="btn">Read More</a>
              <button onclick="alert('Added to Cart')" id="cart">Add to Cart</button>
            </div>
          </div>
        </div>`
    )
    .join("");
}


// Initial Product Display
renderProducts(products);

// Handle Navbar Toggle
bar.addEventListener("click", () => {
  navItems.classList.toggle("active");
});

// Filter Products by Category
categorySelect.addEventListener("change", () => {
  const selectedCategory = categorySelect.value;
  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((product) => product.category === selectedCategory);
  renderProducts(filteredProducts);
});

// Search Functionality
search.addEventListener("keyup", (e) => {
  const query = e.target.value.toLowerCase();
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(query)
  );
  renderProducts(filteredProducts);
});
