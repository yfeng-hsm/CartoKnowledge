"""Operationalized visual-hierarchy prompt; keep the v1 run as baseline."""

import vh_evaluate as core


core.VERSION = "v2-support-synthesis"
core.ITEMS = [
    ("VH-01", "Purpose-aligned emphasis", "Identify the likely subject from visible title/legend or a distinct repeated overlay. State whether that subject is visually emphasized. FAIL if a secondary feature is more prominent. UNKNOWN if no likely subject can be identified."),
    ("VH-02", "Theme versus basemap", "On a thematic map, compare the first-glance visual weight of thematic marks with background roads, buildings, boundaries, and land-cover texture. PASS only when the theme is clearly easier to notice and follow than the supporting basemap. FAIL if dense, dark, saturated, or thick basemap marks compete with the theme or make thematic marks hard to find, EVEN IF the thematic marks remain visible. Cite the competing layers and where this occurs. NA for a reference map with no separate thematic layer; UNKNOWN if layer roles cannot be inferred."),
    ("VH-03", "Layout supports attention", "Compare the main mapped content with title, legend, inset, scale, north arrow, and visible web-map controls. PASS if these elements support the reading order. FAIL if a secondary element takes attention ahead of the subject and impairs interpretation. NA only when none of these elements exists. Purposeful asymmetry alone is not a failure."),
    ("VH-04", "Label emphasis", "When thematic and reference labels coexist, thematic labels should be more prominent and legible. FAIL if reference labels dominate or obscure thematic labels. NA if the two kinds of labels do not coexist. Do not require annotations where none are needed."),
    ("VH-05", "Distracting non-basemap elements", "Identify unnecessary overlays, decorations, or page elements that create conspicuous clutter or hide important information. Do not count ordinary basemap visual weight here; that belongs to VH-02. FAIL only with a specific obstructing element. UNKNOWN if map purpose cannot be inferred."),
]
core.PROMPT = """Evaluate visual hierarchy in the attached image. Use only visible content. Do not search the web or assume a missing title, legend, or dataset. A visually distinct repeated overlay may indicate a likely subject even without a legend; say when the subject is inferred rather than stated. For a multi-panel image, distinguish the main map from an inset.

Use the five check items below. Their source support is synthesized here as observable criteria, not separate votes: the intellectual priority of the map subject should match visual prominence; thematic marks should rise above supporting basemap detail; title/legend/controls should not hijack attention; thematic labels should win over reference labels when both exist; unnecessary elements should not distract. Visual weight can come from density, darkness, saturation, line width, size, contrast, and position. A feature can be visible yet still lose the visual hierarchy. Consider a quick squint or first-glance reading of the whole image. Do not assume darker is always better for areas.

For EACH item return exactly one status: PASS, FAIL, NA, or UNKNOWN. PASS requires an applicable item and positive visible evidence. FAIL requires a specific visible counterexample, including a named competing layer for VH-02. NA means the trigger is absent. UNKNOWN means the map purpose or layer roles cannot be established. Do not award PASS solely because no obvious defect was noticed. Keep VH-02 (basemap competition) separate from VH-05 (unnecessary non-basemap clutter).

Items:
{items}

Return one JSON object only: map_description (short sentence), map_type (thematic/reference/uncertain), main_subject (short text or null), subject_basis (stated/inferred/uncertain), and checks (exactly five objects). Every check object must contain id, status, evidence, and reason. Evidence must name visible features or missing information. For VH-02, explicitly say which layer attracts attention first and why. Do not add a global PASS/FAIL.
"""


if __name__ == "__main__":
    core.main()
