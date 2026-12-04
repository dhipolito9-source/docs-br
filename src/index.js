const clean = (v) => String(v).replace(/[.\-/\s]/g, '').toUpperCase();

// Dígito verificador módulo 11. Cada caractere vale seu código ASCII - 48.
function digit(chars, maxWeight) {
  let sum = 0;
  let weight = 2;
  for (let i = chars.length - 1; i >= 0; i--) {
    sum += (chars.charCodeAt(i) - 48) * weight;
    weight = weight === maxWeight ? 2 : weight + 1;
  }
  const rest = sum % 11;
  return rest < 2 ? 0 : 11 - rest;
}

function check(value, pattern, maxWeight) {
  const v = clean(value);
  if (!pattern.test(v) || /^(.)\1+$/.test(v)) return false;
  const base = v.slice(0, -2);
  const d1 = digit(base, maxWeight);
  const d2 = digit(base + d1, maxWeight);
  return v.endsWith(`${d1}${d2}`);
}

export const isCPF = (value) => check(value, /^\d{11}$/, 11);
export const isCNPJ = (value) => check(value, /^[0-9A-Z]{12}\d{2}$/, 9);

export function formatCPF(value) {
  if (!isCPF(value)) throw new TypeError('CPF inválido');
  return clean(value).replace(/^(.{3})(.{3})(.{3})(.{2})$/, '$1.$2.$3-$4');
}

export function formatCNPJ(value) {
  if (!isCNPJ(value)) throw new TypeError('CNPJ inválido');
  return clean(value).replace(/^(.{2})(.{3})(.{3})(.{4})(.{2})$/, '$1.$2.$3/$4-$5');
}

// Diz qual documento é válido, ou null se nenhum for.
export function identify(value) {
  if (isCPF(value)) return 'cpf';
  if (isCNPJ(value)) return 'cnpj';
  return null;
}
