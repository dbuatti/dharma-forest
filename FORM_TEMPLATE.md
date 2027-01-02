# Sign-up forms — how they work now

There is one live form per retreat. `signup.html` is always the next
retreat's form; finished forms are frozen as archive files. See
`RETREATS.md` for the registry and the rollover checklist. Nothing is
overwritten without an archive copy first.

> Since 27 Dec 2026 a new retreat and its form are set up on the crew site
> (Retreats, then "Start a new retreat"). The steps below are only for a form
> that page cannot make. See `RETREATS.md`.

## How to create the form for a new retreat

Full checklist in `RETREATS.md`. In short:

1. Archive the current live form first: copy `signup.html` to
   `signup-YYYY-MM-<slug>.html`, add the “this gathering has finished”
   banner and `noindex,nofollow`, commit separately.
2. Copy `form-template.html` (now the API-based version, marked
   `noindex`, with `REPLACE` markers) to `signup.html` and fill every
   marker: retreat name/dates/place, the hidden `event` value,
   arriving, leaving and camping-night options, and any retreat-specific
   section.
3. Keep posting to the private sign-ups API
   (`https://dharma-circle-private.vercel.app/api/signups`) so responses
   appear in the admin viewer. Field names must stay compatible with
   `api/signups.js`. Never put a Supabase key in the page (the anon key
   in the private viewer is a separate, RLS-protected thing).
4. Add the retreat to `retreats.js` in the private repo (`event` and the
   day names must match the form exactly), and a row to `RETREATS.md`.
5. Update the home page (`index.html`) to the new gathering and push.
   Verify live before announcing.

## What the form gives every retreat

- Inline form with no iframe, so it scrolls naturally on iPhone.
- Conditional fields: “I am interested” or “I have a question” hides the
  booking-only sections (arrival, care, day); “How many people?” hides
  unless “I’m coming”; who is coming with you only for two or more; spare
  seats only when offering lifts; camping nights only for camping or
  not-sure-yet.
- Sticky progress bar that names the current section and adapts to hidden
  sections; confirmation panel sits outside the form so hiding the form on
  success cannot hide the confirmation.
- Honeypot, AJAX submit against the sign-ups API with inline
  success/error, aria-live status, honeypot bot drop.
- Shared styles from `dharma.css` and `site.js`, so every retreat's form
  matches the site.

## History

- December 2026 (Dharma Forest planting day): form archived at
  `signup-2026-12-dharma-forest.html`, recoverable verbatim from git
  (`git show 2f25fc3:signup.html` is the pre-archive original).
- January 2027 (Amherst long weekend): live at `signup.html` since
  14 Dec 2026.
- The old FormSubmit-based template was retired 14 Dec 2026; the template
  is now derived from the live API form so the two can never diverge
  silently again.
