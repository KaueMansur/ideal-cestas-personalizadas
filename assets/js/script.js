const btnAbrirCard = document.querySelectorAll(".btn_abrir_card");
const btnFecharCard = document.getElementById("btn_fechar_card");
const cardCesta = document.getElementById("card_cesta");

const nomeCestaCard = document.getElementById("nome_cesta_card");
const imagemCestaCard = document.getElementById("imagem_cesta_card");
const listaItensCesta = document.getElementById("lista_itens_cesta");

const cestas = [
    {
        nome: "Cesta pequena",
        imagem: "assets/img/cesta-pequena.png",
        valor: "80",
        itens: ["Suco de uva", "Mini panetone", "Cookies", "Chocolate Hershey's"]
    },
    {
        nome: "Cesta grande",
        imagem: "assets/img/cesta-grande.png",
        valor: "170",
        itens: ["Pão de mel Bauduco", "Caixa ferrero com 4 unidades", "Mini panetone Bauduco", "Biscoito Bauduco", "Batata Pringles", "Espumante Séries"]
    }
];

function abrirCard(id){
    listaItensCesta.replaceChildren();

    cardCesta.classList.remove("card_fechado");
    // console.log(id)
    nomeCestaCard.innerText = cestas[id].nome;
    imagemCestaCard.src = cestas[id].imagem;

    let ordem = 1;

    cestas[id].itens.forEach((item) =>{
        const numeracao = document.createElement("span");
        numeracao.classList.add("numeracao_item_cesta");
        numeracao.innerText = "0" + ordem;
        
        const itemCesta = document.createElement("li");
        itemCesta.classList.add("item_cesta");
        
        itemCesta.innerText = item;
        
        itemCesta.appendChild(numeracao);
        listaItensCesta.appendChild(itemCesta);

        ordem++;
    })
}

function fecharCard(){
    cardCesta.classList.add("card_fechado");
}

btnAbrirCard.forEach((btn)=>{
    btn.addEventListener("click", (evento) =>{
        abrirCard(evento.currentTarget.id.slice(-1))
        // abrirCard();
    })
});

btnFecharCard.addEventListener("click", fecharCard);