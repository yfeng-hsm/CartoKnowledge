window.vhData = {
  "version": "v3",
  "model": "qwen4:latest",
  "endpoint": "https://i3admins-mac-studio.tail0cf5a7.ts.net/api/chat/completions",
  "temperature": 0,
  "max_tokens": 8192,
  "web_search": false,
  "rounds": 3,
  "seed": 115577957108228,
  "image_hashes": {
    "navigation.png": "afb8ac954cde2ddd889967d5b9c92bc9db5f3f68d81c6801cd58763fe511c659",
    "simple.png": "d1c24e0c6559663b137ca656f053fc9ee970e2ba1cafb030c65a95007f76f0d3",
    "building.png": "87c1b5ebd2560fefbb88ef091ff3968dfa1960b706b6f21b40328026900fa01c"
  },
  "prompt": "Evaluate the attached image using exactly the five expanded visual-hierarchy items below. Use visible evidence only; no web search, outside map metadata, or assumptions about a missing legend. Do not try to produce a FAIL. A source support statement supplies a criterion, not another vote. The five VH items are the only scored units.\n\nFirst identify map_type (thematic/reference/uncertain) and main_subject. A subject inferred from a DISTINCT repeated overlay must be labeled inferred. A lone roundabout or ordinary black linework is not enough to invent a theme. For multi-panel images, distinguish the main map and inset. For web maps, visible controls count as page elements for VH-03.\n\nUse a quick first-glance or squint-style comparison for VH-02, then inspect details. A thematic symbol can remain visible yet still lose to a dense dark basemap. Do not conflate this with VH-05, which covers unnecessary non-basemap elements. For VH-02 name the thematic layer, competing basemap layer, location, and the visual cues (e.g. darkness, line density, saturation, size). If no distinct thematic layer exists, use NA. Do not use PASS merely because no defect was noticed.\n\nFor every item select exactly one status: PASS, FAIL, NA, or UNKNOWN, following its own trigger. FAIL needs specific counterevidence. NA means the trigger is absent. UNKNOWN means the subject or layer roles cannot be established. In evidence, name visible features or the missing information. Keep explanations concise and avoid speculative map purpose.\n\nItems:\nVH-01 Purpose-aligned emphasis: Establish the subject from a title/legend, evaluation brief, or a DISTINCT repeated thematic overlay. An ordinary road junction, isolated shape, or dense background alone does not establish a theme. State whether the subject is stated or inferred. Compare it with the mapped feature noticed first. PASS if the primary subject wins; FAIL if a known secondary mapped feature wins; UNKNOWN if no reliable subject can be established.\nVH-02 Theme versus basemap: Apply only when a distinct thematic layer and supporting basemap can be identified. Compare first-glance visual weight using size, darkness, saturation, line width, density, and figure-ground. Consider point, line, and area geometry; darker is not universally better. PASS if the theme is clearly easier to notice and follow. FAIL if dense or high-contrast basemap features COMPETE with the theme or make thematic marks hard to find, even if those marks remain visible. Name the competing layer and region. NA for a reference map with no separate theme; UNKNOWN if layer roles are uncertain.\nVH-03 Page-element hierarchy: Apply when title, legend, inset, scale, source note, north arrow, or web-map controls are visible. Compare their size, contrast, position, and spacing with the subject. On thematic maps, title and legend normally outweigh scale and source note, but need not outrank the mapped theme. PASS if these elements guide reading. FAIL if a secondary page or interface element draws attention ahead of the subject and impairs interpretation. Purposeful asymmetry alone is not a failure. NA only when none of these elements exists.\nVH-04 Label hierarchy: Apply only when thematic labels AND reference labels coexist and can be distinguished. Compare type size, weight, contrast, halo/background, and overlap in dense areas. PASS if thematic labels are legible and have priority. FAIL if reference labels dominate or obscure thematic labels. NA when only one label role or no labels appear; UNKNOWN when roles cannot be distinguished. Do not require annotations.\nVH-05 Non-basemap clutter: Apply to potentially distracting overlays, decorations, or ancillary page elements, not ordinary basemap weight (which belongs to VH-02). Name a specific element and what important content it obstructs. PASS if an applicable ancillary element exists and does not distract. FAIL only if an unnecessary non-basemap element conspicuously distracts or hides important information. NA if no such element exists. UNKNOWN if the map purpose or the element's necessity cannot be judged.\n\nReturn a single JSON object only: map_description (short sentence), map_type, main_subject (short text or null), subject_basis (stated/inferred/uncertain), and checks (exactly five objects with id, status, evidence, reason). No global pass/fail, no extra item IDs.\n",
  "items": [
    [
      "VH-01",
      "Purpose-aligned emphasis",
      "Establish the subject from a title/legend, evaluation brief, or a DISTINCT repeated thematic overlay. An ordinary road junction, isolated shape, or dense background alone does not establish a theme. State whether the subject is stated or inferred. Compare it with the mapped feature noticed first. PASS if the primary subject wins; FAIL if a known secondary mapped feature wins; UNKNOWN if no reliable subject can be established."
    ],
    [
      "VH-02",
      "Theme versus basemap",
      "Apply only when a distinct thematic layer and supporting basemap can be identified. Compare first-glance visual weight using size, darkness, saturation, line width, density, and figure-ground. Consider point, line, and area geometry; darker is not universally better. PASS if the theme is clearly easier to notice and follow. FAIL if dense or high-contrast basemap features COMPETE with the theme or make thematic marks hard to find, even if those marks remain visible. Name the competing layer and region. NA for a reference map with no separate theme; UNKNOWN if layer roles are uncertain."
    ],
    [
      "VH-03",
      "Page-element hierarchy",
      "Apply when title, legend, inset, scale, source note, north arrow, or web-map controls are visible. Compare their size, contrast, position, and spacing with the subject. On thematic maps, title and legend normally outweigh scale and source note, but need not outrank the mapped theme. PASS if these elements guide reading. FAIL if a secondary page or interface element draws attention ahead of the subject and impairs interpretation. Purposeful asymmetry alone is not a failure. NA only when none of these elements exists."
    ],
    [
      "VH-04",
      "Label hierarchy",
      "Apply only when thematic labels AND reference labels coexist and can be distinguished. Compare type size, weight, contrast, halo/background, and overlap in dense areas. PASS if thematic labels are legible and have priority. FAIL if reference labels dominate or obscure thematic labels. NA when only one label role or no labels appear; UNKNOWN when roles cannot be distinguished. Do not require annotations."
    ],
    [
      "VH-05",
      "Non-basemap clutter",
      "Apply to potentially distracting overlays, decorations, or ancillary page elements, not ordinary basemap weight (which belongs to VH-02). Name a specific element and what important content it obstructs. PASS if an applicable ancillary element exists and does not distract. FAIL only if an unnecessary non-basemap element conspicuously distracts or hides important information. NA if no such element exists. UNKNOWN if the map purpose or the element's necessity cannot be judged."
    ]
  ],
  "script_sha256": "ae053d1c620f80575dd40013cd63c330c0300f926b98f7d2b7c9b66a6c15c087",
  "trials": [
    {
      "index": 0,
      "round": 1,
      "image": "building.png",
      "usage": {
        "input_tokens": 1535,
        "output_tokens": 2098,
        "total_tokens": 3633,
        "prompt_tokens": 1535,
        "completion_tokens": 2098,
        "response_token/s": 96.97,
        "prompt_token/s": 844.48,
        "total_duration": 23528594875,
        "load_duration": 23695250,
        "prompt_eval_count": 1535,
        "prompt_eval_duration": 1817692959,
        "eval_count": 2098,
        "eval_duration": 21636495833,
        "approximate_total": "0h0m23s"
      },
      "seconds": 24.571857929229736,
      "finish_reason": "stop",
      "raw_reply": "{\n  \"map_description\": \"Two-panel figure: a country locator inset (A) and a detailed study-area map (B) showing red point sites with two-letter codes over a land-cover/road basemap.\",\n  \"map_type\": \"thematic\",\n  \"main_subject\": \"red point sampling sites marked by two-letter codes\",\n  \"subject_basis\": \"inferred\",\n  \"checks\": [\n    {\n      \"id\": \"VH-01\",\n      \"status\": \"PASS\",\n      \"evidence\": \"A distinct repeated overlay of red dots with white two-letter label boxes (AH, EM, NP, WM, etc.) establishes the subject; no title/legend present, so subject is inferred. No competing secondary thematic feature exists, so the point overlay is the primary subject.\",\n      \"reason\": \"Subject is reliably inferred from the repeated point overlay and is not displaced by any other mapped theme.\"\n    },\n    {\n      \"id\": \"VH-02\",\n      \"status\": \"FAIL\",\n      \"evidence\": \"Thematic layer = small red point markers; competing basemap = dense dark built-up patches and the maroon road network, strongest across the central and upper map. On squint the dark urban blobs and road lines dominate, and the tiny red dots are hard to locate against them despite remaining visible.\",\n      \"reason\": \"High-contrast, dense dark basemap features compete with and obscure the thematic points.\"\n    },\n    {\n      \"id\": \"VH-03\",\n      \"status\": \"PASS\",\n      \"evidence\": \"Visible page elements: locator inset (A), north arrow (top-right), and 0-2 km scale bar (bottom-right). All are small, low-contrast, and placed at margins, guiding reading without overpowering the mapped points.\",\n      \"reason\": \"Ancillary page elements support interpretation and do not draw attention ahead of the subject.\"\n    },\n    {\n      \"id\": \"VH-04\",\n      \"status\": \"NA\",\n      \"evidence\": \"Only one label role is present: the white-boxed two-letter thematic codes. No separate reference/place-name labels appear on the basemap.\",\n      \"reason\": \"Thematic and reference labels do not coexist, so label-hierarchy comparison is not applicable.\"\n    },\n    {\n      \"id\": \"VH-05\",\n      \"status\": \"PASS\",\n      \"evidence\": \"Ancillary elements (inset, north arrow, scale bar) are present and unobtrusive; none hides or distracts from the red point sites or basemap content.\",\n      \"reason\": \"Applicable ancillary elements exist and do not conspicuously distract or obstruct important information.\"\n    }\n  ]\n}",
      "parsed": {
        "map_description": "Two-panel figure: a country locator inset (A) and a detailed study-area map (B) showing red point sites with two-letter codes over a land-cover/road basemap.",
        "map_type": "thematic",
        "main_subject": "red point sampling sites marked by two-letter codes",
        "subject_basis": "inferred",
        "checks": [
          {
            "id": "VH-01",
            "status": "PASS",
            "evidence": "A distinct repeated overlay of red dots with white two-letter label boxes (AH, EM, NP, WM, etc.) establishes the subject; no title/legend present, so subject is inferred. No competing secondary thematic feature exists, so the point overlay is the primary subject.",
            "reason": "Subject is reliably inferred from the repeated point overlay and is not displaced by any other mapped theme."
          },
          {
            "id": "VH-02",
            "status": "FAIL",
            "evidence": "Thematic layer = small red point markers; competing basemap = dense dark built-up patches and the maroon road network, strongest across the central and upper map. On squint the dark urban blobs and road lines dominate, and the tiny red dots are hard to locate against them despite remaining visible.",
            "reason": "High-contrast, dense dark basemap features compete with and obscure the thematic points."
          },
          {
            "id": "VH-03",
            "status": "PASS",
            "evidence": "Visible page elements: locator inset (A), north arrow (top-right), and 0-2 km scale bar (bottom-right). All are small, low-contrast, and placed at margins, guiding reading without overpowering the mapped points.",
            "reason": "Ancillary page elements support interpretation and do not draw attention ahead of the subject."
          },
          {
            "id": "VH-04",
            "status": "NA",
            "evidence": "Only one label role is present: the white-boxed two-letter thematic codes. No separate reference/place-name labels appear on the basemap.",
            "reason": "Thematic and reference labels do not coexist, so label-hierarchy comparison is not applicable."
          },
          {
            "id": "VH-05",
            "status": "PASS",
            "evidence": "Ancillary elements (inset, north arrow, scale bar) are present and unobtrusive; none hides or distracts from the red point sites or basemap content.",
            "reason": "Applicable ancillary elements exist and do not conspicuously distract or obstruct important information."
          }
        ]
      }
    },
    {
      "index": 1,
      "round": 1,
      "image": "navigation.png",
      "usage": {
        "input_tokens": 1439,
        "output_tokens": 1947,
        "total_tokens": 3386,
        "prompt_tokens": 1439,
        "completion_tokens": 1947,
        "response_token/s": 98.01,
        "prompt_token/s": 1315.76,
        "total_duration": 21028612291,
        "load_duration": 20926083,
        "prompt_eval_count": 1439,
        "prompt_eval_duration": 1093665583,
        "eval_count": 1947,
        "eval_duration": 19866114125,
        "approximate_total": "0h0m21s"
      },
      "seconds": 22.53418493270874,
      "finish_reason": "stop",
      "raw_reply": "{\n  \"map_description\": \"Web street map centered on a green park (Stadsparken) with a bright yellow dotted route overlay and surrounding streets and buildings.\",\n  \"map_type\": \"thematic\",\n  \"main_subject\": \"yellow dotted route/path crossing Stadsparken\",\n  \"subject_basis\": \"inferred\",\n  \"checks\": [\n    {\n      \"id\": \"VH-01\",\n      \"status\": \"PASS\",\n      \"evidence\": \"A repeated yellow-dot overlay traces a path across the park and along the right edge to a red marker; this distinct overlay is the most salient feature.\",\n      \"reason\": \"The inferred route subject (yellow dots) wins over the larger green park background, so emphasis matches the subject.\"\n    },\n    {\n      \"id\": \"VH-02\",\n      \"status\": \"PASS\",\n      \"evidence\": \"Thematic layer = high-saturation yellow dotted line; competing basemap = light-gray building blocks and white/yellow street network (e.g., right side near Repslagaren).\",\n      \"reason\": \"The bright yellow dots are easier to notice and follow than the lighter, lower-contrast basemap, so the theme dominates.\"\n    },\n    {\n      \"id\": \"VH-03\",\n      \"status\": \"PASS\",\n      \"evidence\": \"Web-map controls are visible: zoom +/- at top-left, Karta/Satellit/OSM tabs at top-right, attribution text at bottom corners.\",\n      \"reason\": \"These interface elements are small, corner-placed, and guide reading without drawing attention ahead of the mapped route.\"\n    },\n    {\n      \"id\": \"VH-04\",\n      \"status\": \"NA\",\n      \"evidence\": \"Only reference labels appear (street names like Svanegatan, Ringvägen and area names like Stadsparken); the yellow route carries no separate label set.\",\n      \"reason\": \"With a single label role (reference only), the dual-role label-hierarchy trigger is absent.\"\n    },\n    {\n      \"id\": \"VH-05\",\n      \"status\": \"PASS\",\n      \"evidence\": \"Ancillary page elements (zoom control, map-type tabs, attribution lines) sit in corners over empty map margins.\",\n      \"reason\": \"These non-basemap elements exist but do not conspicuously distract or hide important map content.\"\n    }\n  ]\n}",
      "parsed": {
        "map_description": "Web street map centered on a green park (Stadsparken) with a bright yellow dotted route overlay and surrounding streets and buildings.",
        "map_type": "thematic",
        "main_subject": "yellow dotted route/path crossing Stadsparken",
        "subject_basis": "inferred",
        "checks": [
          {
            "id": "VH-01",
            "status": "PASS",
            "evidence": "A repeated yellow-dot overlay traces a path across the park and along the right edge to a red marker; this distinct overlay is the most salient feature.",
            "reason": "The inferred route subject (yellow dots) wins over the larger green park background, so emphasis matches the subject."
          },
          {
            "id": "VH-02",
            "status": "PASS",
            "evidence": "Thematic layer = high-saturation yellow dotted line; competing basemap = light-gray building blocks and white/yellow street network (e.g., right side near Repslagaren).",
            "reason": "The bright yellow dots are easier to notice and follow than the lighter, lower-contrast basemap, so the theme dominates."
          },
          {
            "id": "VH-03",
            "status": "PASS",
            "evidence": "Web-map controls are visible: zoom +/- at top-left, Karta/Satellit/OSM tabs at top-right, attribution text at bottom corners.",
            "reason": "These interface elements are small, corner-placed, and guide reading without drawing attention ahead of the mapped route."
          },
          {
            "id": "VH-04",
            "status": "NA",
            "evidence": "Only reference labels appear (street names like Svanegatan, Ringvägen and area names like Stadsparken); the yellow route carries no separate label set.",
            "reason": "With a single label role (reference only), the dual-role label-hierarchy trigger is absent."
          },
          {
            "id": "VH-05",
            "status": "PASS",
            "evidence": "Ancillary page elements (zoom control, map-type tabs, attribution lines) sit in corners over empty map margins.",
            "reason": "These non-basemap elements exist but do not conspicuously distract or hide important map content."
          }
        ]
      }
    },
    {
      "index": 2,
      "round": 1,
      "image": "simple.png",
      "usage": {
        "input_tokens": 1190,
        "output_tokens": 1510,
        "total_tokens": 2700,
        "prompt_tokens": 1190,
        "completion_tokens": 1510,
        "response_token/s": 101.5,
        "prompt_token/s": 1440.85,
        "total_duration": 15731011083,
        "load_duration": 6474958,
        "prompt_eval_count": 1190,
        "prompt_eval_duration": 825898792,
        "eval_count": 1510,
        "eval_duration": 14877487958,
        "approximate_total": "0h0m15s"
      },
      "seconds": 16.24340295791626,
      "finish_reason": "stop",
      "raw_reply": "{\n  \"map_description\": \"Black-and-white planimetric line drawing showing building footprints, road lines, and a roundabout, with a small panel tag '(a)'.\",\n  \"map_type\": \"reference\",\n  \"main_subject\": null,\n  \"subject_basis\": \"uncertain\",\n  \"checks\": [\n    {\n      \"id\": \"VH-01\",\n      \"status\": \"UNKNOWN\",\n      \"evidence\": \"No title, legend, evaluation brief, or distinct repeated thematic overlay is present; the roundabout is an isolated feature and ordinary black linework.\",\n      \"reason\": \"Without a stated or repeated-overlay subject, no reliable primary subject can be established.\"\n    },\n    {\n      \"id\": \"VH-02\",\n      \"status\": \"NA\",\n      \"evidence\": \"Only uniform black planimetric linework (buildings, roads, roundabout) is visible; there is no separate thematic layer distinct from the basemap.\",\n      \"reason\": \"The trigger (distinct thematic layer plus supporting basemap) is absent.\"\n    },\n    {\n      \"id\": \"VH-03\",\n      \"status\": \"NA\",\n      \"evidence\": \"No title, legend, inset, scale bar, source note, north arrow, or web-map controls are visible; only a tiny panel tag '(a)' appears.\",\n      \"reason\": \"None of the enumerated page elements exists, so hierarchy of page elements cannot be assessed.\"\n    },\n    {\n      \"id\": \"VH-04\",\n      \"status\": \"NA\",\n      \"evidence\": \"No thematic labels and no reference labels appear on the map (the '(a)' is a panel tag, not a map label).\",\n      \"reason\": \"The trigger requiring coexisting thematic and reference labels is absent.\"\n    },\n    {\n      \"id\": \"VH-05\",\n      \"status\": \"NA\",\n      \"evidence\": \"No decorative overlays, ancillary graphics, or distracting non-basemap elements are present beyond the small panel tag '(a)'.\",\n      \"reason\": \"No applicable distracting ancillary element exists to evaluate.\"\n    }\n  ]\n}",
      "parsed": {
        "map_description": "Black-and-white planimetric line drawing showing building footprints, road lines, and a roundabout, with a small panel tag '(a)'.",
        "map_type": "reference",
        "main_subject": null,
        "subject_basis": "uncertain",
        "checks": [
          {
            "id": "VH-01",
            "status": "UNKNOWN",
            "evidence": "No title, legend, evaluation brief, or distinct repeated thematic overlay is present; the roundabout is an isolated feature and ordinary black linework.",
            "reason": "Without a stated or repeated-overlay subject, no reliable primary subject can be established."
          },
          {
            "id": "VH-02",
            "status": "NA",
            "evidence": "Only uniform black planimetric linework (buildings, roads, roundabout) is visible; there is no separate thematic layer distinct from the basemap.",
            "reason": "The trigger (distinct thematic layer plus supporting basemap) is absent."
          },
          {
            "id": "VH-03",
            "status": "NA",
            "evidence": "No title, legend, inset, scale bar, source note, north arrow, or web-map controls are visible; only a tiny panel tag '(a)' appears.",
            "reason": "None of the enumerated page elements exists, so hierarchy of page elements cannot be assessed."
          },
          {
            "id": "VH-04",
            "status": "NA",
            "evidence": "No thematic labels and no reference labels appear on the map (the '(a)' is a panel tag, not a map label).",
            "reason": "The trigger requiring coexisting thematic and reference labels is absent."
          },
          {
            "id": "VH-05",
            "status": "NA",
            "evidence": "No decorative overlays, ancillary graphics, or distracting non-basemap elements are present beyond the small panel tag '(a)'.",
            "reason": "No applicable distracting ancillary element exists to evaluate."
          }
        ]
      }
    },
    {
      "index": 3,
      "round": 2,
      "image": "building.png",
      "usage": {
        "input_tokens": 1535,
        "output_tokens": 1904,
        "total_tokens": 3439,
        "prompt_tokens": 1535,
        "completion_tokens": 1904,
        "response_token/s": 98.98,
        "prompt_token/s": 50062.17,
        "total_duration": 19346420583,
        "load_duration": 23352333,
        "prompt_eval_count": 1535,
        "prompt_eval_duration": 30661875,
        "eval_count": 1904,
        "eval_duration": 19236675708,
        "approximate_total": "0h0m19s"
      },
      "seconds": 20.447463035583496,
      "finish_reason": "stop",
      "raw_reply": "{\n  \"map_description\": \"Two-panel figure: a country-outline inset (A) linked by leader lines to a detailed land-cover basemap (B) bearing red point markers with two-letter codes, a north arrow and a 0-2 km scale bar.\",\n  \"map_type\": \"thematic\",\n  \"main_subject\": \"Point locations marked by red dots with two-letter codes\",\n  \"subject_basis\": \"inferred\",\n  \"checks\": [\n    {\n      \"id\": \"VH-01\",\n      \"status\": \"PASS\",\n      \"evidence\": \"No title or legend; the subject is inferred from a distinct repeated overlay of saturated red dots with white-haloed two-letter labels (AH, HL, VR, SA, EM, NP, JKI, QU, LA, WM, WP, KK, DO, HB, AZ, GE).\",\n      \"reason\": \"The repeated red-point overlay is the focal subject and is noticed as the marked feature set, ahead of any single ordinary basemap feature.\"\n    },\n    {\n      \"id\": \"VH-02\",\n      \"status\": \"FAIL\",\n      \"evidence\": \"Thematic layer = small red point markers; competing basemap = dense dark-gray urban patches and maroon road/rail lines, strongest in the central and upper-central map area.\",\n      \"reason\": \"The high-contrast dark built-up masses and the dense road network compete visually with the small red dots, making some thematic marks hard to locate despite remaining visible.\"\n    },\n    {\n      \"id\": \"VH-03\",\n      \"status\": \"PASS\",\n      \"evidence\": \"Visible page elements: inset panel A, north arrow (top right), and 0-2 km scale bar (bottom right); no title, legend or source note.\",\n      \"reason\": \"These ancillary elements are compact and placed at margins, guiding reading without drawing attention ahead of the mapped subject.\"\n    },\n    {\n      \"id\": \"VH-04\",\n      \"status\": \"NA\",\n      \"evidence\": \"Only one label role is present: the two-letter thematic codes in white boxes; the basemap carries no separate reference place-name text.\",\n      \"reason\": \"Thematic and reference labels do not coexist, so the label-hierarchy trigger is absent.\"\n    },\n    {\n      \"id\": \"VH-05\",\n      \"status\": \"PASS\",\n      \"evidence\": \"Ancillary elements (inset, north arrow, scale bar) are present and sit at the edges without covering the red markers or labels.\",\n      \"reason\": \"An applicable ancillary element exists and does not conspicuously distract from or hide important content.\"\n    }\n  ]\n}",
      "parsed": {
        "map_description": "Two-panel figure: a country-outline inset (A) linked by leader lines to a detailed land-cover basemap (B) bearing red point markers with two-letter codes, a north arrow and a 0-2 km scale bar.",
        "map_type": "thematic",
        "main_subject": "Point locations marked by red dots with two-letter codes",
        "subject_basis": "inferred",
        "checks": [
          {
            "id": "VH-01",
            "status": "PASS",
            "evidence": "No title or legend; the subject is inferred from a distinct repeated overlay of saturated red dots with white-haloed two-letter labels (AH, HL, VR, SA, EM, NP, JKI, QU, LA, WM, WP, KK, DO, HB, AZ, GE).",
            "reason": "The repeated red-point overlay is the focal subject and is noticed as the marked feature set, ahead of any single ordinary basemap feature."
          },
          {
            "id": "VH-02",
            "status": "FAIL",
            "evidence": "Thematic layer = small red point markers; competing basemap = dense dark-gray urban patches and maroon road/rail lines, strongest in the central and upper-central map area.",
            "reason": "The high-contrast dark built-up masses and the dense road network compete visually with the small red dots, making some thematic marks hard to locate despite remaining visible."
          },
          {
            "id": "VH-03",
            "status": "PASS",
            "evidence": "Visible page elements: inset panel A, north arrow (top right), and 0-2 km scale bar (bottom right); no title, legend or source note.",
            "reason": "These ancillary elements are compact and placed at margins, guiding reading without drawing attention ahead of the mapped subject."
          },
          {
            "id": "VH-04",
            "status": "NA",
            "evidence": "Only one label role is present: the two-letter thematic codes in white boxes; the basemap carries no separate reference place-name text.",
            "reason": "Thematic and reference labels do not coexist, so the label-hierarchy trigger is absent."
          },
          {
            "id": "VH-05",
            "status": "PASS",
            "evidence": "Ancillary elements (inset, north arrow, scale bar) are present and sit at the edges without covering the red markers or labels.",
            "reason": "An applicable ancillary element exists and does not conspicuously distract from or hide important content."
          }
        ]
      }
    },
    {
      "index": 4,
      "round": 2,
      "image": "simple.png",
      "usage": {
        "input_tokens": 1190,
        "output_tokens": 1217,
        "total_tokens": 2407,
        "prompt_tokens": 1190,
        "completion_tokens": 1217,
        "response_token/s": 105.67,
        "prompt_token/s": 42115.82,
        "total_duration": 11573195542,
        "load_duration": 5149583,
        "prompt_eval_count": 1190,
        "prompt_eval_duration": 28255417,
        "eval_count": 1217,
        "eval_duration": 11517245375,
        "approximate_total": "0h0m11s"
      },
      "seconds": 12.071537256240845,
      "finish_reason": "stop",
      "raw_reply": "{\n  \"map_description\": \"Black-and-white planimetric line map showing building outlines, roads, and a roundabout, with a small panel label 'a'.\",\n  \"map_type\": \"reference\",\n  \"main_subject\": null,\n  \"subject_basis\": \"uncertain\",\n  \"checks\": [\n    {\n      \"id\": \"VH-01\",\n      \"status\": \"UNKNOWN\",\n      \"evidence\": \"No title, legend, evaluation brief, or distinct repeated thematic overlay is present; the roundabout is an ordinary road junction and the rest is uniform planimetric linework.\",\n      \"reason\": \"With no stated or inferable subject from a repeated overlay, no reliable primary subject can be established.\"\n    },\n    {\n      \"id\": \"VH-02\",\n      \"status\": \"NA\",\n      \"evidence\": \"The image contains only a single layer of black linework (buildings, roads, roundabout); there is no separate thematic layer distinct from the basemap.\",\n      \"reason\": \"Theme-versus-basemap comparison requires a distinct thematic layer, which is absent.\"\n    },\n    {\n      \"id\": \"VH-03\",\n      \"status\": \"NA\",\n      \"evidence\": \"No title, legend, inset, scale bar, source note, north arrow, or web-map controls are visible; the only page element is a small circled panel letter 'a' in the lower-left corner.\",\n      \"reason\": \"None of the enumerated page elements exists, so hierarchy of page elements does not apply.\"\n    },\n    {\n      \"id\": \"VH-04\",\n      \"status\": \"NA\",\n      \"evidence\": \"No text labels of any kind (thematic or reference) appear on the map.\",\n      \"reason\": \"Label hierarchy requires coexisting thematic and reference labels; none are present.\"\n    },\n    {\n      \"id\": \"VH-05\",\n      \"status\": \"NA\",\n      \"evidence\": \"No distracting overlays, decorations, or ancillary elements are present; the panel letter 'a' is minor and obstructs no mapped content.\",\n      \"reason\": \"No unnecessary non-basemap element exists that could distract or hide information.\"\n    }\n  ]\n}",
      "parsed": {
        "map_description": "Black-and-white planimetric line map showing building outlines, roads, and a roundabout, with a small panel label 'a'.",
        "map_type": "reference",
        "main_subject": null,
        "subject_basis": "uncertain",
        "checks": [
          {
            "id": "VH-01",
            "status": "UNKNOWN",
            "evidence": "No title, legend, evaluation brief, or distinct repeated thematic overlay is present; the roundabout is an ordinary road junction and the rest is uniform planimetric linework.",
            "reason": "With no stated or inferable subject from a repeated overlay, no reliable primary subject can be established."
          },
          {
            "id": "VH-02",
            "status": "NA",
            "evidence": "The image contains only a single layer of black linework (buildings, roads, roundabout); there is no separate thematic layer distinct from the basemap.",
            "reason": "Theme-versus-basemap comparison requires a distinct thematic layer, which is absent."
          },
          {
            "id": "VH-03",
            "status": "NA",
            "evidence": "No title, legend, inset, scale bar, source note, north arrow, or web-map controls are visible; the only page element is a small circled panel letter 'a' in the lower-left corner.",
            "reason": "None of the enumerated page elements exists, so hierarchy of page elements does not apply."
          },
          {
            "id": "VH-04",
            "status": "NA",
            "evidence": "No text labels of any kind (thematic or reference) appear on the map.",
            "reason": "Label hierarchy requires coexisting thematic and reference labels; none are present."
          },
          {
            "id": "VH-05",
            "status": "NA",
            "evidence": "No distracting overlays, decorations, or ancillary elements are present; the panel letter 'a' is minor and obstructs no mapped content.",
            "reason": "No unnecessary non-basemap element exists that could distract or hide information."
          }
        ]
      }
    },
    {
      "index": 5,
      "round": 2,
      "image": "navigation.png",
      "usage": {
        "input_tokens": 1439,
        "output_tokens": 2127,
        "total_tokens": 3566,
        "prompt_tokens": 1439,
        "completion_tokens": 2127,
        "response_token/s": 99.29,
        "prompt_token/s": 40508.02,
        "total_duration": 21526956750,
        "load_duration": 21289041,
        "prompt_eval_count": 1439,
        "prompt_eval_duration": 35523833,
        "eval_count": 2127,
        "eval_duration": 21421226375,
        "approximate_total": "0h0m21s"
      },
      "seconds": 24.364755153656006,
      "finish_reason": "stop",
      "raw_reply": "{\n  \"map_description\": \"Web map of a city park (Stadsparken) showing a bright yellow dotted route overlay across the park and a red-green route line on the right near Repslagaren.\",\n  \"map_type\": \"thematic\",\n  \"main_subject\": \"A route/path marked by a repeated yellow dotted line and a red-green line\",\n  \"subject_basis\": \"inferred\",\n  \"checks\": [\n    {\n      \"id\": \"VH-01\",\n      \"status\": \"PASS\",\n      \"evidence\": \"Repeated bright yellow dots forming a line through Stadsparken plus a red/green line on the right define a route; the large green park is basemap context.\",\n      \"reason\": \"The saturated, repeated yellow markers are the most salient feature and establish the route subject, which wins over the surrounding park area.\"\n    },\n    {\n      \"id\": \"VH-02\",\n      \"status\": \"PASS\",\n      \"evidence\": \"Thematic layer = yellow dotted line + red/green route; competing basemap = dense gray building footprints and road network on the right (Södertull/Repslagaren).\",\n      \"reason\": \"On squint the high-saturation yellow dots dominate and are easy to follow; the basemap is light gray rather than dark/high-contrast, so the theme is clearly easier to notice.\"\n    },\n    {\n      \"id\": \"VH-03\",\n      \"status\": \"PASS\",\n      \"evidence\": \"Web-map controls (Karta/Satellit/OSM tabs, left zoom +/- buttons, bottom-left attribution link) are small and placed at the edges.\",\n      \"reason\": \"These interface elements are peripheral and do not draw attention ahead of the route subject or impair interpretation.\"\n    },\n    {\n      \"id\": \"VH-04\",\n      \"status\": \"NA\",\n      \"evidence\": \"Only reference labels (Stadsparken, Södertull, street names) are present; the route overlay carries no distinct thematic labels.\",\n      \"reason\": \"With a single label role (reference only), the dual-label comparison trigger is absent.\"\n    },\n    {\n      \"id\": \"VH-05\",\n      \"status\": \"PASS\",\n      \"evidence\": \"Ancillary web elements (zoom control, top tabs, attribution link) are present but confined to margins.\",\n      \"reason\": \"These applicable ancillary elements do not conspicuously distract from or hide the route or park content.\"\n    }\n  ]\n}",
      "parsed": {
        "map_description": "Web map of a city park (Stadsparken) showing a bright yellow dotted route overlay across the park and a red-green route line on the right near Repslagaren.",
        "map_type": "thematic",
        "main_subject": "A route/path marked by a repeated yellow dotted line and a red-green line",
        "subject_basis": "inferred",
        "checks": [
          {
            "id": "VH-01",
            "status": "PASS",
            "evidence": "Repeated bright yellow dots forming a line through Stadsparken plus a red/green line on the right define a route; the large green park is basemap context.",
            "reason": "The saturated, repeated yellow markers are the most salient feature and establish the route subject, which wins over the surrounding park area."
          },
          {
            "id": "VH-02",
            "status": "PASS",
            "evidence": "Thematic layer = yellow dotted line + red/green route; competing basemap = dense gray building footprints and road network on the right (Södertull/Repslagaren).",
            "reason": "On squint the high-saturation yellow dots dominate and are easy to follow; the basemap is light gray rather than dark/high-contrast, so the theme is clearly easier to notice."
          },
          {
            "id": "VH-03",
            "status": "PASS",
            "evidence": "Web-map controls (Karta/Satellit/OSM tabs, left zoom +/- buttons, bottom-left attribution link) are small and placed at the edges.",
            "reason": "These interface elements are peripheral and do not draw attention ahead of the route subject or impair interpretation."
          },
          {
            "id": "VH-04",
            "status": "NA",
            "evidence": "Only reference labels (Stadsparken, Södertull, street names) are present; the route overlay carries no distinct thematic labels.",
            "reason": "With a single label role (reference only), the dual-label comparison trigger is absent."
          },
          {
            "id": "VH-05",
            "status": "PASS",
            "evidence": "Ancillary web elements (zoom control, top tabs, attribution link) are present but confined to margins.",
            "reason": "These applicable ancillary elements do not conspicuously distract from or hide the route or park content."
          }
        ]
      }
    },
    {
      "index": 6,
      "round": 3,
      "image": "building.png",
      "usage": {
        "input_tokens": 1535,
        "output_tokens": 1491,
        "total_tokens": 3026,
        "prompt_tokens": 1535,
        "completion_tokens": 1491,
        "response_token/s": 99.51,
        "prompt_token/s": 158100731.28,
        "total_duration": 15059671875,
        "load_duration": 21791375,
        "prompt_eval_count": 1535,
        "prompt_eval_duration": 9709,
        "eval_count": 1491,
        "eval_duration": 14983807542,
        "approximate_total": "0h0m15s"
      },
      "seconds": 16.084940195083618,
      "finish_reason": "stop",
      "raw_reply": "```json\n{\n  \"map_description\": \"Two-panel figure: an inset outline map (A) locating a study area, and a main map (B) showing red point sites with two-letter codes over a land-cover/road basemap.\",\n  \"map_type\": \"thematic\",\n  \"main_subject\": \"Point sites marked by red dots with two-letter codes\",\n  \"subject_basis\": \"inferred\",\n  \"checks\": [\n    {\n      \"id\": \"VH-01\",\n      \"status\": \"PASS\",\n      \"evidence\": \"A distinct repeated overlay of red dots with white-boxed two-letter codes (AH, EM, NP, WM, etc.) recurs across panel B; no title/legend states the theme, so the subject is inferred from this repeated symbol.\",\n      \"reason\": \"The red point markers are the most distinctive repeated feature and serve as the focal subject over ordinary basemap linework.\"\n    },\n    {\n      \"id\": \"VH-02\",\n      \"status\": \"FAIL\",\n      \"evidence\": \"Thematic layer = small red dots with codes; competing basemap = dense dark built-up patches and the maroon road network, strongest in the central area around EM, NP, WM and KK.\",\n      \"reason\": \"The dark, high-contrast urban patches and dense road lines compete with the small red markers, making some thematic points hard to locate against the dark background in the central built-up region.\"\n    },\n    {\n      \"id\": \"VH-03\",\n      \"status\": \"PASS\",\n      \"evidence\": \"Visible page elements: inset panel A with a connecting leader line, a north arrow (top right), and a 0–2 km scale bar (bottom right); no title or legend present.\",\n      \"reason\": \"These elements are modest in size and contrast and guide reading (inset locates the area, arrow and scale orient) without drawing attention ahead of the mapped subject.\"\n    },\n    {\n      \"id\": \"VH-04\",\n      \"status\": \"NA\",\n      \"evidence\": \"The only labels on the map are the white-boxed two-letter thematic codes; no separate reference/place-name labels appear on the basemap.\",\n      \"reason\": \"Only one label role (thematic) is present, so the dual-label comparison trigger is absent.\"\n    },\n    {\n      \"id\": \"VH-05\",\n      \"status\": \"PASS\",\n      \"evidence\": \"Ancillary elements (inset A, leader line, north arrow, scale bar) are present and unobtrusive; no decorative or unnecessary overlay obscures the red markers or basemap.\",\n      \"reason\": \"Applicable ancillary elements exist and do not distract from or hide important content.\"\n    }\n  ]\n}\n```",
      "parsed": {
        "map_description": "Two-panel figure: an inset outline map (A) locating a study area, and a main map (B) showing red point sites with two-letter codes over a land-cover/road basemap.",
        "map_type": "thematic",
        "main_subject": "Point sites marked by red dots with two-letter codes",
        "subject_basis": "inferred",
        "checks": [
          {
            "id": "VH-01",
            "status": "PASS",
            "evidence": "A distinct repeated overlay of red dots with white-boxed two-letter codes (AH, EM, NP, WM, etc.) recurs across panel B; no title/legend states the theme, so the subject is inferred from this repeated symbol.",
            "reason": "The red point markers are the most distinctive repeated feature and serve as the focal subject over ordinary basemap linework."
          },
          {
            "id": "VH-02",
            "status": "FAIL",
            "evidence": "Thematic layer = small red dots with codes; competing basemap = dense dark built-up patches and the maroon road network, strongest in the central area around EM, NP, WM and KK.",
            "reason": "The dark, high-contrast urban patches and dense road lines compete with the small red markers, making some thematic points hard to locate against the dark background in the central built-up region."
          },
          {
            "id": "VH-03",
            "status": "PASS",
            "evidence": "Visible page elements: inset panel A with a connecting leader line, a north arrow (top right), and a 0–2 km scale bar (bottom right); no title or legend present.",
            "reason": "These elements are modest in size and contrast and guide reading (inset locates the area, arrow and scale orient) without drawing attention ahead of the mapped subject."
          },
          {
            "id": "VH-04",
            "status": "NA",
            "evidence": "The only labels on the map are the white-boxed two-letter thematic codes; no separate reference/place-name labels appear on the basemap.",
            "reason": "Only one label role (thematic) is present, so the dual-label comparison trigger is absent."
          },
          {
            "id": "VH-05",
            "status": "PASS",
            "evidence": "Ancillary elements (inset A, leader line, north arrow, scale bar) are present and unobtrusive; no decorative or unnecessary overlay obscures the red markers or basemap.",
            "reason": "Applicable ancillary elements exist and do not distract from or hide important content."
          }
        ]
      }
    },
    {
      "index": 7,
      "round": 3,
      "image": "simple.png",
      "usage": {
        "input_tokens": 1190,
        "output_tokens": 1569,
        "total_tokens": 2759,
        "prompt_tokens": 1190,
        "completion_tokens": 1569,
        "response_token/s": 103.86,
        "prompt_token/s": 55454587.82,
        "total_duration": 15135064084,
        "load_duration": 5986375,
        "prompt_eval_count": 1190,
        "prompt_eval_duration": 21459,
        "eval_count": 1569,
        "eval_duration": 15106963167,
        "approximate_total": "0h0m15s"
      },
      "seconds": 15.530961990356445,
      "finish_reason": "stop",
      "raw_reply": "{\n  \"map_description\": \"Black-and-white line map of a road network with building footprints and a roundabout, marked with a panel label '(a)'.\",\n  \"map_type\": \"reference\",\n  \"main_subject\": null,\n  \"subject_basis\": \"uncertain\",\n  \"checks\": [\n    {\n      \"id\": \"VH-01\",\n      \"status\": \"UNKNOWN\",\n      \"evidence\": \"No title, legend, evaluation brief, or distinct repeated thematic overlay is present; the first-notice feature is an ordinary roundabout/road junction with building outlines.\",\n      \"reason\": \"Ordinary linework and an isolated roundabout cannot establish a theme, so no reliable subject can be established.\"\n    },\n    {\n      \"id\": \"VH-02\",\n      \"status\": \"NA\",\n      \"evidence\": \"The image contains only uniform black linework (roads, buildings, roundabout); there is no separate thematic layer over a basemap.\",\n      \"reason\": \"Theme-versus-basemap comparison requires a distinct thematic layer, which is absent.\"\n    },\n    {\n      \"id\": \"VH-03\",\n      \"status\": \"NA\",\n      \"evidence\": \"No title, legend, inset, scale bar, source note, north arrow, or web-map controls are visible; only a small '(a)' panel marker appears in the lower-left corner.\",\n      \"reason\": \"None of the listed page elements that trigger this check are present.\"\n    },\n    {\n      \"id\": \"VH-04\",\n      \"status\": \"NA\",\n      \"evidence\": \"No thematic labels and no reference place-name labels appear on the map.\",\n      \"reason\": \"Label hierarchy requires coexisting thematic and reference labels; neither role is present.\"\n    },\n    {\n      \"id\": \"VH-05\",\n      \"status\": \"PASS\",\n      \"evidence\": \"The only ancillary page element is the small '(a)' panel marker in the lower-left corner, which sits in empty space and does not cover any roads, buildings, or the roundabout.\",\n      \"reason\": \"An applicable ancillary element exists and does not distract from or hide important mapped content.\"\n    }\n  ]\n}",
      "parsed": {
        "map_description": "Black-and-white line map of a road network with building footprints and a roundabout, marked with a panel label '(a)'.",
        "map_type": "reference",
        "main_subject": null,
        "subject_basis": "uncertain",
        "checks": [
          {
            "id": "VH-01",
            "status": "UNKNOWN",
            "evidence": "No title, legend, evaluation brief, or distinct repeated thematic overlay is present; the first-notice feature is an ordinary roundabout/road junction with building outlines.",
            "reason": "Ordinary linework and an isolated roundabout cannot establish a theme, so no reliable subject can be established."
          },
          {
            "id": "VH-02",
            "status": "NA",
            "evidence": "The image contains only uniform black linework (roads, buildings, roundabout); there is no separate thematic layer over a basemap.",
            "reason": "Theme-versus-basemap comparison requires a distinct thematic layer, which is absent."
          },
          {
            "id": "VH-03",
            "status": "NA",
            "evidence": "No title, legend, inset, scale bar, source note, north arrow, or web-map controls are visible; only a small '(a)' panel marker appears in the lower-left corner.",
            "reason": "None of the listed page elements that trigger this check are present."
          },
          {
            "id": "VH-04",
            "status": "NA",
            "evidence": "No thematic labels and no reference place-name labels appear on the map.",
            "reason": "Label hierarchy requires coexisting thematic and reference labels; neither role is present."
          },
          {
            "id": "VH-05",
            "status": "PASS",
            "evidence": "The only ancillary page element is the small '(a)' panel marker in the lower-left corner, which sits in empty space and does not cover any roads, buildings, or the roundabout.",
            "reason": "An applicable ancillary element exists and does not distract from or hide important mapped content."
          }
        ]
      }
    },
    {
      "index": 8,
      "round": 3,
      "image": "navigation.png",
      "usage": {
        "input_tokens": 1439,
        "output_tokens": 1698,
        "total_tokens": 3137,
        "prompt_tokens": 1439,
        "completion_tokens": 1698,
        "response_token/s": 101.19,
        "prompt_token/s": 142715461.67,
        "total_duration": 16849935917,
        "load_duration": 20668250,
        "prompt_eval_count": 1439,
        "prompt_eval_duration": 10083,
        "eval_count": 1698,
        "eval_duration": 16780629125,
        "approximate_total": "0h0m16s"
      },
      "seconds": 17.798660039901733,
      "finish_reason": "stop",
      "raw_reply": "{\n  \"map_description\": \"Web map of a city park (Stadsparken) showing a yellow dotted route overlay across the green park area, with surrounding streets, buildings, and standard map controls.\",\n  \"map_type\": \"thematic\",\n  \"main_subject\": \"A route/path through Stadsparken marked by a repeated yellow dotted line\",\n  \"subject_basis\": \"inferred\",\n  \"checks\": [\n    {\n      \"id\": \"VH-01\",\n      \"status\": \"PASS\",\n      \"evidence\": \"A distinct repeated overlay of bright yellow dots forms a continuous line across the park; this is the most salient linear feature and reads as the emphasized subject over the green park basemap.\",\n      \"reason\": \"Subject inferred from the repeated yellow-dot overlay; the thematic route wins as the primary noticed feature.\"\n    },\n    {\n      \"id\": \"VH-02\",\n      \"status\": \"PASS\",\n      \"evidence\": \"Thematic layer = high-saturation yellow dotted line; competing basemap = light-green park and gray building blocks. The yellow dots are bright and easy to follow across the whole park without being lost to the basemap.\",\n      \"reason\": \"The theme is clearly easier to notice and follow than the supporting basemap.\"\n    },\n    {\n      \"id\": \"VH-03\",\n      \"status\": \"PASS\",\n      \"evidence\": \"Web-map controls (Karta/Satellit/OSM tabs, zoom +/- buttons, attribution link) sit at the edges and are standard; they do not outweigh or obscure the mapped route.\",\n      \"reason\": \"Page/interface elements guide reading and do not draw attention ahead of the subject.\"\n    },\n    {\n      \"id\": \"VH-04\",\n      \"status\": \"NA\",\n      \"evidence\": \"Only reference labels are present (e.g., Stadsparken, street names, Sankt Måns-lyckan); the yellow route has no distinct thematic text label, so only one label role exists.\",\n      \"reason\": \"No coexisting thematic and reference label sets to compare.\"\n    },\n    {\n      \"id\": \"VH-05\",\n      \"status\": \"PASS\",\n      \"evidence\": \"Ancillary elements (top tabs, left zoom control, bottom-left attribution link) are present but small and peripheral; none hides or conspicuously distracts from the route or park content.\",\n      \"reason\": \"Applicable ancillary elements exist and do not distract.\"\n    }\n  ]\n}",
      "parsed": {
        "map_description": "Web map of a city park (Stadsparken) showing a yellow dotted route overlay across the green park area, with surrounding streets, buildings, and standard map controls.",
        "map_type": "thematic",
        "main_subject": "A route/path through Stadsparken marked by a repeated yellow dotted line",
        "subject_basis": "inferred",
        "checks": [
          {
            "id": "VH-01",
            "status": "PASS",
            "evidence": "A distinct repeated overlay of bright yellow dots forms a continuous line across the park; this is the most salient linear feature and reads as the emphasized subject over the green park basemap.",
            "reason": "Subject inferred from the repeated yellow-dot overlay; the thematic route wins as the primary noticed feature."
          },
          {
            "id": "VH-02",
            "status": "PASS",
            "evidence": "Thematic layer = high-saturation yellow dotted line; competing basemap = light-green park and gray building blocks. The yellow dots are bright and easy to follow across the whole park without being lost to the basemap.",
            "reason": "The theme is clearly easier to notice and follow than the supporting basemap."
          },
          {
            "id": "VH-03",
            "status": "PASS",
            "evidence": "Web-map controls (Karta/Satellit/OSM tabs, zoom +/- buttons, attribution link) sit at the edges and are standard; they do not outweigh or obscure the mapped route.",
            "reason": "Page/interface elements guide reading and do not draw attention ahead of the subject."
          },
          {
            "id": "VH-04",
            "status": "NA",
            "evidence": "Only reference labels are present (e.g., Stadsparken, street names, Sankt Måns-lyckan); the yellow route has no distinct thematic text label, so only one label role exists.",
            "reason": "No coexisting thematic and reference label sets to compare."
          },
          {
            "id": "VH-05",
            "status": "PASS",
            "evidence": "Ancillary elements (top tabs, left zoom control, bottom-left attribution link) are present but small and peripheral; none hides or conspicuously distracts from the route or park content.",
            "reason": "Applicable ancillary elements exist and do not distract."
          }
        ]
      }
    }
  ],
  "summary": {
    "completed_calls": 9,
    "planned_calls": 9,
    "usage_total": {
      "input_tokens": 12492,
      "output_tokens": 15561,
      "total_tokens": 28053
    },
    "items": [
      {
        "image": "navigation.png",
        "id": "VH-01",
        "name": "Purpose-aligned emphasis",
        "vote": "PASS",
        "agreement": 3,
        "counts": {
          "PASS": 3
        },
        "trials": [
          {
            "round": 1,
            "status": "PASS",
            "evidence": "A repeated yellow-dot overlay traces a path across the park and along the right edge to a red marker; this distinct overlay is the most salient feature.",
            "reason": "The inferred route subject (yellow dots) wins over the larger green park background, so emphasis matches the subject.",
            "trial": 1
          },
          {
            "round": 2,
            "status": "PASS",
            "evidence": "Repeated bright yellow dots forming a line through Stadsparken plus a red/green line on the right define a route; the large green park is basemap context.",
            "reason": "The saturated, repeated yellow markers are the most salient feature and establish the route subject, which wins over the surrounding park area.",
            "trial": 5
          },
          {
            "round": 3,
            "status": "PASS",
            "evidence": "A distinct repeated overlay of bright yellow dots forms a continuous line across the park; this is the most salient linear feature and reads as the emphasized subject over the green park basemap.",
            "reason": "Subject inferred from the repeated yellow-dot overlay; the thematic route wins as the primary noticed feature.",
            "trial": 8
          }
        ]
      },
      {
        "image": "navigation.png",
        "id": "VH-02",
        "name": "Theme versus basemap",
        "vote": "PASS",
        "agreement": 3,
        "counts": {
          "PASS": 3
        },
        "trials": [
          {
            "round": 1,
            "status": "PASS",
            "evidence": "Thematic layer = high-saturation yellow dotted line; competing basemap = light-gray building blocks and white/yellow street network (e.g., right side near Repslagaren).",
            "reason": "The bright yellow dots are easier to notice and follow than the lighter, lower-contrast basemap, so the theme dominates.",
            "trial": 1
          },
          {
            "round": 2,
            "status": "PASS",
            "evidence": "Thematic layer = yellow dotted line + red/green route; competing basemap = dense gray building footprints and road network on the right (Södertull/Repslagaren).",
            "reason": "On squint the high-saturation yellow dots dominate and are easy to follow; the basemap is light gray rather than dark/high-contrast, so the theme is clearly easier to notice.",
            "trial": 5
          },
          {
            "round": 3,
            "status": "PASS",
            "evidence": "Thematic layer = high-saturation yellow dotted line; competing basemap = light-green park and gray building blocks. The yellow dots are bright and easy to follow across the whole park without being lost to the basemap.",
            "reason": "The theme is clearly easier to notice and follow than the supporting basemap.",
            "trial": 8
          }
        ]
      },
      {
        "image": "navigation.png",
        "id": "VH-03",
        "name": "Page-element hierarchy",
        "vote": "PASS",
        "agreement": 3,
        "counts": {
          "PASS": 3
        },
        "trials": [
          {
            "round": 1,
            "status": "PASS",
            "evidence": "Web-map controls are visible: zoom +/- at top-left, Karta/Satellit/OSM tabs at top-right, attribution text at bottom corners.",
            "reason": "These interface elements are small, corner-placed, and guide reading without drawing attention ahead of the mapped route.",
            "trial": 1
          },
          {
            "round": 2,
            "status": "PASS",
            "evidence": "Web-map controls (Karta/Satellit/OSM tabs, left zoom +/- buttons, bottom-left attribution link) are small and placed at the edges.",
            "reason": "These interface elements are peripheral and do not draw attention ahead of the route subject or impair interpretation.",
            "trial": 5
          },
          {
            "round": 3,
            "status": "PASS",
            "evidence": "Web-map controls (Karta/Satellit/OSM tabs, zoom +/- buttons, attribution link) sit at the edges and are standard; they do not outweigh or obscure the mapped route.",
            "reason": "Page/interface elements guide reading and do not draw attention ahead of the subject.",
            "trial": 8
          }
        ]
      },
      {
        "image": "navigation.png",
        "id": "VH-04",
        "name": "Label hierarchy",
        "vote": "NA",
        "agreement": 3,
        "counts": {
          "NA": 3
        },
        "trials": [
          {
            "round": 1,
            "status": "NA",
            "evidence": "Only reference labels appear (street names like Svanegatan, Ringvägen and area names like Stadsparken); the yellow route carries no separate label set.",
            "reason": "With a single label role (reference only), the dual-role label-hierarchy trigger is absent.",
            "trial": 1
          },
          {
            "round": 2,
            "status": "NA",
            "evidence": "Only reference labels (Stadsparken, Södertull, street names) are present; the route overlay carries no distinct thematic labels.",
            "reason": "With a single label role (reference only), the dual-label comparison trigger is absent.",
            "trial": 5
          },
          {
            "round": 3,
            "status": "NA",
            "evidence": "Only reference labels are present (e.g., Stadsparken, street names, Sankt Måns-lyckan); the yellow route has no distinct thematic text label, so only one label role exists.",
            "reason": "No coexisting thematic and reference label sets to compare.",
            "trial": 8
          }
        ]
      },
      {
        "image": "navigation.png",
        "id": "VH-05",
        "name": "Non-basemap clutter",
        "vote": "PASS",
        "agreement": 3,
        "counts": {
          "PASS": 3
        },
        "trials": [
          {
            "round": 1,
            "status": "PASS",
            "evidence": "Ancillary page elements (zoom control, map-type tabs, attribution lines) sit in corners over empty map margins.",
            "reason": "These non-basemap elements exist but do not conspicuously distract or hide important map content.",
            "trial": 1
          },
          {
            "round": 2,
            "status": "PASS",
            "evidence": "Ancillary web elements (zoom control, top tabs, attribution link) are present but confined to margins.",
            "reason": "These applicable ancillary elements do not conspicuously distract from or hide the route or park content.",
            "trial": 5
          },
          {
            "round": 3,
            "status": "PASS",
            "evidence": "Ancillary elements (top tabs, left zoom control, bottom-left attribution link) are present but small and peripheral; none hides or conspicuously distracts from the route or park content.",
            "reason": "Applicable ancillary elements exist and do not distract.",
            "trial": 8
          }
        ]
      },
      {
        "image": "simple.png",
        "id": "VH-01",
        "name": "Purpose-aligned emphasis",
        "vote": "UNKNOWN",
        "agreement": 3,
        "counts": {
          "UNKNOWN": 3
        },
        "trials": [
          {
            "round": 1,
            "status": "UNKNOWN",
            "evidence": "No title, legend, evaluation brief, or distinct repeated thematic overlay is present; the roundabout is an isolated feature and ordinary black linework.",
            "reason": "Without a stated or repeated-overlay subject, no reliable primary subject can be established.",
            "trial": 2
          },
          {
            "round": 2,
            "status": "UNKNOWN",
            "evidence": "No title, legend, evaluation brief, or distinct repeated thematic overlay is present; the roundabout is an ordinary road junction and the rest is uniform planimetric linework.",
            "reason": "With no stated or inferable subject from a repeated overlay, no reliable primary subject can be established.",
            "trial": 4
          },
          {
            "round": 3,
            "status": "UNKNOWN",
            "evidence": "No title, legend, evaluation brief, or distinct repeated thematic overlay is present; the first-notice feature is an ordinary roundabout/road junction with building outlines.",
            "reason": "Ordinary linework and an isolated roundabout cannot establish a theme, so no reliable subject can be established.",
            "trial": 7
          }
        ]
      },
      {
        "image": "simple.png",
        "id": "VH-02",
        "name": "Theme versus basemap",
        "vote": "NA",
        "agreement": 3,
        "counts": {
          "NA": 3
        },
        "trials": [
          {
            "round": 1,
            "status": "NA",
            "evidence": "Only uniform black planimetric linework (buildings, roads, roundabout) is visible; there is no separate thematic layer distinct from the basemap.",
            "reason": "The trigger (distinct thematic layer plus supporting basemap) is absent.",
            "trial": 2
          },
          {
            "round": 2,
            "status": "NA",
            "evidence": "The image contains only a single layer of black linework (buildings, roads, roundabout); there is no separate thematic layer distinct from the basemap.",
            "reason": "Theme-versus-basemap comparison requires a distinct thematic layer, which is absent.",
            "trial": 4
          },
          {
            "round": 3,
            "status": "NA",
            "evidence": "The image contains only uniform black linework (roads, buildings, roundabout); there is no separate thematic layer over a basemap.",
            "reason": "Theme-versus-basemap comparison requires a distinct thematic layer, which is absent.",
            "trial": 7
          }
        ]
      },
      {
        "image": "simple.png",
        "id": "VH-03",
        "name": "Page-element hierarchy",
        "vote": "NA",
        "agreement": 3,
        "counts": {
          "NA": 3
        },
        "trials": [
          {
            "round": 1,
            "status": "NA",
            "evidence": "No title, legend, inset, scale bar, source note, north arrow, or web-map controls are visible; only a tiny panel tag '(a)' appears.",
            "reason": "None of the enumerated page elements exists, so hierarchy of page elements cannot be assessed.",
            "trial": 2
          },
          {
            "round": 2,
            "status": "NA",
            "evidence": "No title, legend, inset, scale bar, source note, north arrow, or web-map controls are visible; the only page element is a small circled panel letter 'a' in the lower-left corner.",
            "reason": "None of the enumerated page elements exists, so hierarchy of page elements does not apply.",
            "trial": 4
          },
          {
            "round": 3,
            "status": "NA",
            "evidence": "No title, legend, inset, scale bar, source note, north arrow, or web-map controls are visible; only a small '(a)' panel marker appears in the lower-left corner.",
            "reason": "None of the listed page elements that trigger this check are present.",
            "trial": 7
          }
        ]
      },
      {
        "image": "simple.png",
        "id": "VH-04",
        "name": "Label hierarchy",
        "vote": "NA",
        "agreement": 3,
        "counts": {
          "NA": 3
        },
        "trials": [
          {
            "round": 1,
            "status": "NA",
            "evidence": "No thematic labels and no reference labels appear on the map (the '(a)' is a panel tag, not a map label).",
            "reason": "The trigger requiring coexisting thematic and reference labels is absent.",
            "trial": 2
          },
          {
            "round": 2,
            "status": "NA",
            "evidence": "No text labels of any kind (thematic or reference) appear on the map.",
            "reason": "Label hierarchy requires coexisting thematic and reference labels; none are present.",
            "trial": 4
          },
          {
            "round": 3,
            "status": "NA",
            "evidence": "No thematic labels and no reference place-name labels appear on the map.",
            "reason": "Label hierarchy requires coexisting thematic and reference labels; neither role is present.",
            "trial": 7
          }
        ]
      },
      {
        "image": "simple.png",
        "id": "VH-05",
        "name": "Non-basemap clutter",
        "vote": "NA",
        "agreement": 2,
        "counts": {
          "NA": 2,
          "PASS": 1
        },
        "trials": [
          {
            "round": 1,
            "status": "NA",
            "evidence": "No decorative overlays, ancillary graphics, or distracting non-basemap elements are present beyond the small panel tag '(a)'.",
            "reason": "No applicable distracting ancillary element exists to evaluate.",
            "trial": 2
          },
          {
            "round": 2,
            "status": "NA",
            "evidence": "No distracting overlays, decorations, or ancillary elements are present; the panel letter 'a' is minor and obstructs no mapped content.",
            "reason": "No unnecessary non-basemap element exists that could distract or hide information.",
            "trial": 4
          },
          {
            "round": 3,
            "status": "PASS",
            "evidence": "The only ancillary page element is the small '(a)' panel marker in the lower-left corner, which sits in empty space and does not cover any roads, buildings, or the roundabout.",
            "reason": "An applicable ancillary element exists and does not distract from or hide important mapped content.",
            "trial": 7
          }
        ]
      },
      {
        "image": "building.png",
        "id": "VH-01",
        "name": "Purpose-aligned emphasis",
        "vote": "PASS",
        "agreement": 3,
        "counts": {
          "PASS": 3
        },
        "trials": [
          {
            "round": 1,
            "status": "PASS",
            "evidence": "A distinct repeated overlay of red dots with white two-letter label boxes (AH, EM, NP, WM, etc.) establishes the subject; no title/legend present, so subject is inferred. No competing secondary thematic feature exists, so the point overlay is the primary subject.",
            "reason": "Subject is reliably inferred from the repeated point overlay and is not displaced by any other mapped theme.",
            "trial": 0
          },
          {
            "round": 2,
            "status": "PASS",
            "evidence": "No title or legend; the subject is inferred from a distinct repeated overlay of saturated red dots with white-haloed two-letter labels (AH, HL, VR, SA, EM, NP, JKI, QU, LA, WM, WP, KK, DO, HB, AZ, GE).",
            "reason": "The repeated red-point overlay is the focal subject and is noticed as the marked feature set, ahead of any single ordinary basemap feature.",
            "trial": 3
          },
          {
            "round": 3,
            "status": "PASS",
            "evidence": "A distinct repeated overlay of red dots with white-boxed two-letter codes (AH, EM, NP, WM, etc.) recurs across panel B; no title/legend states the theme, so the subject is inferred from this repeated symbol.",
            "reason": "The red point markers are the most distinctive repeated feature and serve as the focal subject over ordinary basemap linework.",
            "trial": 6
          }
        ]
      },
      {
        "image": "building.png",
        "id": "VH-02",
        "name": "Theme versus basemap",
        "vote": "FAIL",
        "agreement": 3,
        "counts": {
          "FAIL": 3
        },
        "trials": [
          {
            "round": 1,
            "status": "FAIL",
            "evidence": "Thematic layer = small red point markers; competing basemap = dense dark built-up patches and the maroon road network, strongest across the central and upper map. On squint the dark urban blobs and road lines dominate, and the tiny red dots are hard to locate against them despite remaining visible.",
            "reason": "High-contrast, dense dark basemap features compete with and obscure the thematic points.",
            "trial": 0
          },
          {
            "round": 2,
            "status": "FAIL",
            "evidence": "Thematic layer = small red point markers; competing basemap = dense dark-gray urban patches and maroon road/rail lines, strongest in the central and upper-central map area.",
            "reason": "The high-contrast dark built-up masses and the dense road network compete visually with the small red dots, making some thematic marks hard to locate despite remaining visible.",
            "trial": 3
          },
          {
            "round": 3,
            "status": "FAIL",
            "evidence": "Thematic layer = small red dots with codes; competing basemap = dense dark built-up patches and the maroon road network, strongest in the central area around EM, NP, WM and KK.",
            "reason": "The dark, high-contrast urban patches and dense road lines compete with the small red markers, making some thematic points hard to locate against the dark background in the central built-up region.",
            "trial": 6
          }
        ]
      },
      {
        "image": "building.png",
        "id": "VH-03",
        "name": "Page-element hierarchy",
        "vote": "PASS",
        "agreement": 3,
        "counts": {
          "PASS": 3
        },
        "trials": [
          {
            "round": 1,
            "status": "PASS",
            "evidence": "Visible page elements: locator inset (A), north arrow (top-right), and 0-2 km scale bar (bottom-right). All are small, low-contrast, and placed at margins, guiding reading without overpowering the mapped points.",
            "reason": "Ancillary page elements support interpretation and do not draw attention ahead of the subject.",
            "trial": 0
          },
          {
            "round": 2,
            "status": "PASS",
            "evidence": "Visible page elements: inset panel A, north arrow (top right), and 0-2 km scale bar (bottom right); no title, legend or source note.",
            "reason": "These ancillary elements are compact and placed at margins, guiding reading without drawing attention ahead of the mapped subject.",
            "trial": 3
          },
          {
            "round": 3,
            "status": "PASS",
            "evidence": "Visible page elements: inset panel A with a connecting leader line, a north arrow (top right), and a 0–2 km scale bar (bottom right); no title or legend present.",
            "reason": "These elements are modest in size and contrast and guide reading (inset locates the area, arrow and scale orient) without drawing attention ahead of the mapped subject.",
            "trial": 6
          }
        ]
      },
      {
        "image": "building.png",
        "id": "VH-04",
        "name": "Label hierarchy",
        "vote": "NA",
        "agreement": 3,
        "counts": {
          "NA": 3
        },
        "trials": [
          {
            "round": 1,
            "status": "NA",
            "evidence": "Only one label role is present: the white-boxed two-letter thematic codes. No separate reference/place-name labels appear on the basemap.",
            "reason": "Thematic and reference labels do not coexist, so label-hierarchy comparison is not applicable.",
            "trial": 0
          },
          {
            "round": 2,
            "status": "NA",
            "evidence": "Only one label role is present: the two-letter thematic codes in white boxes; the basemap carries no separate reference place-name text.",
            "reason": "Thematic and reference labels do not coexist, so the label-hierarchy trigger is absent.",
            "trial": 3
          },
          {
            "round": 3,
            "status": "NA",
            "evidence": "The only labels on the map are the white-boxed two-letter thematic codes; no separate reference/place-name labels appear on the basemap.",
            "reason": "Only one label role (thematic) is present, so the dual-label comparison trigger is absent.",
            "trial": 6
          }
        ]
      },
      {
        "image": "building.png",
        "id": "VH-05",
        "name": "Non-basemap clutter",
        "vote": "PASS",
        "agreement": 3,
        "counts": {
          "PASS": 3
        },
        "trials": [
          {
            "round": 1,
            "status": "PASS",
            "evidence": "Ancillary elements (inset, north arrow, scale bar) are present and unobtrusive; none hides or distracts from the red point sites or basemap content.",
            "reason": "Applicable ancillary elements exist and do not conspicuously distract or obstruct important information.",
            "trial": 0
          },
          {
            "round": 2,
            "status": "PASS",
            "evidence": "Ancillary elements (inset, north arrow, scale bar) are present and sit at the edges without covering the red markers or labels.",
            "reason": "An applicable ancillary element exists and does not conspicuously distract from or hide important content.",
            "trial": 3
          },
          {
            "round": 3,
            "status": "PASS",
            "evidence": "Ancillary elements (inset A, leader line, north arrow, scale bar) are present and unobtrusive; no decorative or unnecessary overlay obscures the red markers or basemap.",
            "reason": "Applicable ancillary elements exist and do not distract from or hide important content.",
            "trial": 6
          }
        ]
      }
    ],
    "ground_truth": null,
    "accuracy": null
  }
};
