const campoBusca = document.getElementById('campo-busca');
const botaoBusca = document.getElementById('botao-busca');
const listaPersonagens = document.getElementById('lista-personagens');
const listaFavoritos = document.getElementById('lista-favoritos');

let favoritos = JSON.parse(localStorage.getItem('favoritos-salvos')) || [];

function buscaDados(nome){
    const url = 'https://rickandmortyapi.com/api/character/?name=' + nome;
    
    fetch(url)
    .then(function(resposta) {
        return resposta.json();
    })

    .then(function(dados) {

        if (dados.results){
        mostrarPersonagens(dados.results);
    }else{
        listaPersonagens.innerHTML =
         '<p>Nenhum personagem encontrado.</p>';
    }

});

}

function mostrarPersonagens(Lista) {

    listaPersonagens.innerHTML = '';

    for (let i = 0; i  < Lista.length; i++){

        const personagem = Lista[i];

        listaPersonagens.innerHTML += `
        <div class= "card">

            <img src="${personagem.image}" alt="${personagem.name}">
            <h3>${personagem.name}</h3>
            <p>Status: ${personagem.status}</p>
            <button onclick="adicionarFavorito('${personagem.name}')">
             Favoritar
             </button>
        </div>
        `;
       }
    }

    function adicionarFavorito(nome){
        if(favoritos.indexOf(nome) === -1){
            favoritos.push(nome);

            localStorage.setItem(
                'favoritos-salvos', 
                JSON.stringify(favoritos)
            );

            mostrarFavoritos();
        }
    }

    function mostrarFavoritos() {
        listaFavoritos.innerHTML = '';

        for(let i = 0; i < favoritos.length; i++){

            listaFavoritos.innerHTML += 
            '<li>' + favoritos[i] + '</li>';
        }
    }

    botaoBusca.addEventListener('click', function() {
    buscaDados(campoBusca.value);    

    });

    buscaDados('');
    mostrarFavoritos();