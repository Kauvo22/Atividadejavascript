let valor = 0;
//incrementação
function incrementar() {
    valor++;
    document.getElementById("contador").innerText = valor;
}
//decrementação
function decrementar() {
     // para barrar o usuario de decrementar numeros negativos
    if (valor > 0) {
        valor--;
    }else{
        alert("O contador não pode exibir numeros negativos.")
    }
    document.getElementById("contador").innerText = valor;
}

function contarCaracteres() {
    let texto = document.getElementById("texto").value;
    document.getElementById("qtd").innerText = texto.length + " caracteres";
    
    //tive que pedir ajuda nessa parte, pois não sabia como fazer 
    //para não contar espaços então chamei a IA pra me dar um help
    let semEspacos = texto.replace(/\s+/g, "");
    document.getElementById("qtd").innerText = semEspacos.length + " caracteres";
}

//parte de adicionar listas
function criarLista() {
    let tipo = document.getElementById("tipoLista").value;
    let container = document.getElementById("listaContainer");

    container.innerHTML = "";

    let lista = document.createElement(tipo);

    let itens = ["Item 1", "Item 2", "Item 3"];

    for (let i = 0; i < itens.length; i++) {
        let li = document.createElement("li");
        li.innerText = itens[i];
        lista.appendChild(li);
    }

    container.appendChild(lista);
}

document.getElementById("texto").addEventListener("keydown", function(event) {
    
    if (event.key === "Enter") {
        event.preventDefault(); //não reiniciar a pagina ao apertar enter, se não o professor briga

        let texto = this.value;
        let divNomes = document.getElementById("nomes");

        let p = document.createElement("p"); //usei para criar o (p)
        p.innerText = texto;

        divNomes.prepend(p); //pra ficar no topo, acima do nome do professor

    }
});

//botão pra resetar, tive que dar uma pesquisada
function resetarPagina() {
    location.reload();
}