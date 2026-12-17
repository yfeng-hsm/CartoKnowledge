"""Export the compact, public visual-hierarchy run data without image payloads or keys."""

import json
import sys
from pathlib import Path


ROOT = Path(__file__).resolve().parent
run = Path(sys.argv[1]) if len(sys.argv) > 1 else sorted((ROOT / "runs").glob("vh_qwen4_*"))[-1]
version = sys.argv[2] if len(sys.argv) > 2 else "v3"
manifest = json.loads((run / "manifest.json").read_text())
summary = json.loads((run / "summary.json").read_text())
trials = []
for index, job in enumerate(manifest["jobs"]):
    folder = run / str(index)
    result = json.loads((folder / "result.json").read_text())
    response = json.loads((folder / "response.json").read_text())
    parsed = json.loads((folder / "parsed.json").read_text())
    trials.append({
        "index": index, "round": job["round"], "image": job["image"],
        "usage": result.get("usage"), "seconds": result.get("seconds"),
        "finish_reason": result.get("finish_reason"),
        "raw_reply": response["choices"][0]["message"].get("content"),
        "parsed": parsed,
    })
data = {
    "version": version, "model": manifest["model"], "endpoint": manifest["endpoint"],
    "temperature": manifest["temperature"], "max_tokens": manifest["max_tokens"],
    "web_search": manifest["web_search"], "rounds": manifest["rounds"],
    "seed": manifest["seed"], "image_hashes": manifest["image_hashes"],
    "prompt": manifest["prompt"], "items": manifest["items"],
    "script_sha256": manifest["script_sha256"], "trials": trials,
    "summary": {"completed_calls": summary["completed_calls"],
                "planned_calls": summary["planned_calls"],
                "usage_total": {"input_tokens": summary["usage_total"].get("input_tokens", summary["usage_total"].get("prompt_tokens")),
                                "output_tokens": summary["usage_total"].get("output_tokens", summary["usage_total"].get("completion_tokens")),
                                "total_tokens": summary["usage_total"].get("total_tokens")},
                "items": summary["items"], "ground_truth": None, "accuracy": None},
}
if manifest["model"].startswith("deepseek"):
    output, variable = ROOT / "vh-deepseek-data.js", "vhDeepSeekData"
else:
    output = ROOT / ("vh-results-data.js" if version == "v3" else "vh-results-" + version + "-data.js")
    variable = "vhData" if version == "v3" else "vh" + version.upper()
output.write_text("window." + variable + " = " + json.dumps(data, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
print(output, output.stat().st_size)
