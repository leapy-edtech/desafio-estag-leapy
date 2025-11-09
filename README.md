# Desafio 02 — Coin Change

Solução implementada em Python para o problema de Coin Change usando programação dinâmica.

## Descrição

Esta solução encontra o número mínimo de moedas necessárias para formar um valor específico, dado um conjunto de denominações de moedas disponíveis. O algoritmo utiliza programação dinâmica para resolver o problema de forma eficiente.

## Contrato de I/O

- **Entrada (stdin)**: JSON `{ "coins": number[], "amount": number }`
- **Saída (stdout)**: JSON `{ "minCoins": number }`

### Exemplo

**Entrada:**
```json
{ "coins": [1, 2, 5], "amount": 11 }
```

**Saída:**
```json
{ "minCoins": 3 }
```

## Requisitos

- Python 3.11 ou superior
- Node.js e npm (para executar os testes oficiais)
- Docker (opcional, para execução via container)

## Setup

### 1. Instalar dependências Python

Para executar os testes unitários, instale as dependências:

```bash
pip install -r requirements.txt
```

### 2. Instalar dependências Node.js

Para executar os testes oficiais:

```bash
npm install
```

## Execução

### Execução Local

A solução lê JSON do stdin e escreve JSON no stdout:

```bash
echo '{"coins": [1, 2, 5], "amount": 11}' | python solution.py
```

**Saída esperada:**
```json
{"minCoins": 3}
```

### Execução via Docker

1. **Construir a imagem Docker:**
```bash
docker build -t coin-change .
```

2. **Executar o container:**
```bash
echo '{"coins": [1, 2, 5], "amount": 11}' | docker run -i coin-change
```

## Testes

### Testes Oficiais (Harness)

Os testes oficiais validam o contrato de I/O:

```bash
npm test
```

### Testes Unitários (pytest)

Os testes unitários cobrem diversos cenários e casos extremos:

```bash
pytest test_solution.py -v
```

Ou usando Python diretamente:

```bash
python -m pytest test_solution.py -v
```

**Nota:** No CI (GitHub Actions) os testes serão executados automaticamente ao abrir o PR.

## Estrutura do Projeto

```
02-coin-change/
├── solution.py          # Implementação do algoritmo
├── test_solution.py     # Testes unitários (27 casos)
├── Dockerfile           # Containerização da solução
├── runner.yml           # Configuração do comando de execução
├── requirements.txt     # Dependências Python
├── package.json         # Dependências Node.js
└── tests/
    ├── cases.json       # Casos de teste oficiais
    └── harness.js       # Test runner genérico
```

## Algoritmo

A solução utiliza programação dinâmica:

- **Complexidade temporal**: O(n × m), onde n é o valor e m é o número de moedas
- **Complexidade espacial**: O(n)

O algoritmo preenche uma tabela `dp` onde `dp[i]` representa o número mínimo de moedas necessárias para formar o valor `i`. Para cada valor de 1 até `amount`, o algoritmo tenta usar cada moeda disponível e atualiza o mínimo quando encontra uma solução melhor.

## Exemplos de Uso

### Exemplo 1: Caso básico
```bash
echo '{"coins": [1, 2, 5], "amount": 11}' | python solution.py
# Saída: {"minCoins": 3}
```

### Exemplo 2: Caso impossível
```bash
echo '{"coins": [2], "amount": 3}' | python solution.py
# Saída: {"minCoins": -1}
```

### Exemplo 3: Valor zero
```bash
echo '{"coins": [1], "amount": 0}' | python solution.py
# Saída: {"minCoins": 0}
```

## Observações

- A solução segue o contrato de I/O estritamente conforme descrito
- O `Dockerfile` constrói uma imagem capaz de executar o comando definido em `runner.yml`
- Todos os testes oficiais e unitários passam com sucesso
- O código segue as melhores práticas Python (PEP 8, type hints, docstrings)
