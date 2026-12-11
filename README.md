# birdfeeder

**Play it:** https://timpreece.github.io/birdfeeder/

A cosy match-3 birdwatching game set in UK gardens. Match food tiles to fill your feeders, attract real British birds, and record every sighting in your Bird Journal.

## How to play

- Swap neighbouring tiles (tap one then the other, or swipe) to make lines of 3 or more.
- Matching a feeder's food fills it. When a feeder is nearly full, a bird lands to eat. Watch it through the binoculars.
- Keep matching a full feeder and the extra spills onto the ground, where ground-feeding birds come to eat.
- Each level asks you to bring a set number of birds to each feeder before you run out of moves.

## What's in it

- **Five locations**, one year (four seasons) each: London Terrace, Cley Cottage Garden, Dyfi Valley Woodland, Glastonbury Orchard and Aviemore Glen. Each has its own scenery, and new locations unlock as you progress.
- **35 UK bird species**, each with its own drawing, favourite foods, seasons and field notes.
- **Bird Journal** with three tiers per species: Lifer (first sighting), Visitor and Resident.
- Seasonal boards, a sun that crosses the sky as you use moves, and real bird behaviour, such as small birds scattering when a Sparrowhawk, Nuthatch or Great Spotted Woodpecker arrives.

![All 35 birds](docs/bird-roster.png)

## Technical notes

Plain HTML, CSS and JavaScript with no build step: GitHub Pages serves the files as they are.

```
index.html            page markup; loads the files below in order
css/base.css          reset and a few layout helpers (generated once from Tailwind)
css/styles.css        all the game's styles
js/bird-art.js        the bird drawings
js/settings.js        tile types, tuning numbers, switches and scenery blocks
js/regions/uk.js      UK edition: birds, locations, levels, map, store, wording
js/regions/us.js      US edition placeholder (UK content with US labels)
js/engine.js          region choice, game state and saving, the board, the HUD
js/garden.js          seasons, feeders, birds, the event bird, binoculars
js/play.js            matching, moves, hints, end screens, level set-up
js/tile-art.js        drawings of the eight board tiles and their colours
js/kit-art.js         drawings of every garden item (feeders, water, planting, ornaments)
js/kit.js             My Garden: what's in each slot, its perks, and placing it in the garden
js/screens.js         splash, menu, map, store and options
js/main.js            start-up
tests/check.py        smoke test (see tests/README.md)
```

- **Regions:** add `?region=us` to the address to load the US edition. Each region keeps its own save, and a new edition is a new file in `js/regions/`.
- **Store and My Garden:** items go on sale as you see more species and are bought with feathers. Each fills a garden spot (feeders, bird table, water, planting, ornament); swap them in My Garden. One setup applies everywhere.
- Progress (journal, Feather Tokens, unlocks, purchases) is saved in each player's browser using `localStorage`.
- **Options → Testing → Unlock all locations** opens every location for review.
- The food-flight animation can be switched off by setting `FOOD_FLIGHT = false` in `js/settings.js`.
