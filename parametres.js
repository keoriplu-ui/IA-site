const root = document.documentElement;
const settingsButton = document.querySelector("#settings-button");
const settingsMenu = document.querySelector("#settings-menu");
const themeSwitch = document.querySelector("#theme-switch");
const crazySwitch = document.querySelector("#crazy-switch");

function setMenu(open) {
    settingsMenu.hidden = !open;
    settingsButton.setAttribute("aria-expanded", String(open));
}

function setTheme(theme) {
    root.dataset.theme = theme;
    themeSwitch.setAttribute("aria-checked", String(theme === "dark"));
    try { localStorage.setItem("theme", theme); } catch {}
}

settingsButton.addEventListener("click", () => setMenu(settingsMenu.hidden));

document.addEventListener("click", (event) => {
    if (!event.target.closest(".settings")) setMenu(false);
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenu(false);
});

// Gauche = jour, droite = nuit (le style actuel)
themeSwitch.addEventListener("click", () => {
    const isDark = themeSwitch.getAttribute("aria-checked") === "true";
    setTheme(isDark ? "light" : "dark");
});

// Ne fait rien pour le moment
crazySwitch.addEventListener("click", () => {
    const isOn = crazySwitch.getAttribute("aria-checked") === "true";
    crazySwitch.setAttribute("aria-checked", String(!isOn));
});

let savedTheme = null;
try { savedTheme = localStorage.getItem("theme"); } catch {}
setTheme(savedTheme === "light" ? "light" : "dark");