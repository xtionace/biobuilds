# Fill YouTube Video IDs — Module 2 (Bamboo Structures in SketchUp)

## Context

Module 2 covers designing bamboo structures using SketchUp. There are **6 TODO_ placeholders** in
`src/data/lessons/module-2.ts` that need real YouTube video IDs so students see embedded videos
instead of "Video coming soon" cards.

**Note**: lesson-3 (line ~119) already has `oJ8UtjJgpQw` — do NOT modify it.

`LessonRenderer.tsx:84` checks `videoId?.startsWith("TODO_")` → shows "coming soon" card.
Replacing with a real 11-char YouTube ID shows a live embedded iframe.

## File

`src/data/lessons/module-2.ts`

## Known IDs

All 6 placeholders filled. Confirmed English-language videos:

| Placeholder | Video ID | Title | Channel |
|---|---|---|---|
| `TODO_bamboo_structural_systems` | `C_AcyGmuBag` | The Fundamentals Of Building With Bamboo | Bamboo U |
| `TODO_sketchup_components_groups` | `A3AJb_1Hcb0` | SketchUp From Zero: Groups vs Components Explained | Bleachercraft |
| `TODO_sketchup_roof_modeling` | `kiFmVGGHXjE` | SketchUp Roof Modeling Made Easy! | mind.sight.studios |
| `TODO_sketchup_detail_modeling` | `WuBSbpWb1nM` | Modeling a Construction Detail In SketchUp | TheSketchUpEssentials |
| `TODO_sketchup_generate_report` | `Lj19VqMNsMk` | The ULTIMATE GUIDE To Reports in SketchUp! | TheSketchUpEssentials |
| `TODO_bamboo_pavilion_build` | `jeRQJ11WEjs` | Time Lapse Bamboo Construction - INBAR Bamboo Eye Pavilion | INBAROfficial |

### Rejected IDs (not in English)

- `nretFJeHH9M` — "Exploring Bamboo Structural Systems" by Bamboo U — not in English
- `0-z9DVphYI0` — "SketchUp Tutorial 07 Groups and Components" by Engr. SaiF (@EngrSaiF) — non-English channel
- `KD6fgWyr8cU` — "Building a Bamboo Pavilion Compound" by T Dream Home Makers (@TDreamHomeMakers) — non-English channel

## Research Rules — STRICT

**All videos MUST be in English.** Verify channel language before confirming an ID.

**Do NOT loop endlessly trying to find a video ID.** Follow this exact protocol per placeholder:

1. **One WebSearch** with the primary query from the table below
2. If no YouTube URL in results → **one more WebSearch** with the alternate query
3. If a promising non-YouTube page appears → **one WebFetch** to extract an embedded video ID
4. **That's it. 2 searches + 1 fetch max per placeholder.** If no confirmed ID → leave as `TODO_`
5. Move on to the next placeholder immediately

## Placeholders

| TODO_ String | Line | Lesson | Primary Query | Alternate Query |
|-------------|------|--------|---------------|-----------------|
| `TODO_bamboo_structural_systems` | ~15 | lesson-1 | `bamboo structural systems post beam construction youtube` | `Bamboo U how to build with bamboo youtube` |
| `TODO_sketchup_components_groups` | ~64 | lesson-2 | `sketchup components groups tutorial beginner youtube` | `sketchup organize model components groups basics youtube` |
| `TODO_sketchup_roof_modeling` | ~169 | lesson-4 | `sketchup roof modeling tutorial gable hip youtube` | `sketchup roof design beginner tutorial youtube` |
| `TODO_sketchup_detail_modeling` | ~221 | lesson-5 | `sketchup construction detail modeling close up youtube` | `sketchup detail drawing zoom scale tutorial youtube` |
| `TODO_sketchup_generate_report` | ~268 | lesson-6 | `sketchup generate report bill of materials youtube` | `sketchup quantity takeoff material list report youtube` |
| `TODO_bamboo_pavilion_build` | ~314 | lesson-7 | `bamboo pavilion construction build timelapse youtube` | `bamboo structure building process time lapse youtube` |

## Cross-Module Notes

- If `TODO_sketchup_generate_report` is found here, the same ID can be reused for `TODO_sketchup_quantities_report` in Module 3. Note the confirmed ID in the commit message.
- Do NOT touch lesson-3's existing `oJ8UtjJgpQw` video ID.

## Steps

1. Read `src/data/lessons/module-2.ts`, confirm exact TODO_ strings and line numbers
2. For each placeholder: WebSearch primary query → extract YouTube ID from results → if not found, try alternate → if still not found, leave as `TODO_`
3. Edit each confirmed ID into the file
4. Run `pnpm build` — expect exit 0
5. Commit: `feat: fill YouTube video IDs for Module 2 (Bamboo Structures)`

## Research Notes

- `youtube.com` is blocked for WebFetch — use WebSearch to find IDs in search result URLs
- YouTube IDs are exactly 11 characters: `[A-Za-z0-9_-]`
- NEVER guess an ID — if unconfirmed, leave as `TODO_`
- Bamboo U channel: `@BambooU` at `bamboou.com` — NOTE: some Bamboo U videos are NOT in English (e.g. `nretFJeHH9M`). Always verify language.
- SketchUp Essentials channel: `@TheSketchUpEssentials` — English ✓
- Bleachercraft channel: `@BleacherCraft_Designs` — English ✓
- INBAR Official channel: `@INBARofficial` — English ✓
- Pages that failed in prior research: `thesketchupessentials.com` (no iframes in fetched HTML)
- Channels confirmed non-English: `@EngrSaiF`, `@TDreamHomeMakers`
- **IMPORTANT**: Use `noembed.com/embed?url=...` to verify channel name before confirming any video ID

## Verification

```bash
# 1. Build passes
pnpm build

# 2. Count remaining TODOs in this file
grep -c "TODO_" src/data/lessons/module-2.ts

# 3. Verify no confirmed IDs were missed
grep -n "TODO_" src/data/lessons/module-2.ts
```
