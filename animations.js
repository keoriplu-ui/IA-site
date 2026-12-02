const animated = Array.from(document.querySelectorAll("[data-from]"));

// Petit décalage entre les éléments du haut (titre, texte, bouton...)
document.querySelectorAll(".hero [data-from]").forEach((element, index) => {
    element.style.setProperty("--delay", `${index * 0.12}s`);
});

// Position de l'élément dans la page SANS tenir compte des animations
// (offsetTop ignore les translations, contrairement à getBoundingClientRect)
function layoutTop(element) {
    let y = 0;
    for (let node = element; node; node = node.offsetParent) y += node.offsetTop;
    return y;
}

function revealVisible() {
    const limit = window.scrollY + window.innerHeight * 0.92;
    for (const element of animated) {
        if (element.classList.contains("is-visible")) continue;
        const fixed = getComputedStyle(element).position === "fixed";
        if (fixed || layoutTop(element) < limit) element.classList.add("is-visible");
    }
}

let ticking = false;
function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
        revealVisible();
        ticking = false;
    });
}

window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", onScroll);
window.addEventListener("load", revealVisible);
revealVisible();

// Carrousel : glisser le doigt à gauche / à droite pour changer de projet
const carousel = document.querySelector("#project-carousel-content");
let touchStartX = null;

carousel.addEventListener("touchstart", (event) => {
    touchStartX = event.touches[0].clientX;
}, { passive: true });

carousel.addEventListener("touchend", (event) => {
    if (touchStartX === null) return;
    const deltaX = event.changedTouches[0].clientX - touchStartX;
    touchStartX = null;
    if (Math.abs(deltaX) < 50) return;
    document.querySelector(deltaX < 0 ? "#next-project" : "#previous-project").click();
});
