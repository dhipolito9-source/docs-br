import test from 'node:test';
import assert from 'node:assert/strict';
import { isCPF, isCNPJ, formatCPF, formatCNPJ, identify } from '../src/index.js';

test('CPF', () => {
  assert.ok(isCPF('529.982.247-25'));
  assert.ok(!isCPF('529.982.247-24'));
  assert.ok(!isCPF('111.111.111-11'));
  assert.ok(!isCPF(''));
  assert.equal(formatCPF('52998224725'), '529.982.247-25');
  assert.throws(() => formatCPF('123'), TypeError);
});

test('CNPJ numérico e alfanumérico', () => {
  assert.ok(isCNPJ('11.222.333/0001-81'));
  assert.ok(isCNPJ('12.ABC.345/01DE-35'));
  assert.ok(isCNPJ('12abc34501de35'));
  assert.ok(!isCNPJ('12.ABC.345/01DE-36'));
  assert.ok(!isCNPJ('00.000.000/0000-00'));
  assert.equal(formatCNPJ('12ABC34501DE35'), '12.ABC.345/01DE-35');
});

test('identify', () => {
  assert.equal(identify('529.982.247-25'), 'cpf');
  assert.equal(identify('12.ABC.345/01DE-35'), 'cnpj');
  assert.equal(identify('abc'), null);
});

test('entradas vazias ou ausentes são inválidas', () => {
  for (const value of ['', '   ', null, undefined, {}]) {
    assert.equal(identify(value), null);
  }
});
