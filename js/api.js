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