# Feature: Fill Remaining YouTube Video IDs — Building Course

The following plan should be complete, but it's important that you validate documentation and codebase patterns and task sanity before you start implementing.

Pay special attention to naming of existing utils, types, and models. Import from the right files etc.

## Feature Description

Replace the final 3 `TODO_` placeholder YouTube video IDs in the Building with Bamboo & Ecocrete course with real, verified English-language YouTube videos. Use the **YouTube MCP tools** (`mcp_youtube_search-youtube`, `mcp_youtube_get-transcript`, `mcp_youtube_store-video-info`) and the **[google-api-manager](../../google_api/)** to search the user's liked/downloaded videos and public YouTube for suitable content.

## User Story

As a **learner taking the Building with Bamboo & Ecocrete course**
I want to **see relevant YouTube videos embedded in lessons**
So that I can **watch real demonstrations of bamboo sourcing, frame construction, and ricecrete testing alongside the written content**

## Problem Statement

3 YouTube `type: "youtube"` content blocks show "Video coming soon" placeholder cards instead of embedded video players. The `LessonRenderer` checks `videoId?.startsWith("TODO_")` and renders a placeholder when true. Replacing these with real 11-character YouTube IDs enables live embedded iframes.

## Solution Statement

Use the YouTube MCP server tools and google-api-manager to search through the user's liked/downloaded videos and public YouTube for relevant content. Verify results via noembed.com, then replace the `TODO_` strings with confirmed video IDs.

## Feature Metadata

**Feature Type**: Enhancement
**Estimated Complexity**: Low
**Primary Systems Affected**: `src/data/lessons/building/module-1.ts`, `src/data/lessons/building/module-2.ts`, `src/data/lessons/building/module-3.ts`
**Dependencies**: YouTube MCP server (VS Code MCP), `google-api-manager` at `c:\Users\xtion\src\google_api\`

---

## CONTEXT REFERENCES

### Relevant Codebase Files — MUST READ BEFORE IMPLEMENTING

- `src/data/lessons/building/module-1.ts` (line ~989) — Contains `TODO_bamboo-sourcing-field-visit`
- `src/data/lessons/building/module-2.ts` (line ~779) — Contains `TODO_bamboo-frame-construction-walkthrough`
- `src/data/lessons/building/module-3.ts` (line ~943) — Contains `TODO_ricecrete-performance-testing`
- `src/components/LessonRenderer.tsx` (line ~84) — `videoId?.startsWith("TODO_")` check that renders placeholder card
- `src/types/course.ts` — `LessonContent` type with `videoId` field

### New Files to Create

None — this is a data-only change to existing files.

### Relevant Documentation

- [YouTube MCP Tools](/.vscode/mcp.json) — VS Code MCP server providing `search-youtube`, `get-transcript`, `search-transcripts`, `store-video-info`
  - Why: Primary tool for searching YouTube and retrieving video metadata/transcripts
- [google-api-manager](../../google_api/) — Multi-account Google API manager (`c:\Users\xtion\src\google_api\`)
  - Why: Can search user's liked/downloaded videos via authenticated Google API access
  - Install: `pip install -e C:\Users\xtion\src\google_api`
  - CLI: `python -m google_api status` to check setup
- [YouTube oEmbed API](https://oembed.com/) via noembed.com — Used to verify video metadata (title, author_name, thumbnail) before committing an ID
  - Why: Confirms the video exists, is public, in English, and identifies the author/channel
- [YouTube IFrame Player API](https://developers.google.com/youtube/iframe_api_reference) — Reference for how 11-char video IDs are consumed
  - Why: Confirms ID format requirements (alphanumeric + hyphen + underscore, exactly 11 chars)

### Patterns to Follow

Follow the same pattern as the completed fill-video-ids plans:

**Video ID format**: Exactly 11 characters, `[A-Za-z0-9_-]`

**Verification rules (STRICT)**:
- All videos MUST be in English — verify via noembed.com
- NO YouTube Shorts — only standard full-length videos
- Known non-English channels to AVOID: `@EngrSaiF`, `@TDreamHomeMakers`
- Known good channels: `@BambooU`, `@Hempitecture`, `@KirstenDirksen`, `@INBARofficial`, `@HempStone`

**Research protocol per placeholder** (use YouTube MCP tools):
1. **`mcp_youtube_search-youtube`** with the primary query (5 results)
2. **`mcp_youtube_search-transcripts`** to search saved/downloaded transcripts for matching content
3. **Verify** top candidates via `fetch_webpage` on `noembed.com/embed?url=https://www.youtube.com/watch?v=VIDEO_ID` — check `title`, `author_name` for English content and relevance
4. **`mcp_youtube_get-transcript`** on best candidate to confirm it's English and topically relevant
5. If no match from steps 1-4 → try `mcp_youtube_search-youtube` with alternate query
6. If still no match → leave as `TODO_`

---

## PLACEHOLDERS

| # | File | Line | TODO_ String | Lesson Context | Primary Query | Alternate Query |
|---|------|------|-------------|----------------|---------------|-----------------|
| 1 | `building/module-1.ts` | ~989 | `TODO_bamboo-sourcing-field-visit` | Lesson 6: Sourcing, Quality, & Grading — video about visiting a bamboo source | `bamboo sourcing field visit harvesting quality grading` | `bamboo selection harvesting plantation supplier` |
| 2 | `building/module-2.ts` | ~779 | `TODO_bamboo-frame-construction-walkthrough` | Lesson 6: Build Walkthrough — full post-and-beam frame construction | `bamboo post and beam frame construction walkthrough building` | `bamboo house frame building timelapse structure joinery` |
| 3 | `building/module-3.ts` | ~943 | `TODO_ricecrete-performance-testing` | Lesson 5: Performance — thermal imaging and moisture testing on ricecrete/hempcrete walls | `ricecrete hempcrete ecocrete performance testing thermal moisture` | `hempcrete moisture testing thermal mass insulation` |

### Pre-Researched Candidates

These candidates were found via `mcp_youtube_search-youtube` and verified via noembed.com:

**Placeholder 1 — Bamboo Sourcing:**
| Video ID | Title | Channel | Status |
|----------|-------|---------|--------|
| `wXcmtHM-ueg` | "Chapter 1: Bamboo Selection and Harvesting" | INBAROfficial | ✅ English, authoritative (International Bamboo and Rattan Organisation) |
| `l6HCB8l0Skc` | "Inside the country's first commercial bamboo harvest" | Tampa Bay 28 | ✅ English, news coverage |
| `FeRh9jI9--k` | — | — | ❌ 401 Unauthorized (private/deleted) |

**Best pick**: `wXcmtHM-ueg` — INBAR is the definitive global authority on bamboo; title matches lesson context perfectly.

**Placeholder 2 — Bamboo Frame Construction:**
| Video ID | Title | Channel | Status |
|----------|-------|---------|--------|
| `C_AcyGmuBag` | "The Fundamentals Of Building With Bamboo" | Bamboo U | ✅ English, known good channel |
| `JS1U0yKolnA` | "Rookie Builds CABIN POST & BEAM PLATFORM" | The DIY Cabin Guy | ❌ Wood, not bamboo |

**Best pick**: `C_AcyGmuBag` — Bamboo U is a known good channel and content covers bamboo building fundamentals.

**Placeholder 3 — Ricecrete Performance Testing:**
| Video ID | Title | Channel | Status |
|----------|-------|---------|--------|
| `d1Xrcy9nMl8` | "HempCrete, thermal mass, radiant heat test, insulation level" | mrglasecki | ✅ English, covers both thermal + insulation testing |
| `bclZQPMAQpQ` | "Hempcrete Moisture Testing Step by Step" | HempStone | ✅ English, professional, moisture-focused |
| `8zyGdmI2tnQ` | "Introduction to Hempcrete Moisture Testing" | HempStone | ✅ English, intro version |

**Best pick**: `d1Xrcy9nMl8` — Covers both thermal mass AND insulation testing, matching the lesson context about "thermal imaging and moisture testing." Alternative: `bclZQPMAQpQ` for a more professional production.

> **IMPORTANT**: These are pre-researched candidates. The implementing agent should verify they are still accessible before committing, and may search for better matches via user's liked/downloaded videos using `mcp_youtube_search-transcripts` or `google-api-manager`.

---

## IMPLEMENTATION PLAN

### Phase 1: Discovery

Read all 3 building module files to confirm exact `TODO_` strings and surrounding lesson context.

**Tasks:**
- Verify line numbers and TODO_ strings
- Understand the lesson context for each placeholder to guide search queries

### Phase 2: Research via YouTube MCP + google-api-manager

Use the YouTube MCP tools as primary search, google-api-manager for user's liked/downloaded videos.

**Tasks:**
- `mcp_youtube_search-transcripts` to check saved transcripts first (user's curated videos)
- `mcp_youtube_search-youtube` with primary and alternate queries
- Verify candidates via noembed.com (English, not Shorts, relevant content)
- Use pre-researched candidates as fallback if no better match found

### Phase 3: Implementation

Replace confirmed `TODO_` strings with real video IDs.

**Tasks:**
- Update each file with verified IDs
- Build to confirm no syntax errors

### Phase 4: Validation

Build and manually verify embedded videos render correctly.

**Tasks:**
- Run `pnpm build`
- Spot-check each video in the browser

---

## STEP-BY-STEP TASKS

### Task 1: READ building lesson files

- **IMPLEMENT**: Read all 3 files to confirm exact `TODO_` strings and line numbers
- **VALIDATE**: `Select-String -Path "src/data/lessons/building/module-*.ts" -Pattern "TODO_"`

### Task 2: SEARCH user's liked/downloaded videos

- **IMPLEMENT**: Use `mcp_youtube_search-transcripts` to search saved transcripts for matches:
  - Query: `bamboo sourcing harvesting field visit`
  - Query: `bamboo frame construction building walkthrough`
  - Query: `ricecrete hempcrete ecocrete performance testing`
- **ALSO**: Check `google-api-manager` for YouTube liked/downloaded videos:
  - `python -m google_api` — explore available YouTube-related commands
- **GOTCHA**: The `search-transcripts` MCP tool may return errors if no transcripts are stored. Fall back to `search-youtube`.
- **VALIDATE**: Note all candidate video IDs and titles

### Task 3: SEARCH public YouTube for remaining gaps

- **IMPLEMENT**: Use `mcp_youtube_search-youtube` with queries from the PLACEHOLDERS table above
- **VALIDATE**: At least 1 candidate per placeholder

### Task 4: VERIFY candidates via noembed

- **IMPLEMENT**: For each candidate, fetch `https://noembed.com/embed?url=https://www.youtube.com/watch?v=VIDEO_ID`
- **CHECK**:
  - `title` — relevant to lesson topic?
  - `author_name` — NOT in the known non-English channels list?
  - No `"error"` in response (video is public and accessible)?
- **FALLBACK**: Use pre-researched candidates from this plan if no better match found
- **VALIDATE**: 3 confirmed video IDs ready for insertion

### Task 5: UPDATE building/module-1.ts

- **IMPLEMENT**: Replace `"TODO_bamboo-sourcing-field-visit"` with confirmed video ID
- **PATTERN**: Exact string replacement, preserve surrounding fields
- **VALIDATE**: `Select-String -Path "src/data/lessons/building/module-1.ts" -Pattern "TODO_"` returns 0 matches

### Task 6: UPDATE building/module-2.ts

- **IMPLEMENT**: Replace `"TODO_bamboo-frame-construction-walkthrough"` with confirmed video ID
- **VALIDATE**: `Select-String -Path "src/data/lessons/building/module-2.ts" -Pattern "TODO_"` returns 0 matches

### Task 7: UPDATE building/module-3.ts

- **IMPLEMENT**: Replace `"TODO_ricecrete-performance-testing"` with confirmed video ID
- **VALIDATE**: `Select-String -Path "src/data/lessons/building/module-3.ts" -Pattern "TODO_"` returns 0 matches

### Task 8: BUILD and verify

- **VALIDATE**: `pnpm build` — expect exit 0
- **VALIDATE**: `Select-String -Path "src/data/lessons/building/module-*.ts" -Pattern "TODO_"` — should return 0 matches

---

## TESTING STRATEGY

### Manual Validation

This is a data-only change with no unit tests. Validation is:
1. **Build passes**: `pnpm build` exits 0 (TypeScript compilation catches malformed strings)
2. **Video embeds**: Each replaced ID renders as an embedded YouTube iframe, not a "coming soon" card
3. **Content correctness**: Each video is relevant to the lesson topic, in English, and not a Short

### Edge Cases

- Video ID with special characters (hyphens, underscores) — ensure no extra escaping in the TypeScript string
- Video that has been taken down since research — check embed still works
- Video that is region-restricted (some content blocked in Philippines) — no way to verify remotely, but prefer videos from large educational channels

---

## VALIDATION COMMANDS

### Level 1: Syntax & Build

```powershell
pnpm build
```

### Level 2: Remaining TODOs

```powershell
# Should return 0 matches when all filled
Select-String -Path "src/data/lessons/building/module-*.ts" -Pattern "TODO_"
```

### Level 3: Manual Validation

1. Run `pnpm dev`
2. Navigate to `/learn/building/module/b-module-1/lesson/b-lesson-6` — video should render as iframe
3. Navigate to `/learn/building/module/b-module-2/lesson/b-lesson-6` — video should render as iframe
4. Navigate to `/learn/building/module/b-module-3/lesson/b-lesson-5` — video should render as iframe

---

## ACCEPTANCE CRITERIA

- [ ] All 3 `TODO_` video IDs replaced with real YouTube IDs (or documented as unfindable)
- [ ] Every confirmed video is in English (verified via noembed.com)
- [ ] Every confirmed video is a standard video (not a YouTube Short)
- [ ] `pnpm build` passes with exit 0
- [ ] Zero `TODO_` strings remain in `src/data/lessons/` (ideal) or all remaining are documented
- [ ] Commit message: `feat: fill remaining YouTube video IDs for building course`

---

## COMPLETION CHECKLIST

- [ ] All tasks completed in order
- [ ] Each task validation passed
- [ ] Build passes cleanly
- [ ] Manual spot-check of embedded videos
- [ ] Commit with descriptive message

---

## NOTES

- **YouTube MCP tools available**: `mcp_youtube_search-youtube` (search public YouTube), `mcp_youtube_get-transcript` (get video transcript), `mcp_youtube_search-transcripts` (search saved/downloaded transcripts), `mcp_youtube_store-video-info` (save video info for later use)
- **google-api-manager** at `c:\Users\xtion\src\google_api\` — Multi-account Google API tool for accessing liked/downloaded videos. `pip install -e C:\Users\xtion\src\google_api` then `python -m google_api status`
- **Pre-researched candidates included** — See the Pre-Researched Candidates section above. These were found and verified in a prior session. Use as fallback if `search-transcripts` (user's videos) doesn't yield better matches.
- These are the LAST 3 `TODO_` video IDs in the entire codebase
- The shared `module-{1-6}.ts` files (used by design course) already have all their video IDs filled
- If a suitable video truly cannot be found, it's acceptable to leave as `TODO_` — the LessonRenderer gracefully shows a "coming soon" card
- Hempcrete/ricecrete videos are rare — the Module 3 placeholder may be hardest to fill. Consider searching for `limecrete` or `natural building performance` as alternatives

---

## REPORT

- **Summary**: Replace 3 remaining `TODO_` YouTube video IDs in building course modules 1-3 with verified English-language videos using YouTube MCP tools and google-api-manager. Data-only change with no code modifications. Pre-researched candidates included.
- **Plan file**: `.ai/plans/fill-building-video-ids.md`
- **Complexity**: Low — 3 string replacements in data files
- **Key risks**: Pre-researched candidates may become unavailable. Fallback: search again or leave as `TODO_` with graceful placeholder rendering.
- **Confidence score**: 9/10 — Pre-researched candidates verified via noembed.com. YouTube MCP tools and google-api-manager provide multiple search paths.
