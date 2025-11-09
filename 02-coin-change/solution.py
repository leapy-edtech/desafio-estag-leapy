"""
Solution for the Coin Change problem using dynamic programming.
"""
import json
import sys
from typing import Any


def coin_change(coins: list[int], amount: int) -> int:
    """
    Calculate the minimum number of coins needed to form the value.

    Uses dynamic programming to solve the problem efficiently.
    Returns -1 if it's not possible to form the value with the given coins.

    Args:
        coins: List of available coin denominations.
        amount: Total value to be formed.

    Returns:
        Minimum number of coins needed, or -1 if not possible.
    """
    if amount == 0:
        return 0

    # Remove duplicate coins and sort
    unique_coins = sorted(set(coins))

    # Remove invalid coins (less than or equal to zero)
    unique_coins = [c for c in unique_coins if c > 0]

    if not unique_coins:
        return -1

    # dp[i] represents the minimum coins needed to form value i
    # Initialize with infinity (using amount + 1 as impossible value)
    dp: list[int] = [amount + 1] * (amount + 1)
    dp[0] = 0

    # For each value from 1 to amount
    for current_amount in range(1, amount + 1):
        # Try using each available coin
        for coin in unique_coins:
            if coin <= current_amount:
                # Update minimum if using this coin results in fewer coins
                dp[current_amount] = min(
                    dp[current_amount],
                    dp[current_amount - coin] + 1
                )

    # If it was not possible to form the value, return -1
    if dp[amount] > amount:
        return -1

    return dp[amount]


def parse_input() -> dict[str, Any]:
    """
    Read and parse JSON input from stdin.

    Returns:
        Dictionary with 'coins' and 'amount' keys.

    Raises:
        ValueError: If input is not valid JSON or does not contain
                   the required keys.
    """
    try:
        input_data = json.load(sys.stdin)
    except json.JSONDecodeError as e:
        raise ValueError(f"Invalid JSON input: {e}") from e

    if "coins" not in input_data or "amount" not in input_data:
        raise ValueError(
            "Input must contain 'coins' and 'amount' keys"
        )

    return input_data


def main() -> None:
    """
    Main function that processes input and produces output.

    Reads JSON from stdin, calculates minimum coins and writes the result
    as JSON to stdout.
    """
    try:
        input_data = parse_input()
        coins = input_data["coins"]
        amount = input_data["amount"]

        # Type validation
        if not isinstance(coins, list):
            raise ValueError("'coins' must be a list")
        if not isinstance(amount, (int, float)):
            raise ValueError("'amount' must be a number")

        # Convert amount to int
        amount = int(amount)

        # Value validation
        if amount < 0:
            raise ValueError("'amount' cannot be negative")

        min_coins = coin_change(coins, amount)
        result = {"minCoins": min_coins}

        print(json.dumps(result))

    except ValueError as e:
        print(json.dumps({"error": str(e)}), file=sys.stderr)
        sys.exit(1)
    except Exception as e:
        print(
            json.dumps({"error": f"Unexpected error: {str(e)}"}),
            file=sys.stderr
        )
        sys.exit(1)


if __name__ == "__main__":
    main()

