"""
Unit tests for the Coin Change solution.

Tests cover various scenarios including edge cases, invalid inputs,
and the official test cases from the challenge.
"""
import json
import subprocess
import sys
from pathlib import Path

import pytest

from solution import coin_change


class TestCoinChange:
    """Test cases for the coin_change function."""

    def test_basic_case(self) -> None:
        """Test basic coin change scenario."""
        coins = [1, 2, 5]
        amount = 11
        assert coin_change(coins, amount) == 3

    def test_impossible_case(self) -> None:
        """Test case where it's impossible to form the amount."""
        coins = [2]
        amount = 3
        assert coin_change(coins, amount) == -1

    def test_zero_amount(self) -> None:
        """Test case with zero amount."""
        coins = [1]
        amount = 0
        assert coin_change(coins, amount) == 0

    def test_single_coin_exact_match(self) -> None:
        """Test case with single coin that exactly matches amount."""
        coins = [5]
        amount = 5
        assert coin_change(coins, amount) == 1

    def test_multiple_coins_optimal(self) -> None:
        """Test case requiring multiple coins for optimal solution."""
        coins = [1, 3, 4]
        amount = 6
        assert coin_change(coins, amount) == 2

    def test_larger_denominations(self) -> None:
        """Test case with larger coin denominations."""
        coins = [5, 10, 25]
        amount = 30
        assert coin_change(coins, amount) == 2

    def test_unsorted_coins(self) -> None:
        """Test that unsorted coins work correctly."""
        coins = [5, 1, 2]
        amount = 11
        assert coin_change(coins, amount) == 3

    def test_duplicate_coins(self) -> None:
        """Test that duplicate coins are handled correctly."""
        coins = [1, 1, 2, 2, 5, 5]
        amount = 11
        assert coin_change(coins, amount) == 3

    def test_single_coin_multiple_times(self) -> None:
        """Test using same coin multiple times."""
        coins = [1]
        amount = 5
        assert coin_change(coins, amount) == 5

    def test_no_valid_coins(self) -> None:
        """Test with no valid coins (all zero or negative)."""
        coins = [0, -1, -2]
        amount = 5
        assert coin_change(coins, amount) == -1

    def test_negative_coins_filtered(self) -> None:
        """Test that negative coins are filtered out."""
        coins = [-1, 1, 2, 5]
        amount = 11
        assert coin_change(coins, amount) == 3

    def test_zero_coins_filtered(self) -> None:
        """Test that zero coins are filtered out."""
        coins = [0, 1, 2, 5]
        amount = 11
        assert coin_change(coins, amount) == 3

    def test_large_amount(self) -> None:
        """Test with a larger amount."""
        coins = [1, 5, 10, 25]
        amount = 100
        assert coin_change(coins, amount) == 4

    def test_greedy_fails_case(self) -> None:
        """Test case where greedy algorithm would fail."""
        coins = [1, 3, 4]
        amount = 6
        # Greedy would choose: 4 + 1 + 1 = 3 coins
        # Optimal: 3 + 3 = 2 coins
        assert coin_change(coins, amount) == 2

    def test_coins_larger_than_amount(self) -> None:
        """Test case where all coins are larger than the amount."""
        coins = [10, 20, 50]
        amount = 5
        assert coin_change(coins, amount) == -1

    def test_only_one_coin_denomination(self) -> None:
        """Test case with only one type of coin available."""
        coins = [7]
        amount = 21
        assert coin_change(coins, amount) == 3

    def test_amount_equals_one(self) -> None:
        """Test case with amount equal to 1."""
        coins = [1, 5, 10]
        amount = 1
        assert coin_change(coins, amount) == 1

    def test_coins_sum_to_amount(self) -> None:
        """Test case where coins sum exactly to the amount."""
        coins = [1, 2, 3, 4]
        amount = 10
        assert coin_change(coins, amount) == 3

    def test_descending_order_coins(self) -> None:
        """Test case with coins in descending order."""
        coins = [25, 10, 5, 1]
        amount = 67
        assert coin_change(coins, amount) == 6

    def test_odd_amount_odd_coins(self) -> None:
        """Test case with odd amount and only odd coins."""
        coins = [3, 5, 7]
        amount = 11
        assert coin_change(coins, amount) == 3

    def test_even_amount_mixed_coins(self) -> None:
        """Test case with even amount and mixed coin denominations."""
        coins = [2, 3, 5]
        amount = 8
        assert coin_change(coins, amount) == 2

    def test_minimum_coins_required(self) -> None:
        """Test case requiring minimum number of coins."""
        coins = [1, 2, 5, 10]
        amount = 18
        assert coin_change(coins, amount) == 4

    def test_all_coins_needed(self) -> None:
        """Test case where all available coins are needed."""
        coins = [1, 3, 5]
        amount = 9
        assert coin_change(coins, amount) == 3


class TestOfficialCases:
    """Test cases from the official test suite."""

    @pytest.fixture
    def official_cases(self) -> list[dict]:
        """Load official test cases from JSON file."""
        cases_path = Path(__file__).parent / "tests" / "cases.json"
        with open(cases_path, "r", encoding="utf-8") as f:
            return json.load(f)

    def test_all_official_cases(self, official_cases: list[dict]) -> None:
        """Test all official test cases."""
        for case in official_cases:
            coins = case["input"]["coins"]
            amount = case["input"]["amount"]
            expected = case["output"]["minCoins"]
            result = coin_change(coins, amount)
            assert result == expected, (
                f"Failed for coins={coins}, amount={amount}. "
                f"Expected {expected}, got {result}"
            )


class TestCLI:
    """Test the command-line interface."""

    def test_cli_basic_case(self) -> None:
        """Test CLI with basic input."""
        input_data = {"coins": [1, 2, 5], "amount": 11}
        result = self._run_cli(input_data)
        assert result == {"minCoins": 3}

    def test_cli_impossible_case(self) -> None:
        """Test CLI with impossible case."""
        input_data = {"coins": [2], "amount": 3}
        result = self._run_cli(input_data)
        assert result == {"minCoins": -1}

    def test_cli_zero_amount(self) -> None:
        """Test CLI with zero amount."""
        input_data = {"coins": [1], "amount": 0}
        result = self._run_cli(input_data)
        assert result == {"minCoins": 0}

    def _run_cli(self, input_data: dict) -> dict:
        """Helper method to run CLI and get output."""
        solution_path = Path(__file__).parent / "solution.py"
        process = subprocess.run(
            [sys.executable, str(solution_path)],
            input=json.dumps(input_data),
            capture_output=True,
            text=True,
            check=True,
        )
        return json.loads(process.stdout.strip())

