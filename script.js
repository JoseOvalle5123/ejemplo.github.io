// Selección de elementos del DOM
const pokeCard = document.querySelector('[data-poke-card]'); // Contenedor principal de la tarjeta del Pokémon
const pokeName = document.querySelector('[data-poke-name]'); // Elemento para mostrar el nombre del Pokémon
const pokeImg = document.querySelector('[data-poke-img]'); // Imagen del Pokémon
const pokeImgContainer = document.querySelector('[data-poke-img-container]'); // Contenedor de la imagen del Pokémon
const pokeId = document.querySelector('[data-poke-id]'); // Elemento para mostrar el ID del Pokémon
const pokeTypes = document.querySelector('[data-poke-types]'); // Elemento para mostrar los tipos del Pokémon
const pokeStats = document.querySelector('[data-poke-stats]'); // Elemento para mostrar las estadísticas del Pokémon

// Definición de colores asociados a los tipos de Pokémon
const typeColors = {
    electric: '#FFEA70',
    normal: '#B09398',
    fire: '#FF675C',
    water: '#0596C7',
    ice: '#AFEAFD',
    rock: '#999799',
    flying: '#7AE7C7',
    grass: '#4A9681',
    psychic: '#FFC6D9',
    ghost: '#561D25',
    bug: '#A2FAA3',
    poison: '#795663',
    ground: '#D2B074',
    dragon: '#DA627D',
    steel: '#1D8A99',
    fighting: '#2F2F2F',
    default: '#2A1A1F', // Color predeterminado si el tipo no está definido
};

// Función para buscar un Pokémon en la API de PokeAPI
const searchPokemon = event => {
    event.preventDefault(); // Evita que la página se recargue al enviar el formulario
    const { value } = event.target.pokemon; // Obtiene el valor ingresado en el input
    fetch(`https://pokeapi.co/api/v2/pokemon/${value.toLowerCase()}`) // Realiza una solicitud a la API con el nombre o ID del Pokémon
        .then(data => data.json()) // Convierte la respuesta en formato JSON
        .then(response => renderPokemonData(response)) // Renderiza los datos del Pokémon en la tarjeta
        .catch(err => renderNotFound()); // Muestra un mensaje de error si no se encuentra el Pokémon
}

// Función para mostrar los datos del Pokémon en la tarjeta
const renderPokemonData = data => {
    const sprite =  data.sprites.front_default; // Obtiene la imagen frontal del Pokémon
    const { stats, types } = data; // Extrae las estadísticas y tipos del Pokémon

    pokeName.textContent = data.name; // Asigna el nombre del Pokémon
    pokeImg.setAttribute('src', sprite); // Asigna la imagen del Pokémon
    pokeId.textContent = `Nº ${data.id}`; // Asigna el ID del Pokémon
    setCardColor(types); // Cambia el color de fondo según los tipos del Pokémon
    renderPokemonTypes(types); // Muestra los tipos del Pokémon
    renderPokemonStats(stats); // Muestra las estadísticas del Pokémon
}

// Función para cambiar el color de fondo de la tarjeta según los tipos del Pokémon
const setCardColor = types => {
    const colorOne = typeColors[types[0].type.name]; // Color del primer tipo
    const colorTwo = types[1] ? typeColors[types[1].type.name] : typeColors.default; // Color del segundo tipo o el predeterminado
    pokeImg.style.background =  `radial-gradient(${colorTwo} 33%, ${colorOne} 33%)`; // Establece un degradado radial
    pokeImg.style.backgroundSize = '5px 5px'; // Ajusta el tamaño del patrón de fondo
}

// Función para mostrar los tipos del Pokémon
const renderPokemonTypes = types => {
    pokeTypes.innerHTML = ''; // Limpia los tipos anteriores
    types.forEach(type => { // Itera sobre los tipos del Pokémon
        const typeTextElement = document.createElement("div"); // Crea un elemento para cada tipo
        typeTextElement.style.color = typeColors[type.type.name]; // Asigna el color del tipo
        typeTextElement.textContent = type.type.name; // Asigna el nombre del tipo
        pokeTypes.appendChild(typeTextElement); // Agrega el tipo al contenedor
    });
}

// Función para mostrar las estadísticas del Pokémon
const renderPokemonStats = stats => {
    pokeStats.innerHTML = ''; // Limpia las estadísticas anteriores
    stats.forEach(stat => { // Itera sobre las estadísticas del Pokémon
        const statElement = document.createElement("div"); // Contenedor para cada estadística
        const statElementName = document.createElement("div"); // Nombre de la estadística
        const statElementAmount = document.createElement("div"); // Valor de la estadística
        statElementName.textContent = stat.stat.name; // Asigna el nombre de la estadística
        statElementAmount.textContent = stat.base_stat; // Asigna el valor de la estadística
        statElement.appendChild(statElementName); // Agrega el nombre al contenedor
        statElement.appendChild(statElementAmount); // Agrega el valor al contenedor
        pokeStats.appendChild(statElement); // Agrega la estadística al contenedor principal
    });
}

// Función para mostrar un mensaje de error si el Pokémon no es encontrado
const renderNotFound = () => {
    pokeName.textContent = 'No encontrado'; // Mensaje de error
    pokeImg.setAttribute('src', 'poke-shadow.png'); // Imagen predeterminada para errores
    pokeImg.style.background = '#fff'; // Fondo blanco
    pokeTypes.innerHTML = ''; // Limpia los tipos
    pokeStats.innerHTML = ''; // Limpia las estadísticas
    pokeId.textContent = ''; // Limpia el ID
}








const musicToggle = document.getElementById('music-toggle');
const backgroundMusic = document.getElementById('background-music');

musicToggle.addEventListener('click', () => {
    if (backgroundMusic.paused) {
        backgroundMusic.play();
        musicToggle.textContent = '🔊'; // Cambia el ícono
    } else {
        backgroundMusic.pause();
        musicToggle.textContent = '🔇'; // Cambia el ícono
    }
});
