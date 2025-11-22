let cardContainer = document.querySelector(".card-container");
let campoBusca = document.querySelector("#campoBusca");
let botaoBusca = document.querySelector("#botao-busca");
let dados = [];

async function iniciarBusca() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    
    botaoBusca.addEventListener("click", () => {
        const termoBusca = campoBusca.value.toLowerCase();

        if (termoBusca.trim() === "") {
            renderizarCards([]); // Limpa os resultados se a busca estiver vazia
            return;
        }

        const dadosFiltrados = dados.filter(dado => {
            return dado.nome.toLowerCase().includes(termoBusca);
        });
        renderizarCards(dadosFiltrados);
    });
}

function renderizarCards(dados){
    // Limpa o container antes de renderizar novos cards
    cardContainer.innerHTML = "";

    if (dados.length === 0) {
        cardContainer.innerHTML = `<p class="sem-resultados">Nenhum deck encontrado.</p>`;
        return; // Encerra a função aqui
    }

    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p>${dado.descricao}</p>
        <p>${dado.ano}</p>
        <a href="${dado.link}" target="_blank">Veja!</a>
        `
        cardContainer.appendChild(article);

    }

}

iniciarBusca(); // Chama a função para carregar os dados quando a página carregar
