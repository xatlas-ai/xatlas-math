"""Only fixed, versioned targets; public input is a tiny proof-body vocabulary."""
from pathlib import Path
import hashlib, json, os, re, subprocess, tempfile

base = Path(__file__).resolve().parents[1]
targets = json.loads((base/'assets/lean-targets.js').read_text(encoding='utf8').removeprefix('const leanTargets=').strip())
words = set('exact decide rfl intro obtain have cases fun apply assumption constructor trivial refine show from lift p hp v hv inc matchAt Eq.trans Eq.symm h y N hy bad true false Nat.lt_succ_self 1'.split())

def source(task, proof):
    if task not in targets or not isinstance(proof,str) or not 0 < len(proof) <= 1500:
        raise ValueError("Invalid target or length")
    proof = proof.strip().replace('\r\n','\n')
    for line in proof.splitlines():
        tokens = re.findall(r'[a-zA-Z0-9_.]+|:=|=>|[ ⟨⟩(),:+={}]',line)
        if ''.join(tokens) != line or any(t not in words and t not in (' ',':=','=>','⟨','⟩','(',')',',',':','+','=','{','}') for t in tokens):
            raise ValueError("Use only the supported proof vocabulary")
    name='atlas'+task[1:]
    return 'import Init\nset_option maxHeartbeats 600000\n'+targets[task]['statement']+'\n  '+proof.replace('\n','\n  ')+'\n#print axioms '+name+'\n'

def check(task,proof,expect=True):
    text = source(task,proof)
    with tempfile.TemporaryDirectory() as wd:
        Path(wd,'Check.lean').write_text(text, encoding='utf8')
        run=subprocess.run(['lean','-j1','Check.lean'],cwd=wd,timeout=25,
                           capture_output=True,text=True,encoding='utf8')
    report = run.stdout+run.stderr
    theorem = "'atlas"+task[1:]+"'"
    verdict = report.strip()
    allowed = {theorem + " does not depend on any axioms", theorem + " depends on axioms: [propext]"}
    passed = run.returncode == 0 and verdict in allowed
    digest=hashlib.sha256(text.encode()).hexdigest()
    print(task,digest,'PASS' if passed else 'NOT ACCEPTED',flush=True)
    print(report[:1800].replace('::','∷'))
    if not expect and (run.returncode == 0 or 'error:' not in report or 'Check.lean:' not in report):
        raise SystemExit('Negative control did not reach elaboration')
    if passed!=expect:
        raise SystemExit('Unexpected Lean verdict')
    if passed:
        with open(os.environ.get('GITHUB_STEP_SUMMARY',os.devnull),'a',encoding='utf8') as out:
            print(f'**{task}** · Lean 4.19.0 · {verdict} · source SHA-256 \x60{digest}\x60  ',file=out)

if __name__=='__main__':
    if os.getenv('GITHUB_EVENT_NAME')=='issues':
        event=json.loads(Path(os.environ['GITHUB_EVENT_PATH']).read_text(encoding='utf8'))['issue']
        task=event['title'].strip().removeprefix('[Lean] ')
        check(task,event['body'] or '')
    else:
        for task,row in targets.items():
            check(task,row['example'])
        check('M054','rfl',False)
        for bad in ['sorry','admit','axiom foo : False','exact by sorry','decide\n#eval 1']:
            try:
                source('M006',bad)
            except ValueError:
                continue
            raise SystemExit('Unsupported input accepted')
