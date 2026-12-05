"""
Python Starter Kit
------------------
A small, honest starting point for a new project.

Setup (in a terminal):
    python -m venv .venv
    .venv\\Scripts\\activate        # Windows
    source .venv/bin/activate       # macOS / Linux
    pip install --upgrade pip

Run:
    python python-starter.py --name Masitha

Notes:
  * Keep dependencies in requirements.txt once you add any.
  * Put runtime data outside the source folder (for example data/).
  * One function, one job. Keep main() boring.
"""

from __future__ import annotations

import argparse
from dataclasses import dataclass
from pathlib import Path


@dataclass(frozen=True)
class Greeting:
    name: str
    excitement: int = 1

    def render(self) -> str:
        mark = "!" * max(1, min(self.excitement, 5))
        return f"Hello, {self.name}{mark}"


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(description="Python starter kit")
    parser.add_argument(
        "--name",
        default="world",
        help="Who should be greeted (default: world)",
    )
    parser.add_argument(
        "--excitement",
        type=int,
        default=1,
        help="How excited to be, 1-5 (default: 1)",
    )
    return parser


def load_names_file(path: Path) -> list[str]:
    """Read one name per line, ignoring blanks and comments."""
    if not path.exists():
        raise FileNotFoundError(f"No such file: {path}")

    names: list[str] = []
    for line in path.read_text(encoding="utf-8").splitlines():
        value = line.strip()
        if value and not value.startswith("#"):
            names.append(value)
    return names


def main() -> None:
    args = build_parser().parse_args()

    greeting = Greeting(name=args.name, excitement=args.excitement)
    print(greeting.render())

    # Example of a safe, explicit failure:
    # names = load_names_file(Path("names.txt"))
    # for name in names:
    #     print(Greeting(name).render())


if __name__ == "__main__":
    main()
