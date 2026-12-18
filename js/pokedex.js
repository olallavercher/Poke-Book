//Autocompletat de nom de Pokémon quan busques
function actualizarSugerencias(texto) {
    listaPokemon.innerHTML = "";
    let cantidad = 0;
    for (const pokemon of pokemons) {
        if (pokemon.name.startsWith(texto.toLowerCase()) && cantidad < 15) {
            const opcion = document.createElement("option");
            opcion.value = pokemon.name;
            listaPokemon.appendChild(opcion);
            cantidad++;
        }
    }
}

buscador.addEventListener("input", function () {
    actualizarSugerencias(buscador.value);
    filtrarPokemon();
});
buscador.addEventListener("focus", function () {
    actualizarSugerencias(buscador.value);
});
nombreEquipo.addEventListener("input", function () {
    actualizarSugerencias(nombreEquipo.value);
});
nombreEquipo.addEventListener("focus", function () {
    actualizarSugerencias(nombreEquipo.value);
});


//Filtrar Pokémon
async function filtrarPokemon() {
    const consultaActual = ++consulta;
    const nombre = buscador.value.toLowerCase().trim();
    estadoConsulta.textContent = "Buscando Pokémon...";
    try {
        let idsGeneracion = [];
        let idsTipo1 = [];
        let idsTipo2 = [];
        if (generacion.value !== "") {
            const datos = await consultarAPI("generation/" + generacion.value);
            for (const pokemon of datos.pokemon_species) {
                idsGeneracion.push(numeroPokemon(pokemon));
            }
        }

        if (tipo1.value !== "") {
            const datos = await consultarAPI("type/" + tipo1.value);
            for (const elemento of datos.pokemon) {
                idsTipo1.push(numeroPokemon(elemento.pokemon));
            }
        }

        if (tipo2.value !== "") {
            const datos = await consultarAPI("type/" + tipo2.value);
            for (const elemento of datos.pokemon) {
                idsTipo2.push(numeroPokemon(elemento.pokemon));
            }
        }

        // Evita mostrar una consulta anterior a la última búsqueda.
        if (consultaActual !== consulta) {
            return;
        }

        resultados = [];
        limite = 6;
        for (const pokemon of pokemons) {
            const numero = numeroPokemon(pokemon);
            const coincideNombre = pokemon.name.startsWith(nombre);
            const coincideGeneracion = generacion.value === "" || idsGeneracion.includes(numero);
            const coincideTipo1 = tipo1.value === "" || idsTipo1.includes(numero);
            const coincideTipo2 = tipo2.value === "" || idsTipo2.includes(numero);
            if (coincideNombre && coincideGeneracion && coincideTipo1 && coincideTipo2) {
                resultados.push(pokemon);
            }
        }
        mostrarResultados();

    } catch (error) {
        if (consultaActual === consulta) {
            estadoConsulta.textContent = "Error al realizar la consulta.";
        }
    }
}
generacion.addEventListener("change", filtrarPokemon);
tipo1.addEventListener("change", filtrarPokemon);
tipo2.addEventListener("change", filtrarPokemon);


//Mostrar resultats de la búsqueda
function mostrarResultados() {
    contenedor.innerHTML = "";
    estadoConsulta.textContent = resultados.length + " Pokémon encontrados.";
    if (resultados.length === 0) {
        estadoConsulta.textContent = "No se han encontrado resultados.";
    }

    for (let i = 0; i < resultados.length && i < limite; i++) {
        const pokemon = resultados[i];
        const tarjeta = document.createElement("div");
        tarjeta.setAttribute("class", "tarjeta");
        const imagen = document.createElement("img");
        imagen.src = IMAGENES + numeroPokemon(pokemon) + ".png";
        imagen.alt = pokemon.name;
        const titulo = document.createElement("h3");
        titulo.textContent = pokemon.name;
        const boton = document.createElement("button");
        boton.textContent = "Ver ficha";
        boton.addEventListener("click", function () {
            mostrarFicha(pokemon);
        });

        tarjeta.appendChild(imagen);
        tarjeta.appendChild(titulo);
        tarjeta.appendChild(boton);
        contenedor.appendChild(tarjeta);
    }

    if (resultados.length > limite) {
        verMas.style.display = "";
    } else {
        verMas.style.display = "none";
    }
}

verMas.addEventListener("click", function () {
    limite += 6;
    mostrarResultados();
});


//Información del Pokémon
async function mostrarFicha(pokemon) {

    const ficha = document.getElementById("datos-pokemon");
    ficha.textContent = "Cargando información del Pokémon...";

    try {
        const datos = await consultarAPI("pokemon/" + numeroPokemon(pokemon));
        ficha.innerHTML = "";
        const titulo = document.createElement("h3");
        titulo.textContent = pokemon.name;
        const imagen = document.createElement("img");
        imagen.src = IMAGENES + numeroPokemon(pokemon) + ".png";
        imagen.alt = pokemon.name;
        const caracteristicas = document.createElement("p");
        caracteristicas.textContent =
            "Nº Pokédex: " + numeroPokemon(pokemon) +
            " | Altura: " + datos.height / 10 + " m" +
            " | Peso: " + datos.weight / 10 + " kg";
        ficha.appendChild(titulo);
        ficha.appendChild(imagen);
        ficha.appendChild(caracteristicas);
        const tipos = document.createElement("p");
        tipos.textContent = "Tipos: ";
        for (const elemento of datos.types) {
            for (const opcion of tipo1.options) {
                if (opcion.value === elemento.type.name) {
                    tipos.textContent += opcion.textContent + " ";
                }
            }
        }

        ficha.appendChild(tipos);
        const tabla = document.createElement("table");
        tabla.innerHTML = "<tr><th>Estadística</th><th>Valor</th></tr>";
        const nombres = {
            "hp": "PS",
            "attack": "Ataque físico",
            "defense": "Defensa física",
            "special-attack": "Ataque especial",
            "special-defense": "Defensa especial",
            "speed": "Velocidad"
        };

        for (const stat of datos.stats) {
            const fila = document.createElement("tr");
            const nombre = document.createElement("td");
            nombre.textContent = nombres[stat.stat.name];
            const valor = document.createElement("td");
            valor.textContent = stat.base_stat;
            fila.appendChild(nombre);
            fila.appendChild(valor);
            tabla.appendChild(fila);
        }

        ficha.appendChild(tabla);

        nombreEquipo.value = pokemon.name;
    } catch (error) {
        ficha.textContent = "Error al cargar la información del Pokémon.";
    }
}