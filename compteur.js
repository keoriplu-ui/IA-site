const visitCount = document.querySelector("#visit-count");
let visits = 0;

try {
    visits = Number(localStorage.getItem("visitCount")) || 0;

    // Une visite = une session : un simple rafraîchissement ne compte pas
    if (!sessionStorage.getItem("visitCounted")) {
        visits += 1;
        localStorage.setItem("visitCount", String(visits));
        sessionStorage.setItem("visitCounted", "1");
    }
} catch {}

visitCount.textContent = visits;