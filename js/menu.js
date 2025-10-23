const cajamodal = document.getElementById("modal_menu");
const menu = document.getElementById("btn_menu");
const icon = document.getElementById("icon_menu");

menu.addEventListener('click', (e) => {
    cajamodal.classList.toggle("active");
    if (cajamodal.classList.contains("active")) {
        icon.src = "./images/icon-close.svg";
    } else {
        icon.src = "./images/icon-hamburger.svg";
    }
});

const menuActive = document.querySelectorAll(".menu");

menuActive.forEach((opcion) => {
    opcion.addEventListener("click", () => {
        // Primero quitamos la clase a todos
        menuActive.forEach((item) => item.classList.remove("active_menu"));

        // Luego la agregamos solo al clicado
        opcion.classList.add("active_menu");
    });
});
