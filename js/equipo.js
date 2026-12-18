//Añadir Pokémon al equipo
document.getElementById("form-equipo").addEventListener("submit", function (evento) {
    evento.preventDefault();
    if (equipo.length >= 6) {
        estadoEquipo.textContent = "El equipo ya tiene seis Pokémon.";
        return;
    }

    for (const pokemon of pokemons) {
        if (pokemon.name === nombreEquipo.value.toLowerCase().trim()) {
            equipo.push({
                pokemon: pokemon,
                alias: alias.value
            });

            mostrarEquipo();
            nombreEquipo.value = "";
            alias.value = "";
            return;
        }
    }

    estadoEquipo.textContent = "Introduce un Pokémon válido.";
});


//Mostrar el equipo actual
function mostrarEquipo() {
    listaEquipo.innerHTML = "";
    estadoEquipo.textContent = equipo.length + " / 6 Pokémon";
    for (let i = 0; i < equipo.length; i++) {
        const miembro = equipo[i];
        const tarjeta = document.createElement("div");
        tarjeta.setAttribute("class", "tarjeta");
        const titulo = document.createElement("h3");
        titulo.textContent = miembro.pokemon.name;
        const imagen = document.createElement("img");
        imagen.src = IMAGENES + numeroPokemon(miembro.pokemon) + ".png";
        imagen.alt = miembro.pokemon.name;
        const apodo = document.createElement("p");
        apodo.textContent = miembro.alias;
        const boton = document.createElement("button");
        boton.textContent = "Eliminar";
        boton.addEventListener("click", function () {
            equipo.splice(i, 1);
            mostrarEquipo();
        });

        tarjeta.appendChild(titulo);
        tarjeta.appendChild(imagen);
        tarjeta.appendChild(apodo);
        tarjeta.appendChild(boton);
        listaEquipo.appendChild(tarjeta);
    }
}