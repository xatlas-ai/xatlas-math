"""Offline input audit only. Usage: python checks/M047.py /path/to/gln
Use https://github.com/constantterm/gln/tree/2e2c0bfdd88ec0fd0bc137d3b503558aeb2d7474
Reference SHA-256: https://math.mit.edu/~drew/gln/ (2026-12-29 15:31 UTC).
Use raw files with LF endings. Never imports or builds third-party Lean code.
"""
from pathlib import Path
import hashlib, json, re, sys

root = Path(sys.argv[1] if len(sys.argv) == 2 else ".")
def read(name, digest):
    raw = (root / name).read_bytes()
    if hashlib.sha256(raw).hexdigest() != digest:
        sys.exit("Snapshot mismatch: " + name)
    return raw.decode("utf-8")

text = read("Challenge.lean", "7192667d9446d5714487fb3907e57df3184e74b949f0810ab0477fc7f0b54e1d")
config = json.loads(read("comparator.json", "ed38cb3f4b485b1110c11b77529d609d00f75b31283bc1e75ced2452e8e7b18e"))
names = config["theorem_names"]
main = [n for n in names if n.startswith("Results.")]
# Only a source index for this exact snapshot, not a general Lean parser.
inside = False
index = {}
for n, line in enumerate(text.splitlines(), 1):
    if line in ("namespace Results", "end Results"):
        inside = line == "namespace Results"
    m = re.match(r"^theorem (\w+)\s*:", line)
    if inside and m:
        index["Results." + m[1]] = n
if len(set(names)) != len(names) or set(index) != set(main):
    sys.exit("Unexpected declaration inventory")
print(json.dumps(dict(lines=len(text.splitlines()), targets=len(names), primary=len(main),
    auxiliary=len(names)-len(main), permitted=config["permitted_axioms"],
    challenge=config["challenge_module"], solution=config["solution_module"], source_lines=index), indent=2))
print("Input identity and name inventory only. No builds, proof checks or mathematical equivalence checks.")
