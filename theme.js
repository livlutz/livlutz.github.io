const root = document.documentElement;
const savedTheme = localStorage.getItem("portfolio-theme");

root.dataset.theme = savedTheme === "light" ? "light" : "dark";

document.addEventListener("DOMContentLoaded", () => {
    const themeToggle = document.getElementById("theme-toggle");
    const themeLabel = themeToggle.querySelector(".theme-label");

    const updateThemeToggle = () => {
        const isDark = root.dataset.theme === "dark";
        themeLabel.textContent = isDark ? "Light" : "Dark";
        themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
        themeToggle.setAttribute("aria-pressed", String(isDark));
        themeToggle.querySelector(".theme-icon").textContent = isDark ? "☼" : "☾";
    };

    updateThemeToggle();
    themeToggle.addEventListener("click", () => {
        root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
        localStorage.setItem("portfolio-theme", root.dataset.theme);
        updateThemeToggle();
    });
});
