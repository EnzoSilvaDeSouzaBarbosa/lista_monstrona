let soma = 0;
let valor;

while (valor !== 0) {
    valor = Number(prompt("Digite um número para somar (ou 0 para parar):"));
    soma += valor;
}

alert(`A soma de todos os números digitados é: ${soma}`);