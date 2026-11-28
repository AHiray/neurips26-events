# Contributing

Thanks for helping keep this list useful. Every event lives in one file, [`events.json`](events.json), one event per line. You do not need to touch the page itself.

## Add an event

1. Open [`events.json`](events.json) and click the pencil icon. GitHub will fork the repo for you.
2. Copy an existing line for the same city and edit it. Keep the comma between lines and none after the last line.
3. Open a pull request. A check runs on it automatically; fix anything it reports.

## Fields

| Field | What to put | Example |
|---|---|---|
| `city` | `Sydney`, `Atlanta` or `Paris` | `"Sydney"` |
| `day` | Day of December, two digits, or `TBD` | `"08"` |
| `start`, `end` | Local time, 24-hour `HH:MM`; `""` if unknown | `"18:30"` |
| `title` | Event name as the organizer writes it | `"Robotics Founders Dinner"` |
| `host` | Organizer(s) | `"Acme AI, Foo Ventures"` |
| `venue` | Venue name or area | `"Barangaroo"` |
| `link` | Public `https://` page with the details | `"https://luma.com/abc123"` |
| `tags` | One or more from the list below | `["Dinner", "Networking"]` |
| `sources` | Where the listing came from; use `"C"` for your addition | `["C"]` |
| `note` | Short extra detail: invite only, sold out, waitlist | `"Invite only"` |

### Tags

| Value in JSON | Shown on the page as |
|---|---|
| `Official` | Official |
| `Happy Hour` | Happy hour |
| `Dinner` | Dinner |
| `Lunch` | Lunch |
| `Breakfast` | Breakfast |
| `Reception` | Reception |
| `Networking` | Networking |
| `Fireside` | Talk / panel |
| `Workshop` | Workshop |
| `Active` | Run / outdoors |
| `Booth` | Booth / 1:1 |

### Sources

`E` E14 Fund tracker · `G` NeurIPS attendee guide · `L` LinkedIn post · `U` compiler's own list · `C` community contribution

## Fix or remove an event

Edit or delete its line in `events.json` and say why in the pull request (for example, "cancelled per organizer's page").

## Check locally (optional)

```
node scripts/validate.js
```
