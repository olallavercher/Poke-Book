# Poke-book

## Descripción
La aplicación Poke-book es una web interactiva que nos permite filtrar y consultar información de Pokémons, conocer sus características, sus estadísticas y crear un equipo personalizado.

## Planificación

| Requisito | Descripción |
| --- | --- |
| Temática | Pokédex interactiva |
| Objetivo | Consulta y filtrado de Pokémon y creación de un equipo personalizado |
| Target | Aficionados a Pokémon de entre 18 y 35 años |
| Alcance | Global, en castellano |
| Nombre del sitio | Poke-book |
| Logo | assets/logo.png |
| Paleta de colores | Granate: #782D3B, Gris: #343434, Negro: #171717, Ocre: #BA9048, Blanco roto: #E8E4DC |
| API externa | PokéAPI |
| URL API | https://pokeapi.co/api/v2/pokemon/ |
| Tipografía principal | Lilita One. H1: 32px, H2: 24px, H3: 18px |
| Tipografía secundaria | Arial. Párrafos: 16px |
| Repositorio GitHub | https://github.com/olallavercher/Poke-Book |
| Despliegue Vercel | https://poke-book-phi.vercel.app |

## Diseño previo

### Versión móvil

![Boceto mobile](assets/boceto-mobile.png)

### Versión escritorio

![Boceto escritorio](assets/boceto-escritorio.png)

## Diseño final

![Captura Pokedex + modo oscuro](assets/pokedex.png)
![Captura equipo + modo claro](assets/equipo-actual.png)
![Captura filtros +  modo oscuro](assets/filtros.png)
![Captura Fitxa Charcadet + modo claro](assets/ficha-pokemon.png)

## Funcionamiento

La aplicación permitirá:
- Buscar Pokémon por su nombre y filtrarlos
por generación y tipo. 
- Consultar información de los Pokémons: altura, peso y tipos.
- Consultar estadísticas de Pokémons: ataque físico, defensa física, ataque especial, defensa especial, velocidad y los PS.
- Crear un equipo Pokémon personalizado, asignar alias y eliminar Pokémon del equipo.
- Desplegar y ocultar los filtros de búsqueda.
- Alternar entre el modo claro y el modo oscuro.
- Consultar datos en tiempo real usando los datos de PokéAPI.


## Declaración transparente de IA

Durante la realización de esta práctica he utilizado ChatGPT como herramienta para resolver dudas, adaptar el logo, revisar errores de sintaxis y maquetar el archivo README.md en general.
A parte, me ha decidir como estructurar los elementos. No porque inicialmente fueran erróneos, sinó para facilitar su lectura y entendimiento.

He usado también la IA en el desarrollo de JavaScript, en aspectos que eran necesarios para el funcionamiento de la web pero no habíamos impartido en profundidad en los videos. En todos los casos, he provado el código antes para entender cómo funcionaba, y cuando he dejado comentarios sobre el funcionamiento en varios casos.

A parte, he usado los inline suggestions de VSC, algo que ha agilizado mucho la creación de los ficheros.