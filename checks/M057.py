"""A121571 regression fixture: exact small prefixes only. Python 3.10+."""
from itertools import combinations
from math import isqrt

def powers(limit):
    for p in range(2, isqrt(isqrt(limit)) + 1):
        if all(p % d for d in range(2, isqrt(p)+1)):
            yield p**4

def prefixes(limit):
    values = list(powers(limit))
    bits = 1  # the empty set
    mask = (1 << (limit + 1)) - 1
    for v in values:
        bits = (bits | (bits << v)) & mask
    sums = {sum(c) for n in range(len(values)+1) for c in combinations(values, n)}
    brute = {s for s in sums if s <= limit}
    if len(brute) != bits.bit_count() or any(not (bits >> s) & 1 for s in brute):
        raise ValueError("prefix mismatch")
    return limit + 1 - len(brute)

if __name__ == "__main__":
    for bound in (15, 16, 32, 81, 97, 1000, 10_000, 100_000, 1_000_000):
        print(bound, prefixes(bound))
