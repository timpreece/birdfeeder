/* Birdfeeder: turn flow
   Matching and cascades, moves, hints, end-of-level screens and level set-up.
*/
'use strict';

/* =========================================================
   CASCADE RESOLUTION
   ========================================================= */
async function resolveBoard() {
  var combo = 0;
  while (true) {
    var matches = findMatches();
    if (matches.length === 0) { break; }
    combo = combo + 1;

    var counts = [];
    for (var c = 0; c < TYPES.length; c++) { counts.push(0); }
    for (var i = 0; i < matches.length; i++) {
      var t = typeAt(matches[i].r, matches[i].c);
      if (t >= 0) { counts[t] = counts[t] + 1; }
    }

    if (combo >= 2) { floatAtElement(boardEl, 'Combo ×' + combo + '!', 'combo'); }

    foodArrivalDelay = launchFoodFlights(matches) ? FOOD_FLIGHT_MS - 150 : 0;
    clearMatchedTiles(matches);
    applyFood(counts);
    foodArrivalDelay = 0;
    updateHUD();
    checkBirds();

    await wait(250);
    applyGravity();
    render();
    await wait(420);
  }
  return combo;
}

/* =========================================================
   TURN FLOW
   ========================================================= */
async function attemptSwap(a, b) {
  if (state.busy || state.ended) { return; }
  if (!isAdjacent(a, b)) { return; }
  state.busy = true;
  clearHint();
  state.selected = null;

  swapCells(a, b);
  render();
  await wait(270);

  var matches = findMatches();
  if (matches.length === 0) {
    // Invalid swap: put the tiles back. No move is spent.
    swapCells(a, b);
    render();
    var elA = elementAt(a);
    var elB = elementAt(b);
    await wait(260);
    if (elA !== null) { pulse(elA, 'nope', 360); }
    if (elB !== null) { pulse(elB, 'nope', 360); }
    await wait(200);
    state.busy = false;
    scheduleHint();
    return;
  }

  // Valid match: spend one move.
  state.moves = state.moves - 1;
  pulse(movesPillEl, 'tick', 200);
  updateHUD();

  await resolveBoard();

  if (checkEnd()) {
    state.busy = false;
    return;
  }
  maybeEventBird();

  if (findPossibleMove() === null) {
    showToast('No moves left, so the seeds are being reshuffled!', '🔀');
    await wait(500);
    shuffleBoard();
    render();
    await wait(520);
    await resolveBoard();
  }

  state.busy = false;
  scheduleHint();
}

function targetsMet() {
  var targets = currentLevel().targets;
  for (var i = 0; i < targets.length; i++) { if (state.attracted[i] < targets[i]) { return false; } }
  return true;
}

// A bird can land while tiles are still falling; wait for the board to settle before ending.
function checkEndWhenBoardSettles() {
  var session = state.session;
  function attempt() {
    if (session !== state.session || state.ended) { return; }
    if (state.busy) { setTimeout(attempt, 200); return; }
    checkEnd();
  }
  attempt();
}

function checkEnd() {
  if (state.ended) { return true; }
  if (targetsMet()) {
    state.ended = true;
    movesPillEl.classList.remove('urgent');
    clearHint();
    showOverlayWhenGardenIsQuiet('clear');
    return true;
  }
  if (state.moves <= 0) {
    state.ended = true;
    clearHint();
    showOverlayWhenGardenIsQuiet('over');
    return true;
  }
  return false;
}

function birdsInGarden() {
  return state.birds.length > 0;
}

// Let any bird that is still feeding finish its meal (and the binoculars come down)
// before the end-of-level card appears.
function showOverlayWhenGardenIsQuiet(kind) {
  var session = state.session;
  var waited = false;

  if (birdsInGarden()) {
    waited = true;
    showToast(kind === 'clear' ? 'Targets met! Enjoy the view' : 'Out of moves. Enjoy the view', kind === 'clear' ? '🎉' : '🍂');
  }

  function poll() {
    if (session !== state.session) { return; }
    if (birdsInGarden() || bino.active || bino.settleTimer !== null) {
      waited = true;
      setTimeout(poll, 250);
      return;
    }
    setTimeout(function () {
      if (session === state.session) { showOverlay(kind); }
    }, waited ? BINO_ZOOM_MS + 300 : 550);
  }
  poll();
}

/* =========================================================
   INPUT: tap-tap and swipe
   ========================================================= */
function cellFromPoint(x, y) {
  var rect = tilesLayer.getBoundingClientRect();
  var cellW = rect.width / COLS;
  var cellH = rect.height / ROWS;
  var c = Math.floor((x - rect.left) / cellW);
  var r = Math.floor((y - rect.top) / cellH);
  if (r < 0 || r >= ROWS || c < 0 || c >= COLS) { return null; }
  return { r: r, c: c };
}

function handleTap(cell) {
  if (state.busy || state.ended || boardHushed()) { return; }
  clearHint();

  if (state.selected === null) {
    state.selected = cell;
    updateSelectionVisual();
    scheduleHint();
    return;
  }

  if (state.selected.r === cell.r && state.selected.c === cell.c) {
    state.selected = null;
    updateSelectionVisual();
    scheduleHint();
    return;
  }

  if (isAdjacent(state.selected, cell)) {
    var from = state.selected;
    state.selected = null;
    updateSelectionVisual();
    attemptSwap(from, cell);
    return;
  }

  state.selected = cell;
  updateSelectionVisual();
  scheduleHint();
}

tilesLayer.addEventListener('pointerdown', function (e) {
  if (state.busy || state.ended || boardHushed()) { return; }
  var cell = cellFromPoint(e.clientX, e.clientY);
  if (cell === null) { return; }
  pointerStart = { x: e.clientX, y: e.clientY, cell: cell, swiped: false };
  try { tilesLayer.setPointerCapture(e.pointerId); } catch (err) { /* capture is optional */ }
});

tilesLayer.addEventListener('pointermove', function (e) {
  if (pointerStart === null || pointerStart.swiped) { return; }
  var rect = tilesLayer.getBoundingClientRect();
  var threshold = (rect.width / COLS) * 0.38;
  var dx = e.clientX - pointerStart.x;
  var dy = e.clientY - pointerStart.y;
  if (Math.abs(dx) < threshold && Math.abs(dy) < threshold) { return; }

  var target;
  if (Math.abs(dx) > Math.abs(dy)) {
    target = { r: pointerStart.cell.r, c: pointerStart.cell.c + (dx > 0 ? 1 : -1) };
  } else {
    target = { r: pointerStart.cell.r + (dy > 0 ? 1 : -1), c: pointerStart.cell.c };
  }
  pointerStart.swiped = true;
  if (target.r < 0 || target.r >= ROWS || target.c < 0 || target.c >= COLS) { return; }
  state.selected = null;
  updateSelectionVisual();
  attemptSwap(pointerStart.cell, target);
});

tilesLayer.addEventListener('pointerup', function () {
  if (pointerStart === null) { return; }
  if (!pointerStart.swiped) { handleTap(pointerStart.cell); }
  pointerStart = null;
});

tilesLayer.addEventListener('pointercancel', function () { pointerStart = null; });

/* =========================================================
   IDLE HINT
   ========================================================= */
function clearHint() {
  if (hintTimer !== null) { clearTimeout(hintTimer); hintTimer = null; }
  for (var i = 0; i < hintedElements.length; i++) { hintedElements[i].classList.remove('hint'); }
  hintedElements = [];
}

function scheduleHint() {
  clearHint();
  hintTimer = setTimeout(function () {
    if (state.busy || state.ended) { return; }
    var move = findPossibleMove();
    if (move === null) { return; }
    var elA = elementAt(move.a);
    var elB = elementAt(move.b);
    if (elA !== null) { elA.classList.add('hint'); hintedElements.push(elA); }
    if (elB !== null) { elB.classList.add('hint'); hintedElements.push(elB); }
  }, HINT_DELAY_MS);
}

/* =========================================================
   END SCREENS
   ========================================================= */
function visitorsHtml() {
  var parts = [];
  for (var i = 0; i < BIRD_ORDER.length; i++) {
    var kind = BIRD_ORDER[i];
    if (state.visits[kind]) {
      parts.push('<span class="visitor">' + BIRDS[kind].svg + '×' + state.visits[kind] + '</span>');
    }
  }
  return parts.length > 0 ? parts.join('') : '<span class="visitor-none">No visitors this time</span>';
}

function showOverlay(kind) {
  if (targetsMet()) { kind = 'clear'; }
  state.overlayKind = kind;
  var lv = currentLevel();
  var seasonName = SEASON_NAMES[lv.season];
  var loc = currentLocation();
  var prog = progressOf(state.locationId);
  var isLastLevel = prog.level === loc.levels.length - 1;
  var html = '';
  var action = null;

  if (kind === 'clear') {
    var nextIndex = isLastLevel ? 0 : prog.level + 1;
    var next = loc.levels[nextIndex];
    // Progress is saved now, so the next season is ready even after a refresh.
    prog.level = nextIndex;
    if (isLastLevel) { prog.done = true; }
    saveGame();

    if (isLastLevel) {
      var nextLoc = LOCATIONS[loc.year] || null;   // year is 1-based, so this is the following location
      var nextText = 'You\'ve completed every location. Replay any of them from the map.';
      if (nextLoc !== null) {
        nextText = isUnlocked(nextLoc)
          ? 'The ' + nextLoc.name + ' is now open on the map!'
          : 'Next on the map: the ' + nextLoc.name + '. Check the map to see what it needs.';
        selectedPlace = nextLoc.id;
      }
      html =
        '<div class="overlay-emoji">🏡</div>' +
        '<div class="overlay-title">Year ' + loc.year + ' complete!</div>' +
        '<div class="overlay-text">Four seasons at the ' + loc.name + '. ' + nextText + '</div>' +
        '<div class="overlay-stats">' +
          '<div class="stat"><div class="k">Feathers</div><div class="v" id="overlayTokens">🪶 ' + state.tokens + '</div></div>' +
          '<div class="stat"><div class="k">Journal</div><div class="v">📖 ' + speciesSeen() + '/' + BIRD_ORDER.length + '</div></div>' +
          '<div class="stat wide"><div class="k">' + seasonName + ' visitors</div><div class="v visitors">' + visitorsHtml() + '</div></div>' +
        '</div>' +
        '<button class="overlay-btn" id="overlayBtn">Back to the map 🗺️</button>';
    } else {
      html =
        '<div class="overlay-emoji">' + SEASON_ICONS[lv.season] + '</div>' +
        '<div class="overlay-title">' + seasonName + ' complete!</div>' +
        '<div class="overlay-text">The ' + loc.name + ' is full of birdsong. ' + SEASON_NAMES[next.season] + ' is on its way.</div>' +
        '<div class="overlay-stats">' +
          '<div class="stat"><div class="k">Moves left</div><div class="v">' + state.moves + '</div></div>' +
          '<div class="stat"><div class="k">Feathers</div><div class="v" id="overlayTokens">🪶 ' + state.tokens + '</div></div>' +
          '<div class="stat wide"><div class="k">Garden visitors</div><div class="v visitors">' + visitorsHtml() + '</div></div>' +
        '</div>' +
        '<button class="overlay-btn" id="overlayBtn">On to ' + SEASON_ICONS[next.season] + ' ' + SEASON_NAMES[next.season] + ' →</button>';
    }
    action = isLastLevel
      ? function () { hideOverlay(); abandonGarden(); showScreen('map'); }
      : function () { startLevel(); };
  } else {
    var feederStats = '';
    for (var f = 0; f < lv.feeders.length; f++) {
      feederStats = feederStats + '<div class="stat"><div class="k"><span class="k-ico">' + foodIcon(lv.feeders[f]) + '</span> ' + feederWord(f) + '</div><div class="v">🐦 ' + Math.min(state.attracted[f], lv.targets[f]) + '/' + lv.targets[f] + '</div></div>';
    }
    html =
      '<div class="overlay-emoji">🌧️</div>' +
      '<div class="overlay-title">Game Over</div>' +
      '<div class="overlay-text">' + REGION.gameOverText + '</div>' +
      '<div class="overlay-stats">' +
        feederStats +
        '<div class="stat wide"><div class="k">Feathers kept</div><div class="v" id="overlayTokens">🪶 ' + state.tokens + '</div></div>' +
      '</div>' +
      '<button class="overlay-btn warm" id="overlayBtn">Restart ' + seasonName + ' ↺</button>';
    action = function () { startLevel(); };
  }

  // Anything newly on sale gets announced once, below the result, with a way into the Store.
  var news = storeNewsItems();
  if (news.length > 0) {
    var items = '';
    for (var n = 0; n < news.length && n < 3; n++) {
      items = items + '<div class="sn-item">' + itemArt(news[n]) + news[n].name + '</div>';
      state.storeAnnounced[news[n].id] = true;
    }
    var more = news.length > 3 ? '<div class="sn-more">…and ' + (news.length - 3) + ' more</div>' : '';
    for (var m = 3; m < news.length; m++) { state.storeAnnounced[news[m].id] = true; }
    saveGame();
    var storeCard = '<div class="store-news"><div class="sn-title">🛒 New in the Store</div><div class="sn-items">' + items + '</div>' + more + '</div>';
    html = html.replace('<button class="overlay-btn', storeCard + '<button class="overlay-btn') +
      '<button class="overlay-btn ghost" id="overlayStore">Visit the Store</button>';
  }

  overlayCard.innerHTML = html; // built from constants and numbers in this file
  overlayEl.classList.remove('hidden');
  document.getElementById('overlayBtn').addEventListener('click', action);
  var storeBtn = document.getElementById('overlayStore');
  if (storeBtn !== null) {
    storeBtn.addEventListener('click', function () { hideOverlay(); abandonGarden(); showScreen('store'); });
  }
}

function hideOverlay() {
  overlayEl.classList.add('hidden');
  overlayCard.innerHTML = '';
  state.overlayKind = null;
}

/* =========================================================
   LEVEL SET-UP / RESTART
   ========================================================= */
async function startLevel() {
  var lv = currentLevel();
  state.session = state.session + 1;
  for (var i = 0; i < state.timers.length; i++) { clearTimeout(state.timers[i]); }
  state.timers = [];
  clearHint();

  // Feather Tokens and the journal carry over; everything in the garden resets.
  state.moves = lv.moves;
  state.hawkThisLevel = false;
  state.hushUntil = 0;
  endBirdMoment();
  state.scaredUntil = 0;
  state.attracted = lv.feeders.map(function () { return 0; });
  state.visits = {};
  state.birds = [];
  state.selected = null;
  state.ended = false;
  state.busy = true;

  for (var k = 0; k < ALL_SPOTS.length; k++) {
    var spot = spotEls[ALL_SPOTS[k]];
    while (spot.firstChild) { spot.removeChild(spot.firstChild); }
  }
  while (tilesLayer.firstChild) { tilesLayer.removeChild(tilesLayer.firstChild); }
  tileElements.clear();

  exitBinoculars(true);
  hideOverlay();
  closeJournal();
  introEl.classList.add('hidden');
  introResolve = null;
  applySeasonScene(lv);
  setupFeeders(lv);
  applyKitScene(lv);
  setupSpawnWeights(lv);
  buildInitialGrid();
  updateSun(true);   // back to sunrise without sweeping across the sky
  updateHUD();
  updateJournalBadge();
  render();
  var session = state.session;
  await wait(450);
  if (session !== state.session) { return; }
  await showIntro(lv, false);
  if (session !== state.session) { return; }

  state.busy = false;
  scheduleHint();
}
