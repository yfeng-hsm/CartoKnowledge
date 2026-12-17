"""Run DeepSeek on exactly the Qwen v3 visual-hierarchy prompt and image order."""

from pathlib import Path

import vh_evaluate_v3  # Sets the expanded five-item prompt in vh_evaluate.
import vh_evaluate as core


core.MODEL = "deepseek-v4.1-flash"
core.URL = "https://ki-chat.uni-mainz.de/api/chat/completions"
core.KEY_LABEL = "JGU key: "
core.MAX_TOKENS = 16384
core.INCLUDE_TOOLS = False
core.ORDER_FROM = Path(__file__).resolve().parent / "vh-order-v3.json"


if __name__ == "__main__":
    core.main()
