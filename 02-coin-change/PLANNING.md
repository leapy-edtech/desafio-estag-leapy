# Planejamento e Desenvolvimento da Solução

## Objetivo

Resolver o problema de **Coin Change** (Troco com Moedas), encontrando o número mínimo de moedas necessárias para formar um determinado valor.

## Análise Inicial

### Entendendo o Problema

1. **Entrada**: Array de valores de moedas disponíveis + valor alvo
2. **Saída**: Número mínimo de moedas OU -1 se impossível
3. **Exemplo**: `coins=[1,2,5], amount=11` → Resultado: `3` (5+5+1)

### Requisitos Técnicos Identificados

- Linguagem livre (escolhi TypeScript devido à familiaridade com JS puro).
- Dockerfile para containerização.
- runner.yml descrevendo execução via CLI.
- Contrato I/O: stdin/stdout JSON.
- Testes via harness.js.
- CI automático no GitHub Actions.

## Processo de Pensamento

### Fase 1: Análise do Algoritmo

**Problema**: Coin Change é semelhante a Fibonnaci, problema clássico de 1-D Dynamic Programming.

**Alternativas consideradas**:

1. **Abordagem de Maior Coin (conhecida como _Greedy_)**

   - Seleciona sempre a maior moeda e trabalha com o resto de amount/maiorCoin.
   - Falha em casos como `[1,3,4]` → `6`, pois retornar 3 moedas e o ideal é 2 moedas.

2. **Abordagem com HashMap**

   - O uso de HashMap pode ser útil para vários problemas, porém há alto consumo de memória quando comparado à simples arrays. Logo, se tornou uma última opção.

3. **Programação Dinâmica (Bottom-Up) ou (Top-Down)**
   - Subproblemas menores → Solução maior
   - Garante solução ótima.
   - Complexidade: O(amount × coins.length)

**Decisão**: Implementar DP bottom-up para garantir otimalidade e eficiência quando comparado ao (Top-Down, que possui uso de recursividade e pode estourar a pilha caso houvesse valores de _amount_ muito grandes).

## Plano de Execução

### 1. Setup Inicial

```bash
# Criar estrutura básica
- tsconfig.json (configuração TypeScript)
- package.json (dependências)
- .gitignore (node_modules, dist/)
```

**Arquivos criados**:

- `tsconfig.json`: Configuração para compilar TS → JS
- `package.json`: Scripts (build, test, start) + devDependencies
- `.gitignore`: Ignorar artefatos de build

### 2. Implementação do Algoritmo

**Estrutura da solução**:

```typescript
interface Input { coins: number[], amount: number }
interface Output { minCoins: number }

// Função principal
function coinChange(coins, amount): number
  - Caso base: amount === 0 → return 0.
  - Criar array dp[amount+1] (inicia em 0).
  - Preencher dp usando subproblemas.
  - Retornar dp[amount] (sucesso) ou -1 (falha).

// Funções auxiliares
function main(): void
  - Ler stdin.
  - Parsear JSON.
  - Executar algoritmo.
  - Imprimir JSON no stdout.

function readStdin(): Promise<string>
  - Capturar dados do stdin.
  - Retornar string completa.
```

**Decisões de implementação**:

1. **Inicialização de `dp`**: Usar `amount + 1` (caso impossível) ao invés de `Infinity`

   - Motivo: Evita comparações com Infinity, o que garante eficiência.

2. **Tipos TypeScript**: Interfaces explícitas
   - Motivo: Type safety e documentação

### 3. Testes

**Estratégia de teste**:

1. **Testes oficiais** (5 casos fornecidos):

   - Casos básicos.
   - Casos impossíveis.
   - Casos com greedy falhando.

2. **Testes adicionais** (12 casos criados):
   - Edge cases (zero, moeda única).
   - Casos impossíveis variados.
   - Casos de stress (valor grande, muitas opções).
   - Casos que comprovam necessidade de DP.

**Total**: 17 casos de teste abrangentes

### 4. Containerização (Dockerfile)

**Estratégia**:

```dockerfile
FROM node:20-alpine          # Base leve
WORKDIR /app
COPY package*.json ./        # Dependências primeiro (cache layer)
COPY tsconfig.json ./
RUN npm install              # Instalar deps
COPY solution.ts ./
RUN npx tsc                  # Compilar
CMD ["node", "dist/solution.js"]
```

**Decisões**:

- **Alpine**: Imagem menor (~40MB vs ~100MB).
- **Multi-stage não necessário**: Apenas one stage para simplificar.
- **Cache de layers**: package.json antes do código para cache eficiente

### 5. Configuração de Execução

**runner.yml**:

```yaml
command: "node dist/solution.js"
workdir: "."
```

**Decisão**: Compilar antes de executar (JS compilado é mais rápido que ts-node).

### 6. Validação

**Checklist final**:

- Todos os 5 casos oficiais passam.
- Todos os 12 casos adicionais passam.
- Dockerfile constrói sem erros.
- Execução manual funciona (echo | docker run).
- CI será executado automaticamente.

## Aprendizados com o problema

### Por que Programação Dinâmica?

Apesar de **Greedy** costumar ser o primeiro pensamento, esta abordagem nos leva à falhas, como no exemplo abaixo:

- `[1,3,4]` → `6`: Greedy daria 3, ótimo é 2.
- `[2,5,6,10]` → `13`: Greedy daria 4, ótimo é 3.

Por isso, **DP** costuma ser a solução mais almejada em programação competitiva. Abaixo, há motivos para isto:

- Sempre encontra solução ótima.
- Complexidade aceitável.
- Subproblemas reutilizáveis.

### Adição de Testes Extras

- Identifiquei casos onde DP difere de greedy
- Incluí testes de stress (valores grandes)
- Cobri edge cases (zero, impossíveis, moeda única)

## Referências

- **Algoritmo**: LeetCode Coin Change problem e https://youtu.be/NNcN5X1wsaw.
- **IA**: Gemini para aprendizado e comparação entre possíveis soluções.
- **Validação**: Testes manuais + harness.js.

---
