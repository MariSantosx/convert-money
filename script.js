const taxas = {
    USD: 1 / 5.18,  // 1 real = 0,193 dólar
    EUR: 1 / 5.91   // 1 real = 0,169 euro
}

const moedaInfo = {
    USD: {
        nome: "Dólar",
        simbolo: "US$",
        bandeira: "./estados-unidos (1) 1.png"
    },
    EUR: {
    nome: "Euro",
    simbolo: "€",
    bandeira: "./Design sem nome 3.png"
}
}

function converter() {
    const valorDigitado = document.getElementById("valor-input").value
    const moedaPara = document.getElementById("moeda-para").value

    const valorLimpo = valorDigitado
        .replace("R$", "")
        .replace(/\./g, "")
        .replace(",", ".")
        .trim()

    const valor = parseFloat(valorLimpo)

    if (isNaN(valor) || valor <= 0) {
        alert("Digite um valor válido!")
        return
    }

    const resultado = valor * taxas[moedaPara]
    const info = moedaInfo[moedaPara]

    document.getElementById("valor-de").textContent = `R$ ${valor.toFixed(2)}`
    document.getElementById("valor-para").textContent = `${info.simbolo} ${resultado.toFixed(2)}`
    document.getElementById("nome-moeda-para").textContent = info.nome
    document.getElementById("bandeira-para").src = info.bandeira
}