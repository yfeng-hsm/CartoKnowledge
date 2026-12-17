window.vhDeepSeekData = {
  "version": "v3",
  "model": "deepseek-v4.1-flash",
  "endpoint": "https://ki-chat.uni-mainz.de/api/chat/completions",
  "temperature": 0,
  "max_tokens": 16384,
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
  "script_sha256": "bde70f520e3c0390b31a05e2d6bed418fde7db629f08eacb6357bdbead1ac890",
  "trials": [
    {
      "index": 0,
      "round": 1,
      "image": "building.png",
      "usage": {
        "completion_tokens": 3550,
        "prompt_tokens": 2099,
        "total_tokens": 5649,
        "completion_tokens_details": {
          "reasoning_tokens": 3175
        },
        "prompt_tokens_details": {
          "cached_tokens": 768,
          "created_cache_tokens": 1024,
          "multimodal_tokens": {
            "image": 362
          }
        }
      },
      "seconds": 36.969372034072876,
      "finish_reason": "stop",
      "raw_reply": "{\"map_description\":\"Multi-panel map with a locator inset (A) and a main regional map (B) showing labeled red site dots over a dense urban/rural basemap.\",\"map_type\":\"thematic\",\"main_subject\":\"labeled red site locations\",\"subject_basis\":\"inferred\",\"checks\":[{\"id\":\"VH-01\",\"status\":\"PASS\",\"evidence\":\"The repeated red dots with white-box site codes are the clearest discrete overlay; no title or legend states the subject, so it is inferred.\",\"reason\":\"The inferred primary subject is visually prominent and is not displaced by another mapped feature.\"},{\"id\":\"VH-02\",\"status\":\"PASS\",\"evidence\":\"Thematic layer: red site dots and white site-code labels. Competing basemap: dense dark-gray built-up areas and thin red road lines, especially in central B. The white labels remain high-contrast and the red dots stay visible.\",\"reason\":\"The thematic overlay is easier to notice and follow than the muted, dense basemap.\"},{\"id\":\"VH-03\",\"status\":\"PASS\",\"evidence\":\"Panel labels A/B, north arrow, and scale bar are small and peripheral; no title or legend is present.\",\"reason\":\"These page elements guide reading without drawing attention ahead of the site overlay.\"},{\"id\":\"VH-04\",\"status\":\"NA\",\"evidence\":\"Only thematic white-box site codes are visible; no separate reference labels can be distinguished.\",\"reason\":\"The trigger of coexisting thematic and reference labels is absent.\"},{\"id\":\"VH-05\",\"status\":\"PASS\",\"evidence\":\"Locator inset A, north arrow, and scale bar are separate or marginal and do not obscure site labels.\",\"reason\":\"Applicable ancillary elements exist but do not conspicuously distract or hide important content.\"}]}",
      "parsed": {
        "map_description": "Multi-panel map with a locator inset (A) and a main regional map (B) showing labeled red site dots over a dense urban/rural basemap.",
        "map_type": "thematic",
        "main_subject": "labeled red site locations",
        "subject_basis": "inferred",
        "checks": [
          {
            "id": "VH-01",
            "status": "PASS",
            "evidence": "The repeated red dots with white-box site codes are the clearest discrete overlay; no title or legend states the subject, so it is inferred.",
            "reason": "The inferred primary subject is visually prominent and is not displaced by another mapped feature."
          },
          {
            "id": "VH-02",
            "status": "PASS",
            "evidence": "Thematic layer: red site dots and white site-code labels. Competing basemap: dense dark-gray built-up areas and thin red road lines, especially in central B. The white labels remain high-contrast and the red dots stay visible.",
            "reason": "The thematic overlay is easier to notice and follow than the muted, dense basemap."
          },
          {
            "id": "VH-03",
            "status": "PASS",
            "evidence": "Panel labels A/B, north arrow, and scale bar are small and peripheral; no title or legend is present.",
            "reason": "These page elements guide reading without drawing attention ahead of the site overlay."
          },
          {
            "id": "VH-04",
            "status": "NA",
            "evidence": "Only thematic white-box site codes are visible; no separate reference labels can be distinguished.",
            "reason": "The trigger of coexisting thematic and reference labels is absent."
          },
          {
            "id": "VH-05",
            "status": "PASS",
            "evidence": "Locator inset A, north arrow, and scale bar are separate or marginal and do not obscure site labels.",
            "reason": "Applicable ancillary elements exist but do not conspicuously distract or hide important content."
          }
        ]
      }
    },
    {
      "index": 1,
      "round": 1,
      "image": "navigation.png",
      "usage": {
        "completion_tokens": 1667,
        "prompt_tokens": 2062,
        "total_tokens": 3729,
        "completion_tokens_details": {
          "reasoning_tokens": 1268
        },
        "prompt_tokens_details": {
          "cached_tokens": 768,
          "created_cache_tokens": 1024,
          "multimodal_tokens": {
            "image": 325
          }
        }
      },
      "seconds": 16.13556408882141,
      "finish_reason": "stop",
      "raw_reply": "{\"map_description\":\"A web-map screenshot of Stadsparken and surrounding streets with a yellow dotted route between green and red endpoint markers.\",\"map_type\":\"thematic\",\"main_subject\":\"Inferred walking route from the green start marker to the red destination marker through Stadsparken\",\"subject_basis\":\"inferred\",\"checks\":[{\"id\":\"VH-01\",\"status\":\"PASS\",\"evidence\":\"A distinct repeated yellow dotted line runs from the green marker near the park's west edge to the red marker at Repslagaren; it is the first strong feature, ahead of street labels and POI icons.\",\"reason\":\"The inferred route subject wins at first glance.\"},{\"id\":\"VH-02\",\"status\":\"PASS\",\"evidence\":\"The thematic yellow dotted route is compared with the OSM basemap: dense gray street/building linework and red/blue dashed lines around Stadsparken and Södertull compete, but the route dots are larger, brighter, and continuous.\",\"reason\":\"The theme remains clearly easier to notice and follow than the basemap.\"},{\"id\":\"VH-03\",\"status\":\"PASS\",\"evidence\":\"The top Karta/Satellit/OSM tabs and left zoom controls are small and peripheral; no large title or legend competes with the route.\",\"reason\":\"The page controls guide reading without outranking the subject.\"},{\"id\":\"VH-04\",\"status\":\"NA\",\"evidence\":\"Only reference place labels such as Stadsparken, Södertull, and Repslagaren are visible; the route has no thematic text labels.\",\"reason\":\"Thematic and reference label roles do not coexist.\"},{\"id\":\"VH-05\",\"status\":\"PASS\",\"evidence\":\"Blue and red dashed overlays and P/H icons are present, but none conspicuously hides the yellow route or key labels.\",\"reason\":\"The ancillary elements do not distract enough to impair interpretation.\"}]}",
      "parsed": {
        "map_description": "A web-map screenshot of Stadsparken and surrounding streets with a yellow dotted route between green and red endpoint markers.",
        "map_type": "thematic",
        "main_subject": "Inferred walking route from the green start marker to the red destination marker through Stadsparken",
        "subject_basis": "inferred",
        "checks": [
          {
            "id": "VH-01",
            "status": "PASS",
            "evidence": "A distinct repeated yellow dotted line runs from the green marker near the park's west edge to the red marker at Repslagaren; it is the first strong feature, ahead of street labels and POI icons.",
            "reason": "The inferred route subject wins at first glance."
          },
          {
            "id": "VH-02",
            "status": "PASS",
            "evidence": "The thematic yellow dotted route is compared with the OSM basemap: dense gray street/building linework and red/blue dashed lines around Stadsparken and Södertull compete, but the route dots are larger, brighter, and continuous.",
            "reason": "The theme remains clearly easier to notice and follow than the basemap."
          },
          {
            "id": "VH-03",
            "status": "PASS",
            "evidence": "The top Karta/Satellit/OSM tabs and left zoom controls are small and peripheral; no large title or legend competes with the route.",
            "reason": "The page controls guide reading without outranking the subject."
          },
          {
            "id": "VH-04",
            "status": "NA",
            "evidence": "Only reference place labels such as Stadsparken, Södertull, and Repslagaren are visible; the route has no thematic text labels.",
            "reason": "Thematic and reference label roles do not coexist."
          },
          {
            "id": "VH-05",
            "status": "PASS",
            "evidence": "Blue and red dashed overlays and P/H icons are present, but none conspicuously hides the yellow route or key labels.",
            "reason": "The ancillary elements do not distract enough to impair interpretation."
          }
        ]
      }
    },
    {
      "index": 2,
      "round": 1,
      "image": "simple.png",
      "usage": {
        "completion_tokens": 1123,
        "prompt_tokens": 1935,
        "total_tokens": 3058,
        "completion_tokens_details": {
          "reasoning_tokens": 694
        },
        "prompt_tokens_details": {
          "cached_tokens": 1536,
          "created_cache_tokens": 256,
          "multimodal_tokens": {
            "image": 198
          }
        }
      },
      "seconds": 10.365901947021484,
      "finish_reason": "stop",
      "raw_reply": "{\n  \"map_description\": \"Black-and-white line map of an urban area showing building footprints, roads, and a roundabout, with a small panel label '(a)' at bottom left.\",\n  \"map_type\": \"reference\",\n  \"main_subject\": null,\n  \"subject_basis\": \"uncertain\",\n  \"checks\": [\n    {\n      \"id\": \"VH-01\",\n      \"status\": \"UNKNOWN\",\n      \"evidence\": \"No title or legend is visible, and there is no distinct repeated thematic overlay. The roundabout and road junction are ordinary black linework.\",\n      \"reason\": \"No reliable primary subject can be established from the visible evidence.\"\n    },\n    {\n      \"id\": \"VH-02\",\n      \"status\": \"NA\",\n      \"evidence\": \"All visible linework appears to be ordinary reference-map content: buildings, roads, and a roundabout. No separate thematic layer is identifiable.\",\n      \"reason\": \"The theme-versus-basemap comparison does not apply without a distinct thematic layer.\"\n    },\n    {\n      \"id\": \"VH-03\",\n      \"status\": \"NA\",\n      \"evidence\": \"No title, legend, inset, scale bar, source note, north arrow, or web-map controls are visible; only a small panel label '(a)' appears.\",\n      \"reason\": \"None of the page elements covered by this item is present.\"\n    },\n    {\n      \"id\": \"VH-04\",\n      \"status\": \"NA\",\n      \"evidence\": \"No thematic or reference labels are visible on the map.\",\n      \"reason\": \"Label hierarchy cannot be assessed when no labels appear.\"\n    },\n    {\n      \"id\": \"VH-05\",\n      \"status\": \"PASS\",\n      \"evidence\": \"The only non-basemap element is the small panel label '(a)' at bottom left, which is unobtrusive and obstructs no map content.\",\n      \"reason\": \"An ancillary element exists but does not distract or hide important information.\"\n    }\n  ]\n}",
      "parsed": {
        "map_description": "Black-and-white line map of an urban area showing building footprints, roads, and a roundabout, with a small panel label '(a)' at bottom left.",
        "map_type": "reference",
        "main_subject": null,
        "subject_basis": "uncertain",
        "checks": [
          {
            "id": "VH-01",
            "status": "UNKNOWN",
            "evidence": "No title or legend is visible, and there is no distinct repeated thematic overlay. The roundabout and road junction are ordinary black linework.",
            "reason": "No reliable primary subject can be established from the visible evidence."
          },
          {
            "id": "VH-02",
            "status": "NA",
            "evidence": "All visible linework appears to be ordinary reference-map content: buildings, roads, and a roundabout. No separate thematic layer is identifiable.",
            "reason": "The theme-versus-basemap comparison does not apply without a distinct thematic layer."
          },
          {
            "id": "VH-03",
            "status": "NA",
            "evidence": "No title, legend, inset, scale bar, source note, north arrow, or web-map controls are visible; only a small panel label '(a)' appears.",
            "reason": "None of the page elements covered by this item is present."
          },
          {
            "id": "VH-04",
            "status": "NA",
            "evidence": "No thematic or reference labels are visible on the map.",
            "reason": "Label hierarchy cannot be assessed when no labels appear."
          },
          {
            "id": "VH-05",
            "status": "PASS",
            "evidence": "The only non-basemap element is the small panel label '(a)' at bottom left, which is unobtrusive and obstructs no map content.",
            "reason": "An ancillary element exists but does not distract or hide important information."
          }
        ]
      }
    },
    {
      "index": 3,
      "round": 2,
      "image": "building.png",
      "usage": {
        "completion_tokens": 1894,
        "prompt_tokens": 2099,
        "total_tokens": 3993,
        "completion_tokens_details": {
          "reasoning_tokens": 1527
        },
        "prompt_tokens_details": {
          "cached_tokens": 1792,
          "created_cache_tokens": 0,
          "multimodal_tokens": {
            "image": 362
          }
        }
      },
      "seconds": 17.03713297843933,
      "finish_reason": "stop",
      "raw_reply": "{\"map_description\":\"A two-panel locator map with a regional main map showing labeled red-dot sites over a dense urban and road basemap.\",\"map_type\":\"thematic\",\"main_subject\":\"labeled red-dot site locations\",\"subject_basis\":\"inferred\",\"checks\":[{\"id\":\"VH-01\",\"status\":\"PASS\",\"evidence\":\"Distinct repeated red dots with white site-code labels are the only clear thematic overlay; the labels are high-contrast and draw attention despite the busy basemap.\",\"reason\":\"The inferred primary subject remains visually prominent.\"},{\"id\":\"VH-02\",\"status\":\"FAIL\",\"evidence\":\"Thematic red dots/site labels compete with dark gray urban land cover and dense red road lines, especially in the central and eastern urban core; the dots are small against high line density and dark saturation.\",\"reason\":\"The basemap competes with and makes the thematic marks harder to follow.\"},{\"id\":\"VH-03\",\"status\":\"PASS\",\"evidence\":\"Panel letters A/B, the locator inset, north arrow, and scale bar are visible; the inset is separated and panel B clearly dominates.\",\"reason\":\"Page elements guide reading without overtaking the main map.\"},{\"id\":\"VH-04\",\"status\":\"NA\",\"evidence\":\"Only site-code labels are visible; no separate reference-label class can be distinguished.\",\"reason\":\"The trigger of coexisting thematic and reference labels is absent.\"},{\"id\":\"VH-05\",\"status\":\"PASS\",\"evidence\":\"The locator inset, north arrow, scale bar, and panel letters are ancillary; the inset sits outside the main map and does not cover thematic content.\",\"reason\":\"Applicable non-basemap elements do not conspicuously distract or hide important information.\"}]}",
      "parsed": {
        "map_description": "A two-panel locator map with a regional main map showing labeled red-dot sites over a dense urban and road basemap.",
        "map_type": "thematic",
        "main_subject": "labeled red-dot site locations",
        "subject_basis": "inferred",
        "checks": [
          {
            "id": "VH-01",
            "status": "PASS",
            "evidence": "Distinct repeated red dots with white site-code labels are the only clear thematic overlay; the labels are high-contrast and draw attention despite the busy basemap.",
            "reason": "The inferred primary subject remains visually prominent."
          },
          {
            "id": "VH-02",
            "status": "FAIL",
            "evidence": "Thematic red dots/site labels compete with dark gray urban land cover and dense red road lines, especially in the central and eastern urban core; the dots are small against high line density and dark saturation.",
            "reason": "The basemap competes with and makes the thematic marks harder to follow."
          },
          {
            "id": "VH-03",
            "status": "PASS",
            "evidence": "Panel letters A/B, the locator inset, north arrow, and scale bar are visible; the inset is separated and panel B clearly dominates.",
            "reason": "Page elements guide reading without overtaking the main map."
          },
          {
            "id": "VH-04",
            "status": "NA",
            "evidence": "Only site-code labels are visible; no separate reference-label class can be distinguished.",
            "reason": "The trigger of coexisting thematic and reference labels is absent."
          },
          {
            "id": "VH-05",
            "status": "PASS",
            "evidence": "The locator inset, north arrow, scale bar, and panel letters are ancillary; the inset sits outside the main map and does not cover thematic content.",
            "reason": "Applicable non-basemap elements do not conspicuously distract or hide important information."
          }
        ]
      }
    },
    {
      "index": 4,
      "round": 2,
      "image": "simple.png",
      "usage": {
        "completion_tokens": 1226,
        "prompt_tokens": 1935,
        "total_tokens": 3161,
        "completion_tokens_details": {
          "reasoning_tokens": 839
        },
        "prompt_tokens_details": {
          "cached_tokens": 768,
          "created_cache_tokens": 1024,
          "multimodal_tokens": {
            "image": 198
          }
        }
      },
      "seconds": 11.27542495727539,
      "finish_reason": "stop",
      "raw_reply": "{\n  \"map_description\": \"Black-and-white street and building plan with a roundabout at right and a small panel label 'a' at lower left.\",\n  \"map_type\": \"reference\",\n  \"main_subject\": null,\n  \"subject_basis\": \"uncertain\",\n  \"checks\": [\n    {\n      \"id\": \"VH-01\",\n      \"status\": \"UNKNOWN\",\n      \"evidence\": \"No title, legend, or distinct repeated thematic overlay; only ordinary road, building, and roundabout linework.\",\n      \"reason\": \"A reliable primary subject cannot be established from the visible content.\"\n    },\n    {\n      \"id\": \"VH-02\",\n      \"status\": \"NA\",\n      \"evidence\": \"No separate thematic layer is visible; all linework functions as basemap/reference content.\",\n      \"reason\": \"The theme-versus-basemap comparison trigger is absent.\"\n    },\n    {\n      \"id\": \"VH-03\",\n      \"status\": \"NA\",\n      \"evidence\": \"No title, legend, inset, scale, source note, north arrow, or web-map controls are visible; only the panel label 'a' appears.\",\n      \"reason\": \"No applicable page elements are present for this check.\"\n    },\n    {\n      \"id\": \"VH-04\",\n      \"status\": \"NA\",\n      \"evidence\": \"No labels are visible on the map.\",\n      \"reason\": \"Thematic and reference label roles cannot coexist or be compared.\"\n    },\n    {\n      \"id\": \"VH-05\",\n      \"status\": \"PASS\",\n      \"evidence\": \"The small panel label 'a' at lower left is unobtrusive and does not cover mapped features.\",\n      \"reason\": \"An ancillary element exists but does not distract or hide important information.\"\n    }\n  ]\n}",
      "parsed": {
        "map_description": "Black-and-white street and building plan with a roundabout at right and a small panel label 'a' at lower left.",
        "map_type": "reference",
        "main_subject": null,
        "subject_basis": "uncertain",
        "checks": [
          {
            "id": "VH-01",
            "status": "UNKNOWN",
            "evidence": "No title, legend, or distinct repeated thematic overlay; only ordinary road, building, and roundabout linework.",
            "reason": "A reliable primary subject cannot be established from the visible content."
          },
          {
            "id": "VH-02",
            "status": "NA",
            "evidence": "No separate thematic layer is visible; all linework functions as basemap/reference content.",
            "reason": "The theme-versus-basemap comparison trigger is absent."
          },
          {
            "id": "VH-03",
            "status": "NA",
            "evidence": "No title, legend, inset, scale, source note, north arrow, or web-map controls are visible; only the panel label 'a' appears.",
            "reason": "No applicable page elements are present for this check."
          },
          {
            "id": "VH-04",
            "status": "NA",
            "evidence": "No labels are visible on the map.",
            "reason": "Thematic and reference label roles cannot coexist or be compared."
          },
          {
            "id": "VH-05",
            "status": "PASS",
            "evidence": "The small panel label 'a' at lower left is unobtrusive and does not cover mapped features.",
            "reason": "An ancillary element exists but does not distract or hide important information."
          }
        ]
      }
    },
    {
      "index": 5,
      "round": 2,
      "image": "navigation.png",
      "usage": {
        "completion_tokens": 1357,
        "prompt_tokens": 2062,
        "total_tokens": 3419,
        "completion_tokens_details": {
          "reasoning_tokens": 987
        },
        "prompt_tokens_details": {
          "cached_tokens": 768,
          "created_cache_tokens": 1024,
          "multimodal_tokens": {
            "image": 325
          }
        }
      },
      "seconds": 12.56301999092102,
      "finish_reason": "stop",
      "raw_reply": "{\"map_description\":\"A web-map screenshot of a city park and surrounding streets with a highlighted route between two markers.\",\"map_type\":\"thematic\",\"main_subject\":\"Route between the green start marker and red destination marker\",\"subject_basis\":\"inferred\",\"checks\":[{\"id\":\"VH-01\",\"status\":\"PASS\",\"evidence\":\"No title or legend is visible; the distinct repeated yellow dotted line with green and red endpoints establishes the route, and it is the first prominent overlay noticed.\",\"reason\":\"The inferred primary subject wins visually over ordinary basemap features.\"},{\"id\":\"VH-02\",\"status\":\"PASS\",\"evidence\":\"The yellow dotted route is the brightest and largest repeated mark and remains traceable through Stadsparken and the denser eastern street blocks; OSM roads, buildings, and labels are visually secondary.\",\"reason\":\"The thematic layer is clearly easier to notice and follow than the basemap.\"},{\"id\":\"VH-03\",\"status\":\"PASS\",\"evidence\":\"The Karta/Satellit/OSM tabs and zoom controls are small, peripheral, and lower-contrast than the central route; attribution is unobtrusive at the bottom.\",\"reason\":\"Page and web-map elements guide reading without competing with the subject.\"},{\"id\":\"VH-04\",\"status\":\"NA\",\"evidence\":\"Street and place names are reference labels; the route overlay has no thematic labels.\",\"reason\":\"Only one label role is present, so thematic-versus-reference label hierarchy does not apply.\"},{\"id\":\"VH-05\",\"status\":\"PASS\",\"evidence\":\"Zoom controls, layer tabs, attribution, and thin dashed overlays are present but do not cover the route or obscure key map content.\",\"reason\":\"Ancillary elements exist and remain unobtrusive.\"}]}",
      "parsed": {
        "map_description": "A web-map screenshot of a city park and surrounding streets with a highlighted route between two markers.",
        "map_type": "thematic",
        "main_subject": "Route between the green start marker and red destination marker",
        "subject_basis": "inferred",
        "checks": [
          {
            "id": "VH-01",
            "status": "PASS",
            "evidence": "No title or legend is visible; the distinct repeated yellow dotted line with green and red endpoints establishes the route, and it is the first prominent overlay noticed.",
            "reason": "The inferred primary subject wins visually over ordinary basemap features."
          },
          {
            "id": "VH-02",
            "status": "PASS",
            "evidence": "The yellow dotted route is the brightest and largest repeated mark and remains traceable through Stadsparken and the denser eastern street blocks; OSM roads, buildings, and labels are visually secondary.",
            "reason": "The thematic layer is clearly easier to notice and follow than the basemap."
          },
          {
            "id": "VH-03",
            "status": "PASS",
            "evidence": "The Karta/Satellit/OSM tabs and zoom controls are small, peripheral, and lower-contrast than the central route; attribution is unobtrusive at the bottom.",
            "reason": "Page and web-map elements guide reading without competing with the subject."
          },
          {
            "id": "VH-04",
            "status": "NA",
            "evidence": "Street and place names are reference labels; the route overlay has no thematic labels.",
            "reason": "Only one label role is present, so thematic-versus-reference label hierarchy does not apply."
          },
          {
            "id": "VH-05",
            "status": "PASS",
            "evidence": "Zoom controls, layer tabs, attribution, and thin dashed overlays are present but do not cover the route or obscure key map content.",
            "reason": "Ancillary elements exist and remain unobtrusive."
          }
        ]
      }
    },
    {
      "index": 6,
      "round": 3,
      "image": "building.png",
      "usage": {
        "completion_tokens": 2716,
        "prompt_tokens": 2099,
        "total_tokens": 4815,
        "completion_tokens_details": {
          "reasoning_tokens": 2248
        },
        "prompt_tokens_details": {
          "cached_tokens": 1536,
          "created_cache_tokens": 256,
          "multimodal_tokens": {
            "image": 362
          }
        }
      },
      "seconds": 24.985769987106323,
      "finish_reason": "stop",
      "raw_reply": "{\n  \"map_description\": \"A two-panel locator map with a small regional inset (A) and a large main map (B) showing labeled red site markers across a dense urban and green landscape.\",\n  \"map_type\": \"thematic\",\n  \"main_subject\": \"labeled red site locations (AH, VR, HL, etc.)\",\n  \"subject_basis\": \"inferred\",\n  \"checks\": [\n    {\n      \"id\": \"VH-01\",\n      \"status\": \"PASS\",\n      \"evidence\": \"The repeated red dots with white code labels are the only distinct overlay and are distributed across panel B; the labels draw attention ahead of the gray urban fabric.\",\n      \"reason\": \"The inferred subject is the first noticed mapped feature and remains visually dominant.\"\n    },\n    {\n      \"id\": \"VH-02\",\n      \"status\": \"FAIL\",\n      \"evidence\": \"Small red site dots sit within dense dark-gray urban blocks and a red road network, especially around the central cluster (EM, SA, NP, QU); the red roads share hue with the dots.\",\n      \"reason\": \"The dense basemap and same-hue road lines compete with the thematic points, making them harder to follow.\"\n    },\n    {\n      \"id\": \"VH-03\",\n      \"status\": \"PASS\",\n      \"evidence\": \"Panel B dominates; the A/B panel labels, north arrow, scale bar, and small locator inset are unobtrusive and support orientation.\",\n      \"reason\": \"Page elements guide reading without outranking the mapped subject.\"\n    },\n    {\n      \"id\": \"VH-04\",\n      \"status\": \"NA\",\n      \"evidence\": \"Only site-code labels (AH, VR, HL, etc.) are visible; no separate reference-label class can be distinguished.\",\n      \"reason\": \"The trigger is absent because only one label role appears.\"\n    },\n    {\n      \"id\": \"VH-05\",\n      \"status\": \"PASS\",\n      \"evidence\": \"The locator inset, north arrow, and scale bar are ancillary but do not cover or distract from the site markers.\",\n      \"reason\": \"Applicable ancillary elements are unobtrusive.\"\n    }\n  ]\n}",
      "parsed": {
        "map_description": "A two-panel locator map with a small regional inset (A) and a large main map (B) showing labeled red site markers across a dense urban and green landscape.",
        "map_type": "thematic",
        "main_subject": "labeled red site locations (AH, VR, HL, etc.)",
        "subject_basis": "inferred",
        "checks": [
          {
            "id": "VH-01",
            "status": "PASS",
            "evidence": "The repeated red dots with white code labels are the only distinct overlay and are distributed across panel B; the labels draw attention ahead of the gray urban fabric.",
            "reason": "The inferred subject is the first noticed mapped feature and remains visually dominant."
          },
          {
            "id": "VH-02",
            "status": "FAIL",
            "evidence": "Small red site dots sit within dense dark-gray urban blocks and a red road network, especially around the central cluster (EM, SA, NP, QU); the red roads share hue with the dots.",
            "reason": "The dense basemap and same-hue road lines compete with the thematic points, making them harder to follow."
          },
          {
            "id": "VH-03",
            "status": "PASS",
            "evidence": "Panel B dominates; the A/B panel labels, north arrow, scale bar, and small locator inset are unobtrusive and support orientation.",
            "reason": "Page elements guide reading without outranking the mapped subject."
          },
          {
            "id": "VH-04",
            "status": "NA",
            "evidence": "Only site-code labels (AH, VR, HL, etc.) are visible; no separate reference-label class can be distinguished.",
            "reason": "The trigger is absent because only one label role appears."
          },
          {
            "id": "VH-05",
            "status": "PASS",
            "evidence": "The locator inset, north arrow, and scale bar are ancillary but do not cover or distract from the site markers.",
            "reason": "Applicable ancillary elements are unobtrusive."
          }
        ]
      }
    },
    {
      "index": 7,
      "round": 3,
      "image": "simple.png",
      "usage": {
        "completion_tokens": 1008,
        "prompt_tokens": 1935,
        "total_tokens": 2943,
        "completion_tokens_details": {
          "reasoning_tokens": 704
        },
        "prompt_tokens_details": {
          "cached_tokens": 1792,
          "created_cache_tokens": 0,
          "multimodal_tokens": {
            "image": 198
          }
        }
      },
      "seconds": 9.422580003738403,
      "finish_reason": "stop",
      "raw_reply": "{\"map_description\":\"Black-and-white line map of urban building footprints and roads around a roundabout, with a small panel label '(a)' at lower left.\",\"map_type\":\"reference\",\"main_subject\":null,\"subject_basis\":\"uncertain\",\"checks\":[{\"id\":\"VH-01\",\"status\":\"UNKNOWN\",\"evidence\":\"No title or legend; only ordinary black building and road linework, with an isolated roundabout.\",\"reason\":\"No distinct repeated thematic overlay or stated subject establishes a reliable primary subject.\"},{\"id\":\"VH-02\",\"status\":\"NA\",\"evidence\":\"All visible linework is uniform black; no separate thematic layer can be identified against a basemap.\",\"reason\":\"The trigger requires a distinct thematic layer and supporting basemap.\"},{\"id\":\"VH-03\",\"status\":\"NA\",\"evidence\":\"No title, legend, inset, scale, source note, north arrow, or web-map controls are visible; only a small '(a)' panel label.\",\"reason\":\"None of the specified page elements is present.\"},{\"id\":\"VH-04\",\"status\":\"NA\",\"evidence\":\"No thematic or reference labels are visible.\",\"reason\":\"Label hierarchy cannot be assessed without labels.\"},{\"id\":\"VH-05\",\"status\":\"PASS\",\"evidence\":\"The small '(a)' panel label sits in the lower-left margin and does not cover map linework.\",\"reason\":\"The only ancillary element is unobtrusive and does not obstruct important content.\"}]}",
      "parsed": {
        "map_description": "Black-and-white line map of urban building footprints and roads around a roundabout, with a small panel label '(a)' at lower left.",
        "map_type": "reference",
        "main_subject": null,
        "subject_basis": "uncertain",
        "checks": [
          {
            "id": "VH-01",
            "status": "UNKNOWN",
            "evidence": "No title or legend; only ordinary black building and road linework, with an isolated roundabout.",
            "reason": "No distinct repeated thematic overlay or stated subject establishes a reliable primary subject."
          },
          {
            "id": "VH-02",
            "status": "NA",
            "evidence": "All visible linework is uniform black; no separate thematic layer can be identified against a basemap.",
            "reason": "The trigger requires a distinct thematic layer and supporting basemap."
          },
          {
            "id": "VH-03",
            "status": "NA",
            "evidence": "No title, legend, inset, scale, source note, north arrow, or web-map controls are visible; only a small '(a)' panel label.",
            "reason": "None of the specified page elements is present."
          },
          {
            "id": "VH-04",
            "status": "NA",
            "evidence": "No thematic or reference labels are visible.",
            "reason": "Label hierarchy cannot be assessed without labels."
          },
          {
            "id": "VH-05",
            "status": "PASS",
            "evidence": "The small '(a)' panel label sits in the lower-left margin and does not cover map linework.",
            "reason": "The only ancillary element is unobtrusive and does not obstruct important content."
          }
        ]
      }
    },
    {
      "index": 8,
      "round": 3,
      "image": "navigation.png",
      "usage": {
        "completion_tokens": 1238,
        "prompt_tokens": 2062,
        "total_tokens": 3300,
        "completion_tokens_details": {
          "reasoning_tokens": 864
        },
        "prompt_tokens_details": {
          "cached_tokens": 1792,
          "created_cache_tokens": 0,
          "multimodal_tokens": {
            "image": 325
          }
        }
      },
      "seconds": 12.51826000213623,
      "finish_reason": "stop",
      "raw_reply": "{\"map_description\":\"A web-map screenshot of Stadsparken and surrounding streets with a prominent yellow dotted route and green/red endpoint markers.\",\"map_type\":\"thematic\",\"main_subject\":\"Route through Stadsparken and nearby streets\",\"subject_basis\":\"inferred\",\"checks\":[{\"id\":\"VH-01\",\"status\":\"PASS\",\"evidence\":\"The distinct repeated yellow dotted overlay with green start and red end markers is the first strong mapped feature noticed; street and building detail is secondary.\",\"reason\":\"The inferred route subject wins visual attention over ordinary basemap features.\"},{\"id\":\"VH-02\",\"status\":\"PASS\",\"evidence\":\"Thematic layer: large, saturated yellow route dots and red/green endpoints. Competing basemap: dense gray building blocks and red/orange roads around Stadsparken. The route remains continuous and easy to follow.\",\"reason\":\"The thematic route is clearly more noticeable than the dense basemap.\"},{\"id\":\"VH-03\",\"status\":\"PASS\",\"evidence\":\"Top Karta/Satellit/OSM tabs and zoom controls are small and peripheral; no large title or legend competes with the route.\",\"reason\":\"Visible page elements guide reading without drawing attention ahead of the subject.\"},{\"id\":\"VH-04\",\"status\":\"NA\",\"evidence\":\"Street and place-name reference labels are visible, but no thematic labels are present to compare against them.\",\"reason\":\"Only one label role is present.\"},{\"id\":\"VH-05\",\"status\":\"PASS\",\"evidence\":\"Thin dashed blue/red/green overlays cross the map, but they are light and do not hide the yellow route or key endpoints.\",\"reason\":\"Ancillary non-basemap elements exist but do not conspicuously distract or obstruct important content.\"}]}",
      "parsed": {
        "map_description": "A web-map screenshot of Stadsparken and surrounding streets with a prominent yellow dotted route and green/red endpoint markers.",
        "map_type": "thematic",
        "main_subject": "Route through Stadsparken and nearby streets",
        "subject_basis": "inferred",
        "checks": [
          {
            "id": "VH-01",
            "status": "PASS",
            "evidence": "The distinct repeated yellow dotted overlay with green start and red end markers is the first strong mapped feature noticed; street and building detail is secondary.",
            "reason": "The inferred route subject wins visual attention over ordinary basemap features."
          },
          {
            "id": "VH-02",
            "status": "PASS",
            "evidence": "Thematic layer: large, saturated yellow route dots and red/green endpoints. Competing basemap: dense gray building blocks and red/orange roads around Stadsparken. The route remains continuous and easy to follow.",
            "reason": "The thematic route is clearly more noticeable than the dense basemap."
          },
          {
            "id": "VH-03",
            "status": "PASS",
            "evidence": "Top Karta/Satellit/OSM tabs and zoom controls are small and peripheral; no large title or legend competes with the route.",
            "reason": "Visible page elements guide reading without drawing attention ahead of the subject."
          },
          {
            "id": "VH-04",
            "status": "NA",
            "evidence": "Street and place-name reference labels are visible, but no thematic labels are present to compare against them.",
            "reason": "Only one label role is present."
          },
          {
            "id": "VH-05",
            "status": "PASS",
            "evidence": "Thin dashed blue/red/green overlays cross the map, but they are light and do not hide the yellow route or key endpoints.",
            "reason": "Ancillary non-basemap elements exist but do not conspicuously distract or obstruct important content."
          }
        ]
      }
    }
  ],
  "summary": {
    "completed_calls": 9,
    "planned_calls": 9,
    "usage_total": {
      "input_tokens": 18288,
      "output_tokens": 15779,
      "total_tokens": 34067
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
            "evidence": "A distinct repeated yellow dotted line runs from the green marker near the park's west edge to the red marker at Repslagaren; it is the first strong feature, ahead of street labels and POI icons.",
            "reason": "The inferred route subject wins at first glance.",
            "trial": 1
          },
          {
            "round": 2,
            "status": "PASS",
            "evidence": "No title or legend is visible; the distinct repeated yellow dotted line with green and red endpoints establishes the route, and it is the first prominent overlay noticed.",
            "reason": "The inferred primary subject wins visually over ordinary basemap features.",
            "trial": 5
          },
          {
            "round": 3,
            "status": "PASS",
            "evidence": "The distinct repeated yellow dotted overlay with green start and red end markers is the first strong mapped feature noticed; street and building detail is secondary.",
            "reason": "The inferred route subject wins visual attention over ordinary basemap features.",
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
            "evidence": "The thematic yellow dotted route is compared with the OSM basemap: dense gray street/building linework and red/blue dashed lines around Stadsparken and Södertull compete, but the route dots are larger, brighter, and continuous.",
            "reason": "The theme remains clearly easier to notice and follow than the basemap.",
            "trial": 1
          },
          {
            "round": 2,
            "status": "PASS",
            "evidence": "The yellow dotted route is the brightest and largest repeated mark and remains traceable through Stadsparken and the denser eastern street blocks; OSM roads, buildings, and labels are visually secondary.",
            "reason": "The thematic layer is clearly easier to notice and follow than the basemap.",
            "trial": 5
          },
          {
            "round": 3,
            "status": "PASS",
            "evidence": "Thematic layer: large, saturated yellow route dots and red/green endpoints. Competing basemap: dense gray building blocks and red/orange roads around Stadsparken. The route remains continuous and easy to follow.",
            "reason": "The thematic route is clearly more noticeable than the dense basemap.",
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
            "evidence": "The top Karta/Satellit/OSM tabs and left zoom controls are small and peripheral; no large title or legend competes with the route.",
            "reason": "The page controls guide reading without outranking the subject.",
            "trial": 1
          },
          {
            "round": 2,
            "status": "PASS",
            "evidence": "The Karta/Satellit/OSM tabs and zoom controls are small, peripheral, and lower-contrast than the central route; attribution is unobtrusive at the bottom.",
            "reason": "Page and web-map elements guide reading without competing with the subject.",
            "trial": 5
          },
          {
            "round": 3,
            "status": "PASS",
            "evidence": "Top Karta/Satellit/OSM tabs and zoom controls are small and peripheral; no large title or legend competes with the route.",
            "reason": "Visible page elements guide reading without drawing attention ahead of the subject.",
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
            "evidence": "Only reference place labels such as Stadsparken, Södertull, and Repslagaren are visible; the route has no thematic text labels.",
            "reason": "Thematic and reference label roles do not coexist.",
            "trial": 1
          },
          {
            "round": 2,
            "status": "NA",
            "evidence": "Street and place names are reference labels; the route overlay has no thematic labels.",
            "reason": "Only one label role is present, so thematic-versus-reference label hierarchy does not apply.",
            "trial": 5
          },
          {
            "round": 3,
            "status": "NA",
            "evidence": "Street and place-name reference labels are visible, but no thematic labels are present to compare against them.",
            "reason": "Only one label role is present.",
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
            "evidence": "Blue and red dashed overlays and P/H icons are present, but none conspicuously hides the yellow route or key labels.",
            "reason": "The ancillary elements do not distract enough to impair interpretation.",
            "trial": 1
          },
          {
            "round": 2,
            "status": "PASS",
            "evidence": "Zoom controls, layer tabs, attribution, and thin dashed overlays are present but do not cover the route or obscure key map content.",
            "reason": "Ancillary elements exist and remain unobtrusive.",
            "trial": 5
          },
          {
            "round": 3,
            "status": "PASS",
            "evidence": "Thin dashed blue/red/green overlays cross the map, but they are light and do not hide the yellow route or key endpoints.",
            "reason": "Ancillary non-basemap elements exist but do not conspicuously distract or obstruct important content.",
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
            "evidence": "No title or legend is visible, and there is no distinct repeated thematic overlay. The roundabout and road junction are ordinary black linework.",
            "reason": "No reliable primary subject can be established from the visible evidence.",
            "trial": 2
          },
          {
            "round": 2,
            "status": "UNKNOWN",
            "evidence": "No title, legend, or distinct repeated thematic overlay; only ordinary road, building, and roundabout linework.",
            "reason": "A reliable primary subject cannot be established from the visible content.",
            "trial": 4
          },
          {
            "round": 3,
            "status": "UNKNOWN",
            "evidence": "No title or legend; only ordinary black building and road linework, with an isolated roundabout.",
            "reason": "No distinct repeated thematic overlay or stated subject establishes a reliable primary subject.",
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
            "evidence": "All visible linework appears to be ordinary reference-map content: buildings, roads, and a roundabout. No separate thematic layer is identifiable.",
            "reason": "The theme-versus-basemap comparison does not apply without a distinct thematic layer.",
            "trial": 2
          },
          {
            "round": 2,
            "status": "NA",
            "evidence": "No separate thematic layer is visible; all linework functions as basemap/reference content.",
            "reason": "The theme-versus-basemap comparison trigger is absent.",
            "trial": 4
          },
          {
            "round": 3,
            "status": "NA",
            "evidence": "All visible linework is uniform black; no separate thematic layer can be identified against a basemap.",
            "reason": "The trigger requires a distinct thematic layer and supporting basemap.",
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
            "evidence": "No title, legend, inset, scale bar, source note, north arrow, or web-map controls are visible; only a small panel label '(a)' appears.",
            "reason": "None of the page elements covered by this item is present.",
            "trial": 2
          },
          {
            "round": 2,
            "status": "NA",
            "evidence": "No title, legend, inset, scale, source note, north arrow, or web-map controls are visible; only the panel label 'a' appears.",
            "reason": "No applicable page elements are present for this check.",
            "trial": 4
          },
          {
            "round": 3,
            "status": "NA",
            "evidence": "No title, legend, inset, scale, source note, north arrow, or web-map controls are visible; only a small '(a)' panel label.",
            "reason": "None of the specified page elements is present.",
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
            "evidence": "No thematic or reference labels are visible on the map.",
            "reason": "Label hierarchy cannot be assessed when no labels appear.",
            "trial": 2
          },
          {
            "round": 2,
            "status": "NA",
            "evidence": "No labels are visible on the map.",
            "reason": "Thematic and reference label roles cannot coexist or be compared.",
            "trial": 4
          },
          {
            "round": 3,
            "status": "NA",
            "evidence": "No thematic or reference labels are visible.",
            "reason": "Label hierarchy cannot be assessed without labels.",
            "trial": 7
          }
        ]
      },
      {
        "image": "simple.png",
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
            "evidence": "The only non-basemap element is the small panel label '(a)' at bottom left, which is unobtrusive and obstructs no map content.",
            "reason": "An ancillary element exists but does not distract or hide important information.",
            "trial": 2
          },
          {
            "round": 2,
            "status": "PASS",
            "evidence": "The small panel label 'a' at lower left is unobtrusive and does not cover mapped features.",
            "reason": "An ancillary element exists but does not distract or hide important information.",
            "trial": 4
          },
          {
            "round": 3,
            "status": "PASS",
            "evidence": "The small '(a)' panel label sits in the lower-left margin and does not cover map linework.",
            "reason": "The only ancillary element is unobtrusive and does not obstruct important content.",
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
            "evidence": "The repeated red dots with white-box site codes are the clearest discrete overlay; no title or legend states the subject, so it is inferred.",
            "reason": "The inferred primary subject is visually prominent and is not displaced by another mapped feature.",
            "trial": 0
          },
          {
            "round": 2,
            "status": "PASS",
            "evidence": "Distinct repeated red dots with white site-code labels are the only clear thematic overlay; the labels are high-contrast and draw attention despite the busy basemap.",
            "reason": "The inferred primary subject remains visually prominent.",
            "trial": 3
          },
          {
            "round": 3,
            "status": "PASS",
            "evidence": "The repeated red dots with white code labels are the only distinct overlay and are distributed across panel B; the labels draw attention ahead of the gray urban fabric.",
            "reason": "The inferred subject is the first noticed mapped feature and remains visually dominant.",
            "trial": 6
          }
        ]
      },
      {
        "image": "building.png",
        "id": "VH-02",
        "name": "Theme versus basemap",
        "vote": "FAIL",
        "agreement": 2,
        "counts": {
          "PASS": 1,
          "FAIL": 2
        },
        "trials": [
          {
            "round": 1,
            "status": "PASS",
            "evidence": "Thematic layer: red site dots and white site-code labels. Competing basemap: dense dark-gray built-up areas and thin red road lines, especially in central B. The white labels remain high-contrast and the red dots stay visible.",
            "reason": "The thematic overlay is easier to notice and follow than the muted, dense basemap.",
            "trial": 0
          },
          {
            "round": 2,
            "status": "FAIL",
            "evidence": "Thematic red dots/site labels compete with dark gray urban land cover and dense red road lines, especially in the central and eastern urban core; the dots are small against high line density and dark saturation.",
            "reason": "The basemap competes with and makes the thematic marks harder to follow.",
            "trial": 3
          },
          {
            "round": 3,
            "status": "FAIL",
            "evidence": "Small red site dots sit within dense dark-gray urban blocks and a red road network, especially around the central cluster (EM, SA, NP, QU); the red roads share hue with the dots.",
            "reason": "The dense basemap and same-hue road lines compete with the thematic points, making them harder to follow.",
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
            "evidence": "Panel labels A/B, north arrow, and scale bar are small and peripheral; no title or legend is present.",
            "reason": "These page elements guide reading without drawing attention ahead of the site overlay.",
            "trial": 0
          },
          {
            "round": 2,
            "status": "PASS",
            "evidence": "Panel letters A/B, the locator inset, north arrow, and scale bar are visible; the inset is separated and panel B clearly dominates.",
            "reason": "Page elements guide reading without overtaking the main map.",
            "trial": 3
          },
          {
            "round": 3,
            "status": "PASS",
            "evidence": "Panel B dominates; the A/B panel labels, north arrow, scale bar, and small locator inset are unobtrusive and support orientation.",
            "reason": "Page elements guide reading without outranking the mapped subject.",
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
            "evidence": "Only thematic white-box site codes are visible; no separate reference labels can be distinguished.",
            "reason": "The trigger of coexisting thematic and reference labels is absent.",
            "trial": 0
          },
          {
            "round": 2,
            "status": "NA",
            "evidence": "Only site-code labels are visible; no separate reference-label class can be distinguished.",
            "reason": "The trigger of coexisting thematic and reference labels is absent.",
            "trial": 3
          },
          {
            "round": 3,
            "status": "NA",
            "evidence": "Only site-code labels (AH, VR, HL, etc.) are visible; no separate reference-label class can be distinguished.",
            "reason": "The trigger is absent because only one label role appears.",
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
            "evidence": "Locator inset A, north arrow, and scale bar are separate or marginal and do not obscure site labels.",
            "reason": "Applicable ancillary elements exist but do not conspicuously distract or hide important content.",
            "trial": 0
          },
          {
            "round": 2,
            "status": "PASS",
            "evidence": "The locator inset, north arrow, scale bar, and panel letters are ancillary; the inset sits outside the main map and does not cover thematic content.",
            "reason": "Applicable non-basemap elements do not conspicuously distract or hide important information.",
            "trial": 3
          },
          {
            "round": 3,
            "status": "PASS",
            "evidence": "The locator inset, north arrow, and scale bar are ancillary but do not cover or distract from the site markers.",
            "reason": "Applicable ancillary elements are unobtrusive.",
            "trial": 6
          }
        ]
      }
    ],
    "ground_truth": null,
    "accuracy": null
  }
};
