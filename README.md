# docs-br

Valida e formata CPF e CNPJ, inclusive o CNPJ alfanumérico. Sem dependências.

```js
import { isCPF, isCNPJ, formatCNPJ } from 'docs-br';

isCPF('529.982.247-25');      // true
isCNPJ('12.ABC.345/01DE-35'); // true
formatCNPJ('12ABC34501DE35'); // '12.ABC.345/01DE-35'
```

A validação confere o formato e os dígitos verificadores. Ela não consulta a Receita Federal.

## Contribuindo

Abra uma issue antes de mudanças grandes. Rode `npm test` antes de enviar um PR.

## Licença

MIT
