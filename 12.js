const limite = Number(prompt("Digite um número limite:"));
let pares = `Números pares até ${limite}:\n`;

for (let i = 0; i <= limite; i++) {
    if (i % 2 === 0) {
        pares += i + " ";
    }
}

alert(pares);