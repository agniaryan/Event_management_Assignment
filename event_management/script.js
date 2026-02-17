const API = "http://localhost:8080/api";

/* ================= REGISTER ================= */
function register() {

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!name || !email || !password) {
        alert("All fields are required!");
        return;
    }

    fetch(API + "/auth/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email, password })
    })
    .then(res => {
        if (!res.ok) {
            return res.text().then(text => { throw new Error(text); });
        }
        return res.json();
    })
    .then(() => {
        alert("Registration Successful!");
        window.location.href = "login.html";
    })
    .catch(err => {
        alert("Error: " + err.message);
    });
}


/* ================= LOGIN ================= */
function login() {

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!email || !password) {
        alert("Email and Password required");
        return;
    }

    fetch(API + "/auth/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
    })
    .then(res => {
        if (!res.ok) {
            return res.text().then(text => { throw new Error(text); });
        }
        return res.json();
    })
    .then(user => {

        localStorage.setItem("user", JSON.stringify(user));

        if (user.role === "ADMIN") {
            window.location.href = "admin.html";
        } else {
            window.location.href = "dashboard.html";
        }
    })
    .catch(err => {
        alert("Login Failed: " + err.message);
    });
}


/* ================= LOAD USER PRODUCTS ================= */
function loadProducts() {

    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
        window.location.href = "login.html";
        return;
    }

    fetch(API + "/products")
    .then(res => res.json())
    .then(products => {

        const container = document.getElementById("products");
        if (!container) return;

        container.innerHTML = "";

        products.forEach(p => {
            container.innerHTML += `
                <div class="product-card">
                    <h3>${p.name}</h3>
                    <p>₹ ${p.price}</p>
                </div>
            `;
        });
    });
}


/* ================= LOAD ADMIN PRODUCTS ================= */
function loadAdminProducts() {

    const user = JSON.parse(localStorage.getItem("user"));

    if (!user || user.role !== "ADMIN") {
        window.location.href = "login.html";
        return;
    }

    fetch(API + "/products")
    .then(res => res.json())
    .then(products => {

        const container = document.getElementById("adminProducts");
        if (!container) return;

        container.innerHTML = "";

        products.forEach(p => {
            container.innerHTML += `
                <div class="product-card">
                    <h3>${p.name}</h3>
                    <p>₹ ${p.price}</p>
                    <button onclick="deleteProduct(${p.id})" class="btn small outline">Delete</button>
                </div>
            `;
        });
    });
}


/* ================= ADD PRODUCT ================= */
function addProduct() {

    const name = document.getElementById("pname").value.trim();
    const price = document.getElementById("price").value.trim();

    if (!name || !price) {
        alert("All fields required");
        return;
    }

    fetch(API + "/products", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, price })
    })
    .then(res => {
        if (!res.ok) {
            throw new Error("Failed to add product");
        }
        return res.json();
    })
    .then(() => {
        alert("Product Added Successfully");
        document.getElementById("pname").value = "";
        document.getElementById("price").value = "";
        loadAdminProducts();
    })
    .catch(err => alert(err.message));
}


/* ================= DELETE PRODUCT ================= */
function deleteProduct(id) {

    fetch(API + "/products/" + id, {
        method: "DELETE"
    })
    .then(res => {
        if (!res.ok) {
            throw new Error("Delete failed");
        }
        alert("Product Deleted Successfully");
        loadAdminProducts();
    })
    .catch(err => alert(err.message));
}


/* ================= MEMBERSHIP ================= */
function addMembership() {

    const number = document.getElementById("mnumber").value.trim();
    const selected = document.querySelector("input[name='duration']:checked");
    const active = document.getElementById("activeCheck").checked;

    if (!number) {
        alert("Membership number required");
        return;
    }

    if (!selected) {
        alert("Please select membership duration");
        return;
    }

    const duration = selected.value;

    alert(
        "Membership Saved!\n\n" +
        "Number: " + number +
        "\nDuration: " + duration +
        "\nActive: " + active
    );
}


/* ================= LOGOUT ================= */
function logout() {
    localStorage.clear();
    window.location.href = "index.html";
}
