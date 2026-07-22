// Check if user is already logged in
const user = JSON.parse(localStorage.getItem("user"));

const loginForm = document.getElementById("login-form");
const profile = document.getElementById("profile");

if (user) {

    loginForm.style.display = "none";
    profile.style.display = "block";

    document.getElementById("profile-name").textContent = user.name;
    document.getElementById("profile-email").textContent = user.email;
    document.getElementById("profile-phone").textContent = user.phone;

} else {

    loginForm.style.display = "block";
    profile.style.display = "none";

}

// Login
const loginBtn = document.getElementById("login-btn");

if (loginBtn) {

    loginBtn.addEventListener("click", () => {

        const user = {

            name: document.getElementById("name").value.trim(),
            email: document.getElementById("email").value.trim(),
            phone: document.getElementById("phone").value.trim()

        };

        if (
            user.name === "" ||
            user.email === "" ||
            user.phone === ""
        ) {

            alert("Please fill all details");
            return;

        }

        localStorage.setItem("user", JSON.stringify(user));

        alert("Login successful!");

        window.location.reload();

    });

}

// Logout
const logoutBtn = document.getElementById("logout-btn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", () => {

        localStorage.removeItem("user");

        alert("Logged out successfully!");

        window.location.reload();

    });

}