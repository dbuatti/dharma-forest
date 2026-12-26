# Retreats registry — one row per retreat

The public site runs one sign-up form per retreat. `signup.html` is always
the **next** retreat's live form. When a retreat is finished, its form is
frozen here as an archive file and `signup.html` is replaced by the next
retreat's form. Nothing is overwritten without an archive copy first.

| Retreat | Dates | Form file | `event` value (sign-ups DB + viewer filter) | Status |
|---|---|---|---|---|
| Dharma Forest planting day | Sun 6 Dec 2026 | `signup-2026-12-dharma-forest.html` | `Dharma Forest planting day` | Finished. Archived, banner says closed, noindex. Responses still in the sign-ups viewer under its event value. |
| Amherst long weekend retreat | Fri 22 – Mon 25 Jan 2027 | `signup.html` (live now); `signup-amherst-january-2027.html` redirects to it | `Amherst long weekend retreat` | Live. Venue TBC (Talbot Hall appeal pending, farm working plan); Monday finish time and cost still to confirm with Sam. |

## Rolling over to a new retreat

1. Copy the current `signup.html` to `signup-YYYY-MM-<slug>.html` and add
   the finished banner + `noindex` (see the December archive for the exact
   pattern). Commit that first, separately.
2. Copy `form-template.html` to `signup.html` and fill in every `REPLACE`
   marker: title, meta/JSON-LD dates, the gathering details, intro text,
   the hidden `event` value, arriving, leaving and camping-night options,
   and any retreat-specific section (e.g. December's tree question).
3. Keep the form posting to `https://dharma-circle-private.vercel.app/api/signups`.
   Do not add any Supabase key to the page. Field names must stay compatible
   with `api/signups.js` in the private repo.
4. Add the retreat to `retreats.js` in the private repo (`event` and the
   day names must match the form exactly), and a row to the table above.
5. Update the home page (`index.html`) to the new gathering: Sam's update,
   dates, venue as currently known, sign-up link. Remove the previous
   gathering's specifics (times, what to bring, address if unconfirmed).
   Copy `january-2027.ics`, change its dates, details and `UID`, and point the
   calendar links in `index.html` and `signup.html` at the new file.
6. Push, then verify live: the new form renders with the new event
   value, the home page links to it, and the archived form still
   loads with its banner.

## Recovery

Every previous version of every file is in git history, e.g.
`git show <commit>:signup.html`. The registry above is the human-readable
index; git is the backup of last resort, not the archive of record.

## Known open items (January 2027 form)

- Monday 25 Jan finish time — shown as “to be confirmed” on the form.
- Cost / dana — not stated on the form until Sam confirms.
- Venue — Talbot Hall appeal pending; form plans on the farm basis.

## Tree pages (consolidated 14 Dec 2026)

All tree-related public content lives on the one page, `trees.html`
(for the Dharma Circle crew to look at and browse): species, where to
get trees, spacing, guards, mulch, the full planting method
(`#how-to-plant`), the shopping list (`#shopping-list`) and sources.
`how-to-plant.html`, `shopping.html` and `for-bal.html` are redirect
stubs to the matching anchors on `trees.html`; old links keep working.
The two duplicated short planting summaries from the separate pages
were dropped in the merge; no other content was removed.
