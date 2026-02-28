# Fill YouTube Video IDs — Module 4 (Blender Rendering)

## Context

Module 4 covers Blender rendering for architectural visualization. There are **6 TODO_ placeholders**
in `src/data/lessons/module-4.ts` that need real YouTube video IDs so students see embedded videos
instead of "Video coming soon" cards.

`LessonRenderer.tsx:84` checks `videoId?.startsWith("TODO_")` → shows "coming soon" card.
Replacing with a real 11-char YouTube ID shows a live embedded iframe.

## File

`src/data/lessons/module-4.ts`

## Known IDs (use directly, no searching needed)

- `fsLO1F5x7yM` — Blender Guru Donut Part 5: Shading (confirmed via ytscribe.com)
  → Use for `TODO_blender_materials_beginner`
- `B0J27sf9N1Y` — Blender Guru Donut 4.0 full course first video (confirmed via GitHub)
  → Available as alternate if needed

## Research Rules — STRICT

**All videos MUST be in English.** Verify channel language via `noembed.com/embed?url=...` before confirming any ID. Channels confirmed non-English: `@EngrSaiF`, `@TDreamHomeMakers`. Some Bamboo U videos are also non-English — always verify.

**Do NOT loop endlessly trying to find a video ID.** Follow this exact protocol per placeholder:

1. **One WebSearch** with the primary query from the table below
2. If no YouTube URL in results → **one more WebSearch** with the alternate query
3. If a promising non-YouTube page appears → **one WebFetch** to extract an embedded video ID
4. **That's it. 2 searches + 1 fetch max per placeholder.** If no confirmed ID → leave as `TODO_`
5. Move on to the next placeholder immediately

## Placeholders

| TODO_ String | Line | Lesson | Primary Query | Alternate Query |
|-------------|------|--------|---------------|-----------------|
| `TODO_blender_import_sketchup` | ~64 | lesson-2 | `import sketchup into blender tutorial youtube` | `blender sketchup collada obj import workflow youtube` |
| `TODO_blender_materials_beginner` | ~119 | lesson-3 | **Use known ID `fsLO1F5x7yM`** | No search needed |
| `TODO_blender_hdri_lighting` | ~176 | lesson-4 | `blender hdri lighting architectural visualization youtube` | `blender outdoor lighting hdri polyhaven tutorial youtube` |
| `TODO_blender_camera_architectural` | ~218 | lesson-5 | `blender camera setup architectural render composition youtube` | `blender archviz camera focal length tutorial youtube` |
| `TODO_blender_cycles_rendering` | ~266 | lesson-6 | `blender cycles rendering settings optimization beginner youtube` | `blender guru donut rendering cycles tutorial youtube` |
| `TODO_blender_architectural_viz_complete` | ~318 | lesson-7 | `blender architectural visualization complete workflow youtube 2024` | `blender archviz full tutorial exterior render youtube` |

## Steps

1. Read `src/data/lessons/module-4.ts`, confirm exact TODO_ strings and line numbers
2. For `TODO_blender_materials_beginner`: apply `fsLO1F5x7yM` directly (pre-confirmed)
3. For remaining 5: WebSearch primary query → extract YouTube ID from results → if not found, try alternate → if still not found, leave as `TODO_`
4. Edit each confirmed ID into the file
5. Run `pnpm build` — expect exit 0
6. Commit: `feat: fill YouTube video IDs for Module 4 (Blender rendering)`

## Research Notes

- `youtube.com` is blocked for WebFetch — use WebSearch to find IDs in search result URLs
- YouTube IDs are exactly 11 characters: `[A-Za-z0-9_-]`
- NEVER guess an ID — if unconfirmed, leave as `TODO_`
- Pages that worked in prior research: `blender3d.fandom.com`, `ytscribe.com`
- Pages that failed: `youtube.com` (blocked), `blenderguru.com` (404)
- Blender Guru playlist for 4.0 donut series: `PLjEaoINr3zgEPv5y--4MKpciLaoQYZB1Z`
- **IMPORTANT**: Verify video is in English before confirming. Use `noembed.com/embed?url=https://www.youtube.com/watch?v=VIDEO_ID` to check author/channel name. Known non-English channels: `@EngrSaiF`, `@TDreamHomeMakers`

## Verification

```bash
# 1. Build passes
pnpm build

# 2. Count remaining TODOs in this file
grep -c "TODO_" src/data/lessons/module-4.ts

# 3. Verify no confirmed IDs were missed
grep -n "TODO_blender" src/data/lessons/module-4.ts
```
