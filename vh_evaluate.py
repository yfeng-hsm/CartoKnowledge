"""Run three auditable Qwen 4 visual-hierarchy evaluations per map."""

import base64
import getpass
import hashlib
import json
import random
import re
import secrets
import ssl
import sys
import time
from collections import Counter
from pathlib import Path
from urllib.request import Request, urlopen

import certifi


ROOT = Path(__file__).resolve().parent
IMAGES = [ROOT / "pic_vh" / name for name in ("navigation.png", "simple.png", "building.png")]
MODEL = "qwen4:latest"
URL = "https://i3admins-mac-studio.tail0cf5a7.ts.net/api/chat/completions"
VERSION = "v1"
MAX_TOKENS = 8192
KEY_LABEL = "Mac Studio key: "
INCLUDE_TOOLS = True
ORDER_FROM = None
STATUSES = {"PASS", "FAIL", "NA", "UNKNOWN"}
ITEMS = [
    ("VH-01", "Purpose-aligned emphasis", "The most visually prominent mapped content matches the map's stated or clearly identifiable main subject. FAIL only when a supporting feature dominates while the main subject is subordinate; UNKNOWN if the subject cannot be established."),
    ("VH-02", "Theme versus basemap", "For a thematic map with both thematic and supporting features, the theme remains more prominent. FAIL when basemap features draw attention away from or obscure the theme. NA for a reference map or when the comparison is absent."),
    ("VH-03", "Layout supports attention", "Visible title, legend, inset, scale, and other page elements support the intended reading order. FAIL only when a secondary element attracts attention ahead of the subject and disrupts interpretation. Purposeful imbalance can PASS. NA if no relevant layout elements are visible."),
    ("VH-04", "Label emphasis", "When thematic and reference labels coexist, thematic labels are more prominent and remain legible. FAIL if reference labels dominate or obscure thematic content. NA if the two kinds of labels do not coexist."),
    ("VH-05", "Distracting elements", "Visible elements support the map purpose. FAIL only if an unnecessary element creates conspicuous clutter or hides important information. Do not fail a map merely because it has optional elements. UNKNOWN if purpose is unclear."),
]

PROMPT = """Evaluate the attached map image for visual hierarchy only. Use only visible content and the five project check items below. Do not use web search, outside map metadata, or assumptions about a missing legend or intended subject. For multi-panel images, identify the main map and consider insets as layout elements. A highlighted route or point is only a likely subject when the image gives enough evidence.

For EACH item return exactly one status: PASS, FAIL, NA, or UNKNOWN. PASS means the item applies and visible evidence supports it. FAIL requires a specific visible counterexample. NA means the stated trigger is absent. UNKNOWN means the trigger or purpose cannot be established from the image. Never turn NA or UNKNOWN into PASS. Each item gets one judgement; source statements are supporting evidence, not extra votes.

Items:
{items}

Return one JSON object only, with keys map_description (one short sentence), map_type (thematic/reference/uncertain), main_subject (short text or null), and checks (array of exactly five objects). Each check object must have id, status, evidence, and reason. Evidence must name visible features or text, or state what is missing; keep it concise. Do not add a global PASS/FAIL or new check IDs.
"""


def write_json(path, value):
    path.write_text(json.dumps(value, ensure_ascii=False, indent=2), encoding="utf-8")


def sha256(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def parse_response(obj):
    choice = obj["choices"][0]
    content = choice["message"].get("content") or ""
    if isinstance(content, list):
        content = "".join(x.get("text", "") for x in content if isinstance(x, dict))
    text = content.split("</think>")[-1]
    match = re.search(r"\{.*\}", text, re.S)
    if not match:
        raise ValueError("No JSON object in response")
    data = json.loads(match.group(0))
    checks = data.get("checks")
    if not isinstance(checks, list) or len(checks) != 5:
        raise ValueError("Expected exactly five checks")
    ids = [x.get("id") for x in checks]
    if sorted(ids) != sorted(x[0] for x in ITEMS) or len(set(ids)) != 5:
        raise ValueError(f"Invalid check IDs: {ids}")
    for check in checks:
        if check.get("status") not in STATUSES:
            raise ValueError(f"Invalid status for {check.get('id')}: {check.get('status')}")
        if not str(check.get("evidence", "")).strip():
            raise ValueError(f"Missing evidence for {check['id']}")
    data["checks"] = sorted(checks, key=lambda x: x["id"])
    return data, choice.get("finish_reason")


def summarize(run, manifest):
    rows = {}
    usage_total = Counter()
    for index, job in enumerate(manifest["jobs"]):
        folder = run / str(index)
        result = json.loads((folder / "result.json").read_text())
        if result.get("error") or not (folder / "parsed.json").exists():
            continue
        data = json.loads((folder / "parsed.json").read_text())
        for key, value in (result.get("usage") or {}).items():
            if isinstance(value, (int, float)):
                usage_total[key] += value
        for check in data["checks"]:
            rows.setdefault((job["image"], check["id"]), []).append({
                "round": job["round"], "status": check["status"],
                "evidence": check["evidence"], "reason": check.get("reason", ""),
                "trial": index,
            })
    items = []
    for image in (p.name for p in IMAGES):
        for rid, name, _ in ITEMS:
            trials = sorted(rows.get((image, rid), []), key=lambda x: x["round"])
            counts = Counter(x["status"] for x in trials)
            winner = counts.most_common(1)[0][0] if counts and counts.most_common(1)[0][1] >= 2 else "SPLIT"
            items.append({"image": image, "id": rid, "name": name, "vote": winner,
                          "agreement": max(counts.values(), default=0), "counts": dict(counts), "trials": trials})
    output = {"model": MODEL, "run": str(run), "completed_calls": sum((run / str(i) / "parsed.json").exists() for i in range(len(manifest["jobs"]))),
              "planned_calls": len(manifest["jobs"]), "usage_total": dict(usage_total), "items": items,
              "ground_truth": None, "accuracy": None}
    write_json(run / "summary.json", output)
    return output


def main():
    if not all(path.exists() for path in IMAGES):
        raise SystemExit("Missing pic_vh image")
    run = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "runs" / (MODEL.replace(":", "_") + "_" + VERSION + "_" + str(time.time_ns()))
    if run.exists():
        manifest = json.loads((run / "manifest.json").read_text())
        if manifest["image_hashes"] != {p.name: sha256(p) for p in IMAGES}:
            raise SystemExit("Images changed since the run was created")
        if manifest["model"] != MODEL or manifest["endpoint"] != URL:
            raise SystemExit("Run model or endpoint differs from this script")
    else:
        run.mkdir(parents=True)
        if ORDER_FROM:
            reference = json.loads(Path(ORDER_FROM).read_text())
            if reference["image_hashes"] != {p.name: sha256(p) for p in IMAGES}:
                raise SystemExit("Baseline image hashes differ")
            seed, jobs = reference["seed"], reference["jobs"]
        else:
            seed = secrets.randbits(48)
            rng = random.Random(seed)
            jobs = [{"round": round_no, "image": image.name} for round_no in range(1, 4)
                    for image in rng.sample(IMAGES, len(IMAGES))]
        prompt = PROMPT.format(items="\n".join(f"{rid} {name}: {rule}" for rid, name, rule in ITEMS))
        manifest = {"model": MODEL, "version": VERSION, "endpoint": URL, "temperature": 0, "max_tokens": MAX_TOKENS,
                    "web_search": False, "rounds": 3, "seed": seed, "jobs": jobs,
                    "image_hashes": {p.name: sha256(p) for p in IMAGES}, "items": ITEMS,
                    "prompt": prompt, "script_sha256": sha256(Path(__file__))}
        write_json(run / "manifest.json", manifest)
    print(run, flush=True)
    key = getpass.getpass(KEY_LABEL)
    context = ssl.create_default_context(cafile=certifi.where())
    for index, job in enumerate(manifest["jobs"]):
        folder = run / str(index)
        folder.mkdir(exist_ok=True)
        if (folder / "parsed.json").exists():
            print(index, job["image"], "already complete", flush=True)
            continue
        image = ROOT / "pic_vh" / job["image"]
        body = {"model": MODEL, "temperature": 0, "stream": False, "max_tokens": MAX_TOKENS,
                "features": {"web_search": False}, "tool_ids": [], "tool_choice": "none",
                "messages": [{"role": "user", "content": [
                    {"type": "text", "text": manifest["prompt"]},
                    {"type": "image_url", "image_url": {"url": "data:image/png;base64," + base64.b64encode(image.read_bytes()).decode()}},
                ]}]}
        if INCLUDE_TOOLS:
            body["tools"] = []
        write_json(folder / "request_meta.json", {"model": MODEL, "prompt_sha256": hashlib.sha256(manifest["prompt"].encode()).hexdigest(),
                                                   "image": job["image"], "image_sha256": sha256(image), "round": job["round"],
                                                   "web_search": False, "max_tokens": MAX_TOKENS})
        req = Request(URL, json.dumps(body).encode(), {"Authorization": "Bearer " + key, "Content-Type": "application/json"})
        started = time.time()
        result = {"image": job["image"], "round": job["round"], "model": MODEL, "started_at": started}
        try:
            with urlopen(req, context=context, timeout=240) as response:
                raw = response.read()
            (folder / "response.json").write_bytes(raw)
            obj = json.loads(raw)
            result["usage"] = obj.get("usage")
            data, result["finish_reason"] = parse_response(obj)
            write_json(folder / "parsed.json", data)
            result["statuses"] = {x["id"]: x["status"] for x in data["checks"]}
        except Exception as error:
            result["error"] = str(error)
            if hasattr(error, "read"):
                (folder / "error_body.txt").write_bytes(error.read())
        result["seconds"] = time.time() - started
        write_json(folder / "result.json", result)
        print(index, job["round"], job["image"], result.get("statuses"), result.get("usage", {}).get("total_tokens"), result.get("error"), flush=True)
    summary = summarize(run, manifest)
    print("SUMMARY", summary["completed_calls"], "/", summary["planned_calls"], summary["usage_total"], flush=True)


if __name__ == "__main__":
    main()
