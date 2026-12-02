const form = document.querySelector("#contact-form");
const status = document.querySelector("#form-status");
const submitButton = document.querySelector("#submit-button");

form.addEventListener("submit", async (event) => {
    // Empêche le rechargement de la page
    event.preventDefault();

    status.textContent = "Envoi en cours...";
    submitButton.disabled = true;

    try {
        const response = await fetch(form.action, {
            method: "POST",
            body: new FormData(form),
            headers: { Accept: "application/json" }
        });

        if (response.ok) {
            status.textContent = "Merci ! Ton message a bien été envoyé.";
            form.reset();
        } else {
            status.textContent = "Oups, l'envoi a échoué. Réessaie plus tard.";
        }
    } catch (error) {
        status.textContent = "Erreur réseau. Vérifie ta connexion.";
    } finally {
        submitButton.disabled = false;
    }
});