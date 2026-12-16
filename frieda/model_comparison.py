import csv
import json
from collections import Counter, defaultdict
from pathlib import Path

from rdflib import Graph, Literal, Namespace, RDF, SH
from pyshacl import validate


ROOT = Path(__file__).resolve().parent.parent
RUN = ROOT / "frieda/deepseek_six_1797401389672278000"
IMAGE_ORDER = [
    "01_choropleth.png",
    "02_qualitative_area.png",
    "03_dot_density.png",
    "04_classified_point.png",
    "05_isoline.png",
    "08_manual-layout.webp",
]
TITLES = {
    "01_choropleth.png": "Low-income population",
    "02_qualitative_area.png": "Existing land use",
    "03_dot_density.png": "Employment density",
    "04_classified_point.png": "Nitrogen dioxide",
    "05_isoline.png": "Elevation",
    "08_manual-layout.webp": "Recife station area",
}


def read_json(path):
    return json.loads(path.read_text(encoding="utf-8"))


def read_csv(path):
    with path.open(encoding="utf-8-sig", newline="") as stream:
        return list(csv.DictReader(stream))


def resolve_source(value):
    source = Path(value)
    if source.exists():
        return source
    sibling = ROOT / "frieda" / source.name
    if sibling.exists():
        return sibling
    raise FileNotFoundError(f"Model source directory not found: {value}")


def modal(values):
    counts = Counter(values)
    highest_count = counts.most_common(1)[0][1]
    return next(value for value in values if counts[value] == highest_count)


def majority(values):
    counts = Counter(values)
    return next((value for value in values if counts[value] >= 2), "SPLIT")


def evaluate_observations(data, rules, shapes):
    graph = Graph()
    namespace = Namespace("urn:msw2:")
    observations = data.get("observations", [])
    evaluated = []

    for rule in rules:
        matches = [item for item in observations if item.get("field") == rule["field"]]
        observation = matches[0] if len(matches) == 1 else {}
        value = str(observation.get("value", "unknown"))
        evidence = str(observation.get("evidence", ""))
        status = "UNKNOWN"

        if rule["channel"] == "External":
            status = "EXTERNAL"
        elif evidence and value == "na":
            status = "NA"
        elif evidence and value in rule["allowed"] + ["other"]:
            graph.add((namespace[rule["field"]], RDF.type, namespace[rule["field"] + "Observation"]))
            graph.add((namespace[rule["field"]], namespace.value, Literal(value)))
            status = "CHECK"

        evaluated.append(
            {
                "id": rule["id"],
                "field": rule["field"],
                "rule": rule["rule"],
                "status": status,
                "value": value,
                "evidence": evidence,
            }
        )

    _, report, _ = validate(graph, shacl_graph=shapes)
    violations = set(report.objects(None, SH.focusNode))
    for item in evaluated:
        if item["status"] == "CHECK":
            item["status"] = "FLAG" if namespace[item["field"]] in violations else "PASS"
    return evaluated


def aggregate(rows):
    ordered = sorted(rows, key=lambda row: row["round"])
    if [row["round"] for row in ordered] != [1, 2, 3]:
        raise ValueError(f"Expected rounds 1, 2, 3; got {[row['round'] for row in ordered]}")
    values = [row["value"] for row in ordered]
    value = modal(values)
    evidence = next(row["evidence"] for row in ordered if row["value"] == value)
    return {
        "status": majority([row["status"] for row in ordered]),
        "value": value,
        "evidence": evidence,
        "rounds": [
            {
                "round": row["round"],
                "status": row["status"],
                "value": row["value"],
                "evidence": row["evidence"],
            }
            for row in ordered
        ],
    }


def description_consensus(values):
    descriptions = [value for value in values if value]
    return modal(descriptions) if descriptions else ""


def main():
    manifest = read_json(RUN / "manifest.json")
    source_five = resolve_source(manifest["source_five"])
    source_recife = resolve_source(manifest["source_recife"])
    rules = [item for item in read_json(RUN / "catalog.json") if item["test"]]
    if len(rules) != 44:
        raise RuntimeError(f"Expected 44 checks, got {len(rules)}")
    shapes = Graph().parse(RUN / "rules.ttl")

    deepseek_rows = defaultdict(list)
    deepseek_descriptions = defaultdict(list)
    for index, job in enumerate(manifest["jobs"]):
        folder = RUN / str(index)
        result_path = folder / "result.json"
        parsed_path = folder / "parsed.json"
        if not result_path.exists() or read_json(result_path).get("result") != "COMPLETE" or not parsed_path.exists():
            raise RuntimeError(f"DeepSeek task {index} is not complete")

        data = read_json(parsed_path)
        key = (job["image"], job["round"])
        deepseek_descriptions[key].append(data.get("description", ""))
        for item in evaluate_observations(data, rules, shapes):
            deepseek_rows[(job["image"], item["field"])].append(
                {"round": job["round"], **item}
            )

    qwen_rows = defaultdict(list)
    qwen_descriptions = defaultdict(list)
    for source in (source_five, source_recife):
        for row in read_csv(source / "trials.csv"):
            key = (row["image"], row["field"])
            qwen_rows[key].append(
                {
                    "round": int(row["round"]),
                    "id": row["id"],
                    "field": row["field"],
                    "rule": row["rule"],
                    "status": row["status"],
                    "value": row["value"],
                    "evidence": row["evidence"],
                }
            )

        seen = set()
        for row in read_csv(source / "trials.csv"):
            key = (row["image"], int(row["round"]), row["folder"])
            if key in seen:
                continue
            seen.add(key)
            parsed_path = source / row["folder"] / "parsed.json"
            if parsed_path.exists():
                data = read_json(parsed_path)
                qwen_descriptions[(row["image"], int(row["round"]))].append(
                    data.get("description", "")
                )

    maps = []
    for image in IMAGE_ORDER:
        qwen_description_rounds = [
            description_consensus(qwen_descriptions[(image, round_number)])
            for round_number in (1, 2, 3)
        ]
        deepseek_description_rounds = [
            description_consensus(deepseek_descriptions[(image, round_number)])
            for round_number in (1, 2, 3)
        ]
        fields = []
        for rule in rules:
            qwen_key = (image, rule["field"])
            deepseek_key = (image, rule["field"])
            if len(qwen_rows[qwen_key]) != 3 or len(deepseek_rows[deepseek_key]) != 3:
                raise ValueError(f"Expected three observations per model for {image} / {rule['field']}")
            qwen = aggregate(qwen_rows[qwen_key])
            deepseek = aggregate(deepseek_rows[deepseek_key])
            fields.append(
                {
                    "id": rule["id"],
                    "field": rule["field"],
                    "rule": rule["rule"],
                    "models": {"qwen": qwen, "deepseek": deepseek},
                }
            )

        qwen_flags = {item["field"] for item in fields if item["models"]["qwen"]["status"] == "FLAG"}
        deepseek_flags = {item["field"] for item in fields if item["models"]["deepseek"]["status"] == "FLAG"}
        maps.append(
            {
                "image": image,
                "title": TITLES[image],
                "descriptions": {
                    "qwen": qwen_description_rounds,
                    "deepseek": deepseek_description_rounds,
                },
                "flags": {
                    "qwen": len(qwen_flags),
                    "deepseek": len(deepseek_flags),
                    "shared": len(qwen_flags & deepseek_flags),
                    "qwenOnly": len(qwen_flags - deepseek_flags),
                    "deepseekOnly": len(deepseek_flags - qwen_flags),
                },
                "fields": fields,
            }
        )

    data = {
        "models": {
            "qwen": "Qwen 4",
            "deepseek": "DeepSeek V4.1 Flash",
        },
        "method": "Three independent calls per map and field; majority status after applying the same SHACL rules.",
        "maps": maps,
    }
    output = ROOT / "model-comparison-data.js"
    output.write_text(
        "window.CARTO_MODEL_COMPARISON = "
        + json.dumps(data, ensure_ascii=False, separators=(",", ":"))
        + ";\n",
        encoding="utf-8",
    )
    print(f"Wrote {output} ({len(maps)} maps, {len(rules)} checks each)")


if __name__ == "__main__":
    main()
