"""Run the current expanded VH checks on all four maps in pic_vh."""

from pathlib import Path
import vh_evaluate_v3
import vh_evaluate as core

core.VERSION = "v3-four-maps"
core.IMAGES = [Path(__file__).resolve().parent / "pic_vh" / name for name in ("navigation.png", "simple.png", "building.png", "compare.png")]
core.MODEL = "qwen4:latest"
core.URL = "https://i3admins-mac-studio.tail0cf5a7.ts.net/api/chat/completions"
core.KEY_LABEL = "Mac Studio key: "
core.MAX_TOKENS = 8192
core.INCLUDE_TOOLS = True

if __name__ == "__main__":
    core.main()
