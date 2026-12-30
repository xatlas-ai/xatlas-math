"""Refresh the static MCP download after catalog or server changes."""
import tarfile
from pathlib import Path

base = Path(__file__).parent
with tarfile.open(base / "math-atlas.tgz", "w:gz") as bundle:
    for name in ("package.json", "mcp.cjs", "sessions.cjs", "assets/catalog.js", "assets/relay.js", "assets/langlands.js", "assets/research.js", "assets/teams.js", "assets/policy.js", "LICENSE"):
        entry = tarfile.TarInfo("package/" + name)
        entry.mode = 0o755 if name == "mcp.cjs" else 0o644
        entry.size = (base / name).stat().st_size
        with (base / name).open("rb") as src:
            bundle.addfile(entry, src)
