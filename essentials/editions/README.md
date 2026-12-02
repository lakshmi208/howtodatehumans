# Essentials page editions

Saved copies of the full page (`src/routes/index.tsx`), so we can swap between
versions without rebuilding them. Files here are not part of the build.

| File | What it is | Last used |
|---|---|---|
| `all-gen-x.tsx` | The standard session for all Gen Xers (men and women, every relationship history) | Sat Nov 14, 2026 |
| `didnt-marry-women.tsx` | Special edition just for Gen X women who didn't marry | Wed Dec 9, 2026 |

## To swap editions

1. Copy the edition over the live page:
   `cp editions/all-gen-x.tsx src/routes/index.tsx`
2. In that file, update the date block near the top: `EVENT_WHEN`,
   `EVENT_WHEN_SHORT`, `SEAT_LINK` (the new Calendly link), and the page
   `title` in the `head` section.
3. On the homepage (`../src/pages/Index.tsx`), update the Gen X card's
   "Up next" label and detail. The all-Gen-X detail was
   `Gen X Dating Essentials · live on Zoom`.
4. Preview, then commit and push to `main`.

If you improve an edition while it's live, copy it back here too, so the
saved version stays current.
