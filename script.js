
// Demo user accounts
let users = JSON.parse(
    localStorage.getItem("reuse-users") || "[]"
);

// Current login user
let currentUser = JSON.parse(
    localStorage.getItem("reuse-current-user") || "null"
);

let authMode = "register";

// Open login window
function openAuth() {
    document.getElementById("auth-dialog").showModal();
}

// Close login window
function closeAuth() {
    document.getElementById("auth-dialog").close();
}

// Switch Login / Register
function setAuthMode(mode) {
    authMode = mode;

    document.getElementById("auth-title").textContent =
        mode === "register" ? "Register" : "Login";

    document.getElementById("auth-name").hidden =
        mode === "login";

    document.getElementById("auth-name").required =
        mode === "register";

    document.getElementById("auth-message").textContent = "";
}

// Register and Login
document.getElementById("auth-form")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const name =
        document.getElementById("auth-name").value.trim();

    const email =
        document.getElementById("auth-email").value.trim();

    const password =
        document.getElementById("auth-password").value;

    if (authMode === "register") {

        if (!name) {
            alert("Please enter your name.");
            return;
        }

        if (users.some(user => user.email === email)) {
            alert("This email is already registered.");
            return;
        }

        users.push({
            name: name,
            email: email,
            password: password
        });

        localStorage.setItem(
            "reuse-users",
            JSON.stringify(users)
        );

        loginUser({ name, email });

    } else {

        const user = users.find(user =>
            user.email === email &&
            user.password === password
        );

        if (!user) {
            alert("Incorrect email or password.");
            return;
        }

        loginUser(user);
    }
});

// Login successfully
function loginUser(user) {

    currentUser = {
        name: user.name,
        email: user.email
    };

    localStorage.setItem(
        "reuse-current-user",
        JSON.stringify(currentUser)
    );

    updateAccount();

    closeAuth();

    alert("Welcome, " + user.name + "!");
}

// Update account display
function updateAccount() {

    document.getElementById("welcome-user").textContent =
        currentUser ? "Hello, " + currentUser.name : "";

    document.getElementById("account-button").hidden =
        !!currentUser;

    document.getElementById("logout-button").hidden =
        !currentUser;
}

// Logout
function logout() {

    currentUser = null;

    localStorage.removeItem("reuse-current-user");

    updateAccount();

    alert("You have logged out.");
}

// Product search by name and category
function searchProducts() {

    const keyword =
        document.getElementById("search-input")
        .value.toLowerCase();

    const type =
        document.getElementById("type-filter").value;

    const deal =
        document.getElementById("deal-filter").value;

    const filteredProducts = products.filter(product => {

        const matchName =
            product.name.toLowerCase().includes(keyword);

        const matchType =
            type === "All" || product.category === type;

        const matchDeal =
            deal === "All" || product.deal === deal;

        return matchName && matchType && matchDeal;
    });

    displayProducts(filteredProducts);
}

// Display products
function displayProducts(items) {

    const list = document.getElementById("product-list");

    list.innerHTML = "";

    items.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <div class="emoji">${product.emoji}</div>
            <h3></h3>
            <p></p>
            <p></p>
        `;

        card.querySelector("h3").textContent = product.name;
        card.querySelectorAll("p")[0].textContent =
            product.category;
        card.querySelectorAll("p")[1].textContent =
            product.description;

        list.appendChild(card);
    });
}

// Search events
document.getElementById("search-input")
.addEventListener("input", searchProducts);

document.getElementById("type-filter")
.addEventListener("change", searchProducts);

document.getElementById("deal-filter")
.addEventListener("change", searchProducts);

// Initial page
updateAccount();
searchProducts();
