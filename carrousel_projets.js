const content = document.querySelector("#project-carousel-content");
const controls = document.querySelector("#project-carousel-controls");
const indicators = document.querySelector("#project-carousel-indicators");
const filters = document.querySelector("#project-carousel-filters");
const previousButton = document.querySelector("#previous-project");
const nextButton = document.querySelector("#next-project");

let allProjects = [];
let projects = [];
let currentProject = 0;

function showProject(index) {
    currentProject = (index + projects.length) % projects.length;
    const project = projects[currentProject];
    const card = document.createElement("article");
    const category = document.createElement("p");
    const title = document.createElement("h3");
    const description = document.createElement("p");

    card.className = "project-card";
    category.className = "project-card__category";
    category.textContent = project.category;
    title.textContent = project.title;
    description.className = "project-card__description";
    description.textContent = project.description;
    card.append(category, title, description);
    content.replaceChildren(card);

    for (const [i, indicator] of Array.from(indicators.children).entries()) {
        indicator.setAttribute("aria-current", String(i === currentProject));
    }
}

function renderIndicators() {
    indicators.replaceChildren();
    for (const [index, project] of projects.entries()) {
        const indicator = document.createElement("button");
        indicator.className = "project-carousel__indicator";
        indicator.type = "button";
        indicator.setAttribute("aria-label", `Afficher le projet ${index + 1} : ${project.title}`);
        indicator.addEventListener("click", () => showProject(index));
        indicators.append(indicator);
    }
}

function applyFilter(category) {
    projects = category === "Tous"
        ? allProjects
        : allProjects.filter((project) => project.category === category);

    for (const button of filters.children) {
        button.setAttribute("aria-pressed", String(button.dataset.category === category));
    }

    renderIndicators();
    showProject(0);
}

function renderFilters() {
    const categories = ["Tous", ...new Set(allProjects.map((project) => project.category))];
    for (const category of categories) {
        const button = document.createElement("button");
        button.className = "project-filter";
        button.type = "button";
        button.textContent = category;
        button.dataset.category = category;
        button.addEventListener("click", () => applyFilter(category));
        filters.append(button);
    }
}

fetch("Carrousel_projets.json")
    .then((response) => {
        if (!response.ok) {
            throw new Error(`Erreur HTTP ${response.status}`);
        }
        return response.json();
    })
    .then((data) => {
        if (!Array.isArray(data) || data.some((project) =>
            typeof project.title !== "string" ||
            typeof project.category !== "string" ||
            typeof project.description !== "string"
        )) {
            throw new Error("Le fichier doit contenir une liste de projets valides.");
        }

        allProjects = data;
        if (allProjects.length === 0) {
            content.textContent = "Aucun projet pour le moment. Ajoutez-en dans Carrousel_projets.json.";
            return;
        }

        renderFilters();
        controls.hidden = false;
        previousButton.addEventListener("click", () => showProject(currentProject - 1));
        nextButton.addEventListener("click", () => showProject(currentProject + 1));
        applyFilter("Tous");
    })
    .catch((error) => {
        console.error("Impossible de charger le carrousel de projets :", error);
        content.textContent = "Impossible de charger les projets. Vérifiez le fichier Carrousel_projets.json.";
    });