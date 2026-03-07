"""Match liked YouTube videos to building course lessons.

Reads liked-videos.json and scores each video against lessons that need videos.
Outputs match suggestions for human review.

Usage:
    python scripts/match-videos-to-lessons.py
"""

import json
import re
from pathlib import Path

OUTPUT_DIR = Path(__file__).parent / "output"
LIKED_VIDEOS_FILE = OUTPUT_DIR / "liked-videos.json"
MATCHES_FILE = OUTPUT_DIR / "video-matches.json"

# ---------------------------------------------------------------------------
# Lessons that need videos (from codebase analysis)
# ---------------------------------------------------------------------------
LESSONS_NEEDING_VIDEOS = [
    # Module 1: Bamboo as a Building Material (1 video, 5 lessons without)
    {
        "module": 1,
        "moduleTitle": "Bamboo as a Building Material",
        "lessonId": "b-lesson-1",
        "lessonNum": 1,
        "title": "Understanding Bamboo as a Building Material",
        "keywords": ["bamboo properties", "bamboo construction", "bamboo building material", "bamboo introduction", "bamboo basics", "natural building material", "sustainable building"],
        "priority": "P1",
    },
    {
        "module": 1,
        "moduleTitle": "Bamboo as a Building Material",
        "lessonId": "b-lesson-2",
        "lessonNum": 2,
        "title": "Key Design Principles for Bamboo Structures",
        "keywords": ["bamboo design", "post and beam", "grid shell", "bamboo structure design", "bamboo architecture", "bamboo engineering"],
        "priority": "P1",
    },
    {
        "module": 1,
        "moduleTitle": "Bamboo as a Building Material",
        "lessonId": "b-lesson-3",
        "lessonNum": 3,
        "title": "Bamboo Species Selection for Builders",
        "keywords": ["bamboo species", "guadua", "dendrocalamus", "bamboo selection", "bamboo types", "bamboo variety"],
        "priority": "P1",
    },
    {
        "module": 1,
        "moduleTitle": "Bamboo as a Building Material",
        "lessonId": "b-lesson-4",
        "lessonNum": 4,
        "title": "Bamboo Treatment and Preservation",
        "keywords": ["bamboo treatment", "borax", "boric acid", "preservation", "bamboo curing", "bamboo durability"],
        "priority": "P1",
    },
    {
        "module": 1,
        "moduleTitle": "Bamboo as a Building Material",
        "lessonId": "b-lesson-5",
        "lessonNum": 5,
        "title": "Bamboo Grading and Quality Control",
        "keywords": ["bamboo grading", "quality control", "bamboo testing", "bamboo standard", "bamboo inspection"],
        "priority": "P1",
    },
    # Module 2: Bamboo Structural Systems (2 videos, 4 lessons without)
    {
        "module": 2,
        "moduleTitle": "Bamboo Structural Systems",
        "lessonId": "b-lesson-1",
        "lessonNum": 1,
        "title": "Bamboo Structural Systems Deep Dive",
        "keywords": ["bamboo structure", "structural system", "bamboo frame", "bamboo engineering", "bamboo architecture", "structural bamboo"],
        "priority": "P2",
    },
    {
        "module": 2,
        "moduleTitle": "Bamboo Structural Systems",
        "lessonId": "b-lesson-3",
        "lessonNum": 3,
        "title": "Load Paths in Bamboo Frames",
        "keywords": ["load path", "bracing", "bamboo engineering", "structural analysis", "bamboo frame", "lateral bracing"],
        "priority": "P2",
    },
    {
        "module": 2,
        "moduleTitle": "Bamboo Structural Systems",
        "lessonId": "b-lesson-4",
        "lessonNum": 4,
        "title": "Roof Framing for Bamboo Structures",
        "keywords": ["bamboo roof", "truss", "rafter", "purlin", "roof framing", "bamboo roofing"],
        "priority": "P2",
    },
    {
        "module": 2,
        "moduleTitle": "Bamboo Structural Systems",
        "lessonId": "b-lesson-6",
        "lessonNum": 6,
        "title": "Module Project: Plan a Bamboo Pavilion Build",
        "keywords": ["bamboo pavilion", "bamboo project", "build plan", "bamboo construction"],
        "priority": "P3",  # project lesson — video optional
    },
    # Module 3: Ricecrete & Ecocrete (3 videos, 3 without)
    {
        "module": 3,
        "moduleTitle": "Ricecrete & Ecocrete",
        "lessonId": "b-lesson-3",
        "lessonNum": 3,
        "title": "Ricecrete Mix Design and Testing",
        "keywords": ["hempcrete mix", "lime aggregate", "mix ratio", "testing", "ricecrete mix", "mix design", "aggregate ratio"],
        "priority": "P2",
    },
    {
        "module": 3,
        "moduleTitle": "Ricecrete & Ecocrete",
        "lessonId": "b-lesson-4",
        "lessonNum": 4,
        "title": "Curing, Drying, and Finishing Ricecrete",
        "keywords": ["hempcrete curing", "drying time", "lime plaster", "finish", "ricecrete finish", "plaster", "rendering", "tadelakt"],
        "priority": "P2",
    },
    {
        "module": 3,
        "moduleTitle": "Ricecrete & Ecocrete",
        "lessonId": "b-lesson-6",
        "lessonNum": 6,
        "title": "Module Project: Plan a Ricecrete Wall",
        "keywords": ["ricecrete wall", "wall plan", "hempcrete wall", "ricecrete project"],
        "priority": "P3",  # project lesson
    },
    # Module 4: Formwork & Wall Systems (1 video, 5 without)
    {
        "module": 4,
        "moduleTitle": "Formwork & Wall Systems",
        "lessonId": "b-lesson-2",
        "lessonNum": 2,
        "title": "Wall Openings: Doors and Windows",
        "keywords": ["wall opening", "window buck", "door frame", "hempcrete opening", "window frame"],
        "priority": "P1",
    },
    {
        "module": 4,
        "moduleTitle": "Formwork & Wall Systems",
        "lessonId": "b-lesson-3",
        "lessonNum": 3,
        "title": "Building Formwork Panels",
        "keywords": ["formwork panel", "hempcrete form", "plywood form", "formwork build", "shuttering"],
        "priority": "P1",
    },
    {
        "module": 4,
        "moduleTitle": "Formwork & Wall Systems",
        "lessonId": "b-lesson-4",
        "lessonNum": 4,
        "title": "Reinforcement in Ricecrete Walls",
        "keywords": ["reinforcement", "rebar", "mesh", "ricecrete wall", "bamboo reinforcement", "wall reinforcement"],
        "priority": "P1",
    },
    {
        "module": 4,
        "moduleTitle": "Formwork & Wall Systems",
        "lessonId": "b-lesson-5",
        "lessonNum": 5,
        "title": "Cast-in-Place Construction Sequence",
        "keywords": ["cast in place", "hempcrete pour", "wall casting", "construction sequence", "pouring", "tamping"],
        "priority": "P1",
    },
    {
        "module": 4,
        "moduleTitle": "Formwork & Wall Systems",
        "lessonId": "b-lesson-6",
        "lessonNum": 6,
        "title": "Module Project: Build a Sample Wall Panel",
        "keywords": ["wall panel", "sample wall", "wall build", "wall project"],
        "priority": "P3",  # project lesson
    },
    # Module 5: Foundations & Hybrid Systems (0 videos, all 6 without)
    {
        "module": 5,
        "moduleTitle": "Foundations & Hybrid Systems",
        "lessonId": "b-lesson-1",
        "lessonNum": 1,
        "title": "Foundation Systems for Bamboo Buildings",
        "keywords": ["bamboo foundation", "pad footing", "strip foundation", "post plinth", "foundation system"],
        "priority": "P1",
    },
    {
        "module": 5,
        "moduleTitle": "Foundations & Hybrid Systems",
        "lessonId": "b-lesson-2",
        "lessonNum": 2,
        "title": "Bamboo-to-Concrete Connections",
        "keywords": ["bamboo concrete connection", "steel pipe sleeve", "anchor bolt", "base connection", "bamboo connection"],
        "priority": "P1",
    },
    {
        "module": 5,
        "moduleTitle": "Foundations & Hybrid Systems",
        "lessonId": "b-lesson-3",
        "lessonNum": 3,
        "title": "Hybrid Bamboo-Ricecrete Wall Systems",
        "keywords": ["bamboo ricecrete wall", "hybrid building", "natural wall system", "hybrid wall", "bamboo infill"],
        "priority": "P1",
    },
    {
        "module": 5,
        "moduleTitle": "Foundations & Hybrid Systems",
        "lessonId": "b-lesson-4",
        "lessonNum": 4,
        "title": "Floor Systems and Slabs",
        "keywords": ["bamboo floor", "slab on grade", "ricecrete slab", "floor system", "bamboo flooring"],
        "priority": "P1",
    },
    {
        "module": 5,
        "moduleTitle": "Foundations & Hybrid Systems",
        "lessonId": "b-lesson-5",
        "lessonNum": 5,
        "title": "Utilities and Services Integration",
        "keywords": ["plumbing bamboo", "electrical natural building", "utilities", "wiring", "piping", "infrastructure"],
        "priority": "P2",
    },
    {
        "module": 5,
        "moduleTitle": "Foundations & Hybrid Systems",
        "lessonId": "b-lesson-6",
        "lessonNum": 6,
        "title": "Module Project: Design a Hybrid Foundation",
        "keywords": ["hybrid foundation", "foundation design", "bamboo concrete hybrid", "foundation project"],
        "priority": "P3",  # project lesson
    },
]


# ---------------------------------------------------------------------------
# False positive channel blocklist (not building-related content)
# ---------------------------------------------------------------------------
IRRELEVANT_CHANNELS = {
    "JomezPro", "DiscGolfBros", "Paul Ulibarri",  # disc golf
    "ATHLEAN-X™", "Jeff Nippard",  # fitness
    "Graham Stephan", "Ali Abdaal",  # finance/productivity
    "Binging with Babish",  # cooking
    "Lex Fridman",  # podcast
    "Mountlake Church",  # church
    "Traversy Media",  # web dev
    "Fireship",  # tech
}


def score_video_for_lesson(video: dict, lesson: dict) -> float:
    """Score how well a video matches a lesson (0-100)."""
    title = video["title"].lower()
    desc = video["description"].lower()
    text = f"{title} {desc}"
    score = 0.0

    # Check each lesson keyword
    for kw in lesson["keywords"]:
        kw_lower = kw.lower()
        # Exact phrase match in title is strongest
        if kw_lower in title:
            score += 15.0
        # Exact phrase match in description
        elif kw_lower in text:
            score += 7.0
        else:
            # Check individual words
            words = kw_lower.split()
            matches = sum(1 for w in words if re.search(rf"\b{re.escape(w)}\b", text))
            if matches > 0:
                score += 3.0 * (matches / len(words))

    # Bonus for topic tags overlap
    video_tags = set(video.get("tags", []))
    lesson_keywords_text = " ".join(lesson["keywords"]).lower()
    for tag in video_tags:
        if tag in lesson_keywords_text:
            score += 5.0

    # Penalty for very short videos (under 2 min)
    if video["duration"] < 120:
        score *= 0.6

    # Penalty for very long videos (over 45 min) — harder to reference
    if video["duration"] > 2700:
        score *= 0.7

    # Bonus for good duration (3-20 min)
    if 180 <= video["duration"] <= 1200:
        score *= 1.2

    return min(score, 100.0)


def main():
    # Load liked videos
    data = json.load(LIKED_VIDEOS_FILE.open(encoding="utf-8"))
    videos = data["videos"]

    # Pre-filter: remove irrelevant channels and non-English
    relevant = [
        v for v in videos
        if v["channelTitle"] not in IRRELEVANT_CHANNELS
        and v["isLikelyEnglish"]
    ]
    print(f"Total liked videos: {len(videos)}")
    print(f"After channel/language filter: {len(relevant)}")
    print()

    # Score each video against each lesson
    matches = []
    for lesson in LESSONS_NEEDING_VIDEOS:
        lesson_key = f"building/module-{lesson['module']}/lesson-{lesson['lessonNum']}"
        scored = []
        for video in relevant:
            s = score_video_for_lesson(video, lesson)
            if s >= 5.0:  # minimum threshold
                scored.append({
                    "score": round(s, 1),
                    "videoId": video["videoId"],
                    "title": video["title"],
                    "channel": video["channelTitle"],
                    "duration": video["durationFormatted"],
                    "tags": video["tags"],
                    "url": video["url"],
                })
        scored.sort(key=lambda x: -x["score"])
        matches.append({
            "lessonKey": lesson_key,
            "module": lesson["module"],
            "lessonNum": lesson["lessonNum"],
            "lessonTitle": lesson["title"],
            "priority": lesson["priority"],
            "topMatches": scored[:5],  # top 5 candidates
        })

    # Print report
    print("=" * 70)
    print("VIDEO-TO-LESSON MATCH SUGGESTIONS")
    print("=" * 70)

    for m in matches:
        header = f"\nM{m['module']}L{m['lessonNum']} [{m['priority']}] {m['lessonTitle']}"
        print(header)
        print("-" * len(header))
        if not m["topMatches"]:
            print("  (no matches found)")
        for i, match in enumerate(m["topMatches"][:3], 1):
            print(f"  {i}. Score: {match['score']:>5.1f} | {match['duration']:>8} | {match['channel']}")
            print(f"     {match['title']}")
            print(f"     {match['url']}")

    # Export for review
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    output = {
        "generatedAt": __import__("datetime").datetime.now(__import__("datetime").timezone.utc).isoformat(),
        "totalVideos": len(videos),
        "relevantVideos": len(relevant),
        "lessons": matches,
    }
    MATCHES_FILE.write_text(json.dumps(output, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"\nFull results exported to: {MATCHES_FILE}")


if __name__ == "__main__":
    main()
