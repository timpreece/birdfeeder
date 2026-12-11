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

function kitSvg(viewBox, inner) {
  return '<svg viewBox="' + viewBox + '" preserveAspectRatio="xMidYMax meet" aria-hidden="true">' + inner + '</svg>';
}

// Planting changes with the season; ornaments and water are drawn the same all year (snow aside).
var KIT_ART = {
  bulbs: function (season) {
    var leaves = '<g fill="none" stroke="' + (season === 'autumn' ? '#b5a25a' : '#5f9a4a') + '" stroke-width="2.4" stroke-linecap="round">' +
      '<path d="M10 60 Q8 46 12 36"/><path d="M18 60 Q20 44 16 32"/><path d="M30 60 Q28 42 32 30"/><path d="M42 60 Q44 46 40 36"/><path d="M52 60 Q54 48 50 40"/></g>';
    var flowers = season !== 'spring' ? '' :
      '<g><path d="M12 30 l-4 -4 4 -3 4 3 z M12 30 l-5 1 1 -5 z" fill="#f4d23c"/><circle cx="12" cy="29" r="2.4" fill="#f09a2a"/>' +
      '<path d="M32 26 l-4 -4 4 -3 4 3 z" fill="#f4d23c"/><circle cx="32" cy="25" r="2.4" fill="#f09a2a"/>' +
      '<ellipse cx="17" cy="30" rx="3" ry="5" fill="#9b7fd0"/><ellipse cx="41" cy="33" rx="3" ry="5" fill="#9b7fd0"/><ellipse cx="50" cy="37" rx="3" ry="5" fill="#f3f0ff"/></g>';
    var soil = '<ellipse cx="31" cy="61" rx="30" ry="4" fill="#7a5a3e"/>';
    return kitSvg('0 0 62 64', soil + (season === 'winter' ? '<g stroke="#5f9a4a" stroke-width="2.4" stroke-linecap="round"><path d="M14 60 V54 M30 60 V52 M46 60 V55"/></g>' : leaves) + flowers);
  },
  lavender: function (season) {
    var spike = { spring: '#8aa08a', summer: '#8a68c4', autumn: '#9a8a9a', winter: '#a0a8a0' }[season];
    var stems = '';
    for (var i = 0; i < 9; i++) {
      var x = 6 + i * 6.2, top = 26 + (i % 3) * 5;
      stems = stems + '<path d="M' + x + ' 58 Q' + (x + (i % 2 ? 2 : -2)) + ' ' + (top + 14) + ' ' + x + ' ' + top + '" stroke="#7d9a72" stroke-width="1.6" fill="none"/>' +
        (season === 'winter' ? '' : '<ellipse cx="' + x + '" cy="' + (top + 3) + '" rx="2.2" ry="6" fill="' + spike + '"/>');
    }
    return kitSvg('0 0 62 64', '<ellipse cx="31" cy="58" rx="29" ry="8" fill="#97ae8c"/>' + stems + '<ellipse cx="31" cy="61" rx="30" ry="3.5" fill="#7a5a3e"/>');
  },
  elderberry: function (season) {
    var leaves = season === 'winter' ? '' :
      '<g fill="' + (season === 'autumn' ? '#8f9a4a' : '#5f8f46') + '"><ellipse cx="18" cy="30" rx="16" ry="12"/><ellipse cx="40" cy="26" rx="18" ry="14"/><ellipse cx="30" cy="42" rx="24" ry="12"/></g>';
    var twigs = '<g stroke="#6d4f36" stroke-width="2.2" fill="none" stroke-linecap="round"><path d="M30 62 V34 M30 46 L16 30 M30 40 L46 22 M30 50 L48 40"/></g>';
    var extra = '';
    if (season === 'summer') { extra = '<g fill="#fbf7e6"><circle cx="18" cy="24" r="5"/><circle cx="42" cy="18" r="6"/><circle cx="48" cy="34" r="5"/></g>'; }
    if (season === 'autumn') { extra = '<g fill="#3a2440"><circle cx="16" cy="34" r="2.2"/><circle cx="20" cy="36" r="2.2"/><circle cx="18" cy="39" r="2.2"/><circle cx="42" cy="30" r="2.2"/><circle cx="46" cy="32" r="2.2"/><circle cx="44" cy="35" r="2.2"/><circle cx="40" cy="34" r="2.2"/></g>'; }
    return kitSvg('0 0 62 64', twigs + leaves + extra + '<ellipse cx="31" cy="62" rx="22" ry="3" fill="#7a5a3e"/>');
  },
  holly: function (season) {
    var leaf = function (x, y, r) {
      return '<path transform="translate(' + x + ' ' + y + ') rotate(' + r + ')" d="M0 -8 L3 -5 L6 -6 L5 -2 L8 0 L5 2 L6 6 L3 5 L0 8 L-3 5 L-6 6 L-5 2 L-8 0 L-5 -2 L-6 -6 L-3 -5 Z" fill="#2f6a3a"/>';
    };
    var bush = '<ellipse cx="31" cy="40" rx="27" ry="20" fill="#2a5a33"/>' + leaf(14, 30, 20) + leaf(28, 22, -10) + leaf(44, 28, 35) + leaf(20, 44, 60) + leaf(40, 44, -30) + leaf(31, 36, 5);
    var berries = (season === 'winter' || season === 'autumn')
      ? '<g fill="#d8342c"><circle cx="22" cy="34" r="2.4"/><circle cx="25" cy="36" r="2.4"/><circle cx="38" cy="30" r="2.4"/><circle cx="41" cy="33" r="2.4"/>' + (season === 'winter' ? '<circle cx="32" cy="44" r="2.4"/><circle cx="16" cy="42" r="2.4"/><circle cx="46" cy="42" r="2.4"/>' : '') + '</g>' : '';
    var snow = season === 'winter' ? '<path d="M8 32 Q20 18 31 20 Q44 18 54 32 Q44 26 31 27 Q18 26 8 32 Z" fill="#ffffff"/>' : '';
    return kitSvg('0 0 62 64', bush + berries + snow + '<ellipse cx="31" cy="61" rx="24" ry="3" fill="#7a5a3e"/>');
  },
  gnome: function () {
    return kitSvg('0 0 40 64',
      '<ellipse cx="20" cy="62" rx="14" ry="2.5" fill="rgba(0,0,0,0.15)"/>' +
      '<path d="M8 60 Q8 40 20 38 Q32 40 32 60 Z" fill="#5a8ac0"/>' +
      '<rect x="8" y="50" width="24" height="3" fill="#6b4a2c"/>' +
      '<path d="M12 60 h7 v2 h-8 z M21 60 h7 v2 h-8 z" fill="#5a3a24"/>' +
      '<path d="M11 32 Q20 52 29 32 Z" fill="#f4f1ea"/>' +
      '<circle cx="20" cy="29" r="6" fill="#f1c9a5"/><circle cx="20" cy="31" r="1.8" fill="#e59a8a"/>' +
      '<path d="M11 27 Q20 -6 29 27 Z" fill="#d9483c"/>');
  },
  heron: function () {
    return kitSvg('0 0 40 80',
      '<ellipse cx="20" cy="78" rx="12" ry="2" fill="rgba(0,0,0,0.15)"/>' +
      '<path d="M16 50 L14 78 M23 50 L25 78" stroke="#c9a24a" stroke-width="1.8"/>' +
      '<ellipse cx="20" cy="44" rx="11" ry="8" fill="#9aa4ac"/>' +
      '<path d="M28 44 L38 50 L30 48 Z" fill="#7d878f"/>' +
      '<path d="M14 40 Q8 28 14 18 Q18 12 15 6" stroke="#c7cdd2" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<circle cx="15" cy="6" r="4" fill="#e6e9ec"/><path d="M14 3 L22 1" stroke="#1d1d1d" stroke-width="1.6" stroke-linecap="round"/>' +
      '<path d="M11 6 L1 7.5 L11 8 Z" fill="#e0b23a"/><circle cx="14" cy="5.5" r="0.9" fill="#111"/>');
  },
  sundial: function () {
    return kitSvg('0 0 40 64',
      '<ellipse cx="20" cy="62" rx="14" ry="2.5" fill="rgba(0,0,0,0.15)"/>' +
      '<rect x="8" y="56" width="24" height="6" rx="1.5" fill="#b9b2a4"/>' +
      '<path d="M14 56 L16 30 H24 L26 56 Z" fill="#cfc8ba"/>' +
      '<ellipse cx="20" cy="29" rx="15" ry="4.5" fill="#d9d2c4"/><ellipse cx="20" cy="28" rx="12" ry="3" fill="#b8a06a"/>' +
      '<path d="M20 28 L20 20 L27 28 Z" fill="#8a6f3a"/>');
  },
  bughotel: function () {
    return kitSvg('0 0 40 64',
      '<ellipse cx="20" cy="62" rx="15" ry="2.5" fill="rgba(0,0,0,0.15)"/>' +
      '<path d="M3 24 L20 12 L37 24 Z" fill="#7a5134"/>' +
      '<rect x="6" y="24" width="28" height="36" fill="#a87650"/>' +
      '<rect x="8" y="26" width="24" height="10" fill="#e3c9a0"/><g fill="#8a6a44"><circle cx="11" cy="31" r="2"/><circle cx="16" cy="31" r="2"/><circle cx="21" cy="31" r="2"/><circle cx="26" cy="31" r="2"/><circle cx="30" cy="31" r="1.6"/></g>' +
      '<rect x="8" y="38" width="11" height="9" fill="#6b4a2c"/><rect x="21" y="38" width="11" height="9" fill="#c7a26a"/>' +
      '<path d="M9 40 h9 M9 43 h9 M9 46 h9" stroke="#8a6a44" stroke-width="1"/><g fill="#7a5a36"><circle cx="24" cy="41" r="1.5"/><circle cx="29" cy="41" r="1.5"/><circle cx="26.5" cy="44.5" r="1.5"/></g>' +
      '<rect x="8" y="49" width="24" height="9" fill="#5a3e28"/><g fill="#d9b886"><ellipse cx="13" cy="53.5" rx="3" ry="2.5"/><ellipse cx="20" cy="53.5" rx="3" ry="2.5"/><ellipse cx="27" cy="53.5" rx="3" ry="2.5"/></g>');
  },
  hedgehog: function (season) {
    return kitSvg('0 0 48 40',
      '<ellipse cx="24" cy="38" rx="22" ry="2.5" fill="rgba(0,0,0,0.15)"/>' +
      '<path d="M3 38 Q3 8 24 7 Q45 8 45 38 Z" fill="#9a6a44"/>' +
      '<path d="M6 30 H42 M5 23 H43 M9 16 H39" stroke="#7a5134" stroke-width="1.4"/>' +
      '<path d="M18 38 Q18 26 24 26 Q30 26 30 38 Z" fill="#3a2a1e"/>' +
      (season === 'winter' ? '<path d="M8 18 Q24 2 40 18 Q32 12 24 12 Q16 12 8 18 Z" fill="#ffffff"/>' : '<path d="M6 34 l4 -4 M38 34 l4 -3" stroke="#c7a04a" stroke-width="1.6" stroke-linecap="round"/>'));
  }
};

var WATER_ART = {
  waterdish: '<i></i>',
  fountain: kitSvg('0 0 60 40',
    '<ellipse cx="30" cy="34" rx="28" ry="6" fill="#b9b2a4"/><ellipse cx="30" cy="31" rx="24" ry="4.5" fill="#8ec8e8"/>' +
    '<rect x="27" y="12" width="6" height="20" rx="2" fill="#cfc8ba"/><ellipse cx="30" cy="12" rx="8" ry="2.5" fill="#d9d2c4"/>' +
    '<g class="fountain-drops" fill="#bfe3f5"><circle cx="24" cy="8" r="1.4"/><circle cx="30" cy="4" r="1.6"/><circle cx="36" cy="8" r="1.4"/></g>' +
    '<rect x="25" y="22" width="10" height="3" rx="1" fill="#5d6b74"/><circle cx="30" cy="23.5" r="1" fill="#f2c230"/>'),
  heatedbath: kitSvg('0 0 60 52',
    '<path d="M22 50 L25 26 H35 L38 50 Z" fill="#cfc8ba"/><rect x="18" y="48" width="24" height="4" rx="1.5" fill="#b9b2a4"/>' +
    '<path d="M6 20 Q30 34 54 20 Z" fill="#d9d2c4"/><ellipse cx="30" cy="20" rx="24" ry="5" fill="#8ec8e8"/>' +
    '<g class="bath-steam" stroke="#ffffff" stroke-width="1.6" fill="none" stroke-linecap="round" opacity="0.8"><path d="M22 14 q-3 -4 0 -8"/><path d="M30 12 q3 -4 0 -8"/><path d="M38 14 q-3 -4 0 -8"/></g>')
};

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
  kitWaterEl.innerHTML = water ? WATER_ART[water.id] : '<i></i>';   // built-in drawings
  var plant = kitItem('planting');
  kitPlantingEl.innerHTML = plant && KIT_ART[plant.id] ? KIT_ART[plant.id](lv.season) : '';
  var orn = kitItem('ornament');
  kitOrnamentEl.innerHTML = orn && KIT_ART[orn.id] ? KIT_ART[orn.id](lv.season) : '';
  kitOrnamentEl.setAttribute('data-kit', orn ? orn.id : '');
}
