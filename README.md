# Hide and seek companion

A phone companion for playing hide and seek on London transport, Zones 1–2. It has no server: each phone keeps its own game, and players share it through links in a group chat.

Unofficial fan tool, not affiliated with Jet Lag: The Game or TfL.

## Put it online with GitHub Pages

1. Upload all the files in this folder, icons included, to the top level of a public repository.
2. Open Settings, then Pages.
3. Under ‘Build and deployment’, choose ‘Deploy from a branch’, then `main` and `/ (root)`, and save.
4. Open the address GitHub shows. Live location needs `https`, which GitHub Pages provides.

## Google Maps check (optional)

The app works without this. It has its own lists of museums, parks, embassies and so on, but they do not always match Google Maps.

If you add a Google key, the app looks up the nearest place on Google Maps when someone asks a question such as ‘Is your nearest museum the same as mine?’. It counts only places with 5 or more reviews. If the lookup fails, it goes back to its own lists.

### Get a key

One person does this, on a computer, in [Google Cloud](https://console.cloud.google.com).

1. Create a project and set up billing. Google asks for a payment card, but the first 1,000 lookups each month are free.
2. Turn on ‘Places API (New)’.
3. Create an API key and limit what it can do:
   - **Websites:** allow only `https://soberwishky.github.io/*`
   - **APIs:** allow only ‘Places API (New)’
4. Set a daily limit on the number of requests, so a leaked key cannot run up a large bill.

### Add it to each phone

1. Send the key to the other players privately. **Do not put it in this repository**, because anyone can read it here.
2. On each phone, open the app and go to **Game**, then **Google Maps check**, then **Add Google key**.

The key stays on that phone. The app never adds it to links or backups.

### Privacy

- Each lookup sends a location to Google: the location of the phone, and also the seekers’ location when a hider checks an answer.
- The app does not save place names or coordinates from Google, only Google’s ID for each place.
- Google’s [terms](https://cloud.google.com/maps-platform/terms) and [privacy policy](https://policies.google.com/privacy) apply.

## Sources

- Places, canals and railways © OpenStreetMap contributors, under the Open Database Licence.
- Borough, constituency and ward boundaries: Office for National Statistics, licensed under the Open Government Licence v3.0. Contains OS data © Crown copyright and database right 2024.
- Network data from TfL via tfl-ts and Oliver O’Brien’s maps.
- Expansion cards summarised from the players’ ‘Hider Deck’ list by u/Jim777PS3 and @d_ph.
