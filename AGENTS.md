# Dharma Circle public site: guide for agents

Plain HTML, CSS and JavaScript on GitHub Pages, with no build step.
Live at https://dbuatti.github.io/dharma-forest/

- **This repo is public, and a push to `main` is a live deploy.** Commit when
  finished. Push only when Daniele says so, and after the crew site is deployed.
- Never put private details here: no farm address, people's details, private
  notes or keys. That includes commit messages and this file.
- Retreat dates and wording are edited on the crew site. `retreat.js` fills
  `index.html` and `signup.html` from it. The words in the HTML are fallbacks,
  so keep them close to the truth. See `RETREATS.md`.
- Titles, descriptions, link previews and JSON-LD are not filled in. Update
  them by hand for a new retreat.
- `dharma.css` and `hero.svg` must stay byte-identical with the crew repo.
- `404.html` uses absolute `/dharma-forest/` paths on purpose.
- The form shows no price on purpose. Retreats run on donation.
- Old addresses are redirect pages. Keep them, because people have the links.
- Preview with `node dev/server.cjs` in the crew repo, then open
  `http://localhost:3210/public/`. Never test with the live form.

The full guide, `AGENTS.md`, is in the crew repo:
`~/Projects/dharma-circle-private`.
