# Desafio 02 — Coin Change

## Descrição

Esta é uma implementação do problema clássico de **Coin Change** (Troco com Moedas) utilizando **Programação Dinâmica** em TypeScript. O objetivo é encontrar o número mínimo de moedas necessárias para formar um determinado valor.

**Exemplo:**

- Moedas disponíveis: `[1, 2, 5]`.
- Valor desejado: `11`.
- Resposta: `3` (5 + 5 + 1).

---

## Requisitos

- Node.js 18+ (ou Docker instalado).
- npm ou yarn.
- Docker (opcional, para execução containerizada).
- TypeScript (instalado automaticamente).

---

## Instalação

### Método 1: Instalação Local

1. Clone o repositório e entre no diretório:

```bash
cd 02-coin-change
```

2. Instale as dependências:

```bash
npm install
```

3. Compile o TypeScript:

```bash
npm run build
```

O código compilado estará disponível em `dist/solution.js`.

### Método 2: Docker

Construa a imagem Docker:

```bash
docker build -t coin-change .
```

---

## Execução

### Execução Local

Após instalar as dependências e compilar o código:

1. **Execução manual com entrada JSON:**

```bash
echo '{"coins":[1,2,5],"amount":11}' | node dist/solution.js
```

Saída esperada:

```json
{ "minCoins": 3 }
```

2. **Execução manual com arquivo de entrada:**

```bash
cat input.json | node dist/solution.js
```

3. **Modo interativo (stdin):**

```bash
node dist/solution.js
# Digite o JSON e pressione Enter
{"coins":[1,2,5],"amount":11}
# A saída aparecerá
```

### Execução com Docker

```bash
echo '{"coins":[1,2,5],"amount":11}' | docker run -i coin-change node dist/solution.js
```

Ou usando arquivo:

```bash
cat input.json | docker run -i coin-change node dist/solution.js
```

---

## Testes

### Executar todos os testes

```bash
npm test
```

Este comando irá:

1. Compilar o TypeScript automaticamente.
2. Executar os 17 casos de teste.
3. Exibir "Todos os 17 casos passaram" se tudo estiver correto.

### Casos de teste

A solução inclui **17 casos de teste**:

**Casos oficiais (5):**

1. `[1,2,5]` → 11 = 3 moedas.
2. `[2]` → 3 = impossível (-1).
3. `[1]` → 0 = 0 moedas.
4. `[1,3,4]` → 6 = 2 moedas.
5. `[5,10,25]` → 30 = 2 moedas.

**Casos adicionais (12):**

6. Moedas não ordenadas: `[25,10,5,1]` → 67 = 6 moedas.
7. Valor grande: `[1,5,10,25,50,100]` → 289 = 9 moedas.
8. Caso greedy vs DP: `[1,3,4]` → 6 = 2 moedas.
9. Múltiplas moedas: `[1,2,3,4,5]` → 100 = 20 moedas.
10. Impossível (gap): `[3,5,7]` → 1 = impossível (-1).
11. Impossível (grande): `[10,20,50]` → 5 = impossível (-1).
12. Moeda única: `[42]` → 42 = 1 moeda.
13. Moedas primas: `[2,3,5,7,11]` → 23 = 3 moedas.
14. DP necessário: `[2,5,6,10]` → 13 = 3 moedas.
15. Zero variado: `[1,5,10]` → 0 = 0 moedas.
16. Máximo uso: `[1]` → 1000 = 1000 moedas.
17. Muitas opções: `[1-10]` → 99 = 10 moedas.

---

## Contrato de I/O

### Entrada (stdin)

JSON com dois campos obrigatórios:

```json
{
  "coins": [1, 2, 5],
  "amount": 11
}
```

- `coins`: Array de números positivos representando valores de moedas disponíveis.
- `amount`: Número inteiro não-negativo representando o valor alvo.

### Saída (stdout)

JSON com um único campo:

```json
{
  "minCoins": 3
}
```

- `minCoins`: Número mínimo de moedas necessárias, ou `-1` se impossível formar o valor.

---

## Algoritmo

### Estratégia

A solução utiliza **Programação Dinâmica Bottom-Up**:

1. Cria um array `dp` onde `dp[i]` armazena o número mínimo de moedas para formar o valor `i`.
2. Inicializa `dp[0] = 0` e todos os outros valores com `amount + 1` (marcador de impossível).
3. Para cada valor de 1 até `amount`:
   - Testa todas as moedas disponíveis.
   - Atualiza `dp[i]` com o mínimo entre seu valor atual e `dp[i - coin] + 1`.
4. Retorna `dp[amount]` se possível, ou `-1` se impossível.

### Complexidade

- **Tempo**: O(amount × coins.length).
- **Espaço**: O(amount).

---

## Estrutura do Projeto

```
02-coin-change/
├── solution.ts           # Código fonte TypeScript
├── dist/
│   └── solution.js       # Código compilado JavaScript
├── tsconfig.json         # Configuração TypeScript
├── package.json          # Dependências e scripts npm
├── Dockerfile            # Configuração Docker
├── runner.yml            # Configuração de execução
├── README.md             # Esta documentação
├── PLANNING.md           # Documentação do processo de desenvolvimento
├── .gitignore            # Arquivos ignorados pelo Git
└── tests/
    ├── cases.json        # Casos de teste
    └── harness.js        # Test runner genérico
```

---

## Scripts Disponíveis

### npm run build

Compila o TypeScript para JavaScript:

```bash
npm run build
```

### npm start

Executa a solução compilada (requer `npm run build` primeiro):

```bash
npm start
```

### npm test

Compila e executa todos os testes:

```bash
npm test
```

### npm run dev

Executa o TypeScript diretamente sem compilar (requer ts-node):

```bash
npm run dev
```

---

## Docker

### Construir a imagem

```bash
docker build -t coin-change .
```

### Executar no container

```bash
echo '{"coins":[1,2,5],"amount":11}' | docker run -i coin-change node dist/solution.js
```

### Detalhes da imagem

- **Base**: node:20-alpine (imagem leve ~40MB).
- **Estratégia**: Compila TypeScript na build da imagem.
- **Comando**: `node dist/solution.js`.

---

## Configuração

### runner.yml

Define como o CI executa a solução:

```yaml
command: "node dist/solution.js"
workdir: "."
```

### tsconfig.json

Configuração TypeScript para compilação:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "strict": true
  }
}
```

---

## Troubleshooting

### Erro: "Cannot find module"

Solução: Instale as dependências:

```bash
npm install
```

### Erro: "TypeScript not found"

Solução: Compile o projeto:

```bash
npm run build
```

### Erro: "Docker build failed"

Verifique:

1. Docker está instalado e rodando
2. Você está no diretório correto
3. Todos os arquivos necessários estão presentes

### Testes falhando

Execute os testes em modo verbose para ver qual caso falhou:

```bash
npm test
```

A saída mostrará exatamente qual caso e o que foi esperado vs obtido.

---

## Documentação Adicional

Para entender o processo de desenvolvimento e decisões técnicas:

- **PLANNING.md**: Análise inicial, alternativas consideradas, e processo de implementação.

---

## Desenvolvedor

**João Mansano**  
Desafio de Estágio - Leapy

## Licença

Este projeto foi desenvolvido como parte de um desafio técnico.
