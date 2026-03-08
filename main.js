// const
const generateBtn = document.getElementById("generate-btn");
const hpText = document.getElementById("hp");
const pokemonImage = document.getElementById("pokemon-image");
const nameText = document.getElementById("pokemon-name");

const typeBtn = document.getElementById("box-type");
const typeText = document.getElementById("pokemon-type"); 

const attackText = document.getElementById("attack");
const defenseText = document.getElementById("defense");
const speedText = document.getElementById("speed");

const url = "https://pokeapi.co/api/v2/pokemon/";

const typeColor = {
    bug: "#26de81",
    dragon: "#ffeaa7",
    electric: "#fed330",
    fairy: "#FF0069",
    fighting: "#30336b",
    fire: "#f0932b",
    flying: "#81ecec",
    grass: "#00b894",
    ground: "#EFB549",
    ghost: "#a55eea",
    ice: "#74b9ff",
    normal: "#95afc0",
    poison: "#6c5ce7",
    psychic: "#a29bfe",
    rock: "#2d3436",
    water: "#0190FF",
};

async function getPokemon(){
    let randomPokemonId = Math.floor(Math.random() * 350) + 1;
    let finalUrl = url + randomPokemonId;

    const res = await fetch(finalUrl);
    const data = await res.json();

    console.log("Pokemon data: ", data);

    let pokemonName = data.name;
    let pokemonType = data.types[0].type.name; // data.types.name doesn't work here
    let pokemonHp = data.stats[0].base_stat;
    let pokemonAttack = data.stats[1].base_stat;
    let pokemonDefense = data.stats[2].base_stat;
    let pokemonSpeed = data.stats[5].base_stat;
    let pokemonImg = data.sprites.other.dream_world.front_default;
    let pokemonColor = typeColor[pokemonType];

    nameText.textContent = pokemonName;

    typeText.textContent = pokemonType;
    typeBtn.style.background = pokemonColor;

    hpText.textContent = pokemonHp;
    attackText.textContent = pokemonAttack;
    defenseText.textContent = pokemonDefense;
    speedText.textContent = pokemonSpeed;
    pokemonImage.src = pokemonImg;
}

getPokemon();
generateBtn.addEventListener("click", getPokemon);