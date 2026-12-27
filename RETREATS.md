# Retreats registry — one row per retreat

The public site runs one sign-up form per retreat. `signup.html` is always
the **next** retreat's live form. When a retreat is finished, its form is
frozen here as an archive file and `signup.html` is replaced by the next
retreat's form. Nothing is overwritten without an archive copy first.

| Retreat | Dates | Form file | `event` value (sign-ups DB + viewer filter) | Status |
|---|---|---|---|---|
| Dharma Forest planting day | Sun 6 Dec 2026 | `signup-2026-12-dharma-forest.html` | `Dharma Forest planting day` | Finished. Archived, banner says closed, noindex. Responses still in the sign-ups viewer under its event value. |
| Amherst long weekend retreat | Fri 22 – Mon 25 Jan 2027 | `signup.html` (live now); `signup-amherst-january-2027.html` redirects to it | `Amherst long weekend retreat` | Live. Venue TBC (Talbot Hall appeal pending, farm working plan); Monday finish time and cost still to confirm with Sam. |

## Changing the retreat or its form

Since 27 Dec 2026 this is done on the crew site, not here: Retreats, then
Edit (or "Start a new retreat"). `retreat.js` fills `index.html` and
`signup.html` with whichever retreat is set to show on the public site.

What still needs code when a new retreat goes on show:

1. The fallback words in `index.html` and `signup.html`, seen only if the
   crew site cannot be reached, and `january-2027.ics`.
2. The `<title>`, description, `og:`/`twitter:` tags, JSON-LD and
   `og-image.png`. Link previews and search engines read these.
3. A new row in the table above.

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
