/* Birdfeeder: core engine
   Region selection, page elements, game state and saving, the board and
   how it is drawn, and the HUD.
*/
'use strict';

/* =========================================================
   REGION SELECTION: ?region=<id> in the URL, UK by default
   ========================================================= */
var REGION = (function () {
  var wanted = null;
  try { wanted = new URLSearchParams(window.location.search).get('region'); } catch (e) { wanted = null; }
  if (wanted) { wanted = wanted.toLowerCase().replace(/[^a-z0-9-]/g, ''); }   // forgives 'US' or a trailing slash
  return (wanted && Object.prototype.hasOwnProperty.call(REGIONS, wanted)) ? REGIONS[wanted] : REGIONS.uk;
})();

// The engine works from these names.
var BIRDS = REGION.birds;
var BIRD_ORDER = REGION.birdOrder;
var LOCATIONS = REGION.locations;
var STORE_ITEMS = REGION.store;
var START_LOCATION = LOCATIONS[0].id;
var SEASON_NAMES = REGION.seasonNames;
var SAVE_KEY = SAVE_KEY_PREFIX + REGION.id + '-save-v1';
var LOCATION_BY_ID = {};
for (var locLoop = 0; locLoop < LOCATIONS.length; locLoop++) {
  LOCATIONS[locLoop].year = locLoop + 1;
  LOCATION_BY_ID[LOCATIONS[locLoop].id] = LOCATIONS[locLoop];
}
for (var birdLocKey in REGION.birdLocations) {
  if (Object.prototype.hasOwnProperty.call(REGION.birdLocations, birdLocKey)) { BIRDS[birdLocKey].locations = REGION.birdLocations[birdLocKey]; }
}
function formatNumber(n) { return n.toLocaleString(REGION.locale); }


// Up to three feeder slots: two hanging feeders and the bird table. Each level says how many it uses
// (lv.feeders.length); setActiveFeeders() narrows these lists to the slots in play.
var ALL_FEEDER_SPOTS = ['feederA', 'feederB', 'feederC'];
var ALL_PILE_SPOTS = ['pileA', 'pileB', 'pileC'];          // spill pile under each feeder slot
var ALL_SPOTS = ALL_FEEDER_SPOTS.concat(ALL_PILE_SPOTS, ['pileFruit']);
var FEEDER_SPOTS = ['feederA', 'feederB'];
var PILE_SPOTS = ['pileA', 'pileB', 'pileFruit'];
var SPOT_ORDER = ['feederA', 'feederB', 'pileA', 'pileB', 'pileFruit'];

function setActiveFeeders(n) {
  FEEDER_SPOTS = ALL_FEEDER_SPOTS.slice(0, n);
  PILE_SPOTS = ALL_PILE_SPOTS.slice(0, n).concat(['pileFruit']);
  SPOT_ORDER = FEEDER_SPOTS.concat(PILE_SPOTS);
}

// Binocular camera
var BINO_ZOOM = 2.4;
var BINO_ZOOM_MS = 1300;
var BINO_PAN_MS = 2400;
var BINO_DWELL_MS = 3400;
var BINO_LINGER_MS = 1000;
var FLIGHT_IN_MS = 1800;
var FLIGHT_OUT_MS = 1400;
var LANDING_MS = Math.round(FLIGHT_IN_MS * 0.9);

/* =========================================================
   DOM REFERENCES
   ========================================================= */
function byId(id) { return document.getElementById(id); }
var phoneEl        = byId('phone');
var tilesLayer     = byId('tiles');
var boardEl        = byId('board');
var tokenCountEl   = byId('tokenCount');
var tokenPillEl    = byId('tokenPill');
var seasonPillEl   = byId('seasonPill');
var locationLabelEl = byId('locationLabel');
var journalBtnEl   = byId('journalBtn');
var journalBadgeEl = byId('journalBadge');
var sceneEl        = byId('scene');
var worldEl        = byId('world');
var backdropEl     = byId('backdrop');
var sceneryEl      = byId('scenery');
var sunEl          = byId('sun');
var skyWarmEl      = byId('skyWarm');
var duskVeilEl     = byId('duskVeil');
var particlesEl    = byId('particles');
var waterDishEl    = byId('waterDish');
var seasonBannerEl = byId('seasonBanner');
var leafEls        = [byId('leafA'), byId('leafB'), byId('leafC')];
var binoEl         = byId('binoculars');
var binoCaptionEl  = byId('binoCaption');
var journalEl      = byId('journal');
var journalSheetEl = byId('journalSheet');
var feederEls      = [byId('feederA'), byId('feederB'), byId('feederC')];
var capEls         = [byId('capA'), byId('capB'), byId('capC')];
var fillEls        = [byId('fillA'), byId('fillB'), byId('fillC')];
var countEls       = [byId('countA'), byId('countB'), byId('countC')];
var chipEls        = [byId('chipA'), byId('chipB'), byId('chipC')];
var chipFoodEls    = [byId('icoA'), byId('icoB'), byId('icoC')];
var goalEls        = [byId('goalA'), byId('goalB'), byId('goalC')];
var progEls        = [byId('progA'), byId('progB'), byId('progC')];
var barEls         = [byId('barA'), byId('barB'), byId('barC')];
var spotEls = {
  feederA:   byId('spotFeederA'),
  feederB:   byId('spotFeederB'),
  feederC:   byId('spotFeederC'),
  pileA:     byId('spotPileA'),
  pileB:     byId('spotPileB'),
  pileC:     byId('spotPileC'),
  pileFruit: byId('spotPileFruit')
};
var swingEls     = { feederA: byId('swingA'), feederB: byId('swingB'), feederC: byId('swingC') };
var pileEls      = { pileA: byId('pileA'), pileB: byId('pileB'), pileC: byId('pileC'), pileFruit: byId('pileFruit') };
var pileDotsEls  = { pileA: byId('pileDotsA'), pileB: byId('pileDotsB'), pileC: byId('pileDotsC'), pileFruit: byId('pileDotsFruit') };
var pileCountEls = { pileA: byId('pileCountA'), pileB: byId('pileCountB'), pileC: byId('pileCountC'), pileFruit: byId('pileCountFruit') };
var movesPillEl  = byId('movesPill');
var movesCountEl = byId('movesCount');
var toastsEl     = byId('toasts');
var overlayEl    = byId('overlay');
var overlayCard  = byId('overlayCard');

/* =========================================================
   GAME STATE
   ========================================================= */
var state = {
  grid: [],
  tokens: 0,
  locationId: START_LOCATION, // the location currently being played
  progress: {},              // location id → { level: season index, done: year completed }
  unlockAll: false,          // testing switch from Options
  firstPlace: {},            // species → location where it was first seen (saved)
  hawkThisLevel: false,
  scaredUntil: 0,
  hushUntil: 0,              // time (ms) until the board takes moves again after a bird lands            // time (ms) until small birds dare come back after a Sparrowhawk
  moves: 0,
  feeders: [ { food: 'seed', amount: 0 }, { food: 'worm', amount: 0 } ],   // one per slot in play
  piles: {
    pileA:     { food: 'seed',  amount: 0 },   // spill from feeder A
    pileB:     { food: 'worm',  amount: 0 },   // spill from feeder B
    pileC:     { food: 'nyjer', amount: 0 },   // spill from the bird table
    pileFruit: { food: 'apple', amount: 0 }    // windfall apples fall straight to the lawn
  },
  birds: [],                 // birds currently in the garden (flying in, feeding or hopping)
  nextBirdId: 1,
  attracted: [0, 0],         // birds that have landed on each feeder this level (the targets)
  opened: {},                // location id → true once unlocked; stays open (saved)
  owned: {},                 // store item id → true once bought (saved)
  equipped: { feederA: null, feederB: null, table: null, water: null, planting: null, ornament: null, optics: null, cap: null, jacket: null }, // My Garden (saved)
  storeSeen: {},             // store item id → true once the player has looked at it in the Store (saved)
  storeAnnounced: {},        // store item id → true once its 'New in the Store' card has been shown (saved)
  slotsSeen: 0,              // most feeder slots the player has had, so a new slot is announced once (saved)
  visits: {},                // species → visits this level
  journal: {},               // species → lifetime sightings (saved)
  firstFood: {},             // species → food that first attracted it (saved)
  firstSeason: {},           // species → season it was first seen (saved)
  unread: {},                // species → true while a new entry or tier has not been looked at (saved)
  spawnWeights: [],
  spawnTotal: 0,
  selected: null,
  busy: false,
  ended: false,
  nextTileId: 1,
  session: 0,
  timers: [],
  overlayKind: null
};

var tileElements = new Map();
var hintTimer = null;
var hintedElements = [];
var pointerStart = null;

// Binocular camera: current world transform and which bird is in view.
var bino = { active: false, focusId: null, tx: 0, ty: 0, s: 1, cycleTimer: null, settleTimer: null };

/* =========================================================
   SAVING (browser storage; quietly skipped where unavailable)
   ========================================================= */
function freshProgress() {
  var progress = {};
  for (var i = 0; i < LOCATIONS.length; i++) { progress[LOCATIONS[i].id] = { level: 0, done: false }; }
  return progress;
}
state.progress = freshProgress();

function progressOf(id) { return state.progress[id]; }

function loadGame() {
  try {
    var raw = window.localStorage.getItem(SAVE_KEY);
    if (!raw) { return; }
    var data = JSON.parse(raw);
    if (typeof data.tokens === 'number' && data.tokens >= 0) { state.tokens = Math.floor(data.tokens); }
    // Older saves only had one location: carry their season over to the London Terrace.
    if (typeof data.levelIndex === 'number' && data.levelIndex >= 0 && data.levelIndex < 4) {
      state.progress.london.level = Math.floor(data.levelIndex);
    }
    if (data.progress && typeof data.progress === 'object') {
      for (var p = 0; p < LOCATIONS.length; p++) {
        var id = LOCATIONS[p].id;
        var saved = data.progress[id];
        if (saved && typeof saved.level === 'number' && saved.level >= 0 && saved.level < LOCATIONS[p].levels.length) {
          state.progress[id].level = Math.floor(saved.level);
        }
        if (saved && saved.done === true) { state.progress[id].done = true; }
      }
    }
    if (typeof data.locationId === 'string' && LOCATION_BY_ID[data.locationId]) { state.locationId = data.locationId; }
    state.unlockAll = data.unlockAll === true;
    for (var i = 0; i < BIRD_ORDER.length; i++) {
      var kind = BIRD_ORDER[i];
      if (data.journal && typeof data.journal[kind] === 'number') { state.journal[kind] = data.journal[kind]; }
      if (data.firstFood && typeof data.firstFood[kind] === 'string' && TYPE_INDEX[data.firstFood[kind]] !== undefined) {
        state.firstFood[kind] = data.firstFood[kind];
      }
      if (data.firstSeason && typeof data.firstSeason[kind] === 'string' && SEASON_NAMES[data.firstSeason[kind]]) {
        state.firstSeason[kind] = data.firstSeason[kind];
      }
      if (data.firstPlace && typeof data.firstPlace[kind] === 'string' && LOCATION_BY_ID[data.firstPlace[kind]]) {
        state.firstPlace[kind] = data.firstPlace[kind];
      }
      if (data.unread && data.unread[kind] === true) { state.unread[kind] = true; }
    }
    if (typeof data.slotsSeen === 'number') { state.slotsSeen = data.slotsSeen; }
    else if (speciesSeen() > 0) { state.slotsSeen = 2; }   // saved before feeder slots: they've had two feeders
    if (data.opened && typeof data.opened === 'object') {
      for (var o in data.opened) { if (LOCATION_BY_ID[o] && data.opened[o] === true) { state.opened[o] = true; } }
    } else {
      // Saved before species unlocks: keep every location the player has already been to.
      for (var q = 0; q < LOCATIONS.length; q++) {
        var pr = state.progress[LOCATIONS[q].id];
        if (pr.level > 0 || pr.done || LOCATIONS[q].id === state.locationId) { state.opened[LOCATIONS[q].id] = true; }
      }
    }
    var flags = ['owned', 'storeSeen', 'storeAnnounced'];
    for (var fl = 0; fl < flags.length; fl++) {
      var saved = data[flags[fl]];
      if (!saved || typeof saved !== 'object') { continue; }
      for (var it = 0; it < STORE_ITEMS.length; it++) { if (saved[STORE_ITEMS[it].id] === true) { state[flags[fl]][STORE_ITEMS[it].id] = true; } }
    }
    if (data.equipped && typeof data.equipped === 'object') {
      for (var slotKey in state.equipped) {
        var eq = data.equipped[slotKey];
        if (typeof eq === 'string' && state.owned[eq]) { state.equipped[slotKey] = eq; }
      }
    }
    if (!isUnlocked(LOCATION_BY_ID[state.locationId])) { state.locationId = START_LOCATION; }
  } catch (err) { /* no saved game, or storage blocked */ }
}

function saveGame() {
  try {
    window.localStorage.setItem(SAVE_KEY, JSON.stringify({
      tokens: state.tokens,
      locationId: state.locationId,
      progress: state.progress,
      unlockAll: state.unlockAll,
      journal: state.journal,
      firstFood: state.firstFood,
      firstSeason: state.firstSeason,
      firstPlace: state.firstPlace,
      unread: state.unread,
      slotsSeen: state.slotsSeen,
      opened: state.opened,
      owned: state.owned,
      storeSeen: state.storeSeen,
      storeAnnounced: state.storeAnnounced,
      equipped: state.equipped
    }));
  } catch (err) { /* storage unavailable: progress lasts for this session only */ }
}

function currentLocation() { return LOCATION_BY_ID[state.locationId]; }

function speciesSeen() {
  var seen = 0;
  for (var i = 0; i < BIRD_ORDER.length; i++) { if (state.journal[BIRD_ORDER[i]]) { seen = seen + 1; } }
  return seen;
}

function residentsCount() {
  var count = 0;
  for (var i = 0; i < BIRD_ORDER.length; i++) { if ((state.journal[BIRD_ORDER[i]] || 0) >= JOURNAL_TIERS[2]) { count = count + 1; } }
  return count;
}

// What it takes to open a location, with whether each part is met. Nothing is spent:
// mainly how many species you've seen, plus finishing the year at the previous location.
function unlockRequirements(loc) {
  var rows = [];
  if (!loc.unlock) { return rows; }
  var u = loc.unlock;
  rows.push({ text: 'Complete a year at the ' + LOCATION_BY_ID[u.after].name, met: progressOf(u.after).done });
  if (u.tokens) {
    rows.push({ text: formatNumber(u.tokens) + ' 🪶 Feather Tokens', have: state.tokens, need: u.tokens, met: state.tokens >= u.tokens });
  }
  var species = u.species || u.discoveries;
  if (species) {
    rows.push({ text: species + ' species seen', have: speciesSeen(), need: species, met: speciesSeen() >= species });
  }
  if (u.residents) {
    rows.push({ text: u.residents + ' ' + TIER_NAMES[2] + ' birds', have: residentsCount(), need: u.residents, met: residentsCount() >= u.residents });
  }
  return rows;
}

function isUnlocked(loc) {
  if (!loc.unlock || state.unlockAll || state.opened[loc.id]) { return true; }
  var rows = unlockRequirements(loc);
  for (var i = 0; i < rows.length; i++) { if (!rows[i].met) { return false; } }
  state.opened[loc.id] = true;    // once open, always open
  return true;
}

/* ---- Store items: on sale once you've seen enough species ---- */
function storeItemOnSale(item) { return speciesSeen() >= ((item.unlock && item.unlock.species) || 0); }

// Items now on sale that the player hasn't been told about yet (for the end-of-level card).
function storeNewsItems() {
  return STORE_ITEMS.filter(function (item) { return storeItemOnSale(item) && !state.owned[item.id] && !state.storeAnnounced[item.id]; });
}

// True while something on sale hasn't been looked at in the Store (the dot on the menu's Store button).
function storeHasUnseen() {
  return STORE_ITEMS.some(function (item) { return storeItemOnSale(item) && !state.owned[item.id] && !state.storeSeen[item.id]; });
}

function currentLevel() { return currentLocation().levels[progressOf(state.locationId).level]; }

/* =========================================================
   SMALL HELPERS
   ========================================================= */
function wait(ms) {
  return new Promise(function (resolve) { setTimeout(resolve, ms); });
}

// Picks a tile type using this season's spawn weights (design doc §5 seasonal tile rates).
function randomType() {
  var roll = Math.random() * state.spawnTotal;
  for (var i = 0; i < state.spawnWeights.length; i++) {
    roll = roll - state.spawnWeights[i];
    if (roll < 0 && state.spawnWeights[i] > 0) { return i; }
  }
  for (var j = state.spawnWeights.length - 1; j >= 0; j--) {
    if (state.spawnWeights[j] > 0) { return j; }
  }
  return 0;
}

function makeTile(type) {
  var tile = { id: state.nextTileId, type: type, spawnRow: null };
  state.nextTileId = state.nextTileId + 1;
  return tile;
}

function typeAt(r, c) {
  if (r < 0 || r >= ROWS || c < 0 || c >= COLS) { return -1; }
  var tile = state.grid[r][c];
  if (tile === null) { return -1; }
  return tile.type;
}

function isAdjacent(a, b) {
  var dr = Math.abs(a.r - b.r);
  var dc = Math.abs(a.c - b.c);
  return (dr + dc) === 1;
}

function swapCells(a, b) {
  var temp = state.grid[a.r][a.c];
  state.grid[a.r][a.c] = state.grid[b.r][b.c];
  state.grid[b.r][b.c] = temp;
}

function addTimer(fn, ms) {
  var id = setTimeout(fn, ms);
  state.timers.push(id);
  return id;
}

/* =========================================================
   BOARD GENERATION
   ========================================================= */
function buildInitialGrid() {
  var attempts = 0;
  var playable = false;
  while (!playable && attempts < 100) {
    attempts = attempts + 1;
    var grid = [];
    for (var r = 0; r < ROWS; r++) {
      var row = [];
      for (var c = 0; c < COLS; c++) {
        var type = randomType();
        var valid = false;
        while (!valid) {
          type = randomType();
          valid = true;
          if (c >= 2 && row[c - 1].type === type && row[c - 2].type === type) { valid = false; }
          if (r >= 2 && grid[r - 1][c].type === type && grid[r - 2][c].type === type) { valid = false; }
        }
        var tile = makeTile(type);
        tile.spawnRow = r - ROWS - 1;
        row.push(tile);
      }
      grid.push(row);
    }
    state.grid = grid;
    playable = (findPossibleMove() !== null);
  }
}

/* =========================================================
   MATCH DETECTION (explicit row and column scans)
   ========================================================= */
function findMatches() {
  var marked = [];
  for (var r = 0; r < ROWS; r++) {
    var markRow = [];
    for (var c = 0; c < COLS; c++) { markRow.push(false); }
    marked.push(markRow);
  }

  // Horizontal runs
  for (var hr = 0; hr < ROWS; hr++) {
    var hc = 0;
    while (hc < COLS) {
      var hType = typeAt(hr, hc);
      var hLen = 1;
      if (hType !== -1) {
        while (hc + hLen < COLS && typeAt(hr, hc + hLen) === hType) { hLen = hLen + 1; }
        if (hLen >= 3) {
          for (var hk = 0; hk < hLen; hk++) { marked[hr][hc + hk] = true; }
        }
      }
      hc = hc + hLen;
    }
  }

  // Vertical runs
  for (var vc = 0; vc < COLS; vc++) {
    var vr = 0;
    while (vr < ROWS) {
      var vType = typeAt(vr, vc);
      var vLen = 1;
      if (vType !== -1) {
        while (vr + vLen < ROWS && typeAt(vr + vLen, vc) === vType) { vLen = vLen + 1; }
        if (vLen >= 3) {
          for (var vk = 0; vk < vLen; vk++) { marked[vr + vk][vc] = true; }
        }
      }
      vr = vr + vLen;
    }
  }

  var positions = [];
  for (var pr = 0; pr < ROWS; pr++) {
    for (var pc = 0; pc < COLS; pc++) {
      if (marked[pr][pc]) { positions.push({ r: pr, c: pc }); }
    }
  }
  return positions;
}

// Does the tile currently at (r, c) sit in a horizontal or vertical line of 3+?
function createsMatchAt(r, c) {
  var t = typeAt(r, c);
  if (t === -1) { return false; }

  var horizontal = 1;
  var left = c - 1;
  while (left >= 0 && typeAt(r, left) === t) { horizontal = horizontal + 1; left = left - 1; }
  var right = c + 1;
  while (right < COLS && typeAt(r, right) === t) { horizontal = horizontal + 1; right = right + 1; }
  if (horizontal >= 3) { return true; }

  var vertical = 1;
  var up = r - 1;
  while (up >= 0 && typeAt(up, c) === t) { vertical = vertical + 1; up = up - 1; }
  var down = r + 1;
  while (down < ROWS && typeAt(down, c) === t) { vertical = vertical + 1; down = down + 1; }
  return vertical >= 3;
}

// Returns the first swap that would create a match, or null if the board is stuck.
function findPossibleMove() {
  for (var r = 0; r < ROWS; r++) {
    for (var c = 0; c < COLS; c++) {
      if (c + 1 < COLS) {
        var a1 = { r: r, c: c };
        var b1 = { r: r, c: c + 1 };
        swapCells(a1, b1);
        var found1 = createsMatchAt(a1.r, a1.c) || createsMatchAt(b1.r, b1.c);
        swapCells(a1, b1);
        if (found1) { return { a: a1, b: b1 }; }
      }
      if (r + 1 < ROWS) {
        var a2 = { r: r, c: c };
        var b2 = { r: r + 1, c: c };
        swapCells(a2, b2);
        var found2 = createsMatchAt(a2.r, a2.c) || createsMatchAt(b2.r, b2.c);
        swapCells(a2, b2);
        if (found2) { return { a: a2, b: b2 }; }
      }
    }
  }
  return null;
}

/* =========================================================
   GRAVITY, REFILL AND SHUFFLE
   ========================================================= */
function applyGravity() {
  for (var c = 0; c < COLS; c++) {
    var writeRow = ROWS - 1;
    for (var r = ROWS - 1; r >= 0; r--) {
      if (state.grid[r][c] !== null) {
        if (r !== writeRow) {
          state.grid[writeRow][c] = state.grid[r][c];
          state.grid[r][c] = null;
        }
        writeRow = writeRow - 1;
      }
    }
    var emptyCount = writeRow + 1;
    for (var fillRow = 0; fillRow < emptyCount; fillRow++) {
      var tile = makeTile(randomType());
      tile.spawnRow = fillRow - emptyCount;
      state.grid[fillRow][c] = tile;
    }
  }
}

function shuffleBoard() {
  var allTiles = [];
  for (var r = 0; r < ROWS; r++) {
    for (var c = 0; c < COLS; c++) { allTiles.push(state.grid[r][c]); }
  }

  var success = false;
  var attempts = 0;
  while (!success && attempts < 200) {
    attempts = attempts + 1;
    // Fisher–Yates shuffle
    for (var i = allTiles.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var temp = allTiles[i];
      allTiles[i] = allTiles[j];
      allTiles[j] = temp;
    }
    var index = 0;
    for (var sr = 0; sr < ROWS; sr++) {
      for (var sc = 0; sc < COLS; sc++) {
        state.grid[sr][sc] = allTiles[index];
        index = index + 1;
      }
    }
    success = (findMatches().length === 0 && findPossibleMove() !== null);
  }

  // Fallback: recolour tiles in place if the existing mix can't make a playable board.
  while (!success) {
    for (var rr = 0; rr < ROWS; rr++) {
      for (var rc = 0; rc < COLS; rc++) {
        var newType = randomType();
        var ok = false;
        while (!ok) {
          newType = randomType();
          ok = true;
          if (rc >= 2 && state.grid[rr][rc - 1].type === newType && state.grid[rr][rc - 2].type === newType) { ok = false; }
          if (rr >= 2 && state.grid[rr - 1][rc].type === newType && state.grid[rr - 2][rc].type === newType) { ok = false; }
        }
        state.grid[rr][rc].type = newType;
      }
    }
    success = (findMatches().length === 0 && findPossibleMove() !== null);
  }
}

/* =========================================================
   RENDERING THE GRID
   ========================================================= */
function setTilePosition(el, r, c) {
  el.style.transform = 'translate(' + (c * 100) + '%, ' + (r * 100) + '%)';
}

function applyTileType(el, type) {
  el.classList.remove('t0', 't1', 't2', 't3', 't4', 't5', 't6', 't7');
  el.classList.add('t' + type);
  el.firstChild.innerHTML = foodIcon(TYPES[type].key);   // built-in drawing
  el.setAttribute('aria-label', TYPES[type].name);
  el._type = type;
}

function createTileElement(tile) {
  var el = document.createElement('div');
  el.className = 'tile';
  var face = document.createElement('div');
  face.className = 'face';
  el.appendChild(face);
  applyTileType(el, tile.type);
  return el;
}

function render() {
  for (var r = 0; r < ROWS; r++) {
    for (var c = 0; c < COLS; c++) {
      var tile = state.grid[r][c];
      if (tile === null) { continue; }

      var el = tileElements.get(tile.id);
      if (el === undefined) {
        el = createTileElement(tile);
        tileElements.set(tile.id, el);
        var startRow = (tile.spawnRow !== null) ? tile.spawnRow : r;
        el.classList.add('no-anim');
        setTilePosition(el, startRow, c);
        el._r = startRow;
        el._c = c;
        tilesLayer.appendChild(el);
        void el.offsetWidth; // force layout so the drop transition starts from above the board
        el.classList.remove('no-anim');
        tile.spawnRow = null;
      }

      if (el._type !== tile.type) { applyTileType(el, tile.type); }

      var distance = Math.abs(r - el._r) + Math.abs(c - el._c);
      var duration = 0.26;
      if (distance > 1) { duration = Math.min(0.2 + distance * 0.05, 0.62); }
      el.style.transitionDuration = duration + 's';

      setTilePosition(el, r, c);
      el._r = r;
      el._c = c;
    }
  }
  updateSelectionVisual();
}

function elementAt(pos) {
  var tile = state.grid[pos.r][pos.c];
  if (tile === null) { return null; }
  var el = tileElements.get(tile.id);
  return el === undefined ? null : el;
}

function updateSelectionVisual() {
  tileElements.forEach(function (el) { el.classList.remove('selected'); });
  if (state.selected !== null) {
    var el = elementAt(state.selected);
    if (el !== null) { el.classList.add('selected'); }
  }
}

function clearMatchedTiles(positions) {
  for (var i = 0; i < positions.length; i++) {
    var pos = positions[i];
    var tile = state.grid[pos.r][pos.c];
    if (tile === null) { continue; }
    var el = tileElements.get(tile.id);
    if (el !== undefined) {
      el.classList.add('popping');
      tileElements.delete(tile.id);
      (function (doomed) {
        setTimeout(function () { if (doomed.parentNode) { doomed.parentNode.removeChild(doomed); } }, 260);
      })(el);
    }
    state.grid[pos.r][pos.c] = null;
  }
}

// Builds a bouncing flight path between the edge of the garden and the bird's landing spot.
// All distances are relative to the landing spot, in the garden's own (unzoomed) pixels.
// The drawings face left, so a bird flying rightwards is mirrored until it turns to the feeder.
function flightKeyframes(el, spotKey, side, direction) {
  var pos = positionInWorld(spotEls[spotKey]);
  var W = sceneEl.clientWidth;
  var H = sceneEl.clientHeight;
  var birdW = el.offsetWidth > 0 ? el.offsetWidth : W * 0.09;

  var edgeX = (side === 'left') ? -(pos.x + birdW * 1.5) : (W - pos.x + birdW * 1.5);
  var edgeY = H * 0.14 - pos.y;          // enter and leave high in the sky
  var bounce = H * 0.05;                 // the dipping, bounding flight of small garden birds
  var towardsSide = (side === 'left') ? -1 : 1;

  function frame(offset, x, y, rotate, sx, sy) {
    return {
      offset: offset,
      transform: 'translate(' + x.toFixed(1) + 'px, ' + y.toFixed(1) + 'px) rotate(' + rotate + 'deg) scale(' + sx + ', ' + sy + ')',
      easing: 'ease-in-out'
    };
  }

  var frames = [];
  var i;
  var p;
  if (direction === 'in') {
    // Flying from the side towards the feeder: face the direction of travel.
    var travelFacing = (side === 'left') ? -1 : 1;
    var approachX = towardsSide * birdW * 0.7;
    var approachY = -H * 0.09;
    var stops = [0, 0.2, 0.4, 0.6];
    for (i = 0; i < stops.length; i++) {
      p = stops[i] / 0.78;
      var x = edgeX + (approachX - edgeX) * p;
      var y = edgeY + (approachY - edgeY) * p + (i % 2 === 1 ? bounce : -bounce * 0.4);
      frames.push(frame(stops[i], x, y, 0, travelFacing, 1));
    }
    // Flare: pitch up and brake just above the peg...
    frames.push(frame(0.78, approachX, approachY, travelFacing === 1 ? 10 : -10, travelFacing, 1));
    // ...turn to face the feeder and drop on to the perch with a little squash.
    frames.push(frame(0.9, 0, 2, 0, 1.08, 0.9));
    frames.push(frame(1, 0, 0, 0, 1, 1));
  } else {
    // Taking off: hop up, turn towards the exit side, then bound away and off-screen.
    var exitFacing = (side === 'left') ? 1 : -1;
    frames.push(frame(0, 0, 0, 0, 1, 1));
    frames.push(frame(0.12, 0, -H * 0.06, 0, 0.95, 1.05));
    frames.push(frame(0.24, towardsSide * birdW * 0.6, -H * 0.12, exitFacing === 1 ? 8 : -8, exitFacing, 1));
    var outStops = [0.45, 0.7, 1];
    for (i = 0; i < outStops.length; i++) {
      p = (outStops[i] - 0.24) / 0.76;
      var ox = towardsSide * birdW * 0.6 + (edgeX - towardsSide * birdW * 0.6) * p;
      var oy = -H * 0.12 + (edgeY + H * 0.12) * p + (i === 0 ? bounce : (i === 1 ? -bounce * 0.4 : 0));
      frames.push(frame(outStops[i], ox, oy, 0, exitFacing, 1));
    }
  }
  return frames;
}


/* =========================================================
   HUD / BACKYARD UPDATES
   ========================================================= */
function updateHUD() {
  var lv = currentLevel();
  tokenCountEl.textContent = String(state.tokens - feathersInFlight);

  for (var i = 0; i < state.feeders.length; i++) {
    var feeder = state.feeders[i];
    var cap = kitCapacity(i);
    fillEls[i].style.height = (Math.min(feeder.amount / cap, 1) * 100) + '%';
    countEls[i].textContent = feeder.amount + '/' + cap;
    countEls[i].classList.toggle('full', feeder.amount >= cap);

    var target = lv.targets[i];
    var shown = Math.min(state.attracted[i], target);
    progEls[i].textContent = shown >= target ? '✓' : String(shown);
    barEls[i].style.width = (shown / target * 100) + '%';
    chipEls[i].classList.toggle('done', shown >= target);
  }

  renderSpillPiles();

  movesCountEl.textContent = String(state.moves);
  movesPillEl.classList.toggle('low', state.moves <= 5);
  movesPillEl.classList.toggle('urgent', state.moves <= 3 && state.moves > 0 && !state.ended);
  updateSun(false);

  var overlayTokens = document.getElementById('overlayTokens');
  if (overlayTokens !== null) { overlayTokens.textContent = '🪶 ' + state.tokens; }
}

// Draws each lawn pile as a little mound of grains and shows its count.
function renderSpillPiles() {
  for (var p = 0; p < PILE_SPOTS.length; p++) {
    var key = PILE_SPOTS[p];
    var pile = state.piles[key];
    var dotsEl = pileDotsEls[key];
    var needed = Math.min(pile.amount * 3, 36);   // a few grains per spilled item make a proper mound
    while (dotsEl.children.length > needed) {
      dotsEl.removeChild(dotsEl.lastChild);
    }
    for (var i = dotsEl.children.length; i < needed; i++) {
      var dot = document.createElement('span');
      dot.className = 'seed-dot dot-' + pile.food;
      var height = Math.random();                  // mound: wide at the bottom, narrow on top
      var spread = 0.9 - height * 0.6;
      dot.style.left = (50 + (Math.random() - 0.5) * spread * 90) + '%';
      dot.style.top = (80 - height * 60) + '%';
      dot.style.transform = 'rotate(' + Math.floor(Math.random() * 180) + 'deg)';
      dotsEl.appendChild(dot);
    }
    pileCountEls[key].innerHTML = '<span class="pc-ico">' + foodIcon(pile.food) + '</span>×' + pile.amount;
    pileCountEls[key].classList.toggle('show', pile.amount > 0);
  }
}

function pulse(el, className, ms) {
  el.classList.remove(className);
  void el.offsetWidth;
  el.classList.add(className);
  setTimeout(function () { el.classList.remove(className); }, ms);
}

// icon: an emoji or one of this file's bird drawings. sub: optional second line.
function showToast(message, icon, sub, longer) {
  while (toastsEl.children.length >= 3) { toastsEl.removeChild(toastsEl.firstChild); }
  var toast = document.createElement('div');
  toast.className = 'toast' + (sub ? ' toast-rich' : '');
  var ico = document.createElement('span');
  ico.className = 'ico';
  ico.innerHTML = icon; // fixed strings from this file, never user input
  var text = document.createElement('span');
  text.className = 'toast-text';
  var title = document.createElement('span');
  title.className = 'toast-title';
  title.textContent = message;
  text.appendChild(title);
  if (sub) {
    var subEl = document.createElement('span');
    subEl.className = 'toast-sub';
    subEl.textContent = sub;
    text.appendChild(subEl);
  }
  toast.appendChild(ico);
  toast.appendChild(text);
  toastsEl.appendChild(toast);
  setTimeout(function () {
    toast.classList.add('out');
    setTimeout(function () { if (toast.parentNode) { toast.parentNode.removeChild(toast); } }, 380);
  }, longer ? 4200 : 2600);
}

// Feathers still flying up to the total: the counter shows them only once they arrive.
var feathersInFlight = 0;

// A '+N 🪶' score pops up where the bird was, then sweeps up into the feather total, which ticks up as it lands.
function flyFeathersToTotal(fromEl, amount) {
  var phoneRect = phoneEl.getBoundingClientRect();
  var from = fromEl.getBoundingClientRect();
  var to = tokenPillEl.getBoundingClientRect();
  var x0 = from.left - phoneRect.left + from.width / 2;
  var y0 = from.top - phoneRect.top + from.height * 0.35;
  var x1 = to.left - phoneRect.left + to.width / 2;
  var y1 = to.top - phoneRect.top + to.height / 2;
  var el = document.createElement('div');
  el.className = 'feather-score';
  el.textContent = '+' + amount + ' 🪶';
  el.style.left = x0 + 'px';
  el.style.top = y0 + 'px';
  phoneEl.appendChild(el);
  feathersInFlight = feathersInFlight + amount;
  updateHUD();
  var dx = x1 - x0, dy = y1 - y0;
  var arrive = function () {
    if (el.parentNode) { el.parentNode.removeChild(el); }
    feathersInFlight = Math.max(0, feathersInFlight - amount);
    updateHUD();
    pulse(tokenPillEl, 'bump', 280);
  };
  if (typeof el.animate !== 'function') { arrive(); return; }
  var anim = el.animate([
    { transform: 'translate(-50%, -50%) scale(0.5)', opacity: 0, offset: 0 },
    { transform: 'translate(-50%, -80%) scale(1.15)', opacity: 1, offset: 0.14 },
    { transform: 'translate(-50%, -90%) scale(1)', opacity: 1, offset: 0.38 },
    { transform: 'translate(calc(-50% + ' + (dx * 0.35) + 'px), calc(-50% + ' + (dy * 0.55 - 30) + 'px)) scale(0.9)', opacity: 1, offset: 0.66 },
    { transform: 'translate(calc(-50% + ' + dx + 'px), calc(-50% + ' + dy + 'px)) scale(0.55)', opacity: 0.85, offset: 1 }
  ], { duration: 1500, easing: 'ease-in-out', fill: 'forwards' });
  anim.onfinish = arrive;
}

function floatAtElement(targetEl, text, variant) {
  var phoneRect = phoneEl.getBoundingClientRect();
  var rect = targetEl.getBoundingClientRect();
  var floater = document.createElement('div');
  floater.className = 'floater' + (variant ? ' ' + variant : '');
  floater.textContent = text;
  floater.style.left = (rect.left - phoneRect.left + rect.width / 2) + 'px';
  floater.style.top = (rect.top - phoneRect.top + rect.height / 2) + 'px';
  phoneEl.appendChild(floater);
  setTimeout(function () { if (floater.parentNode) { floater.parentNode.removeChild(floater); } }, 1150);
}
