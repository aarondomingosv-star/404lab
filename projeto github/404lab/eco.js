// Grupo: 9
// Alunos: Rodrigo Carrilho e Aaron Domingos

const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function Menu() {
  console.log("\nMENU");
  console.log("E - Adição (+)");
  console.log("S - Subtração (-)");
  console.log("M - Multiplicação (*)");
  console.log("D - Divisão (/)");
  console.log("Q - Sair");
}

function calcular(opcao, a, b) {
  switch (opcao.toUpperCase()) {
    case 'E': return a + b;
    case 'S': return a - b;
    case 'M': return a * b;
    case 'D': return a / b;
    default: return null;
  }
}

Menu();

rl.question("Escolha uma opção: ", (opcao) => {
  if (opcao.toUpperCase() === 'Q') {
    console.log("Programa terminado.");
    rl.close();
    return;
  }

  rl.question("Primeiro número: ", (n1) => {
    rl.question("Segundo número: ", (n2) => {
      const resultado = calcular(opcao, Number(n1), Number(n2));
      console.log("Resultado:", resultado);
      rl.close();
    });
  });
});