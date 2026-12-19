// Synthetic mirror of practice-data.csv (avoids CORS error when opened locally)
const servicesData = [
  {
    id: "SVC-101",
    name: "Full Home Deep Cleaning",
    category: "Cleaning",
    price: 2499,
    duration: 180,
    rating: 4.8,
    desc: "Room-by-room cleaning including kitchen degreasing and bathroom descaling."
  },
  {
    id: "SVC-102",
    name: "AC Split Service & Gas Check",
    category: "Appliance Repair",
    price: 699,
    duration: 60,
    rating: 4.7,
    desc: "Foam-jet coil cleaning, drain pipe flushing, and cooling check."
  },
  {
    id: "SVC-103",
    name: "Bathroom Deep Cleaning",
    category: "Cleaning",
    price: 599,
    duration: 45,
    rating: 4.6,
    desc: "Hard-water stain removal, tile scrubbing, and disinfection."
  },
  {
    id: "SVC-104",
    name: "RO Water Purifier Servicing",
    category: "Appliance Repair",
    price: 499,
    duration: 45,
    rating: 4.9,
    desc: "Pre-filter cleaning, TDS check, and membrane inspection."
  },
  {
    id: "SVC-105",
    name: "Electrician Safety Audit",
    category: "Electrical",
    price: 399,
    duration: 40,
    rating: 4.5,
    desc: "MCB load check, earthing test, and socket polarity verification."
  },
  {
    id: "SVC-106",
    name: "Pest Control (2 BHK)",
    category: "Pest Control",
    price: 1199,
    duration: 90,
    rating: 4.7,
    desc: "Odourless gel and spray treatment for cockroaches and ants."
  }
];

const serviceGrid = document.getElementById("services");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const statusText = document.getElementById("statusText");

const bookingModal = document.getElementById("bookingModal");
const modalTitle = document.getElementById("modalTitle");
const modalPriceInfo = document.getElementById("modalPriceInfo");
const bookingForm = document.getElementById("bookingForm");
const formMessage = document.getElementById("formMessage");
const closeModalBtn = document.getElementById("closeModalBtn");

// Load unique categories into dropdown
function loadCategories() {
  const categories = [...new Set(servicesData.map(item => item.category))];
  categories.forEach(cat => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    categoryFilter.appendChild(option);
  });
}

// Render cards based on search & category
function displayServices() {
  const query = searchInput.value.toLowerCase().trim();
  const selectedCat = categoryFilter.value;

  const filtered = servicesData.filter(service => {
    const matchCategory = selectedCat === "All" || service.category === selectedCat;
    const matchSearch =
      service.name.toLowerCase().includes(query) ||
      service.desc.toLowerCase().includes(query);
    return matchCategory && matchSearch;
  });

  statusText.textContent = `Showing ${filtered.length} of ${servicesData.length} services`;
  serviceGrid.innerHTML = "";

  if (filtered.length === 0) {
    serviceGrid.innerHTML = "<p>No matching services found.</p>";
    return;
  }

  filtered.forEach(service => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div>
        <span class="category-tag">${service.category}</span>
        <h2>${service.name}</h2>
        <p>${service.desc}</p>
      </div>
      <div>
        <div class="card-meta">
          <span>₹${service.price.toLocaleString("en-IN")}</span>
          <span>${service.duration} mins | ★ ${service.rating}</span>
        </div>
        <button type="button" class="btn-primary">Book Now</button>
      </div>
    `;

    card.querySelector("button").addEventListener("click", () => {
      openBookingModal(service);
    });

    serviceGrid.appendChild(card);
  });
}

function openBookingModal(service) {
  modalTitle.textContent = `Book: ${service.name}`;
  modalPriceInfo.textContent = `Price: ₹${service.price.toLocaleString("en-IN")} • Duration: ${service.duration} mins`;
  formMessage.textContent = "";
  formMessage.className = "";
  bookingForm.reset();
  bookingModal.showModal();
}

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("customerName").value.trim();
  const date = document.getElementById("serviceDate").value;
  const slot = document.getElementById("timeSlot").value;

  formMessage.textContent = `Demo booking confirmed for ${name} on ${date} (${slot}).`;
  formMessage.className = "success-msg";
});

closeModalBtn.addEventListener("click", () => bookingModal.close());
searchInput.addEventListener("input", displayServices);
categoryFilter.addEventListener("change", displayServices);

// Initial load
loadCategories();
displayServices();