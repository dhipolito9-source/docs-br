# docs-br

[![test](https://github.com/dhipolito9-source/docs-br/actions/workflows/test.yml/badge.svg)](https://github.com/dhipolito9-source/docs-br/actions/workflows/test.yml)

Valida e formata CPF e CNPJ, inclusive o CNPJ alfanumérico. Sem dependências.

## Instalação

Requer Node.js 18 ou mais recente. O pacote é instalado direto do GitHub:

```bash
npm install github:dhipolito9-source/docs-br
```

## Uso

O pacote usa módulos ES (`import`).

```js
import { isCPF, isCNPJ, formatCNPJ, identify } from 'docs-br';

isCPF('529.982.247-25');      // true
isCNPJ('12.ABC.345/01DE-35'); // true
formatCNPJ('12ABC34501DE35'); // '12.ABC.345/01DE-35'
identify('529.982.247-25');   // 'cpf'
```

`isCPF` e `isCNPJ` retornam `true` ou `false`. `formatCPF` e `formatCNPJ` lançam `TypeError` se o documento for inválido. Pontos, hífens, barras e espaços são ignorados na entrada.

A validação confere o formato e os dígitos verificadores. Ela não consulta a Receita Federal.

## Contribuindo

Veja o [guia de contribuição](CONTRIBUTING.md).

## Licença

MIT
