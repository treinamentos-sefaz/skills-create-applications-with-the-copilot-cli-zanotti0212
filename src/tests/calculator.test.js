const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { addition, subtraction, multiplication, division } = require('../calculator');

describe('addition', () => {
  it('soma os valores do exemplo', () => {
    assert.equal(addition(2, 3), 5);
  });

  it('soma valores negativos, zero e decimais', () => {
    assert.equal(addition(-5, 2), -3);
    assert.equal(addition(-5, -2), -7);
    assert.equal(addition(42, 0), 42);
    assert.equal(addition(1.25, 2.5), 3.75);
    assert.ok(Math.abs(addition(0.1, 0.2) - 0.3) < 1e-10);
  });
});

describe('subtraction', () => {
  it('subtrai os valores do exemplo', () => {
    assert.equal(subtraction(10, 4), 6);
  });

  it('respeita a ordem dos operandos e aceita negativos e decimais', () => {
    assert.equal(subtraction(2, 5), -3);
    assert.equal(subtraction(-2, -5), 3);
    assert.equal(subtraction(42, 0), 42);
    assert.equal(subtraction(5.5, 2.25), 3.25);
    assert.equal(subtraction(7, 7), 0);
  });
});

describe('multiplication', () => {
  it('multiplica os valores do exemplo', () => {
    assert.equal(multiplication(45, 2), 90);
  });

  it('multiplica por zero, números negativos e decimais', () => {
    assert.equal(multiplication(42, 0), 0);
    assert.equal(multiplication(-3, 4), -12);
    assert.equal(multiplication(-3, -4), 12);
    assert.equal(multiplication(1.5, 2.5), 3.75);
  });
});

describe('division', () => {
  it('divide os valores do exemplo', () => {
    assert.equal(division(20, 5), 4);
  });

  it('divide zero, números negativos e decimais', () => {
    assert.equal(division(0, 5), 0);
    assert.equal(division(-12, 4), -3);
    assert.equal(division(-12, -4), 3);
    assert.equal(division(5, 2), 2.5);
    assert.equal(division(2.5, 0.5), 5);
  });

  it('rejeita divisão por zero positivo ou negativo', () => {
    assert.throws(() => division(1, 0), /Divisão por zero/);
    assert.throws(() => division(1, -0), /Divisão por zero/);
    assert.throws(() => division(0, 0), /Divisão por zero/);
  });
});
