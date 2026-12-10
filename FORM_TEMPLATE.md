# Sign-up form template

`form-template.html` is a starter copy of the public sign-up form (FormSubmit variant, see step 3). It is marked `noindex` and should not be linked publicly. Use it to create a form for a new retreat without rebuilding the form each time.

## How to create a new retreat form

1. Copy `form-template.html` to a new file, named for the retreat, e.g.
   `signup-2027-01-amherst.html`.
2. Edit the retreat details near the top of the page:
   - the `<h1>` and intro paragraphs (date, time, place, host)
   - the `dl class="details"` block
   - the "Which gathering?" checkboxes: set the `value` of the relevant
     `input[name="event"]` to the new retreat name and update its label.
3. Decide the backend first, then keep it consistent. The live `signup.html`
   now posts to the private site's sign-ups API
   (`https://dharma-circle-private.vercel.app/api/signups`), so responses also
   appear in the admin viewer. This template still posts to FormSubmit only
   (same retreat inbox, no admin-viewer row, and a shorter field set). If you
   copy this template, either port the API payload from `signup.html` or keep
   FormSubmit deliberately and note the trade-off. Do not add any Supabase key
   to the page.
4. Keep the hidden `_subject` value distinctive so replies are easy to sort in
   the inbox, e.g. `Retreat, 23 Jan 2027, Amherst`.
5. Push the public repo. Update the retreat's link in the private site and add
   the new `event` value to the known list in the private `signups.html` so it
   appears in the retreat filter.

## What the template already gives you

- Inline form with no iframe, so it scrolls naturally on iPhone.
- Conditional fields: "How many places?" and accommodation preference.
- Honeypot, AJAX submit, inline success/error and aria live status.
- No-JS fallback via `#sent`.
- Autoresponse to the submitter, signed "Warmly, Dharma Circle Retreats".
- Shared styles from `dharma.css`, so the new form matches every other page.
