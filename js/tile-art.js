/* Birdfeeder: board tile drawings
   One icon per food, drawn in the same flat style as the birds, so the
   board looks the same on every phone (emoji differ between devices).
   TILE_ART[key] is an SVG string; TILE_COLOURS gives each tile's background.
*/
'use strict';

function tSvg(inner) { return '<svg class="tile-icon" viewBox="0 0 40 40" aria-hidden="true">' + inner + '</svg>'; }

var TILE_ART = {
  // Sunflower hearts: a little heap of pale hulled kernels.
  seed: tSvg(
    '<g stroke="#7a5a2e" stroke-width="1.1">' +
    '<path d="M9 30 Q4 22 10 15 Q16 22 9 30 Z" fill="#f6efdc"/>' +
    '<path d="M31 30 Q36 22 30 15 Q24 22 31 30 Z" fill="#f6efdc"/>' +
    '<path d="M20 33 Q13 25 20 17 Q27 25 20 33 Z" fill="#fbf6ea"/>' +
    '<path d="M14 21 Q10 12 17 7 Q21 14 14 21 Z" fill="#fbf6ea"/>' +
    '<path d="M26 21 Q30 12 23 7 Q19 14 26 21 Z" fill="#f6efdc"/></g>' +
    '<g stroke="#c9b48a" stroke-width="0.8" fill="none"><path d="M9 28 Q8 22 10 18"/><path d="M31 28 Q32 22 30 18"/><path d="M20 31 Q19 25 20 20"/><path d="M15 19 Q14 13 16.6 10"/><path d="M25 19 Q26 13 23.4 10"/></g>'),
  // Mealworms: two curled golden grubs.
  worm: tSvg(
    '<path d="M8 22 Q8 10 19 10 Q29 10 29 18" stroke="#b07a2e" stroke-width="7" fill="none" stroke-linecap="round"/>' +
    '<path d="M8 22 Q8 10 19 10 Q29 10 29 18" stroke="#e6a94e" stroke-width="5.4" fill="none" stroke-linecap="round"/>' +
    '<path d="M11 15 l2.6 1.6 M15 11.4 l1.2 2.4 M20 10.2 v2.6 M24.6 11 l-1 2.4 M28 14.4 l-2.4 1" stroke="#b07a2e" stroke-width="0.9"/>' +
    '<path d="M14 30 Q22 34 30 28 Q34 24 31 21" stroke="#b07a2e" stroke-width="7" fill="none" stroke-linecap="round"/>' +
    '<path d="M14 30 Q22 34 30 28 Q34 24 31 21" stroke="#f0b85e" stroke-width="5.4" fill="none" stroke-linecap="round"/>' +
    '<path d="M18 29.6 l-0.6 2.6 M22.6 30 l0.2 2.6 M27 28.4 l1.2 2.2 M30.4 25.2 l2.4 0.8" stroke="#b07a2e" stroke-width="0.9"/>' +
    '<circle cx="29" cy="18.6" r="1" fill="#5a3a1a"/><circle cx="14" cy="30" r="1" fill="#5a3a1a"/>'),
  // Peanut granules: split kernels with their papery red skins.
  peanut: tSvg(
    '<g stroke="#a8582e" stroke-width="1.2">' +
    '<ellipse cx="13" cy="15" rx="7" ry="8.5" transform="rotate(-20 13 15)" fill="#f2cf94"/>' +
    '<ellipse cx="27" cy="15" rx="7" ry="8.5" transform="rotate(20 27 15)" fill="#f6d9a6"/>' +
    '<ellipse cx="20" cy="27" rx="8.5" ry="7" fill="#f2cf94"/></g>' +
    '<path d="M11 9 Q14 15 12.6 21 M29 9 Q26 15 27.4 21 M13 27 H27" stroke="#d29a5a" stroke-width="1.1" fill="none" stroke-linecap="round"/>' +
    '<g fill="#c4683a"><path d="M7 19 Q6 13 9 9 Q8 15 10 21 Z"/><path d="M33 19 Q34 13 31 9 Q32 15 30 21 Z"/><path d="M12 31 Q20 36 28 31 Q20 34 12 31 Z"/></g>'),
  // Water: a single drop with a highlight.
  water: tSvg(
    '<path d="M20 5 Q31 19 31 25 Q31 34 20 34 Q9 34 9 25 Q9 19 20 5 Z" fill="#3a9ad8"/>' +
    '<path d="M20 8 Q28 19 28.6 24.6 Q28 31 20 31.6 Q25 26 20 8 Z" fill="#2a82c0" opacity="0.6"/>' +
    '<path d="M14 23 Q14 18 18 13" stroke="#cfeaff" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
    '<circle cx="14.4" cy="27" r="1.4" fill="#cfeaff"/>'),
  // Windfall apple: red, with a stalk and a leaf.
  apple: tSvg(
    '<path d="M20 12 Q12 7 8 14 Q4 22 9 29 Q13 35 20 32 Q27 35 31 29 Q36 22 32 14 Q28 7 20 12 Z" fill="#d8402e"/>' +
    '<path d="M20 12 Q28 7 32 14 Q36 22 31 29 Q28 33 24 33 Q31 26 29 17 Q27 12 20 12 Z" fill="#b82e22"/>' +
    '<path d="M12 16 Q10 21 12 25" stroke="#f08a72" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
    '<path d="M20 12 Q20 7 22 4" stroke="#6b4a2c" stroke-width="1.8" fill="none" stroke-linecap="round"/>' +
    '<path d="M21.5 7 Q27 3 31 6 Q27 10 21.5 7 Z" fill="#5f9a4a"/>'),
  // Berries: a pair of cherries on a forked stalk, with a leaf.
  berry: tSvg(
    '<path d="M22 5 Q16 12 12 22 M22 5 Q25 14 28 23" stroke="#6b4a2c" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
    '<path d="M22 5 Q30 2 34 7 Q28 10 22 5 Z" fill="#5f9a4a"/><path d="M23.5 5.4 Q28 5 32 6.6" stroke="#8cc070" stroke-width="0.7" fill="none"/>' +
    '<circle cx="12" cy="27" r="7.4" fill="#c4213a"/><path d="M12 27 m-7.4 0 a7.4 7.4 0 0 0 14.8 0 a6 5 0 0 1 -14.8 0" fill="#9a1630" opacity="0.6"/>' +
    '<circle cx="28" cy="28" r="7.4" fill="#d22a42"/><path d="M28 28 m-7.4 0 a7.4 7.4 0 0 0 14.8 0 a6 5 0 0 1 -14.8 0" fill="#9a1630" opacity="0.6"/>' +
    '<ellipse cx="9.4" cy="24.4" rx="1.8" ry="2.6" fill="#f6a0ac" transform="rotate(-25 9.4 24.4)"/><ellipse cx="25.4" cy="25.4" rx="1.8" ry="2.6" fill="#f6a0ac" transform="rotate(-25 25.4 25.4)"/>'),
  // Nyjer: a heap of tiny slim black seeds.
  nyjer: tSvg(
    (function () {
      // A loose pile of slim black seeds, each with a pale glint, so the seeds read individually.
      var seeds = [[20,10,10],[15,14,-30],[25,14,35],[11,19,60],[19,18,5],[28,19,-50],[8,25,-70],[15,23,40],[23,23,-15],[31,25,70],[12,29,10],[19,28,-60],[26,28,30],[33,30,-20],[7,31,50],[17,33,80],[24,33,-35],[30,34,15]];
      var out = '';
      for (var i = 0; i < seeds.length; i++) {
        var s = seeds[i];
        out = out + '<g transform="translate(' + s[0] + ' ' + s[1] + ') rotate(' + s[2] + ')"><ellipse rx="1.5" ry="3.4" fill="#1e1c1a"/><ellipse cx="-0.4" cy="-1.2" rx="0.45" ry="1.2" fill="#8a847c"/></g>';
      }
      return out;
    })()),
  // Suet balls: three seeded fat balls in a little pyramid.
  suet: tSvg(
    (function () {
      var ball = function (cx, cy, r) {
        return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#e9c75e"/>' +
          '<path d="M' + (cx - r * 0.7) + ' ' + (cy + r * 0.3) + ' A' + r + ' ' + r + ' 0 0 0 ' + (cx + r * 0.8) + ' ' + (cy + r * 0.45) + '" stroke="#c99a36" stroke-width="2.2" fill="none" opacity="0.7"/>' +
          '<circle cx="' + (cx - r * 0.35) + '" cy="' + (cy - r * 0.4) + '" r="' + (r * 0.28) + '" fill="#fbe9ad"/>' +
          '<g fill="#7a4e24"><circle cx="' + (cx + r * 0.3) + '" cy="' + (cy - r * 0.2) + '" r="0.9"/><circle cx="' + (cx - r * 0.3) + '" cy="' + (cy + r * 0.35) + '" r="0.9"/><circle cx="' + (cx + r * 0.45) + '" cy="' + (cy + r * 0.4) + '" r="0.8"/><circle cx="' + (cx - r * 0.6) + '" cy="' + (cy - r * 0.05) + '" r="0.7"/></g>';
      };
      return '<ellipse cx="20" cy="34" rx="15" ry="2.4" fill="rgba(90,70,30,0.18)"/>' + ball(11.5, 26, 8) + ball(28.5, 26, 8) + ball(20, 13.5, 8);
    })())
};

// Background for each tile: distinct hues and, as far as possible, distinct lightness (readable in greyscale).
// The drawing for a food, by key (falls back to its emoji for a food without one).
function foodIcon(key) { return TILE_ART[key] || foodInfo(key).emoji; }

var TILE_COLOURS = {
  seed:   ['#ffe58a', '#f3be36'],
  worm:   ['#ffd2cf', '#f29a94'],
  peanut: ['#ffd9b8', '#e9a066'],
  water:  ['#cfeafc', '#7cc2ee'],
  apple:  ['#e2f5d2', '#a8d98a'],
  berry:  ['#eadfff', '#b9a2ef'],
  nyjer:  ['#e3eceb', '#a9bfbb'],
  suet:   ['#fffaf0', '#ece0c2']
};
