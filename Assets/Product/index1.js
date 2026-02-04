var bar = document.querySelector(".bar");
bar.addEventListener("click", () => {
  var navItems = document.querySelector(".navItems");
  navItems.classList.toggle("active");
});

let allProducts = document.getElementById("allProducts");
let products = [
  {
    name: "Salted Cashew",
    image: "../pictures/717YCb8wKkL._AC_UF1000,1000_QL80_.jpg",
    delPrice: "4.50$",
    prices: "3.99$",
    slogan: "An apple a day ,keep the doctor away",
    description:
      "Enjoy the irresistible crunch of our salted cashews, perfectly roasted to enhance their natural nuttiness. Lightly seasoned with just the right amount of salt, they are a delicious and nutritious snack. Ideal for on-the-go or as a delightful addition to your favorite dishes!",
    category: "Fruits",
  },
  {
    name: "Tart Cherries",
    description:
      "Experience the bold flavor of tart cherries, bursting with vibrant sweetness and a tangy twist. Packed with antioxidants and nutrients, they make a delightful snack or a perfect addition to smoothies and desserts. Enjoy the natural goodness of tart cherries and elevate your culinary creations!",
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
    description:
      "Savor the rich flavor and crunch of Badam Desi, known for its superior quality and health benefits. These nutrient-dense almonds are perfect for snacking, baking, or adding to your favorite dishes. Enjoy the wholesome goodness of Badam Desi and nourish your body naturally!",
    slogan: "Badam Desi: Pure Goodness, Naturally Yours!",
    category: "Fruits",
  },
  {
    name: "Tensy Snack Plum",
    image: "../pictures/plum1.jpg",
    delPrice: "5.99$",
    prices: "4.99$",
    description:
      "Indulge in Tensy Snack Plums, a deliciously sweet and tangy treat that’s perfect for on-the-go snacking. Packed with vitamins and antioxidants, these plums offer a burst of flavor with every bite. Enjoy the wholesome goodness of Tensy Snack Plums for a refreshing and nutritious snack!",
    slogan: "Fresh, Flavorful, and Oh-So-Plum",
    category: "Oils",
  },
  {
    name: "Black Raisins",
    image: "../pictures/nutri.jpg",
    delPrice: "5.00$",
    prices: "3.99$",
    description:
      "Enjoy the natural sweetness and chewy texture of black raisins, packed with essential nutrients and antioxidants. Perfect as a snack or as a tasty addition to your favorite dishes, these raisins promote health and wellness. Satisfy your cravings while nourishing your body with every handful of black raisins!",
    slogan: "Nature’s Tiny Treasure: Black Raisins!",
    category: "Sweets",
  },
  {
    name: "Anjeer",
    image: "../pictures/anjeer.jpg",
    delPrice: "6.50$",
    prices: "5.00$",
    description:
      "Delight in the sweet, chewy goodness of Anjeer, packed with fiber and essential nutrients. These delicious figs are perfect for snacking or adding to your favorite recipes for a rich flavor boost. Enjoy the natural sweetness of Anjeer while nourishing your body with every bite!",
    slogan: "A Bite of Nature’s Richness – Anjeer!",
    category: "Oils",
  },
  {
    name: "Tea",
    image: "../pictures/tea.jpg",
    delPrice: "6.00$",
    prices: "4.80$",
    description:
      "Savor the soothing essence of tea, a timeless beverage celebrated for its rich flavors and health benefits. Whether you prefer black, green, or herbal, each cup offers a moment of tranquility and wellness. Enjoy tea as a refreshing escape that warms the soul and invigorates the senses!",
    slogan: "Tea: Sip, Savor, and Relax!",
    category: "Fruits",
  },
  {
    name: "Sugar",
    image: "../pictures/raw_sugar.jpg",
    delPrice: "4.50$",
    prices: "3.00$",
    description:
      "Sweeten your life with sugar, the perfect ingredient for enhancing flavors in your favorite dishes and beverages. Derived from natural sources, sugar adds a delightful touch to everything from baked goods to morning coffee. Enjoy the simple pleasure of sugar while savoring the moments that make life sweeter!",
    slogan: "Sugar: The Sweet Touch for Every Taste!",
    category: "Fruits",
  },
  {
    name: "Anjeer",
    image: "../pictures/anjeer1.jpg",
    delPrice: "5.00$",
    prices: "3.70$",
    description:
      "Indulge in the natural sweetness of Anjeer, a nutrient-rich fruit packed with fiber and antioxidants. These succulent figs are perfect for snacking, adding to desserts, or incorporating into savory dishes. Enjoy the unique flavor and health benefits of Anjeer with every delicious bite!",
    slogan: "Anjeer: Packed with Fiber, Bursting with Flavor!",
    category: "Oils",
  },
  {
    name: "Fresh Honey",
    image: "../pictures/honey1.png",
    delPrice: "7.50$",
    prices: "6.00$",
    description:
      "Experience the pure, golden goodness of fresh honey, a natural sweetener packed with antioxidants and health benefits. Sourced from the finest blooms, it adds a delightful touch to teas, desserts, and savory dishes alike. Enjoy the rich flavor and wholesome goodness of fresh honey in every drop!",
    slogan: "Honey: Sweetness You Can Trust!",
    category: "Fruits",
  },
  {
    name: "Cow Ghee",
    image: "../pictures/cow_ghee.jpg",
    delPrice: "7.50$",
    prices: "7.00$",
    description:
      "Indulge in the rich, aromatic goodness of cow ghee, a traditional cooking staple celebrated for its health benefits. Rich in healthy fats and nutrients, it enhances the flavor of your dishes while promoting digestion and overall wellness. Enjoy the creamy texture and golden essence of cow ghee in every meal!",
    slogan: "Cow Ghee: Pure Goodness, Pure Health!",
    category: "Sweets",
  },
  {
    name: "Honey",
    image: "../pictures/honey.jpg",
    delPrice: "5.99$",
    prices: "4.50$",
    description:
      "Discover the pure sweetness of honey, a natural treasure packed with antioxidants and health benefits. This versatile sweetener enhances everything from teas to baked goods, adding a touch of nature's goodness to your meals. Enjoy the rich flavor and delightful texture of honey in every drop!",
    slogan: "Honey: Nature’s Sweetest Gift!",
    category: "Oils",
  },
  {
    name: "Jam",
    image: "../pictures/jam.jpg",
    delPrice: "6.00$",
    prices: "4.99$",
    description:
      "Indulge in the vibrant flavors of our jam, crafted from the ripest fruits for a burst of sweetness in every spoonful. Perfect for spreading on toast, mixing into yogurt, or enjoying straight from the jar, it brings a touch of joy to your meals. Experience the deliciousness of homemade goodness with every bite!",
    slogan: "Jam: Spread the Joy, Taste the Love!",
    category: "Fruits",
  },
  {
    name: "Nomad Nutrition",
    image: "../pictures/nomad-nutrition.jpg",
    delPrice: "6.90$",
    prices: "4.99$",
    description:
      "Nomad Nutrition offers a range of wholesome, nutrient-packed products designed for the adventurous spirit. Perfect for on-the-go lifestyles, our snacks and supplements fuel your journey while keeping you energized and healthy. Embrace the freedom of nutritious eating with Nomad Nutrition, wherever your path takes you!",
    slogan: "Nomad Nutrition: Fuel Your Adventure!",
    category: "Fruits",
  },
  {
    name: "Oat",
    description:
      "Discover the wholesome goodness of oats, a versatile superfood rich in fiber and essential nutrients. Perfect for breakfast or baking, oats provide lasting energy and support heart health. Enjoy the nutty flavor and nourishing benefits of oats in every delicious bowl!",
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
    description:
      "Savor the rich aroma and bold flavor of coffee, a beloved beverage that energizes your day. Packed with antioxidants, it’s the perfect pick-me-up for every occasion, from morning rituals to afternoon breaks. Enjoy the warmth and comfort of a freshly brewed cup of coffee, crafted to perfection!",
    slogan: "Coffee: Fuel for Your Day, One Sip at a Time!",
    category: "Fruits",
  },
  {
    name: "Peanut Butter",
    image: "../pictures/peanutbutter.jpg",
    delPrice: "5.99$",
    prices: "4.99$",
    description:
      "Indulge in the creamy, nutty goodness of peanut butter, a delicious and nutritious spread perfect for any time of day. Packed with protein and healthy fats, it’s ideal for smoothies, sandwiches, or straight from the jar. Enjoy the satisfying taste of peanut butter while fueling your body with wholesome energy!",
    slogan: "Rich, Creamy, and Nutty – The Joy of Peanut Butter!",
    category: "Fruits",
  },
];

// for (var i = 0; i < products.length; i++) {
//   allProducts.innerHTML += `<div class="card">
//     <img src="${products[i].image}"  alt="">
//     <div class="cardContent">
//     <div class="nameandwish">
//     <span id="pName">${products[i].name}</span>

//     </div>
//         <p>${products[i].slogan}</p>
//         <div id='readandcart'>
//         <h2>${products[i].prices}</h2>
//         <div style='display:flex;gap:2px'>
//         <a href="./eachProduct.html?p=${i}" id="btn">Read More</a>
//         <a href="" id="btn" onclick="alert('Added to Cart')">Cart</a></div></div>
//     </div>
//     </div>`;
// }

// var search = document.getElementById("search");

// search.addEventListener("keyup", (e) => {
//   let query=e.target.value.toLowerCase();
//   allProducts.innerHTML = "";
//   let filterProduct = products.filter((a, b, c) => {
//     return a.name.toLowerCase().includes(query);
//   });
//   for (var i = 0; i < filterProduct.length; i++) {
//     allProducts.innerHTML += `<div class="card">
//     <img src="${filterProduct[i].image}"  alt="">
//     <div class="cardContent">
//     <div class="nameandwish">
//     <span id="pName">${filterProduct[i].name}</span>

//     </div>
//         <p>${filterProduct[i].slogan}</p>
//         <div id='readandcart'>
//         <h2>${filterProduct[i].prices}</h2>
//         <div style='display:flex;gap:2px'>
//         <a href="./eachProduct.html?p=${i}" id="btn">Read More</a>
//         <a href="" id="btn" onclick="alert('Added to Cart')">Cart</a></div></div>
//     </div>
//     </div>`;
//   }
// });

// Array of products with categories
// let products = [
//   { name: "Apple", category: "Fruits", image: "apple.jpg", price: "100", slogan: "Fresh and Juicy" },
//   { name: "Olive Oil", category: "Oils", image: "olive.jpg", price: "300", slogan: "Pure and Natural" },
//   { name: "Chocolate", category: "Sweets", image: "chocolate.jpg", price: "200", slogan: "Sweet Delight" },
//   { name: "Banana", category: "Fruits", image: "banana.jpg", price: "50", slogan: "Energy Boost" },
// ];

// Get HTML elements
// const allProducts = document.getElementById("allProducts");

const categorySelect = document.getElementById("categorySelect");
const search = document.getElementById("search");

// Function to display products
function displayProducts(filteredProducts) {
  allProducts.innerHTML = ""; // Clear the container
  filteredProducts.forEach((product) => {
    allProducts.innerHTML += `
      <div class="card">
        <img src="${product.image}" alt="${product.name}" />
        <h3>${product.name}</h3>
        <p>${product.slogan}</p>
        <p>Price: ${product.price}</p>
        <button>Read More</button>
        <button>Add to Cart</button>
      </div>
    `;
  });
}

// Display all products initially
displayProducts(products);

// Filter by category
categorySelect.addEventListener("change", () => {
  const selectedCategory = categorySelect.value;
  const filteredProducts =
    selectedCategory === "all"
      ? products // Show all if "All Categories" is selected
      : products.filter((product) => product.category === selectedCategory);
  displayProducts(filteredProducts);
});

// Search functionality
search.addEventListener("keyup", (e) => {
  const query = e.target.value.toLowerCase();
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(query)
  );
  displayProducts(filteredProducts);
});

const categoryButtons = document.querySelectorAll("#categorySelect button");
// const search = document.getElementById("search");

// Function to display products
function displayProducts(filteredProducts) {
  allProducts.innerHTML = ""; // Clear the container
  filteredProducts.forEach((product) => {
    allProducts.innerHTML += `
      <div class="card">
        <img src="${product.image}" alt="${product.name}" />
        <h3>${product.name}</h3>
        <p>${product.slogan}</p>
        <p>Price: ${product.prices}</p>
        <button>Read More</button>
        <button>Add to Cart</button>
      </div>
    `;
  });
}

// Display all products initially
displayProducts(products);

// Add event listeners to category buttons
categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedCategory = button.getAttribute("data-category");
    const filteredProducts =
      selectedCategory === "all"
        ? products // Show all products if "All" button is clicked
        : products.filter((product) => product.category === selectedCategory);
    displayProducts(filteredProducts);
  });
});

// Search functionality
search.addEventListener("keyup", (e) => {
  const query = e.target.value.toLowerCase();
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(query)
  );
  displayProducts(filteredProducts);
});

// // // // // // // // // // // // // // //

// // // // // // // // // // // // // // //
