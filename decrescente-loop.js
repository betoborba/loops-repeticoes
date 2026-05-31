const prompt = require("prompt-sync")()

const numero = Number(prompt("entre com o numero "))

let resposta = `Entre ${numero} e 1: `

for (let i = numero; i > 0; i = i - 1) {
    resposta = resposta + i + ","

}

console.log(resposta)