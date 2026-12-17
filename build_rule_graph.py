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
    ("CAND-06", "Map prominence", "2.13", "For a conventional static layout, give the map enough space and place it near the optical centre.", "In traditional cartographic design, the map is placed as large as possible in the optical centre of the layout to optimize the provided detail.", "§2.13 Layout & Visual Hierarchy · pp. 48–49 · PDF 31", "Descriptive candidate; traditional static layouts only."),
    ("CAND-07", "Use negative space", "2.13", "Place supporting elements in the negative space created by the mapped area where possible.", "Other map elements then are placed in the negative space created by the shape of the mapped area (e.g., to the bottom-left in Figure 2.13-1), rather than shrinking or offsetting the map to free space for other elements.", "§2.13 Layout & Visual Hierarchy · pp. 48–49 · PDF 31", "Descriptive candidate; compare map space and supporting elements."),
    ("CAND-08", "Balanced spacing", "2.13", "Keep negative space between map elements balanced and consistent.", "Typically, neatlines that separate map elements into different frames are not needed if the amount of negative space between map elements remains consistent, resulting in a more aesthetically-pleasing, fluid layout.", "§2.13 Layout & Visual Hierarchy · pp. 48–49 · PDF 31", "Descriptive candidate; the book does not prohibit neatlines."),
    ("CAND-09", "Figure–ground hierarchy", "2.13", "Let important map features rise to the foreground while supporting features recede.", "Specifically, the most important map features should rise to the foreground, described as the figure in the visual hierarchy, while increasingly less important map features should recede to the background, or ground.", "§2.13 Layout & Visual Hierarchy · pp. 48–49 · PDF 31", "Descriptive candidate; requires the map's topic or purpose."),
    ("CAND-10", "Hierarchy follows meaning", "2.13", "Match visual emphasis to the intellectual importance of map features.", "Thus, it is useful first to rank all map features and map elements into an intellectual hierarchy of importance and then establish figure-ground relationships among map features and elements based on the intellectual hierarchy.", "§2.13 Layout & Visual Hierarchy · pp. 48–49 · PDF 31", "Related to CAND-09; treat as one evaluation family to avoid duplicate scoring."),
    ("CAND-11", "Annotation emphasis", "2.13", "Use labels or annotations when they help highlight important map features.", "Labels and annotations often are added at the top of the visual hierarchy to further accent the most important features in the map.", "§2.13 Layout & Visual Hierarchy · pp. 48–49 · PDF 31", "Optional design technique, not a requirement for every map."),
]
for rid, name, section, statement, original, source, note in candidates:
    rules.append(dict(id=rid, name=name, section=section, statement=statement,
                      original=original, source=source, note=note, status="candidate"))

payload = {"sections": SECTIONS, "rules": rules}
(ROOT / "book/rule-graph-data.js").write_text(
    "window.ruleGraphData = " + json.dumps(payload, ensure_ascii=False, indent=2) + ";\n"
)
print(f"Wrote {len(rules)} rule nodes across {len({x['section'] for x in rules})} sections")
