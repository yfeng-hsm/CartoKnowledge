"""Run DeepSeek on the same four-map expanded VH evaluation."""

from pathlib import Path
import vh_evaluate_v3
import vh_evaluate as core

core.VERSION = "v3-four-maps"
core.IMAGES = [Path(__file__).resolve().parent / "pic_vh" / name for name in ("navigation.png", "simple.png", "building.png", "compare.png")]
core.MODEL = "deepseek-v4.1-flash"
core.URL = "https://ki-chat.uni-mainz.de/api/chat/completions"
core.KEY_LABEL = "JGU key: "
core.MAX_TOKENS = 16384
core.INCLUDE_TOOLS = False

if __name__ == "__main__":
    core.main()
