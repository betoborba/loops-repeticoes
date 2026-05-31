// Tabuada
const prompt = require("prompt-sync")()

const numero = Number(prompt("Entre com o número "))

let resposta = ""
// começa com i e vai incrementando até 10
for (let i = 1; i <= 10; i++) {
    resposta = resposta + numero + "X" + i + "=" + (numero * i) + "\n"
    //resposta = `${resposta} ${numero} X ${i} = ${numero * i}\n`
}

   console.log(resposta)
