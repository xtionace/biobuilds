# Fill YouTube Video IDs — Module 3 (Ricecrete Wall Systems)

## Context

Module 3 covers ricecrete/hempcrete wall systems and SketchUp modeling for walls. There are
**6 TODO_ placeholders** in `src/data/lessons/module-3.ts` that need real YouTube video IDs so
students see embedded videos instead of "Video coming soon" cards.

`LessonRenderer.tsx:84` checks `videoId?.startsWith("TODO_")` → shows "coming soon" card.
Replacing with a real 11-char YouTube ID shows a live embedded iframe.

## File

`src/data/lessons/module-3.ts`

## Known IDs

None pre-confirmed for this module, but two placeholders can potentially reuse IDs found in earlier modules:

- `TODO_hempcrete_overview_what_is_it` → Reuse same ID as Module 1's `TODO_hempcrete_what_is_it` if that was found. Check Module 1's most recent commit for the confirmed ID.
- `TODO_sketchup_quantities_report` → Reuse same ID as Module 2's `TODO_sketchup_generate_report` if that was found. Check Module 2's most recent commit for the confirmed ID.

## Research Rules — STRICT

**All videos MUST be in English.** Verify channel language via `noembed.com/embed?url=...` before confirming any ID. Channels confirmed non-English: `@EngrSaiF`, `@TDreamHomeMakers`. Some Bamboo U videos are also non-English — always verify.

**Do NOT loop endlessly trying to find a video ID.** Follow this exact protocol per placeholder:

1. **First check** if this placeholder can reuse an ID from a prior module (see Known IDs above)
2. If not reusable: **One WebSearch** with the primary query from the table below
3. If no YouTube URL in results → **one more WebSearch** with the alternate query
4. If a promising non-YouTube page appears → **one WebFetch** to extract an embedded video ID
5. **That's it. 2 searches + 1 fetch max per placeholder.** If no confirmed ID → leave as `TODO_`
6. Move on to the next placeholder immediately

## Placeholders

| TODO_ String | Line | Lesson | Primary Query | Alternate Query |
|-------------|------|--------|---------------|-----------------|
| `TODO_hempcrete_overview_what_is_it` | ~15 | lesson-1 | Reuse Module 1's `hempcrete_what_is_it` ID if found | `hempcrete overview what is hempcrete youtube` |
| `TODO_hempcrete_formwork_casting` | ~84 | lesson-2 | `hempcrete formwork casting packing stripping youtube` | `Hempitecture hempcrete cast in place youtube` |
| `TODO_sketchup_pushpull_walls` | ~158 | lesson-3 | `sketchup push pull tool walls modeling tutorial youtube` | `sketchup push pull offset wall cavity youtube` |
| `TODO_sketchup_openings_doors_windows` | ~204 | lesson-4 | `sketchup doors windows openings walls cut tutorial youtube` | `sketchup model door window opening wall youtube` |
| `TODO_sketchup_quantities_report` | ~265 | lesson-5 | Reuse Module 2's `sketchup_generate_report` ID if found | `sketchup generate report quantities volume youtube` |
| `TODO_hempcrete_full_build_timelapse` | ~322 | lesson-6 | `hempcrete house build timelapse full construction youtube` | `Endeavour Centre hempcrete build youtube` |

## Cross-Module Notes

- **Execute Module 1 and Module 2 plans BEFORE this one** to maximize ID reuse.
- If Module 1's hempcrete ID and Module 2's sketchup report ID were found, 2 of 6 placeholders here need no research.

## Steps

1. Check git log for Module 1 and Module 2 commits to find any reusable IDs
2. Read `src/data/lessons/module-3.ts`, confirm exact TODO_ strings and line numbers
3. Apply any reusable IDs directly
4. For remaining placeholders: WebSearch primary query → extract YouTube ID → if not found, try alternate → if still not found, leave as `TODO_`
5. Edit each confirmed ID into the file
6. Run `pnpm build` — expect exit 0
7. Commit: `feat: fill YouTube video IDs for Module 3 (Ricecrete Walls)`

## Research Notes

- `youtube.com` is blocked for WebFetch — use WebSearch to find IDs in search result URLs
- YouTube IDs are exactly 11 characters: `[A-Za-z0-9_-]`
- NEVER guess an ID — if unconfirmed, leave as `TODO_`
- Endeavour Centre: search YouTube for their channel
- Hempitecture channel: `@Hempitecture`
- Pages that failed in prior research: `hempitecture.com` (no YouTube embeds)
- **IMPORTANT**: Verify video is in English before confirming. Use `noembed.com/embed?url=https://www.youtube.com/watch?v=VIDEO_ID` to check author/channel name. Known non-English channels: `@EngrSaiF`, `@TDreamHomeMakers`

## Verification

```bash
# 1. Build passes
pnpm build

# 2. Count remaining TODOs in this file
grep -c "TODO_" src/data/lessons/module-3.ts

# 3. Verify no confirmed IDs were missed
grep -n "TODO_" src/data/lessons/module-3.ts
```
