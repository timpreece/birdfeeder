/* Birdfeeder: the garden
   Seasons and scenery, feeders and spillage piles, which birds come and
   how they fly, feed and scatter, the event bird and the binoculars.
*/
'use strict';

/* =========================================================
   SEASONAL SCENE
   ========================================================= */
var SEASON_DECOR = {
  spring: { leaves: ['🌸', '🍃', '🌸'], particle: 'petal', count: 8 },
  summer: { leaves: ['🍃', '🍃', '🍃'], particle: null,    count: 0 },
  autumn: { leaves: ['🍂', '🍁', '🍂'], particle: 'leaf',  count: 7 },
  winter: { leaves: ['', '', ''],       particle: 'snow',  count: 24 }
};

function applySeasonScene(lv) {
  sceneEl.setAttribute('data-season', lv.season);
  sceneEl.setAttribute('data-location', state.locationId);
  seasonPillEl.textContent = SEASON_ICONS[lv.season] + ' ' + SEASON_NAMES[lv.season];
  var loc = currentLocation();
  locationLabelEl.textContent = 'Year ' + loc.year + ': ' + loc.name;
  backdropEl.innerHTML = loc.backdrop; // constant drawing from this file
  if (loc.backdropColour) { sceneEl.style.setProperty('--city', loc.backdropColour); } else { sceneEl.style.removeProperty('--city'); }
  if (sceneryEl.getAttribute('data-for') !== loc.id) {
    sceneryEl.innerHTML = buildScenery(loc.scenery); // built-in blocks
    sceneryEl.setAttribute('data-for', loc.id);
  }

  var decor = SEASON_DECOR[lv.season];
  for (var i = 0; i < leafEls.length; i++) { leafEls[i].textContent = decor.leaves[i]; }

  while (particlesEl.firstChild) { particlesEl.removeChild(particlesEl.firstChild); }
  for (var p = 0; p < decor.count; p++) {
    var bit = document.createElement('span');
    bit.className = 'particle particle-' + decor.particle;
    if (decor.particle === 'leaf') { bit.textContent = Math.random() < 0.5 ? '🍂' : '🍁'; }
    if (decor.particle === 'snow') {
      var size = 0.5 + Math.random() * 0.9;
      bit.style.width = size + 'cqw';
      bit.style.height = size + 'cqw';
    }
    bit.style.left = (Math.random() * 100) + '%';
    bit.style.animationDuration = (decor.particle === 'snow' ? 7 + Math.random() * 6 : 10 + Math.random() * 8) + 's';
    bit.style.animationDelay = (-Math.random() * 16) + 's';
    bit.style.setProperty('--drift', ((Math.random() - 0.5) * 30).toFixed(1) + 'cqw');
    particlesEl.appendChild(bit);
  }
}

// The level's goal, shown large at the start: match these tiles → fill this feeder → attract these birds.
var introEl = byId('intro');
var introCardEl = byId('introCard');
var introResolve = null;

function introRow(lv, i) {
  var food = lv.feeders[i];
  var info = foodInfo(food);
  var type = TYPE_INDEX[food];
  var tiles = '<span class="mini t' + type + '"><span class="face">' + foodIcon(food) + '</span></span>';   // one tile, one bird: keeps the card compact
  var birds = BIRDS[REGION.introBird].svg;
  return '<div class="in-row">' +
    '<div class="in-step"><span class="in-tiles">' + tiles + '</span><small>Match<br>' + info.name + '</small></div>' +
    '<span class="in-arrow">→</span>' +
    '<div class="in-step">' + (i === 2
      ? '<span class="mini-table">' + KIT_DRAW[kitItem('table') ? 'birdtable' : 'simpletable']() + '<span class="mt-food">' + foodIcon(food) + '</span></span>'
      : '<span class="mini-feeder"><span class="mf-cap">' + foodIcon(food) + '</span><span class="mf-tube"><i class="fill-' + food + '"></i></span><span class="mf-base"></span></span>') +
      '<small>Fill the ' + feederWord(i) + '</small></div>' +
    '<span class="in-arrow">→</span>' +
    '<div class="in-step"><span class="in-birds">' + birds + '<span class="in-count">×' + lv.targets[i] + '</span></span><small>Attract birds</small></div>' +
  '</div>';
}

// midLevel: reopened from the Visitors chips during play, so the button just closes it.
function showIntro(lv, midLevel) {
  var loc = currentLocation();
  var n = lv.feeders.length;
  var sameTarget = lv.targets.every(function (t) { return t === lv.targets[0]; });
  var title = n === 1 ? 'Bring ' + lv.targets[0] + ' birds to the feeder'
    : sameTarget ? 'Bring ' + lv.targets[0] + ' birds to each feeder'
    : 'Bring birds to every feeder';
  var rows = '';
  for (var r = 0; r < n; r++) { rows = rows + introRow(lv, r); }
  var newSlot = '';
  if (!midLevel && n > state.slotsSeen) {
    if (state.slotsSeen > 0) {
      newSlot = '<div class="in-new">' + (n === 2 ? '✨ New: a second feeder!' : '✨ New: the bird table!') + '</div>';
    }
    state.slotsSeen = n;
    saveGame();
  }
  introCardEl.innerHTML =
    '<div class="in-season"><b>' + SEASON_ICONS[lv.season] + '</b>' + SEASON_NAMES[lv.season] + ' · ' + lv.subtitle + '</div>' +
    '<div class="in-place">Year ' + loc.year + ' · ' + loc.name + '</div>' +
    newSlot +
    '<div class="in-title" id="introTitle">' + title + '</div>' +
    '<div class="in-rows">' + rows + '</div>' +
    '<div class="in-foot"><span class="in-moves">⏱ ' + (midLevel ? state.moves + ' moves left' : lv.moves + ' moves') + '</span>' +
      (midLevel ? '' : '<button class="in-kit" type="button" id="introKit">🏡 My Garden</button>') + '</div>' +
    '<p class="in-tip">Keep matching a full feeder and the extra spills onto the ground, where ground-feeding birds come to eat.</p>' +
    '<button class="in-btn" type="button" id="introGo">' + (midLevel ? 'Back to it ▶' : 'Let\'s go ▶') + '</button>'; // built from constants in this file
  introEl.classList.remove('hidden');
  return new Promise(function (resolve) { introResolve = resolve; });
}

function hideIntro() {
  introEl.classList.add('hidden');
  if (introResolve !== null) {
    var done = introResolve;
    introResolve = null;
    done();
  }
}

introCardEl.addEventListener('click', function (e) {
  if (e.target.closest('#introGo') !== null) { hideIntro(); }
  if (e.target.closest('#introKit') !== null) { introEl.classList.add('hidden'); introResolve = null; abandonGarden(); openGarden('level'); }
});
for (var chipLoop = 0; chipLoop < chipEls.length; chipLoop++) {
  chipEls[chipLoop].addEventListener('click', function () {
    if (state.ended || state.busy || !introEl.classList.contains('hidden')) { return; }
    clearHint();
    showIntro(currentLevel(), true).then(function () { scheduleHint(); });
  });
}

function showSeasonBanner(lv) {
  seasonBannerEl.innerHTML =
    '<div class="sb-icon">' + SEASON_ICONS[lv.season] + '</div>' +
    '<div class="sb-title">' + SEASON_NAMES[lv.season] + '</div>' +
    '<div class="sb-sub">' + lv.subtitle + '</div>';
  pulse(seasonBannerEl, 'show', 2800);
}

function setupFeeders(lv) {
  var n = lv.feeders.length;
  setActiveFeeders(n);
  sceneEl.setAttribute('data-feeders', String(n));
  state.feeders = [];
  for (var c = 0; c < chipEls.length; c++) { chipEls[c].classList.toggle('off', c >= n); }
  byId('status').classList.toggle('three', n === 3);
  for (var i = 0; i < n; i++) {
    var food = lv.feeders[i];
    var info = foodInfo(food);
    state.feeders.push({ food: food, amount: 0 });
    // Same look as the board tile: the tile's colour class plus its face.
    capEls[i].className = 'cap-badge t' + TYPE_INDEX[food];
    capEls[i].innerHTML = '<span class="face">' + foodIcon(food) + '</span>';
    fillEls[i].className = 'meter-fill fill-' + food;
    chipFoodEls[i].innerHTML = foodIcon(food);
    goalEls[i].textContent = '×' + lv.targets[i];
    chipEls[i].setAttribute('aria-label', 'Birds attracted to the ' + info.name + ' ' + feederWord(i));
  }
  for (var p = 0; p < ALL_PILE_SPOTS.length; p++) {
    state.piles[ALL_PILE_SPOTS[p]].food = p < n ? lv.feeders[p] : 'seed';
    state.piles[ALL_PILE_SPOTS[p]].amount = 0;
  }
  state.piles.pileFruit.amount = 0;
  var allPiles = ALL_PILE_SPOTS.concat(['pileFruit']);
  for (var d = 0; d < allPiles.length; d++) {
    var dots = pileDotsEls[allPiles[d]];
    while (dots.firstChild) { dots.removeChild(dots.firstChild); }
  }
}

// The third slot is the bird table; the others are hanging feeders.
function feederWord(i) { return i === 2 ? 'bird table' : 'feeder'; }

function setupSpawnWeights(lv) {
  state.spawnWeights = [];
  state.spawnTotal = 0;
  for (var i = 0; i < TYPES.length; i++) {
    var w = lv.weights[TYPES[i].key];
    if (typeof w !== 'number') { w = 0; }
    w = w * kitTileBoost(TYPES[i].key, lv);   // planting in season, or a feeder suited to its food
    state.spawnWeights.push(w);
    state.spawnTotal = state.spawnTotal + w;
  }
}

/* =========================================================
   FEEDER & SPILLAGE MECHANIC
   counts: how many tiles of each type were just matched
   ========================================================= */
/* ---- Food flight: matched tiles arc from the board into their feeder (or spill to its pile) ---- */
function launchFoodFlights(matches) {
  if (!FOOD_FLIGHT || bino.active) { return false; }   // skip while the binoculars are watching a bird
  var phoneRect = phoneEl.getBoundingClientRect();
  var planned = state.feeders.map(function (f) { return f.amount; });
  var launched = 0;
  for (var m = 0; m < matches.length; m++) {
    var t = typeAt(matches[m].r, matches[m].c);
    if (t < 0) { continue; }
    for (var i = 0; i < state.feeders.length; i++) {
      if (TYPES[t].key !== state.feeders[i].food || launched >= 12) { continue; }
      var tileEl = elementAt(matches[m]);
      if (tileEl === null) { continue; }
      var tr = tileEl.getBoundingClientRect();
      var intoFeeder = planned[i] < kitCapacity(i);
      planned[i] = planned[i] + 1;
      var target = intoFeeder ? feederEls[i].querySelector('.feed-target') : pileEls[PILE_SPOTS[i]];
      var gr = target.getBoundingClientRect();
      flyFood(foodIcon(TYPES[t].key),
        { x: tr.left + tr.width / 2 - phoneRect.left, y: tr.top + tr.height / 2 - phoneRect.top },
        { x: gr.left + gr.width / 2 - phoneRect.left, y: gr.top + gr.height * (intoFeeder ? 0.3 : 0.5) - phoneRect.top },
        launched * 45, phoneRect.width, intoFeeder ? feederEls[i] : pileEls[PILE_SPOTS[i]]);
      launched = launched + 1;
    }
  }
  return launched > 0;
}

// Curved (quadratic) path from a to b that bows out to one side, shrinking and spinning as it goes.
function flyFood(emoji, a, b, delay, width, landOn) {
  var flyer = document.createElement('div');
  flyer.className = 'food-flyer';
  flyer.innerHTML = emoji;   // the food's drawing
  phoneEl.appendChild(flyer);
  var side = a.x > b.x ? 1 : -1;
  var c = { x: (a.x + b.x) / 2 + side * width * 0.28, y: (a.y + b.y) / 2 + (a.y - b.y) * 0.15 };
  var frames = [];
  var steps = 10;
  for (var k = 0; k <= steps; k++) {
    var t = Math.pow(k / steps, 1.15);
    var u = 1 - t;
    var x = u * u * a.x + 2 * u * t * c.x + t * t * b.x;
    var y = u * u * a.y + 2 * u * t * c.y + t * t * b.y;
    var scale = 1.15 - 0.55 * t;
    frames.push({
      offset: k / steps,
      transform: 'translate(' + x.toFixed(1) + 'px, ' + y.toFixed(1) + 'px) translate(-50%, -50%) scale(' + scale.toFixed(2) + ') rotate(' + (side * -160 * t).toFixed(0) + 'deg)',
      opacity: k === steps ? 0.2 : 1
    });
  }
  var anim = flyer.animate(frames, { duration: FOOD_FLIGHT_MS, delay: delay, easing: 'cubic-bezier(.35,.1,.45,1)', fill: 'both' });
  anim.onfinish = function () {
    if (flyer.parentNode) { flyer.parentNode.removeChild(flyer); }
    pulse(landOn, landOn.classList.contains('feeder') ? 'fed' : 'spill', 260);
  };
}

// While food is in the air, hold back the feeder's level and "+n" so they rise as it lands.
var foodArrivalDelay = 0;

function applyFood(counts) {
  for (var i = 0; i < state.feeders.length; i++) {
    var feeder = state.feeders[i];
    var matched = counts[TYPE_INDEX[feeder.food]];
    if (matched === 0) { continue; }
    var info = foodInfo(feeder.food);
    var pileKey = PILE_SPOTS[i];
    var intoFeeder = 0;
    var spilled = 0;
    for (var n = 0; n < matched; n++) {
      if (feeder.amount < kitCapacity(i)) {
        feeder.amount = feeder.amount + 1;
        intoFeeder = intoFeeder + 1;
      } else {
        state.piles[pileKey].amount = state.piles[pileKey].amount + 1;
        spilled = spilled + 1;
      }
    }
    var delay = foodArrivalDelay;
    if (delay > 0) {
      var fillEl = fillEls[i];
      fillEl.style.transitionDelay = delay + 'ms';
      setTimeout(function () { fillEl.style.transitionDelay = '0ms'; }, delay + 600);
    }
    (function (feederEl, pileEl, inCount, spillCount, emoji) {
      setTimeout(function () {
        if (inCount > 0) {
          floatAtElement(feederEl, '+' + inCount + ' ' + emoji, '');
          pulse(feederEl, 'fed', 260);
        }
        if (spillCount > 0) {
          pulse(feederEl, 'spill', 520);
          floatAtElement(pileEl, '+' + spillCount + ' spilled', 'spill');
          pulse(pileEl, 'spill', 480);
        }
      }, delay);
    })(feederEls[i], pileEls[pileKey], intoFeeder, spilled, info.emoji);
  }

  // Windfall fruit and berries always drop to the lawn, where thrushes and other fruit-eaters come for them.
  var fruit = counts[TYPE_INDEX.apple] + counts[TYPE_INDEX.berry];
  if (fruit > 0) {
    state.piles.pileFruit.amount = state.piles.pileFruit.amount + fruit;
    floatAtElement(pileEls.pileFruit, '+' + fruit + ' fruit', 'spill');
    pulse(pileEls.pileFruit, 'spill', 480);
  }

  // Water tops up the garden's water (the summer dish, or a water feature from My Garden): a small feather bonus.
  var water = counts[TYPE_INDEX.water];
  if (water > 0 && (kitItem('water') || currentLevel().season === 'summer')) {
    var bonus = water * WATER_FEATHERS;
    state.tokens = state.tokens + bonus;
    pulse(waterDishEl, 'splash', 800);
    floatAtElement(waterDishEl, '+' + bonus + ' 🪶', 'gold');
    updateHUD();
  }
}

/* =========================================================
   SUN: sunrise at the first move, sunset as Moves reaches 1 then 0
   ========================================================= */
function updateSun(instant) {
  var lv = currentLevel();
  var span = lv.moves - 1;
  var t = (lv.moves - state.moves) / span;
  if (t > 1) { t = 1; }
  if (t < 0) { t = 0; }

  var arcHeight = Math.sin(Math.PI * t);            // 0 at the horizon, 1 at midday
  var x = 8 + 84 * t;                               // left → right (% of scene width)
  var y = 62 - (62 - lv.sunPeak) * arcHeight;       // winter suns stay lower in the sky

  var warm = (1 - arcHeight) * 0.8;
  var dusk = 0;
  if (state.moves === 1) { dusk = 0.18; }
  if (state.moves <= 0) {
    x = 95;
    y = 86;
    warm = 0.55;
    dusk = 0.42;
  }

  if (instant) { sunEl.classList.add('no-anim'); }
  sunEl.style.left = x + '%';
  sunEl.style.top = y + '%';
  sunEl.classList.toggle('low', arcHeight < 0.5 || state.moves <= 0);
  skyWarmEl.style.opacity = warm.toFixed(2);
  duskVeilEl.style.opacity = dusk.toFixed(2);
  if (instant) {
    void sunEl.offsetWidth;
    sunEl.classList.remove('no-anim');
  }
}

/* =========================================================
   BIRD ATTRACTION MATRIX
   ========================================================= */
function isFeederSpot(spot) { return FEEDER_SPOTS.indexOf(spot) !== -1; }
function feederIndexOf(spot) { return FEEDER_SPOTS.indexOf(spot); }

function foodAt(spot) {
  return isFeederSpot(spot) ? state.feeders[feederIndexOf(spot)].food : state.piles[spot].food;
}
function amountAt(spot) {
  return isFeederSpot(spot) ? state.feeders[feederIndexOf(spot)].amount : state.piles[spot].amount;
}
function takeBite(spot) {
  if (isFeederSpot(spot)) {
    var f = state.feeders[feederIndexOf(spot)];
    f.amount = f.amount - 1;
  } else {
    state.piles[spot].amount = state.piles[spot].amount - 1;
  }
}

function spotTaken(spot) {
  for (var i = 0; i < state.birds.length; i++) {
    if (state.birds[i].spot === spot && !state.birds[i].leaving) { return true; }
  }
  return false;
}

// Chooses which species answers a feeder or pile, weighted by how much it likes that food.
// Species missing from the journal get a small nudge so new players see variety.
// where: 'feeder', 'ground', or a list of both (the bird table takes feeder and ground birds).
function pickSpecies(where, food, amount) {
  var wheres = typeof where === 'string' ? [where] : where;
  var season = currentLevel().season;
  var options = [];
  var total = 0;
  for (var i = 0; i < BIRD_ORDER.length; i++) {
    var kind = BIRD_ORDER[i];
    var def = BIRDS[kind];
    if (wheres.indexOf(def.where) === -1) { continue; }
    if (!def.locations || def.locations.indexOf(state.locationId) === -1) { continue; }
    if (def.foods.indexOf(food) === -1) { continue; }
    if (def.seasons.indexOf(season) === -1) { continue; }
    if (def.where === 'ground' && amount < def.appetite) { continue; }
    var w = def.weight;
    if (def.foods[0] === food) { w = w * 1.5; }
    if (!state.journal[kind]) { w = w * 1.6; }
    if (def.weight <= RARE_WEIGHT) { w = w * kitRareBoost(season); }   // dressed for the season: rarities come more often
    options.push({ kind: kind, w: w });
    total = total + w;
  }
  if (options.length === 0) { return null; }
  var roll = Math.random() * total;
  for (var j = 0; j < options.length; j++) {
    roll = roll - options[j].w;
    if (roll < 0) { return options[j].kind; }
  }
  return options[options.length - 1].kind;
}

// True while a Nuthatch or Great Spotted Woodpecker is in the garden, or just after a Sparrowhawk.
function gardenSpooked() {
  if (Date.now() < state.scaredUntil) { return true; }
  for (var i = 0; i < state.birds.length; i++) {
    if (BIRDS[state.birds[i].kind].scatters && !state.birds[i].leaving) { return true; }
  }
  return false;
}

// Every other bird flees: feeding birds take off, birds still flying in turn back.
function scatterBirds(scarer, scarerName, scarerSvg, quiet) {
  var fled = 0;
  var others = state.birds.slice();
  for (var i = 0; i < others.length; i++) {
    if (others[i] === scarer || others[i].leaving) { continue; }
    departBird(others[i], true);
    fled = fled + 1;
  }
  if (fled > 0 && !quiet) {
    showToast('The birds scattered!', scarerSvg, 'A ' + scarerName + ' has arrived, so the others fled', true);
  }
}

function checkBirds() {
  if (state.ended) { return; } // no new visitors once the level is over
  if (gardenSpooked()) { return; } // the small birds wait until it's safe
  for (var i = 0; i < FEEDER_SPOTS.length; i++) {
    var spot = FEEDER_SPOTS[i];
    var feeder = state.feeders[i];
    if (feeder.amount >= kitArrivalLevel(i) && !spotTaken(spot)) {
      var kind = pickSpecies(spot === 'feederC' ? ['feeder', 'ground'] : 'feeder', feeder.food, feeder.amount);
      if (kind !== null) { spawnBird(kind, spot); }
    }
  }
  for (var p = 0; p < PILE_SPOTS.length; p++) {
    var pileKey = PILE_SPOTS[p];
    var pile = state.piles[pileKey];
    if (pile.amount > 0 && !spotTaken(pileKey)) {
      var groundKind = pickSpecies('ground', pile.food, pile.amount);
      if (groundKind !== null) { spawnBird(groundKind, pileKey); }
    }
  }
}

function spawnBird(kind, spot) {
  var def = BIRDS[kind];
  var session = state.session;

  var birdEl = document.createElement('div');
  birdEl.className = 'bird';
  birdEl.setAttribute('data-bird', kind);
  var body = document.createElement('div');
  body.className = 'bird-body';
  body.style.fontSize = (8 * def.size).toFixed(2) + 'cqw';
  body.innerHTML = def.svg; // built-in drawing, a constant in this file
  birdEl.appendChild(body);

  var bird = {
    id: state.nextBirdId, kind: kind, el: birdEl, spot: spot, food: foodAt(spot),
    landed: false, leaving: false, eaten: 0, hungryWaits: 0
  };
  state.nextBirdId = state.nextBirdId + 1;
  state.birds.push(bird);
  state.visits[kind] = (state.visits[kind] || 0) + 1;

  spotEls[spot].appendChild(birdEl);

  var side = Math.random() < 0.5 ? 'left' : 'right';
  birdEl.classList.add('flying');
  bird.flight = birdEl.animate(flightKeyframes(birdEl, spot, side, 'in'), { duration: FLIGHT_IN_MS, easing: 'linear' });
  if (def.scatters) { scatterBirds(bird, def.name, def.svg); }

  addTimer(function () {
    if (session !== state.session) { return; }
    if (bird.leaving) { return; }   // it turned back before landing
    landBird(bird, session);
  }, LANDING_MS);
}

/* ---- Bird moments: the board dims and waits briefly while a new arrival lands ---- */
var puzzleEl = byId('puzzle');
var hushTimer = null;

function boardHushed() { return Date.now() < state.hushUntil; }

function birdMoment(isNewSpecies) {
  if (state.ended) { return; }
  var ms = isNewSpecies ? BIRD_MOMENT_NEW_MS : BIRD_MOMENT_MS;
  state.hushUntil = Math.max(state.hushUntil, Date.now() + ms);
  puzzleEl.classList.add('hush');
  if (isNewSpecies) { puzzleEl.classList.add('hush-new'); }
  if (hushTimer !== null) { clearTimeout(hushTimer); }
  hushTimer = setTimeout(endBirdMoment, state.hushUntil - Date.now());
}

function endBirdMoment() {
  hushTimer = null;
  puzzleEl.classList.remove('hush', 'hush-new');
}

function landBird(bird, session) {
  bird.landed = true;

  // The bird's momentum swings the hanging feeder, or scatters the pile a little.
  if (isFeederSpot(bird.spot)) { pulse(swingEls[bird.spot], 'landed', 1850); }
  else { pulse(pileEls[bird.spot], 'spill', 480); }

  bird.el.classList.remove('flying');
  bird.el.classList.add('eating');
  bird.tierUp = recordSighting(bird.kind, bird.food, true);   // first, so the binocular caption shows the up-to-date tier
  binoBirdLanded(bird);
  birdMoment(state.journal[bird.kind] === 1);

  if (isFeederSpot(bird.spot)) {
    var index = feederIndexOf(bird.spot);
    state.attracted[index] = state.attracted[index] + 1;
    updateHUD();
    pulse(chipEls[index], 'bump', 260);
    checkEndWhenBoardSettles();
  }
  scheduleBite(bird, session);
}

function scheduleBite(bird, session) {
  var def = BIRDS[bird.kind];
  addTimer(function () {
    if (session !== state.session || bird.leaving) { return; }
    if (amountAt(bird.spot) > 0) {
      takeBite(bird.spot);
      bird.eaten = bird.eaten + 1;
      bird.hungryWaits = 0;
      updateHUD();
    } else {
      bird.hungryWaits = bird.hungryWaits + 1;
    }
    if (bird.eaten >= def.appetite || bird.hungryWaits >= 8) {
      departBird(bird);
      return;
    }
    // Ground feeders hop to another pile they like when theirs runs out.
    if (!isFeederSpot(bird.spot) && amountAt(bird.spot) === 0) {
      var next = findPileFor(bird);
      if (next !== null) {
        hopToPile(bird, next, session);
        return;
      }
    }
    scheduleBite(bird, session);
  }, def.biteMs);
}

function findPileFor(bird) {
  var def = BIRDS[bird.kind];
  for (var i = 0; i < PILE_SPOTS.length; i++) {
    var key = PILE_SPOTS[i];
    if (key === bird.spot) { continue; }
    if (spotTaken(key)) { continue; }
    if (state.piles[key].amount <= 0) { continue; }
    if (def.foods.indexOf(state.piles[key].food) === -1) { continue; }
    return key;
  }
  return null;
}

// Short flight from one lawn pile to another, then carry on eating.
function hopToPile(bird, pileKey, session) {
  var fromPos = positionInWorld(spotEls[bird.spot]);
  bird.spot = pileKey;
  var toPos = positionInWorld(spotEls[pileKey]);
  spotEls[pileKey].appendChild(bird.el);

  var dx = fromPos.x - toPos.x;
  var dy = fromPos.y - toPos.y;
  var lift = -sceneEl.clientHeight * 0.16;
  var facing = dx > 0 ? 1 : -1;            // drawings face left; mirror when hopping rightwards
  bird.el.classList.remove('eating');
  bird.el.classList.add('flying');
  bird.el.animate([
    { transform: 'translate(' + dx + 'px, ' + dy + 'px) scale(1, 1)' },
    { transform: 'translate(' + (dx * 0.5) + 'px, ' + (dy * 0.5 + lift) + 'px) scale(' + facing + ', 1)', offset: 0.5 },
    { transform: 'translate(0px, 0px) scale(' + facing + ', 1)', offset: 0.88 },
    { transform: 'translate(0px, 0px) scale(1, 1)' }
  ], { duration: 900, easing: 'ease-in-out' });

  if (bino.active && bino.focusId === bird.id) { focusOn(bird, 900); }
  addTimer(function () {
    if (session !== state.session || bird.leaving) { return; }
    bird.el.classList.remove('flying');
    bird.el.classList.add('eating');
    pulse(pileEls[pileKey], 'spill', 480);
    scheduleBite(bird, session);
  }, 900);
}

function bondedMultiplier() {
  var bonded = 0;
  for (var i = 0; i < state.birds.length; i++) {
    var b = state.birds[i];
    if (b.landed && (state.journal[b.kind] || 0) >= JOURNAL_TIERS[2]) { bonded = bonded + 1; }
  }
  return 1 + bonded * BONDED_BONUS;
}

// fled: the bird was scared off before finishing, so it leaves a share of its reward for what it ate.
function departBird(bird, fled) {
  var def = BIRDS[bird.kind];
  var multiplier = bondedMultiplier();
  var share = fled ? Math.min(bird.eaten / def.appetite, 1) : 1;
  var reward = Math.round(def.reward * multiplier * share * kitFeatherMultiplier(bird.spot));
  var exitMs = FLIGHT_OUT_MS;

  bird.leaving = true;
  bird.el.classList.remove('eating');
  bird.el.classList.add('flying');
  if (!bird.landed && bird.flight) {
    // Still on its way in: turn round and fly back the way it came.
    bird.flight.playbackRate = 1.6;
    bird.flight.reverse();
    exitMs = 1000;
  } else {
    exitMs = fled ? 900 : FLIGHT_OUT_MS;
    var exitSide = Math.random() < 0.5 ? 'left' : 'right';
    bird.el.animate(flightKeyframes(bird.el, bird.spot, exitSide, 'out'), { duration: exitMs, easing: 'linear', fill: 'forwards' });
  }

  var index = state.birds.indexOf(bird);
  if (index !== -1) { state.birds.splice(index, 1); }

  state.tokens = state.tokens + reward;
  saveGame();
  if (reward > 0) { flyFeathersToTotal(bird.el, reward); }   // the score rises from the bird up to the feather total

  var leavingEl = bird.el;
  setTimeout(function () { if (leavingEl.parentNode) { leavingEl.parentNode.removeChild(leavingEl); } }, exitMs + 50);

  binoBirdLeft(bird);
  checkBirds();
}

/* =========================================================
   EVENT BIRD: a rare fly-over (UK: the Sparrowhawk) at locations that name one
   ========================================================= */
function eventBirdsFor(loc) {
  if (loc.eventBirds) { return loc.eventBirds; }
  return loc.eventBird ? [{ id: loc.eventBird, weight: 1 }] : [];
}

function maybeEventBird() {
  var loc = currentLocation();
  var options = eventBirdsFor(loc);
  if (options.length === 0 || state.hawkThisLevel || state.ended) { return; }
  if (state.moves > currentLevel().moves - 4) { return; }     // not in the first few moves
  if (Math.random() >= 0.12) { return; }
  state.hawkThisLevel = true;
  var total = 0;
  for (var i = 0; i < options.length; i++) { total = total + options[i].weight; }
  var pick = Math.random() * total;
  for (var j = 0; j < options.length; j++) {
    pick = pick - options[j].weight;
    if (pick < 0 || j === options.length - 1) { eventBirdFlyover(options[j].id); return; }
  }
}

function eventBirdFlyover(kind) {
  var def = BIRDS[kind];
  var W = sceneEl.clientWidth;
  var hawk = document.createElement('div');
  hawk.className = 'hawk';
  hawk.style.fontSize = (13 * def.size / 1.3).toFixed(2) + 'cqw';   // the Sparrowhawk (size 1.3) is the 13cqw reference
  hawk.innerHTML = def.svg; // built-in drawing
  var shadow = document.createElement('div');
  shadow.className = 'hawk-shadow';
  sceneEl.appendChild(shadow);
  sceneEl.appendChild(hawk);

  // Swoops in from the right, dips low over the feeders and away to the left.
  hawk.animate([
    { transform: 'translate(' + (W * 1.1) + 'px, -10%) rotate(-6deg)' },
    { transform: 'translate(' + (W * 0.45) + 'px, 55%) rotate(4deg)', offset: 0.5 },
    { transform: 'translate(' + (-W * 0.35) + 'px, -20%) rotate(-10deg)' }
  ], { duration: 1700, easing: 'ease-in-out', fill: 'forwards' });
  shadow.animate([
    { transform: 'translateX(' + (W * 1.1) + 'px) scaleX(1.6)', opacity: 0 },
    { transform: 'translateX(' + (W * 0.4) + 'px) scaleX(1)', opacity: 1, offset: 0.5 },
    { transform: 'translateX(' + (-W * 0.4) + 'px) scaleX(1.6)', opacity: 0 }
  ], { duration: 1700, easing: 'ease-in-out', fill: 'forwards' });
  setTimeout(function () {
    if (hawk.parentNode) { hawk.parentNode.removeChild(hawk); }
    if (shadow.parentNode) { shadow.parentNode.removeChild(shadow); }
  }, 1800);

  // As the shadow passes over the feeders, every bird bolts and the garden stays empty for a while.
  var session = state.session;
  addTimer(function () {
    if (session !== state.session) { return; }
    state.scaredUntil = Date.now() + 5000;
    scatterBirds(null, def.name, def.svg, true);
    addTimer(function () { if (session === state.session) { checkBirds(); } }, 5100);
  }, 650);

  setTimeout(function () {
    recordSighting(kind, null);
    state.tokens = state.tokens + def.reward;
    updateHUD();
    saveGame();
    floatAtElement(tokenPillEl, '+' + def.reward + ' 🪶', 'gold');
    pulse(tokenPillEl, 'bump', 280);
    showToast('A ' + def.name + ' swept through!', def.svg, 'The birds scattered · it left a cache of +' + def.reward + ' 🪶', true);
  }, 900);
}

/* =========================================================
   BIRD JOURNAL: sightings and tiers
   ========================================================= */
function tierOf(count) {
  var tier = 0;
  for (var i = 0; i < JOURNAL_TIERS.length; i++) {
    if (count >= JOURNAL_TIERS[i]) { tier = i + 1; }
  }
  return tier;
}

// food is the food that brought it in (null for the Sparrowhawk, which only passes through).
// quiet: the binoculars are showing this bird, so its caption carries the news instead of a toast.
// Returns the tier just reached (1 Lifer, 2 Visitor, 3 Resident), or 0.
function recordSighting(kind, food, quiet) {
  var def = BIRDS[kind];
  var count = (state.journal[kind] || 0) + 1;
  state.journal[kind] = count;
  var info = food ? foodInfo(food) : null;

  if (count === JOURNAL_TIERS[0]) {
    state.firstFood[kind] = food || null;
    if (!food) { delete state.firstFood[kind]; }
    state.firstSeason[kind] = currentLevel().season;
    state.firstPlace[kind] = state.locationId;
    state.unread[kind] = true;
    // First sighting: teach the food association.
    if (!quiet) {
      showToast(TIER_NAMES[0] + '! ' + def.name, def.svg,
        info ? 'Came for the ' + info.emoji + ' ' + info.name : 'Swept over the ' + currentLocation().name, true);
    }
  } else if (count === JOURNAL_TIERS[1]) {
    state.unread[kind] = true;
    if (!quiet) { showToast(TIER_NAMES[1] + ': ' + def.name, '📖', 'Field notes unlocked · open the journal to read them', true); }
  } else if (count === JOURNAL_TIERS[2]) {
    state.unread[kind] = true;
    if (!quiet) { showToast(TIER_NAMES[2] + ': ' + def.name + '!', '💛', '+5% Feather Tokens while it feeds', true); }
  }
  updateJournalBadge();
  saveGame();
  return JOURNAL_TIERS.indexOf(count) + 1;
}

function updateJournalBadge() {
  var any = false;
  for (var i = 0; i < BIRD_ORDER.length; i++) {
    if (state.unread[BIRD_ORDER[i]]) { any = true; }
  }
  journalBadgeEl.classList.toggle('show', any);
}

function foodList(foods) {
  var parts = [];
  for (var i = 0; i < foods.length; i++) {
    var info = foodInfo(foods[i]);
    parts.push(info.emoji + ' ' + info.name);
  }
  return parts.join(', ');
}

function seasonList(seasons) {
  var parts = [];
  for (var i = 0; i < seasons.length; i++) { parts.push(SEASON_ICONS[seasons[i]] + ' ' + SEASON_NAMES[seasons[i]]); }
  return seasons.length === 4 ? 'All year round' : parts.join(', ');
}

function openJournal(fullScreen) {
  renderJournalList();
  journalEl.classList.toggle('full', fullScreen === true);
  journalEl.classList.remove('hidden');
}

function closeJournal() {
  journalEl.classList.add('hidden');
  journalEl.classList.remove('full');
  if (!screenEls.menu.classList.contains('hidden')) { renderMenu(); }
}

// A small tick box; the third tier's tick is gold.
function tickBox(done, gold) {
  return '<i class="j-tick' + (done ? ' on' : '') + (done && gold ? ' gold' : '') + '">' + (done ? '✓' : '') + '</i>';
}

// Tick box and tier name for the top-left corner of a profile entry.
function stepLabel(step, tier) {
  return '<div class="j-step">' + tickBox(tier >= step, step === 3) +
    '<span>' + TIER_NAMES[step - 1] + '</span>' +
    (tier < step ? '<span class="j-step-need">' + JOURNAL_TIERS[step - 1] + ' sightings</span>' : '') +
  '</div>';
}

function renderJournalList() {
  var seen = 0;
  for (var i = 0; i < BIRD_ORDER.length; i++) { if (state.journal[BIRD_ORDER[i]]) { seen = seen + 1; } }

  var html =
    '<div class="j-head">' +
      '<button class="back-btn" type="button" data-action="close" aria-label="Close the journal">‹ Back</button>' +
      '<div><div class="j-title">Bird Journal</div>' +
      '<div class="j-sub">All locations · ' + seen + ' of ' + BIRD_ORDER.length + ' species seen</div></div>' +
    '</div>' +
    '<div class="j-progress"><i style="width:' + (seen / BIRD_ORDER.length * 100).toFixed(1) + '%"></i></div>' +
    '<div class="j-grid">';

  for (var k = 0; k < BIRD_ORDER.length; k++) {
    var kind = BIRD_ORDER[k];
    var def = BIRDS[kind];
    var count = state.journal[kind] || 0;
    var tier = tierOf(count);
    var tilt = ((k % 3) - 1) * 0.8;
    var ticks = '';
    for (var t = 1; t <= 3; t++) { ticks = ticks + tickBox(tier >= t, t === 3); }
    html = html +
      '<button class="j-card' + (count === 0 ? ' unseen' : '') + '" type="button" data-kind="' + kind + '" style="--tilt:' + tilt + 'deg">' +
        (state.unread[kind] ? '<span class="j-new">New</span>' : '') +
        '<span class="j-art">' + def.svg + '</span>' +
        '<span class="j-name">' + (count === 0 ? '???' : def.name) + '</span>' +
        '<span class="j-meta">' + (count === 0 ? 'Not yet seen' : 'Seen ×' + count) + '</span>' +
        '<span class="j-ticks" aria-label="' + tier + ' of 3 journal tiers">' + ticks + '</span>' +
      '</button>';
  }
  html = html + '</div>';
  journalSheetEl.innerHTML = html; // built from constants in this file
  journalSheetEl.scrollTop = 0;
}

function feedsWhere(def) {
  if (def.where === 'feeder') { return 'On the hanging feeders'; }
  if (def.where === 'event') { return 'Hunts over the garden; it doesn\'t eat feed'; }
  return 'On the ground';
}

function placeList(def) {
  var names = [];
  for (var i = 0; i < LOCATIONS.length; i++) {
    if (def.locations && def.locations.indexOf(LOCATIONS[i].id) !== -1) { names.push(LOCATIONS[i].short); }
  }
  return names.join(', ');
}

function renderJournalDetail(kind) {
  var def = BIRDS[kind];
  var count = state.journal[kind] || 0;
  var tier = tierOf(count);
  var html = '<button class="back-btn" type="button" data-action="back" aria-label="Back to all birds">‹ Back</button>';

  if (count === 0) {
    html = html +
      '<div class="j-hero unseen"><span class="j-art">' + def.svg + '</span>' +
        '<div class="j-bigname">???</div><div class="j-latin">Not yet seen</div></div>' +
      '<div class="j-section"><h4>Field hints</h4>' +
        (def.foods.length > 0 ? '<div class="j-row"><span>Try putting out</span><b>' + foodList(def.foods) + '</b></div>' : '') +
        '<div class="j-row"><span>Found at</span><b>' + placeList(def) + '</b></div>' +
        '<div class="j-row"><span>Look for it</span><b>' + seasonList(def.seasons) + '</b></div>' +
        '<div class="j-row"><span>Feeds</span><b>' + feedsWhere(def) + '</b></div>' +
      '</div>';
  } else {
    var firstFood = state.firstFood[kind] ? foodInfo(state.firstFood[kind]) : null;
    var firstSeason = state.firstSeason[kind];
    var firstPlace = state.firstPlace[kind] ? LOCATION_BY_ID[state.firstPlace[kind]].name : null;
    var firstLine = (firstFood !== null ? 'First attracted by ' + firstFood.emoji + ' ' + firstFood.name : 'First seen') +
      (firstPlace ? ' at the ' + firstPlace : '') +
      (firstSeason ? ' in ' + SEASON_ICONS[firstSeason] + ' ' + SEASON_NAMES[firstSeason] : '');
    html = html +
      // Tier 1 · Lifer: who it is, and what first brought it in
      '<div class="j-hero">' + stepLabel(1, tier) +
        '<span class="j-art">' + def.svg + '</span>' +
        '<div class="j-bigname">' + def.name + '</div>' +
        '<div class="j-latin">' + def.latin + '</div>' +
        '<div class="j-seen">Seen ' + count + (count === 1 ? ' time' : ' times') + '</div>' +
        '<div class="j-first">' + firstLine + '</div>' +
      '</div>' +
      // Tier 2 · Visitor: profile and field notes
      '<div class="j-section stepped">' + stepLabel(2, tier) +
        (def.foods.length > 0 ? '<div class="j-row"><span>Feeds on</span><b>' + foodList(def.foods) + '</b></div>' : '') +
        '<div class="j-row"><span>Feeds</span><b>' + feedsWhere(def) + '</b></div>' +
        (def.scatters ? '<div class="j-row"><span>Behaviour</span><b>Other birds scatter when it arrives</b></div>' : '') +
        '<div class="j-row"><span>Found at</span><b>' + placeList(def) + '</b></div>' +
        '<div class="j-row"><span>Seen in</span><b>' + seasonList(def.seasons) + '</b></div>' +
        '<div class="j-row"><span>Leaves behind</span><b>🪶 ' + def.reward + ' Feather Tokens</b></div>' +
        (tier >= 2
          ? '<ul class="j-notes"><li>' + def.facts[0] + '</li><li>' + def.facts[1] + '</li></ul>'
          : '<p class="j-locked">🔒 Field notes unlock at ' + JOURNAL_TIERS[1] + ' sightings (' + (JOURNAL_TIERS[1] - count) + ' to go)</p>') +
      '</div>' +
      // Tier 3 · Resident: the passive bonus
      '<div class="j-section stepped">' + stepLabel(3, tier) +
        (tier >= 3
          ? '<p>💛 +5% Feather Tokens from every bird that feeds while the ' + def.name + ' is in the garden.</p>'
          : '<p class="j-locked">🔒 Unlocks at ' + JOURNAL_TIERS[2] + ' sightings (' + (JOURNAL_TIERS[2] - count) + ' to go): +5% Feather Tokens while it feeds</p>') +
      '</div>';
  }

  journalSheetEl.innerHTML = html; // built from constants in this file
  journalSheetEl.scrollTop = 0;
  if (state.unread[kind]) {
    delete state.unread[kind];
    updateJournalBadge();
    saveGame();
  }
}

journalBtnEl.addEventListener('click', function () { openJournal(); });
journalEl.addEventListener('click', function (e) {
  if (e.target === journalEl) { closeJournal(); return; }
  var actionEl = e.target.closest('[data-action]');
  if (actionEl !== null) {
    var action = actionEl.getAttribute('data-action');
    if (action === 'close') { closeJournal(); }
    if (action === 'back') { renderJournalList(); }
    return;
  }
  var card = e.target.closest('[data-kind]');
  if (card !== null) { renderJournalDetail(card.getAttribute('data-kind')); }
});

/* =========================================================
   BINOCULAR VIEW
   ========================================================= */
function landedBirds() {
  var list = [];
  for (var s = 0; s < SPOT_ORDER.length; s++) {
    for (var i = 0; i < state.birds.length; i++) {
      var b = state.birds[i];
      if (b.spot === SPOT_ORDER[s] && b.landed && !b.leaving) { list.push(b); }
    }
  }
  return list;
}

function birdById(id) {
  for (var i = 0; i < state.birds.length; i++) {
    if (state.birds[i].id === id) { return state.birds[i]; }
  }
  return null;
}

function setWorld(tx, ty, s, ms) {
  bino.tx = tx;
  bino.ty = ty;
  bino.s = s;
  worldEl.style.transitionDuration = ms + 'ms';
  worldEl.style.transform = 'translate(' + tx + 'px, ' + ty + 'px) scale(' + s + ')';
}

// Position of an element inside the unzoomed garden, ignoring any transforms in flight.
function positionInWorld(el) {
  var x = 0;
  var y = 0;
  var node = el;
  while (node !== null && node !== worldEl) {
    x = x + node.offsetLeft;
    y = y + node.offsetTop;
    node = node.offsetParent;
  }
  return { x: x, y: y };
}

function focusOn(bird, ms) {
  var pos = positionInWorld(spotEls[bird.spot]);
  var W = sceneEl.clientWidth;
  var H = sceneEl.clientHeight;

  // Aim at the middle of the bird, which stands on the landing spot.
  var px = pos.x;
  var py = pos.y - bird.el.offsetHeight * 0.45;

  var s = kitBinoZoom();   // better optics from My Garden zoom in further
  var tx = W / 2 - s * px;
  var ty = H / 2 - s * py;

  // Keep the magnified garden filling the view (no empty edges).
  var minTx = W - s * W;
  var minTy = H - s * H;
  if (tx > 0) { tx = 0; }
  if (tx < minTx) { tx = minTx; }
  if (ty > 0) { ty = 0; }
  if (ty < minTy) { ty = minTy; }

  bino.focusId = bird.id;
  setWorld(tx, ty, s, ms);
  updateBinoCaption();
}

function updateBinoCaption() {
  var list = landedBirds();
  var focus = birdById(bino.focusId);
  if (focus === null) { return; }
  var def = BIRDS[focus.kind];
  var seen = state.journal[focus.kind] || 0;

  var html = '<span class="ico">' + def.svg + '</span><span>' + def.name + '</span>';
  var tier = tierOf(seen);
  var fresh = focus.tierUp > 0 && focus.tierUp === tier;   // this visit just earned the tier
  if (tier > 0) {
    html = html + '<span class="bino-tier tier-' + tier + (fresh ? ' fresh' : '') + '">' + TIER_NAMES[tier - 1] + (tier === 1 ? '!' : '') + '</span>';
  }
  // What the old pop-up messages said, now under the bird's name, only on the visit that earned it.
  if (fresh && tier === 1 && focus.food) {
    html = html + '<span class="bino-sub"><span class="bs-ico">' + foodIcon(focus.food) + '</span>came for the ' + foodInfo(focus.food).name.toLowerCase() + '</span>';
  } else if (fresh && tier === 2) {
    html = html + '<span class="bino-sub">📖 field notes in your journal</span>';
  } else if (fresh && tier === 3) {
    html = html + '<span class="bino-sub">+5% 🪶 while it feeds</span>';
  }
  if (list.length > 1) {
    html = html + '<span class="bino-dots">';
    for (var d = 0; d < list.length; d++) {
      html = html + '<i' + (list[d].id === focus.id ? ' class="on"' : '') + '></i>';
    }
    html = html + '</span>';
  }

  if (binoCaptionEl.innerHTML === html) { return; }
  binoCaptionEl.classList.add('swap');
  setTimeout(function () {
    binoCaptionEl.innerHTML = html; // built only from constants in this file
    binoCaptionEl.classList.remove('swap');
  }, 200);
}

function restartBinoCycle() {
  if (bino.cycleTimer !== null) { clearInterval(bino.cycleTimer); bino.cycleTimer = null; }
  if (landedBirds().length < 2) { return; }
  bino.cycleTimer = setInterval(function () {
    var list = landedBirds();
    if (!bino.active || list.length < 2) { return; }
    var index = 0;
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === bino.focusId) { index = i; }
    }
    focusOn(list[(index + 1) % list.length], BINO_PAN_MS);
  }, BINO_DWELL_MS + BINO_PAN_MS);
}

function binoBirdLanded(bird) {
  if (!bino.active) {
    bino.active = true;
    binoEl.classList.add('on');
    focusOn(bird, BINO_ZOOM_MS);
  } else {
    // Already watching another bird: pan slowly across to the newcomer.
    focusOn(bird, BINO_PAN_MS);
  }
  restartBinoCycle();
}

function binoBirdLeft(bird) {
  if (bino.settleTimer !== null) { clearTimeout(bino.settleTimer); }
  bino.settleTimer = setTimeout(function () {
    bino.settleTimer = null;
    var list = landedBirds();
    if (list.length === 0) {
      exitBinoculars(false);
      return;
    }
    if (birdById(bino.focusId) === null || bino.focusId === bird.id) {
      focusOn(list[0], BINO_PAN_MS);
    } else {
      updateBinoCaption();
    }
    restartBinoCycle();
  }, BINO_LINGER_MS);
}

function exitBinoculars(instant) {
  if (bino.cycleTimer !== null) { clearInterval(bino.cycleTimer); bino.cycleTimer = null; }
  if (bino.settleTimer !== null) { clearTimeout(bino.settleTimer); bino.settleTimer = null; }
  bino.active = false;
  bino.focusId = null;
  if (instant) {
    worldEl.classList.add('no-anim');
    binoEl.classList.add('no-anim');
    binoEl.classList.remove('on');
    setWorld(0, 0, 1, 0);
    void worldEl.offsetWidth;
    worldEl.classList.remove('no-anim');
    binoEl.classList.remove('no-anim');
    binoCaptionEl.innerHTML = '';
  } else {
    binoEl.classList.remove('on');
    setWorld(0, 0, 1, BINO_ZOOM_MS);
  }
}
