function addUser(name, email, password, Verification) {
    let users = localStorage.getItem("users");
    if (users === null) {
        users = [];
    } else {
        users = JSON.parse(users);
    }

    for (let user of users) {
        if (user.email === email) {
            document.getElementById("email-error").innerText = "This email is already in use. Log in or use another email.";
            return;
        }
    }
    if (password.length < 10) {
        document.getElementById("password-error").innerText = "The passwords must include at least 10 characters.";
        return;
    }
    if (password !== Verification) {
        document.getElementById("password-verification-error").innerText = "The passwords do not match.";
        return;
    }

    // creating the new user
    const newUser = {
        id: Date.now(), // unique identifier
        name: name,
        email: email,
        password: password,
        highscore: 0,
        highvalue: 0
    };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(newUser));

    window.location.href = "instructions.html";
}

document.getElementById("email").addEventListener("input", function () {
    document.getElementById("email-error").innerText = "";
});

document.getElementById("password").addEventListener("input", function () {
    document.getElementById("password-error").innerText = "";
});

document.getElementById("password-verification").addEventListener("input", function () {
    document.getElementById("password-verification-error").innerText = "";
});

document.getElementById("signin-form").addEventListener("submit", function (event) {
    event.preventDefault(); //prevent the form from submitting

    // getting the values from the form
    const name = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const Verification = document.getElementById("password-verification").value;
    // adding the user
    addUser(name, email, password, Verification);

    // clear the form
    this.reset();
});