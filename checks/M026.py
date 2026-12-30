"""Finite checks for M026. Python 3.10+, no packages required."""
from itertools import product


def by_rows(n):
    """Count injective choices one row at a time."""
    counts = {0: 1}
    for i in range(n):
        nxt = {}
        for mask, ways in counts.items():
            for shift in (0, 1, 3):
                bit = 1 << ((i + shift) % n)
                if not (mask & bit):
                    nxt[mask | bit] = nxt.get(mask | bit, 0) + ways
        counts = nxt
    return counts[(1 << n) - 1]


def by_inclusion_exclusion(n):
    """Ryser formula, summing signed row products over subsets of columns."""
    total = 0
    for c in product((0, 1), repeat=n):
        row_product = 1
        for i in range(n):
            row_product *= c[i] + c[(i+1) % n] + c[(i+3) % n]
        total += (-1) ** (n - sum(c)) * row_product
    return total


if __name__ == "__main__":
    # R_n, table after Theorem 1.1, https://arxiv.org/pdf/2612.45270v1
    for n, table in enumerate((24, 33, 45, 65, 91, 129, 185, 264, 379), start=7):
        dp, ryser = by_rows(n), by_inclusion_exclusion(n)
        print(n, dp, ryser, table)
        if dp != table or ryser != table:
            raise ValueError(f"Mismatch at n={n}")
