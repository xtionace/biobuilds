"""Check metadata for round 2 candidate videos."""
import os, sys, re
import certifi
os.environ["SSL_CERT_FILE"] = certifi.where()
os.environ["REQUESTS_CA_BUNDLE"] = certifi.where()
sys.path.insert(0, r"C:\Users\xtion\src\google_api")

from google_api.manager import GoogleAPIManager
from googleapiclient.discovery import build

def parse_dur(d):
    m = re.match(r"PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?", d)
    if not m: return 0
    return int(m.group(1) or 0)*3600 + int(m.group(2) or 0)*60 + int(m.group(3) or 0)

def fmt_dur(s):
    if s >= 3600: return f"{s//3600}:{(s%3600)//60:02d}:{s%60:02d}"
    return f"{s//60}:{s%60:02d}"

CANDIDATES = {
    "bamboo species": ["MEJg7sn1GZg", "Q_3sQuSKzCE", "fr7U0ADSP_g", "9l8NBe42jq8", "D67XC9iOirY"],
    "hybrid wall": ["rVDUrUmK_8A", "nco08ApERS0", "eHqEWjLKF5U"],
    "hempcrete door/window": ["LvSBtW-Uw5g", "TBNyURT1bkU", "34fU3IlH64I", "p_CZJZrBv-4", "eqLXXjvQXgI"],
    "utilities natural bldg": ["HCJGArOVVkU", "WTfd2_MoNxI", "mM67Kdz4Yng", "aNnsv8hQklY", "KpRlYHr0SGY"],
}

api = GoogleAPIManager()
api.authenticate("secondary")
creds = api._auth.get_credentials("secondary")
youtube = build("youtube", "v3", credentials=creds)

all_ids = list(dict.fromkeys(vid for ids in CANDIDATES.values() for vid in ids))

for i in range(0, len(all_ids), 50):
    batch = all_ids[i:i+50]
    resp = youtube.videos().list(part="snippet,contentDetails", id=",".join(batch)).execute()
    for item in resp.get("items", []):
        vid = item["id"]
        snip = item["snippet"]
        dur = parse_dur(item["contentDetails"]["duration"])
        lang = snip.get("defaultAudioLanguage", "?")
        ch = snip.get("channelTitle", "?")
        title = snip.get("title", "?")
        cat = next((c for c, ids in CANDIDATES.items() if vid in ids), "?")
        short = " [SHORT!]" if dur <= 60 else ""
        print(f"[{cat}] {vid} | {fmt_dur(dur):>8} | lang={lang} | {ch}")
        print(f"  {title}{short}")
        print()
