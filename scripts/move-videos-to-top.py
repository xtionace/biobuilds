"""
Move all YouTube video blocks to right after the overview block in each lesson.

For each lesson in each building module file:
1. Find the overview block's closing line
2. Find the youtube block (if any)
3. If the youtube block isn't already right after the overview, move it there
"""

import re
from pathlib import Path

BASE = Path(__file__).resolve().parent.parent / "src" / "data" / "lessons" / "building"


def find_block_range(lines, start_search, end_search, block_type):
    """Find the line range of a content block by its type.
    Returns (block_start, block_end) where block_start is the opening { line
    and block_end is the closing }, line.
    """
    for i in range(start_search, end_search):
        if f'type: "{block_type}"' in lines[i]:
            # Walk backwards to find opening {
            block_start = None
            for j in range(i - 1, start_search - 1, -1):
                if re.match(r"^\s{6}\{", lines[j]):
                    block_start = j
                    break
            # Walk forwards to find closing },
            block_end = None
            brace_depth = 0
            for j in range(block_start, end_search):
                brace_depth += lines[j].count("{") - lines[j].count("}")
                if brace_depth == 0 and re.match(r"^\s{6}\},?", lines[j]):
                    block_end = j
                    break
            if block_start is not None and block_end is not None:
                return (block_start, block_end)
    return None


def find_overview_end(lines, start_search, end_search):
    """Find the closing line of the overview block.
    The overview block has type: "overview" and ends with },
    """
    result = find_block_range(lines, start_search, end_search, "overview")
    if result:
        return result[1]  # Return just the end line
    return None


def find_youtube_block(lines, start_search, end_search):
    """Find the youtube block range.
    Returns (start_line, end_line) or None.
    """
    return find_block_range(lines, start_search, end_search, "youtube")


def process_file(filepath):
    text = filepath.read_text(encoding="utf-8")
    lines = text.splitlines(keepends=True)

    # Find all lesson starts (lines with id: "b-lesson-")
    lesson_starts = []
    for i, line in enumerate(lines):
        if re.search(r'id: "b-lesson-', line):
            lesson_starts.append(i)

    if not lesson_starts:
        print(f"  No lessons found in {filepath.name}")
        return

    moves = []  # List of (youtube_start, youtube_end, insert_after)

    for idx, lesson_start in enumerate(lesson_starts):
        # Determine lesson end
        lesson_end = lesson_starts[idx + 1] if idx + 1 < len(lesson_starts) else len(lines)

        # Find overview block end
        overview_end = find_overview_end(lines, lesson_start, lesson_end)
        if overview_end is None:
            continue

        # Find youtube block
        youtube_range = find_youtube_block(lines, lesson_start, lesson_end)
        if youtube_range is None:
            continue

        yt_start, yt_end = youtube_range

        # Check if youtube is already right after overview
        # "Right after" means the youtube block start is overview_end + 1
        if yt_start == overview_end + 1:
            print(f"  {filepath.name} lesson {idx+1}: youtube already at position 1 — skipping")
            continue

        print(f"  {filepath.name} lesson {idx+1}: moving youtube from line {yt_start+1} to after line {overview_end+1}")
        moves.append((yt_start, yt_end, overview_end))

    if not moves:
        print(f"  {filepath.name}: no moves needed")
        return

    # Apply moves in reverse order so line numbers stay valid
    for yt_start, yt_end, insert_after in sorted(moves, key=lambda x: x[0], reverse=True):
        # Extract youtube block lines
        youtube_lines = lines[yt_start : yt_end + 1]

        # Remove from current position
        del lines[yt_start : yt_end + 1]

        # Insert after overview end (since we process in reverse and youtube
        # is always after overview, removing youtube doesn't shift insert_after)
        lines[insert_after + 1 : insert_after + 1] = youtube_lines

    filepath.write_text("".join(lines), encoding="utf-8")
    print(f"  {filepath.name}: {len(moves)} move(s) applied")


def main():
    for module_num in range(1, 7):
        filepath = BASE / f"module-{module_num}.ts"
        if not filepath.exists():
            print(f"Skipping {filepath.name} — not found")
            continue
        print(f"\nProcessing {filepath.name}...")
        process_file(filepath)


if __name__ == "__main__":
    main()
