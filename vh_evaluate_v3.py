"""Five expanded check items with source-derived observation criteria."""

import vh_evaluate as core


core.VERSION = "v3-expanded-items"
core.ITEMS = [
    ("VH-01", "Purpose-aligned emphasis", "Establish the subject from a title/legend, evaluation brief, or a DISTINCT repeated thematic overlay. An ordinary road junction, isolated shape, or dense background alone does not establish a theme. State whether the subject is stated or inferred. Compare it with the mapped feature noticed first. PASS if the primary subject wins; FAIL if a known secondary mapped feature wins; UNKNOWN if no reliable subject can be established."),
    ("VH-02", "Theme versus basemap", "Apply only when a distinct thematic layer and supporting basemap can be identified. Compare first-glance visual weight using size, darkness, saturation, line width, density, and figure-ground. Consider point, line, and area geometry; darker is not universally better. PASS if the theme is clearly easier to notice and follow. FAIL if dense or high-contrast basemap features COMPETE with the theme or make thematic marks hard to find, even if those marks remain visible. Name the competing layer and region. NA for a reference map with no separate theme; UNKNOWN if layer roles are uncertain."),
    ("VH-03", "Page-element hierarchy", "Apply when title, legend, inset, scale, source note, north arrow, or web-map controls are visible. Compare their size, contrast, position, and spacing with the subject. On thematic maps, title and legend normally outweigh scale and source note, but need not outrank the mapped theme. PASS if these elements guide reading. FAIL if a secondary page or interface element draws attention ahead of the subject and impairs interpretation. Purposeful asymmetry alone is not a failure. NA only when none of these elements exists."),
    ("VH-04", "Label hierarchy", "Apply only when thematic labels AND reference labels coexist and can be distinguished. Compare type size, weight, contrast, halo/background, and overlap in dense areas. PASS if thematic labels are legible and have priority. FAIL if reference labels dominate or obscure thematic labels. NA when only one label role or no labels appear; UNKNOWN when roles cannot be distinguished. Do not require annotations."),
    ("VH-05", "Non-basemap clutter", "Apply to potentially distracting overlays, decorations, or ancillary page elements, not ordinary basemap weight (which belongs to VH-02). Name a specific element and what important content it obstructs. PASS if an applicable ancillary element exists and does not distract. FAIL only if an unnecessary non-basemap element conspicuously distracts or hides important information. NA if no such element exists. UNKNOWN if the map purpose or the element's necessity cannot be judged."),
]
core.PROMPT = """Evaluate the attached image using exactly the five expanded visual-hierarchy items below. Use visible evidence only; no web search, outside map metadata, or assumptions about a missing legend. Do not try to produce a FAIL. A source support statement supplies a criterion, not another vote. The five VH items are the only scored units.

First identify map_type (thematic/reference/uncertain) and main_subject. A subject inferred from a DISTINCT repeated overlay must be labeled inferred. A lone roundabout or ordinary black linework is not enough to invent a theme. For multi-panel images, distinguish the main map and inset. For web maps, visible controls count as page elements for VH-03.

Use a quick first-glance or squint-style comparison for VH-02, then inspect details. A thematic symbol can remain visible yet still lose to a dense dark basemap. Do not conflate this with VH-05, which covers unnecessary non-basemap elements. For VH-02 name the thematic layer, competing basemap layer, location, and the visual cues (e.g. darkness, line density, saturation, size). If no distinct thematic layer exists, use NA. Do not use PASS merely because no defect was noticed.

For every item select exactly one status: PASS, FAIL, NA, or UNKNOWN, following its own trigger. FAIL needs specific counterevidence. NA means the trigger is absent. UNKNOWN means the subject or layer roles cannot be established. In evidence, name visible features or the missing information. Keep explanations concise and avoid speculative map purpose.

Items:
{items}

Return a single JSON object only: map_description (short sentence), map_type, main_subject (short text or null), subject_basis (stated/inferred/uncertain), and checks (exactly five objects with id, status, evidence, reason). No global pass/fail, no extra item IDs.
"""


if __name__ == "__main__":
    core.main()
