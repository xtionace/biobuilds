# Fill YouTube Video IDs — Module 6 (Case Studies)

## Context

Module 6 covers real-world case studies of bamboo and hempcrete construction. There are
**4 TODO_ placeholders** in `src/data/lessons/module-6.ts` that need real YouTube video IDs so
students see embedded videos instead of "Video coming soon" cards.

`LessonRenderer.tsx:84` checks `videoId?.startsWith("TODO_")` → shows "coming soon" card.
Replacing with a real 11-char YouTube ID shows a live embedded iframe.

## File

`src/data/lessons/module-6.ts`

## Known IDs

None pre-confirmed for this module. All 4 require research.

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
| `TODO_bamboo_community_building_build` | ~15 | lesson-1 | `bamboo community hall building construction youtube` | `IBUKU bamboo community building youtube` |
| `TODO_hempcrete_house_build` | ~71 | lesson-2 | `hempcrete house build construction youtube` | `Endeavour Centre hempcrete house youtube` |
| `TODO_bamboo_gridshell_construction` | ~123 | lesson-3 | `bamboo gridshell construction pavilion youtube` | `bamboo grid shell lattice dome youtube` |
| `TODO_bamboo_u_course_overview` | ~207 | lesson-5 | `Bamboo U course overview youtube` | `bamboou.com bamboo construction course youtube` |

## Cross-Module Notes

- If a hempcrete build video was found in Module 3 (`TODO_hempcrete_full_build_timelapse`), it may be a different video but worth checking if the same source (Endeavour Centre) has both.

## Steps

1. Read `src/data/lessons/module-6.ts`, confirm exact TODO_ strings and line numbers
2. For each placeholder: WebSearch primary query → extract YouTube ID from results → if not found, try alternate → if still not found, leave as `TODO_`
3. Edit each confirmed ID into the file
4. Run `pnpm build` — expect exit 0
5. Commit: `feat: fill YouTube video IDs for Module 6 (Case Studies)`

## Research Notes

- `youtube.com` is blocked for WebFetch — use WebSearch to find IDs in search result URLs
- YouTube IDs are exactly 11 characters: `[A-Za-z0-9_-]`
- NEVER guess an ID — if unconfirmed, leave as `TODO_`
- IBUKU Bali: search `IBUKU bamboo architecture youtube`
- Bamboo U channel: `@BambooU` at `bamboou.com`
- Endeavour Centre: search YouTube for their channel
- Pages that failed in prior research: `classcentral.com` (403 Forbidden)
- **IMPORTANT**: Verify video is in English before confirming. Use `noembed.com/embed?url=https://www.youtube.com/watch?v=VIDEO_ID` to check author/channel name. Known non-English channels: `@EngrSaiF`, `@TDreamHomeMakers`

## Verification

```bash
# 1. Build passes
pnpm build

# 2. Count remaining TODOs in this file
grep -c "TODO_" src/data/lessons/module-6.ts

# 3. Verify no confirmed IDs were missed
grep -n "TODO_" src/data/lessons/module-6.ts
```
