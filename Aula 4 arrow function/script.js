// preço do combustível
const precoGasolina = 6.69;
const precoEtanol = 5.85;
const precoDiesel = 6.10;

// função para formatar moeda
function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// função principal
function atualizarValor() {
    let tipo = document.getElementById("combustivel").value;
    let litrosInput = document.getElementById("litros").value;
    let litros = parseFloat(litrosInput);

    // validações
    if (tipo === "") {
        alert("Escolha um tipo de combustível!");
        return;
    }

    if (litrosInput === "") {
        alert("Informe a quantidade de litros!");
        return;
    }

    if (isNaN(litros)) {
        alert("Digite um número válido!");
        return;
    }

    if (litros < 0) {
        alert("Não é permitido valor negativo!");
        return;
    }

    let precoPorLitro;

    switch (tipo) {
        case "gasolina":
            precoPorLitro = precoGasolina;
            break;
        case "etanol":
            precoPorLitro = precoEtanol;
            break;
        case "diesel":
            precoPorLitro = precoDiesel;
            break;
        default:
            return;
    }

    calcularAbastecimento(precoPorLitro, litros);
}

// calculo
function calcularAbastecimento(precoCombustivel, litros) {
    let valorTotal = precoCombustivel * litros;

    document.getElementById("resultado").textContent =
        formatarMoeda(valorTotal);
}

// eventos
document.getElementById("combustivel")
    .addEventListener("change", atualizarValor);

document.getElementById("litros")
    .addEventListener("input", atualizarValor);

// impedir que o enter recarregue a página
document.getElementById("formCombustivel")
    .addEventListener("submit", function (event) {
        event.preventDefault();
    });