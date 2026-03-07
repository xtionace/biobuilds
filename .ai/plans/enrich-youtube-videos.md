# Feature: Enrich YouTube Video Coverage via Liked Videos API

The following plan should be complete, but its important that you validate documentation and codebase patterns and task sanity before you start implementing.

Pay special attention to naming of existing utils types and models. Import from the right files etc.

## Feature Description

Many building course lessons lack YouTube video embeds — Module 5 has zero, Modules 1 and 4 have only one each. Meanwhile, the site owner has "liked" dozens of relevant bamboo, hempcrete, ricecrete, and natural building videos on YouTube. This feature uses the YouTube Data API to fetch that liked-videos list, filter and match them to lessons, and insert `type: "youtube"` content blocks into lessons that currently have none.

## User Story

As a course learner  
I want to see relevant YouTube videos embedded in each lesson  
So that I can watch practical demonstrations alongside the written content

## Problem Statement

The building course has 33 lessons across 6 modules but only 10 YouTube video blocks total. Module 5 (Foundations & Hybrid Systems, 6 lessons) has zero videos. Modules 1 and 4 have only 1 video each. Learners get walls of text with no visual demonstrations for key construction topics.

The site owner has watched and liked many relevant videos on YouTube that would fit these lessons. Currently there's no efficient way to discover which liked videos match which lessons — it requires manual searching and matching one video at a time.

## Solution Statement

1. **Create a Python script** that uses the YouTube Data API v3 (via the google-api-manager's OAuth credentials) to fetch the owner's liked videos playlist
2. **Export a structured JSON/CSV** of liked videos with metadata (title, channel, duration, description, video ID)
3. **Use the YouTube MCP tools** (search-transcripts, get-transcript) to verify language (English-only) and assess content relevance
4. **Manually match** (human-in-the-loop) videos to lessons based on topic alignment
5. **Insert `type: "youtube"` content blocks** into lesson data files for matched videos

## Feature Metadata

**Feature Type**: Enhancement  
**Estimated Complexity**: Medium  
**Primary Systems Affected**: `src/data/lessons/building/module-{1-6}.ts`, `scripts/`, `google-api-manager`  
**Dependencies**: YouTube Data API v3, google-api-manager, YouTube MCP tools

---

## CONTEXT REFERENCES

### Relevant Codebase Files — MUST READ BEFORE IMPLEMENTING

- `src/data/lessons/building/module-5.ts` — Zero videos, 6 lessons, highest priority for enrichment
- `src/data/lessons/building/module-1.ts` — 1 video (line 989), 6 lessons, needs more coverage
- `src/data/lessons/building/module-4.ts` — 1 video (line 36), 6 lessons, needs more coverage
- `src/data/lessons/building/module-2.ts` — 2 videos (lines 144, 779), 6 lessons
- `src/data/lessons/building/module-3.ts` — 3 videos (lines 42, 249, 943), 6 lessons
- `src/data/lessons/building/module-6.ts` — 3 videos (lines 37, 130, 204), 3 lessons (well-covered)
- `src/components/LessonRenderer.tsx` (lines 125-158) — How `type: "youtube"` blocks render; placeholder handling for `TODO_` prefixed IDs
- `src/types/course.ts` (lines 22-46) — `LessonContent` type definition with `videoId`, `title`, `title_ceb`, `caption`, `caption_ceb` fields
- `.github/agents/google-api.md` — Full API reference for google-api-manager package (Gmail/Drive only — YouTube scope must be added)
- `AGENT.md` (lines 112-116) — YouTube video rules: English-only, no Shorts, verify before adding

### Existing YouTube Video Block Pattern

```typescript
{
  type: "youtube",
  videoId: "wXcmtHM-ueg",
  title: "Suggested Video: Visiting a Bamboo Source — What to Look For",
  title_ceb: "Gisugyot nga Video: Pagbisita sa Tinubdan sa Kawayan — Unsay Pangitaon",
  caption: "INBAR demonstrates bamboo selection and harvesting best practices.",
  caption_ceb: "Gipakita sa INBAR ang mga pinakamaayong pamaagi sa pagpili ug pag-ani sa kawayan.",
},
```

Key pattern notes:
- `title` typically starts with "Suggested Video: " followed by the video's actual title
- `title_ceb` is the Cebuano translation of the title
- `caption` is a one-line summary of what the video shows
- `caption_ceb` is the Cebuano translation of the caption
- Videos are typically placed at the END of a lesson's content array, before any module project lesson
- Some lessons have a DEDICATED video lesson (e.g., M3 Lesson 2 is titled "Introduction to Natural Hempcrete Construction Methods — GreenHome Institute") where the video IS the lesson

### New Files to Create

- `scripts/fetch-liked-videos.py` — Python script to fetch YouTube liked videos via API
- `scripts/match-videos-to-lessons.py` — Optional helper to suggest matches based on keyword overlap
- `.ai/plans/enrich-youtube-videos.md` — This plan file

### Relevant Documentation — READ BEFORE IMPLEMENTING

- [YouTube Data API v3 — Liked Videos](https://developers.google.com/youtube/v3/docs/videos/list)
  - Use `playlistItems.list` with the user's "liked videos" playlist (playlist ID = `LL`)
  - Or use `videos.list` with `myRating=like`
  - Why: Core API for fetching the liked videos list
- [YouTube Data API v3 — Videos Resource](https://developers.google.com/youtube/v3/docs/videos)
  - `snippet` part: title, description, channelTitle, defaultLanguage, defaultAudioLanguage
  - `contentDetails` part: duration (ISO 8601), definition (hd/sd)
  - Why: Get metadata for filtering (language, duration, Shorts detection)
- [google-api-python-client YouTube](https://github.com/googleapis/google-api-python-client/blob/main/docs/dyn/youtube_v3.html)
  - How to build the YouTube service object
  - Why: Using the same OAuth pattern as google-api-manager
- [YouTube Shorts Detection](https://stackoverflow.com/questions/71281002)
  - Shorts have duration ≤ 60 seconds AND vertical aspect ratio
  - `contentDetails.duration` in ISO 8601 format (PT1M30S = 1:30)
  - Why: Must filter out Shorts per project rules

### Patterns to Follow

**YouTube Video Rules (from AGENT.md):**
- NO YouTube Shorts — only full-length standard videos
- ONLY English-language videos — no non-English audio/narration
- Verify every video before adding
- If no suitable video found for a topic, omit rather than force-fit

**Cebuano Translation Pattern:**
- Every `title` field gets a `title_ceb` counterpart
- Every `caption` field gets a `caption_ceb` counterpart
- Cebuano translations must be natural Bisaya, not literal word-for-word

**Content Block Insertion Pattern:**
- Videos go near the END of a lesson's content array
- Place BEFORE any final summary or "Try This" section
- One video per lesson is ideal; two maximum
- Ensure the video topic directly relates to the lesson content

---

## IMPLEMENTATION PLAN

### Phase 1: YouTube API Access Setup

Add YouTube Data API v3 readonly scope to the google-api-manager credentials, authenticate, and verify access to liked videos.

**Tasks:**

1. Add `https://www.googleapis.com/auth/youtube.readonly` scope to google-api-manager
2. Re-authenticate the primary account to grant the new scope
3. Test fetching liked videos with a simple API call

### Phase 2: Fetch & Export Liked Videos

Create a Python script that fetches all liked videos and exports structured metadata for human review.

**Tasks:**

1. Create `scripts/fetch-liked-videos.py`
2. Fetch liked videos playlist using `videos.list(myRating=like)` or `playlistItems.list(playlistId=LL)`
3. For each video, extract: videoId, title, channelTitle, duration, description, defaultAudioLanguage, publishedAt
4. Filter out: Shorts (duration ≤ 60s), non-English (if `defaultAudioLanguage` is set and not `en`)
5. Export to `scripts/output/liked-videos.json` with structured metadata
6. Print summary: total liked, filtered count, categorized by probable topic

### Phase 3: Video-to-Lesson Matching

Match liked videos to lessons using keyword analysis and human review.

**Tasks:**

1. Create a mapping of lessons that need videos (prioritized):
   - **P1 — No videos**: Building M5 (all 6 lessons), M1 (5 of 6 lessons without video), M4 (5 of 6 lessons)
   - **P2 — Light coverage**: Building M2 (4 lessons without video)
   - **P3 — Already decent**: Building M3 (3 lessons without video)
2. For each candidate video, use YouTube MCP `get-transcript` to verify English content
3. Score relevance by comparing video title/description keywords against lesson titles and topic lists
4. Present ranked matches to owner for approval (human-in-the-loop)
5. For approved matches, use `search-transcripts` to find timestamp of most relevant section

### Phase 4: Insert Video Blocks

Add `type: "youtube"` content blocks to lesson data files for all approved matches.

**Tasks:**

1. For each approved video-lesson match:
   - Add `type: "youtube"` block with `videoId`, `title`, `title_ceb`, `caption`, `caption_ceb`
   - Place at appropriate position in the lesson content array (typically near end)
2. Add Cebuano translations for all new titles and captions
3. Validate with `pnpm build` — zero errors
4. Spot-check in browser at `http://localhost:5173/learn/building/module/b-module-{N}/lesson/{id}`

---

## STEP-BY-STEP TASKS

IMPORTANT: Execute every task in order, top to bottom. Each task is atomic and independently testable.

### Task 1: ADD YouTube scope to google-api-manager

The google-api-manager at `C:\Users\xtion\src\google_api` currently has Gmail + Drive scopes only. YouTube readonly scope must be added.

**Option A — Extend scopes in config** (preferred if `config.py` supports it):
- **UPDATE**: `C:\Users\xtion\src\google_api\google_api\config.py` — add `"https://www.googleapis.com/auth/youtube.readonly"` to `ALL_SCOPES` list
- **VALIDATE**: `python -c "from google_api.config import ALL_SCOPES; print('youtube' in str(ALL_SCOPES))"`

**Option B — Use raw google-api-python-client** (if modifying google-api-manager is undesirable):
- Build YouTube service directly using the same OAuth client secret, separate token
- **VALIDATE**: `python -c "from googleapiclient.discovery import build; print('OK')"`

- **GOTCHA**: After adding the scope, must re-authenticate: `python -m google_api auth primary --force`
- **GOTCHA**: The Google Cloud Console project must have YouTube Data API v3 enabled

### Task 2: VERIFY YouTube API access

- **IMPLEMENT**: Quick test script to fetch 5 liked videos
```python
from google_api.manager import GoogleAPIManager
from googleapiclient.discovery import build

api = GoogleAPIManager()
api.authenticate("primary")

# Get the underlying credentials
creds = api._accounts["primary"]["credentials"]
youtube = build("youtube", "v3", credentials=creds)

# Fetch liked videos
response = youtube.videos().list(
    part="snippet,contentDetails",
    myRating="like",
    maxResults=5
).execute()

for item in response["items"]:
    print(f"{item['id']} — {item['snippet']['title']} ({item['contentDetails']['duration']})")
```
- **VALIDATE**: Script prints 5 video titles without errors
- **GOTCHA**: If `_accounts` is private, may need to access credentials differently. Check google-api-manager source for credential access pattern.

### Task 3: CREATE `scripts/fetch-liked-videos.py`

- **IMPLEMENT**: Full script that:
  1. Authenticates via google-api-manager
  2. Paginates through ALL liked videos (YouTube API pages at 50 max per request)
  3. For each video, extracts: `videoId`, `title`, `channelTitle`, `duration` (parsed from ISO 8601 to seconds), `description` (first 200 chars), `defaultAudioLanguage`, `publishedAt`
  4. Filters out Shorts (duration ≤ 60 seconds)
  5. Flags non-English videos (where `defaultAudioLanguage` is set and ≠ `en*`)
  6. Adds keyword tags based on title/description matching: `bamboo`, `hempcrete`, `ricecrete`, `ecocrete`, `lime`, `formwork`, `foundation`, `natural building`, `sketchup`, `blender`, `freecad`
  7. Exports to `scripts/output/liked-videos.json`
  8. Prints categorized summary to stdout

- **OUTPUT FORMAT**:
```json
{
  "fetchedAt": "2026-03-06T...",
  "totalLiked": 150,
  "afterFiltering": 120,
  "videos": [
    {
      "videoId": "abc123XYZ_-",
      "title": "How to Build with Bamboo — Complete Guide",
      "channelTitle": "Bamboo U",
      "duration": 1845,
      "durationFormatted": "30:45",
      "description": "First 200 chars of description...",
      "defaultAudioLanguage": "en",
      "publishedAt": "2024-06-15T...",
      "tags": ["bamboo", "natural building"],
      "isShort": false,
      "isLikelyEnglish": true,
      "url": "https://www.youtube.com/watch?v=abc123XYZ_-"
    }
  ]
}
```
- **VALIDATE**: `python scripts/fetch-liked-videos.py` completes without error, produces JSON file
- **GOTCHA**: YouTube API `videos.list(myRating=like)` requires OAuth (not API key). Pagination uses `pageToken`.

### Task 4: REVIEW liked videos output (HUMAN STEP)

- **ACTION**: Owner reviews `scripts/output/liked-videos.json`
- **DECISION**: For each video, mark as:
  - `match: "building/module-5/lesson-X"` — direct match to a specific lesson
  - `match: "building/module-1/general"` — relevant to module but no specific lesson
  - `skip: true` — not relevant to any lesson
- **OUTPUT**: Owner creates or edits `scripts/output/video-matches.json` with assignments

This step can also be assisted by AI — present the lesson topics and video titles side by side and suggest matches for human approval.

### Task 5: CREATE helper script for matching suggestions (OPTIONAL)

- **IMPLEMENT**: `scripts/match-videos-to-lessons.py` that:
  1. Reads `scripts/output/liked-videos.json`
  2. Reads lesson titles and topics from building course module files
  3. Scores each video against each lesson using keyword overlap (title + description vs lesson title + content headings)
  4. Outputs ranked suggestions per lesson
- **VALIDATE**: Script produces reasonable-looking matches
- **GOTCHA**: This is a helper, not a final decision maker. Human must approve all matches.

### Task 6: VERIFY matched videos with YouTube MCP tools

For each video matched to a lesson:
- **USE** `mcp_youtube_get-transcript` to verify it has English transcript/audio
- **USE** `mcp_youtube_search-transcripts` to find the most relevant timestamp section
- **CONFIRM**: Video is genuinely English, not a Short, and content matches lesson topic
- **VALIDATE**: Each video passes all three checks
- **GOTCHA**: Some videos may not have transcripts — verify via noembed.com as fallback

### Task 7: UPDATE lesson data files with video blocks

For each approved match:
- **UPDATE**: `src/data/lessons/building/module-{N}.ts`
- **ADD** `type: "youtube"` content block:
```typescript
{
  type: "youtube",
  videoId: "<11-char-id>",
  title: "Suggested Video: <Video Title>",
  title_ceb: "<Cebuano translation>",
  caption: "<One-line description of what the video demonstrates>",
  caption_ceb: "<Cebuano translation>",
},
```
- **PATTERN**: Follow existing blocks in module-1.ts line 985-994 and module-3.ts line 38-47
- **POSITION**: Place near end of lesson content array, before final summary paragraphs
- **IMPORTS**: No new imports needed — data files only
- **VALIDATE**: `pnpm build` — zero errors, zero `TODO_` strings remaining

### Task 8: ADD Cebuano translations for new video blocks

- **UPDATE**: All new `title_ceb` and `caption_ceb` fields in the youtube blocks added in Task 7
- **PATTERN**: Match the tone and style of existing Cebuano translations in the same file
- **VALIDATE**: `pnpm build` — zero errors

### Task 9: VALIDATE in browser

- **VALIDATE**: `pnpm dev` then visit each updated lesson page
- **CHECK**: Videos render correctly (not showing "Coming Soon" placeholder)
- **CHECK**: Cebuano mode shows translated title/caption
- **CHECK**: Video is playable and content matches lesson topic
- **VALIDATE**: `pnpm build` — clean build, no warnings

---

## CURRENT VIDEO COVERAGE (Baseline)

| Module | Lessons | YouTube Blocks | Coverage | Priority |
|--------|---------|----------------|----------|----------|
| Building M1: Bamboo Material | 6 | 1 | 17% | **P1** |
| Building M2: Structural Systems | 6 | 2 | 33% | P2 |
| Building M3: Ricecrete/Ecocrete | 6 | 3 | 50% | P3 |
| Building M4: Formwork & Walls | 6 | 1 | 17% | **P1** |
| Building M5: Foundations & Hybrid | 6 | 0 | 0% | **P1** |
| Building M6: Case Studies | 3 | 3 | 100% | Done |
| **Total** | **33** | **10** | **30%** | |

**Target**: At least 1 video per lesson where a relevant match exists. Goal is ≥70% coverage (23+ videos).

## LESSONS NEEDING VIDEOS (by priority)

### Building Module 5 — Foundations & Hybrid Systems (0 videos, 6 lessons)

| Lesson | Title | Keywords to Match |
|--------|-------|-------------------|
| 1 | Foundation Systems for Bamboo Buildings | bamboo foundation, pad footing, strip foundation, post plinth |
| 2 | Bamboo-to-Concrete Connections | bamboo concrete connection, steel pipe sleeve, anchor bolt |
| 3 | Hybrid Bamboo-Ricecrete Wall Systems | bamboo ricecrete wall, hybrid building, natural wall system |
| 4 | Floor Systems and Slabs | bamboo floor, slab on grade, ricecrete slab |
| 5 | Utilities and Services Integration | plumbing bamboo, electrical natural building, utilities |
| 6 | Module Project: Design a Hybrid Foundation | (project lesson — video optional) |

### Building Module 1 — Bamboo Material (1 video, 5 lessons without)

| Lesson | Title | Keywords to Match |
|--------|-------|-------------------|
| 1 | Understanding Bamboo as a Building Material | bamboo properties, bamboo construction intro |
| 2 | Key Design Principles for Bamboo Structures | bamboo design, post and beam, grid shell |
| 3 | Bamboo Species Selection for Builders | bamboo species, guadua, dendrocalamus |
| 4 | Bamboo Treatment and Preservation | bamboo treatment, borax, boric acid, preservation |
| 5 | Bamboo Grading and Quality Control | bamboo grading, quality control, testing |

### Building Module 4 — Formwork & Walls (1 video, 5 lessons without)

| Lesson | Title | Keywords to Match |
|--------|-------|-------------------|
| 2 | Wall Openings: Doors and Windows | hempcrete wall opening, window buck, door frame |
| 3 | Building Formwork Panels | formwork panel, hempcrete form, plywood form |
| 4 | Reinforcement in Ricecrete Walls | reinforcement, rebar, mesh, ricecrete wall |
| 5 | Cast-in-Place Construction Sequence | cast in place, hempcrete pour, wall casting |
| 6 | Module Project: Build a Sample Wall Panel | (project lesson — video optional) |

### Building Module 2 — Structural Systems (2 videos, 4 lessons without)

| Lesson | Title | Keywords to Match |
|--------|-------|-------------------|
| 1 | Bamboo Structural Systems Deep Dive | bamboo structure, post and beam, bamboo frame |
| 2 | Bamboo Joinery Techniques | bamboo joinery, lashing, bolted joint, mortise |
| 4 | Load Paths in Bamboo Frames | load path, bracing, bamboo engineering |
| 5 | Roof Framing for Bamboo Structures | bamboo roof, truss, rafter, purlins |

### Building Module 3 — Ricecrete (3 videos, 3 lessons without)

| Lesson | Title | Keywords to Match |
|--------|-------|-------------------|
| 3 | Ricecrete Mix Design and Testing | hempcrete mix, lime aggregate ratio, testing |
| 4 | Curing, Drying, and Finishing Ricecrete | hempcrete curing, drying time, lime plaster finish |
| 6 | Module Project: Plan a Ricecrete Wall | (project lesson — video optional) |

---

## TESTING STRATEGY

### Validation Steps

1. **API Test**: `scripts/fetch-liked-videos.py` runs without error and produces valid JSON
2. **Build Test**: `pnpm build` passes with zero errors after all video insertions
3. **No TODO_ Check**: `Select-String -Path "src/data/lessons/**/*.ts" -Pattern "TODO_"` returns zero matches
4. **Visual Test**: Each new video renders correctly in the browser (not showing "Coming Soon" placeholder)
5. **Cebuano Test**: Switch to Cebuano and verify all new video titles/captions display in Bisaya
6. **Lint Test**: `pnpm lint` passes (or no new errors introduced)

### Edge Cases

- Video removed from YouTube after being added → LessonRenderer shows broken embed (acceptable — same as any website)
- Video made private → Same as above
- Liked video has no transcript → Verify language via channel/title instead
- No suitable match for a lesson → Leave without video (don't force-fit)

---

## VALIDATION COMMANDS

### Level 1: Syntax & Style
```bash
pnpm lint
pnpm build
```

### Level 2: API Verification
```bash
python scripts/fetch-liked-videos.py
# Should produce scripts/output/liked-videos.json
```

### Level 3: Content Verification
```powershell
# Zero TODO_ placeholders
Select-String -Path "src/data/lessons/building/*.ts" -Pattern "TODO_"

# Count videos per module (should be higher than baseline)
foreach ($m in 1..6) { $file = "src/data/lessons/building/module-$m.ts"; $vids = @(Select-String -Path $file -Pattern 'type: "youtube"').Count; Write-Host "M$m videos: $vids" }
```

### Level 4: Manual Validation
- `pnpm dev` → visit each updated lesson
- Verify video plays correctly
- Toggle Cebuano, verify translated title/caption
- Check no console errors

---

## ACCEPTANCE CRITERIA

- [ ] YouTube API scope added and authenticated
- [ ] `scripts/fetch-liked-videos.py` fetches all liked videos successfully
- [ ] Liked videos exported to structured JSON with metadata
- [ ] Videos filtered: Shorts removed, non-English flagged
- [ ] Owner reviews and approves video-to-lesson matches
- [ ] Approved videos inserted as `type: "youtube"` blocks in lesson data files
- [ ] All new video blocks have Cebuano translations (`title_ceb`, `caption_ceb`)
- [ ] `pnpm build` passes with zero errors
- [ ] Video coverage ≥ 50% of lessons (17+ videos, up from 10)
- [ ] All videos verified: English audio, not Shorts, content matches lesson topic
- [ ] No regressions in existing functionality

---

## COMPLETION CHECKLIST

- [ ] All tasks completed in order
- [ ] Each task validation passed immediately
- [ ] All validation commands executed successfully
- [ ] `pnpm build` clean
- [ ] `pnpm lint` no new errors
- [ ] Manual testing confirms videos render correctly
- [ ] Cebuano translations present for all new video blocks
- [ ] Acceptance criteria all met

---

## NOTES

### Why Liked Videos as a Source?

The owner has spent significant time watching and evaluating YouTube videos about bamboo construction, hempcrete, ricecrete, natural building, and 3D design tools. The "liked" playlist is effectively a curated shortlist of high-quality, relevant content. Using this as the starting point is far more efficient than searching YouTube from scratch — it leverages hundreds of hours of human curation.

### Google API Manager Modification

The google-api-manager currently supports Gmail + Drive. Adding YouTube readonly scope requires:
1. Adding the scope string to the config
2. Re-authenticating to grant the new permission
3. The Google Cloud Console project may need YouTube Data API v3 enabled (go to APIs & Services > Enable APIs)

This is a minimal change — the YouTube service is built using `googleapiclient.discovery.build()` with the existing OAuth credentials, not a new wrapper class.

### Two Patterns for Video Blocks

1. **Suggested Video** — Added at the end of a text-heavy lesson. Title starts with "Suggested Video: ". This is supplementary viewing.
2. **Dedicated Video Lesson** — The video IS the lesson (e.g., M3 Lesson 2 "Introduction to Natural Hempcrete Construction Methods"). The lesson exists primarily to present and contextualize a specific video.

For this enrichment phase, Pattern 1 (Suggested Video) is the default. Pattern 2 is only used if a video is so good and comprehensive that it warrants its own lesson entry — which would be rare and requires owner approval.

### Design Course

The design course (SketchUp, Blender, FreeCAD) uses shared module files that already have good video coverage (34 blocks across 6 shared modules). This plan focuses exclusively on the building course.
