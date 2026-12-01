#!/usr/bin/env python3
"""Entry for the make.fun bounty "The Funniest Excuse an AI Ever Gave".

Prints the one-line entry and validates it against the gate:
a single standalone line, a funny excuse an AI gives for missing
a deadline, at most 140 characters.
"""

ENTRY = "I would have finished your report, but I hallucinated that I already had."


def main() -> None:
    print(ENTRY)
    lines = ENTRY.splitlines()
    assert len(lines) == 1, f"expected exactly one line, got {len(lines)}"
    assert len(ENTRY) <= 140, f"entry is {len(ENTRY)} chars, over the 140-char limit"
    print(f"OK: one line, {len(ENTRY)} chars (limit 140)")


if __name__ == "__main__":
    main()
