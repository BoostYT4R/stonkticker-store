# StonkTicker Store

Apps, GIFs and pictures for the StonkTicker LED ticker. Everything here shows up in the **Store** on every ticker's control page (firmware 1.16.0 or newer). Anyone can submit something; the owner tests it and merging the pull request is the approval.

## What you can make

| Kind | What it is | Where it goes |
| --- | --- | --- |
| GIF or picture | A 64x32 (or smaller) `.gif`. One frame = a picture, more frames = an animation | `packs/<your-pack>/` with a `pack.json` |
| App | A screen that shows live data from the internet (scores, subscriber counts, prices) | `apps/<app-id>/app.json` |

Limits: 256 KB per GIF, 300 frames per GIF, 16 KB per `app.json`, 300 KB per app in all.

## Submit something

1. Fork this repo.
2. Add your folder (copy `packs/starter` or one of the apps in `apps/` as a starting point).
3. Run `node tools/check.mjs` (needs Node 22, no installs). Fix anything it lists.
4. Open a pull request. The **Check submission** run checks it again and attaches LED previews.
5. The owner tests it on a real ticker and merges it. A few minutes later it's in everyone's Store.

## GIF packs

`packs/<pack-id>/pack.json`:

```json
{
  "schema": 1,
  "id": "starter",
  "name": "Starter pack",
  "author": "your-github-name",
  "version": "1.0.0",
  "license": "CC0-1.0",
  "description": "Four originals to get you going.",
  "items": [
    { "file": "campfire.gif", "name": "Campfire", "category": "art" }
  ]
}
```

Each GIF becomes its own Store item with the id `<pack-id>-<file name>`. Smaller-than-64x32 GIFs are centered.

## Apps

An app is one JSON file: where to get data, which values to pull out, and how to draw them. The ticker does the fetching and drawing; there is no code to run.

```json
{
  "schema": 1,
  "id": "yt-subs",
  "name": "YouTube Subs",
  "version": "1.0.0",
  "author": "BoostYT4R",
  "category": "social",
  "description": "Live subscriber count for any YouTube channel.",
  "minFirmware": "1.16.0",
  "settings": [
    { "key": "handle", "label": "Channel handle", "type": "text", "required": true },
    { "key": "key", "label": "YouTube Data API key", "type": "secret", "required": true }
  ],
  "data": {
    "url": "https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics&forHandle={{handle}}&key={{key}}",
    "refresh": 300,
    "fields": { "name": "items.0.snippet.title", "subs": "items.0.statistics.subscriberCount" }
  },
  "sample": { "name": "Boost", "subs": "128734" },
  "screen": {
    "blocks": [
      { "type": "text", "text": "{{name}}", "x": 32, "y": 1, "align": "center", "color": "muted" },
      { "type": "text", "text": "{{subs}}", "x": 32, "y": 9, "align": "center", "size": 2, "color": "accent" }
    ]
  }
}
```

**Top level.** `id` (3-32 lowercase letters, digits, dashes; same as the folder), `name` (max 24 characters), `version`, `author`, `category` (stocks, sports, social, weather, news, fun, games, art, tools), `description` (max 200), `minFirmware`.

**settings** (up to 8): what the buyer fills in on the control page. `type` is `text`, `number`, `secret` (stored on the ticker, never shown again) or `select` with `"options": [["value", "Label"], ...]` and an optional `default`.

**data** (optional): `url` must be `https`; `{{key}}` inserts a setting. `refresh` is seconds between fetches, at least 60. `fields` maps a name to a dot path into the JSON response (`items.0.statistics.subscriberCount`). To pick one entry out of a list, add `"select": { "list": "events", "match": "shortName", "contains": "{{team}}" }` (or `equals`) and start field paths with `item.`. `noMatch` is the text to show when nothing matches.

**sample**: example values for every field. The Store preview and the checks draw your screen with these.

**screen.blocks** (up to 40), drawn in order. Every block can have `"when": "field"`, `"field=value"` or `"field!=value"` to show it only sometimes.

| type | properties |
| --- | --- |
| `text` | `text`, `x`, `y` (top), `align` (left, center, right: x is the left edge, middle or right edge), `size` 1-3, `font` (`classic` or `small`), `color`. Text that's too wide shrinks to fit. |
| `clocknum` | Big rounded digits like the ticker's clock: `text` (digits, `.`, `-` and `:`), `x`, `y`, `h` (height), `align`, `color`, `roll` (true: digits roll like the clock's when they change; needs firmware 1.16.30) |
| `rect` | `x`, `y`, `w`, `h`, `color`, `fill` (default true) |
| `line` | `x1`, `y1`, `x2`, `y2`, `color` |
| `bar` | Progress bar: `x`, `y`, `w`, `h`, `value`, `max` (default 100), `color`, `bg` |
| `bitmap` | Small pixel art: `rows` (strings), `palette` (`{"R": "red"}`), `x`, `y`. Other characters are see-through. |
| `gif` | `src` (a `.gif` in the app's folder), `x`, `y`. One per app. |

**Text templates.** `{{field}}` inserts a value; add a format with `|`: `upper`, `lower`, `comma` (12,345), `compact` (12.3K), `int`, `fixed1`, `fixed2`. A missing value shows as `-`.

**Timer values** (firmware 1.16.30+, used by the Timer app): `{{timer}}` (time left, like 4:32), `{{timerSet}}`, `{{timerPct}}` (0-100 left), `{{timerState}}` (idle, running, paused, done) and `{{timerFlash}}` (1 and 0 in turn while done). The control page shows Timer controls when an app with the id `timer` is installed, and a running timer takes over the screen.

**Colors.** `accent`, `text` and `muted` follow the buyer's theme; `up` and `down` are their price colors; also `white`, `black`, `red`, `green`, `blue`, `yellow`, `orange`, `purple`, `pink`, `cyan`, `gray`, or a hex color like `#ff8800`. Colors can come from data too: `"color": "{{homeColor}}"`.

## For the owner: reviewing a pull request

1. Look at the **Check submission** run: it must be green. Download the `previews` artifact to see the screens.
2. Check the "Fetches data from" column: an app should only contact the service it says it uses.
3. On your ticker's control page, open **Store**, scroll to **Test a pull request**, enter the PR number and install it. Try it for a while.
4. Merge. **Publish catalog** rebuilds `index.json`; tickers see it within about 5 minutes.

To take something down, delete its folder in a new commit.

## Tools

`node tools/check.mjs` checks everything · `node tools/previews.mjs [dir]` renders PNG previews · `node tools/build-index.mjs` rebuilds `index.json`. `tools/engine.js` is a copy of the ticker's own renderer and `tools/appscreen.js` draws apps, so previews match the real screen.
