/* Birdfeeder: game settings and shared building blocks
   Tile types, tuning numbers and switches, plus the scenery blocks that
   locations are built from. Region packs register themselves in REGIONS.
*/
'use strict';

/* =========================================================
   CONSTANTS
   ========================================================= */
var ROWS = 8;
var COLS = 8;

// Tile types. The grid stores the index; the key links tiles to feeders, piles and birds.
var TYPES = [
  { key: 'seed',   emoji: '🌻', name: 'Sunflower',        short: 'sunflower hearts' },
  { key: 'worm',   emoji: '🐛', name: 'Mealworms',        short: 'mealworms' },
  { key: 'peanut', emoji: '🥜', name: 'Peanuts',          short: 'peanuts' },
  { key: 'water',  emoji: '💧', name: 'Water',            short: 'water' },
  { key: 'apple',  emoji: '🍎', name: 'Windfall',         short: 'windfall fruit' },
  { key: 'berry',  emoji: '🫐', name: 'Berries',          short: 'berries' },
  { key: 'nyjer',  emoji: '🌾', name: 'Nyjer Seed',       short: 'nyjer seed' },
  { key: 'suet',   emoji: '🟡', name: 'Suet Balls',       short: 'suet balls' }
];
var TYPE_INDEX = {};
for (var typeLoop = 0; typeLoop < TYPES.length; typeLoop++) { TYPE_INDEX[TYPES[typeLoop].key] = typeLoop; }
function foodInfo(key) { return TYPES[TYPE_INDEX[key]]; }

var FEEDER_CAP = 10;
var WATER_FEATHERS = 2;        // feathers per Water tile matched while the garden has water out
var FOOD_FLIGHT = true;          // matched feeder food flies from the board into its feeder; set false to switch off
var FOOD_FLIGHT_MS = 700;
var FEEDER_ARRIVAL_LEVEL = 8;     // a hanging feeder holding this much food attracts a bird
var HINT_DELAY_MS = 7000;
// Bird moments: when a bird lands the board dims and pauses briefly, so players look up at the garden.
var BIRD_MOMENT_NEW_MS = 1700;  // a species seen for the first time
var BIRD_MOMENT_MS = 750;       // a returning visitor
var JOURNAL_TIERS = [1, 2, 6];    // sightings for each tier: Lifer (first ever), Visitor (second), Resident
var BONDED_BONUS = 0.05;          // +5% Feather Tokens per Resident bird feeding in the garden
// Journal tier names, shown on the profile page and in notifications. Rename the third here.
// Birding terms: a Lifer is a species seen for the first time ever.
var TIER_NAMES = ['Lifer', 'Visitor', 'Resident'];
var SAVE_KEY_PREFIX = 'birdfeeder-match3-';   // + region id + '-save-v1' (UK: unchanged from before)
var SEASON_ICONS = { spring: '🌱', summer: '☀️', autumn: '🍂', winter: '❄️' };
var ALL_SEASONS = ['spring', 'summer', 'autumn', 'winter'];


/* =========================================================
   SCENERY BLOCKS: reusable garden pieces. A location lists the
   ones it wants, back to front. Shared by every region.
   ========================================================= */
var SCENERY_BLOCKS = {
  'fence':          '<div class="fence"></div>',
  'brick-wall':     '<div class="brick-wall"></div>',
  'patio':          '<div class="patio"></div>',
  'wheelie-bin':    '<div class="wheelie-bin"><i class="bin-lid"></i><i class="bin-body"></i><i class="bin-wheel"></i></div>',
  'oak-canopy':     '<div class="oak-canopy"></div>',
  'lavender-hedge': '<div class="lavender-hedge"></div>',
  'flint-wall':     '<div class="flint-wall"></div>',
  'hedge':          '<div class="hedge"></div>',
  'hedge-fern':     '<div class="hedge hedge-fern"></div>',
  'hedge-heather':  '<div class="hedge hedge-heather"></div>',
  'lawn':           '<div class="lawn"></div>',
  'lawn-broad':     '<div class="lawn lawn-broad"></div>',
  'lawn-moss':      '<div class="lawn lawn-moss"></div>',
  'lawn-meadow':    '<div class="lawn lawn-meadow"></div>',
  'lawn-moor':      '<div class="lawn lawn-moor"></div>',
  'ferns':          '<div class="ferns"><span>🌿</span><span>🌿</span><span>🌿</span><span>🌿</span><span>🌿</span><span>🌿</span><span>🌿</span><span>🌿</span></div>',
  'stream':         '<div class="stream"></div>',
  'mossy-rocks':    '<div class="mossy-rock r1"></div><div class="mossy-rock r2"></div>',
  'mossy-trunks':   '<div class="trunk t-left"></div><div class="trunk t-right"></div>',
  'orchard':        '<div class="orchard-trunks"></div><div class="orchard"></div>',
  'mown-path':      '<div class="mown-path"></div>',
  'tall-grass':     '<div class="tall-grass"></div>',
  'brambles':       '<div class="bramble b-left"></div><div class="bramble b-right"></div>',
  'hide':           '<div class="hide"><i class="hide-roof"></i><i class="hide-body"></i><i class="hide-slot"></i></div>',
  'granite':        '<div class="granite g1"></div><div class="granite g2"></div>'
};

function buildScenery(names) {
  var html = '';
  for (var i = 0; i < names.length; i++) {
    if (SCENERY_BLOCKS[names[i]] === undefined) { console.warn('Unknown scenery block: ' + names[i]); continue; }
    html = html + SCENERY_BLOCKS[names[i]];
  }
  return html;
}

// Region packs add themselves here (js/regions/*.js); js/engine.js picks one.
var REGIONS = {};
