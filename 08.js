const SENHA_SALVA = "admin123";
const entrada = prompt("Digite a senha para entrar:");

if (entrada === SENHA_SALVA) {
    alert("Acesso permitido. Bem-vindo!");
} else {
    alert("Acesso negado. Senha incorreta.");
}