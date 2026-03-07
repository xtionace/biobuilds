"""Fetch all liked YouTube videos from the secondary Google account.

Exports structured metadata to scripts/output/liked-videos.json for human review
and matching to BioBuilds building course lessons.

Usage:
    python scripts/fetch-liked-videos.py
"""

import json
import os
import re
import sys
from datetime import datetime, timezone
from pathlib import Path

# Fix SSL cert resolution on Windows
import certifi

os.environ["SSL_CERT_FILE"] = certifi.where()
os.environ["REQUESTS_CA_BUNDLE"] = certifi.where()

sys.path.insert(0, r"C:\Users\xtion\src\google_api")

from google_api.manager import GoogleAPIManager
from googleapiclient.discovery import build

# ---------------------------------------------------------------------------
# Configuration
# ---------------------------------------------------------------------------
ACCOUNT = "secondary"  # xtion111177@gmail.com — has the liked videos
OUTPUT_DIR = Path(__file__).parent / "output"
OUTPUT_FILE = OUTPUT_DIR / "liked-videos.json"

# Keywords for auto-tagging videos by topic relevance
KEYWORD_PATTERNS: dict[str, list[str]] = {
    "bamboo": [r"\bbamboo\b", r"\bguadua\b", r"\bdendrocalamus\b"],
    "hempcrete": [r"\bhempcrete\b", r"\bhemp.?crete\b", r"\bhemp\s+building\b", r"\bhemp\s+construct"],
    "ricecrete": [r"\bricecrete\b", r"\brice.?crete\b", r"\brice\s+husk\b", r"\brice\s+hull\b"],
    "ecocrete": [r"\becocrete\b", r"\beco.?crete\b", r"\beco.?block\b"],
    "lime": [r"\blime\s+plaster\b", r"\blime\s+mortar\b", r"\blimecrete\b", r"\bhydraulic\s+lime\b"],
    "formwork": [r"\bformwork\b", r"\bform\s*work\b", r"\bshuttering\b"],
    "foundation": [r"\bfoundation\b", r"\bfooting\b", r"\bplinth\b", r"\bslab\s+on\s+grade\b"],
    "natural building": [r"\bnatural\s+build", r"\bearth\s*bag\b", r"\bcob\s+build", r"\bstraw\s*bale\b", r"\bearth\s+build"],
    "joinery": [r"\bjoinery\b", r"\bjoint\b", r"\blashing\b", r"\bmortise\b", r"\btenon\b", r"\bbolted\b"],
    "roofing": [r"\broof\b", r"\btruss\b", r"\brafter\b", r"\bpurlin\b", r"\bthatch\b"],
    "sketchup": [r"\bsketchup\b", r"\bsketch\s*up\b"],
    "blender": [r"\bblender\b"],
    "freecad": [r"\bfreecad\b", r"\bfree\s*cad\b"],
    "wall systems": [r"\bwall\s+system\b", r"\bwall\s+panel\b", r"\binfill\b", r"\breinforcement\b"],
    "treatment": [r"\btreatment\b", r"\bpreservation\b", r"\bborax\b", r"\bboric\s+acid\b"],
    "structural": [r"\bstructural\b", r"\bload\s+path\b", r"\bbracing\b", r"\bpost\s+and\s+beam\b"],
    "insulation": [r"\binsulation\b", r"\bthermal\b", r"\bR-value\b"],
}


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------
def parse_iso8601_duration(duration: str) -> int:
    """Parse ISO 8601 duration (e.g. PT1H30M45S) to total seconds."""
    match = re.match(
        r"PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?", duration
    )
    if not match:
        return 0
    hours = int(match.group(1) or 0)
    minutes = int(match.group(2) or 0)
    seconds = int(match.group(3) or 0)
    return hours * 3600 + minutes * 60 + seconds


def format_duration(seconds: int) -> str:
    """Format seconds into MM:SS or H:MM:SS."""
    if seconds >= 3600:
        h = seconds // 3600
        m = (seconds % 3600) // 60
        s = seconds % 60
        return f"{h}:{m:02d}:{s:02d}"
    m = seconds // 60
    s = seconds % 60
    return f"{m}:{s:02d}"


def tag_video(title: str, description: str) -> list[str]:
    """Auto-tag a video based on keyword matches in title + description."""
    text = f"{title} {description}".lower()
    tags = []
    for tag, patterns in KEYWORD_PATTERNS.items():
        for pattern in patterns:
            if re.search(pattern, text, re.IGNORECASE):
                tags.append(tag)
                break
    return sorted(tags)


def is_likely_english(snippet: dict) -> bool:
    """Heuristic: check if video is likely English based on available metadata."""
    lang = snippet.get("defaultAudioLanguage", "")
    if lang:
        return lang.startswith("en")
    lang = snippet.get("defaultLanguage", "")
    if lang:
        return lang.startswith("en")
    # No language metadata — assume English (will verify later with transcript)
    return True


# ---------------------------------------------------------------------------
# Main fetch logic
# ---------------------------------------------------------------------------
def fetch_all_liked_videos(youtube) -> list[dict]:
    """Fetch all liked videos using playlistItems.list(playlistId=LL)."""
    all_videos = []
    page_token = None
    page_num = 0

    while True:
        page_num += 1
        print(f"  Fetching page {page_num}...", end=" ", flush=True)

        # Step 1: Get video IDs from liked playlist
        pl_request = youtube.playlistItems().list(
            part="contentDetails",
            playlistId="LL",
            maxResults=50,
            pageToken=page_token,
        )
        pl_response = pl_request.execute()

        video_ids = [
            item["contentDetails"]["videoId"]
            for item in pl_response.get("items", [])
        ]

        if not video_ids:
            print("0 videos")
            break

        # Step 2: Get full metadata for these videos
        vid_response = youtube.videos().list(
            part="snippet,contentDetails,statistics",
            id=",".join(video_ids),
        ).execute()

        for item in vid_response.get("items", []):
            snippet = item["snippet"]
            content = item["contentDetails"]
            duration_iso = content.get("duration", "PT0S")
            duration_sec = parse_iso8601_duration(duration_iso)
            title = snippet.get("title", "")
            description = snippet.get("description", "")

            video = {
                "videoId": item["id"],
                "title": title,
                "channelTitle": snippet.get("channelTitle", ""),
                "duration": duration_sec,
                "durationFormatted": format_duration(duration_sec),
                "durationISO": duration_iso,
                "description": description[:300],
                "defaultAudioLanguage": snippet.get("defaultAudioLanguage", ""),
                "defaultLanguage": snippet.get("defaultLanguage", ""),
                "publishedAt": snippet.get("publishedAt", ""),
                "tags": tag_video(title, description),
                "isShort": duration_sec <= 60,
                "isLikelyEnglish": is_likely_english(snippet),
                "definition": content.get("definition", ""),
                "url": f"https://www.youtube.com/watch?v={item['id']}",
            }
            all_videos.append(video)

        print(f"{len(video_ids)} videos")

        page_token = pl_response.get("nextPageToken")
        if not page_token:
            break

    return all_videos


def print_summary(videos: list[dict], filtered: list[dict]) -> None:
    """Print a categorized summary of fetched videos."""
    print("\n" + "=" * 60)
    print("SUMMARY")
    print("=" * 60)
    print(f"Total liked videos fetched: {len(videos)}")

    shorts = [v for v in videos if v["isShort"]]
    non_english = [v for v in videos if not v["isLikelyEnglish"] and not v["isShort"]]
    print(f"Shorts filtered out: {len(shorts)}")
    print(f"Non-English flagged: {len(non_english)}")
    print(f"After filtering (no Shorts): {len(filtered)}")

    # Tag distribution
    print(f"\n{'TAG':<20} {'COUNT':>5}")
    print("-" * 28)
    tag_counts: dict[str, int] = {}
    for v in filtered:
        for t in v["tags"]:
            tag_counts[t] = tag_counts.get(t, 0) + 1
    for tag, count in sorted(tag_counts.items(), key=lambda x: -x[1]):
        print(f"  {tag:<18} {count:>5}")

    untagged = [v for v in filtered if not v["tags"]]
    print(f"\n  (untagged)         {len(untagged):>5}")

    # Top channels
    print(f"\n{'CHANNEL':<40} {'COUNT':>5}")
    print("-" * 48)
    ch_counts: dict[str, int] = {}
    for v in filtered:
        ch = v["channelTitle"]
        ch_counts[ch] = ch_counts.get(ch, 0) + 1
    for ch, count in sorted(ch_counts.items(), key=lambda x: -x[1])[:15]:
        print(f"  {ch[:38]:<38} {count:>5}")


def main():
    print("Authenticating with YouTube Data API v3...")
    api = GoogleAPIManager()
    api.authenticate(ACCOUNT)
    creds = api._auth.get_credentials(ACCOUNT)
    youtube = build("youtube", "v3", credentials=creds)
    print(f"Authenticated as {ACCOUNT}\n")

    print("Fetching liked videos...")
    all_videos = fetch_all_liked_videos(youtube)

    # Filter out Shorts
    filtered = [v for v in all_videos if not v["isShort"]]

    # Prepare output
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    output = {
        "fetchedAt": datetime.now(timezone.utc).isoformat(),
        "account": ACCOUNT,
        "totalLiked": len(all_videos),
        "shortsFiltered": len(all_videos) - len(filtered),
        "afterFiltering": len(filtered),
        "videos": filtered,
    }

    OUTPUT_FILE.write_text(json.dumps(output, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"\nExported to: {OUTPUT_FILE}")

    print_summary(all_videos, filtered)
    print(f"\nDone! Review {OUTPUT_FILE} for full details.")


if __name__ == "__main__":
    main()
