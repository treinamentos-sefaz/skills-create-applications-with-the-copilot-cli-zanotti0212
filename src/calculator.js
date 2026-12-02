// Operações suportadas: adição (+), subtração (-), multiplicação (*), divisão (/), módulo (%), potência (^) e raiz quadrada (sqrt ou √).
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
  const result = base ** exponent;
  if (!Number.isFinite(result)) {
    throw new Error('O resultado não é um número finito.');
  }
  return result;
>>>>>>> origin/copilot/adicionar-funcoes-calculadora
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
  '%': modulo,
  '^': power,
};

function main(args) {
  const isSquareRoot = args.length === 2 && (args[0] === 'sqrt' || args[0] === '√');
  if (!isSquareRoot && (args.length !== 3 || !Object.hasOwn(operations, args[1]))) {
    throw new Error('Uso: node src/calculator.js <número> <+|-|*|/|%|^> <número> ou <sqrt|√> <número> (coloque * entre aspas)');
  }

  const operands = isSquareRoot ? [args[1]] : [args[0], args[2]];
  const numberPattern = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;
  if (!operands.every(operand => numberPattern.test(operand))) {
    throw new Error('Os operandos devem ser números válidos.');
  }

  const numbers = operands.map(Number);
  if (!numbers.every(Number.isFinite)) {
    throw new Error('Os operandos devem ser números finitos.');
  }

  const result = isSquareRoot ? squareRoot(numbers[0]) : operations[args[1]](...numbers);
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
