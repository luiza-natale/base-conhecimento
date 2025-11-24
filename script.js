const cardContainer = document.querySelector(".card-container");
const campoBusca = document.querySelector("#campo-busca");
const botaoBusca = document.querySelector("#botao-busca");

let dados = [];

async function carregarDados() {
    const resposta = await fetch("data.json");
    dados = await resposta.json();
    // Não renderiza os cards ao carregar, apenas busca os dados.
}

function buscar() {
    const termoBusca = campoBusca.value.toLowerCase();
    const dadosFiltrados = dados.filter(dado =>
        dado.nome.toLowerCase().includes(termoBusca) ||
        dado.descricao.toLowerCase().includes(termoBusca)
    );
    renderizarCards(dadosFiltrados);
}

// Adiciona eventos para acionar a busca
campoBusca.addEventListener("input", buscar);
botaoBusca.addEventListener("click", (event) => {
    event.preventDefault(); // Previne o comportamento padrão do botão, se houver
    buscar();
});

function renderizarCards(dados) {
    cardContainer.innerHTML = ""; // Limpa os cards existentes
    for (const dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p>${dado.data_criacao}</p>
        <p>${dado.descricao}</p>
        <a href="${dado.link}" target="_blank">Saiba mais</a>
        `

        cardContainer.appendChild(article);
            
    }
}

// Carrega os dados iniciais quando a página é carregada
carregarDados();