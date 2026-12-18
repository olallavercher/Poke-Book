//Modes de visualització
document.getElementById("modo-claro").addEventListener("click", function () {
    document.body.setAttribute("class", "modo-claro");
});

document.getElementById("modo-oscuro").addEventListener("click", function () {
    document.body.setAttribute("class", "");
});


//Mostrar i amagar filtres
document.getElementById("toggle-filtros").addEventListener("click", function () {
    if (formFiltros.style.display === "none") {
        formFiltros.style.display = "";
    } else {
        formFiltros.style.display = "none";
    }
});


//Navegació activa
const enlaces = document.querySelectorAll("nav a");
document.querySelector('nav a[href="#pokedex"]').setAttribute("class", "activo");
for (const enlace of enlaces) {
    enlace.addEventListener("click", function () {
        for (const otro of enlaces) {
            otro.setAttribute("class", "");
        }
        enlace.setAttribute("class", "activo");
    });
}


//Evitar que el formulario de filtros recargue la página
formFiltros.addEventListener("submit", function (evento) {
    evento.preventDefault();
});


// Carga inicial
cargarPokemon();