const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const numeroSecreto = Math.floor(Math.random(), 100) + 1;
let tentativas = 0; 
console.log("Pensei num número de 1 a 100. Adivinhe!");
function perguntar() {
    rl.question("Qual seu palpite ?" , (palpite) => {
        const num = parseInt(palpite); tentativas++;
        if (num === numeroSecreto) {
            console.log(`Acertou pae! Foram ${ tentativas } tentativas.`); rl.close();
        } else if (num < numeroSecreto) {
            console.log("Tá frio...é maior!");
            perguntar();
        } else {
            console.log("Tá quente não, é menor!");
            perguntar();
        }
    });
} perguntar();



























