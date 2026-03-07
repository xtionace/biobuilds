"""Show all tagged liked videos for quick review."""
import json

data = json.load(open("scripts/output/liked-videos.json", encoding="utf-8"))
tagged = [v for v in data["videos"] if v["tags"]]
print(f"Tagged videos: {len(tagged)}\n")

for v in tagged:
    vid = v["videoId"]
    dur = v["durationFormatted"]
    tags = ", ".join(v["tags"])
    title = v["title"]
    eng = "EN" if v["isLikelyEnglish"] else "??"
    print(f"  {vid} | {dur:>8} | {eng} | [{tags}]")
    print(f"    {title}")
    print()
