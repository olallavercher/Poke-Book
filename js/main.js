//Variables generals

const API = "https://pokeapi.co/api/v2/";
const IMAGENES = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/";
let pokemons = [];
let resultados = [];
let equipo = [];
let limite = 6;
let consulta = 0;
const cache = {};

//Selección de elementos del DOM
const buscador = document.getElementById("nombre-pokemon");
const generacion = document.getElementById("generacion");
const tipo1 = document.getElementById("tipo1");
const tipo2 = document.getElementById("tipo2");
const listaPokemon = document.getElementById("lista-pokemon");
const estadoConsulta = document.getElementById("estado-consulta");
const contenedor = document.getElementById("resultados");
const verMas = document.getElementById("ver-mas");
const formFiltros = document.getElementById("form-filtros");
const nombreEquipo = document.getElementById("pokemon-equipo");
const alias = document.getElementById("alias");
const estadoEquipo = document.getElementById("estado-equipo");
const listaEquipo = document.getElementById("lista-equipo");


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


// Conexión con PokéAPI
async function consultarAPI(ruta) {
    if (cache[ruta]) {
        return cache[ruta];
    }
    const respuesta = await fetch(API + ruta);
    if (!respuesta.ok) {
        throw new Error("Error de conexión");
    }
    const datos = await respuesta.json();
    cache[ruta] = datos;
    return datos;
}

async function cargarPokemon() {
    estadoConsulta.textContent = "Cargando Pokémon...";
    verMas.style.display = "none";
    try {
        const datos = await consultarAPI("pokemon-species/?limit=2000");
        pokemons = datos.results;
        actualizarSugerencias("");
        filtrarPokemon();
    } catch (error) {
        estadoConsulta.textContent = "Error al cargar los Pokémon.";
    }
}

//Per obtenir el número de Pokédex de la URL
function numeroPokemon(pokemon) {
    return pokemon.url.split("/")[6];
}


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


//Evitar que el formulario de filtros recargue la página
formFiltros.addEventListener("submit", function (evento) {
    evento.preventDefault();
});


// Carga inicial
cargarPokemon();