"""Download all images from the Biobuilds Google Drive folder."""
import os
from google_api.manager import GoogleAPIManager

FOLDER_ID = "1Cai13fjD00qKjdz1oKxy5r9Z9Rkn3kej"
OUTPUT_DIR = os.path.join(os.path.dirname(__file__), "..", "public", "images", "drive-import")

os.makedirs(OUTPUT_DIR, exist_ok=True)

api = GoogleAPIManager()
api.authenticate("primary")

files = api.drive("primary").list_folder(FOLDER_ID, max_results=100)
print(f"Found {len(files)} files to download\n")

for f in files:
    name = f["name"]
    file_id = f["id"]
    local_path = os.path.join(OUTPUT_DIR, name)
    if os.path.exists(local_path):
        print(f"  SKIP (exists): {name}")
        continue
    print(f"  Downloading: {name} ({f.get('mimeType', '?')}) ...")
    api.drive("primary").download_file(file_id, local_path)
    print(f"    -> {local_path}")

print("\nDone!")
