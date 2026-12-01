
document.getElementById("2048").addEventListener("click", function () {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (currentUser === null) {
        window.location.href = "log_in.html";
    } else {
        window.location.href = "game.html";
    }
});