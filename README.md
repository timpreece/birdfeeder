# birdfeeder

**Play it:** https://timpreece.github.io/birdfeeder/

A cosy match-3 birdwatching game set in UK gardens. Match food tiles to fill your feeders, attract real British birds, and record every sighting in your Bird Journal.

## How to play

- Swap neighbouring tiles (tap one then the other, or swipe) to make lines of 3 or more.
- Matching a feeder's food fills it. When a feeder is nearly full, a bird lands to eat. Watch it through the binoculars.
- Keep matching a full feeder and the extra spills onto the ground, where ground-feeding birds come to eat.
- Each level asks you to bring a set number of birds to each feeder before you run out of moves.

## What's in it

- **Five locations**, one year (four seasons) each: London Terrace, Norfolk Cottage Garden, Celtic Rainforest, Somerset Orchard and the Scottish Glen. Each has its own scenery, and new locations unlock as you progress.
- **35 UK bird species**, each with its own drawing, favourite foods, seasons and field notes.
- **Bird Journal** with three tiers per species: Lifer (first sighting), Visitor and Resident.
- Seasonal boards, a sun that crosses the sky as you use moves, and real bird behaviour, such as small birds scattering when a Sparrowhawk, Nuthatch or Great Spotted Woodpecker arrives.

![All 35 birds](docs/bird-roster.png)

## Technical notes

- The whole game is one file, `index.html`: HTML, CSS and plain JavaScript, with Tailwind CSS loaded from a CDN.
- Progress (journal, Feather Tokens, unlocks) is saved in each player's browser using `localStorage`.
- **Options → Testing → Unlock all locations** opens every location for review.
- The food-flight animation can be switched off by setting `FOOD_FLIGHT = false` near the top of the script.
