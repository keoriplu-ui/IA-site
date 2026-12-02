const content = document.querySelector("#project-carousel-content");
const controls = document.querySelector("#project-carousel-controls");
const indicators = document.querySelector("#project-carousel-indicators");
const previousButton = document.querySelector("#previous-project");
const nextButton = document.querySelector("#next-project");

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

    for (const [index, indicator] of Array.from(indicators.children).entries()) {
        indicator.setAttribute("aria-current", String(index === currentProject));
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

        projects = data;
        if (projects.length === 0) {
            content.textContent = "Aucun projet pour le moment. Ajoutez-en dans Carrousel_projets.json.";
            return;
        }

        for (const [index, project] of projects.entries()) {
            const indicator = document.createElement("button");
            indicator.className = "project-carousel__indicator";
            indicator.type = "button";
            indicator.setAttribute("aria-label", `Afficher le projet ${index + 1} : ${project.title}`);
            indicator.addEventListener("click", () => showProject(index));
            indicators.append(indicator);
        }

        controls.hidden = false;
        previousButton.addEventListener("click", () => showProject(currentProject - 1));
        nextButton.addEventListener("click", () => showProject(currentProject + 1));
        showProject(0);
    })
    .catch((error) => {
        console.error("Impossible de charger le carrousel de projets :", error);
        content.textContent = "Impossible de charger les projets. Vérifiez le fichier Carrousel_projets.json.";
    });
