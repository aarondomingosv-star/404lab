const ops = {
  1: (a, b) => a + b,
  2: (a, b) => a - b,
  3: (a, b) => a * b,
  4: (a, b) => b !== 0 ? a / b : "Erro: divisão por zero",
  5: (a, b) => a ** b,
  6: (a, b) => a % b,
  7: (a, b) => (a + b) / 2
};

function somaMatriz(a, b) {
  return a.map((v, i) => v + b[i]);
}

module.exports = { ops, somaMatriz };
