const nota = Number(prompt("Digite a nota do aluno (0 a 10):"));
const frequencia = Number(prompt("Digite a frequência do aluno (0 a 100):"));

if (nota >= 7 && frequencia >= 75) {
    alert("Aluno APROVADO!");
} else {
    alert("Aluno REPROVADO.");
}