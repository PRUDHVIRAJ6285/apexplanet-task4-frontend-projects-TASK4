document.addEventListener('DOMContentLoaded', () => {
  const products = [
    { name: "Wireless Headphones", category: "Electronics", price: 199, rating: 4.5 },
    { name: "Organic Green Tea", category: "Groceries", price: 30, rating: 2.8 },
    { name: "Smart Watch", category: "Electronics", price: 299, rating: 4.2 },
    { name: "Yoga Mat", category: "Fitness", price: 45, rating: 4.7 },
    { name: "Running Shoes", category: "Fitness", price: 140, rating: 4.5 },
    { name: "LED Desk Lamp", category: "Home Decor", price: 50, rating: 3.6 },
    { name: "Bluetooth Speaker", category: "Electronics", price: 120, rating: 4.0 },
    { name: "Cookware Set", category: "Home Decor", price: 180, rating: 4.1 }
  ];

  const categoryFilter = document.getElementById('categoryFilter');
  const priceRange = document.getElementById('priceRange');
  const priceValue = document.getElementById('priceValue');
  const sortOption = document.getElementById('sortOption');
  const productGrid = document.getElementById('productGrid');

  function renderProducts() {
    const selectedCategory = categoryFilter.value;
    const maxPrice = parseInt(priceRange.value);
    const sortBy = sortOption.value;

    let filtered = products.filter(p =>
      (selectedCategory === "All" || p.category === selectedCategory) &&
      p.price <= maxPrice
    );

    if (sortBy === "priceLow") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === "priceHigh") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === "ratingHigh") {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    productGrid.innerHTML = '';
    filtered.forEach(p => {
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <h3>${p.name}</h3>
        <div class="category">Category: ${p.category}</div>
        <div class="price">Price: ₹${p.price}</div>
        <div class="rating">Rating: ⭐ ${p.rating}</div>
      `;
      productGrid.appendChild(card);
    });
  }

  categoryFilter.addEventListener('change', renderProducts);
  priceRange.addEventListener('input', () => {
    priceValue.textContent = priceRange.value;
    renderProducts();
  });
  sortOption.addEventListener('change', renderProducts);

  renderProducts();
});
