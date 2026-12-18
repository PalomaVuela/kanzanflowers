// Menú hamburguesa (ambas páginas)
const botonMenu = document.querySelector(".header-toggle");
const menu = document.querySelector(".header-menu");

botonMenu.addEventListener("click", function () {
    const abierto = menu.classList.toggle("active");
    botonMenu.setAttribute("aria-expanded", abierto);
});

// Cerrar el menú al elegir un enlace
menu.querySelectorAll("a").forEach(function (enlace) {
    enlace.addEventListener("click", function () {
        menu.classList.remove("active");
        botonMenu.setAttribute("aria-expanded", false);
    });
});

// Botón para subir
const botonArriba = document.querySelector(".scroll-up");
function mostrarBotonArriba() {
    botonArriba.hidden = window.scrollY < 500;
}
mostrarBotonArriba();
window.addEventListener("scroll", mostrarBotonArriba);

// Formulario: el navegador valida (required / type=email); este evento
// solo se ejecuta si los datos son válidos y simula el envío.
const formulario = document.querySelector("#form-pedido");
if (formulario) {
    formulario.addEventListener("submit", function (e) {
        e.preventDefault();
        const nombre = document.querySelector("#nombre").value;
        const servicio = document.querySelector("#servicio").value;
        const mensaje = document.querySelector("#mensaje");
        mensaje.textContent = "Gracias, " + nombre + ". Recibimos tu solicitud de «" + servicio + "». Te escribiremos en menos de 24 horas.";
        mensaje.hidden = false;
        formulario.reset();
    });
}
