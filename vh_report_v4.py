"""Publish compact v4 results without request payloads or credentials."""
import json
import sys
from pathlib import Path

root = Path(__file__).resolve().parent
run = Path(sys.argv[1])
manifest = json.loads((run / 'manifest.json').read_text())
summary = json.loads((run / 'summary.json').read_text())
assert summary['completed_calls'] == summary['planned_calls'] == 12
trials = []
for index, job in enumerate(manifest['jobs']):
    folder = run / str(index)
    result = json.loads((folder / 'result.json').read_text())
    message = json.loads((folder / 'response.json').read_text())['choices'][0]['message']
    trials.append(dict(index=index, **job, usage=result.get('usage'), seconds=result.get('seconds'),
                       finish_reason=result.get('finish_reason'), raw_reply=message.get('content'),
                       reasoning=message.get('reasoning_content'),
                       parsed=json.loads((folder / 'parsed.json').read_text())))
data = dict(version=manifest['version'], model=manifest['model'], endpoint=manifest['endpoint'],
            temperature=manifest['temperature'], max_tokens=manifest['max_tokens'],
            web_search=manifest['web_search'], rounds=manifest['rounds'], seed=manifest['seed'],
            image_hashes=manifest['image_hashes'], prompt=manifest['prompt'], items=manifest['items'],
            script_sha256=manifest['script_sha256'], trials=trials, summary=summary.copy())
data['summary'].pop('run', None)
variable = 'vhV4DeepSeek' if manifest['model'].startswith('deepseek') else 'vhV4Qwen'
out = root / ('vh-v4-deepseek-data.js' if variable == 'vhV4DeepSeek' else 'vh-v4-qwen-data.js')
out.write_text('window.' + variable + ' = ' + json.dumps(data, ensure_ascii=False) + ';\n')
print(out.name)
