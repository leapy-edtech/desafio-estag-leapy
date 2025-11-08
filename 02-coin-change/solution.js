// solution.js
const fs = require('fs');
const coinChange = require('./src/coinChange');

// Lê entrada JSON do stdin
const input = JSON.parse(fs.readFileSync(0, 'utf-8'));
const { coins, amount } = input;

// Calcula resultado
const minCoins = coinChange(coins, amount);

// Retorna saída JSON conforme contrato
console.log(JSON.stringify({ minCoins }));
