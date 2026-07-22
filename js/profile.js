const user = JSON.parse(localStorage.getItem("user"));

if (!user) {

    window.location.href = "login.html";

}

document.getElementById("user-name").textContent =
    "Name : " + user.name;

document.getElementById("user-email").textContent =
    "Email : " + user.email;

document.getElementById("user-phone").textContent =
    "Phone : " + user.phone;

document.getElementById("logout-btn").addEventListener("click", () => {

    localStorage.removeItem("user");

    alert("Logged out successfully!");

    window.location.href = "index.html";

});