// ===== THEME TOGGLE =====

const themeBtn = document.getElementById("themeBtn");
const body = document.body;

// Check saved theme on page load
if (localStorage.getItem("theme") === "dark") {
    body.classList.add("dark");
    themeBtn.innerText = "☀️ Light Mode";
}

// Button click event
themeBtn.addEventListener("click", () => {
    body.classList.toggle("dark");

    if (body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        themeBtn.innerText = "☀️ Light Mode";
    } else {
        localStorage.setItem("theme", "light");
        themeBtn.innerText = "🌙 Dark Mode";
    }
});