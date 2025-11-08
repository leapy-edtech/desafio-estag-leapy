# Desafio 02 — Coin Change

# Implementação — Gabriel S. Nascimento

## Descrição da Solução

A solução foi implementada em **Node.js**, utilizando o paradigma de **programação dinâmica (bottom-up)**.  
O algoritmo calcula o menor número de moedas necessárias para formar o valor alvo (`amount`), retornando `-1` caso seja impossível.

**Pseudocódigo:**
```
dp[0] = 0
para cada moeda em coins:
    para x de moeda até amount:
        dp[x] = min(dp[x], dp[x - moeda] + 1)
retorna dp[amount] se possível, senão -1
```

**Complexidade:**
- Tempo: O(n * amount)  
- Espaço: O(amount)


## Estrutura do Projeto

```
02-coin-change/
├── src/
│   └── coinChange.js          # Implementação da lógica DP
├── tests/
│   ├── cases.json             # Casos de teste fornecidos pelo desafio
│   ├── harness.js             # Runner de testes do CI
├── Dockerfile                 # Imagem Docker para execução no CI
├── package.json               # Dependências e scripts de teste
├── runner.yml                 # Configuração do comando de execução
├── solution.js                # Script principal (stdin → stdout)
└── README.md                  # Documentação (este arquivo)
```


## Como Executar a Solução

### 1. Executar localmente (sem Docker)
```bash
echo '{ "coins": [1,2,5], "amount": 11 }' | node solution.js
# Saída esperada:
# {"minCoins":3}
```

Ou usando um arquivo:
```bash
type input.json | node solution.js
```
Conteúdo do `input.json`:
```json
{ "coins": [1,2,5], "amount": 11 }
```


### 2. Executar via Docker (recomendado)
**Construir a imagem:**
```bash
docker build -t coin-change .
```

**Executar o container:**
```bash
echo '{ "coins": [1,2,5], "amount": 11 }' | docker run -i --rm coin-change
```

**Saída esperada:**
```json
{"minCoins":3}
```


## Dockerfile

```dockerfile
FROM node:18

WORKDIR /app
COPY . .
RUN npm install

CMD ["node", "solution.js"]
```

Este `Dockerfile` cria uma imagem leve e compatível com o `runner.yml`, garantindo que o container execute o comando:
```bash
node solution.js
```


## Decisões Técnicas

- **Abordagem:** Programação dinâmica bottom-up para garantir corretude.  
- **Formato I/O:** Entrada e saída JSON via stdin/stdout conforme contrato oficial.  
- **Docker:** Configurado para execução direta com o comando `node solution.js`.  
- **Testes:** Validado manualmente com Node e Docker antes do envio do PR.  
- **Trade-offs:** Simplicidade e robustez priorizadas; poderia ser otimizado em memória para valores muito altos.


## Testes de Validação

| coins         | amount | saída esperada |
|----------------|--------|----------------|
| [1,2,5]        | 11     | 3              |
| [2]            | 3      | -1             |
| [1]            | 0      | 0              |
| [1,5,10,25]    | 100    | 4              |


## Autor

**Gabriel S. Nascimento**  
Estudante de Engenharia de Software — Inteli  
GitHub: [github.com/gabrielsnascimento](https://github.com/gabrielsnascimento)
