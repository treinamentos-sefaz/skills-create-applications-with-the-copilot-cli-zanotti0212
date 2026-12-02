const { test } = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const path = require('node:path');

const calculator = path.join(__dirname, 'calculator.js');

function run(...args) {
  return spawnSync(process.execPath, [calculator, ...args], { encoding: 'utf8' });
}

test('executa as operações binárias pela linha de comando', () => {
  for (const [a, operator, b, expected] of [
    ['2', '+', '3', '5'],
    ['5', '-', '2', '3'],
    ['4', '*', '3', '12'],
    ['8', '/', '2', '4'],
    ['-1.5', '+', '2', '0.5'],
    ['5', '%', '2', '1'],
    ['2', '^', '3', '8'],
  ]) {
    const result = run(a, operator, b);
    assert.equal(result.status, 0);
    assert.equal(result.stdout.trim(), expected);
  }
});

test('executa raiz quadrada pela linha de comando', () => {
  for (const operator of ['sqrt', '√']) {
    const result = run(operator, '16');
    assert.equal(result.status, 0);
    assert.equal(result.stdout.trim(), '4');
  }
});

test('rejeita operações inválidas e entradas inválidas', () => {
  for (const [args, message] of [
    [['8', '/', '0'], /Divisão por zero/],
    [['5', '%', '-0'], /Módulo por zero/],
    [['-1', '^', '0.5'], /número finito/],
    [['sqrt', '-1'], /Raiz quadrada de número negativo/],
    [['sqrt', 'abc'], /números válidos/],
    [['√', '1e999'], /números finitos/],
    [['abc', '+', '2'], /números válidos/],
    [['2', '?', '3'], /Uso:/],
    [['2', '+'], /Uso:/],
    [['sqrt'], /Uso:/],
    [['sqrt', '16', '2'], /Uso:/],
  ]) {
    const result = run(...args);
    assert.equal(result.status, 1);
    assert.match(result.stderr, message);
  }
});
