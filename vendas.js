// ============================================================
// MATRIZ DE PRODUTOS — (Vírgula corrigida no final do item "old.png")
// ============================================================
var sProdutos = [
    ["camiseta.png", "Camiseta Slim Fit Premium 100% Algodão - Preta", "R$ 89,90"],
    ["calca.png", "Calça Masculina Reta Texturizada - Verde", "R$ 349,90"],
    ["manga.png", "Camisa Overshirt Masculina Manga Longa Em Veludo Cotelê - Azul", "R$ 199,90"],
    ["basica.png", "Camisa Básica Masculina Manga Longa Slim Em Linho - Branco", "R$ 459,00"],
    ["azul.png", "Jaqueta Básica Masculina Puffer Matelassê - Preto", "R$ 599,99"],
    ["bermuda.png", "Bermuda Masculina Reta Fio Tinto - Cinza", "R$ 279,90"],
    ["linho.png", "Camisa Masculina Fio Tinto Boxy - Verde", "R$ 289,90"],
    ["old.png", "Calça Masculina Chino Espinha De Peixe - Off white", "R$ 149,00"], // <-- AQUI FALTAVA ESSA VÍRGULA!
    ["longa.pngg.webp", "Camisa Básica Masculina Manga Longa Slim Em Linho - Azul", "R$ 300,00"]
];


function criaGrid() {
    
    var gridContainer = document.getElementById("produtos") || document.querySelector(".produtos-grid");

    if (!gridContainer) {
        console.error("Erro: Container de produtos não foi encontrado na página HTML.");
        return;
    }

    
    gridContainer.innerHTML = "";

    for (var i = 0; i < sProdutos.length; i++) {
        
        var card = document.createElement("div");
        card.setAttribute("class", "produto-card");

        
        var imgWrapper = document.createElement("div");
        imgWrapper.setAttribute("class", "imagem-wrapper");
        
        var img = document.createElement("img");
        img.setAttribute("class", "produto-img");
        img.src = "images/" + sProdutos[i][0];
        img.alt = sProdutos[i][1];
        
        imgWrapper.appendChild(img);

       
        var info = document.createElement("div");
        info.setAttribute("class", "produto-info");

        var titulo = document.createElement("h3");
        titulo.setAttribute("class", "produto-titulo");
        titulo.innerText = sProdutos[i][1];

        var preco = document.createElement("p");
        preco.setAttribute("class", "produto-preco");
        preco.innerText = sProdutos[i][2];

        var btn = document.createElement("button");
        btn.setAttribute("class", "btn-comprar");
        btn.innerText = "Adicionar à Sacola"; 
        
      
        btn.onclick = (function(indice) {
            return function() {
                comprar(indice);
            };
        })(i);

        
        info.appendChild(titulo);
        info.appendChild(preco);
        info.appendChild(btn);

     
        card.appendChild(imgWrapper);
        card.appendChild(info);

        gridContainer.appendChild(card);
    }
}


function comprar(indice) {
    Swal.fire({
        title: 'ADICIONADO À SACOLA',
        text: sProdutos[indice][1],
        icon: 'success',
        iconColor: '#111111',     
        background: '#FFFFFF',     
        color: '#111111',          
        showConfirmButton: false, 
        timer: 2500,               
        timerProgressBar: true,    
        
        
        customClass: {
            popup: 'swal-luxo-popup',
            title: 'swal-luxo-title',
            htmlContainer: 'swal-luxo-text',
            timerProgressBar: 'swal-luxo-progress'
        }
    });
}