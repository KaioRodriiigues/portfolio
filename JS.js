const btn = document.getElementById("mostrarEmail");
const email = document.getElementById("email");

btn.addEventListener("click", () => {
    email.classList.toggle("oculto");
});
