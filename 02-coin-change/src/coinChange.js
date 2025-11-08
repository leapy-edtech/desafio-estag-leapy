/**
 * Coin Change — Gabriel S. Nascimento
 * Retorna o menor número de moedas necessário para formar o valor 'amount'.
 * Se não for possível, retorna -1.
 * 
 * Exemplo:
 *  coins = [1, 2, 5], amount = 11 -> retorna 3 (5 + 5 + 1)
 * 
 * Complexidade:
 *  Tempo: O(n * amount)
 *  Espaço: O(amount)
 */

function coinChange(coins, amount) {
  if (!Array.isArray(coins) || coins.length === 0) return -1;
  if (amount === 0) return 0;

  const INF = amount + 1;
  const dp = new Array(amount + 1).fill(INF);
  dp[0] = 0;

  for (let coin of coins) {
    for (let x = coin; x <= amount; x++) {
      // Atualiza o número mínimo de moedas para cada valor
      dp[x] = Math.min(dp[x], dp[x - coin] + 1);
    }
  }

  return dp[amount] > amount ? -1 : dp[amount];
}

module.exports = coinChange;