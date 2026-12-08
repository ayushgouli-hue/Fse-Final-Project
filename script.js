// =========================================================
// 1. REAL EXISTING NEPAL CAFES & RESTAURANTS WITH DIRECTIONS
// =========================================================
let cafes = [
  {
    name: "Himalayan Java Coffee (Thamel)",
    area: "Kathmandu",
    landmark: "Mandala Street, 2 mins walk north from Kathmandu Guest House",
    mapQuery: "Himalayan Java Coffee Mandala Street Thamel Kathmandu",
    price: 380,
    rating: 4.8,
    highlight: "Iced Caramel Macchiato & Cheesecake",
    spice: "Mild / No Spice",
    payment: "Card, Cash & QR",
    comment: "Reliable specialty Nepali coffee, tourist-friendly staff, fast Wi-Fi, and power outlets."
  },
  {
    name: "Cafe Nyatapola",
    area: "Bhaktapur",
    landmark: "Directly opposite the 5-story Nyatapola Temple at Taumadhi Square",
    mapQuery: "Cafe Nyatapola Taumadhi Square Bhaktapur",
    price: 450,
    rating: 4.9,
    highlight: "Rooftop Masala Tea & Apple Pie",
    spice: "Mild / No Spice",
    payment: "Card, Cash & QR",
    comment: "Pagoda-style rooftop terrace overlooking Taumadhi Square. Great sunset stop for visitors."
  },
  {
    name: "Sawaa Garden Cafe",
    area: "Thimi",
    landmark: "Madhyapur Thimi, near Balkumari Temple & pottery square",
    mapQuery: "Sawaa Garden Cafe Thimi Bhaktapur",
    price: 260,
    rating: 4.7,
    highlight: "Iced Latte & Garden Brunch",
    spice: "Mild / No Spice",
    payment: "Cash & QR",
    comment: "Relaxing open garden seating in Thimi away from main road noise, ideal for casual hangouts."
  },
  {
    name: "kar.ma COFFEE",
    area: "Lalitpur",
    landmark: "Gyan Mandala, Jhamsikhel (3 mins walk from Pulchowk)",
    mapQuery: "kar.ma COFFEE Jhamsikhel Lalitpur",
    price: 350,
    rating: 4.8,
    highlight: "High-Altitude Nepali Pour-Over",
    spice: "Mild / No Spice",
    payment: "Card, Cash & QR",
    comment: "Ethical farm-to-cup Nepali specialty coffee set inside a bright, creative courtyard."
  }
];

let foods = [
  {
    name: "Everest Momo Center",
    area: "Bhaktapur",
    landmark: "Just off Taumadhi Square, 1 min walk from Nyatapola Temple",
    mapQuery: "Everest Momo Center Taumadhi Square Bhaktapur",
    price: 120,
    rating: 4.9,
    highlight: "Newari Style Buff Momo with Cold Jhol",
    spice: "Spicy Local",
    payment: "Cash & QR",
    comment: "Famous local spot serving juicy momos topped with spicy, tangy Newari broth at budget prices."
  },
  {
    name: "Newa Lahana",
    area: "Bhaktapur",
    landmark: "Near Taumadhi Square / Kwachhen, Bhaktapur",
    mapQuery: "Newa Lahana Bhaktapur",
    price: 360,
    rating: 4.8,
    highlight: "Traditional Newari Samay Baji Set",
    spice: "Spicy Local",
    payment: "Cash & QR",
    comment: "Cultural Newari dining experience with beaten rice, spiced choila, bara, and local dishes."
  },
  {
    name: "Honacha",
    area: "Lalitpur",
    landmark: "Tucked right behind Krishna Mandir in Patan Durbar Square",
    mapQuery: "Honacha Patan Durbar Square Lalitpur",
    price: 240,
    rating: 4.7,
    highlight: "Charcoal Buff Choila & Wo (Lentil Patty)",
    spice: "Spicy Local",
    payment: "Cash Only",
    comment: "Historic, no-frills local eatery behind Krishna Mandir known for smoky Newari grill platters."
  },
  {
    name: "Jimbu Thakali",
    area: "Lalitpur",
    landmark: "Jhamsikhel Road, Lalitpur (near Moksh)",
    mapQuery: "Jimbu Thakali Jhamsikhel Lalitpur",
    price: 550,
    rating: 4.8,
    highlight: "Authentic Mustang Thakali Khana Set",
    spice: "Medium Spice",
    payment: "Card, Cash & QR",
    comment: "Flavorful Himalayan herb-infused Thakali platter with unlimited dal, greens, and spicy tomato achar."
  }
];

// =========================================================
// 2. CURRENCY SWITCHER (NPR Rs. <-> USD $) FOR FOREIGNERS
// =========================================================
let useUSD = false;
const USD_RATE = 135;

function formatPrice(nprAmount) {
  if (useUSD) {
    const usd = (nprAmount / USD_RATE).toFixed(2);
    return `$${usd} USD (Rs. ${nprAmount})`;
  }
  return `Rs. ${nprAmount}`;
}

function toggleCurrency() {
  useUSD = !useUSD;
  const btn = document.getElementById("currencyBtn");
  btn.textContent = useUSD ? "Currency: USD ($)" : "Currency: NPR (Rs.)";
  renderCafes();
  renderFoods();
}

// =========================================================
// 3. GLOWING STARS HELPER
// =========================================================
function getGlowingStars(rating) {
  const fullStars = Math.round(rating);
  const starsText = "★".repeat(fullStars) + "☆".repeat(5 - fullStars);
  return `<span class="glowing-stars">${starsText} <span class="rating-num">(${rating})</span></span>`;
}

// =========================================================
// 4. TAB SWITCHING (LIKE ttk.Notebook)
// =========================================================
function openTab(tabId, clickedButton) {
  document.querySelectorAll(".tab-content").forEach(tab => tab.classList.remove("active"));
  document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));

  document.getElementById(tabId).classList.add("active");
  clickedButton.classList.add("active");
}

// =========================================================
// 5. FILTER & SORT HELPER
// =========================================================
function filterAndSort(dataArray, searchText, areaFilter, sortOrder, topOnly) {
  let result = dataArray.filter(item => {
    const q = searchText.toLowerCase();
    const matchesSearch =
      item.name.toLowerCase().includes(q) ||
      item.landmark.toLowerCase().includes(q) ||
      item.highlight.toLowerCase().includes(q);

    const matchesArea = areaFilter === "all" ? true : item.area === areaFilter;
    const matchesRating = topOnly ? item.rating >= 4.5 : true;

    return matchesSearch && matchesArea && matchesRating;
  });

  if (sortOrder === "low-high") {
    result.sort((a, b) => a.price - b.price);
  } else if (sortOrder === "high-low") {
    result.sort((a, b) => b.price - a.price);
  } else if (sortOrder === "rating") {
    result.sort((a, b) => b.rating - a.rating);
  }

  return result;
}

// =========================================================
// 6. RENDER CAFE & FOOD CARDS
// =========================================================
function renderCafes() {
  const search = document.getElementById("cafeSearch").value;
  const area = document.getElementById("cafeArea").value;
  const sort = document.getElementById("cafeSort").value;
  const topOnly = document.getElementById("cafeTopOnly").checked;

  const filtered = filterAndSort(cafes, search, area, sort, topOnly);
  const container = document.getElementById("cafeList");

  container.innerHTML = filtered.map(cafe => `
    <div class="card" onclick="openDetails('cafe', '${cafe.name.replace(/'/g, "\\'")}')">
      <div>
        <div class="tag-row">
          <span class="vibe-tag">${cafe.highlight}</span>
          <span class="area-pill">${cafe.area}</span>
        </div>
        <h3>${cafe.name}</h3>
        <div class="landmark-preview">Landmark: ${cafe.landmark}</div>
        <div class="price-tag">Avg: ${formatPrice(cafe.price)}</div>
        <p class="comment">${cafe.comment}</p>
      </div>
      <div class="card-footer">
        ${getGlowingStars(cafe.rating)}
        <span class="view-link">Directions →</span>
      </div>
    </div>
  `).join("");
}

function renderFoods() {
  const search = document.getElementById("foodSearch").value;
  const area = document.getElementById("foodArea").value;
  const sort = document.getElementById("foodSort").value;
  const topOnly = document.getElementById("foodTopOnly").checked;

  const filtered = filterAndSort(foods, search, area, sort, topOnly);
  const container = document.getElementById("foodList");

  container.innerHTML = filtered.map(food => `
    <div class="card" onclick="openDetails('food', '${food.name.replace(/'/g, "\\'")}')">
      <div>
        <div class="tag-row">
          <span class="vibe-tag">${food.spice}</span>
          <span class="area-pill">${food.area}</span>
        </div>
        <h3>${food.name}</h3>
        <div class="landmark-preview">Landmark: ${food.landmark}</div>
        <div class="price-tag">Price: ${formatPrice(food.price)}</div>
        <p class="comment">${food.comment}</p>
      </div>
      <div class="card-footer">
        ${getGlowingStars(food.rating)}
        <span class="view-link">Directions →</span>
      </div>
    </div>
  `).join("");
}

// =========================================================
// 7. POP-UP MODAL + COPY-TO-SHARE FEATURE
// =========================================================
let currentSelectedItem = null;

function openDetails(type, itemName) {
  const list = type === "cafe" ? cafes : foods;
  const item = list.find(i => i.name === itemName);
  if (!item) return;

  currentSelectedItem = item;

  document.getElementById("modalTag").textContent = type === "cafe" ? "CAFE & STUDY SPOT" : "LOCAL FOOD SPOT";
  document.getElementById("modalTitle").textContent = item.name;
  document.getElementById("modalStars").innerHTML = getGlowingStars(item.rating);
  document.getElementById("modalPrice").textContent = `Average Cost: ${formatPrice(item.price)}`;
  document.getElementById("modalArea").textContent = item.area;
  document.getElementById("modalLandmark").textContent = item.landmark;
  document.getElementById("modalHighlight").textContent = item.highlight;
  document.getElementById("modalSpice").textContent = item.spice;
  document.getElementById("modalPayment").textContent = item.payment;
  document.getElementById("modalComment").textContent = item.comment;

  // Set Google Maps Link
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.mapQuery)}`;
  document.getElementById("modalMapLink").href = mapUrl;

  document.getElementById("detailModal").classList.add("open");
}

function copyShareText() {
  if (!currentSelectedItem) return;
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(currentSelectedItem.mapQuery)}`;

  const shareMessage =
    `${currentSelectedItem.name} (${currentSelectedItem.area})\n` +
    `Rating: ${currentSelectedItem.rating}/5\n` +
    `Must Try: ${currentSelectedItem.highlight}\n` +
    `Avg Price: ${formatPrice(currentSelectedItem.price)}\n` +
    `Direction: ${currentSelectedItem.landmark}\n` +
    `Google Maps: ${mapUrl}`;

  navigator.clipboard.writeText(shareMessage).then(() => {
    const toast = document.getElementById("toast");
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2600);
  });
}

function closeModal(event) {
  if (event.target.id === "detailModal") {
    forceCloseModal();
  }
}

function forceCloseModal() {
  document.getElementById("detailModal").classList.remove("open");
}

// =========================================================
// 8. ADD NEW REVIEW FORM
// =========================================================
function addNewReview(event) {
  event.preventDefault();

  const category = document.getElementById("revCategory").value;
  const name = document.getElementById("revName").value;
  const area = document.getElementById("revArea").value;

  const newItem = {
    name: name,
    area: area,
    landmark: document.getElementById("revLandmark").value,
    mapQuery: `${name} ${area} Nepal`,
    highlight: document.getElementById("revHighlight").value,
    spice: document.getElementById("revSpice").value,
    payment: document.getElementById("revPayment").value,
    price: Number(document.getElementById("revPrice").value),
    rating: Number(document.getElementById("revRating").value),
    comment: document.getElementById("revComment").value
  };

  if (category === "cafe") {
    cafes.unshift(newItem);
    renderCafes();
    alert("Cafe added! Check the Best Cafes tab.");
  } else {
    foods.unshift(newItem);
    renderFoods();
    alert("Food spot added! Check the Best Food tab.");
  }

  document.getElementById("reviewForm").reset();
}

// Initialize on page load
renderCafes();
renderFoods();