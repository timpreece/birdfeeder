/* Birdfeeder: UK region pack
   Birds, locations, levels, map, store and wording for the UK edition.
*/
'use strict';

/* #########################################################
   REGION PACK: UK
   Everything specific to the UK edition lives between here and
   'END OF REGION PACK': birds, locations, levels, map, store,
   wording. A new edition (e.g. the US) is a second block like this,
   registered in REGIONS below. The engine reads only REGION.
   ######################################################### */

// Each location has its own distant backdrop.
var LONDON_SKYLINE_SVG =
  '<svg viewBox="0 0 300 60" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' +
    '<g fill="currentColor">' +
      '<rect x="0" y="44" width="18" height="16"/><rect x="16" y="38" width="12" height="22"/>' +
      '<rect x="28" y="46" width="10" height="14"/>' +
      '<rect x="38" y="18" width="8" height="42"/><polygon points="37,18 42,7 47,18"/>' +             // clock tower
      '<rect x="46" y="40" width="40" height="20"/>' +                                                 // Parliament
      '<rect x="52" y="34" width="3" height="6"/><rect x="62" y="35" width="3" height="5"/><rect x="74" y="34" width="3" height="6"/>' +
      '<rect x="84" y="30" width="6" height="30"/>' +
      '<rect x="88" y="48" width="30" height="12"/>' +
      '<rect x="122" y="36" width="10" height="24"/><rect x="132" y="42" width="14" height="18"/>' +
      '<rect x="148" y="44" width="26" height="16"/><path d="M149 44 Q161 25 173 44 Z"/>' +       // St Paul's
      '<rect x="160" y="21" width="2.4" height="8"/>' +
      '<rect x="176" y="40" width="12" height="20"/>' +
      '<path d="M193 60 L193 30 Q200 12 207 30 L207 60 Z"/>' +                                          // the Gherkin
      '<rect x="209" y="34" width="11" height="26"/>' +
      '<polygon points="224,60 235,5 246,60"/>' +                                                       // the Shard
      '<rect x="246" y="42" width="10" height="18"/>' +
      '<path d="M257 60 L256 30 Q263 25 271 28 L269 60 Z"/>' +                                          // Walkie-Talkie
      '<rect x="271" y="40" width="14" height="20"/><rect x="285" y="46" width="15" height="14"/>' +
    '</g>' +
    '<circle cx="104" cy="31" r="16" fill="none" stroke="currentColor" stroke-width="2.2"/>' +       // the London Eye
    '<path d="M104 31 L97 60 M104 31 L111 60" stroke="currentColor" stroke-width="2"/>' +
  '</svg>';

// Distant backdrops for the other locations (matt silhouettes, drawn in the location's --city colour).
var NORFOLK_BACKDROP_SVG =
  '<svg viewBox="0 0 300 60" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g fill="currentColor">' +
    '<path d="M0 50 Q40 45 80 48 T160 46 T240 49 T300 46 V60 H0 Z"/>' +
    '<polygon points="63,60 66,30 74,30 77,60"/><path d="M65 30.5 Q70 24 75 30.5 Z"/>' +                       // windmill
    '<g stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M70 27 L54 12 M70 27 L86 12 M70 27 L54 42 M70 27 L86 42"/></g>' +
    '<circle cx="118" cy="44" r="7"/><circle cx="128" cy="41" r="8.5"/><circle cx="139" cy="45" r="6"/>' +
    '<rect x="184" y="27" width="12" height="33"/>' +                                                          // flint church tower
    '<path d="M184 27 h2.4 v-3 h2.4 v3 h2.4 v-3 h2.4 v3 h2.4 v-3 Z"/>' +
    '<rect x="196" y="40" width="28" height="20"/><polygon points="195,40 210,31 225,40"/>' +
    '<circle cx="258" cy="45" r="7"/><circle cx="268" cy="42" r="8"/>' +
  '</g></svg>';

var WALES_BACKDROP_SVG =
  '<svg viewBox="0 0 300 60" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g fill="currentColor">' +
    '<path opacity="0.55" d="M0 60 V30 Q30 8 70 26 Q100 40 130 20 Q160 4 200 24 Q240 42 270 18 Q288 10 300 16 V60 Z"/>' +
    '<path d="M0 60 V44 Q50 28 100 43 Q150 55 200 39 Q250 26 300 41 V60 Z"/>' +
    '<g><path d="M30 36 l4 -8 l4 8 Z"/><path d="M40 34 l4 -9 l4 9 Z"/><path d="M220 33 l4 -8 l4 8 Z"/><path d="M231 31 l4 -9 l4 9 Z"/><path d="M242 33 l4 -8 l4 8 Z"/></g>' +
  '</g></svg>';

var SOMERSET_BACKDROP_SVG =
  '<svg viewBox="0 0 300 60" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g fill="currentColor">' +
    '<path opacity="0.6" d="M0 60 V46 Q40 38 80 44 Q120 50 160 42 Q200 34 240 44 Q270 50 300 43 V60 Z"/>' +
    '<path d="M108 60 Q124 26 139 19 Q150 16 160 23 Q178 40 198 60 Z"/>' +                                   // Glastonbury Tor
    '<rect x="145.5" y="7" width="7" height="13"/><polygon points="145,7 149,3 153,7"/>' +
    '<circle cx="40" cy="49" r="6"/><circle cx="52" cy="50" r="5.5"/><circle cx="235" cy="49" r="6"/><circle cx="248" cy="50" r="5.5"/><circle cx="261" cy="49" r="6"/>' +
  '</g></svg>';

var GLEN_BACKDROP_SVG =
  '<svg viewBox="0 0 300 60" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g fill="currentColor">' +
    '<path opacity="0.6" d="M0 60 V34 L20 22 L34 30 L58 6 L80 26 L96 20 L120 36 L150 10 L172 28 L190 22 L214 38 L240 12 L262 30 L280 24 L300 32 V60 Z"/>' +
    '<path d="M0 60 V46 L30 38 L60 46 L95 34 L130 48 L170 40 L210 50 L250 38 L300 46 V60 Z"/>' +
  '</g></svg>';

// The five locations (design doc §6). Each spends one year (four seasons, one level each) in its garden.
// unlock: species seen (nothing is spent), and 'after' = the location whose year must be completed first.
// levels[].feeders: one food per feeder slot in play: 1 (the first level), 2, or 3 (the third is the bird table).
// scenery: SCENERY_BLOCKS names, back to front. backdropColour: tint of the distant backdrop (null = changes with the season).
// eventBirds: rare fly-overs, [{ id, weight }] (each bird has where: 'event'); higher weight = more often.
// Every location has the Sparrowhawk, plus its own rarer signature raptor.
var UK_LOCATIONS = [
  { id: 'london', name: 'London Terrace', fullName: 'The London Terrace', short: 'London', region: 'Urban South-East England',
    lon: -0.12, lat: 51.5, labelSide: 'left', backdrop: LONDON_SKYLINE_SVG, backdropColour: null,
    scenery: ['fence', 'brick-wall', 'patio', 'wheelie-bin'],
    desc: 'A tidy concrete patio hemmed in by timber fences, brick walls and a nearby bin.',
    birds: 'Sparrows, starlings, London\'s parakeets and the odd red kite',
    unlock: null,
    eventBirds: [{ id: 'sparrowhawk', weight: 4 }, { id: 'redkite', weight: 1 }],
    levels: [
      { season: 'spring', subtitle: 'Nesting Season', moves: 30, sunPeak: 22, feeders: ['seed'], targets: [3],
        weights: { seed: 16, worm: 10, peanut: 10, water: 10, apple: 10, berry: 10 } },
      { season: 'summer', subtitle: 'Hydration Phase', moves: 28, sunPeak: 16, feeders: ['nyjer', 'peanut'], targets: [2, 2],
        weights: { nyjer: 10, peanut: 10, seed: 10, worm: 10, water: 14, berry: 10 } },
      { season: 'autumn', subtitle: 'The Harvest', moves: 28, sunPeak: 26, feeders: ['peanut', 'worm'], targets: [2, 2],
        weights: { peanut: 10, worm: 10, seed: 10, water: 10, apple: 13.5, berry: 13.5 } },
      { season: 'winter', subtitle: 'The Deep Frost', moves: 24, sunPeak: 36, feeders: ['suet', 'seed'], targets: [2, 2],
        weights: { suet: 15, seed: 10, peanut: 10, water: 10, apple: 10, berry: 10 } }
    ] },
  { id: 'norfolk', name: 'Cley Cottage Garden', fullName: 'The Cley Cottage Garden', short: 'Cley', region: 'North Norfolk coast',
    lon: 1.05, lat: 52.95, labelSide: 'left', backdrop: NORFOLK_BACKDROP_SVG, backdropColour: '#c3cdb9',
    scenery: ['oak-canopy', 'lavender-hedge', 'lawn-broad', 'flint-wall'],
    desc: 'Broad lawns, lavender hedges and old flint walls, a stroll from the reedbeds of Cley Marshes.',
    birds: 'Dunnocks, greenfinches, chaffinches and marsh harriers',
    unlock: { species: 8, after: 'london' },
    eventBirds: [{ id: 'sparrowhawk', weight: 4 }, { id: 'marshharrier', weight: 1 }],
    levels: [
      { season: 'spring', subtitle: 'Nesting Season', moves: 26, sunPeak: 22, feeders: ['seed', 'worm', 'nyjer'], targets: [2, 2, 2],
        weights: { seed: 10, worm: 13.5, nyjer: 10, water: 10, apple: 10, berry: 10 } },
      { season: 'summer', subtitle: 'Hydration Phase', moves: 28, sunPeak: 16, feeders: ['nyjer', 'seed', 'worm'], targets: [2, 2, 2],
        weights: { nyjer: 10, seed: 10, worm: 10, peanut: 10, water: 14, berry: 10 } },
      { season: 'autumn', subtitle: 'The Harvest', moves: 28, sunPeak: 26, feeders: ['peanut', 'seed', 'worm'], targets: [2, 2, 2],
        weights: { peanut: 10, seed: 10, worm: 10, water: 10, apple: 13.5, berry: 13.5 } },
      { season: 'winter', subtitle: 'The Deep Frost', moves: 24, sunPeak: 36, feeders: ['suet', 'nyjer', 'seed'], targets: [2, 2, 2],
        weights: { suet: 15, nyjer: 10, seed: 10, water: 10, apple: 10, berry: 10 } }
    ] },
  { id: 'wales', name: 'Dyfi Valley Woodland', fullName: 'The Dyfi Valley Woodland', short: 'Dyfi Valley', region: 'Celtic rainforest, mid-Wales',
    lon: -3.95, lat: 52.55, labelSide: 'left', backdrop: WALES_BACKDROP_SVG, backdropColour: '#9fb8a3',
    scenery: ['hedge-fern', 'lawn-moss', 'ferns', 'stream', 'mossy-rocks', 'mossy-trunks'],
    desc: 'Damp sessile oakwood near Machynlleth, thick with ferns, lichens and tumbling streams: true Celtic rainforest.',
    birds: 'Nuthatches, goldcrests, treecreepers and the elusive goshawk',
    unlock: { species: 16, after: 'norfolk' },
    eventBirds: [{ id: 'sparrowhawk', weight: 4 }, { id: 'goshawk', weight: 1 }],
    levels: [
      { season: 'spring', subtitle: 'Nesting Season', moves: 26, sunPeak: 24, feeders: ['peanut', 'worm', 'seed'], targets: [2, 2, 2],
        weights: { peanut: 10, worm: 13.5, seed: 10, water: 12, suet: 10, berry: 10 } },
      { season: 'summer', subtitle: 'Hydration Phase', moves: 28, sunPeak: 18, feeders: ['seed', 'peanut', 'worm'], targets: [2, 2, 2],
        weights: { seed: 10, peanut: 10, worm: 10, water: 15, suet: 10, berry: 10 } },
      { season: 'autumn', subtitle: 'The Harvest', moves: 28, sunPeak: 28, feeders: ['suet', 'peanut', 'seed'], targets: [2, 2, 2],
        weights: { suet: 10, peanut: 10, seed: 10, water: 11, apple: 13.5, berry: 13.5 } },
      { season: 'winter', subtitle: 'The Deep Frost', moves: 24, sunPeak: 38, feeders: ['suet', 'nyjer', 'worm'], targets: [2, 2, 2],
        weights: { suet: 15, nyjer: 10, peanut: 10, water: 10, apple: 10, worm: 10 } }
    ] },
  { id: 'somerset', name: 'Glastonbury Orchard', fullName: 'The Glastonbury Orchard', short: 'Glastonbury', region: 'Somerset Levels',
    lon: -2.72, lat: 51.15, labelSide: 'left', backdrop: SOMERSET_BACKDROP_SVG, backdropColour: '#b8c4a6',
    scenery: ['orchard', 'lawn-meadow', 'mown-path', 'tall-grass', 'brambles'],
    desc: 'Mossy cider-apple trees and wild brambles on the edge of the Avalon Marshes.',
    birds: 'Yellowhammers, green woodpeckers, waxwings and peregrines',
    unlock: { species: 22, after: 'wales' },
    eventBirds: [{ id: 'sparrowhawk', weight: 4 }, { id: 'peregrine', weight: 1 }],
    levels: [
      { season: 'spring', subtitle: 'Nesting Season', moves: 26, sunPeak: 22, feeders: ['seed', 'worm', 'nyjer'], targets: [2, 2, 2],
        weights: { seed: 10, worm: 13.5, nyjer: 10, water: 10, apple: 11, berry: 10 } },
      { season: 'summer', subtitle: 'Hydration Phase', moves: 28, sunPeak: 16, feeders: ['nyjer', 'peanut', 'seed'], targets: [2, 2, 2],
        weights: { nyjer: 10, peanut: 10, seed: 10, water: 14, apple: 11, berry: 10 } },
      { season: 'autumn', subtitle: 'The Harvest', moves: 28, sunPeak: 26, feeders: ['suet', 'seed', 'worm'], targets: [2, 2, 2],
        weights: { suet: 10, seed: 10, worm: 10, water: 10, apple: 16, berry: 13.5 } },
      { season: 'winter', subtitle: 'The Deep Frost', moves: 24, sunPeak: 36, feeders: ['suet', 'peanut', 'seed'], targets: [2, 2, 2],
        weights: { suet: 15, peanut: 10, seed: 10, water: 10, apple: 14, berry: 10 } }
    ] },
  { id: 'glen', name: 'Aviemore Glen', fullName: 'The Aviemore Glen', short: 'Aviemore', region: 'Cairngorms, Highlands',
    lon: -3.83, lat: 57.19, labelSide: 'right', backdrop: GLEN_BACKDROP_SVG, backdropColour: '#b3b1c8',
    scenery: ['hedge-heather', 'lawn-moor', 'hide', 'granite'],
    desc: 'Heather, granite and a timber hide, close to the old Caledonian pinewoods of Abernethy.',
    birds: 'Crested tits, crossbills and the rare golden eagle',
    unlock: { species: 28, after: 'somerset' },
    eventBirds: [{ id: 'sparrowhawk', weight: 4 }, { id: 'goldeneagle', weight: 1 }],   // rare fly-overs that scatter the garden
    levels: [
      { season: 'spring', subtitle: 'Nesting Season', moves: 26, sunPeak: 26, feeders: ['seed', 'worm', 'peanut'], targets: [2, 2, 2],
        weights: { seed: 10, worm: 13.5, nyjer: 10, water: 10, peanut: 10, berry: 10 } },
      { season: 'summer', subtitle: 'Hydration Phase', moves: 28, sunPeak: 20, feeders: ['peanut', 'worm', 'seed'], targets: [2, 2, 2],
        weights: { peanut: 10, worm: 10, seed: 10, nyjer: 10, water: 14, berry: 10 } },
      { season: 'autumn', subtitle: 'The Harvest', moves: 28, sunPeak: 30, feeders: ['peanut', 'seed', 'nyjer'], targets: [2, 2, 2],
        weights: { peanut: 10, seed: 10, nyjer: 10, water: 10, apple: 13.5, berry: 13.5 } },
      { season: 'winter', subtitle: 'The Deep Frost', moves: 24, sunPeak: 40, feeders: ['seed', 'suet', 'nyjer'], targets: [2, 2, 2],
        weights: { nyjer: 10, suet: 15, seed: 10, water: 10, apple: 10, berry: 10 } }
    ] }
];

/* =========================================================
   BIRDS: the Year 1 London roster (design doc §4)
   where:   'feeder' = lands on a hanging tube, 'ground' = feeds from lawn piles
   foods:   what it will eat, favourite first
   appetite: bites before it is full (ground birds only come to a pile holding at least this much)
   ========================================================= */
var UK_BIRDS = {
  bluetit: {
    name: 'Blue Tit', latin: 'Cyanistes caeruleus', svg: BLUETIT_SVG, size: 1,
    where: 'feeder', foods: ['seed', 'peanut', 'suet'], seasons: ALL_SEASONS,
    appetite: 8, biteMs: 650, reward: 50, weight: 10,
    facts: [
      'A pair can need around 10,000 caterpillars to raise one brood, so they time nesting to the spring caterpillar peak.',
      'Light and acrobatic, they happily hang upside down to feed. Their blue cap also reflects ultraviolet light that other birds can see.'
    ]
  },
  greattit: {
    name: 'Great Tit', latin: 'Parus major', svg: GREATTIT_SVG, size: 1.05,
    where: 'feeder', foods: ['seed', 'peanut', 'suet'], seasons: ALL_SEASONS,
    appetite: 8, biteMs: 650, reward: 55, weight: 8,
    facts: [
      'The largest tit in the UK. Males have a broader black stripe down the belly than females.',
      'Its ringing two-note "tea-cher, tea-cher" song is one of the first to be heard as winter turns to spring.'
    ]
  },
  goldfinch: {
    name: 'Goldfinch', latin: 'Carduelis carduelis', svg: GOLDFINCH_SVG, size: 0.95,
    where: 'feeder', foods: ['nyjer', 'seed'], seasons: ALL_SEASONS,
    appetite: 8, biteMs: 650, reward: 60, weight: 7,
    facts: [
      'A group of goldfinches is called a "charm".',
      'Their fine, pointed beaks tease seeds out of thistles and teasels, which also makes nyjer feeders a favourite.'
    ]
  },
  robin: {
    name: 'European Robin', latin: 'Erithacus rubecula', svg: ROBIN_SVG, size: 1,
    where: 'feeder', foods: ['worm', 'suet'], seasons: ALL_SEASONS,
    appetite: 8, biteMs: 650, reward: 75, weight: 10,
    facts: [
      'Males and females look alike, both wearing the famous orange-red breast.',
      'Robins sing almost all year round, even in winter, to defend their territory, and often follow gardeners for worms turned up by digging.'
    ]
  },
  starling: {
    name: 'Starling', latin: 'Sturnus vulgaris', svg: STARLING_SVG, size: 1.05,
    where: 'feeder', foods: ['suet', 'worm'], seasons: ALL_SEASONS,
    appetite: 8, biteMs: 600, reward: 45, weight: 6,
    facts: [
      'Red-listed in the UK after large declines, yet winter roosts can still gather into swirling murmurations of thousands of birds.',
      'Brilliant mimics that copy other birds and everyday sounds, from car alarms to phone ringtones.'
    ]
  },
  longtailedtit: {
    name: 'Long-tailed Tit', latin: 'Aegithalos caudatus', svg: LONGTAILEDTIT_SVG, size: 0.95,
    where: 'feeder', foods: ['suet', 'peanut'], seasons: ['autumn', 'winter'],
    appetite: 8, biteMs: 600, reward: 70, weight: 7,
    facts: [
      'Its tail is longer than its body.',
      'Family flocks huddle together on a branch at night to survive cold winters. Their domed nests of moss and lichen are bound with spider silk and lined with hundreds of feathers.'
    ]
  },
  parakeet: {
    name: 'Ring-necked Parakeet', latin: 'Psittacula krameri', svg: PARAKEET_SVG, size: 1.2,
    where: 'feeder', foods: ['peanut', 'seed'], seasons: ALL_SEASONS,
    appetite: 8, biteMs: 650, reward: 90, weight: 4,
    facts: [
      'Native to Africa and South Asia, it has lived wild in south-east England since around the 1970s.',
      'The UK\'s only naturalised parrot. Winter roosts around London can hold thousands of birds.'
    ]
  },
  housesparrow: {
    name: 'House Sparrow', latin: 'Passer domesticus', svg: HOUSESPARROW_SVG, size: 1,
    where: 'ground', foods: ['seed', 'nyjer', 'peanut'], seasons: ALL_SEASONS,
    appetite: 5, biteMs: 800, reward: 30, weight: 10,
    facts: [
      'Red-listed in the UK after a steep decline since the 1970s, yet still one of the most-counted birds in the RSPB Big Garden Birdwatch.',
      'Sociable and chatty, they nest in loose colonies under roof tiles and in thick hedges.'
    ]
  },
  collareddove: {
    name: 'Collared Dove', latin: 'Streptopelia decaocto', svg: COLLAREDDOVE_SVG, size: 1.15,
    where: 'ground', foods: ['seed', 'nyjer'], seasons: ALL_SEASONS,
    appetite: 5, biteMs: 850, reward: 40, weight: 7,
    facts: [
      'It first nested in the UK in 1955, in Norfolk, after spreading right across Europe from the Balkans.',
      'Named for the thin black half-collar on the back of its neck. Its soft three-note coo is a classic sound of suburban gardens.'
    ]
  },
  woodpigeon: {
    name: 'Woodpigeon', latin: 'Columba palumbus', svg: WOODPIGEON_SVG, size: 1.3,
    where: 'ground', foods: ['peanut', 'seed'], seasons: ALL_SEASONS,
    appetite: 6, biteMs: 800, reward: 45, weight: 6,
    facts: [
      'The UK\'s largest and most common pigeon, easy to spot by the white patch on its neck.',
      'It takes off with a loud clatter of wings, and can breed in almost any month of the year.'
    ]
  },
  blackbird: {
    name: 'Blackbird', latin: 'Turdus merula', svg: BLACKBIRD_SVG, size: 1.1,
    where: 'ground', foods: ['apple', 'worm'], seasons: ALL_SEASONS,
    appetite: 5, biteMs: 800, reward: 50, weight: 10,
    facts: [
      'Only the male is black, with a golden-orange beak and eye-ring. Females are dark brown.',
      'Often stands still on lawns with its head tilted, watching and listening for worms.'
    ]
  },
  redwing: {
    name: 'Redwing', latin: 'Turdus iliacus', svg: REDWING_SVG, size: 1.05,
    where: 'ground', foods: ['apple'], seasons: ['winter'],
    appetite: 5, biteMs: 800, reward: 90, weight: 8,
    facts: [
      'A winter visitor, mostly from Scandinavia and Iceland, arriving in autumn to feast on berries and fallen fruit.',
      'The UK\'s smallest true thrush, named for the red-orange patch under its wings. Flocks migrate at night, calling thin "tseep" notes overhead.'
    ]
  },
  magpie: {
    name: 'Magpie', latin: 'Pica pica', svg: MAGPIE_SVG, size: 1.25,
    where: 'ground', foods: ['peanut', 'suet'], seasons: ALL_SEASONS,
    appetite: 6, biteMs: 800, reward: 60, weight: 5,
    facts: [
      'One of very few animals shown to recognise itself in a mirror.',
      'Its "black and white" feathers shimmer blue, green and purple in sunlight.'
    ]
  }
};

// ---- The rest of the 35-bird matrix (design doc §4) ----
function addBird(key, def) { UK_BIRDS[key] = def; }

addBird('chaffinch', { name: 'Chaffinch', latin: 'Fringilla coelebs', svg: CHAFFINCH_SVG, size: 1,
  where: 'ground', foods: ['seed', 'nyjer'], seasons: ALL_SEASONS, appetite: 5, biteMs: 800, reward: 55, weight: 10,
  facts: ['One of the UK\'s most widespread birds. Males wear a blue-grey cap and pinkish breast; females are a softer brown.',
          'Its cheerful song ends with a flourish, and chaffinches in different areas sing slightly different local dialects.'] });
addBird('dunnock', { name: 'Dunnock', latin: 'Prunella modularis', svg: DUNNOCK_SVG, size: 0.95,
  where: 'ground', foods: ['worm', 'nyjer'], seasons: ALL_SEASONS, appetite: 5, biteMs: 800, reward: 60, weight: 9,
  facts: ['Often mistaken for a sparrow, but its fine, thin beak marks it out as an insect-eater.',
          'Shy and mouse-like, it shuffles along the edges of borders, and its private life is famously complicated: a female may pair with two males at once.'] });
addBird('coaltit', { name: 'Coal Tit', latin: 'Periparus ater', svg: COALTIT_SVG, size: 0.9,
  where: 'feeder', foods: ['seed', 'peanut'], seasons: ALL_SEASONS, appetite: 8, biteMs: 600, reward: 65, weight: 8,
  facts: ['The smallest of the UK\'s tits, recognisable by the white patch on the back of its black head.',
          'It often grabs a seed and flies off to hide it, storing food to eat later.'] });
addBird('greenfinch', { name: 'Greenfinch', latin: 'Chloris chloris', svg: GREENFINCH_SVG, size: 1,
  where: 'feeder', foods: ['seed', 'nyjer'], seasons: ALL_SEASONS, appetite: 8, biteMs: 650, reward: 75, weight: 8,
  facts: ['Red-listed in the UK after a disease called trichomonosis, spread at dirty feeders and bird baths, caused a steep decline. Clean feeders help.',
          'Look for the flashes of yellow in its wings and tail, and listen for its wheezy "dzweee" call.'] });
addBird('woodpecker', { name: 'Great Spotted Woodpecker', latin: 'Dendrocopos major', svg: WOODPECKER_SVG, size: 1.15, scatters: true,
  where: 'feeder', foods: ['suet', 'peanut'], seasons: ALL_SEASONS, appetite: 8, biteMs: 650, reward: 85, weight: 7,
  facts: ['In spring it drums rapidly on branches to claim its territory instead of singing.',
          'Males have a red patch on the back of the head, and youngsters have an all-red crown.'] });
addBird('jay', { name: 'Jay', latin: 'Garrulus glandarius', svg: JAY_SVG, size: 1.25,
  where: 'ground', foods: ['peanut'], seasons: ['autumn'], appetite: 6, biteMs: 750, reward: 90, weight: 8,
  facts: ['A colourful member of the crow family, famous for the electric-blue feathers on its wings.',
          'In autumn a single jay can bury thousands of acorns to eat in winter, and the forgotten ones grow into new oak trees.'] });
addBird('songthrush', { name: 'Song Thrush', latin: 'Turdus philomelos', svg: SONGTHRUSH_SVG, size: 1.05,
  where: 'ground', foods: ['worm', 'apple'], seasons: ALL_SEASONS, appetite: 5, biteMs: 800, reward: 70, weight: 8,
  facts: ['Famous for smashing snail shells on a favourite stone, known as an "anvil".',
          'It sings each phrase of its song two or three times over.'] });
addBird('nuthatch', { name: 'Nuthatch', latin: 'Sitta europaea', svg: NUTHATCH_SVG, size: 1, scatters: true,
  where: 'feeder', foods: ['seed', 'peanut'], seasons: ALL_SEASONS, appetite: 8, biteMs: 650, reward: 80, weight: 9,
  facts: ['The only UK bird that regularly climbs down tree trunks headfirst.',
          'It plasters mud around the entrance of its nest hole to make the opening just the right size.'] });
addBird('wren', { name: 'Wren', latin: 'Troglodytes troglodytes', svg: WREN_SVG, size: 0.8,
  where: 'ground', foods: ['worm'], seasons: ALL_SEASONS, appetite: 5, biteMs: 700, reward: 70, weight: 8,
  facts: ['One of the UK\'s commonest birds, and one of the loudest for its size.',
          'In cold winters, many wrens squeeze into a single roosting spot to keep warm.'] });
addBird('goldcrest', { name: 'Goldcrest', latin: 'Regulus regulus', svg: GOLDCREST_SVG, size: 0.75,
  where: 'feeder', foods: ['suet', 'worm'], seasons: ['winter'], appetite: 8, biteMs: 550, reward: 110, weight: 8,
  facts: ['The UK\'s smallest bird, weighing about the same as a 20p coin.',
          'Named for the golden stripe on its crown, which males can raise into a fiery orange crest.'] });
addBird('bullfinch', { name: 'Bullfinch', latin: 'Pyrrhula pyrrhula', svg: BULLFINCH_SVG, size: 1,
  where: 'feeder', foods: ['seed', 'nyjer'], seasons: ['spring', 'autumn'], appetite: 8, biteMs: 650, reward: 100, weight: 7,
  facts: ['Males have a rosy-pink breast and black cap, and pairs often stay together all year.',
          'They feed on the buds of fruit trees in spring, which once made them unpopular with orchard growers.'] });
addBird('siskin', { name: 'Siskin', latin: 'Spinus spinus', svg: SISKIN_SVG, size: 0.9,
  where: 'feeder', foods: ['nyjer', 'seed'], seasons: ['winter'], appetite: 8, biteMs: 600, reward: 105, weight: 9,
  facts: ['A small, streaky yellow-green finch that often hangs upside down to feed, like a tit.',
          'Siskins turn up in gardens in late winter, when the seeds of their favourite conifers run low.'] });
addBird('treecreeper', { name: 'Treecreeper', latin: 'Certhia familiaris', svg: TREECREEPER_SVG, size: 0.85,
  where: 'feeder', foods: ['suet'], seasons: ALL_SEASONS, appetite: 8, biteMs: 600, reward: 105, weight: 6,
  facts: ['It spirals up tree trunks like a mouse, probing the bark with its thin, curved beak, then flies down to the next tree.',
          'Its stiff tail feathers act as a prop while it climbs, much like a woodpecker\'s.'] });
addBird('blackcap', { name: 'Blackcap', latin: 'Sylvia atricapilla', svg: BLACKCAP_SVG, size: 0.95,
  where: 'feeder', foods: ['suet'], seasons: ['winter'], appetite: 8, biteMs: 650, reward: 110, weight: 8,
  facts: ['Males wear a neat black cap; females and youngsters have a chestnut-brown one.',
          'Many of the blackcaps seen in UK gardens in winter come from central Europe, a migration habit that has grown in recent decades.'] });
addBird('fieldfare', { name: 'Fieldfare', latin: 'Turdus pilaris', svg: FIELDFARE_SVG, size: 1.15,
  where: 'ground', foods: ['apple'], seasons: ['winter'], appetite: 5, biteMs: 800, reward: 110, weight: 9,
  facts: ['A big, colourful thrush that arrives from Scandinavia in autumn, often in noisy flocks with redwings.',
          'Its harsh "chack-chack" call is a classic sound of winter fields and hedgerows.'] });
addBird('mistlethrush', { name: 'Mistle Thrush', latin: 'Turdus viscivorus', svg: MISTLETHRUSH_SVG, size: 1.15,
  where: 'ground', foods: ['apple', 'worm'], seasons: ALL_SEASONS, appetite: 6, biteMs: 800, reward: 100, weight: 6,
  facts: ['Bigger and greyer than a song thrush, with bold round spots on its breast.',
          'Its old country name, "stormcock", comes from its habit of singing from treetops in wild, windy weather.'] });
addBird('piedwagtail', { name: 'Pied Wagtail', latin: 'Motacilla alba yarrellii', svg: PIEDWAGTAIL_SVG, size: 0.95,
  where: 'ground', foods: ['worm'], seasons: ALL_SEASONS, appetite: 5, biteMs: 700, reward: 85, weight: 7,
  facts: ['It constantly wags its long tail as it dashes after insects across lawns, car parks and patios.',
          'In winter, hundreds can roost together in town centres, where it\'s a little warmer.'] });
addBird('sparrowhawk', { name: 'Sparrowhawk', latin: 'Accipiter nisus', svg: SPARROWHAWK_SVG, size: 1.3, scatters: true,
  where: 'event', foods: [], seasons: ALL_SEASONS, appetite: 0, biteMs: 0, reward: 200, weight: 0,
  facts: ['A bird-eating hawk that ambushes small birds with fast, low flights along hedges and fences.',
          'Females are much bigger than males, so a pair can hunt different-sized prey.'] });
addBird('brambling', { name: 'Brambling', latin: 'Fringilla montifringilla', svg: BRAMBLING_SVG, size: 1,
  where: 'ground', foods: ['seed'], seasons: ['winter'], appetite: 5, biteMs: 750, reward: 130, weight: 8,
  facts: ['A close cousin of the chaffinch that breeds in northern forests and visits the UK in winter.',
          'Numbers vary hugely from year to year, depending on how many beech nuts there are in Europe.'] });
addBird('waxwing', { name: 'Bohemian Waxwing', latin: 'Bombycilla garrulus', svg: WAXWING_SVG, size: 1.05,
  where: 'ground', foods: ['apple'], seasons: ['winter'], appetite: 6, biteMs: 600, reward: 150, weight: 6,
  facts: ['In "irruption" years, flocks fly in from Scandinavia and Russia and turn up wherever there are berries, even in supermarket car parks.',
          'Named for the red, waxy-looking tips on its wing feathers.'] });
addBird('marshtit', { name: 'Marsh Tit', latin: 'Poecile palustris', svg: MARSHTIT_SVG, size: 0.9,
  where: 'feeder', foods: ['seed', 'peanut'], seasons: ALL_SEASONS, appetite: 8, biteMs: 600, reward: 130, weight: 6,
  facts: ['Despite its name, it lives in damp broadleaf woodland rather than marshes.',
          'It looks almost identical to the willow tit; the safest clue is its sneezing "pitchoo" call.'] });
addBird('treesparrow', { name: 'Tree Sparrow', latin: 'Passer montanus', svg: SPARROW_SVG, size: 1,
  where: 'ground', foods: ['nyjer', 'seed'], seasons: ALL_SEASONS, appetite: 5, biteMs: 800, reward: 140, weight: 9,
  facts: ['Unlike the house sparrow, males and females look alike: a chestnut cap and a black spot on a white cheek.',
          'Red-listed after a dramatic decline on farmland since the 1970s.'] });

// Added Dec 2026: four more for Somerset, four more for the Glen.
addBird('yellowhammer', { name: 'Yellowhammer', latin: 'Emberiza citrinella', svg: YELLOWHAMMER_SVG, size: 1,
  where: 'ground', foods: ['seed'], seasons: ALL_SEASONS, appetite: 5, biteMs: 800, reward: 120, weight: 7,
  facts: ['Its song is often remembered as "a little bit of bread and no cheese".',
          'A farmland bird that has declined steeply and is now red-listed in the UK.'] });
addBird('greenwoodpecker', { name: 'Green Woodpecker', latin: 'Picus viridis', svg: GREENWOODPECKER_SVG, size: 1.25,
  where: 'ground', foods: ['worm', 'apple'], seasons: ALL_SEASONS, appetite: 6, biteMs: 850, reward: 130, weight: 5,
  facts: ['Spends much of its time on the ground, licking up ants with a tongue around 10 cm long.',
          'Its loud, laughing call gives it the old country name "yaffle".'] });
addBird('reedbunting', { name: 'Reed Bunting', latin: 'Emberiza schoeniclus', svg: REEDBUNTING_SVG, size: 0.95,
  where: 'feeder', foods: ['seed'], seasons: ['autumn', 'winter'], appetite: 7, biteMs: 700, reward: 130, weight: 6,
  facts: ['By spring the male\'s worn feather tips reveal a black head and bib with a white collar and moustache.',
          'A bird of reedbeds and wet fields that comes into gardens for seed in autumn and winter.'] });
addBird('flycatcher', { name: 'Spotted Flycatcher', latin: 'Muscicapa striata', svg: FLYCATCHER_SVG, size: 0.95,
  where: 'ground', foods: ['worm'], seasons: ['spring', 'summer'], appetite: 5, biteMs: 650, reward: 160, weight: 4,
  facts: ['One of the last summer migrants to arrive, often not until late May, after wintering in Africa.',
          'Darts out from a perch to snatch flying insects, then often returns to the same spot.'] });
addBird('crestedtit', { name: 'Crested Tit', latin: 'Lophophanes cristatus', svg: CRESTEDTIT_SVG, size: 0.85,
  where: 'feeder', foods: ['peanut', 'suet'], seasons: ALL_SEASONS, appetite: 8, biteMs: 600, reward: 150, weight: 5,
  facts: ['In the UK it lives only in the old Caledonian pine forests of the Scottish Highlands.',
          'Digs its own nest hole in soft, rotten pine stumps.'] });
addBird('crossbill', { name: 'Scottish Crossbill', latin: 'Loxia scotica', svg: CROSSBILL_SVG, size: 1.05,
  where: 'feeder', foods: ['seed'], seasons: ALL_SEASONS, appetite: 7, biteMs: 700, reward: 160, weight: 5,
  facts: ['Britain\'s only endemic bird: it breeds nowhere else in the world.',
          'The crossed tips of its bill prise apart pine cone scales to reach the seeds inside.'] });
addBird('redpoll', { name: 'Lesser Redpoll', latin: 'Acanthis cabaret', svg: REDPOLL_SVG, size: 0.85,
  where: 'feeder', foods: ['nyjer', 'seed'], seasons: ['autumn', 'winter'], appetite: 8, biteMs: 600, reward: 120, weight: 6,
  facts: ['A tiny streaky finch with a red forehead that often feeds upside down in birch trees.',
          'In winter it often flocks with siskins, feeding on birch and alder seeds.'] });
addBird('goldeneagle', { name: 'Golden Eagle', latin: 'Aquila chrysaetos', svg: GOLDENEAGLE_SVG, size: 1.6, scatters: true,
  where: 'event', foods: [], seasons: ALL_SEASONS, appetite: 0, biteMs: 0, reward: 500, weight: 0,
  facts: ['Its wingspan can reach well over two metres.',
          'Most of the UK\'s golden eagles nest in the Scottish Highlands and islands.'] });

// Added Dec 2026: a signature raptor for each location (the Sparrowhawk visits them all).
addBird('redkite', { name: 'Red Kite', latin: 'Milvus milvus', svg: REDKITE_SVG, size: 1.5, scatters: true,
  where: 'event', foods: [], seasons: ALL_SEASONS, appetite: 0, biteMs: 0, reward: 350, weight: 0,
  facts: ['Once reduced to a handful of pairs in mid-Wales, it has made a remarkable comeback since reintroductions began in 1989.',
          'Mostly a scavenger: it soars on long, angled wings and steers with its deeply forked tail.'] });
addBird('marshharrier', { name: 'Marsh Harrier', latin: 'Circus aeruginosus', svg: MARSHHARRIER_SVG, size: 1.45, scatters: true,
  where: 'event', foods: [], seasons: ALL_SEASONS, appetite: 0, biteMs: 0, reward: 350, weight: 0,
  facts: ['Britain was down to a single nesting pair in 1971; East Anglia\'s reedbeds are now its stronghold.',
          'Hunts by quartering low over reeds and marshes, wings held in a shallow V.'] });
addBird('goshawk', { name: 'Goshawk', latin: 'Accipiter gentilis', svg: GOSHAWK_SVG, size: 1.45, scatters: true,
  where: 'event', foods: [], seasons: ALL_SEASONS, appetite: 0, biteMs: 0, reward: 350, weight: 0,
  facts: ['A powerful forest hawk, much bigger than the similar-looking sparrowhawk.',
          'Very secretive: its rolling display flights above the canopy in late winter are often the best chance to see one.'] });
addBird('peregrine', { name: 'Peregrine Falcon', latin: 'Falco peregrinus', svg: PEREGRINE_SVG, size: 1.35, scatters: true,
  where: 'event', foods: [], seasons: ALL_SEASONS, appetite: 0, biteMs: 0, reward: 350, weight: 0,
  facts: ['In a hunting dive, or stoop, it can top 300 km/h, faster than any other animal.',
          'As well as sea cliffs and gorges, it now nests on cathedrals and tall city buildings.'] });

// Where each species can turn up.
var UK_BIRD_LOCATIONS = {
  housesparrow: ['london', 'norfolk', 'somerset'],
  bluetit: ['london', 'norfolk', 'wales', 'somerset', 'glen'],
  starling: ['london', 'norfolk', 'somerset'],
  woodpigeon: ['london', 'norfolk', 'wales', 'somerset'],
  blackbird: ['london', 'norfolk', 'wales', 'somerset', 'glen'],
  goldfinch: ['london', 'norfolk', 'somerset'],
  greattit: ['london', 'norfolk', 'wales', 'somerset', 'glen'],
  robin: ['london', 'norfolk', 'wales', 'somerset', 'glen'],
  longtailedtit: ['london', 'norfolk', 'wales', 'somerset'],
  magpie: ['london', 'norfolk', 'somerset', 'glen'],
  chaffinch: ['norfolk', 'wales', 'somerset', 'glen'],
  dunnock: ['norfolk', 'wales', 'somerset'],
  collareddove: ['london', 'norfolk', 'somerset'],
  coaltit: ['wales', 'glen'],
  greenfinch: ['norfolk', 'somerset'],
  woodpecker: ['norfolk', 'wales'],
  jay: ['norfolk', 'wales', 'somerset', 'glen'],
  songthrush: ['norfolk', 'wales', 'somerset'],
  nuthatch: ['wales'],
  wren: ['norfolk', 'wales', 'glen'],
  goldcrest: ['wales', 'glen'],
  bullfinch: ['norfolk', 'somerset'],
  siskin: ['wales', 'glen'],
  treecreeper: ['wales'],
  blackcap: ['norfolk', 'somerset'],
  redwing: ['london', 'somerset', 'glen'],
  fieldfare: ['somerset', 'glen'],
  mistlethrush: ['somerset', 'glen'],
  piedwagtail: ['london', 'norfolk', 'glen'],
  sparrowhawk: ['london', 'norfolk', 'wales', 'somerset', 'glen'],
  brambling: ['glen'],
  waxwing: ['somerset', 'glen'],
  marshtit: ['wales'],
  treesparrow: ['glen'],
  parakeet: ['london'],
  yellowhammer: ['somerset'],
  greenwoodpecker: ['somerset'],
  reedbunting: ['somerset'],
  flycatcher: ['somerset'],
  crestedtit: ['glen'],
  crossbill: ['glen'],
  redpoll: ['glen'],
  goldeneagle: ['glen'],
  redkite: ['london'],
  marshharrier: ['norfolk'],
  goshawk: ['wales'],
  peregrine: ['somerset']
};

// Journal order follows the design doc's 35-bird table, then the eight added later.
var UK_BIRD_ORDER = ['housesparrow', 'bluetit', 'starling', 'woodpigeon', 'blackbird', 'goldfinch', 'greattit', 'robin',
                  'longtailedtit', 'magpie', 'chaffinch', 'dunnock', 'collareddove', 'coaltit', 'greenfinch', 'woodpecker',
                  'jay', 'songthrush', 'nuthatch', 'wren', 'goldcrest', 'bullfinch', 'siskin', 'treecreeper', 'blackcap',
                  'redwing', 'fieldfare', 'mistlethrush', 'piedwagtail', 'sparrowhawk', 'brambling', 'waxwing', 'marshtit',
                  'treesparrow', 'parakeet',
                  'yellowhammer', 'greenwoodpecker', 'reedbunting', 'flycatcher', 'crestedtit', 'crossbill', 'redpoll', 'goldeneagle',
                  'redkite', 'marshharrier', 'goshawk', 'peregrine'];

// Simplified coastlines as [longitude, latitude] points, clockwise.
var UK_COAST_GB = [
  [-3.37,58.67],[-3.02,58.64],[-3.09,58.44],[-3.65,58.12],[-3.77,57.86],[-4.22,57.48],[-3.87,57.59],[-3.28,57.72],
  [-2.0,57.69],[-1.78,57.5],[-2.08,57.15],[-2.2,56.96],[-2.46,56.71],[-2.75,56.46],[-2.58,56.28],[-3.2,56.05],
  [-2.5,56.0],[-2.0,55.77],[-1.71,55.6],[-1.42,55.02],[-1.2,54.69],[-0.61,54.49],[-0.08,54.12],[0.11,53.58],
  [0.34,53.14],[0.2,52.85],[0.49,52.94],[1.3,52.93],[1.75,52.48],[1.35,51.96],[0.95,51.6],[0.5,51.47],
  [1.45,51.38],[1.32,51.13],[0.98,50.91],[0.25,50.73],[-0.79,50.72],[-1.4,50.82],[-1.88,50.71],[-2.45,50.52],
  [-2.95,50.72],[-3.4,50.61],[-3.64,50.22],[-4.14,50.36],[-5.2,49.96],[-5.71,50.07],[-5.48,50.21],[-5.08,50.41],
  [-4.53,51.02],[-4.12,51.21],[-3.47,51.2],[-2.98,51.35],[-2.67,51.64],[-3.17,51.46],[-3.95,51.6],[-4.32,51.57],
  [-4.7,51.67],[-4.94,51.6],[-5.3,51.9],[-5.0,52.0],[-4.67,52.1],[-4.08,52.41],[-4.05,52.72],[-4.41,52.89],
  [-4.77,52.8],[-4.55,52.95],[-4.28,53.14],[-4.63,53.31],[-4.35,53.41],[-3.83,53.33],[-3.49,53.32],[-3.1,53.3],
  [-3.05,53.42],[-3.0,53.65],[-3.05,53.82],[-2.85,54.07],[-3.23,54.11],[-3.64,54.49],[-3.57,54.64],[-3.2,54.92],
  [-4.05,54.83],[-4.4,54.68],[-4.86,54.63],[-5.16,55.0],[-4.86,55.24],[-4.63,55.46],[-4.87,55.8],[-4.7,55.95],
  [-5.3,55.9],[-5.8,55.3],[-5.7,55.6],[-5.5,56.0],[-5.47,56.41],[-6.23,56.73],[-5.83,57.0],[-5.72,57.28],
  [-5.83,57.43],[-5.7,57.73],[-5.16,57.9],[-5.25,58.15],[-5.0,58.62],[-4.75,58.57],[-3.52,58.6]
];
var UK_COAST_ISLANDS = [
  [[-6.2,58.5],[-6.15,58.2],[-6.6,57.9],[-7.0,57.7],[-7.1,57.75],[-7.05,58.0],[-6.9,58.25],[-6.5,58.52]],       // Lewis & Harris
  [[-7.2,57.65],[-7.25,57.1],[-7.45,57.02],[-7.5,57.6]],                                                        // Uists
  [[-5.95,57.65],[-6.4,57.55],[-6.7,57.45],[-6.25,57.2],[-5.8,57.15],[-5.65,57.27]],                            // Skye
  [[-5.7,56.57],[-6.3,56.55],[-6.35,56.3],[-5.75,56.35]],                                                       // Mull
  [[-6.1,55.92],[-6.45,55.85],[-6.3,55.6],[-6.05,55.65]],                                                       // Islay
  [[-3.4,59.1],[-2.9,59.15],[-2.75,58.95],[-3.2,58.9]],                                                         // Orkney
  [[-4.35,54.42],[-4.8,54.12],[-4.65,54.06],[-4.33,54.25]],                                                     // Isle of Man
  [[-1.55,50.71],[-1.1,50.75],[-1.15,50.6],[-1.3,50.58]]                                                        // Isle of Wight
];
var UK_COAST_IRELAND = [
  [-7.37,55.38],[-7.55,55.2],[-8.3,55.15],[-8.6,54.65],[-8.5,54.3],[-10.0,54.2],[-10.1,53.95],[-9.6,53.8],
  [-10.2,53.4],[-9.05,53.27],[-9.93,52.56],[-9.95,52.4],[-10.45,52.13],[-9.8,51.45],[-8.5,51.7],[-7.1,52.15],
  [-6.36,52.17],[-6.0,52.98],[-6.15,53.35],[-6.35,53.98],[-6.1,54.05],[-5.55,54.35],[-5.45,54.55],[-5.85,54.65],
  [-5.8,54.85],[-6.06,55.2],[-6.65,55.2],[-7.0,55.15]
];
// Northern Ireland (coast plus the land border), drawn over Ireland in the UK colour.
var UK_COAST_NI = [
  [-6.15,55.22],[-6.65,55.2],[-7.0,55.15],[-7.3,55.0],[-7.5,54.8],[-8.0,54.6],[-8.15,54.45],[-7.6,54.15],
  [-7.0,54.3],[-6.6,54.05],[-6.27,54.1],[-6.0,54.06],[-5.55,54.35],[-5.45,54.55],[-5.85,54.65],[-5.8,54.85],[-6.06,55.2]
];

/* ---- Store catalogue (design doc §7). Prices shown; buying is not wired up yet. ---- */
function gearSvg(inner) {
  return '<svg viewBox="0 0 64 64" aria-hidden="true"><g fill="currentColor" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">' + inner + '</g></svg>';
}
// The Store. Every item fills one garden slot (stage 3: My Garden):
//   slot 'feeder' (a hanging feeder), 'table' (the bird table), 'water', 'planting', 'ornament'.
// unlock.species: how many species you must have seen before it appears for sale.
// perk: what it does once placed (applied in My Garden). Ornaments are for looks only.
var UK_STORE_ITEMS = [
  // ---- Feeders ----
  { id: 'tubefeeder', section: 'feeders', slot: 'feeder', name: 'Polycarbonate Tube Feeder', price: 500, unlock: { species: 6 },
    effect: 'Birds arrive at 6/10 full, not 8/10',
    desc: 'A clear tube birds spot from afar: they start arriving when it\'s 6/10 full instead of 8/10.',
    perk: { arriveAt: 6 },
    svg: gearSvg('<circle cx="32" cy="6" r="3" fill="none" stroke-width="2"/><path d="M21 17 Q32 6 43 17 Z" stroke-width="0"/><rect x="25" y="17" width="14" height="35" rx="2" stroke-width="0"/><rect x="16" y="43" width="32" height="2.6" rx="1.3" stroke-width="0"/><path d="M20 52 H44 L41 57 H23 Z" stroke-width="0"/>') },
  { id: 'birdtable', section: 'feeders', slot: 'table', name: 'Rustic Wooden Bird Table', price: 250, unlock: { species: 8 },
    effect: 'Holds 15 before spilling, not 10',
    desc: 'A deeper tray for thrushes and pigeons: it holds 15 before anything spills, not 10.',
    perk: { capacity: 15 },
    svg: gearSvg('<path d="M11 23 L32 10 L53 23 Z" stroke-width="0"/><rect x="16" y="23" width="3" height="9" stroke-width="0"/><rect x="45" y="23" width="3" height="9" stroke-width="0"/><rect x="11" y="32" width="42" height="4.5" rx="1.5" stroke-width="0"/><rect x="30" y="36" width="4" height="20" stroke-width="0"/><rect x="21" y="55" width="22" height="3.5" rx="1.7" stroke-width="0"/>') },
  { id: 'nyjerfeeder', section: 'feeders', slot: 'feeder', name: 'Micro-Port Nyjer Feeder', price: 1200, unlock: { species: 12 },
    effect: '+15% Nyjer tiles while it holds nyjer',
    desc: 'A fine mesh tube for goldfinches and siskins: 15% more Nyjer tiles while it holds nyjer.',
    perk: { moreTiles: 'nyjer', by: 0.15 },
    svg: gearSvg('<circle cx="32" cy="6" r="3" fill="none" stroke-width="2"/><path d="M21 17 Q32 6 43 17 Z" stroke-width="0"/><rect x="24" y="17" width="16" height="35" rx="2" fill="none" stroke-width="2.6"/><path d="M24 23 H40 M24 29 H40 M24 35 H40 M24 41 H40 M24 47 H40 M28.5 17 V52 M32 17 V52 M35.5 17 V52" stroke-width="1.3" fill="none"/><path d="M20 52 H44 L41 57 H23 Z" stroke-width="0"/>') },
  { id: 'suetcage', section: 'feeders', slot: 'feeder', name: 'Heavy-Duty Steel Mesh Cage', price: 2000, unlock: { species: 18 },
    effect: '+25% feathers at it while it holds suet balls',
    desc: 'A sturdy cage for suet balls that keeps big birds out: everything feeding at it earns 25% more feathers.',
    perk: { moreFeathers: 0.25, food: 'suet' },
    svg: gearSvg('<path d="M32 3 V12" stroke-width="2.2" fill="none"/><rect x="16" y="12" width="32" height="5" rx="1.5" stroke-width="0"/><rect x="17.5" y="17" width="29" height="33" fill="none" stroke-width="2.6"/><path d="M17.5 25 H46.5 M17.5 33.5 H46.5 M17.5 42 H46.5 M24.8 17 V50 M32 17 V50 M39.2 17 V50" stroke-width="1.6" fill="none"/><rect x="16" y="50" width="32" height="5" rx="1.5" stroke-width="0"/>') },

  // ---- Optics (the binocular view when a bird lands) ----
  { id: 'binoculars2', section: 'optics', slot: 'optics', name: 'Roof-Prism 10×42 Binoculars', price: 1500, unlock: { species: 10 },
    effect: 'A closer look: birds appear bigger in view',
    desc: 'Rubber-armoured, waterproof and bright: the binocular view zooms in further on every bird.',
    perk: { zoom: 2.85, tint: '#17241b' },
    svg: gearSvg('<rect x="8" y="22" width="18" height="30" rx="6" stroke-width="0"/><rect x="38" y="22" width="18" height="30" rx="6" stroke-width="0"/><rect x="24" y="28" width="16" height="8" rx="3" stroke-width="0"/>') },
  { id: 'scope', section: 'optics', slot: 'optics', name: 'Spotting Scope', price: 3500, unlock: { species: 20 },
    effect: 'One large round view; birds appear much bigger',
    desc: 'A birder\'s scope on a tripod: one big round view that brings every bird right up close.',
    perk: { zoom: 3.4, view: 'scope', tint: '#121614' },
    svg: gearSvg('<rect x="10" y="16" width="38" height="12" rx="4" stroke-width="0"/><rect x="44" y="18" width="10" height="8" rx="2" stroke-width="0"/><path d="M28 28 L18 58 M28 28 L28 58 M28 28 L38 58" stroke-width="2.4" fill="none"/>') },

  // ---- Birder's clothing (never shown in the garden; each helps in its own seasons) ----
  { id: 'cap', section: 'clothing', slot: 'cap', name: 'Green Birder\'s Cap', price: 4000, unlock: { species: 12 },
    effect: 'Spring and summer: rarer birds come 50% more often, +10% feathers',
    desc: 'A proper peaked field cap in hedge-green. Keeps the sun out of your eyes, and somehow the rarities seem to like it.',
    perk: { seasons: ['spring', 'summer'], rare: 0.5, moreFeathers: 0.10 },
    svg: gearSvg('<path d="M12 34 Q12 14 32 14 Q52 14 52 34 Z" stroke-width="0"/><path d="M8 34 H58 Q60 40 52 40 H14 Q6 40 8 34 Z" stroke-width="0"/><circle cx="32" cy="14" r="2.4" stroke-width="0"/>') },
  { id: 'jacket', section: 'clothing', slot: 'jacket', name: 'Waxed Field Jacket', price: 6000, unlock: { species: 16 },
    effect: 'Autumn and winter: rarer birds come 50% more often, +10% feathers',
    desc: 'Waxed cotton, corduroy collar and pockets big enough for a field guide. Built for long, cold waits in the hide.',
    perk: { seasons: ['autumn', 'winter'], rare: 0.5, moreFeathers: 0.10 },
    svg: gearSvg('<path d="M20 8 L32 14 L44 8 L56 20 L52 30 L48 28 V58 H16 V28 L12 30 L8 20 Z" stroke-width="0"/>') },

  // ---- Water ----
  { id: 'waterdish', section: 'water', slot: 'water', name: 'Terracotta Water Dish', price: 300, unlock: { species: 5 },
    effect: 'Water all year · +10% feathers from every visitor',
    desc: 'Fresh water all year round, not just in summer: every visitor earns 10% more feathers.',
    perk: { moreFeathers: 0.10 },
    svg: gearSvg('<path d="M7 33 H57 Q53 46 32 46 Q11 46 7 33 Z" stroke-width="0"/><rect x="26" y="45" width="12" height="7" stroke-width="0"/><rect x="19" y="51" width="26" height="4.5" rx="2.2" stroke-width="0"/>') },
  { id: 'fountain', section: 'water', slot: 'water', name: 'Solar-Powered Stone Fountain', price: 1800, unlock: { species: 15 },
    effect: '+15% feathers from every visitor',
    desc: 'Moving water that wagtails and insect-eaters love: every visitor earns 15% more feathers.',
    perk: { moreFeathers: 0.15 },
    svg: gearSvg('<path d="M5 45 H59 Q56 56 32 56 Q8 56 5 45 Z" stroke-width="0"/><rect x="29" y="27" width="6" height="19" stroke-width="0"/><path d="M17 27 H47 Q45 33 32 33 Q19 33 17 27 Z" stroke-width="0"/><path d="M32 23 Q27 12 20 22 M32 23 Q37 12 44 22" stroke-width="2.2" fill="none"/><rect x="45" y="6" width="13" height="7" rx="1" transform="rotate(-15 51 9)" stroke-width="0"/>') },
  { id: 'heatedbath', section: 'water', slot: 'water', name: 'Heated Birdbath Upgrade', price: 3500, unlock: { species: 24 },
    effect: '+15% feathers from every visitor, +30% in winter',
    desc: 'Never freezes: every visitor earns 15% more feathers, and 30% more in winter.',
    perk: { moreFeathers: 0.15, winter: 0.30 },
    svg: gearSvg('<path d="M9 26 H55 Q52 37 32 37 Q12 37 9 26 Z" stroke-width="0"/><rect x="28" y="36" width="8" height="16" stroke-width="0"/><rect x="19" y="51" width="26" height="5" rx="2.4" stroke-width="0"/><path d="M24 20 Q21 16 24 12 Q27 8 24 4 M32 20 Q29 16 32 12 Q35 8 32 4 M40 20 Q37 16 40 12 Q43 8 40 4" stroke-width="2" fill="none"/>') },

  // ---- Planting (a perk only in its own season) ----
  { id: 'bulbs', section: 'planting', slot: 'planting', name: 'Spring Bulbs', price: 400, unlock: { species: 7 },
    effect: '+20% Mealworm tiles in spring',
    desc: 'Crocuses and daffodils that wake the insects: 20% more Mealworm tiles in spring.',
    perk: { season: 'spring', moreTiles: 'worm', by: 0.20 },
    svg: gearSvg('<path d="M20 58 V34 M32 58 V28 M44 58 V36" stroke-width="2.6" fill="none"/><path d="M14 22 Q20 30 26 22 L24 34 H16 Z" stroke-width="0"/><path d="M26 16 Q32 24 38 16 L36 28 H28 Z" stroke-width="0"/><path d="M38 24 Q44 32 50 24 L48 36 H40 Z" stroke-width="0"/><path d="M20 50 Q12 44 10 34 Q18 40 20 46 M44 50 Q52 44 54 36 Q46 42 44 48" stroke-width="2" /><rect x="10" y="56" width="44" height="4" rx="2" stroke-width="0"/>') },
  { id: 'lavender', section: 'planting', slot: 'planting', name: 'Lavender Border', price: 700, unlock: { species: 11 },
    effect: '+20% Nyjer tiles in summer',
    desc: 'Buzzing with summer insects and seedheads: 20% more Nyjer tiles in summer.',
    perk: { season: 'summer', moreTiles: 'nyjer', by: 0.20 },
    svg: gearSvg('<path d="M16 58 Q18 40 14 22 M26 58 Q26 36 24 14 M36 58 Q36 38 38 16 M46 58 Q44 40 50 24" stroke-width="2.2" fill="none"/><g stroke-width="0"><ellipse cx="14" cy="22" rx="3" ry="7"/><ellipse cx="24" cy="14" rx="3" ry="7"/><ellipse cx="38" cy="16" rx="3" ry="7"/><ellipse cx="50" cy="24" rx="3" ry="7"/></g><rect x="10" y="56" width="44" height="4" rx="2" stroke-width="0"/>') },
  { id: 'elderberry', section: 'planting', slot: 'planting', name: 'Elderberry Bushes', price: 850, unlock: { species: 10 },
    effect: '+20% Windfall tiles in autumn',
    desc: 'Heavy with autumn fruit that thrushes can\'t resist: 20% more Windfall tiles in autumn.',
    perk: { season: 'autumn', moreTiles: 'apple', by: 0.20 },
    svg: gearSvg('<circle cx="20" cy="38" r="13" stroke-width="0"/><circle cx="34" cy="31" r="15" stroke-width="0"/><circle cx="47" cy="40" r="11" stroke-width="0"/><rect x="8" y="44" width="48" height="12" rx="6" stroke-width="0"/>') },
  { id: 'holly', section: 'planting', slot: 'planting', name: 'Holly Hedge', price: 1000, unlock: { species: 14 },
    effect: '+20% Windfall tiles in winter',
    desc: 'Winter berries and shelter for redwings and fieldfares: 20% more Windfall tiles in winter.',
    perk: { season: 'winter', moreTiles: 'apple', by: 0.20 },
    svg: gearSvg('<path d="M32 30 L22 22 L24 16 L18 14 L22 8 L30 12 L32 6 L34 12 L42 8 L46 14 L40 16 L42 22 Z" stroke-width="0"/><path d="M28 34 L14 36 L12 30 L6 32 L8 24 L16 26 L18 20 L24 26 Z" stroke-width="0"/><path d="M36 34 L50 36 L52 30 L58 32 L56 24 L48 26 L46 20 L40 26 Z" stroke-width="0"/><circle cx="28" cy="38" r="4" stroke-width="0"/><circle cx="36" cy="38" r="4" stroke-width="0"/><circle cx="32" cy="44" r="4" stroke-width="0"/>') },

  // ---- Ornaments (just for looks) ----
  { id: 'gnome', section: 'ornaments', slot: 'ornament', name: 'Plastic Garden Gnome', price: 150, unlock: { species: 3 },
    desc: 'Cheerful, slightly faded, and utterly ignored by every bird in the garden.',
    svg: gearSvg('<path d="M32 4 L44 26 H20 Z" stroke-width="0"/><circle cx="32" cy="30" r="6" stroke-width="0"/><path d="M24 32 Q32 48 40 32 Z" stroke-width="0"/><path d="M20 58 Q20 38 32 38 Q44 38 44 58 Z" stroke-width="0"/><rect x="18" y="56" width="28" height="4" rx="2" stroke-width="0"/>') },
  { id: 'heron', section: 'ornaments', slot: 'ornament', name: 'Plastic Heron', price: 250, unlock: { species: 6 },
    desc: 'Said to keep real herons away from ponds. It fools nobody, but it does look very serious.',
    svg: gearSvg('<path d="M40 8 Q48 8 50 12 L60 14 L50 16 Q44 16 42 20 Q36 30 40 38" stroke-width="3.2" fill="none"/><ellipse cx="34" cy="40" rx="14" ry="8" stroke-width="0"/><path d="M20 42 L10 48" stroke-width="3" fill="none"/><path d="M32 47 L30 60 M38 47 L40 60" stroke-width="2" fill="none"/>') },
  { id: 'sundial', section: 'ornaments', slot: 'ornament', name: 'Stone Sundial', price: 400, unlock: { species: 10 },
    desc: 'Tells the time on sunny days, which in the UK makes it mostly decorative.',
    svg: gearSvg('<ellipse cx="32" cy="20" rx="20" ry="6" stroke-width="0"/><path d="M32 20 L32 8 L42 20 Z" stroke-width="0"/><path d="M26 26 H38 L36 52 H28 Z" stroke-width="0"/><rect x="18" y="52" width="28" height="6" rx="2" stroke-width="0"/>') },
  { id: 'bughotel', section: 'ornaments', slot: 'ornament', name: 'Bug Hotel', price: 500, unlock: { species: 14 },
    desc: 'Stacked logs, canes and pine cones: five-star lodging for beetles, bees and woodlice.',
    svg: gearSvg('<path d="M10 22 L32 6 L54 22 Z" stroke-width="0"/><path d="M14 22 H50 V58 H14 Z" fill="none" stroke-width="2.6"/><path d="M14 34 H50 M14 46 H50 M32 22 V58" stroke-width="2" fill="none"/><g stroke-width="0"><circle cx="20" cy="28" r="2"/><circle cx="26" cy="28" r="2"/><circle cx="39" cy="28" r="2"/><circle cx="45" cy="28" r="2"/><circle cx="23" cy="40" r="3"/><circle cx="42" cy="40" r="3"/><circle cx="20" cy="52" r="2"/><circle cx="26" cy="52" r="2"/><circle cx="40" cy="52" r="2.4"/><circle cx="45" cy="52" r="2"/></g>') },
  { id: 'hedgehog', section: 'ornaments', slot: 'ornament', name: 'Hedgehog House', price: 600, unlock: { species: 20 },
    desc: 'A snug wooden shelter under the hedge. Someone prickly might move in for the winter.',
    svg: gearSvg('<path d="M8 56 Q8 24 32 22 Q56 24 56 56 Z" stroke-width="0"/><path d="M26 56 Q26 44 32 44 Q38 44 38 56 Z" fill="#f3eedf" stroke-width="0"/><rect x="6" y="54" width="52" height="4" rx="2" stroke-width="0"/>') }
];

var UK_REGION = {
  id: 'uk',                                   // also names the save slot
  docTitle: 'BirdFeeder Match-3: UK Edition',
  gameTitle: 'Birdfeeder',
  edition: 'UK edition',
  splashKicker: 'A cosy birdwatching puzzle',
  locale: 'en-GB',                            // number formatting
  seasonNames: { spring: 'Spring', summer: 'Summer', autumn: 'Autumn', winter: 'Winter' },
  gameOverText: 'You ran out of moves before enough birds came to the feeders. Put the kettle on and have another go.',
  birds: UK_BIRDS,
  birdLocations: UK_BIRD_LOCATIONS,
  birdOrder: UK_BIRD_ORDER,                   // Journal order
  locations: UK_LOCATIONS,                    // first one is the starting location
  store: UK_STORE_ITEMS,
  splashBirds: [{ id: 'redwing', tag: 'Redwing' }, { id: 'bullfinch', tag: 'Bullfinch' }, { id: 'waxwing', tag: 'Waxwing' }],
  introBird: 'bluetit',                       // silhouette on the level intro card
  menuBird: 'waxwing',                        // icon on the main menu's Play button
  map: {
    viewBox: '-4 0 262 330',
    ariaLabel: 'Map of the UK with five locations',
    sea: { x: -20, y: -20, width: 300, height: 370 },
    background: [UK_COAST_IRELAND],           // neighbouring land, drawn faint
    land: [UK_COAST_NI, UK_COAST_GB].concat(UK_COAST_ISLANDS),
    projection: { lonOffset: 10.8, lonScale: 0.58, latTop: 59.4, scale: 34 }
  }
};

/* ######################## END OF REGION PACK: UK ######################## */

REGIONS.uk = UK_REGION;
