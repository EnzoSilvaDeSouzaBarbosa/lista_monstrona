const anoNascimento = Number(prompt("Digite o ano do seu nascimento:"));
const anoAtual = new Date().getFullYear(); // Pega o ano atual automaticamente
const idade = anoAtual - anoNascimento;

if (idade >= 18) {
    alert(`Você tem ${idade} anos e já atingiu a maioridade.`);
} else {
    alert(`Você tem ${idade} anos e ainda é menor de idade.`);
}