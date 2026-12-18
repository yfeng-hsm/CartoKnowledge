"""Visual hierarchy prompt using the exact check text in the knowledge graph."""
import json
import os
import re
import sys

import vh_evaluate as core


def graph_checks():
    html = (core.ROOT / 'rule-knowledge-graph.html').read_text(encoding='utf-8')
    block = html.split('hierarchy.checks=[', 1)[1].split('].map(', 1)[0]
    fields = ('id', 'name', 'statement', 'applies', 'cues', 'pass', 'fail', 'na', 'unknown', 'note')
    checks = []
    for line in block.splitlines():
        if not line.lstrip().startswith("{id:'VH-"):
            continue
        values = {key: re.search(r"\b" + key + r":'([^']*)'", line).group(1) for key in fields}
        checks.append(values)
    if [c['id'] for c in checks] != [f'VH-0{i}' for i in range(1, 6)]:
        raise ValueError('Expected exactly VH-01 through VH-05')
    return checks


CHECKS = graph_checks()
core.VERSION = 'v4-graph-original'
core.ITEMS = [(c['id'], c['name'], '\n'.join(f'{k.upper()}: {c[k]}' for k in
              ('statement', 'applies', 'cues', 'pass', 'fail', 'na', 'unknown', 'note'))) for c in CHECKS]
core.PROMPT = """Evaluate the attached map image using the five visual hierarchy checks below. Use visible evidence. Do not use web search or outside map metadata. Source support is not a separate vote.

Inspect the entire image carefully, including dense areas, labels, basemap, page elements and overlays where applicable. Identify the map type and main subject, distinguishing stated from inferred purpose. For each check apply its own applicability and decision criteria. Look for counterevidence as carefully as supporting evidence. Report every visible issue relevant to the check, naming the feature, location and effect. When the FAIL condition is met, return FAIL even if other parts of the map work well. Do not dismiss a problem simply because the feature remains visible. Do not invent defects or fail a check for an unrelated issue. Use NA when the trigger is absent and UNKNOWN when evidence is insufficient. Do not convert NA or UNKNOWN to PASS. For PASS, cite positive visible evidence.

Checks:
{items}

Return one JSON object only with map_description, map_type (thematic/reference/uncertain), main_subject (text or null), subject_basis (stated/inferred/uncertain), and checks (exactly five objects with id, status, evidence, reason). No global verdict."""

if __name__ == '__main__':
    prompt = core.PROMPT.format(items='\n'.join(f'{i} {n}: {r}' for i, n, r in core.ITEMS))
    if '--export' in sys.argv:
        (core.ROOT / 'vh-graph-prompt.js').write_text(
            'window.vhGraphPrompt = ' + json.dumps(prompt, ensure_ascii=False) + ';\n', encoding='utf-8')
    elif len(sys.argv) > 1 and sys.argv[1] in ('qwen', 'deepseek'):
        model = sys.argv.pop(1)
        core.ORDER_FROM = os.environ.get('VH_ORDER_FROM')
        core.IMAGES = [core.ROOT / 'pic_vh' / n for n in ('navigation.png', 'simple.png', 'building.png', 'compare.png')]
        core.VERSION = 'v4-graph-original'
        if model == 'qwen':
            core.MODEL = 'qwen4:latest'
        else:
            core.MODEL = 'deepseek-v4.1-flash'
            core.URL = 'https://ki-chat.uni-mainz.de/api/chat/completions'
            core.KEY_LABEL = 'JGU key: '
            core.MAX_TOKENS = 16384
            core.INCLUDE_TOOLS = False
        core.main()
    else:
        print(prompt)
