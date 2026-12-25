# Hide and seek companion

A phone companion for playing hide and seek on London transport, Zones 1–2. It has no server: each phone keeps its own game, and players share it through links in a group chat.

Unofficial fan tool, not affiliated with Jet Lag: The Game or TfL.

## Put it online with GitHub Pages

1. Upload `index.html`, `app.js`, `rules.js` and `data.json` to the top level of a public repository.
2. Open Settings, then Pages.
3. Under ‘Build and deployment’, choose ‘Deploy from a branch’, then `main` and `/ (root)`, and save.
4. Open the address GitHub shows. Live location needs `https`, which GitHub Pages provides.

## Optional: Google Maps check

Without a key, the app uses the lists in `data.json`. With one, it asks Google for the places nearest the players.

1. In Google Cloud, create a project, turn on billing and enable ‘Places API (New)’.
2. Create an API key. Under application restrictions choose ‘Websites’ and add `https://YOUR-NAME.github.io/*`. Under API restrictions choose ‘Places API (New)’ only.
3. Set a daily quota for the API, so a leaked key cannot run up a bill.
4. On each phone, open Game, then ‘Add Google key’. Never put the key in this repository.

A lookup sends that phone’s location to Google, and the seekers’ location when a hider checks a question. The app stores no Google names or coordinates, only place IDs. Google’s [terms](https://cloud.google.com/maps-platform/terms) and [privacy policy](https://policies.google.com/privacy) apply.

## Sources

- Places and boroughs © OpenStreetMap contributors, under the Open Database Licence.
- Network data from TfL via tfl-ts and Oliver O’Brien’s maps.
- Expansion cards summarised from the players’ ‘Hider Deck’ list by u/Jim777PS3 and @d_ph.
