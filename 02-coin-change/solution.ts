interface Input {
  coins: number[];
  amount: number;
}

interface Output {
  minCoins: number;
}

function coinChange(coins: number[], amount: number): number {
  if (amount === 0) {
    return 0;
  }

  const impossible = amount + 1;
  const dp: number[] = new Array(amount + 1).fill(impossible);
  dp[0] = 0;

  for (let i = 1; i <= amount; i++) {
    for (const coin of coins) {
      if (coin <= i && dp[i - coin] !== impossible) {
        dp[i] = Math.min(dp[i], dp[i - coin] + 1);
      }
    }
  }

  return dp[amount] === impossible ? -1 : dp[amount];
}

async function main() {
  const input = await readStdin();

  try {
    const data: Input = JSON.parse(input);
    const minCoins = coinChange(data.coins, data.amount);
    const output: Output = { minCoins };

    console.log(JSON.stringify(output));
  } catch (error) {
    console.error("Ocorreu um erro ao processar a entrada:", error);
    process.exit(1);
  }
}

function readStdin(): Promise<string> {
  return new Promise((resolve) => {
    let data = "";
    process.stdin.setEncoding("utf8");

    process.stdin.on("data", (chunk) => {
      data += chunk;
    });

    process.stdin.on("end", () => {
      resolve(data);
    });
  });
}

main();
