"""Birdfeeder smoke test.

Checks every region pack's data, then plays the first level of each region
to the end with a simple bot, failing on any script error.

    pip install playwright && playwright install chromium
    python tests/check.py            # all regions
    python tests/check.py uk         # just one
    python tests/check.py --shots    # also save screenshots to tests/shots/
"""
import asyncio, os, sys, pathlib
from playwright.async_api import async_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
INDEX = (ROOT / 'index.html').as_uri()
SHOTS = '--shots' in sys.argv
WANTED = [a for a in sys.argv[1:] if not a.startswith('--')]

DATA_CHECKS = r"""() => {
  const out = [];
  for (const id in REGIONS) {
    const R = REGIONS[id], B = R.birds, L = R.locations, say = m => out.push(id + ': ' + m);
    for (const k of R.birdOrder) {
      const d = B[k];
      if (!d) { say('birdOrder names a missing bird: ' + k); continue; }
      if (!d.svg) say(k + ' has no drawing');
      if (!(R.birdLocations[k] || []).length) say(k + ' has no locations');
      if (!d.facts || d.facts.length < 2) say(k + ' needs two facts');
    }
    for (const k in B) if (!R.birdOrder.includes(k)) say(k + ' is missing from birdOrder');
    if (L[0].unlock) say('the first location must be unlocked from the start');
    const ids = L.map(l => l.id);
    for (const loc of L) {
      for (const b of loc.scenery || []) if (!(b in SCENERY_BLOCKS)) say(loc.id + ' uses unknown scenery block ' + b);
      if (loc.unlock && loc.unlock.after && !ids.includes(loc.unlock.after)) say(loc.id + ' unlocks after unknown location ' + loc.unlock.after);
      for (const e of (loc.eventBirds || (loc.eventBird ? [{id: loc.eventBird}] : []))) if (!B[e.id] || B[e.id].where !== 'event') say(loc.id + ' has unknown event bird ' + e.id);
      for (const lv of loc.levels) lv.feeders.forEach(f => {
        const fits = Object.keys(B).filter(k => { const d = B[k];
          return d.where === 'feeder' && d.foods.includes(f) && d.seasons.includes(lv.season) && (R.birdLocations[k] || []).includes(loc.id); });
        if (!fits.length) say(loc.id + ' ' + lv.season + ': no bird will come to the ' + f + ' feeder');
        if (!(f in lv.weights)) say(loc.id + ' ' + lv.season + ': ' + f + ' never appears on the board');
      });
    }
    for (const k of R.birdOrder) {
      const d = B[k]; if (!d || d.where === 'event') continue;
      const ok = L.some(loc => (R.birdLocations[k] || []).includes(loc.id) && loc.levels.some(lv => d.seasons.includes(lv.season) &&
        d.foods.some(f => lv.feeders.includes(f) || (d.where === 'ground' && f === 'apple' && lv.weights.apple))));
      if (!ok) say(k + ' can never be seen');
    }
    for (const s of R.splashBirds) if (!B[s.id]) say('unknown splash bird ' + s.id);
    const slots = ['feeder', 'table', 'water', 'planting', 'ornament', 'optics', 'cap', 'jacket'], itemIds = new Set();
    for (const it of R.store) {
      if (itemIds.has(it.id)) say('store item listed twice: ' + it.id); itemIds.add(it.id);
      if (!slots.includes(it.slot)) say('store item ' + it.id + ' has unknown slot ' + it.slot);
      if (!it.unlock || !(it.unlock.species <= R.birdOrder.length)) say('store item ' + it.id + ' can never go on sale');
      if (!(it.price > 0)) say('store item ' + it.id + ' has no price');
    }
    if (!B[R.introBird]) say('unknown intro bird ' + R.introBird);
  }
  return out;
}"""

FIND_MOVE = r"""() => {
  const g = Array.from({length: 8}, () => Array(8).fill(-1));
  document.querySelectorAll('#tiles .tile:not(.popping)').forEach(t => {
    const m = t.style.transform.match(/translate\((-?[\d.]+)%, (-?[\d.]+)%\)/); if (!m) return;
    const c = Math.round(m[1] / 100), r = Math.round(m[2] / 100);
    if (r >= 0 && r < 8) g[r][c] = +[...t.classList].find(x => /^t\d$/.test(x)).slice(1);
  });
  const line = (r, c) => { const t = g[r][c]; let h = 1, v = 1;
    for (let x = c - 1; x >= 0 && g[r][x] === t; x--) h++; for (let x = c + 1; x < 8 && g[r][x] === t; x++) h++;
    for (let y = r - 1; y >= 0 && g[y][c] === t; y--) v++; for (let y = r + 1; y < 8 && g[y][c] === t; y++) v++;
    return h >= 3 || v >= 3; };
  const sw = (a, b) => { const t = g[a[0]][a[1]]; g[a[0]][a[1]] = g[b[0]][b[1]]; g[b[0]][b[1]] = t; };
  let best = null;
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) for (const [dr, dc] of [[0, 1], [1, 0]]) {
    const r2 = r + dr, c2 = c + dc; if (r2 > 7 || c2 > 7) continue;
    sw([r, c], [r2, c2]); const hit = line(r, c) || line(r2, c2); const p = (g[r][c] < 2 || g[r2][c2] < 2) ? 1 : 0; sw([r, c], [r2, c2]);
    if (hit && (!best || p > best.p)) best = {a: [r, c], b: [r2, c2], p};
  }
  return best;
}"""

async def play_region(browser, region):
    page = await browser.new_page(viewport={'width': 400, 'height': 844})
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
    await page.goto(INDEX + '?region=' + region)
    await page.evaluate('localStorage.clear()'); await page.reload(); await page.wait_for_timeout(300)
    edition = await page.evaluate('REGION.edition')
    await page.mouse.click(200, 400); await page.wait_for_timeout(400)
    if SHOTS: await page.screenshot(path=f'{SHOT_DIR}/{region}_menu.png')
    await page.click('#menuPlay'); await page.wait_for_timeout(400)
    await page.click('[data-action=enter]'); await page.wait_for_timeout(1200)
    await page.click('#introGo'); await page.wait_for_timeout(1500)
    result = 'no result'
    for move in range(40):
        m = await page.evaluate(FIND_MOVE)
        if not m: result = 'bot found no move'; break
        box = await page.locator('#tiles').bounding_box(); cell = box['width'] / 8
        for rc in (m['a'], m['b']):
            await page.mouse.click(box['x'] + cell * (rc[1] + .5), box['y'] + cell * (rc[0] + .5)); await page.wait_for_timeout(80)
        await page.wait_for_timeout(2600)
        if SHOTS and move == 5: await page.screenshot(path=f'{SHOT_DIR}/{region}_game.png')
        if not await page.evaluate("document.getElementById('overlay').classList.contains('hidden')"): break
    await page.wait_for_timeout(9000)   # birds finish feeding before the end screen
    title = await page.evaluate("(document.querySelector('.overlay-title') || {}).textContent || ''")
    if title: result = 'ended: ' + title
    if SHOTS: await page.screenshot(path=f'{SHOT_DIR}/{region}_end.png')
    await page.close()
    return edition, result, errors

async def main():
    failures = 0
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page(); await page.goto(INDEX); await page.wait_for_timeout(300)
        regions = await page.evaluate('Object.keys(REGIONS)')
        problems = await page.evaluate(DATA_CHECKS); await page.close()
        print('Data:', 'OK' if not problems else '%d problem(s)' % len(problems))
        for msg in problems: print('  -', msg)
        failures += len(problems)
        for region in (WANTED or regions):
            edition, result, errors = await play_region(browser, region)
            ok = result.startswith('ended') and not errors
            print('%-4s %-14s %s' % (region, edition, result) + ('' if ok else '  <-- FAIL'))
            for e in errors: print('  error:', e)
            failures += 0 if ok else 1
        await browser.close()
    print('PASSED' if not failures else 'FAILED')
    sys.exit(1 if failures else 0)

SHOT_DIR = str(ROOT / 'tests' / 'shots')
if SHOTS: os.makedirs(SHOT_DIR, exist_ok=True)
asyncio.run(main())
