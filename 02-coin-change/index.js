// index.js - solução Coin Change (lê JSON da stdin e escreve JSON na stdout)

let input = '';

process.stdin.on("data", chunk => {
  input += chunk;
});

process.stdin.on("end", () => {
  try {
    const parsed = JSON.parse(input);
    const coins = parsed.coins;
    const amount = parsed.amount;
    const result = coinChange(coins, amount);
    console.log(JSON.stringify({ minCoins: result }));
  } catch (e) {
    // em caso de entrada inválida, devolve -1
    console.log(JSON.stringify({ minCoins: -1 }));
  }
});

function coinChange(coins, amount) {
  if (!Array.isArray(coins) || typeof amount !== 'number' || amount < 0) return -1;
  const dp = Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let coin of coins) {
    for (let i = coin; i <= amount; i++) {
      dp[i] = Math.min(dp[i], dp[i - coin] + 1);
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}