"""Check metadata for candidate YouTube videos from search results."""
import os
import sys

import certifi
os.environ["SSL_CERT_FILE"] = certifi.where()
os.environ["REQUESTS_CA_BUNDLE"] = certifi.where()

sys.path.insert(0, r"C:\Users\xtion\src\google_api")

from google_api.manager import GoogleAPIManager
from googleapiclient.discovery import build
import re

def parse_dur(d):
    m = re.match(r"PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?", d)
    if not m: return 0
    return int(m.group(1) or 0)*3600 + int(m.group(2) or 0)*60 + int(m.group(3) or 0)

def fmt_dur(s):
    if s >= 3600:
        return f"{s//3600}:{(s%3600)//60:02d}:{s%60:02d}"
    return f"{s//60}:{s%60:02d}"

# All candidate video IDs from YouTube search (excluding shorts)
CANDIDATES = {
    "formwork/cast-in-place": ["aB07P3yrQY8", "cm23l_VLyp4", "w9tgILK8TH0", "NicHGf1jByc", "uWB9q1WMSzM", "HO7ECuUtswc", "Yu6PD6o1nQM", "UONJtGfacsI"],
    "bamboo foundation": ["TlfZ2LOZ8uA", "bElTqIl6ZYc"],
    "bamboo grading": ["kTH-EFYwQDM", "-lFz88BWvQw", "T374R-0UfLw", "UqU0x3axOaU", "6LmZbZABUag"],
    "window/door opening": ["7mb8iSGZ9t8", "lDuUhs7Wvxw", "a5iin9-TxYs"],
    "mix design": ["uKClQPxXWCs"],
    "bamboo floor": ["he99be53Y_I", "SHzMuy86KlU"],
}

api = GoogleAPIManager()
api.authenticate("secondary")
creds = api._auth.get_credentials("secondary")
youtube = build("youtube", "v3", credentials=creds)

all_ids = []
for ids in CANDIDATES.values():
    all_ids.extend(ids)

# Deduplicate
all_ids = list(dict.fromkeys(all_ids))

# Batch fetch (max 50 per request)
for i in range(0, len(all_ids), 50):
    batch = all_ids[i:i+50]
    resp = youtube.videos().list(
        part="snippet,contentDetails",
        id=",".join(batch),
    ).execute()

    for item in resp.get("items", []):
        vid = item["id"]
        snip = item["snippet"]
        dur = parse_dur(item["contentDetails"]["duration"])
        lang = snip.get("defaultAudioLanguage", "?")
        ch = snip.get("channelTitle", "?")
        title = snip.get("title", "?")

        # Find which category
        cat = "?"
        for c, ids in CANDIDATES.items():
            if vid in ids:
                cat = c
                break

        short = "SHORT" if dur <= 60 else ""
        print(f"[{cat}] {vid} | {fmt_dur(dur):>8} | lang={lang} | {ch}")
        print(f"  {title} {short}")
        print()
