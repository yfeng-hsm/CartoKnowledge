"""Build the static rule graph data from the current SHACL file."""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
ttl = (ROOT / "book/rules.ttl").read_text()

NAMES = """Equal-area shading|World projection choice|Sequential colours|Diverging colours|Qualitative colours|Avoid spectral order|Natural feature typeface|Cultural feature typeface|Point label direction|Area label direction|Label size by purpose|Layout aspect|Missing versus zero|Older data marking|Normalize choropleth|Choropleth projection|Symbol overlap order|Overlap treatment|SDG legend context|Complete class legend|Nominal legend gaps|Quantitative legend continuity|Vertical legend order|Bivariate legend axes|Cartogram absolute values|Order bars by value|Avoid 3D bars|Pie shares total 100%|Avoid 3D pies|Machine-readable text|Alternative text|Video captions|Figure-ground contrast|Print text size|Screen text size|Follow user location|Forward-up rotation|Touch manipulation|Bottom control ribbon|Advanced control dialog|Context control placement|Temporal legend|Atlas gutter placement|Atlas spread grid""".split("|")

SECTIONS = {
    "2.4": "Map projections", "2.10": "Colour", "2.11": "Typography",
    "2.13": "Layout & hierarchy", "2.15": "Missing data & uncertainty",
    "3.3": "Choropleth maps", "3.4": "Proportional symbols",
    "3.6": "Map legends", "3.7": "Bivariate maps", "3.8": "Cartograms",
    "3.9": "Maps & time", "3.11": "Univariate diagrams",
    "3.12": "Comparative diagrams", "4.2": "Accessibility",
    "4.6": "Mobile maps", "4.8": "Animation", "4.11": "Atlases",
}

blocks = re.findall(r"m:(MSW-[\d.\-]+) a sh:NodeShape ;(.*?)(?=\nm:MSW-|\Z)", ttl, re.S)
assert len(blocks) == len(NAMES) == 44
rules = []
for (rid, body), name in zip(blocks, NAMES):
    def field(key):
        match = re.search(rf"{re.escape(key)} \"(.*?)\"", body, re.S)
        assert match, (rid, key)
        return match.group(1)
    section = re.match(r"MSW-(\d+\.\d+)-", rid).group(1)
    message = field("sh:message")
    rules.append({
        "id": rid, "name": name, "section": section,
        "statement": message.split(" — ")[0].removeprefix(rid + " "),
        "original": field("dct:description"),
        "source": "§" + field("dct:source").split("§", 1)[1],
        "status": "current",
    })

candidates = [
    ("CAND-01", "Consistent time series", "3.9", "Keep projection, classification, and symbols consistent across time-series small multiples.", "The adjacent maps are held consistent for projection, classification, symbolization, etc., but vary in the depicted time stamp or interval from the time series.", "§3.9 Maps & Time · pp. 74–75 · PDF 44", "New candidate; applies to comparable time-series maps."),
    ("CAND-02", "Clear subject & symbols", "2.13", "Make the map subject and the meaning of its symbols immediately understandable.", "The user should immediately understand what the map is about (external identification realized via the map title) and how the topic is expressed (internal identification via the legend).", "§2.13 Layout & Visual Hierarchy · pp. 48–49 · PDF 31", "Descriptive candidate; related to MSW-3.6-01."),
    ("CAND-03", "Visible small islands", "3.3", "Keep relevant small island states visible on world choropleth maps.", "A point symbol, shaded following the choropleth classification scheme, can be added atop SIDS to ensure they remain visible in choropleth maps.", "§3.3 Choropleth Maps · pp. 62–63 · PDF 38", "Conditional candidate; a point symbol is one possible remedy."),
    ("CAND-04", "Zero-centred change", "3.9", "Center a positive/negative change map’s diverging scheme on zero change.", "The per cent change then is represented intrinsically with a diverging colour scheme centred on zero per cent change.", "§3.9 Maps & Time · pp. 74–75 · PDF 44", "Specific application of MSW-2.10-03; do not count twice."),
    ("CAND-05", "Colour-vision support", "4.2", "Avoid relying solely on colour combinations that some readers cannot distinguish.", "Avoid relying on colour hue combinations that are indiscernible by individuals with colour vision deficiency, such as red and green, by choosing colour-safe schemes or redundantly encoding information with additional, non-colour visual variables.", "§4.2 Accessibility & Visual Impairment · pp. 92–93 · PDF 53", "Image screening followed by simulation or human review."),
]
for rid, name, section, statement, original, source, note in candidates:
    rules.append(dict(id=rid, name=name, section=section, statement=statement,
                      original=original, source=source, note=note, status="candidate"))

payload = {"sections": SECTIONS, "rules": rules}
(ROOT / "book/rule-graph-data.js").write_text(
    "window.ruleGraphData = " + json.dumps(payload, ensure_ascii=False, indent=2) + ";\n"
)
print(f"Wrote {len(rules)} rule nodes across {len({x['section'] for x in rules})} sections")
