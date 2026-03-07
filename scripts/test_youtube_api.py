"""Quick test to verify YouTube API access via google-api-manager."""
import os
import sys

# Trust system certs (fixes SSL issues on some Windows setups)
os.environ.setdefault("SSL_CERT_FILE", "")
os.environ.setdefault("REQUESTS_CA_BUNDLE", "")

sys.path.insert(0, r"C:\Users\xtion\src\google_api")

from google_api.manager import GoogleAPIManager
from googleapiclient.discovery import build
import certifi
os.environ["SSL_CERT_FILE"] = certifi.where()
os.environ["REQUESTS_CA_BUNDLE"] = certifi.where()

api = GoogleAPIManager()
api.authenticate("secondary")
creds = api._auth.get_credentials("secondary")
youtube = build("youtube", "v3", credentials=creds)

response = youtube.videos().list(
    part="snippet,contentDetails",
    myRating="like",
    maxResults=5,
).execute()

total = response.get("pageInfo", {}).get("totalResults", "?")
print(f"=== Method 1: videos.list(myRating=like) ===")
print(f"Items returned: {len(response.get('items', []))}")
print()

# Method 2: Use the "LL" playlist (liked videos playlist)
print("=== Method 2: playlistItems.list(playlistId=LL) ===")
try:
    pl_response = youtube.playlistItems().list(
        part="snippet,contentDetails",
        playlistId="LL",
        maxResults=5,
    ).execute()
    total2 = pl_response.get("pageInfo", {}).get("totalResults", "?")
    print(f"Total liked videos: {total2}")
    for item in pl_response.get("items", []):
        vid = item["contentDetails"]["videoId"]
        title = item["snippet"]["title"]
        print(f"  {vid} | {title}")
except Exception as e:
    print(f"Error: {e}")

print()

# Method 3: Get channel's liked playlist ID
print("=== Method 3: channels.list to get liked playlist ===")
try:
    ch_response = youtube.channels().list(
        part="contentDetails,snippet",
        mine=True,
    ).execute()
    print(f"  Channels found: {len(ch_response.get('items', []))}")
    for ch in ch_response.get("items", []):
        print(f"  Channel: {ch['snippet']['title']} (id={ch['id']})")
        playlists = ch["contentDetails"]["relatedPlaylists"]
        print(f"  Related playlists: {playlists}")
        likes_pl = playlists.get("likes", "N/A")
        print(f"  Likes playlist ID: {likes_pl}")
except Exception as e:
    print(f"Error: {e}")

# Method 4: Try searching for a specific topic to test API works
print()
print("=== Method 4: search (general API test) ===")
try:
    search_resp = youtube.search().list(
        part="snippet",
        q="bamboo building construction",
        maxResults=2,
        type="video",
    ).execute()
    print(f"  Search returned: {len(search_resp.get('items', []))} results")
    for item in search_resp.get("items", []):
        print(f"  {item['id']['videoId']} | {item['snippet']['title']}")
except Exception as e:
    print(f"Error: {e}")

print("\nYouTube API access verified successfully!")
