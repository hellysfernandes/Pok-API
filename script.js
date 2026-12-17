const formulario = document.getElementById("form-pokemon");
const campoNome = document.getElementById("nome");
const aviso = document.getElementById("aviso");
const dadosPokemon = document.getElementById("dados-pokemon");

formulario.addEventListener("submit", async function(evento) {
    evento.preventDefault();

    const nome = campoNome.value.trim().toLowerCase();

    dadosPokemon.hidden = true;
    aviso.textContent = "";

    if (nome === "") {
        aviso.textContent = "Digite um nome para pesquisar.";
        return;
    }

    try {
        const consulta = await fetch("https://pokeapi.co/api/v2/pokemon/" + nome);

        if (!consulta.ok) {
            aviso.textContent = "Pokémon não encontrado.";
            return;
        }

        const pokemon = await consulta.json();

        document.getElementById("nome-pokemon").textContent = pokemon.name;
        document.getElementById("imagem").src = pokemon.sprites.front_default;
        document.getElementById("tipo").textContent =
            pokemon.types.map(tipo => tipo.type.name).join(", ");
        document.getElementById("altura").textContent =
            (pokemon.height / 10) + " metros";

        dadosPokemon.hidden = false;

    } catch (erro) {
        aviso.textContent = "Não foi possível acessar a API.";
    }
});
