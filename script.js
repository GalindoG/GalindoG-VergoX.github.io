document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".read-more").forEach(function (button) {
        button.addEventListener("click", function () {
            const card = this.closest(".info-card");
            card.classList.toggle("expanded");

            this.textContent = card.classList.contains("expanded")
                ? "Leer menos"
                : "Leer más";
        });
    });
});

const form = document.getElementById("mainForm");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();
        alert("Formulario enviado correctamente");
        form.reset();
    });
}
