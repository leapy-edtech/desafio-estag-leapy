# Desafio 02 — Coin Change

Como rodar localmente:
- `npm install`
- `echo '{"coins":[1,2,5],"amount":11}' | node index.js`

Testes locais (simple harness):
- `npm test`  (usa tests/harness.js)

Docker:
- `docker build -t coin-change .`
- `echo '\''{"coins":[1,2,5],"amount":11}'\'' | docker run -i coin-change`

Formato de entrada: JSON no stdin `{ "coins": [...], "amount": N }`
Formato de saída: JSON no stdout `{ "minCoins": <número> }` (ou `-1` se impossível)
