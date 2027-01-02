# Verify the private release build without modifying the signed archive.
import json,tarfile,subprocess
from pathlib import Path
root=Path(__file__).parent
subprocess.run(['node','--input-type=module','-e',"import {verifyInstallation} from './integrity.mjs';verifyInstallation()"],cwd=root,check=True)
files=set(json.loads((root/'package.json').read_bytes())['files'])|{'package.json'}
with tarfile.open(root/'math-atlas.tgz') as tg:
    for member in tg:
        assert member.isfile() and member.name.startswith('package/')
        name=member.name[8:]
        files.remove(name)
        assert tg.extractfile(member).read()==(root/name).read_bytes()
assert not files
