const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { addition, subtraction, multiplication, division, modulo, power, squareRoot } = require('../calculator');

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

describe('modulo', () => {
  it('retorna o resto do exemplo 5 % 2', () => {
    assert.equal(modulo(5, 2), 1);
  });

  it('trata divisível, zero, negativos e decimais', () => {
    assert.equal(modulo(10, 5), 0);
    assert.equal(modulo(0, 5), 0);
    assert.equal(modulo(-5, 2), -1);
    assert.equal(modulo(5, -2), 1);
    assert.equal(modulo(5.5, 2), 1.5);
  });

  it('rejeita módulo por zero', () => {
    assert.throws(() => modulo(1, 0), /Módulo por zero/);
    assert.throws(() => modulo(1, -0), /Módulo por zero/);
  });
});

describe('power', () => {
  it('eleva os valores do exemplo 2 ^ 3', () => {
    assert.equal(power(2, 3), 8);
  });

  it('trata expoente zero, negativo, fracionário e base negativa', () => {
    assert.equal(power(5, 0), 1);
    assert.equal(power(0, 0), 1);
    assert.equal(power(2, -2), 0.25);
    assert.equal(power(9, 0.5), 3);
    assert.equal(power(-2, 3), -8);
    assert.equal(power(-2, 2), 4);
  });

  it('retorna NaN para raiz par de base negativa', () => {
    assert.ok(Number.isNaN(power(-8, 0.5)));
  });
});

describe('squareRoot', () => {
  it('calcula a raiz do exemplo √16', () => {
    assert.equal(squareRoot(16), 4);
  });

  it('trata zero, decimais e números não quadrados perfeitos', () => {
    assert.equal(squareRoot(0), 0);
    assert.equal(squareRoot(0.25), 0.5);
    assert.ok(Math.abs(squareRoot(2) - 1.41421356) < 1e-8);
  });

  it('rejeita números negativos', () => {
    assert.throws(() => squareRoot(-1), /negativo/);
    assert.throws(() => squareRoot(-0.0001), /negativo/);
  });
});
