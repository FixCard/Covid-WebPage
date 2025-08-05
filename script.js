// Bekezdéseknek a megjelenítését vagy elrejtését csinálja.
function toggleParagraph(element) {
    const content = element.nextElementSibling;

    if (content.classList.contains("show")) {
        // Ha látható a tartalom, akkor be is kell majd zárni ha akarjuk
        content.classList.remove("show"); 
        content.classList.add("closing"); 

        
        content.addEventListener("transitionend", function handler() {
            content.classList.remove("closing");
            content.removeEventListener("transitionend", handler); 
        }, { once: true });
    } else {
        // Ha nem látható, akkor megjelenítjük
        content.classList.add("show");
    }
}

// Amikor az oldal betöltődik, ez a kód fut le
window.addEventListener("DOMContentLoaded", () => {
    // Ellenőrizzük, van-e mentett téma a böngészőben
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
        document.documentElement.setAttribute("data-theme", savedTheme);
    }

    // Téma váltó gomb
    const toggleBtn = document.getElementById("themeToggle");
    toggleBtn.addEventListener("click", () => {
        // Jelenlegi téma betöltése
        let current = document.documentElement.getAttribute("data-theme");
        let next = current === "dark" ? "light" : "dark"; // téma váltás
        document.documentElement.setAttribute("data-theme", next); // új téma beállítása
        localStorage.setItem("theme", next); // eltároljuk a témát

        toggleBtn.textContent = next === "dark" ? "☀️" : "🌙";
    });

    // megfelelő ikon betöltése
    const themeToggle = document.getElementById("themeToggle");
    if (document.documentElement.getAttribute("data-theme") === "dark") {
        themeToggle.textContent = "☀️";
    } else {
        themeToggle.textContent = "🌙";
    }
});

// Visszajelző űrlap notifactionje
function handleSubmit(event) {
    event.preventDefault(); 
    alert("Köszönjük a visszajelzést!"); // Visszajelző üzenet
    event.target.reset(); // Űrlap alaphelyzetbe tétele
    return false; 
}
