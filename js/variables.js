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
