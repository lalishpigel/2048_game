function loginUser(username, email, password) {
    let users = getUsers();
    for (let user of users) {
        if (user.name === username && user.email === email && user.password === password) {
            localStorage.setItem("currentUser", JSON.stringify(user));
            window.location.href = "game.html";
            return;
        }
    }
    document.getElementById("login-error").innerText = "Invalid username or password.";
}

document.querySelector(".login-form").addEventListener("submit", function (event) {
    event.preventDefault(); // prevent the form from submitting

    // getting the values from the form
    const username = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    // logging in the user
    loginUser(username, email, password);
});

function getUsers() {
    let users = localStorage.getItem("users");
    if (users !== null) {
        return JSON.parse(users);
    } else {
        return [];
    }
}