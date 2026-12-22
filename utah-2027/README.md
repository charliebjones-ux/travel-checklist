# Utah 2027 trip checklist

Shared list for two people: a to-do tab for before departure and a packing tab by category.

- `page.html`: the source. Edit this one.
- `build.sh`: wraps it into `index.html`, which GitHub Pages serves.
- `index.html`: generated. Outside Claude it only shows a link to the live list.

## Where the list lives

Items, ticks and names are in the live Claude artifact's own database, not in this repo, because this repo is public. Access is by invitation from the artifact's Share menu. Editors can change the list.

## Data

- `trip/main`: `people`, `leave` (YYYY-MM-DD)
- `groups/<id>`: `list` (`todo` or `pack`), `name`
- `items/<id>`: `g` (group id), `t` (text), and optionally `done`, `by`, `at`, `who`, `due`, `note`, `sug`

One document per item, so two people ticking different things never overwrite each other. If both change the same item, the last change wins.
