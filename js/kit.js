/* Birdfeeder: garden kit (My Garden)
   What the player has placed in each garden slot, the perks those items
   give during a level, and how each item is drawn in the garden.
   One setup applies at every location.
*/
'use strict';

// The garden's slots, in the order My Garden lists them. 'feeders' = how many feeder slots
// a level must have before this one is in use (the bird table is the third).
var KIT_SLOTS = [
  { key: 'feederA',  slot: 'feeder',   name: 'Feeder 1',   standard: 'Standard tube feeder', icon: '🫙', feeders: 1 },
  { key: 'feederB',  slot: 'feeder',   name: 'Feeder 2',   standard: 'Standard tube feeder', icon: '🫙', feeders: 2 },
  { key: 'table',    slot: 'table',    name: 'Bird table', standard: 'Simple bird table',    icon: '🏠', feeders: 3 },
  { key: 'water',    slot: 'water',    name: 'Water',      standard: 'A dish in summer only', icon: '💧' },
  { key: 'planting', slot: 'planting', name: 'Planting',   standard: 'Nothing planted yet',  icon: '🌱' },
  { key: 'ornament', slot: 'ornament', name: 'Ornament',   standard: 'No ornament',          icon: '🗿' },
  { key: 'optics',   slot: 'optics',   name: 'Optics',     standard: 'Standard binoculars',  icon: '🔭' },
  { key: 'cap',      slot: 'cap',      name: 'Cap',        standard: 'Bare-headed',          icon: '🧢' },
  { key: 'jacket',   slot: 'jacket',   name: 'Jacket',     standard: 'Your old fleece',      icon: '🧥' }
];
var FEEDER_SLOT_KEYS = ['feederA', 'feederB', 'table'];   // feeder index 0, 1, 2 → kit slot

function freshEquipped() { return { feederA: null, feederB: null, table: null, water: null, planting: null, ornament: null, optics: null, cap: null, jacket: null }; }

function storeItemById(id) {
  for (var i = 0; i < STORE_ITEMS.length; i++) { if (STORE_ITEMS[i].id === id) { return STORE_ITEMS[i]; } }
  return null;
}

// The item placed in a slot, if the player still owns it.
function kitItem(key) {
  var id = state.equipped[key];
  return id && state.owned[id] ? storeItemById(id) : null;
}

// A slot can be used once the player has had that many feeder slots.
function kitSlotOpen(slotDef) { return !slotDef.feeders || state.slotsSeen >= slotDef.feeders || state.unlockAll; }

// Where a slot first opens, from the level data: "in Summer at the London Terrace".
function kitSlotOpensText(slotDef) {
  for (var l = 0; l < LOCATIONS.length; l++) {
    for (var v = 0; v < LOCATIONS[l].levels.length; v++) {
      var lv = LOCATIONS[l].levels[v];
      if (lv.feeders.length >= slotDef.feeders) { return 'Opens in ' + SEASON_NAMES[lv.season] + ' at the ' + LOCATIONS[l].name; }
    }
  }
  return '';
}

function equipItem(key, id) {
  if (id !== null) {
    // An item can only be in one place: move it out of any other slot first.
    for (var k in state.equipped) { if (state.equipped[k] === id) { state.equipped[k] = null; } }
  }
  state.equipped[key] = id;
  saveGame();
}

// After buying: put it straight into an empty slot of its kind, if there is one. Returns the slot.
function kitAutoPlace(item) {
  for (var i = 0; i < KIT_SLOTS.length; i++) {
    var s = KIT_SLOTS[i];
    if (s.slot === item.slot && !kitItem(s.key)) { equipItem(s.key, item.id); return s; }
  }
  return null;
}

/* ---- Perks during a level ---- */
function kitFeederItem(index) { return kitItem(FEEDER_SLOT_KEYS[index]); }

// Food level at which a feeder starts attracting birds.
function kitArrivalLevel(index) {
  var item = kitFeederItem(index);
  return item && item.perk && item.perk.arriveAt ? item.perk.arriveAt : FEEDER_ARRIVAL_LEVEL;
}

// How much a feeder holds before matches spill to the lawn.
function kitCapacity(index) {
  var item = kitFeederItem(index);
  return item && item.perk && item.perk.capacity ? item.perk.capacity : FEEDER_CAP;
}

// Extra board tiles of one food: feeders that boost the food they hold, planting in its season.
function kitTileBoost(food, lv) {
  var boost = 1;
  for (var i = 0; i < lv.feeders.length; i++) {
    var item = kitFeederItem(i);
    if (item && item.perk && item.perk.moreTiles === food && lv.feeders[i] === food) { boost = boost * (1 + item.perk.by); }
  }
  var plant = kitItem('planting');
  if (plant && plant.perk && plant.perk.season === lv.season && plant.perk.moreTiles === food) { boost = boost * (1 + plant.perk.by); }
  return boost;
}

// Feather multiplier for a bird that fed at this spot: water helps every visitor; some feeders help their own.
function kitFeatherMultiplier(spot) {
  var extra = 0;
  var water = kitItem('water');
  if (water && water.perk) {
    extra = extra + (currentLevel().season === 'winter' && water.perk.winter ? water.perk.winter : water.perk.moreFeathers || 0);
  }
  kitClothing(currentLevel().season).forEach(function (item) { extra = extra + item.perk.moreFeathers; });
  var index = FEEDER_SPOTS.indexOf(spot);
  if (index !== -1) {
    var item = kitFeederItem(index);
    if (item && item.perk && item.perk.moreFeathers && item.perk.food === state.feeders[index].food) { extra = extra + item.perk.moreFeathers; }
  }
  return 1 + extra;
}

// What you wear: a cap for spring and summer, a jacket for autumn and winter. Never drawn in the garden.
function kitClothing(season) {
  var worn = [];
  ['cap', 'jacket'].forEach(function (key) {
    var item = kitItem(key);
    if (item && item.perk && item.perk.seasons.indexOf(season) !== -1) { worn.push(item); }
  });
  return worn;
}

// Rarer birds (low weight) come more often while you're dressed for the season.
var RARE_WEIGHT = 5;
function kitRareBoost(season) {
  var boost = 1;
  kitClothing(season).forEach(function (item) { boost = boost * (1 + item.perk.rare); });
  return boost;
}

// How far the binocular view zooms in on a bird.
function kitBinoZoom() {
  var optic = kitItem('optics');
  return optic && optic.perk && optic.perk.zoom ? optic.perk.zoom : BINO_ZOOM;
}

// The view through your optics: two round lenses for binoculars, one big circle for a scope.
function opticsSvg(optic) {
  var scope = optic && optic.perk && optic.perk.view === 'scope';
  var tint = optic && optic.perk && optic.perk.tint ? optic.perk.tint : '#151b17';
  var lenses = scope ? [[75, 50, 40]] : [[54, 50, 33], [96, 50, 33]];
  var cut = '', edge = '', glint = '';
  for (var i = 0; i < lenses.length; i++) {
    var L = lenses[i];
    cut = cut + '<circle cx="' + L[0] + '" cy="' + L[1] + '" r="' + L[2] + '" fill="#000"/>';
    edge = edge + '<circle cx="' + L[0] + '" cy="' + L[1] + '" r="' + (L[2] - 6) + '" fill="#000"/>';
    glint = glint + '<path d="M' + (L[0] - L[2] * 0.7) + ' ' + (L[1] - L[2] * 0.4) + ' A' + (L[2] * 0.8) + ' ' + (L[2] * 0.8) + ' 0 0 1 ' + (L[0] - L[2] * 0.25) + ' ' + (L[1] - L[2] * 0.82) + '" stroke="rgba(255,255,255,0.3)" stroke-width="1.2" fill="none" stroke-linecap="round"/>';
  }
  var reticle = scope ? '<circle cx="75" cy="50" r="40.5" fill="none" stroke="' + tint + '" stroke-width="2"/>' : '';
  return '<svg viewBox="0 0 150 100" preserveAspectRatio="xMidYMid slice">' +
    '<defs>' +
      '<filter id="binoSoft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.1"/></filter>' +
      '<filter id="binoBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4.5"/></filter>' +
      '<mask id="binoMask" maskUnits="userSpaceOnUse" x="-100" y="-100" width="350" height="300"><rect x="-100" y="-100" width="350" height="300" fill="#fff"/><g filter="url(#binoSoft)">' + cut + '</g></mask>' +
      '<mask id="binoEdge" maskUnits="userSpaceOnUse" x="-100" y="-100" width="350" height="300"><rect x="-100" y="-100" width="350" height="300" fill="#fff"/><g filter="url(#binoBlur)">' + edge + '</g></mask>' +
    '</defs>' +
    '<rect x="-100" y="-100" width="350" height="300" fill="#141a16" opacity="0.4" mask="url(#binoEdge)"/>' +
    '<rect x="-100" y="-100" width="350" height="300" fill="' + tint + '" mask="url(#binoMask)"/>' + reticle + glint +
  '</svg>';
}

/* ---- Drawing the kit in the garden ---- */
var kitWaterEl = byId('waterDish');
var kitPlantingEl = byId('kitPlanting');
var kitOrnamentEl = byId('kitOrnament');

// Each item's drawing (js/kit-art.js). Planting shows its own season on cards, the heated bath its winter look.
var ITEM_CARD_SEASON = { bulbs: 'spring', lavender: 'summer', elderberry: 'autumn', holly: 'winter', heatedbath: 'winter' };
function itemArt(item, season) {
  if (!item) { return ''; }
  if (KIT_DRAW[item.id]) { return KIT_DRAW[item.id](season || ITEM_CARD_SEASON[item.id] || 'summer'); }
  return item.svg;   // a region's item without a full drawing keeps its simple icon
}
// The standard kit, drawn the same way, for empty slots.
var STANDARD_ART = { feederA: 'standardfeeder', feederB: 'standardfeeder', table: 'simpletable', optics: 'standardbinos' };

// Called at the start of every level (after the season is set).
function applyKitScene(lv) {
  var hangers = [document.querySelector('.hanger-seed'), document.querySelector('.hanger-worm'), byId('birdTable')];
  for (var i = 0; i < hangers.length; i++) {
    var item = kitFeederItem(i);
    hangers[i].setAttribute('data-kit', item ? item.id : '');
  }
  for (var m = 0; m < 2; m++) {
    // The dashed line on a tube marks the level at which birds start to come.
    feederEls[m].querySelector('.meter-line').style.bottom = (kitArrivalLevel(m) / kitCapacity(m) * 100) + '%';
  }
  var optic = kitItem('optics');
  var oldSvg = binoEl.querySelector(':scope > svg');
  if (oldSvg !== null && binoEl.getAttribute('data-optic') !== (optic ? optic.id : '')) {
    oldSvg.outerHTML = opticsSvg(optic);   // built-in drawing
    binoEl.setAttribute('data-optic', optic ? optic.id : '');
  }
  var water = kitItem('water');
  sceneEl.setAttribute('data-water', water ? water.id : '');
  kitWaterEl.innerHTML = KIT_DRAW[water ? water.id : 'waterdish'](lv.season);   // built-in drawings; the plain dish shows in summer
  var plant = kitItem('planting');
  kitPlantingEl.innerHTML = plant ? itemArt(plant, lv.season) : '';
  var orn = kitItem('ornament');
  kitOrnamentEl.innerHTML = orn ? itemArt(orn, lv.season) : '';
  kitOrnamentEl.setAttribute('data-kit', orn ? orn.id : '');
}
