document.addEventListener("DOMContentLoaded", () => {
  // ======= GLOBAL VARIABLES =======
  let loggedInUser = null; // current logged-in user

  // ======= DOM REFERENCES =======
  const mainPage = document.getElementById("mainPage");
  const userPage = document.getElementById("userPage");
  const mainMenuPage = document.getElementById("mainMenuPage");
  const routesPage = document.getElementById("routesPage");
  const searchRoutesPage = document.getElementById("searchRoutesPage");
  const bookTicketPage = document.getElementById("bookTicketPage");

  const signupModal = document.getElementById("signupModal");
  const loginModal = document.getElementById("loginModal");

  // ======= BUTTON EVENT LISTENERS =======
  document.getElementById("userBtn").addEventListener("click", () => {
    mainPage.style.display = "none";
    userPage.style.display = "block";
  });

  document.getElementById("signupBtn").addEventListener("click", () => (signupModal.style.display = "flex"));
  document.getElementById("loginBtn").addEventListener("click", () => (loginModal.style.display = "flex"));

  document.getElementById("signupClose").addEventListener("click", () => (signupModal.style.display = "none"));
  document.getElementById("loginClose").addEventListener("click", () => (loginModal.style.display = "none"));

  document.getElementById("createAccountBtn").addEventListener("click", signup);
  document.getElementById("loginAccountBtn").addEventListener("click", login);

  document.getElementById("viewRoutesBtn").addEventListener("click", openViewRoutes);
  document.getElementById("backToMenuBtn").addEventListener("click", () => {
    routesPage.style.display = "none";
    mainMenuPage.style.display = "block";
  });

  document.getElementById("searchRoutesBtn").addEventListener("click", openSearchRoutes);
  document.getElementById("searchBtn").addEventListener("click", handleSearchRoutes);
  document.getElementById("backFromSearchBtn").addEventListener("click", () => {
    searchRoutesPage.style.display = "none";
    mainMenuPage.style.display = "block";
  });

  // ======= LOCAL STORAGE HELPERS =======
  function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
  }
  function saveUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
  }

  // ======= SAMPLE ROUTES INITIALIZATION =======
  function initializeRoutes() {
    const routes = [
    { id: 1, from: "Uttara North", to: "Uttara Center", price: 30, departure: "08:05 AM", arrival: "08:12 AM" },
    { id: 2, from: "Uttara North", to: "Uttara South", price: 40, departure: "08:15 AM", arrival: "08:30 AM" },
    { id: 3, from: "Uttara North", to: "Pallabi", price: 50, departure: "08:25 AM", arrival: "08:50 AM" },
    { id: 4, from: "Uttara North", to: "Mirpur 10", price: 60, departure: "08:40 AM", arrival: "09:10 AM" },
    { id: 5, from: "Uttara Center", to: "Uttara South", price: 30, departure: "09:00 AM", arrival: "09:10 AM" },
    { id: 6, from: "Uttara Center", to: "Pallabi", price: 45, departure: "09:15 AM", arrival: "09:40 AM" },
    { id: 7, from: "Uttara Center", to: "Mirpur 10", price: 55, departure: "09:30 AM", arrival: "10:00 AM" },
    { id: 8, from: "Uttara South", to: "Pallabi", price: 35, departure: "10:00 AM", arrival: "10:20 AM" },
    { id: 9, from: "Uttara South", to: "Mirpur 10", price: 50, departure: "10:15 AM", arrival: "10:45 AM" },
    { id: 10, from: "Pallabi", to: "Mirpur 10", price: 40, departure: "10:30 AM", arrival: "10:50 AM" },
    { id: 11, from: "Pallabi", to: "Kazipara", price: 45, departure: "11:00 AM", arrival: "11:25 AM" },
    { id: 12, from: "Mirpur 10", to: "Kazipara", price: 35, departure: "11:15 AM", arrival: "11:35 AM" },
    { id: 13, from: "Kazipara", to: "Shahbagh", price: 50, departure: "11:40 AM", arrival: "12:05 PM" },
    { id: 14, from: "Shahbagh", to: "Motijheel", price: 60, departure: "12:10 PM", arrival: "12:40 PM" },
    { id: 15, from: "Uttara North", to: "Kazipara", price: 70, departure: "07:50 AM", arrival: "08:35 AM" },
    { id: 16, from: "Uttara North", to: "Motijheel", price: 100, departure: "08:00 AM", arrival: "09:10 AM" },
    { id: 17, from: "Uttara Center", to: "Kazipara", price: 60, departure: "09:20 AM", arrival: "10:05 AM" },
    { id: 18, from: "Uttara South", to: "Motijheel", price: 90, departure: "10:30 AM", arrival: "11:40 AM" },
    { id: 19, from: "Pallabi", to: "Motijheel", price: 80, departure: "11:00 AM", arrival: "12:10 PM" },
    { id: 20, from: "Kazipara", to: "Motijheel", price: 50, departure: "12:15 PM", arrival: "12:45 PM" },
    { id: 21, from: "Uttara North", to: "Shahbagh", price: 85, departure: "08:10 AM", arrival: "09:05 AM" },
    { id: 22, from: "Uttara Center", to: "Shahbagh", price: 75, departure: "09:30 AM", arrival: "10:25 AM" },
    { id: 23, from: "Uttara South", to: "Shahbagh", price: 70, departure: "10:45 AM", arrival: "11:40 AM" },
    { id: 24, from: "Pallabi", to: "Shahbagh", price: 60, departure: "11:20 AM", arrival: "12:15 PM" },
    { id: 25, from: "Uttara North", to: "Mirpur 10", price: 55, departure: "08:20 AM", arrival: "08:50 AM" },
    { id: 26, from: "Uttara Center", to: "Mirpur 10", price: 50, departure: "09:40 AM", arrival: "10:10 AM" },
    { id: 27, from: "Uttara South", to: "Kazipara", price: 45, departure: "10:50 AM", arrival: "11:15 AM" },
    { id: 28, from: "Pallabi", to: "Kazipara", price: 40, departure: "11:10 AM", arrival: "11:35 AM" },
    { id: 29, from: "Uttara North", to: "Pallabi", price: 50, departure: "08:25 AM", arrival: "08:50 AM" },
    { id: 30, from: "Uttara Center", to: "Pallabi", price: 45, departure: "09:15 AM", arrival: "09:40 AM" },
    { id: 31, from: "Uttara South", to: "Pallabi", price: 35, departure: "10:00 AM", arrival: "10:20 AM" },
    { id: 32, from: "Mirpur 10", to: "Shahbagh", price: 70, departure: "11:50 AM", arrival: "12:40 PM" },
    { id: 33, from: "Kazipara", to: "Shahbagh", price: 55, departure: "12:10 PM", arrival: "12:50 PM" },
    { id: 34, from: "Uttara North", to: "Motijheel", price: 100, departure: "08:00 AM", arrival: "09:10 AM" },
    { id: 35, from: "Uttara Center", to: "Motijheel", price: 95, departure: "09:35 AM", arrival: "10:45 AM" },
    { id: 36, from: "Uttara South", to: "Motijheel", price: 90, departure: "10:30 AM", arrival: "11:40 AM" }
  ];

  // Save to localStorage (force overwrite)
  localStorage.setItem("routes", JSON.stringify(routes));
}
  initializeRoutes();

  // ======= SIGNUP FUNCTION =======
  function signup() {
    const name = document.getElementById("name").value.trim();
    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const password = document.getElementById("password").value;

    if (!name || !username || !email || !phone || !password) {
      alert("All fields are required!");
      return;
    }

    let users = getUsers();
    if (users.find((u) => u.username === username)) {
      alert("Username already exists!");
      return;
    }

    const newUser = { name, username, email, phone, password, wallet: 0, lastTicket: null, complaints: [] };
    users.push(newUser);
    saveUsers(users);

    loggedInUser = newUser;
    alert("Signup successful!");
    signupModal.style.display = "none";

    openMainMenu();
  }

  // ======= LOGIN FUNCTION =======
  function login() {
    const username = document.getElementById("loginUsername").value.trim();
    const password = document.getElementById("loginPassword").value;

    let users = getUsers();
    const user = users.find((u) => u.username === username);

    if (!user) {
      alert("User is not registered");
      return;
    }
    if (user.password !== password) {
      alert("Incorrect password");
      return;
    }

    loggedInUser = user;
    alert("Login successful!");
    loginModal.style.display = "none";

    openMainMenu();
  }

  // ======= OPEN MAIN MENU =======
  function openMainMenu() {
    mainPage.style.display = "none";
    userPage.style.display = "none";
    routesPage.style.display = "none";
    searchRoutesPage.style.display = "none";
    bookTicketPage.style.display = "none";

    mainMenuPage.style.display = "block";
    document.getElementById("welcomeMsg").innerText = `Welcome, ${loggedInUser.name}!`;
  }

  // ======= VIEW ROUTES =======
  function openViewRoutes() {
    mainMenuPage.style.display = "none";
    searchRoutesPage.style.display = "none";

    const routesList = document.getElementById("routesList");
    routesList.innerHTML = "";

    const routes = JSON.parse(localStorage.getItem("routes")) || [];
    if (routes.length === 0) {
      routesList.innerHTML = "<li>No routes available</li>";
    } else {
      routes.forEach((route) => {
        const li = document.createElement("li");
        li.textContent = `${route.from} - ${route.to}, ${route.price} BDT, ${route.departure} - ${route.arrival}`;
        routesList.appendChild(li);
      });
    }

    routesPage.style.display = "block";
  }

  // ======= SEARCH ROUTES =======
  function openSearchRoutes() {
    mainMenuPage.style.display = "none";
    routesPage.style.display = "none";

    document.getElementById("searchInput").value = "";
    document.getElementById("searchResults").innerHTML = "";

    searchRoutesPage.style.display = "block";
  }

  function handleSearchRoutes() {
    const query = document.getElementById("searchInput").value.trim().toLowerCase();
    const resultsList = document.getElementById("searchResults");
    resultsList.innerHTML = "";

    if (!query) {
      alert("Please enter a starting route");
      return;
    }

    const routes = JSON.parse(localStorage.getItem("routes")) || [];
    const filtered = routes.filter((route) => route.from.toLowerCase().startsWith(query));

    if (filtered.length === 0) {
      resultsList.innerHTML = "<li>No routes found</li>";
    } else {
      filtered.forEach((route) => {
        const li = document.createElement("li");
        li.textContent = `${route.from} - ${route.to}, ${route.price} BDT, ${route.departure} - ${route.arrival}`;
        resultsList.appendChild(li);
      });
    }
  }

  // ===== BOOK TICKET SECTION =====
  const stations = [
    "Uttara North", "Uttara Center", "Uttara South",
    "Pallabi", "Mirpur 10", "Kazipara",
    "Shahbagh", "Motijheel"
  ];

  let startStation = null;
  let endStation = null;

  function openBookTicket() {
    mainMenuPage.style.display = "none";
    routesPage.style.display = "none";
    searchRoutesPage.style.display = "none";

    const stationBoxesDiv = document.getElementById("stationBoxes");
    const ticketPrice = document.getElementById("ticketPrice");

    stationBoxesDiv.innerHTML = "";
    ticketPrice.innerText = "Price: -";
    startStation = null;
    endStation = null;

    stations.forEach((station) => {
      const div = document.createElement("div");
      div.textContent = station;
      stationBoxesDiv.appendChild(div);

      div.addEventListener("click", () => {
        if (!startStation) {
          startStation = station;
          div.classList.add("selected");
        } else if (!endStation && station !== startStation) {
          endStation = station;
          div.classList.add("selected");
        } else {
          startStation = station;
          endStation = null;
          document.querySelectorAll("#stationBoxes div").forEach((box) => box.classList.remove("selected"));
          div.classList.add("selected");
        }

        const routes = JSON.parse(localStorage.getItem("routes")) || [];
        const route = routes.find((r) => r.from === startStation && r.to === endStation);
        ticketPrice.innerText = (startStation && endStation) ? (route ? `Price: ${route.price} BDT` : "Price: - (No route)") : "Price: -";
      });
    });

    bookTicketPage.style.display = "block";
  }

  // ===== Confirm Booking Simplified =====
  document.getElementById("confirmBookingBtn").addEventListener("click", () => {
    if (!startStation || !endStation) {
      alert("Please select both starting and ending stations.");
      return;
    }

    const routes = JSON.parse(localStorage.getItem("routes")) || [];
    const route = routes.find(r => r.from === startStation && r.to === endStation);
    if (!route) {
      alert("No route available for this selection.");
      return;
    }

    alert("Ticket Confirmed!");

    // Reset and go to Main Menu
    startStation = null;
    endStation = null;
    document.getElementById("ticketPrice").innerText = "Price: -";
    bookTicketPage.style.display = "none";
    mainMenuPage.style.display = "block";
  });

  // ===== Back Buttons =====
  document.getElementById("backFromBookingBtn").addEventListener("click", () => {
    bookTicketPage.style.display = "none";
    mainMenuPage.style.display = "block";
  });

  document.getElementById("bookTicketBtn").addEventListener("click", openBookTicket);
});

// ===== Preview Last Ticket Button (MAIN MENU) =====
document.getElementById("previewTicketBtn").addEventListener("click", () => {
  if (!loggedInUser) {
    alert("Please login first!");
    return;
  }

  const lastTicket = loggedInUser.lastTicket;
  if (!lastTicket) {
    alert("No ticket found!");
    return;
  }

  // Generate a random preview code for display
  const previewCode = "PREVIEW-" + Math.random().toString(36).substring(2, 10).toUpperCase();

  // Fill ticket preview details
  const previewDiv = document.getElementById("ticketPreviewDetails");
  previewDiv.innerHTML = `
    <h2>Last Ticket Preview</h2>
    <p><strong>From:</strong> ${lastTicket.from}</p>
    <p><strong>To:</strong> ${lastTicket.to}</p>
    <p><strong>Departure:</strong> ${lastTicket.departure}</p>
    <p><strong>Arrival:</strong> ${lastTicket.arrival}</p>
    <p><strong>Price:</strong> ${lastTicket.price} BDT</p>
    <p><strong>Ticket Code:</strong> ${previewCode}</p>
  `;

  // Hide all other pages
  mainMenuPage.style.display = "none";
  bookTicketPage.style.display = "none";
  routesPage.style.display = "none";
  searchRoutesPage.style.display = "none";
  document.getElementById("ticketPage").style.display = "none";

  // Show preview page
  document.getElementById("ticketPreviewPage").style.display = "block";
});

// ===== Back Button from Ticket Preview =====
document.getElementById("backFromPreviewBtn").addEventListener("click", () => {
  document.getElementById("ticketPreviewPage").style.display = "none";
  mainMenuPage.style.display = "block";
});








































