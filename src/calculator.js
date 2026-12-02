// Operações suportadas: adição (+), subtração (-), multiplicação (*) e divisão (/).
function addition(a, b) {
  return a + b;
}

function subtraction(a, b) {
  return a - b;
}

function multiplication(a, b) {
  return a * b;
}

function division(a, b) {
  if (b === 0) {
    throw new Error('Divisão por zero não é permitida.');
  }
  return a / b;
}

function modulo(a, b) {
  if (b === 0) {
    throw new Error('Módulo por zero não é permitido.');
  }
  return a % b;
}

function power(base, exponent) {
  return base ** exponent;
}

function squareRoot(n) {
  if (n < 0) {
    throw new Error('Raiz quadrada de número negativo não é permitida.');
  }
  return Math.sqrt(n);
}

const operations = {
  '+': addition,
  '-': subtraction,
  '*': multiplication,
  '/': division,
};

function main(args) {
  if (args.length !== 3 || !Object.hasOwn(operations, args[1])) {
    throw new Error('Uso: node src/calculator.js <número> <+|-|*|/> <número> (coloque * entre aspas)');
  }

  const [first, operator, second] = args;
  const numberPattern = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;
  if (!numberPattern.test(first) || !numberPattern.test(second)) {
    throw new Error('Os operandos devem ser números válidos.');
  }

  const a = Number(first);
  const b = Number(second);
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    throw new Error('Os operandos devem ser números finitos.');
  }

  const result = operations[operator](a, b);
  if (!Number.isFinite(result)) {
    throw new Error('O resultado não é um número finito.');
  }
  console.log(result);
}

if (require.main === module) {
  try {
    main(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

module.exports = { addition, subtraction, multiplication, division, modulo, power, squareRoot };
