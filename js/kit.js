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
  { key: 'ornament', slot: 'ornament', name: 'Ornament',   standard: 'No ornament',          icon: '🗿' }
];
var FEEDER_SLOT_KEYS = ['feederA', 'feederB', 'table'];   // feeder index 0, 1, 2 → kit slot

function freshEquipped() { return { feederA: null, feederB: null, table: null, water: null, planting: null, ornament: null }; }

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
  var index = FEEDER_SPOTS.indexOf(spot);
  if (index !== -1) {
    var item = kitFeederItem(index);
    if (item && item.perk && item.perk.moreFeathers && item.perk.food === state.feeders[index].food) { extra = extra + item.perk.moreFeathers; }
  }
  return 1 + extra;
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
var STANDARD_ART = { feederA: 'standardfeeder', feederB: 'standardfeeder', table: 'simpletable' };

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
  var water = kitItem('water');
  sceneEl.setAttribute('data-water', water ? water.id : '');
  kitWaterEl.innerHTML = KIT_DRAW[water ? water.id : 'waterdish'](lv.season);   // built-in drawings; the plain dish shows in summer
  var plant = kitItem('planting');
  kitPlantingEl.innerHTML = plant ? itemArt(plant, lv.season) : '';
  var orn = kitItem('ornament');
  kitOrnamentEl.innerHTML = orn ? itemArt(orn, lv.season) : '';
  kitOrnamentEl.setAttribute('data-kit', orn ? orn.id : '');
}
