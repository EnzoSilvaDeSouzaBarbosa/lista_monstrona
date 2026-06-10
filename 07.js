const ehEstudante = prompt("Você é estudante? (sim/não)").toLowerCase() === "sim";
const idade = Number(prompt("Digite a sua idade:"));

if (ehEstudante || idade > 60) {
    alert("Parabéns! Você tem direito ao desconto no cinema.");
} else {
    alert("Infelizmente você não tem direito ao desconto.");
}