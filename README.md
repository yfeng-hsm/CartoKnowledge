# CartoKnowledge

Open index.html locally or serve the root of the master branch on GitHub Pages. No build, API key or external script is needed.

The site uses two consistent knowledge categories: Strictly Checkable Knowledge for explicit compatibility rules, and Descriptive Knowledge for contextual design guidance and model comparisons. The homepage links to Compatibility Checks, Evidence Based Review, and Model Comparison. The review covers five FRIEDA maps, one user-supplied Recife map and 44 checks from the MSW v2 project. Its 28 visual checks use model observations. The other 16 require external evidence.

Visual Variables shows Qwen 4 and JGU DeepSeek V4.1 Flash results for 8 maps, 3 methods and 3 repetitions. Ex07, Ex08 and the cyclic rule are excluded from the page, charts, votes and export. The CSV source retains the historical raw rows for traceability; the page filters them out. In results.js model 0 is Qwen 4 and model 1 is DeepSeek. A majority requires two votes. For triple accuracy we match complete sets of observations.

Model Comparison shows Qwen 4 and DeepSeek V4.1 Flash side by side on the six MSW audit maps. Its generated data applies the same SHACL rules to three calls per model and defaults to differing check items, followed by matching ones. With the local model-run archives present, regenerate the static data with `./.venv/bin/python -c 'import runpy; runpy.run_path("frieda/model_comparison.py", run_name="__main__")'`.

The six visual variables are drawn from [UCGIS CV-03-008](https://gistbok-topics.ucgis.org/CV-03-008), Figure 1. The whitelist is an experimental adaptation with 21 combinations; cyclic data and Ex07/Ex08 are excluded. The eight maps are not a held-out test set. Original credits appear on the supplied maps.

Only the public assets and compact trial data are tracked. Local run archives, requests, model responses and test scripts are excluded.
