window.vhV1 = {
  "version": "v1",
  "model": "qwen4:latest",
  "endpoint": "https://i3admins-mac-studio.tail0cf5a7.ts.net/api/chat/completions",
  "temperature": 0,
  "max_tokens": 8192,
  "web_search": false,
  "rounds": 3,
  "seed": 243247902802379,
  "image_hashes": {
    "navigation.png": "afb8ac954cde2ddd889967d5b9c92bc9db5f3f68d81c6801cd58763fe511c659",
    "simple.png": "d1c24e0c6559663b137ca656f053fc9ee970e2ba1cafb030c65a95007f76f0d3",
    "building.png": "87c1b5ebd2560fefbb88ef091ff3968dfa1960b706b6f21b40328026900fa01c"
  },
  "prompt": "Evaluate the attached map image for visual hierarchy only. Use only visible content and the five project check items below. Do not use web search, outside map metadata, or assumptions about a missing legend or intended subject. For multi-panel images, identify the main map and consider insets as layout elements. A highlighted route or point is only a likely subject when the image gives enough evidence.\n\nFor EACH item return exactly one status: PASS, FAIL, NA, or UNKNOWN. PASS means the item applies and visible evidence supports it. FAIL requires a specific visible counterexample. NA means the stated trigger is absent. UNKNOWN means the trigger or purpose cannot be established from the image. Never turn NA or UNKNOWN into PASS. Each item gets one judgement; source statements are supporting evidence, not extra votes.\n\nItems:\nVH-01 Purpose-aligned emphasis: The most visually prominent mapped content matches the map's stated or clearly identifiable main subject. FAIL only when a supporting feature dominates while the main subject is subordinate; UNKNOWN if the subject cannot be established.\nVH-02 Theme versus basemap: For a thematic map with both thematic and supporting features, the theme remains more prominent. FAIL when basemap features draw attention away from or obscure the theme. NA for a reference map or when the comparison is absent.\nVH-03 Layout supports attention: Visible title, legend, inset, scale, and other page elements support the intended reading order. FAIL only when a secondary element attracts attention ahead of the subject and disrupts interpretation. Purposeful imbalance can PASS. NA if no relevant layout elements are visible.\nVH-04 Label emphasis: When thematic and reference labels coexist, thematic labels are more prominent and remain legible. FAIL if reference labels dominate or obscure thematic content. NA if the two kinds of labels do not coexist.\nVH-05 Distracting elements: Visible elements support the map purpose. FAIL only if an unnecessary element creates conspicuous clutter or hides important information. Do not fail a map merely because it has optional elements. UNKNOWN if purpose is unclear.\n\nReturn one JSON object only, with keys map_description (one short sentence), map_type (thematic/reference/uncertain), main_subject (short text or null), and checks (array of exactly five objects). Each check object must have id, status, evidence, and reason. Evidence must name visible features or text, or state what is missing; keep it concise. Do not add a global PASS/FAIL or new check IDs.\n",
  "items": [
    [
      "VH-01",
      "Purpose-aligned emphasis",
      "The most visually prominent mapped content matches the map's stated or clearly identifiable main subject. FAIL only when a supporting feature dominates while the main subject is subordinate; UNKNOWN if the subject cannot be established."
    ],
    [
      "VH-02",
      "Theme versus basemap",
      "For a thematic map with both thematic and supporting features, the theme remains more prominent. FAIL when basemap features draw attention away from or obscure the theme. NA for a reference map or when the comparison is absent."
    ],
    [
      "VH-03",
      "Layout supports attention",
      "Visible title, legend, inset, scale, and other page elements support the intended reading order. FAIL only when a secondary element attracts attention ahead of the subject and disrupts interpretation. Purposeful imbalance can PASS. NA if no relevant layout elements are visible."
    ],
    [
      "VH-04",
      "Label emphasis",
      "When thematic and reference labels coexist, thematic labels are more prominent and remain legible. FAIL if reference labels dominate or obscure thematic content. NA if the two kinds of labels do not coexist."
    ],
    [
      "VH-05",
      "Distracting elements",
      "Visible elements support the map purpose. FAIL only if an unnecessary element creates conspicuous clutter or hides important information. Do not fail a map merely because it has optional elements. UNKNOWN if purpose is unclear."
    ]
  ],
  "script_sha256": "6d8ebc2eb52bf595347931c4a7422c360c8215913fd6c1bb4c316c42299674b5",
  "trials": [
    {
      "index": 0,
      "round": 1,
      "image": "simple.png",
      "usage": {
        "input_tokens": 789,
        "output_tokens": 1200,
        "total_tokens": 1989,
        "prompt_tokens": 789,
        "completion_tokens": 1200,
        "response_token/s": 85.6,
        "prompt_token/s": 365.57,
        "total_duration": 20514669042,
        "load_duration": 4324623334,
        "prompt_eval_count": 789,
        "prompt_eval_duration": 2158250417,
        "eval_count": 1200,
        "eval_duration": 14019254834,
        "approximate_total": "0h0m20s"
      },
      "seconds": 21.135613918304443,
      "finish_reason": "stop",
      "raw_reply": "{\n  \"map_description\": \"A black-and-white line planimetric map showing building footprints, road lines, and a detailed roundabout on the right.\",\n  \"map_type\": \"uncertain\",\n  \"main_subject\": null,\n  \"checks\": [\n    {\n      \"id\": \"VH-01\",\n      \"status\": \"UNKNOWN\",\n      \"evidence\": \"No title, legend, or caption; only a panel label 'a' is visible.\",\n      \"reason\": \"The main subject cannot be established from the image, so emphasis alignment cannot be judged.\"\n    },\n    {\n      \"id\": \"VH-02\",\n      \"status\": \"NA\",\n      \"evidence\": \"No thematic layer is distinguishable from the base line features; no legend present.\",\n      \"reason\": \"Comparison between theme and basemap is absent.\"\n    },\n    {\n      \"id\": \"VH-03\",\n      \"status\": \"NA\",\n      \"evidence\": \"Only a small corner panel label 'a' is visible; no title, legend, inset, or scale bar.\",\n      \"reason\": \"No relevant layout elements are present to support or disrupt reading order.\"\n    },\n    {\n      \"id\": \"VH-04\",\n      \"status\": \"NA\",\n      \"evidence\": \"No text labels of either kind appear on the map.\",\n      \"reason\": \"Thematic and reference labels do not coexist.\"\n    },\n    {\n      \"id\": \"VH-05\",\n      \"status\": \"UNKNOWN\",\n      \"evidence\": \"Map purpose is not stated and no legend or title is visible.\",\n      \"reason\": \"With the purpose unclear, distracting-element judgement cannot be resolved.\"\n    }\n  ]\n}",
      "parsed": {
        "map_description": "A black-and-white line planimetric map showing building footprints, road lines, and a detailed roundabout on the right.",
        "map_type": "uncertain",
        "main_subject": null,
        "checks": [
          {
            "id": "VH-01",
            "status": "UNKNOWN",
            "evidence": "No title, legend, or caption; only a panel label 'a' is visible.",
            "reason": "The main subject cannot be established from the image, so emphasis alignment cannot be judged."
          },
          {
            "id": "VH-02",
            "status": "NA",
            "evidence": "No thematic layer is distinguishable from the base line features; no legend present.",
            "reason": "Comparison between theme and basemap is absent."
          },
          {
            "id": "VH-03",
            "status": "NA",
            "evidence": "Only a small corner panel label 'a' is visible; no title, legend, inset, or scale bar.",
            "reason": "No relevant layout elements are present to support or disrupt reading order."
          },
          {
            "id": "VH-04",
            "status": "NA",
            "evidence": "No text labels of either kind appear on the map.",
            "reason": "Thematic and reference labels do not coexist."
          },
          {
            "id": "VH-05",
            "status": "UNKNOWN",
            "evidence": "Map purpose is not stated and no legend or title is visible.",
            "reason": "With the purpose unclear, distracting-element judgement cannot be resolved."
          }
        ]
      }
    },
    {
      "index": 1,
      "round": 1,
      "image": "navigation.png",
      "usage": {
        "input_tokens": 1038,
        "output_tokens": 1417,
        "total_tokens": 2455,
        "prompt_tokens": 1038,
        "completion_tokens": 1417,
        "response_token/s": 89.15,
        "prompt_token/s": 1223.33,
        "total_duration": 16811060250,
        "load_duration": 20287750,
        "prompt_eval_count": 1038,
        "prompt_eval_duration": 848503250,
        "eval_count": 1417,
        "eval_duration": 15894509833,
        "approximate_total": "0h0m16s"
      },
      "seconds": 17.492281198501587,
      "finish_reason": "stop",
      "raw_reply": "{\n  \"map_description\": \"A city map with a highlighted yellow dotted route linking a green start point to a red end point near Repslagaren, overlaid on a street and park basemap.\",\n  \"map_type\": \"thematic\",\n  \"main_subject\": \"Highlighted route between the green and red markers\",\n  \"checks\": [\n    {\n      \"id\": \"VH-01\",\n      \"status\": \"PASS\",\n      \"evidence\": \"Bright yellow dotted line with green and red endpoint markers runs across the map and is the most prominent mapped content.\",\n      \"reason\": \"The dominant visual emphasis matches the identifiable main subject (the route).\"\n    },\n    {\n      \"id\": \"VH-02\",\n      \"status\": \"PASS\",\n      \"evidence\": \"Yellow route dots and red dashed line segments stand out against the gray buildings and green Stadsparken basemap.\",\n      \"reason\": \"Thematic features remain more prominent than the supporting basemap.\"\n    },\n    {\n      \"id\": \"VH-03\",\n      \"status\": \"PASS\",\n      \"evidence\": \"Peripheral UI elements (Karta/Satellit/OSM tabs, zoom controls, Användningsvillkor link) sit at the edges and do not draw attention ahead of the route.\",\n      \"reason\": \"Visible layout elements support rather than disrupt the intended reading order.\"\n    },\n    {\n      \"id\": \"VH-04\",\n      \"status\": \"NA\",\n      \"evidence\": \"Only reference labels (street and place names such as Stadsparken, Södertull, Gylenkrok) are present; the route carries no thematic label.\",\n      \"reason\": \"Thematic and reference labels do not coexist, so the comparison is absent.\"\n    },\n    {\n      \"id\": \"VH-05\",\n      \"status\": \"PASS\",\n      \"evidence\": \"Standard symbols (P, H) and basemap details are orderly and do not obscure the highlighted route.\",\n      \"reason\": \"No unnecessary element creates conspicuous clutter or hides important information.\"\n    }\n  ]\n}",
      "parsed": {
        "map_description": "A city map with a highlighted yellow dotted route linking a green start point to a red end point near Repslagaren, overlaid on a street and park basemap.",
        "map_type": "thematic",
        "main_subject": "Highlighted route between the green and red markers",
        "checks": [
          {
            "id": "VH-01",
            "status": "PASS",
            "evidence": "Bright yellow dotted line with green and red endpoint markers runs across the map and is the most prominent mapped content.",
            "reason": "The dominant visual emphasis matches the identifiable main subject (the route)."
          },
          {
            "id": "VH-02",
            "status": "PASS",
            "evidence": "Yellow route dots and red dashed line segments stand out against the gray buildings and green Stadsparken basemap.",
            "reason": "Thematic features remain more prominent than the supporting basemap."
          },
          {
            "id": "VH-03",
            "status": "PASS",
            "evidence": "Peripheral UI elements (Karta/Satellit/OSM tabs, zoom controls, Användningsvillkor link) sit at the edges and do not draw attention ahead of the route.",
            "reason": "Visible layout elements support rather than disrupt the intended reading order."
          },
          {
            "id": "VH-04",
            "status": "NA",
            "evidence": "Only reference labels (street and place names such as Stadsparken, Södertull, Gylenkrok) are present; the route carries no thematic label.",
            "reason": "Thematic and reference labels do not coexist, so the comparison is absent."
          },
          {
            "id": "VH-05",
            "status": "PASS",
            "evidence": "Standard symbols (P, H) and basemap details are orderly and do not obscure the highlighted route.",
            "reason": "No unnecessary element creates conspicuous clutter or hides important information."
          }
        ]
      }
    },
    {
      "index": 2,
      "round": 1,
      "image": "building.png",
      "usage": {
        "input_tokens": 1134,
        "output_tokens": 906,
        "total_tokens": 2040,
        "prompt_tokens": 1134,
        "completion_tokens": 906,
        "response_token/s": 93.67,
        "prompt_token/s": 1219.84,
        "total_duration": 10675598167,
        "load_duration": 22733375,
        "prompt_eval_count": 1134,
        "prompt_eval_duration": 929631041,
        "eval_count": 906,
        "eval_duration": 9671814792,
        "approximate_total": "0h0m10s"
      },
      "seconds": 11.411113023757935,
      "finish_reason": "stop",
      "raw_reply": "{\n  \"map_description\": \"Two-panel figure with a country outline locator inset (A) and a main map (B) showing land cover with red labeled point sites.\",\n  \"map_type\": \"thematic\",\n  \"main_subject\": \"Distribution of red labeled point sites (AH, VR, SA, etc.)\",\n  \"checks\": [\n    {\n      \"id\": \"VH-01\",\n      \"status\": \"PASS\",\n      \"evidence\": \"Red dots with boxed two-letter codes are the most prominent mapped content; basemap land cover is muted.\",\n      \"reason\": \"The emphasized points correspond to the identifiable main subject (site locations).\"\n    },\n    {\n      \"id\": \"VH-02\",\n      \"status\": \"PASS\",\n      \"evidence\": \"Bright red point markers stand out against pale green/gray basemap.\",\n      \"reason\": \"Thematic points remain more prominent than supporting basemap features.\"\n    },\n    {\n      \"id\": \"VH-03\",\n      \"status\": \"PASS\",\n      \"evidence\": \"Inset A, north arrow, and 0-2 km scale bar are present and subordinate to panel B.\",\n      \"reason\": \"Layout elements support reading order without disrupting the subject.\"\n    },\n    {\n      \"id\": \"VH-04\",\n      \"status\": \"NA\",\n      \"evidence\": \"Only the boxed point codes are visible; no separate reference place-name labels coexist.\",\n      \"reason\": \"Two label kinds do not coexist, so the comparison is absent.\"\n    },\n    {\n      \"id\": \"VH-05\",\n      \"status\": \"PASS\",\n      \"evidence\": \"No unnecessary overlays or clutter; markers and labels are clean.\",\n      \"reason\": \"Visible elements support the map purpose without hiding information.\"\n    }\n  ]\n}",
      "parsed": {
        "map_description": "Two-panel figure with a country outline locator inset (A) and a main map (B) showing land cover with red labeled point sites.",
        "map_type": "thematic",
        "main_subject": "Distribution of red labeled point sites (AH, VR, SA, etc.)",
        "checks": [
          {
            "id": "VH-01",
            "status": "PASS",
            "evidence": "Red dots with boxed two-letter codes are the most prominent mapped content; basemap land cover is muted.",
            "reason": "The emphasized points correspond to the identifiable main subject (site locations)."
          },
          {
            "id": "VH-02",
            "status": "PASS",
            "evidence": "Bright red point markers stand out against pale green/gray basemap.",
            "reason": "Thematic points remain more prominent than supporting basemap features."
          },
          {
            "id": "VH-03",
            "status": "PASS",
            "evidence": "Inset A, north arrow, and 0-2 km scale bar are present and subordinate to panel B.",
            "reason": "Layout elements support reading order without disrupting the subject."
          },
          {
            "id": "VH-04",
            "status": "NA",
            "evidence": "Only the boxed point codes are visible; no separate reference place-name labels coexist.",
            "reason": "Two label kinds do not coexist, so the comparison is absent."
          },
          {
            "id": "VH-05",
            "status": "PASS",
            "evidence": "No unnecessary overlays or clutter; markers and labels are clean.",
            "reason": "Visible elements support the map purpose without hiding information."
          }
        ]
      }
    },
    {
      "index": 3,
      "round": 2,
      "image": "navigation.png",
      "usage": {
        "input_tokens": 1038,
        "output_tokens": 1288,
        "total_tokens": 2326,
        "prompt_tokens": 1038,
        "completion_tokens": 1288,
        "response_token/s": 96.88,
        "prompt_token/s": 41842.89,
        "total_duration": 13389655000,
        "load_duration": 21134000,
        "prompt_eval_count": 1038,
        "prompt_eval_duration": 24807083,
        "eval_count": 1288,
        "eval_duration": 13294209709,
        "approximate_total": "0h0m13s"
      },
      "seconds": 14.246479034423828,
      "finish_reason": "stop",
      "raw_reply": "{\n  \"map_description\": \"A city map showing a yellow dotted route crossing the green Stadsparken park between a green start marker and a red end marker.\",\n  \"map_type\": \"thematic\",\n  \"main_subject\": \"Highlighted yellow dotted route through Stadsparken\",\n  \"checks\": [\n    {\n      \"id\": \"VH-01\",\n      \"status\": \"PASS\",\n      \"evidence\": \"Yellow dotted line with green and red endpoint markers runs across the center; park and buildings are muted background.\",\n      \"reason\": \"The most prominent content (the route) matches the identifiable main subject.\"\n    },\n    {\n      \"id\": \"VH-02\",\n      \"status\": \"PASS\",\n      \"evidence\": \"Bright yellow dots and red/green markers stand out against gray buildings and pale green park.\",\n      \"reason\": \"Thematic route remains more prominent than the supporting basemap.\"\n    },\n    {\n      \"id\": \"VH-03\",\n      \"status\": \"PASS\",\n      \"evidence\": \"Top tabs (Karta/Satellit/OSM), left zoom control, and bottom 'Användningsvillkor' link are peripheral; no element competes with the route.\",\n      \"reason\": \"Visible page elements do not attract attention ahead of the subject.\"\n    },\n    {\n      \"id\": \"VH-04\",\n      \"status\": \"NA\",\n      \"evidence\": \"Only reference labels (street names, 'Stadsparken') are visible; no distinct thematic label set coexists with them.\",\n      \"reason\": \"Thematic and reference labels do not coexist, so the comparison is absent.\"\n    },\n    {\n      \"id\": \"VH-05\",\n      \"status\": \"PASS\",\n      \"evidence\": \"Basemap streets, buildings, and park are subdued; the yellow route and markers remain clearly visible without clutter.\",\n      \"reason\": \"No unnecessary element creates conspicuous clutter or hides the route.\"\n    }\n  ]\n}",
      "parsed": {
        "map_description": "A city map showing a yellow dotted route crossing the green Stadsparken park between a green start marker and a red end marker.",
        "map_type": "thematic",
        "main_subject": "Highlighted yellow dotted route through Stadsparken",
        "checks": [
          {
            "id": "VH-01",
            "status": "PASS",
            "evidence": "Yellow dotted line with green and red endpoint markers runs across the center; park and buildings are muted background.",
            "reason": "The most prominent content (the route) matches the identifiable main subject."
          },
          {
            "id": "VH-02",
            "status": "PASS",
            "evidence": "Bright yellow dots and red/green markers stand out against gray buildings and pale green park.",
            "reason": "Thematic route remains more prominent than the supporting basemap."
          },
          {
            "id": "VH-03",
            "status": "PASS",
            "evidence": "Top tabs (Karta/Satellit/OSM), left zoom control, and bottom 'Användningsvillkor' link are peripheral; no element competes with the route.",
            "reason": "Visible page elements do not attract attention ahead of the subject."
          },
          {
            "id": "VH-04",
            "status": "NA",
            "evidence": "Only reference labels (street names, 'Stadsparken') are visible; no distinct thematic label set coexists with them.",
            "reason": "Thematic and reference labels do not coexist, so the comparison is absent."
          },
          {
            "id": "VH-05",
            "status": "PASS",
            "evidence": "Basemap streets, buildings, and park are subdued; the yellow route and markers remain clearly visible without clutter.",
            "reason": "No unnecessary element creates conspicuous clutter or hides the route."
          }
        ]
      }
    },
    {
      "index": 4,
      "round": 2,
      "image": "simple.png",
      "usage": {
        "input_tokens": 789,
        "output_tokens": 1086,
        "total_tokens": 1875,
        "prompt_tokens": 789,
        "completion_tokens": 1086,
        "response_token/s": 100.51,
        "prompt_token/s": 27096.68,
        "total_duration": 10861494958,
        "load_duration": 5872625,
        "prompt_eval_count": 789,
        "prompt_eval_duration": 29117958,
        "eval_count": 1086,
        "eval_duration": 10805422167,
        "approximate_total": "0h0m10s"
      },
      "seconds": 11.210668087005615,
      "finish_reason": "stop",
      "raw_reply": "{\n  \"map_description\": \"A black-and-white line map showing building footprints, roads, and a prominent roundabout, marked as panel 'a'.\",\n  \"map_type\": \"reference\",\n  \"main_subject\": null,\n  \"checks\": [\n    {\n      \"id\": \"VH-01\",\n      \"status\": \"UNKNOWN\",\n      \"evidence\": \"No title, legend, or highlighted feature; only building outlines, roads, and a roundabout are visible.\",\n      \"reason\": \"The main subject cannot be established from the image, so purpose-aligned emphasis cannot be judged.\"\n    },\n    {\n      \"id\": \"VH-02\",\n      \"status\": \"NA\",\n      \"evidence\": \"No thematic layer is visible; the map is a plain line drawing of buildings and roads.\",\n      \"reason\": \"This is a reference map with no theme-versus-basemap comparison.\"\n    },\n    {\n      \"id\": \"VH-03\",\n      \"status\": \"NA\",\n      \"evidence\": \"Only a panel identifier 'a' is visible; no title, legend, scale, or inset is present.\",\n      \"reason\": \"No relevant layout elements (title/legend/scale/inset) are visible to evaluate reading order.\"\n    },\n    {\n      \"id\": \"VH-04\",\n      \"status\": \"NA\",\n      \"evidence\": \"No text labels of any kind appear on the map besides the panel letter.\",\n      \"reason\": \"Thematic and reference labels do not coexist, so label emphasis is not applicable.\"\n    },\n    {\n      \"id\": \"VH-05\",\n      \"status\": \"UNKNOWN\",\n      \"evidence\": \"Clean line drawing with no conspicuous clutter, but no stated purpose or subject.\",\n      \"reason\": \"The map's purpose is unclear, so distracting-element judgement is unknown.\"\n    }\n  ]\n}",
      "parsed": {
        "map_description": "A black-and-white line map showing building footprints, roads, and a prominent roundabout, marked as panel 'a'.",
        "map_type": "reference",
        "main_subject": null,
        "checks": [
          {
            "id": "VH-01",
            "status": "UNKNOWN",
            "evidence": "No title, legend, or highlighted feature; only building outlines, roads, and a roundabout are visible.",
            "reason": "The main subject cannot be established from the image, so purpose-aligned emphasis cannot be judged."
          },
          {
            "id": "VH-02",
            "status": "NA",
            "evidence": "No thematic layer is visible; the map is a plain line drawing of buildings and roads.",
            "reason": "This is a reference map with no theme-versus-basemap comparison."
          },
          {
            "id": "VH-03",
            "status": "NA",
            "evidence": "Only a panel identifier 'a' is visible; no title, legend, scale, or inset is present.",
            "reason": "No relevant layout elements (title/legend/scale/inset) are visible to evaluate reading order."
          },
          {
            "id": "VH-04",
            "status": "NA",
            "evidence": "No text labels of any kind appear on the map besides the panel letter.",
            "reason": "Thematic and reference labels do not coexist, so label emphasis is not applicable."
          },
          {
            "id": "VH-05",
            "status": "UNKNOWN",
            "evidence": "Clean line drawing with no conspicuous clutter, but no stated purpose or subject.",
            "reason": "The map's purpose is unclear, so distracting-element judgement is unknown."
          }
        ]
      }
    },
    {
      "index": 5,
      "round": 2,
      "image": "building.png",
      "usage": {
        "input_tokens": 1134,
        "output_tokens": 1316,
        "total_tokens": 2450,
        "prompt_tokens": 1134,
        "completion_tokens": 1316,
        "response_token/s": 96.5,
        "prompt_token/s": 46522.68,
        "total_duration": 13736108125,
        "load_duration": 22765083,
        "prompt_eval_count": 1134,
        "prompt_eval_duration": 24375208,
        "eval_count": 1316,
        "eval_duration": 13637358042,
        "approximate_total": "0h0m13s"
      },
      "seconds": 14.487097024917603,
      "finish_reason": "stop",
      "raw_reply": "{\n  \"map_description\": \"Two-panel figure with a country outline locator inset (A) and a detailed landscape map (B) showing settlements, roads, water, and red points labeled with two-letter codes.\",\n  \"map_type\": \"thematic\",\n  \"main_subject\": \"red labeled points (e.g., AH, VR, SA, EM, NP)\",\n  \"checks\": [\n    {\n      \"id\": \"VH-01\",\n      \"status\": \"UNKNOWN\",\n      \"evidence\": \"Red labeled points are the most prominent mapped content, but no title or legend states the map's subject.\",\n      \"reason\": \"The main subject cannot be established from visible content, so purpose-aligned emphasis cannot be judged.\"\n    },\n    {\n      \"id\": \"VH-02\",\n      \"status\": \"NA\",\n      \"evidence\": \"Detailed land-cover/road basemap plus red points; no legend defines a theme versus reference feature set.\",\n      \"reason\": \"The thematic-versus-basemap comparison is not established by visible evidence.\"\n    },\n    {\n      \"id\": \"VH-03\",\n      \"status\": \"PASS\",\n      \"evidence\": \"Locator inset (A), main panel (B), north arrow, and 2 km scale bar are present and unobtrusive.\",\n      \"reason\": \"Layout elements support reading order without a secondary element disrupting interpretation.\"\n    },\n    {\n      \"id\": \"VH-04\",\n      \"status\": \"NA\",\n      \"evidence\": \"Only the two-letter code labels are visible; no separate reference/place-name labels coexist.\",\n      \"reason\": \"The two label kinds do not coexist, so label-emphasis comparison is absent.\"\n    },\n    {\n      \"id\": \"VH-05\",\n      \"status\": \"PASS\",\n      \"evidence\": \"Red points and labels are clearly legible over the detailed basemap; no conspicuous clutter hides information.\",\n      \"reason\": \"Visible elements support the map's reading without an unnecessary distracting element.\"\n    }\n  ]\n}",
      "parsed": {
        "map_description": "Two-panel figure with a country outline locator inset (A) and a detailed landscape map (B) showing settlements, roads, water, and red points labeled with two-letter codes.",
        "map_type": "thematic",
        "main_subject": "red labeled points (e.g., AH, VR, SA, EM, NP)",
        "checks": [
          {
            "id": "VH-01",
            "status": "UNKNOWN",
            "evidence": "Red labeled points are the most prominent mapped content, but no title or legend states the map's subject.",
            "reason": "The main subject cannot be established from visible content, so purpose-aligned emphasis cannot be judged."
          },
          {
            "id": "VH-02",
            "status": "NA",
            "evidence": "Detailed land-cover/road basemap plus red points; no legend defines a theme versus reference feature set.",
            "reason": "The thematic-versus-basemap comparison is not established by visible evidence."
          },
          {
            "id": "VH-03",
            "status": "PASS",
            "evidence": "Locator inset (A), main panel (B), north arrow, and 2 km scale bar are present and unobtrusive.",
            "reason": "Layout elements support reading order without a secondary element disrupting interpretation."
          },
          {
            "id": "VH-04",
            "status": "NA",
            "evidence": "Only the two-letter code labels are visible; no separate reference/place-name labels coexist.",
            "reason": "The two label kinds do not coexist, so label-emphasis comparison is absent."
          },
          {
            "id": "VH-05",
            "status": "PASS",
            "evidence": "Red points and labels are clearly legible over the detailed basemap; no conspicuous clutter hides information.",
            "reason": "Visible elements support the map's reading without an unnecessary distracting element."
          }
        ]
      }
    },
    {
      "index": 6,
      "round": 3,
      "image": "building.png",
      "usage": {
        "input_tokens": 1134,
        "output_tokens": 1081,
        "total_tokens": 2215,
        "prompt_tokens": 1134,
        "completion_tokens": 1081,
        "response_token/s": 97.71,
        "prompt_token/s": 63887323.94,
        "total_duration": 11136861375,
        "load_duration": 22668250,
        "prompt_eval_count": 1134,
        "prompt_eval_duration": 17750,
        "eval_count": 1081,
        "eval_duration": 11062950459,
        "approximate_total": "0h0m11s"
      },
      "seconds": 12.427913904190063,
      "finish_reason": "stop",
      "raw_reply": "{\n  \"map_description\": \"Two-panel figure with a country locator inset (A) and a main map (B) showing settlements, roads and land cover overlaid with labeled red points.\",\n  \"map_type\": \"thematic\",\n  \"main_subject\": \"Labeled red study sites (two-letter codes) distributed across the landscape\",\n  \"checks\": [\n    {\n      \"id\": \"VH-01\",\n      \"status\": \"PASS\",\n      \"evidence\": \"Bright red points with white code labels (AH, VR, SA, etc.) stand out against the muted settlement/field basemap in panel B.\",\n      \"reason\": \"The most prominent mapped content (the red points) matches an identifiable main subject (the set of study sites).\"\n    },\n    {\n      \"id\": \"VH-02\",\n      \"status\": \"PASS\",\n      \"evidence\": \"Red point markers and their labels are visually stronger than the pale green/beige land cover and grey settlement patches of the basemap.\",\n      \"reason\": \"The thematic points remain more prominent than the supporting basemap features.\"\n    },\n    {\n      \"id\": \"VH-03\",\n      \"status\": \"PASS\",\n      \"evidence\": \"Locator inset A, north arrow, and 2 km scale bar are present and placed peripherally, leaving panel B as the focus.\",\n      \"reason\": \"Visible layout elements support the intended reading order without a secondary element disrupting interpretation.\"\n    },\n    {\n      \"id\": \"VH-04\",\n      \"status\": \"NA\",\n      \"evidence\": \"Only the two-letter code labels are visible; no separate reference (e.g., settlement name) labels coexist with them.\",\n      \"reason\": \"The two label kinds required for this comparison do not coexist.\"\n    },\n    {\n      \"id\": \"VH-05\",\n      \"status\": \"PASS\",\n      \"evidence\": \"Inset, north arrow and scale bar are minimal and unobtrusive; no element creates conspicuous clutter over the points.\",\n      \"reason\": \"Visible elements support the map purpose without hiding important information.\"\n    }\n  ]\n}",
      "parsed": {
        "map_description": "Two-panel figure with a country locator inset (A) and a main map (B) showing settlements, roads and land cover overlaid with labeled red points.",
        "map_type": "thematic",
        "main_subject": "Labeled red study sites (two-letter codes) distributed across the landscape",
        "checks": [
          {
            "id": "VH-01",
            "status": "PASS",
            "evidence": "Bright red points with white code labels (AH, VR, SA, etc.) stand out against the muted settlement/field basemap in panel B.",
            "reason": "The most prominent mapped content (the red points) matches an identifiable main subject (the set of study sites)."
          },
          {
            "id": "VH-02",
            "status": "PASS",
            "evidence": "Red point markers and their labels are visually stronger than the pale green/beige land cover and grey settlement patches of the basemap.",
            "reason": "The thematic points remain more prominent than the supporting basemap features."
          },
          {
            "id": "VH-03",
            "status": "PASS",
            "evidence": "Locator inset A, north arrow, and 2 km scale bar are present and placed peripherally, leaving panel B as the focus.",
            "reason": "Visible layout elements support the intended reading order without a secondary element disrupting interpretation."
          },
          {
            "id": "VH-04",
            "status": "NA",
            "evidence": "Only the two-letter code labels are visible; no separate reference (e.g., settlement name) labels coexist with them.",
            "reason": "The two label kinds required for this comparison do not coexist."
          },
          {
            "id": "VH-05",
            "status": "PASS",
            "evidence": "Inset, north arrow and scale bar are minimal and unobtrusive; no element creates conspicuous clutter over the points.",
            "reason": "Visible elements support the map purpose without hiding important information."
          }
        ]
      }
    },
    {
      "index": 7,
      "round": 3,
      "image": "simple.png",
      "usage": {
        "input_tokens": 789,
        "output_tokens": 952,
        "total_tokens": 1741,
        "prompt_tokens": 789,
        "completion_tokens": 952,
        "response_token/s": 102.99,
        "prompt_token/s": 34872928.18,
        "total_duration": 9273045791,
        "load_duration": 6471708,
        "prompt_eval_count": 789,
        "prompt_eval_duration": 22625,
        "eval_count": 952,
        "eval_duration": 9243870042,
        "approximate_total": "0h0m9s"
      },
      "seconds": 9.868407011032104,
      "finish_reason": "stop",
      "raw_reply": "{\n  \"map_description\": \"A black-and-white line planimetric map showing building footprints, roads, and a roundabout, with no title, legend, or scale.\",\n  \"map_type\": \"uncertain\",\n  \"main_subject\": null,\n  \"checks\": [\n    {\n      \"id\": \"VH-01\",\n      \"status\": \"UNKNOWN\",\n      \"evidence\": \"No title, legend, or highlighted subject; only building outlines, road lines, and a roundabout are visible.\",\n      \"reason\": \"The main subject cannot be established from the image, so purpose-aligned emphasis cannot be judged.\"\n    },\n    {\n      \"id\": \"VH-02\",\n      \"status\": \"NA\",\n      \"evidence\": \"No thematic overlay is visible; the map consists of plain basemap linework.\",\n      \"reason\": \"Theme-versus-basemap comparison is absent.\"\n    },\n    {\n      \"id\": \"VH-03\",\n      \"status\": \"NA\",\n      \"evidence\": \"Only a panel identifier 'a' is visible; no title, legend, inset, or scale bar.\",\n      \"reason\": \"No relevant layout elements are present to evaluate reading-order support.\"\n    },\n    {\n      \"id\": \"VH-04\",\n      \"status\": \"NA\",\n      \"evidence\": \"No text labels of any kind appear on the map.\",\n      \"reason\": \"Thematic and reference labels do not coexist.\"\n    },\n    {\n      \"id\": \"VH-05\",\n      \"status\": \"UNKNOWN\",\n      \"evidence\": \"Map purpose is not stated and no legend or title is present.\",\n      \"reason\": \"With an unclear purpose, distracting-element impact cannot be determined.\"\n    }\n  ]\n}",
      "parsed": {
        "map_description": "A black-and-white line planimetric map showing building footprints, roads, and a roundabout, with no title, legend, or scale.",
        "map_type": "uncertain",
        "main_subject": null,
        "checks": [
          {
            "id": "VH-01",
            "status": "UNKNOWN",
            "evidence": "No title, legend, or highlighted subject; only building outlines, road lines, and a roundabout are visible.",
            "reason": "The main subject cannot be established from the image, so purpose-aligned emphasis cannot be judged."
          },
          {
            "id": "VH-02",
            "status": "NA",
            "evidence": "No thematic overlay is visible; the map consists of plain basemap linework.",
            "reason": "Theme-versus-basemap comparison is absent."
          },
          {
            "id": "VH-03",
            "status": "NA",
            "evidence": "Only a panel identifier 'a' is visible; no title, legend, inset, or scale bar.",
            "reason": "No relevant layout elements are present to evaluate reading-order support."
          },
          {
            "id": "VH-04",
            "status": "NA",
            "evidence": "No text labels of any kind appear on the map.",
            "reason": "Thematic and reference labels do not coexist."
          },
          {
            "id": "VH-05",
            "status": "UNKNOWN",
            "evidence": "Map purpose is not stated and no legend or title is present.",
            "reason": "With an unclear purpose, distracting-element impact cannot be determined."
          }
        ]
      }
    },
    {
      "index": 8,
      "round": 3,
      "image": "navigation.png",
      "usage": {
        "input_tokens": 1038,
        "output_tokens": 1277,
        "total_tokens": 2315,
        "prompt_tokens": 1038,
        "completion_tokens": 1277,
        "response_token/s": 97.17,
        "prompt_token/s": 110720000.0,
        "total_duration": 13211812042,
        "load_duration": 20469542,
        "prompt_eval_count": 1038,
        "prompt_eval_duration": 9375,
        "eval_count": 1277,
        "eval_duration": 13141398792,
        "approximate_total": "0h0m13s"
      },
      "seconds": 15.403024911880493,
      "finish_reason": "stop",
      "raw_reply": "{\n  \"map_description\": \"A street map of a city district with a yellow dotted route highlighted between a green start point and a red end point near Stadsparken.\",\n  \"map_type\": \"thematic\",\n  \"main_subject\": \"Highlighted route (yellow dotted line) linking green and red markers\",\n  \"checks\": [\n    {\n      \"id\": \"VH-01\",\n      \"status\": \"PASS\",\n      \"evidence\": \"Bright yellow dotted line with green and red endpoint markers runs across the map; basemap (park, buildings, streets) is muted by comparison.\",\n      \"reason\": \"The most prominent mapped content is the highlighted route, matching the identifiable main subject.\"\n    },\n    {\n      \"id\": \"VH-02\",\n      \"status\": \"PASS\",\n      \"evidence\": \"Yellow route dots and red/green markers stand out against the gray/green basemap of streets and Stadsparken.\",\n      \"reason\": \"The thematic route remains more prominent than the supporting basemap features.\"\n    },\n    {\n      \"id\": \"VH-03\",\n      \"status\": \"NA\",\n      \"evidence\": \"No title, legend, scale bar, or inset is visible; only web-map UI (zoom buttons, Karta/Satellit/OSM tabs) appears.\",\n      \"reason\": \"No relevant page layout elements are present to evaluate for reading order.\"\n    },\n    {\n      \"id\": \"VH-04\",\n      \"status\": \"NA\",\n      \"evidence\": \"Only reference labels (street and place names such as Stadsparken, Ringvägen, Södertull) are present; the route carries no thematic text labels.\",\n      \"reason\": \"Thematic and reference label sets do not coexist, so the comparison does not apply.\"\n    },\n    {\n      \"id\": \"VH-05\",\n      \"status\": \"PASS\",\n      \"evidence\": \"Visible elements (route line, markers, basemap streets, parking/hospital symbols) are standard and do not obscure the route.\",\n      \"reason\": \"No unnecessary element creates conspicuous clutter or hides the highlighted subject.\"\n    }\n  ]\n}",
      "parsed": {
        "map_description": "A street map of a city district with a yellow dotted route highlighted between a green start point and a red end point near Stadsparken.",
        "map_type": "thematic",
        "main_subject": "Highlighted route (yellow dotted line) linking green and red markers",
        "checks": [
          {
            "id": "VH-01",
            "status": "PASS",
            "evidence": "Bright yellow dotted line with green and red endpoint markers runs across the map; basemap (park, buildings, streets) is muted by comparison.",
            "reason": "The most prominent mapped content is the highlighted route, matching the identifiable main subject."
          },
          {
            "id": "VH-02",
            "status": "PASS",
            "evidence": "Yellow route dots and red/green markers stand out against the gray/green basemap of streets and Stadsparken.",
            "reason": "The thematic route remains more prominent than the supporting basemap features."
          },
          {
            "id": "VH-03",
            "status": "NA",
            "evidence": "No title, legend, scale bar, or inset is visible; only web-map UI (zoom buttons, Karta/Satellit/OSM tabs) appears.",
            "reason": "No relevant page layout elements are present to evaluate for reading order."
          },
          {
            "id": "VH-04",
            "status": "NA",
            "evidence": "Only reference labels (street and place names such as Stadsparken, Ringvägen, Södertull) are present; the route carries no thematic text labels.",
            "reason": "Thematic and reference label sets do not coexist, so the comparison does not apply."
          },
          {
            "id": "VH-05",
            "status": "PASS",
            "evidence": "Visible elements (route line, markers, basemap streets, parking/hospital symbols) are standard and do not obscure the route.",
            "reason": "No unnecessary element creates conspicuous clutter or hides the highlighted subject."
          }
        ]
      }
    }
  ],
  "summary": {
    "completed_calls": 9,
    "planned_calls": 9,
    "usage_total": {
      "input_tokens": 8883,
      "output_tokens": 10523,
      "total_tokens": 19406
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
            "evidence": "Bright yellow dotted line with green and red endpoint markers runs across the map and is the most prominent mapped content.",
            "reason": "The dominant visual emphasis matches the identifiable main subject (the route).",
            "trial": 1
          },
          {
            "round": 2,
            "status": "PASS",
            "evidence": "Yellow dotted line with green and red endpoint markers runs across the center; park and buildings are muted background.",
            "reason": "The most prominent content (the route) matches the identifiable main subject.",
            "trial": 3
          },
          {
            "round": 3,
            "status": "PASS",
            "evidence": "Bright yellow dotted line with green and red endpoint markers runs across the map; basemap (park, buildings, streets) is muted by comparison.",
            "reason": "The most prominent mapped content is the highlighted route, matching the identifiable main subject.",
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
            "evidence": "Yellow route dots and red dashed line segments stand out against the gray buildings and green Stadsparken basemap.",
            "reason": "Thematic features remain more prominent than the supporting basemap.",
            "trial": 1
          },
          {
            "round": 2,
            "status": "PASS",
            "evidence": "Bright yellow dots and red/green markers stand out against gray buildings and pale green park.",
            "reason": "Thematic route remains more prominent than the supporting basemap.",
            "trial": 3
          },
          {
            "round": 3,
            "status": "PASS",
            "evidence": "Yellow route dots and red/green markers stand out against the gray/green basemap of streets and Stadsparken.",
            "reason": "The thematic route remains more prominent than the supporting basemap features.",
            "trial": 8
          }
        ]
      },
      {
        "image": "navigation.png",
        "id": "VH-03",
        "name": "Layout supports attention",
        "vote": "PASS",
        "agreement": 2,
        "counts": {
          "PASS": 2,
          "NA": 1
        },
        "trials": [
          {
            "round": 1,
            "status": "PASS",
            "evidence": "Peripheral UI elements (Karta/Satellit/OSM tabs, zoom controls, Användningsvillkor link) sit at the edges and do not draw attention ahead of the route.",
            "reason": "Visible layout elements support rather than disrupt the intended reading order.",
            "trial": 1
          },
          {
            "round": 2,
            "status": "PASS",
            "evidence": "Top tabs (Karta/Satellit/OSM), left zoom control, and bottom 'Användningsvillkor' link are peripheral; no element competes with the route.",
            "reason": "Visible page elements do not attract attention ahead of the subject.",
            "trial": 3
          },
          {
            "round": 3,
            "status": "NA",
            "evidence": "No title, legend, scale bar, or inset is visible; only web-map UI (zoom buttons, Karta/Satellit/OSM tabs) appears.",
            "reason": "No relevant page layout elements are present to evaluate for reading order.",
            "trial": 8
          }
        ]
      },
      {
        "image": "navigation.png",
        "id": "VH-04",
        "name": "Label emphasis",
        "vote": "NA",
        "agreement": 3,
        "counts": {
          "NA": 3
        },
        "trials": [
          {
            "round": 1,
            "status": "NA",
            "evidence": "Only reference labels (street and place names such as Stadsparken, Södertull, Gylenkrok) are present; the route carries no thematic label.",
            "reason": "Thematic and reference labels do not coexist, so the comparison is absent.",
            "trial": 1
          },
          {
            "round": 2,
            "status": "NA",
            "evidence": "Only reference labels (street names, 'Stadsparken') are visible; no distinct thematic label set coexists with them.",
            "reason": "Thematic and reference labels do not coexist, so the comparison is absent.",
            "trial": 3
          },
          {
            "round": 3,
            "status": "NA",
            "evidence": "Only reference labels (street and place names such as Stadsparken, Ringvägen, Södertull) are present; the route carries no thematic text labels.",
            "reason": "Thematic and reference label sets do not coexist, so the comparison does not apply.",
            "trial": 8
          }
        ]
      },
      {
        "image": "navigation.png",
        "id": "VH-05",
        "name": "Distracting elements",
        "vote": "PASS",
        "agreement": 3,
        "counts": {
          "PASS": 3
        },
        "trials": [
          {
            "round": 1,
            "status": "PASS",
            "evidence": "Standard symbols (P, H) and basemap details are orderly and do not obscure the highlighted route.",
            "reason": "No unnecessary element creates conspicuous clutter or hides important information.",
            "trial": 1
          },
          {
            "round": 2,
            "status": "PASS",
            "evidence": "Basemap streets, buildings, and park are subdued; the yellow route and markers remain clearly visible without clutter.",
            "reason": "No unnecessary element creates conspicuous clutter or hides the route.",
            "trial": 3
          },
          {
            "round": 3,
            "status": "PASS",
            "evidence": "Visible elements (route line, markers, basemap streets, parking/hospital symbols) are standard and do not obscure the route.",
            "reason": "No unnecessary element creates conspicuous clutter or hides the highlighted subject.",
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
            "evidence": "No title, legend, or caption; only a panel label 'a' is visible.",
            "reason": "The main subject cannot be established from the image, so emphasis alignment cannot be judged.",
            "trial": 0
          },
          {
            "round": 2,
            "status": "UNKNOWN",
            "evidence": "No title, legend, or highlighted feature; only building outlines, roads, and a roundabout are visible.",
            "reason": "The main subject cannot be established from the image, so purpose-aligned emphasis cannot be judged.",
            "trial": 4
          },
          {
            "round": 3,
            "status": "UNKNOWN",
            "evidence": "No title, legend, or highlighted subject; only building outlines, road lines, and a roundabout are visible.",
            "reason": "The main subject cannot be established from the image, so purpose-aligned emphasis cannot be judged.",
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
            "evidence": "No thematic layer is distinguishable from the base line features; no legend present.",
            "reason": "Comparison between theme and basemap is absent.",
            "trial": 0
          },
          {
            "round": 2,
            "status": "NA",
            "evidence": "No thematic layer is visible; the map is a plain line drawing of buildings and roads.",
            "reason": "This is a reference map with no theme-versus-basemap comparison.",
            "trial": 4
          },
          {
            "round": 3,
            "status": "NA",
            "evidence": "No thematic overlay is visible; the map consists of plain basemap linework.",
            "reason": "Theme-versus-basemap comparison is absent.",
            "trial": 7
          }
        ]
      },
      {
        "image": "simple.png",
        "id": "VH-03",
        "name": "Layout supports attention",
        "vote": "NA",
        "agreement": 3,
        "counts": {
          "NA": 3
        },
        "trials": [
          {
            "round": 1,
            "status": "NA",
            "evidence": "Only a small corner panel label 'a' is visible; no title, legend, inset, or scale bar.",
            "reason": "No relevant layout elements are present to support or disrupt reading order.",
            "trial": 0
          },
          {
            "round": 2,
            "status": "NA",
            "evidence": "Only a panel identifier 'a' is visible; no title, legend, scale, or inset is present.",
            "reason": "No relevant layout elements (title/legend/scale/inset) are visible to evaluate reading order.",
            "trial": 4
          },
          {
            "round": 3,
            "status": "NA",
            "evidence": "Only a panel identifier 'a' is visible; no title, legend, inset, or scale bar.",
            "reason": "No relevant layout elements are present to evaluate reading-order support.",
            "trial": 7
          }
        ]
      },
      {
        "image": "simple.png",
        "id": "VH-04",
        "name": "Label emphasis",
        "vote": "NA",
        "agreement": 3,
        "counts": {
          "NA": 3
        },
        "trials": [
          {
            "round": 1,
            "status": "NA",
            "evidence": "No text labels of either kind appear on the map.",
            "reason": "Thematic and reference labels do not coexist.",
            "trial": 0
          },
          {
            "round": 2,
            "status": "NA",
            "evidence": "No text labels of any kind appear on the map besides the panel letter.",
            "reason": "Thematic and reference labels do not coexist, so label emphasis is not applicable.",
            "trial": 4
          },
          {
            "round": 3,
            "status": "NA",
            "evidence": "No text labels of any kind appear on the map.",
            "reason": "Thematic and reference labels do not coexist.",
            "trial": 7
          }
        ]
      },
      {
        "image": "simple.png",
        "id": "VH-05",
        "name": "Distracting elements",
        "vote": "UNKNOWN",
        "agreement": 3,
        "counts": {
          "UNKNOWN": 3
        },
        "trials": [
          {
            "round": 1,
            "status": "UNKNOWN",
            "evidence": "Map purpose is not stated and no legend or title is visible.",
            "reason": "With the purpose unclear, distracting-element judgement cannot be resolved.",
            "trial": 0
          },
          {
            "round": 2,
            "status": "UNKNOWN",
            "evidence": "Clean line drawing with no conspicuous clutter, but no stated purpose or subject.",
            "reason": "The map's purpose is unclear, so distracting-element judgement is unknown.",
            "trial": 4
          },
          {
            "round": 3,
            "status": "UNKNOWN",
            "evidence": "Map purpose is not stated and no legend or title is present.",
            "reason": "With an unclear purpose, distracting-element impact cannot be determined.",
            "trial": 7
          }
        ]
      },
      {
        "image": "building.png",
        "id": "VH-01",
        "name": "Purpose-aligned emphasis",
        "vote": "PASS",
        "agreement": 2,
        "counts": {
          "PASS": 2,
          "UNKNOWN": 1
        },
        "trials": [
          {
            "round": 1,
            "status": "PASS",
            "evidence": "Red dots with boxed two-letter codes are the most prominent mapped content; basemap land cover is muted.",
            "reason": "The emphasized points correspond to the identifiable main subject (site locations).",
            "trial": 2
          },
          {
            "round": 2,
            "status": "UNKNOWN",
            "evidence": "Red labeled points are the most prominent mapped content, but no title or legend states the map's subject.",
            "reason": "The main subject cannot be established from visible content, so purpose-aligned emphasis cannot be judged.",
            "trial": 5
          },
          {
            "round": 3,
            "status": "PASS",
            "evidence": "Bright red points with white code labels (AH, VR, SA, etc.) stand out against the muted settlement/field basemap in panel B.",
            "reason": "The most prominent mapped content (the red points) matches an identifiable main subject (the set of study sites).",
            "trial": 6
          }
        ]
      },
      {
        "image": "building.png",
        "id": "VH-02",
        "name": "Theme versus basemap",
        "vote": "PASS",
        "agreement": 2,
        "counts": {
          "PASS": 2,
          "NA": 1
        },
        "trials": [
          {
            "round": 1,
            "status": "PASS",
            "evidence": "Bright red point markers stand out against pale green/gray basemap.",
            "reason": "Thematic points remain more prominent than supporting basemap features.",
            "trial": 2
          },
          {
            "round": 2,
            "status": "NA",
            "evidence": "Detailed land-cover/road basemap plus red points; no legend defines a theme versus reference feature set.",
            "reason": "The thematic-versus-basemap comparison is not established by visible evidence.",
            "trial": 5
          },
          {
            "round": 3,
            "status": "PASS",
            "evidence": "Red point markers and their labels are visually stronger than the pale green/beige land cover and grey settlement patches of the basemap.",
            "reason": "The thematic points remain more prominent than the supporting basemap features.",
            "trial": 6
          }
        ]
      },
      {
        "image": "building.png",
        "id": "VH-03",
        "name": "Layout supports attention",
        "vote": "PASS",
        "agreement": 3,
        "counts": {
          "PASS": 3
        },
        "trials": [
          {
            "round": 1,
            "status": "PASS",
            "evidence": "Inset A, north arrow, and 0-2 km scale bar are present and subordinate to panel B.",
            "reason": "Layout elements support reading order without disrupting the subject.",
            "trial": 2
          },
          {
            "round": 2,
            "status": "PASS",
            "evidence": "Locator inset (A), main panel (B), north arrow, and 2 km scale bar are present and unobtrusive.",
            "reason": "Layout elements support reading order without a secondary element disrupting interpretation.",
            "trial": 5
          },
          {
            "round": 3,
            "status": "PASS",
            "evidence": "Locator inset A, north arrow, and 2 km scale bar are present and placed peripherally, leaving panel B as the focus.",
            "reason": "Visible layout elements support the intended reading order without a secondary element disrupting interpretation.",
            "trial": 6
          }
        ]
      },
      {
        "image": "building.png",
        "id": "VH-04",
        "name": "Label emphasis",
        "vote": "NA",
        "agreement": 3,
        "counts": {
          "NA": 3
        },
        "trials": [
          {
            "round": 1,
            "status": "NA",
            "evidence": "Only the boxed point codes are visible; no separate reference place-name labels coexist.",
            "reason": "Two label kinds do not coexist, so the comparison is absent.",
            "trial": 2
          },
          {
            "round": 2,
            "status": "NA",
            "evidence": "Only the two-letter code labels are visible; no separate reference/place-name labels coexist.",
            "reason": "The two label kinds do not coexist, so label-emphasis comparison is absent.",
            "trial": 5
          },
          {
            "round": 3,
            "status": "NA",
            "evidence": "Only the two-letter code labels are visible; no separate reference (e.g., settlement name) labels coexist with them.",
            "reason": "The two label kinds required for this comparison do not coexist.",
            "trial": 6
          }
        ]
      },
      {
        "image": "building.png",
        "id": "VH-05",
        "name": "Distracting elements",
        "vote": "PASS",
        "agreement": 3,
        "counts": {
          "PASS": 3
        },
        "trials": [
          {
            "round": 1,
            "status": "PASS",
            "evidence": "No unnecessary overlays or clutter; markers and labels are clean.",
            "reason": "Visible elements support the map purpose without hiding information.",
            "trial": 2
          },
          {
            "round": 2,
            "status": "PASS",
            "evidence": "Red points and labels are clearly legible over the detailed basemap; no conspicuous clutter hides information.",
            "reason": "Visible elements support the map's reading without an unnecessary distracting element.",
            "trial": 5
          },
          {
            "round": 3,
            "status": "PASS",
            "evidence": "Inset, north arrow and scale bar are minimal and unobtrusive; no element creates conspicuous clutter over the points.",
            "reason": "Visible elements support the map purpose without hiding important information.",
            "trial": 6
          }
        ]
      }
    ],
    "ground_truth": null,
    "accuracy": null
  }
};
