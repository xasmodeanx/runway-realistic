"""Check a local source folder or an exact Git index. Requires Python 3.10+."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import tempfile

ROOT = Path.cwd()
DOCS = ('README AGENTS CONOPS AUDIENCE VOICE CONSTRAINTS REQUIREMENTS ARCHITECTURE '
        'TRACEABILITY VERIFICATION ROADMAP CHANGELOG RELEASE SUSTAINMENT').split()
SUITES = ('rules', 'pets', 'browser', 'book', 'compat')
FIXTURE = 'tests/fixtures/ecfc424.html'
OUTPUT = 'Runway Realistic.html'
CONTROLS = ('tools/baseline.py', '.githooks/pre-commit', '.githooks/pre-merge-commit')
SOURCE = ('pets.js game.js art.js stage.js book.js ui.js build.js style.css').split()
IDENT = r'RR-REQ-\d{3,}'


def require(condition, message):
    if not condition:
        raise SystemExit(message)


def git(*args):
    return subprocess.check_output(['git', *args]).decode('utf8').strip()


def folder_files():
    names = [d + '.md' for d in DOCS] + SOURCE + list(CONTROLS)
    names += [f'tests/{case}.js' for case in SUITES]
    names += [OUTPUT, FIXTURE, 'tests/qa-browser/README.md', 'tests/qa-browser/runway/QA_PLAN.md']
    for name in names:
        path = ROOT / name
        require(path.resolve() == path and path.is_file(), f'Missing or redirected {name}')
        yield name


def read_rows(path, count):
    rows = {}
    for line in path.read_text(encoding='utf8').splitlines():
        if not line.startswith('| RR-'):
            continue
        fields = [i.strip() for i in line.strip('|').split('|')]
        key = fields[0]
        require(re.fullmatch(IDENT, key) and len(fields) == count and all(fields)
                and key not in rows, f'Invalid or duplicate row in {path.name}: {key}')
        rows[key] = fields[1:]
    return rows


def check(base):
    def read(name):
        return (base / name).read_text(encoding='utf8')

    for name in [d + '.md' for d in DOCS] + SOURCE + [
            'tests/qa-browser/README.md', 'tests/qa-browser/runway/QA_PLAN.md',
            *CONTROLS, FIXTURE, OUTPUT]:
        require((base / name).is_file() and read(name).strip(), f'Missing {name}')
    for doc in base.rglob('*.md'):
        for href in re.findall(r'\]\(([^)]+)\)', doc.read_text(encoding='utf8')):
            if not href.startswith(('https://', '#')):
                target = (doc.parent / href.split('#')[0]).resolve()
                require(target.is_relative_to(base) and target.is_file(),
                        f'Broken link in {doc.name}: {href}')
    rules = read_rows(base / 'REQUIREMENTS.md', 4)
    cases = read_rows(base / 'VERIFICATION.md', 5)
    links = read_rows(base / 'TRACEABILITY.md', 6)
    required = {f'RR-REQ-{n:03d}' for n in range(1, 37)}
    require(required <= rules.keys() and rules.keys() == cases.keys() == links.keys(),
            'Requirements, verification and traceability must cover the same IDs')
    design = read('ARCHITECTURE.md')
    refs = re.findall(IDENT, design)
    require(sorted(refs) == sorted(rules), 'Design must assign each ID to one primary section')
    sources, tests = set(), set()
    for key, (section, source, anchor, test, assertion) in links.items():
        require(re.search(r'\bshall\b', rules[key][0]), f'{key} needs a formal requirement')
        scenario = cases[key][0]
        for doc in ('CONOPS', 'AUDIENCE', 'VOICE'):
            require(re.search(r'\b' + re.escape(scenario) + r'\b', read(doc + '.md')),
                    f'{key} missing {scenario} in {doc}')
        segments = design.split('\n## ' + section + '\n')
        require(len(segments) == 2 and key in segments[1].split('\n## ')[0], f'{key} design mismatch')
        for ref, needle, index in ((source, anchor, sources), (test, assertion, tests)):
            match = re.fullmatch(r'\[([^]]+)\]\(\1\)', ref)
            require(match and re.fullmatch(r'`[^`]+`', needle), f'{key} invalid anchor')
            name = match.group(1)
            index.add(name)
            require(needle[1:-1] in read(name), f'{key} stale anchor in {name}')
    actual = {p.relative_to(base).as_posix() for p in base.rglob('*') if p.suffix in ('.js', '.css')}
    require('getItem(key)),saved' in read('tests/compat.js') and
            'tests/compat.js' in read('TRACEABILITY.md'), 'Missing cross-version check')
    tests.add('tests/compat.js')
    require(actual == sources | tests | {'stage.js', 'build.js'}, 'Unmapped source or test')
    require(tests == {f'tests/{case}.js' for case in SUITES}, 'Test inventory mismatch')
    for path in actual:
        require(set(re.findall(IDENT, read(path))) <= rules.keys(), f'Unknown ID in {path}')
    digest = hashlib.sha256((base / FIXTURE).read_bytes()).hexdigest()
    require(digest == 'afb183a8c226f2331c8bfb2859cdfb1fe0375c38b26510f76a62effeba74f9c6',
            'Changed compatibility fixture')
    print(f'{len(rules)} rules linked to scenarios, design, implementation and tests', flush=True)


def verify(base, node):
    check(base)
    env = {k: v for k, v in os.environ.items() if not k.startswith('GIT_')}
    env.pop('NODE_OPTIONS', None)
    node = shutil.which(node)
    require(node, 'Supply Node with --node')
    module = subprocess.check_output(
        [node, '-p', "require.resolve('playwright/package.json')"], env=env, text=True).strip()
    require(json.loads(Path(module).read_text(encoding='utf8'))['version'] == '1.62.1',
            'Use the documented Playwright version')
    env['NODE_PATH'] = str(Path(module).parent.parent)
    artifact = (base / OUTPUT).read_bytes()
    for cmd in ['build.js', *[f'tests/{case}.js' for case in SUITES]]:
        subprocess.run([node, '--unhandled-rejections=strict', cmd], cwd=base, check=True, env=env)
        require(artifact == (base / OUTPUT).read_bytes(), 'Rebuild the standalone file')
    print('Tested HTML SHA-256', hashlib.sha256(artifact).hexdigest())


def identity():
    branch = git('symbolic-ref', '--short', 'HEAD')
    tip = subprocess.run(['git', 'rev-parse', '--verify', '--quiet', 'HEAD'],
                         stdout=subprocess.PIPE, text=True)
    require(tip.returncode in (0, 1), 'Cannot determine branch tip')
    parent = tip.stdout.strip() if tip.returncode == 0 else 'unborn'
    tree = git('write-tree')
    for name in CONTROLS:
        item = git('ls-tree', tree, '--', name).split()
        mode = '100755' if name.startswith('.githooks/') else '100644'
        require(item and item[0] == mode and item[1] == 'blob'
                and not Path(name).is_symlink()
                and git('hash-object', '--no-filters', '--', name) == item[2],
                f'Control missing, wrong mode or different from index: {name}')
    merge = Path(git('rev-parse', '--git-path', 'MERGE_HEAD'))
    parents = merge.read_text(encoding='ascii').splitlines() if merge.exists() else []
    return [branch, parent, parents, tree]


def snapshot(base, tree):
    if tree:
        records = git('ls-tree', '-r', '-z', tree).strip('\0').split('\0')
        for record in records:
            header, name = record.split('\t', 1)
            mode, kind, oid = header.split()
            require(mode in ('100644', '100755') and kind == 'blob', 'Regular files only')
            target = (base / name).resolve()
            require(target.is_relative_to(base), 'Invalid path')
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(subprocess.check_output(['git', 'cat-file', 'blob', oid]))
    else:
        for name in folder_files():
            (base / name).parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(ROOT / name, base / name)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('mode', choices=['check', 'test', 'staged', 'review', 'guard'])
    parser.add_argument('--node', default='node')
    parser.add_argument('--tree')
    parser.add_argument('--note')
    args = parser.parse_args()
    if args.mode in ('check', 'test'):
        with tempfile.TemporaryDirectory() as tmp:
            base = Path(tmp).resolve()
            snapshot(base, None)
            if args.mode == 'test':
                verify(base, args.node)
            else:
                check(base)
        return
    before = identity()
    tree = before[-1]
    path = Path(git('rev-parse', '--git-path', 'baseline-review.json'))
    if args.mode == 'staged':
        path.write_text('{}', encoding='utf8')
        git('diff', '--cached', '--check')
        with tempfile.TemporaryDirectory() as tmp:
            base = Path(tmp).resolve()
            snapshot(base, tree)
            verify(base, args.node)
        require(before == identity(), 'Index or parent changed during verification')
        path.write_text(json.dumps({'tested': before}), encoding='utf8')
        print('Ready for independent baseline review of tree', tree)
        return
    require(path.is_file(), 'Missing staged baseline checks')
    receipt = json.loads(path.read_text(encoding='utf8'))
    require(receipt.get('tested') == before, 'Missing or stale baseline checks')
    if args.mode == 'review':
        require(args.tree == tree and args.note and args.note.strip(),
                'Record the reviewed tree and independent review disposition')
        receipt['review'] = args.note.strip()
        path.write_text(json.dumps(receipt), encoding='utf8')
    require(receipt.get('review') and before == identity(), 'Independent baseline review required')
    print('Baseline review matches', tree)


if __name__ == '__main__':
    main()
