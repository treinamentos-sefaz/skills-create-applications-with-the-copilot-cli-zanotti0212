const { test } = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const path = require('node:path');

const calculator = path.join(__dirname, 'calculator.js');

function run(...args) {
  return spawnSync(process.execPath, [calculator, ...args], { encoding: 'utf8' });
}

test('executa as quatro operações pela linha de comando', () => {
  for (const [a, operator, b, expected] of [
    ['2', '+', '3', '5'],
    ['5', '-', '2', '3'],
    ['4', '*', '3', '12'],
    ['8', '/', '2', '4'],
    ['-1.5', '+', '2', '0.5'],
  ]) {
    const result = run(a, operator, b);
    assert.equal(result.status, 0);
    assert.equal(result.stdout.trim(), expected);
  }
});

test('rejeita divisão por zero e entradas inválidas', () => {
  for (const [args, message] of [
    [['8', '/', '0'], /Divisão por zero/],
    [['abc', '+', '2'], /números válidos/],
    [['2', '%', '3'], /Uso:/],
    [['2', '+'], /Uso:/],
  ]) {
    const result = run(...args);
    assert.equal(result.status, 1);
    assert.match(result.stderr, message);
  }
});
