/* Birdfeeder: menu screens
   Splash, main menu, map, store, options and their buttons.
*/
'use strict';

/* =========================================================
   MENU SCREENS: splash → menu → map → garden
   ========================================================= */
var GAME_TITLE = REGION.gameTitle;


function mapProject(lon, lat) {
  var pr = REGION.map.projection;
  return [(lon + pr.lonOffset) * pr.lonScale * pr.scale, (pr.latTop - lat) * pr.scale];
}

function coastPath(points) {
  var d = '';
  for (var i = 0; i < points.length; i++) {
    var xy = mapProject(points[i][0], points[i][1]);
    d = d + (i === 0 ? 'M' : 'L') + xy[0].toFixed(1) + ' ' + xy[1].toFixed(1) + ' ';
  }
  return d + 'Z';
}

// A little bird feeder on a pole, planted at the location.
function feederPin(place, selected) {
  var xy = mapProject(place.lon, place.lat);
  var locked = !isUnlocked(place);
  var pin =
    '<g class="map-pin' + (locked ? ' locked' : ' open') + (selected ? ' selected' : '') + '" data-place="' + place.id + '" transform="translate(' + xy[0].toFixed(1) + ' ' + xy[1].toFixed(1) + ') scale(1.45)">' +
      '<circle class="pin-hit" cx="0" cy="-10" r="13"/>' +
      (selected ? '<ellipse class="pin-glow" cx="0" cy="0" rx="9" ry="3.2"/>' : '') +
      '<ellipse cx="0" cy="0.4" rx="4.2" ry="1.4" fill="rgba(61,74,58,0.25)"/>' +
      '<rect x="-0.7" y="-20" width="1.4" height="20" rx="0.6" class="pin-pole"/>' +
      '<path d="M0 -19.5 L4.2 -19.5 L4.2 -18" class="pin-arm" fill="none" stroke-width="0.9"/>' +
      '<rect x="2.2" y="-16.8" width="4" height="7.4" rx="1" class="pin-tube"/>' +
      '<rect x="2.9" y="-13.6" width="2.6" height="3.6" rx="0.6" class="pin-seed"/>' +
      '<path d="M1.6 -16.6 Q4.2 -19.6 6.8 -16.6 Z" class="pin-cap"/>' +
      '<rect x="1.8" y="-9.6" width="4.8" height="1.1" rx="0.5" class="pin-cap"/>' +
      (locked ? '<text x="-6.5" y="-12" class="pin-lock">🔒</text>' : '') +
      '<text class="pin-label ' + place.labelSide + '" x="' + (place.labelSide === 'right' ? 9 : -6) + '" y="-3">' + place.short + '</text>' +
    '</g>';
  return pin;
}


/* ---- My Garden: choose what goes in each slot. One setup for every location. ---- */
var gardenReturn = 'menu';    // 'level': opened from a level's intro card, so Back restarts that level
var gardenOpenSlot = null;    // the slot whose choices are showing

function perkLine(item) {
  if (!item) { return ''; }
  return item.effect || 'Just for looks';
}

var previewSeason = null;   // season shown in My Garden's preview (starts at the current level's)

function gardenPreviewHtml(season) {
  var parts = '';
  var place = function (cls, svg) { return '<div class="gp-item ' + cls + '">' + svg + '</div>'; };
  for (var f = 0; f < 3; f++) {
    var slot = KIT_SLOTS[f];
    if (!kitSlotOpen(slot)) { continue; }
    var item = kitItem(slot.key);
    parts = parts + place('gp-' + slot.key, item ? itemArt(item, season) : KIT_DRAW[STANDARD_ART[slot.key]](season));
  }
  var water = kitItem('water');
  if (water || season === 'summer') { parts = parts + place('gp-water gp-' + (water ? water.id : 'waterdish'), KIT_DRAW[water ? water.id : 'waterdish'](season)); }
  var plant = kitItem('planting');
  if (plant) { parts = parts + place('gp-planting', itemArt(plant, season)); }
  var orn = kitItem('ornament');
  if (orn) { parts = parts + place('gp-ornament gp-' + orn.id, itemArt(orn, season)); }
  var tabs = '';
  for (var t = 0; t < ALL_SEASONS.length; t++) {
    var sn = ALL_SEASONS[t];
    tabs = tabs + '<button type="button" class="gp-tab' + (sn === season ? ' on' : '') + '" data-season="' + sn + '">' + SEASON_ICONS[sn] + ' ' + SEASON_NAMES[sn] + '</button>';
  }
  return '<div class="gp-tabs">' + tabs + '</div><div class="gp" data-season="' + season + '"><div class="gp-branch"></div>' + parts + '<div class="gp-lawn"></div></div>';
}

function renderGarden() {
  if (previewSeason === null) { previewSeason = currentLevel().season; }
  var html = gardenPreviewHtml(previewSeason) +
    '<p class="store-intro">Choose what goes in each spot. Your garden setup comes with you to every location.</p><div class="kit-list">';
  for (var i = 0; i < KIT_SLOTS.length; i++) {
    var s = KIT_SLOTS[i];
    var open = kitSlotOpen(s);
    var item = kitItem(s.key);
    var art = item ? itemArt(item) : STANDARD_ART[s.key] ? KIT_DRAW[STANDARD_ART[s.key]]() : '<span class="kit-emoji">' + s.icon + '</span>';
    var sub = !open ? kitSlotOpensText(s) : item ? perkLine(item) : 'Standard';
    html = html + '<button class="kit-row' + (open ? '' : ' locked') + (gardenOpenSlot === s.key ? ' open' : '') + '" type="button" data-slot="' + s.key + '"' + (open ? '' : ' disabled') + '>' +
      '<span class="kit-art">' + art + '</span>' +
      '<span class="kit-text"><small>' + s.name + '</small><b>' + (item ? item.name : s.standard) + '</b><em>' + sub + '</em></span>' +
      '<span class="kit-chev">' + (open ? (gardenOpenSlot === s.key ? '▴' : 'Change') : '🔒') + '</span>' +
    '</button>';
    if (open && gardenOpenSlot === s.key) {
      var stdArt = STANDARD_ART[s.key] ? '<span class="kit-art small">' + KIT_DRAW[STANDARD_ART[s.key]]() + '</span>' : '<span class="kit-emoji">' + s.icon + '</span>';
      var choices = '<button class="kit-choice' + (item ? '' : ' on') + '" type="button" data-pick="" data-for="' + s.key + '">' + stdArt + '<span>' + s.standard + '</span></button>';
      var any = false;
      for (var k = 0; k < STORE_ITEMS.length; k++) {
        var it = STORE_ITEMS[k];
        if (it.slot !== s.slot || !state.owned[it.id]) { continue; }
        any = true;
        var elsewhere = '';
        for (var o = 0; o < KIT_SLOTS.length; o++) {
          if (KIT_SLOTS[o].key !== s.key && state.equipped[KIT_SLOTS[o].key] === it.id) { elsewhere = ' (moves from ' + KIT_SLOTS[o].name + ')'; }
        }
        choices = choices + '<button class="kit-choice' + (item && item.id === it.id ? ' on' : '') + '" type="button" data-pick="' + it.id + '" data-for="' + s.key + '">' +
          '<span class="kit-art small">' + itemArt(it) + '</span><span>' + it.name + elsewhere + '</span></button>';
      }
      if (!any) { choices = choices + '<p class="kit-none">Nothing for this spot yet. <button type="button" class="kit-link" data-go="store">Visit the Store</button></p>'; }
      html = html + '<div class="kit-choices">' + choices + '</div>';
    }
  }
  byId('gardenBody').innerHTML = html + '</div>'; // built from constants in this file
}

function openGarden(from) {
  gardenReturn = from;
  gardenOpenSlot = null;
  previewSeason = null;
  showScreen('garden');
}

byId('gardenBody').addEventListener('click', function (e) {
  var tab = e.target.closest('[data-season]');
  if (tab !== null && tab.classList.contains('gp-tab')) { previewSeason = tab.getAttribute('data-season'); renderGarden(); return; }
  var go = e.target.closest('[data-go]');
  if (go !== null) { showScreen('store'); return; }
  var pick = e.target.closest('[data-pick]');
  if (pick !== null) {
    equipItem(pick.getAttribute('data-for'), pick.getAttribute('data-pick') || null);
    gardenOpenSlot = null;
    var keep = byId('gardenBody').scrollTop;
    renderGarden();
    byId('gardenBody').scrollTop = keep;
    return;
  }
  var row = e.target.closest('[data-slot]');
  if (row !== null && !row.disabled) {
    var key = row.getAttribute('data-slot');
    gardenOpenSlot = gardenOpenSlot === key ? null : key;
    renderGarden();
  }
});

byId('gardenBack').addEventListener('click', function () {
  if (gardenReturn === 'level') { showScreen(null); gameStarted = true; startLevel(); }   // back to the level, set up with the new kit
  else { showScreen('menu'); }
});

var STORE_SECTIONS = [
  { id: 'feeders',   title: 'Feeders' },
  { id: 'optics',    title: 'Optics', note: 'How close you get when a bird lands.' },
  { id: 'clothing',  title: 'Birder\'s clothing', note: 'Worn by you, not seen in the garden.' },
  { id: 'water',     title: 'Water' },
  { id: 'planting',  title: 'Planting', note: 'Each one helps in its own season.' },
  { id: 'ornaments', title: 'Ornaments', note: 'Just for looks.' }
];

// keepScroll: re-drawing after a purchase, so stay where the player was.
function renderStore(keepScroll) {
  var body = byId('storeBody');
  var scroll = body.scrollTop;
  byId('storeTokens').textContent = '🪶 ' + formatNumber(state.tokens);
  var html = '<p class="store-intro">Spend your feathers on feeders, water, planting and ornaments. More appear as you see more species. ' +
    'New things go straight into your garden if there\'s a free spot; swap them around in My Garden.</p>';
  for (var s = 0; s < STORE_SECTIONS.length; s++) {
    var sec = STORE_SECTIONS[s];
    html = html + '<div class="store-section">' + sec.title + (sec.note ? ' <small>' + sec.note + '</small>' : '') + '</div><div class="store-grid">';
    for (var i = 0; i < STORE_ITEMS.length; i++) {
      var item = STORE_ITEMS[i];
      if (item.section !== sec.id) { continue; }
      var onSale = storeItemOnSale(item);
      var owned = state.owned[item.id] === true;
      var isNew = onSale && !owned && !state.storeSeen[item.id];
      var cls = owned ? 'owned' : onSale ? 'on-sale' : 'locked';
      var badge = owned ? '<span class="store-tag owned">Owned ✓</span>'
        : isNew ? '<span class="store-tag new">New</span>'
        : !onSale ? '<span class="store-tag">🔒 ' + item.unlock.species + ' species</span>' : '';
      var foot;
      if (owned) {
        var where = null;
      for (var ks = 0; ks < KIT_SLOTS.length; ks++) { if (state.equipped[KIT_SLOTS[ks].key] === item.id) { where = KIT_SLOTS[ks].name; } }
      var worn = item.slot === 'cap' || item.slot === 'jacket';
      foot = '<div class="store-owned">' + (where ? (worn ? 'You\'re wearing it' : 'In your garden: ' + where) : (worn ? 'In your wardrobe' : 'In your shed')) + '</div>';
      } else if (!onSale) {
        foot = '<div class="store-price"><span class="feather">🪶</span>' + formatNumber(item.price) + '</div>' +
               '<div class="store-need">See ' + (item.unlock.species - speciesSeen()) + ' more species</div>';
      } else if (state.tokens >= item.price) {
        foot = '<button class="store-buy" type="button" data-buy="' + item.id + '"><span class="feather">🪶</span>' + formatNumber(item.price) + '</button>';
      } else {
        foot = '<div class="store-price short"><span class="feather">🪶</span>' + formatNumber(item.price) + '</div>' +
               '<div class="store-need">' + formatNumber(item.price - state.tokens) + ' more feathers</div>';
      }
      html = html +
        '<div class="store-card ' + cls + '" data-item="' + item.id + '">' + badge +
          '<div class="store-art">' + itemArt(item) + '</div>' +
          '<div class="store-name">' + item.name + '</div>' +
          '<div class="store-desc">' + item.desc + '</div>' + foot +
        '</div>';
    }
    html = html + '</div>';
  }
  body.innerHTML = html; // built from constants and numbers in this file
  body.scrollTop = keepScroll ? scroll : 0;
  // Everything on sale has now been seen, so the menu's dot can go.
  for (var k = 0; k < STORE_ITEMS.length; k++) { if (storeItemOnSale(STORE_ITEMS[k])) { state.storeSeen[STORE_ITEMS[k].id] = true; } }
  saveGame();
}

function buyItem(id) {
  var item = STORE_ITEMS.filter(function (it) { return it.id === id; })[0];
  if (!item || state.owned[id] || !storeItemOnSale(item) || state.tokens < item.price) { return; }
  askConfirm('🛒', 'Buy the ' + item.name + '?',
    'It costs ' + formatNumber(item.price) + ' feathers. You have ' + formatNumber(state.tokens) + '.',
    'Buy it', false, function () {
      state.tokens = state.tokens - item.price;
      state.owned[id] = true;
      state.storeAnnounced[id] = true;
      var placed = kitAutoPlace(item);
      saveGame();
      renderStore(true);
      var card = byId('storeBody').querySelector('[data-item="' + id + '"]');
      if (card !== null) { pulse(card, 'bought', 700); }
    });
}

byId('storeBody').addEventListener('click', function (e) {
  var btn = e.target.closest('[data-buy]');
  if (btn !== null) { buyItem(btn.getAttribute('data-buy')); }
});

var screenEls = { splash: byId('screenSplash'), menu: byId('screenMenu'), map: byId('screenMap'), options: byId('screenOptions'), store: byId('screenStore'), garden: byId('screenGarden') };
var mapSvgEl = byId('mapSvg');
var mapCardEl = byId('mapCard');
var hudHomeEl = byId('hudHome');
var gameStarted = false;
var selectedPlace = START_LOCATION;

function showScreen(name) {
  for (var key in screenEls) {
    if (Object.prototype.hasOwnProperty.call(screenEls, key)) {
      screenEls[key].classList.toggle('hidden', key !== name);
    }
  }
  if (name === 'menu') { renderMenu(); }
  if (name === 'map') { renderMap(); }
  if (name === 'options') { renderOptions(); }
  if (name === 'store') { renderStore(); }
  if (name === 'garden') { renderGarden(); }
}

function renderOptions() {
  var lv = currentLevel();
  var loc = currentLocation();
  byId('optSeason').textContent = loc.name + ' · ' + SEASON_ICONS[lv.season] + ' ' + SEASON_NAMES[lv.season];
  var done = 0;
  for (var i = 0; i < LOCATIONS.length; i++) { if (progressOf(LOCATIONS[i].id).done) { done = done + 1; } }
  byId('optYears').textContent = done + ' of ' + LOCATIONS.length + ' locations';
  byId('optUnlockAll').checked = state.unlockAll;
  byId('optTokens').textContent = '🪶 ' + state.tokens;
  byId('optJournal').textContent = speciesSeen() + ' of ' + BIRD_ORDER.length + ' species seen';
}

// Simple yes/no dialog. onConfirm runs only if the player presses the confirm button.
var confirmEl = byId('confirm');
var pendingConfirm = null;
function askConfirm(icon, title, text, okLabel, danger, onConfirm) {
  byId('confirmIcon').textContent = icon;
  byId('confirmTitle').textContent = title;
  byId('confirmText').textContent = text;
  var ok = byId('confirmOk');
  ok.textContent = okLabel;
  ok.classList.toggle('danger', danger === true);
  pendingConfirm = onConfirm;
  confirmEl.classList.remove('hidden');
}
function closeConfirm() {
  confirmEl.classList.add('hidden');
  pendingConfirm = null;
}
byId('confirmCancel').addEventListener('click', closeConfirm);
confirmEl.addEventListener('click', function (e) { if (e.target === confirmEl) { closeConfirm(); } });
byId('confirmOk').addEventListener('click', function () {
  var action = pendingConfirm;
  closeConfirm();
  if (action !== null) { action(); }
});

function showMenuNote(text) {
  var note = byId('menuNote');
  note.textContent = text;
  pulse(note, 'show', 3200);
}

// Stops the current garden (timers, birds, binoculars) so the next Play starts a fresh level.
function abandonGarden() {
  state.session = state.session + 1;
  for (var i = 0; i < state.timers.length; i++) { clearTimeout(state.timers[i]); }
  state.timers = [];
  clearHint();
  state.ended = true;
  gameStarted = false;
}

// New Game: back to Spring with no Feather Tokens. The Bird Journal (your life list) is kept.
function newGame() {
  abandonGarden();
  state.progress = freshProgress();
  state.opened = {};
  state.locationId = START_LOCATION;
  selectedPlace = START_LOCATION;
  state.tokens = 0;
  saveGame();
  showScreen('menu');
  showMenuNote('New game ready: Spring at the London Terrace. Your journal is safe.');
}

// Start afresh: wipes everything, including the Bird Journal.
function clearEverything() {
  abandonGarden();
  state.progress = freshProgress();
  state.locationId = START_LOCATION;
  selectedPlace = START_LOCATION;
  state.unlockAll = false;
  state.tokens = 0;
  state.journal = {};
  state.firstFood = {};
  state.firstSeason = {};
  state.firstPlace = {};
  state.unread = {};
  state.opened = {};
  state.slotsSeen = 0;
  state.owned = {};
  state.equipped = freshEquipped();
  state.storeSeen = {};
  state.storeAnnounced = {};
  try { window.localStorage.removeItem(SAVE_KEY); } catch (err) { /* storage unavailable */ }
  saveGame();
  updateJournalBadge();
  showScreen('menu');
  showMenuNote('Everything has been cleared. Fresh start!');
}

function enterGarden(placeId) {
  var id = placeId || state.locationId;
  if (gameStarted && id !== state.locationId) { abandonGarden(); }
  if (id !== state.locationId) {
    state.locationId = id;
    saveGame();
  }
  showScreen(null);
  if (!gameStarted) {
    gameStarted = true;
    startLevel();
  }
}

function renderSplash() {
  byId('splashTitle').textContent = GAME_TITLE;
  byId('splashKicker').textContent = REGION.splashKicker;
  splashSeason = seasonNow();
  screenEls.splash.setAttribute('data-season', splashSeason);
  startSplashBirds();
  var w = SPLASH_WEATHER[splashSeason];
  var sky = byId('splashWeather');
  sky.innerHTML = '';
  for (var i = 0; i < w.count; i++) {
    var bit = document.createElement('span');
    bit.className = 'particle particle-' + w.particle;
    if (w.particle === 'leaf') { bit.textContent = Math.random() < 0.5 ? '🍂' : '🍁'; }
    if (w.particle === 'snow' || w.particle === 'seed') {
      var size = w.particle === 'snow' ? 0.5 + Math.random() * 1.1 : 1.2 + Math.random() * 1.2;
      bit.style.width = size + 'cqw';
      bit.style.height = size + 'cqw';
    }
    bit.style.left = (Math.random() * 100) + '%';
    bit.style.animationDuration = (w.slowest - Math.random() * (w.slowest - w.fastest)) + 's';
    bit.style.animationDelay = (-Math.random() * w.slowest) + 's';
    bit.style.setProperty('--drift', ((Math.random() - 0.5) * w.drift).toFixed(1) + 'cqw');
    sky.appendChild(bit);
  }
}

/* ---- Splash weather follows the player's real season ---- */
// Meteorological seasons by month (northern hemisphere). ?season=summer in the URL previews another.
var SEASON_BY_MONTH = ['winter', 'winter', 'spring', 'spring', 'spring', 'summer', 'summer', 'summer', 'autumn', 'autumn', 'autumn', 'winter'];
var SPLASH_WEATHER = {
  spring: { particle: 'petal', count: 18, fastest: 11, slowest: 18, drift: 36 },   // blossom drifting down
  summer: { particle: 'seed',  count: 16, fastest: 14, slowest: 22, drift: 40 },   // thistledown floating up
  autumn: { particle: 'leaf',  count: 12, fastest: 10, slowest: 16, drift: 34 },   // leaves tumbling down
  winter: { particle: 'snow',  count: 26, fastest: 9,  slowest: 17, drift: 30 }    // snow
};
var splashSeason = 'winter';

function seasonNow() {
  var asked = null;
  try { asked = new URLSearchParams(window.location.search).get('season'); } catch (e) { asked = null; }
  if (asked && SPLASH_WEATHER[asked.toLowerCase()]) { return asked.toLowerCase(); }
  return SEASON_BY_MONTH[new Date().getMonth()];
}

// Birds for the splash branch: ones you could see in the current season.
function splashSeasonBirds() {
  var list = [];
  for (var i = 0; i < BIRD_ORDER.length; i++) {
    var d = BIRDS[BIRD_ORDER[i]];
    if (d.where !== 'event' && d.seasons.indexOf(splashSeason) !== -1) { list.push(BIRD_ORDER[i]); }
  }
  return list;
}

/* ---- Splash branch: two birds hop along it, turn round when they meet,
        and when one hops off the end a different species hops in. ---- */
var SPLASH_START_X = [30, 70];       // % across the screen
var SPLASH_MIN_GAP = 21;             // closest two birds get before both turn round
var SPLASH_OFF = 16;                 // beyond 0–100 by this much = off screen
var splashBirds = [];

// Name tags fade out while two of them would overlap, and back in once clear.
function watchSplashTags() {
  if (!splashVisible()) { return; }
  var a = splashBirds[0], b = splashBirds[1];
  var clash = false;
  if (a && b) {
    var ra = a.el.querySelector('.tag').getBoundingClientRect();
    var rb = b.el.querySelector('.tag').getBoundingClientRect();
    clash = ra.left < rb.right + 4 && rb.left < ra.right + 4;
  }
  for (var i = 0; i < splashBirds.length; i++) { splashBirds[i].el.classList.toggle('tag-off', clash); }
  requestAnimationFrame(watchSplashTags);
}

function startSplashBirds() {
  var host = byId('splashBirds');
  host.innerHTML = '';
  splashBirds = [];
  // The region's featured birds first, if they're about this season; then others that are.
  var starters = [];
  for (var i = 0; i < REGION.splashBirds.length; i++) {
    if (BIRDS[REGION.splashBirds[i].id].seasons.indexOf(splashSeason) !== -1) { starters.push(REGION.splashBirds[i]); }
  }
  var pool = splashSeasonBirds();
  while (starters.length < 2 && pool.length > 0) {
    var k = pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
    if (!starters.some(function (s) { return s.id === k; })) { starters.push({ id: k, tag: BIRDS[k].name }); }
  }
  for (var n = 0; n < 2 && n < starters.length; n++) {
    addSplashBird(starters[n].id, starters[n].tag, SPLASH_START_X[n], n === 0 ? 1 : -1, false);
  }
  requestAnimationFrame(watchSplashTags);
}

function splashVisible() { return !screenEls.splash.classList.contains('hidden'); }

function addSplashBird(kind, tag, x, dir, entering) {
  var def = BIRDS[kind];
  var el = document.createElement('div');
  el.className = 'sp-bird';
  el.setAttribute('aria-hidden', 'true');
  el.style.fontSize = (22 * def.size).toFixed(2) + 'cqw';
  var hop = document.createElement('span');
  hop.className = 'sp-hop';
  var body = document.createElement('span');
  body.className = 'sp-body';
  body.innerHTML = def.svg; // built-in drawing
  hop.appendChild(body);
  var label = document.createElement('span');
  label.className = 'tag';
  label.textContent = tag;
  el.appendChild(hop);
  el.appendChild(label);
  var b = { kind: kind, el: el, hop: hop, body: body, x: x, dir: dir, hopsLeft: entering ? 99 : 0, entering: entering, timer: null };
  placeSplashBird(b, false);
  faceSplashBird(b);
  byId('splashBirds').appendChild(el);
  splashBirds.push(b);
  b.timer = setTimeout(function () { splashTick(b); }, entering ? 60 : 900 + Math.random() * 900);
  return b;
}

// The branch tilts up to the right, so birds sit a little higher as they go right.
function placeSplashBird(b, animate) {
  b.el.style.transition = animate ? '' : 'none';
  b.el.style.left = b.x.toFixed(1) + '%';
  b.el.style.setProperty('--rise', ((b.x - 50) * 0.035).toFixed(2) + 'cqw');
  if (!animate) { void b.el.offsetWidth; b.el.style.transition = ''; }
}

function faceSplashBird(b) {
  b.body.style.transform = b.dir === 1 ? 'scaleX(-1)' : 'none';   // drawings face left
  setPeckDirection(b.hop, b.dir);
}

function turnSplashBird(b) {
  b.dir = -b.dir;
  faceSplashBird(b);
  pulse(b.hop, 'turning', 220);
}

function otherSplashBird(b) {
  for (var i = 0; i < splashBirds.length; i++) { if (splashBirds[i] !== b) { return splashBirds[i]; } }
  return null;
}

function splashTick(b) {
  b.timer = null;
  if (splashBirds.indexOf(b) === -1 || !splashVisible()) { return; }
  var next = 700;
  var roll = Math.random();
  var other = otherSplashBird(b);

  if (b.hopsLeft > 0) {
    var target = b.x + b.dir * (4 + Math.random() * 4);
    if (!b.entering && (target < 6 || target > 94) && b.x >= 6 && b.x <= 94 && Math.random() < 0.6) {
      turnSplashBird(b);                                // usually think better of it at the end of the branch
      b.hopsLeft = 0;
      b.timer = setTimeout(function () { splashTick(b); }, 600 + Math.random() * 600);
      return;
    }
    // Meeting the other bird head-on (or catching it up): both turn round.
    if (other !== null && !other.entering && Math.abs(other.x - target) < SPLASH_MIN_GAP && (other.x - b.x) * b.dir > 0) {
      turnSplashBird(b);
      if (other.dir === -b.dir) { /* already heading away */ } else { turnSplashBird(other); }
      b.hopsLeft = 0;
      next = 500 + Math.random() * 500;
    } else {
      b.x = target;
      placeSplashBird(b, true);
      pulse(b.hop, 'hopping', 300);
      b.hopsLeft = b.hopsLeft - 1;
      if (b.entering && b.x > 8 && b.x < 92) { b.entering = false; b.hopsLeft = Math.min(b.hopsLeft, 1 + Math.floor(Math.random() * 3)); }
      if (b.x < -SPLASH_OFF || b.x > 100 + SPLASH_OFF) { replaceSplashBird(b); return; }
      next = b.hopsLeft > 0 ? 300 : 500 + Math.random() * 900;
    }
  } else if (roll < 0.55) {
    b.hopsLeft = 2 + Math.floor(Math.random() * 5);   // a burst of hops; no stopping at the ends, so birds can hop away
    next = 120;
  } else if (roll < 0.72) {
    turnSplashBird(b);
    next = 500 + Math.random() * 700;
  } else if (roll < 0.9) {
    pulse(b.hop, 'pecking', 700);                      // peck at the branch
    next = 800 + Math.random() * 600;
  } else {
    next = 900 + Math.random() * 1200;
  }
  b.timer = setTimeout(function () { splashTick(b); }, next);
}

// A bird has hopped off one end: a different species hops in from either end.
function replaceSplashBird(gone) {
  splashBirds.splice(splashBirds.indexOf(gone), 1);
  gone.el.parentNode.removeChild(gone.el);
  var other = splashBirds[0] || null;
  var choices = splashSeasonBirds().filter(function (k) { return k !== gone.kind && (other === null || k !== other.kind); });
  var kind = choices[Math.floor(Math.random() * choices.length)];
  var fromLeft = Math.random() < 0.5;
  // Don't hop in right on top of the bird that's still here.
  if (other !== null && (fromLeft ? other.x < 35 : other.x > 65)) { fromLeft = !fromLeft; }
  setTimeout(function () {
    if (!splashVisible()) { return; }
    addSplashBird(kind, BIRDS[kind].name, fromLeft ? -SPLASH_OFF + 1 : 100 + SPLASH_OFF - 1, fromLeft ? 1 : -1, true);
  }, 600 + Math.random() * 1400);
}

// A random bird perches on the Play button: new species, spot and facing each visit to the menu.
var lastPerchBird = null;
var perchTimer = null;
var perchState = null;

// Little life loop: hop along in short bursts, pause, peck, turn round at the ends.
function perchTick() {
  perchTimer = null;
  if (perchState === null || screenEls.menu.classList.contains('hidden')) { return; }   // stop once the player moves on
  var ps = perchState;
  var next = 700;
  var roll = Math.random();

  if (ps.hopsLeft > 0) {
    var step = 4 + Math.random() * 4;            // % of the button width per hop
    var target = ps.pos + ps.dir * step;
    if (target < 10 || target > 90) {
      turnPerch(ps);                              // reached an end: turn round
      ps.hopsLeft = 0;
      next = 450;
    } else {
      ps.pos = target;
      ps.el.style.left = ps.pos.toFixed(1) + '%';
      pulse(ps.hop, 'hopping', 300);
      ps.hopsLeft = ps.hopsLeft - 1;
      next = ps.hopsLeft > 0 ? 300 : 500 + Math.random() * 900;
    }
  } else if (roll < 0.55) {
    ps.hopsLeft = 2 + Math.floor(Math.random() * 4);   // start a burst of hops
    next = 120;
  } else if (roll < 0.75) {
    turnPerch(ps);
    next = 500 + Math.random() * 700;
  } else if (roll < 0.92) {
    pulse(ps.hop, 'pecking', 700);                // peck at the button
    next = 800 + Math.random() * 600;
  } else {
    next = 900 + Math.random() * 1200;            // just sit and look around
  }
  perchTimer = setTimeout(perchTick, next);
}

function turnPerch(ps) {
  ps.dir = -ps.dir;
  // Drawings face left (dir -1); mirror when heading right.
  ps.body.style.transform = ps.dir === 1 ? 'scaleX(-1)' : 'none';
  setPeckDirection(ps.hop, ps.dir);
  pulse(ps.hop, 'turning', 220);
}

// Pecking tips the bird towards its beak, so the tilt follows the way it faces.
function setPeckDirection(hopEl, dir) {
  hopEl.style.setProperty('--peck', dir === 1 ? '18deg' : '-18deg');
  hopEl.style.setProperty('--peck-small', dir === 1 ? '4deg' : '-4deg');
}

function perchMenuBird() {
  var btn = byId('menuPlay');
  var old = btn.querySelector('.menu-perch');
  if (old !== null) { btn.removeChild(old); }
  if (perchTimer !== null) { clearTimeout(perchTimer); perchTimer = null; }
  var choices = [];
  for (var i = 0; i < BIRD_ORDER.length; i++) {
    if (BIRD_ORDER[i] !== lastPerchBird && BIRDS[BIRD_ORDER[i]].where !== 'event') { choices.push(BIRD_ORDER[i]); }
  }
  var kind = choices[Math.floor(Math.random() * choices.length)];
  lastPerchBird = kind;
  var def = BIRDS[kind];
  var perch = document.createElement('span');
  perch.className = 'menu-perch';
  perch.setAttribute('aria-hidden', 'true');
  var pos = 14 + Math.random() * 72;
  var dir = Math.random() < 0.5 ? 1 : -1;
  perch.style.left = pos.toFixed(1) + '%';
  perch.style.fontSize = (14 * def.size).toFixed(2) + 'cqw';
  var hop = document.createElement('span');
  hop.className = 'menu-perch-hop';
  var body = document.createElement('span');
  body.className = 'menu-perch-body';
  body.style.transform = dir === 1 ? 'scaleX(-1)' : 'none';   // drawings face left; mirror when facing right
  body.innerHTML = def.svg; // built-in drawing
  hop.appendChild(body);
  perch.appendChild(hop);
  btn.appendChild(perch);
  setPeckDirection(hop, dir);
  perchState = { el: perch, hop: hop, body: body, pos: pos, dir: dir, hopsLeft: 0 };
  perchTimer = setTimeout(perchTick, 900);
}

function renderMenu() {
  byId('menuPlayIcon').innerHTML = BIRDS[REGION.menuBird].svg; // built-in drawing
  byId('menuTitle').textContent = GAME_TITLE;
  byId('menuKicker').textContent = REGION.edition;
  if (!screenEls.menu.classList.contains('hidden')) { perchMenuBird(); }
  var lv = currentLevel();
  byId('menuPlaySub').textContent = (gameStarted ? 'Continue: ' : '') + currentLocation().name + ' · ' +
    SEASON_ICONS[lv.season] + ' ' + SEASON_NAMES[lv.season];
  byId('menuJournalSub').textContent = speciesSeen() + ' of ' + BIRD_ORDER.length + ' species seen';
  byId('storeDot').classList.toggle('show', storeHasUnseen());
  byId('menuTokens').textContent = '🪶 ' + state.tokens;
}

function placeById(id) { return LOCATION_BY_ID[id] || LOCATIONS[0]; }

function renderMap() {
  var map = REGION.map;
  var seaRect = ' x="' + map.sea.x + '" y="' + map.sea.y + '" width="' + map.sea.width + '" height="' + map.sea.height + '"';
  mapSvgEl.setAttribute('viewBox', map.viewBox);
  mapSvgEl.setAttribute('aria-label', map.ariaLabel);
  var svg =
    '<defs>' +
      '<pattern id="mapWaves" width="16" height="9" patternUnits="userSpaceOnUse">' +
        '<path d="M0 6 Q4 3 8 6 T16 6" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="0.6"/>' +
      '</pattern>' +
    '</defs>' +
    '<rect' + seaRect + ' fill="#cde4ec"/>' +
    '<rect' + seaRect + ' fill="url(#mapWaves)"/>';
  for (var bg = 0; bg < map.background.length; bg++) {
    svg = svg + '<path d="' + coastPath(map.background[bg]) + '" class="map-ireland"/>';
  }
  for (var i = 0; i < map.land.length; i++) {
    svg = svg + '<path d="' + coastPath(map.land[i]) + '" class="map-land"/>';
  }
  // Draw the selected pin last so it sits on top.
  for (var p = 0; p < LOCATIONS.length; p++) {
    if (LOCATIONS[p].id !== selectedPlace) { svg = svg + feederPin(LOCATIONS[p], false); }
  }
  svg = svg + feederPin(placeById(selectedPlace), true);
  mapSvgEl.innerHTML = svg; // built from constants in this file
  renderMapCard();
}

function renderMapCard() {
  var place = placeById(selectedPlace);
  var open = isUnlocked(place);
  var prog = progressOf(place.id);
  var lv = place.levels[prog.level];
  var html =
    '<div class="mc-head"><div>' +
      '<div class="mc-name">' + place.fullName + '</div>' +
      '<div class="mc-region">Year ' + place.year + ' · ' + place.region + '</div>' +
    '</div>' + (open ? '<span class="mc-open">' + (prog.done ? '✓ Complete' : 'Open') + '</span>' : '<span class="mc-lock">🔒 Locked</span>') + '</div>' +
    '<p class="mc-desc">' + place.desc + '</p>' +
    '<div class="mc-row"><span>Look out for</span><b>' + place.birds + '</b></div>';
  if (open) {
    var playingHere = gameStarted && place.id === state.locationId;
    html = html + '<button class="mc-btn" type="button" data-action="enter">' +
      (playingHere ? 'Back to the garden' : 'Enter the garden') + ' · ' + SEASON_ICONS[lv.season] + ' ' + SEASON_NAMES[lv.season] + '</button>';
  } else {
    var rows = unlockRequirements(place);
    html = html + '<div class="mc-need"><div class="mc-need-title">To unlock</div>';
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      html = html + '<div class="mc-req' + (row.met ? ' met' : '') + '"><span class="mc-tick">' + (row.met ? '✓' : '') + '</span>' +
        '<span class="mc-req-text">' + row.text + '</span>' +
        (typeof row.have === 'number' ? '<b>' + formatNumber(Math.min(row.have, row.need)) + ' / ' + formatNumber(row.need) + '</b>' : '') +
      '</div>';
    }
    html = html + '</div>';
  }
  mapCardEl.innerHTML = html; // built from constants and numbers in this file
}

// Splash: tap anywhere (or press a key) to continue.
screenEls.splash.addEventListener('click', function () { showScreen('menu'); });
document.addEventListener('keydown', function (e) {
  if (!screenEls.splash.classList.contains('hidden') && (e.key === 'Enter' || e.key === ' ')) { showScreen('menu'); }
});

byId('menuPlay').addEventListener('click', function () { showScreen('map'); });
byId('menuJournal').addEventListener('click', function () { openJournal(true); });
byId('mapBack').addEventListener('click', function () { showScreen('menu'); });
byId('optionsBack').addEventListener('click', function () { showScreen('menu'); });
byId('storeBack').addEventListener('click', function () { showScreen('menu'); });
byId('menuStore').addEventListener('click', function () { showScreen('store'); });
byId('menuGarden').addEventListener('click', function () { openGarden('menu'); });
byId('menuOptions').addEventListener('click', function () { showScreen('options'); });
byId('menuNewGame').addEventListener('click', function () {
  askConfirm('🌱', 'Start a new game?',
    'You\'ll go back to Spring at the London Terrace, every location resets and your Feather Tokens go back to 0. Your Bird Journal is kept.',
    'New game', false, newGame);
});
byId('optReset').addEventListener('click', function () {
  askConfirm('⚠️', 'Clear everything?',
    'This deletes your Bird Journal, Feather Tokens and progress at every location. It can\'t be undone.',
    'Clear all', true, clearEverything);
});
hudHomeEl.addEventListener('click', function () {
  closeJournal();
  selectedPlace = state.locationId;
  showScreen('map');
});
byId('menuPlay').addEventListener('click', function () { selectedPlace = state.locationId; renderMap(); }, true);
byId('optUnlockAll').addEventListener('change', function (e) {
  state.unlockAll = e.target.checked === true;
  if (!isUnlocked(currentLocation())) { abandonGarden(); state.locationId = START_LOCATION; }
  saveGame();
  renderOptions();
});

mapSvgEl.addEventListener('click', function (e) {
  var pin = e.target.closest('[data-place]');
  if (pin === null) { return; }
  selectedPlace = pin.getAttribute('data-place');
  renderMap();
});
mapCardEl.addEventListener('click', function (e) {
  var btn = e.target.closest('[data-action="enter"]');
  if (btn !== null) { enterGarden(selectedPlace); }
});
