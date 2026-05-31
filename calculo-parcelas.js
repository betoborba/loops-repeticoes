// Calculo da parcela 
const prompt = require("prompt-sync")()

const valor = Number(prompt("Valor R$: "))
const num = Number(prompt("Nº de Parcelas "))

const valorParcelas = Math.floor(valor / num) // calcula os valores decimais
const valorFinal = valorParcelas + (valor % num) // calcula a parcela final 

for (let i = 1; i < num; i++) {

    console.log(`${i} parcela: R$ ${valorParcelas.toFixed(2)}`)
}

console.log(`${num} parcela: R$ ${valorFinal.toFixed(2)}`)

