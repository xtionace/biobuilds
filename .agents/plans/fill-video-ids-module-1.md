# Fill YouTube Video IDs — Module 1 (Foundations)

## Context

Module 1 covers foundational topics: bamboo as a material, hempcrete, and SketchUp basics. There are
**4 TODO_ placeholders** in `src/data/lessons/module-1.ts` that need real YouTube video IDs so students
see embedded videos instead of "Video coming soon" cards.

`LessonRenderer.tsx:84` checks `videoId?.startsWith("TODO_")` → shows "coming soon" card.
Replacing with a real 11-char YouTube ID shows a live embedded iframe.

## File

`src/data/lessons/module-1.ts`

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
| `TODO_bamboo_material_properties` | ~93 | lesson-2 | `bamboo building material properties introduction youtube` | `Bamboo U bamboo as building material youtube` |
| `TODO_hempcrete_what_is_it` | ~296 | lesson-4 | `"what is hempcrete" introduction youtube` | `hempcrete overview natural wall building cast in place youtube` |
| `TODO_sketchup_free_getting_started` | ~486 | lesson-6 | `"sketchup free" getting started tutorial youtube 2024` | `sketchup for web beginner official tutorial youtube` |
| `TODO_sketchup_essential_tools` | ~593 | lesson-7 | `sketchup essential tools beginner tutorial youtube` | `TheSketchUpEssentials basic tools line push pull youtube` |

## Cross-Module Notes

- If `TODO_hempcrete_what_is_it` is found here, the same ID should be reused for `TODO_hempcrete_overview_what_is_it` in Module 3. Note the confirmed ID in the commit message so Module 3's plan can reference it.

## Steps

1. Read `src/data/lessons/module-1.ts`, confirm exact TODO_ strings and line numbers
2. For each placeholder: WebSearch primary query → extract YouTube ID from results → if not found, try alternate → if still not found, leave as `TODO_`
3. Edit each confirmed ID into the file
4. Run `pnpm build` — expect exit 0
5. Commit: `feat: fill YouTube video IDs for Module 1 (Foundations)`

## Research Notes

- `youtube.com` is blocked for WebFetch — use WebSearch to find IDs in search result URLs
- YouTube IDs are exactly 11 characters: `[A-Za-z0-9_-]`
- NEVER guess an ID — if unconfirmed, leave as `TODO_`
- Bamboo U channel: `@BambooU` at `bamboou.com`
- Hempitecture channel: `@Hempitecture`
- Pages that failed in prior research: `hempitecture.com` (no YouTube embeds), `thesketchupessentials.com` (no iframes in fetched HTML)
- **IMPORTANT**: Verify video is in English before confirming. Use `noembed.com/embed?url=https://www.youtube.com/watch?v=VIDEO_ID` to check author/channel name. Known non-English channels: `@EngrSaiF`, `@TDreamHomeMakers`

## Verification

```bash
# 1. Build passes
pnpm build

# 2. Count remaining TODOs in this file
grep -c "TODO_" src/data/lessons/module-1.ts

# 3. Verify no confirmed IDs were missed
grep -n "TODO_" src/data/lessons/module-1.ts
```
