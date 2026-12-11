/* Birdfeeder: garden kit drawings (stage 4 art pass)
   One drawing per item, used in the garden, the Store and My Garden.
   KIT_DRAW[id](season) returns an SVG string. Items that change with the
   seasons use the season; the rest ignore it. Classes such as "k-sway",
   "k-spray", "k-steam" and "k-bee" are animated by css/styles.css.
*/
'use strict';

function kSvg(w, h, inner) {
  return '<svg viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="xMidYMax meet" aria-hidden="true">' + inner + '</svg>';
}
function kShadow(cx, cy, rx) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + (rx * 0.16).toFixed(1) + '" fill="rgba(40,50,35,0.18)"/>'; }

// A seed-filled window for tube feeders: x, y, width, height, seed colours.
function kSeeds(x, y, w, h, base, dot) {
  var dots = '';
  for (var r = 0; r < h / 3.2; r++) {
    for (var c = 0; c < w / 3.4; c++) {
      var dx = x + 1.6 + c * 3.4 + (r % 2 ? 1.6 : 0), dy = y + 2 + r * 3.2;
      if (dx < x + w - 1 && dy < y + h - 1) { dots = dots + '<ellipse cx="' + dx.toFixed(1) + '" cy="' + dy.toFixed(1) + '" rx="0.9" ry="1.3" fill="' + dot + '"/>'; }
    }
  }
  return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="1.5" fill="' + base + '"/>' + dots;
}

var KIT_DRAW = {
  /* ---------------- Hanging feeders ---------------- */
  standardfeeder: function () {
    return kSvg(40, 100,
      '<circle cx="20" cy="4" r="2.6" fill="none" stroke="#8d9a8a" stroke-width="1.4"/>' +
      '<path d="M7 19 Q20 3 33 19 Z" fill="#7fae78"/><path d="M11 15 Q18 8 24 9" stroke="#a9d1a1" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
      '<rect x="12" y="19" width="16" height="61" rx="3" fill="#eef6ee" stroke="#cfe0cc" stroke-width="1"/>' +
      kSeeds(13.5, 40, 13, 38, '#efe1bd', '#4a3a2c') +
      '<rect x="14" y="21" width="3" height="56" rx="1.5" fill="#ffffff" opacity="0.6"/>' +
      '<circle cx="12" cy="72" r="1.6" fill="#4d5a49"/><circle cx="28" cy="72" r="1.6" fill="#4d5a49"/>' +
      '<path d="M4 75 H12 M28 75 H36" stroke="#7fa87a" stroke-width="1.8" stroke-linecap="round"/>' +
      '<path d="M9 80 H31 Q29 87 20 87 Q11 87 9 80 Z" fill="#6f9d6a"/>');
  },
  tubefeeder: function () {
    return kSvg(40, 100,
      '<path d="M20 1 V8" stroke="#8e979c" stroke-width="1.4"/><circle cx="20" cy="2.5" r="2" fill="none" stroke="#8e979c" stroke-width="1.2"/>' +
      '<path d="M8 18 Q20 6 32 18 Z" fill="#a9b2b7"/><rect x="8" y="17" width="24" height="3" rx="1" fill="#8e979c"/>' +
      '<path d="M12 13 Q17 9 23 9.5" stroke="#d6dde0" stroke-width="1.5" fill="none" stroke-linecap="round"/>' +
      '<rect x="12" y="20" width="16" height="60" rx="2.5" fill="#f2f8fb" stroke="#c9d6dc" stroke-width="1"/>' +
      kSeeds(13.5, 36, 13, 42, '#efe1bd', '#4a3a2c') +
      '<rect x="14" y="22" width="2.6" height="56" rx="1.3" fill="#ffffff" opacity="0.7"/>' +
      '<g fill="#8e979c"><rect x="9.5" y="44" width="4" height="4" rx="1"/><rect x="26.5" y="44" width="4" height="4" rx="1"/><rect x="9.5" y="68" width="4" height="4" rx="1"/><rect x="26.5" y="68" width="4" height="4" rx="1"/></g>' +
      '<path d="M3 49 H11 M29 49 H37 M3 73 H11 M29 73 H37" stroke="#8e979c" stroke-width="1.6" stroke-linecap="round"/>' +
      '<rect x="10" y="80" width="20" height="5" rx="2" fill="#a9b2b7"/><rect x="10" y="80" width="20" height="1.5" fill="#c8cfd3"/>');
  },
  nyjerfeeder: function () {
    var mesh = '';
    for (var y = 18; y < 84; y = y + 3.2) { mesh = mesh + '<path d="M14 ' + y.toFixed(1) + ' H26" stroke="#8a8f86" stroke-width="0.45"/>'; }
    for (var x = 14.6; x < 26; x = x + 2.4) { mesh = mesh + '<path d="M' + x.toFixed(1) + ' 18 V84" stroke="#8a8f86" stroke-width="0.45"/>'; }
    return kSvg(40, 100,
      '<circle cx="20" cy="3" r="2.2" fill="none" stroke="#b48d2a" stroke-width="1.3"/>' +
      '<path d="M11 16 Q20 4 29 16 Z" fill="#e2bf4f"/><rect x="11" y="15" width="18" height="3" rx="1" fill="#c19a32"/>' +
      '<path d="M14 12 Q18 8 22 8.5" stroke="#f3dc8c" stroke-width="1.3" fill="none" stroke-linecap="round"/>' +
      '<rect x="14" y="18" width="12" height="66" rx="1.5" fill="#f4f0e2"/>' +
      kSeeds(14.6, 34, 10.8, 49, '#3a3430', '#1c1916') + mesh +
      '<path d="M8 60 H14 M26 60 H32 M8 76 H14 M26 76 H32" stroke="#c19a32" stroke-width="1.5" stroke-linecap="round"/>' +
      '<rect x="12" y="84" width="16" height="4.5" rx="2" fill="#e2bf4f"/><rect x="12" y="84" width="16" height="1.4" fill="#f3dc8c"/>');
  },
  suetcage: function () {
    var grid = '';
    for (var gx = 9; gx <= 31; gx = gx + 4.4) { grid = grid + '<path d="M' + gx.toFixed(1) + ' 32 V64" stroke="#2f342e" stroke-width="1"/>'; }
    for (var gy = 32; gy <= 64; gy = gy + 4) { grid = grid + '<path d="M9 ' + gy + ' H31" stroke="#2f342e" stroke-width="1"/>'; }
    return kSvg(40, 100,
      '<path d="M20 2 V14 M20 14 L10 30 M20 14 L30 30" stroke="#5a6058" stroke-width="1.1" fill="none"/>' +
      '<circle cx="20" cy="3" r="2" fill="none" stroke="#5a6058" stroke-width="1.2"/>' +
      '<rect x="7" y="28" width="26" height="4" rx="1.2" fill="#3a4038"/>' +
      '<g><circle cx="15" cy="39" r="5" fill="#e9c75e"/><circle cx="25" cy="39" r="5" fill="#e9c75e"/><circle cx="15" cy="49" r="5" fill="#e9c75e"/><circle cx="25" cy="49" r="5" fill="#e9c75e"/><circle cx="15" cy="58.6" r="4.4" fill="#e9c75e"/><circle cx="25" cy="58.6" r="4.4" fill="#e9c75e"/></g>' +
      '<g fill="#fbe9ad"><circle cx="13.4" cy="37.2" r="1.3"/><circle cx="23.4" cy="37.2" r="1.3"/><circle cx="13.4" cy="47.2" r="1.3"/><circle cx="23.4" cy="47.2" r="1.3"/></g>' +
      '<g fill="#7a4e24"><circle cx="17" cy="40" r="0.7"/><circle cx="26" cy="41" r="0.7"/><circle cx="14" cy="51" r="0.7"/><circle cx="27" cy="50" r="0.7"/><circle cx="16" cy="59" r="0.7"/><circle cx="24" cy="60" r="0.7"/></g>' +
      grid + '<rect x="9" y="32" width="22" height="32" rx="1" fill="none" stroke="#2f342e" stroke-width="1.6"/>' +
      '<rect x="7" y="64" width="26" height="3.5" rx="1.2" fill="#3a4038"/>');
  },

  /* ---------------- Bird tables ---------------- */
  simpletable: function () {
    return kSvg(80, 110,
      kShadow(40, 106, 18) +
      '<path d="M6 30 L40 8 L74 30 Z" fill="#b5835a"/><path d="M6 30 L40 8 L40 30 Z" fill="#c4916a"/>' +
      '<rect x="4" y="29" width="72" height="4" rx="1.5" fill="#8f6240"/>' +
      '<rect x="13" y="33" width="4" height="20" fill="#9a6c47"/><rect x="63" y="33" width="4" height="20" fill="#9a6c47"/>' +
      '<rect x="6" y="52" width="68" height="3" rx="1" fill="#9a6c47"/>' +
      '<rect x="4" y="55" width="72" height="6" rx="2" fill="#b07d56"/><rect x="4" y="55" width="72" height="2" fill="#c8966c"/>' +
      '<rect x="37" y="61" width="6" height="42" fill="#9a6c47"/><rect x="37" y="61" width="2" height="42" fill="#b07d56"/>' +
      '<path d="M28 106 L37 100 H43 L52 106 Z" fill="#8f6240"/>');
  },
  birdtable: function () {
    var shingles = '';
    for (var row = 0; row < 3; row++) {
      var y = 14 + row * 6.5, half = 10 + row * 11;
      for (var sx = 40 - half; sx < 40 + half - 2; sx = sx + 6) {
        shingles = shingles + '<path d="M' + sx.toFixed(1) + ' ' + y + ' q3 5 6 0" fill="none" stroke="#4a2e1e" stroke-width="0.9"/>';
      }
    }
    return kSvg(80, 110,
      kShadow(40, 106, 20) +
      '<path d="M4 32 L40 6 L76 32 Z" fill="#7a4b30"/>' + shingles +
      '<path d="M2 33 L40 5 L78 33" fill="none" stroke="#5a3826" stroke-width="2.6" stroke-linecap="round"/>' +
      '<rect x="12" y="33" width="5" height="19" fill="#6b4329"/><rect x="63" y="33" width="5" height="19" fill="#6b4329"/>' +
      '<path d="M14 37 v12 M65 37 v12" stroke="#4e3020" stroke-width="0.8"/>' +
      '<rect x="3" y="49" width="74" height="4" rx="1" fill="#6b4329"/>' +
      '<rect x="2" y="53" width="76" height="9" rx="2" fill="#8a5a3a"/>' +
      '<path d="M6 56 Q20 55 34 57 T62 56 T76 57 M6 59 Q22 58 40 60 T76 59" stroke="#6b4329" stroke-width="0.7" fill="none"/>' +
      '<rect x="36" y="62" width="8" height="40" fill="#6b4329"/><path d="M38 64 v36" stroke="#4e3020" stroke-width="0.8"/>' +
      '<path d="M24 106 L36 98 H44 L56 106 Z" fill="#5a3826"/><path d="M30 106 L40 96 L50 106" stroke="#4e3020" stroke-width="1" fill="none"/>');
  },

  /* ---------------- Water ---------------- */
  waterdish: function () {
    return kSvg(80, 34,
      kShadow(40, 30, 32) +
      '<path d="M6 14 Q8 28 40 28 Q72 28 74 14 Z" fill="#c4734b"/>' +
      '<ellipse cx="40" cy="14" rx="34" ry="8" fill="#d68a60"/><ellipse cx="40" cy="14" rx="29" ry="5.6" fill="#8ec8e8"/>' +
      '<path d="M22 12 Q34 9 46 11" stroke="#d9f1fb" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
      '<path d="M12 22 Q40 30 68 22" stroke="#a9603c" stroke-width="1" fill="none"/>');
  },
  fountain: function () {
    return kSvg(80, 80,
      kShadow(40, 77, 34) +
      '<path d="M6 60 Q8 74 40 74 Q72 74 74 60 Z" fill="#b5ad9e"/><ellipse cx="40" cy="60" rx="34" ry="8" fill="#cfc8ba"/><ellipse cx="40" cy="60" rx="29" ry="5.5" fill="#8ec8e8"/>' +
      '<rect x="35" y="30" width="10" height="30" rx="2" fill="#c7c0b2"/><rect x="35" y="30" width="3" height="30" fill="#d9d2c4"/>' +
      '<path d="M22 32 Q24 40 40 40 Q56 40 58 32 Z" fill="#b5ad9e"/><ellipse cx="40" cy="32" rx="18" ry="4.5" fill="#cfc8ba"/><ellipse cx="40" cy="32" rx="14" ry="3" fill="#8ec8e8"/>' +
      '<rect x="38" y="20" width="4" height="12" rx="1.5" fill="#c7c0b2"/>' +
      '<g class="k-spray" fill="none" stroke="#bfe3f5" stroke-width="1.6" stroke-linecap="round"><path d="M40 20 Q32 10 26 30"/><path d="M40 20 Q48 10 54 30"/><path d="M40 20 V12"/></g>' +
      '<rect x="56" y="64" width="10" height="5" rx="1" fill="#3a4a58"/><path d="M57 65 h8 M57 67 h8" stroke="#6a8aa8" stroke-width="0.6"/>' +
      '<path d="M18 58 Q30 56 40 58" stroke="#d9f1fb" stroke-width="1.4" fill="none" stroke-linecap="round"/>');
  },
  heatedbath: function (season) {
    var winter = season === 'winter';
    return kSvg(80, 86,
      kShadow(40, 83, 22) +
      '<path d="M32 80 L35 40 H45 L48 80 Z" fill="#cfc8ba"/><path d="M35 40 H39 L37 80 H32 Z" fill="#ddd6c8"/>' +
      '<rect x="26" y="78" width="28" height="5" rx="2" fill="#b9b2a4"/>' +
      '<path d="M4 30 Q8 44 40 44 Q72 44 76 30 Z" fill="#c7c0b2"/><ellipse cx="40" cy="30" rx="36" ry="8" fill="#ddd6c8"/>' +
      '<ellipse cx="40" cy="30" rx="31" ry="5.6" fill="#8ec8e8"/>' +
      '<path d="M20 28 Q32 25 44 27" stroke="#d9f1fb" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
      '<path d="M44 44 Q52 60 50 82" stroke="#3a3a3a" stroke-width="1.4" fill="none"/><rect x="46" y="48" width="6" height="4" rx="1" fill="#e8623f"/>' +
      (winter ? '<g class="k-steam" stroke="#ffffff" stroke-width="2" fill="none" stroke-linecap="round" opacity="0.85"><path d="M28 24 q-4 -6 0 -12 q4 -6 0 -12"/><path d="M40 22 q4 -6 0 -12 q-4 -6 0 -10"/><path d="M52 24 q-4 -6 0 -12"/></g>' +
                '<path d="M4 30 Q20 20 40 22 Q60 20 76 30 Q60 27 40 28 Q20 27 4 30 Z" fill="#ffffff" opacity="0.9"/>' : ''));
  },

  /* ---------------- Planting (changes with the season) ---------------- */
  bulbs: function (season) {
    var leafCol = season === 'autumn' ? '#b8a858' : season === 'winter' ? '#6f8f5a' : '#5f9a4a';
    var leaves = '';
    var xs = [8, 16, 24, 33, 42, 51, 60, 69];
    for (var i = 0; i < xs.length; i++) {
      var h = season === 'winter' ? 8 : season === 'autumn' ? 16 : 26 - (i % 3) * 4;
      var lean = season === 'autumn' ? (i % 2 ? 8 : -8) : (i % 2 ? 3 : -3);
      if (season === 'autumn') {
        // Dying back: leaves arch over and flop towards the ground.
        var dir = i % 2 ? 1 : -1;
        leaves = leaves + '<path d="M' + xs[i] + ' 62 Q' + (xs[i] + dir * 2) + ' 44 ' + (xs[i] + dir * 9) + ' 52" stroke="' + leafCol + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
        continue;
      }
      leaves = leaves + '<path d="M' + xs[i] + ' 62 Q' + (xs[i] + lean / 2) + ' ' + (62 - h / 2) + ' ' + (xs[i] + lean) + ' ' + (62 - h) + '" stroke="' + leafCol + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
    }
    var flowers = '';
    if (season === 'spring') {
      var daff = function (x, y) {
        return '<path d="M' + x + ' 62 V' + (y + 4) + '" stroke="#5f9a4a" stroke-width="1.6"/>' +
          '<g transform="translate(' + x + ' ' + y + ')"><path d="M0 -6 L2 -2 L6 -1 L3 2 L4 6 L0 4 L-4 6 L-3 2 L-6 -1 L-2 -2 Z" fill="#f6dc4a"/><circle r="2.6" fill="#f0952a"/></g>';
      };
      var crocus = function (x, y, c) {
        return '<path d="M' + x + ' 62 V' + (y + 4) + '" stroke="#5f9a4a" stroke-width="1.4"/><path d="M' + (x - 3) + ' ' + (y + 4) + ' Q' + (x - 3.5) + ' ' + (y - 4) + ' ' + x + ' ' + (y - 5) + ' Q' + (x + 3.5) + ' ' + (y - 4) + ' ' + (x + 3) + ' ' + (y + 4) + ' Z" fill="' + c + '"/>' +
          '<path d="M' + x + ' ' + (y - 4) + ' V' + (y + 3) + '" stroke="rgba(0,0,0,0.12)" stroke-width="0.8"/>';
      };
      flowers = daff(12, 34) + crocus(22, 44, '#9b7fd0') + daff(32, 30) + crocus(42, 46, '#f3f0ff') + daff(55, 36) + crocus(64, 44, '#9b7fd0');
    }
    return kSvg(76, 66, '<g class="k-sway">' + leaves + flowers + '</g><ellipse cx="38" cy="63" rx="37" ry="3.5" fill="#7a5a3e"/>');
  },
  lavender: function (season) {
    var spike = { spring: '#a3b39a', summer: '#8a68c4', autumn: '#a3929e', winter: '#b3b8ae' }[season];
    var bush = '<ellipse cx="38" cy="56" rx="34" ry="10" fill="' + (season === 'winter' ? '#a6ae9e' : '#8fa888') + '"/>';
    var stems = '';
    for (var i = 0; i < 13; i++) {
      var x = 7 + i * 5.2, top = 18 + ((i * 7) % 5) * 3;
      if (season === 'winter') { top = top + 16; }
      stems = stems + '<path d="M' + x.toFixed(1) + ' 56 Q' + (x + (i % 2 ? 1.5 : -1.5)).toFixed(1) + ' ' + (top + 18) + ' ' + x.toFixed(1) + ' ' + top + '" stroke="#7d9a72" stroke-width="1.3" fill="none"/>';
      if (season !== 'winter') {
        for (var b = 0; b < 4; b++) { stems = stems + '<ellipse cx="' + x.toFixed(1) + '" cy="' + (top + 2 + b * 3) + '" rx="' + (2 - b * 0.15).toFixed(2) + '" ry="1.7" fill="' + spike + '"/>'; }
      }
    }
    var bees = season === 'summer' ? '<g class="k-bee"><ellipse cx="20" cy="14" rx="2.2" ry="1.5" fill="#e8b830"/><path d="M19.4 12.6 v2.8 M20.8 12.6 v2.8" stroke="#2a2a2a" stroke-width="0.6"/><ellipse cx="20" cy="12.4" rx="1.6" ry="1" fill="#ffffff" opacity="0.8"/></g>' +
      '<g class="k-bee k-bee2"><ellipse cx="56" cy="20" rx="2.2" ry="1.5" fill="#e8b830"/><path d="M55.4 18.6 v2.8 M56.8 18.6 v2.8" stroke="#2a2a2a" stroke-width="0.6"/><ellipse cx="56" cy="18.4" rx="1.6" ry="1" fill="#ffffff" opacity="0.8"/></g>' : '';
    return kSvg(76, 66, bush + '<g class="k-sway">' + stems + '</g>' + bees + '<ellipse cx="38" cy="63" rx="37" ry="3.5" fill="#7a5a3e"/>');
  },
  elderberry: function (season) {
    var twigs = '<g stroke="#6d4f36" stroke-width="2.4" fill="none" stroke-linecap="round"><path d="M38 64 Q36 46 38 30"/><path d="M37 50 Q24 42 16 26"/><path d="M38 40 Q50 30 60 16"/><path d="M38 54 Q52 50 64 40"/><path d="M24 40 L14 38 M54 26 L64 26"/></g>';
    var leaves = '';
    if (season !== 'winter') {
      var col = season === 'autumn' ? '#9aa04a' : '#5f8f46', col2 = season === 'autumn' ? '#c2a04a' : '#4f7f3a';
      var spots = [[16, 26, 12, 9], [30, 18, 13, 10], [48, 14, 13, 10], [62, 26, 11, 9], [22, 40, 13, 10], [54, 40, 13, 10], [38, 30, 14, 11]];
      for (var i = 0; i < spots.length; i++) {
        leaves = leaves + '<ellipse cx="' + spots[i][0] + '" cy="' + spots[i][1] + '" rx="' + spots[i][2] + '" ry="' + spots[i][3] + '" fill="' + (i % 2 ? col : col2) + '"/>';
      }
    }
    var extra = '';
    if (season === 'summer') {
      var head = function (x, y) {
        var d = '';
        for (var k = 0; k < 9; k++) { d = d + '<circle cx="' + (x + Math.cos(k * 0.7) * (k % 3 + 1) * 1.8).toFixed(1) + '" cy="' + (y + Math.sin(k * 0.7) * (k % 3 + 1) * 1.1).toFixed(1) + '" r="1.6" fill="#fdf9e8"/>'; }
        return d;
      };
      extra = head(18, 22) + head(44, 12) + head(60, 30) + head(30, 36);
    }
    if (season === 'autumn') {
      var bunch = function (x, y) {
        var d = '<path d="M' + x + ' ' + (y - 6) + ' l-3 6 M' + x + ' ' + (y - 6) + ' l3 6" stroke="#8a2a4a" stroke-width="0.8"/>';
        for (var k = 0; k < 8; k++) { d = d + '<circle cx="' + (x - 4 + (k % 4) * 2.6).toFixed(1) + '" cy="' + (y + Math.floor(k / 4) * 2.6).toFixed(1) + '" r="1.5" fill="#3a2440"/>'; }
        return d;
      };
      extra = bunch(18, 30) + bunch(44, 20) + bunch(60, 34) + bunch(30, 44);
    }
    if (season === 'winter') { extra = '<path d="M10 30 Q16 24 22 28 M50 18 Q58 12 64 18" stroke="#ffffff" stroke-width="2" fill="none" stroke-linecap="round"/>'; }
    return kSvg(76, 66, twigs + '<g class="k-sway">' + leaves + extra + '</g><ellipse cx="38" cy="63" rx="26" ry="3.5" fill="#7a5a3e"/>');
  },
  holly: function (season) {
    var leaf = function (x, y, r, c) {
      return '<path transform="translate(' + x + ' ' + y + ') rotate(' + r + ')" d="M0 -9 L3 -5.5 L6.5 -6.5 L5.5 -2.2 L9 0 L5.5 2.2 L6.5 6.5 L3 5.5 L0 9 L-3 5.5 L-6.5 6.5 L-5.5 2.2 L-9 0 L-5.5 -2.2 L-6.5 -6.5 L-3 -5.5 Z" fill="' + c + '"/>' +
        '<path transform="translate(' + x + ' ' + y + ') rotate(' + r + ')" d="M0 -7 V7" stroke="#6fa070" stroke-width="0.6" opacity="0.6"/>';
    };
    var bush = '<path d="M6 62 Q4 30 22 18 Q38 6 54 18 Q72 30 70 62 Z" fill="#245030"/>';
    var spots = [[16, 34, 20], [26, 22, -10], [40, 16, 30], [54, 24, 60], [62, 38, -20], [20, 50, 50], [34, 40, 5], [48, 44, -40], [58, 54, 15], [34, 56, 80]];
    var leaves = '';
    for (var i = 0; i < spots.length; i++) { leaves = leaves + leaf(spots[i][0], spots[i][1], spots[i][2], i % 2 ? '#2f6a3a' : '#3a7a44'); }
    var berries = '';
    if (season === 'winter' || season === 'autumn') {
      var bs = season === 'winter' ? [[22, 30], [25, 32], [44, 28], [47, 30], [45, 33], [28, 46], [54, 44], [57, 46], [40, 52]] : [[44, 28], [47, 30], [28, 46]];
      for (var b = 0; b < bs.length; b++) { berries = berries + '<circle cx="' + bs[b][0] + '" cy="' + bs[b][1] + '" r="2.4" fill="#d8342c"/><circle cx="' + (bs[b][0] - 0.7) + '" cy="' + (bs[b][1] - 0.7) + '" r="0.7" fill="#f2a29c"/>'; }
    }
    var snow = season === 'winter' ? '<path d="M10 30 Q22 12 38 12 Q56 12 66 30 Q56 22 38 22 Q20 22 10 30 Z" fill="#ffffff"/><path d="M8 46 Q12 40 20 42 M54 36 Q62 32 68 38" stroke="#ffffff" stroke-width="2.4" fill="none" stroke-linecap="round"/>' : '';
    return kSvg(76, 66, bush + leaves + berries + snow + '<ellipse cx="38" cy="63" rx="32" ry="3.5" fill="#7a5a3e"/>');
  },

  /* ---------------- Optics ---------------- */
  standardbinos: function () {
    return kSvg(64, 50,
      '<rect x="6" y="12" width="20" height="30" rx="7" fill="#3a3f3a"/><rect x="38" y="12" width="20" height="30" rx="7" fill="#3a3f3a"/>' +
      '<rect x="24" y="18" width="16" height="10" rx="3" fill="#2a2e2a"/><circle cx="32" cy="23" r="3" fill="#5a5f5a"/>' +
      '<ellipse cx="16" cy="40" rx="8" ry="3.4" fill="#5e7a8a"/><ellipse cx="48" cy="40" rx="8" ry="3.4" fill="#5e7a8a"/>' +
      '<path d="M11 39 Q14 37.4 18 38" stroke="#b8d4e4" stroke-width="1.2" fill="none"/><path d="M43 39 Q46 37.4 50 38" stroke="#b8d4e4" stroke-width="1.2" fill="none"/>' +
      '<rect x="9" y="8" width="14" height="6" rx="2.5" fill="#2a2e2a"/><rect x="41" y="8" width="14" height="6" rx="2.5" fill="#2a2e2a"/>');
  },
  binoculars2: function () {
    return kSvg(64, 50,
      '<path d="M24 20 Q32 14 40 20 L40 30 Q32 26 24 30 Z" fill="#2f4a35"/>' +
      '<rect x="5" y="10" width="21" height="34" rx="8" fill="#3d5e44"/><rect x="38" y="10" width="21" height="34" rx="8" fill="#3d5e44"/>' +
      '<path d="M8 18 H23 M8 23 H23 M41 18 H56 M41 23 H56" stroke="#2f4a35" stroke-width="1.4"/>' +
      '<rect x="7" y="6" width="17" height="6" rx="2.5" fill="#1f2a22"/><rect x="40" y="6" width="17" height="6" rx="2.5" fill="#1f2a22"/>' +
      '<ellipse cx="15.5" cy="42" rx="9" ry="3.6" fill="#4a7a98"/><ellipse cx="48.5" cy="42" rx="9" ry="3.6" fill="#4a7a98"/>' +
      '<path d="M10 41 Q14 39 19 40" stroke="#cfe6f4" stroke-width="1.3" fill="none"/><path d="M43 41 Q47 39 52 40" stroke="#cfe6f4" stroke-width="1.3" fill="none"/>' +
      '<circle cx="32" cy="22" r="3.4" fill="#1f2a22"/><circle cx="32" cy="22" r="1.4" fill="#8aa890"/>');
  },
  scope: function () {
    return kSvg(64, 64,
      kShadow(32, 62, 18) +
      '<path d="M30 30 L16 61 M32 30 L32 61 M34 30 L48 61" stroke="#3a3f3a" stroke-width="2.4" stroke-linecap="round"/>' +
      '<rect x="26" y="26" width="12" height="6" rx="2" fill="#2a2e2a"/>' +
      '<path d="M6 12 L46 8 L48 24 L8 26 Z" fill="#4a6a52"/><path d="M6 12 L46 8 L46.6 13 L6.6 17 Z" fill="#5e8266"/>' +
      '<rect x="44" y="6" width="10" height="20" rx="2" transform="rotate(-6 49 16)" fill="#2f4a35"/>' +
      '<path d="M2 13 L8 12 L9 26 L3 27 Z" fill="#2a2e2a"/><ellipse cx="57" cy="14.6" rx="2.4" ry="6" transform="rotate(-6 57 14.6)" fill="#4a7a98"/>' +
      '<path d="M14 9 L22 3 L26 7" stroke="#2a2e2a" stroke-width="2" fill="none" stroke-linecap="round"/>');
  },

  /* ---------------- Birder's clothing (Store and My Garden only) ---------------- */
  cap: function () {
    return kSvg(64, 50,
      '<path d="M12 32 Q12 10 34 10 Q54 11 54 32 Z" fill="#3d6a3e"/>' +
      '<path d="M34 10 Q30 20 30 32 M34 10 Q42 18 44 32" stroke="#2f5532" stroke-width="1.2" fill="none"/>' +
      '<circle cx="34" cy="10.5" r="2.2" fill="#2f5532"/>' +
      '<path d="M12 30 Q16 28 30 29 Q20 33 6 40 Q2 42 4 37 Q6 32 12 30 Z" fill="#33593a"/>' +
      '<path d="M12 32 Q32 35 54 32 V35 Q32 38 12 35 Z" fill="#2a4a2e"/>' +
      '<path d="M18 22 Q24 16 32 15" stroke="#5f8f5e" stroke-width="1.6" fill="none" stroke-linecap="round"/>');
  },
  jacket: function () {
    return kSvg(64, 66,
      '<path d="M20 8 L32 13 L44 8 L58 20 L53 34 L49 31 V62 H15 V31 L11 34 L6 20 Z" fill="#5a5a3a"/>' +
      '<path d="M20 8 L32 13 L44 8 L58 20 L53 34 L49 31 V40 Q32 34 15 40 V31 L11 34 L6 20 Z" fill="#66663f" opacity="0.6"/>' +
      '<path d="M20 8 L32 18 L44 8 L40 6 L32 12 L24 6 Z" fill="#6b4a2c"/>' +
      '<path d="M32 18 V62" stroke="#3f3f28" stroke-width="1.4"/>' +
      '<g fill="#3f3f28"><circle cx="34" cy="26" r="1.3"/><circle cx="34" cy="36" r="1.3"/><circle cx="34" cy="46" r="1.3"/><circle cx="34" cy="56" r="1.3"/></g>' +
      '<rect x="17" y="44" width="11" height="10" rx="1.5" fill="#4e4e32"/><rect x="36" y="44" width="11" height="10" rx="1.5" fill="#4e4e32"/>' +
      '<path d="M17 44 H28 V47 H17 Z M36 44 H47 V47 H36 Z" fill="#45452c"/>' +
      '<path d="M18 24 Q22 20 26 22" stroke="#8a8a5a" stroke-width="1.4" fill="none" stroke-linecap="round"/>');
  },

  /* ---------------- Ornaments ---------------- */
  gnome: function (season) {
    return kSvg(40, 70,
      kShadow(20, 67, 15) +
      '<path d="M7 66 Q6 44 20 41 Q34 44 33 66 Z" fill="#5a8ac0"/><path d="M7 66 Q6 44 20 41 L18 66 Z" fill="#6a9ad0"/>' +
      '<rect x="7" y="54" width="26" height="3.4" fill="#6b4a2c"/><rect x="18" y="53.6" width="4" height="4.2" rx="0.8" fill="#e8c032"/>' +
      '<path d="M9 66 h9 v3 h-10 z M22 66 h9 v3 h-10 z" fill="#4a3020"/>' +
      '<path d="M10 36 Q20 60 30 36 Z" fill="#f4f1ea"/><path d="M12 38 Q20 52 22 40" stroke="#ddd6c8" stroke-width="0.8" fill="none"/>' +
      '<circle cx="20" cy="32" r="7" fill="#f1c9a5"/><circle cx="20" cy="34.5" r="2.2" fill="#e59a8a"/>' +
      '<circle cx="17" cy="31" r="1" fill="#2a2a2a"/><circle cx="23" cy="31" r="1" fill="#2a2a2a"/>' +
      '<path d="M10 29 Q14 4 22 1 Q27 14 30 29 Z" fill="#d9483c"/><path d="M12 28 Q16 10 22 2" stroke="#e8706a" stroke-width="1.4" fill="none"/>' +
      (season === 'winter' ? '<path d="M14 12 Q20 0 22 1 Q22 6 18 12 Z" fill="#ffffff"/>' : ''));
  },
  heron: function () {
    return kSvg(48, 96,
      kShadow(24, 93, 14) +
      '<path d="M20 62 L18 92 M28 62 L30 92" stroke="#c9a24a" stroke-width="1.8" stroke-linecap="round"/>' +
      '<path d="M14 90 h8 M26 90 h8" stroke="#c9a24a" stroke-width="1.4" stroke-linecap="round"/>' +
      '<path d="M10 52 Q12 40 26 42 Q40 44 44 56 Q34 66 22 64 Q12 62 10 52 Z" fill="#a3adb5"/>' +
      '<path d="M26 46 Q38 48 44 56 Q36 54 28 54 Z" fill="#7d878f"/>' +
      '<path d="M18 46 Q10 32 16 22 Q20 16 17 9" stroke="#d4d9dd" stroke-width="6" fill="none" stroke-linecap="round"/>' +
      '<path d="M15 34 Q13 28 16 24" stroke="#2a2a2a" stroke-width="1" fill="none" stroke-dasharray="1.5 2"/>' +
      '<circle cx="17" cy="9" r="4.6" fill="#eef1f3"/><path d="M15 6 Q22 3 28 5" stroke="#1d1d1d" stroke-width="1.8" fill="none" stroke-linecap="round"/>' +
      '<path d="M13 8.5 L0 10.5 L13 11.6 Z" fill="#e0b23a"/><circle cx="15.6" cy="8.6" r="1" fill="#111"/>' +
      '<path d="M30 48 Q34 47 37 49" stroke="#ffffff" stroke-width="1" fill="none" opacity="0.6"/>');
  },
  sundial: function () {
    return kSvg(44, 70,
      kShadow(22, 67, 15) +
      '<rect x="8" y="60" width="28" height="7" rx="2" fill="#b9b2a4"/>' +
      '<path d="M14 60 L16 30 H28 L30 60 Z" fill="#cfc8ba"/><path d="M16 30 H20 L18 60 H14 Z" fill="#ddd6c8"/>' +
      '<path d="M14 44 H30 M15 52 H29" stroke="#b9b2a4" stroke-width="1"/>' +
      '<ellipse cx="22" cy="29" rx="18" ry="5" fill="#d9d2c4"/><ellipse cx="22" cy="28" rx="14.5" ry="3.6" fill="#c8a868"/>' +
      '<g stroke="#8a6f3a" stroke-width="0.7"><path d="M22 28 L10 27 M22 28 L13 25.4 M22 28 L17 24.6 M22 28 L27 24.6 M22 28 L31 25.4 M22 28 L34 27"/></g>' +
      '<path d="M22 28 L22 17 L31 28 Z" fill="#7a5f2e"/>');
  },
  bughotel: function () {
    var canes = '';
    for (var c = 0; c < 6; c++) { canes = canes + '<circle cx="' + (10.5 + c * 4.6) + '" cy="34" r="1.9" fill="#e3c9a0"/><circle cx="' + (10.5 + c * 4.6) + '" cy="34" r="0.9" fill="#6b4a2c"/>'; }
    return kSvg(44, 72,
      kShadow(22, 69, 17) +
      '<path d="M2 24 L22 8 L42 24 Z" fill="#6e4630"/><path d="M2 24 L22 8 L22 24 Z" fill="#7a5134"/>' +
      '<rect x="5" y="24" width="34" height="44" fill="#a87650"/><rect x="7" y="26" width="30" height="40" fill="#6b4a2c"/>' +
      canes + '<rect x="7" y="38" width="30" height="2" fill="#a87650"/>' +
      '<rect x="8" y="41" width="13" height="11" fill="#c7a26a"/><g fill="#8a6a44"><circle cx="11" cy="44" r="1.4"/><circle cx="15" cy="44" r="1.4"/><circle cx="19" cy="44" r="1.4"/><circle cx="13" cy="48" r="1.4"/><circle cx="17" cy="48" r="1.4"/></g>' +
      '<g fill="#8a5a36"><ellipse cx="27" cy="45" rx="4" ry="3"/><ellipse cx="33" cy="49" rx="3.2" ry="2.6"/></g><path d="M25 44 l4 2 M31 48 l3 1.5" stroke="#5a3a24" stroke-width="0.7"/>' +
      '<rect x="7" y="53" width="30" height="2" fill="#a87650"/>' +
      '<g fill="#d9b886"><ellipse cx="12" cy="60" rx="4" ry="3.4"/><ellipse cx="22" cy="60" rx="4" ry="3.4"/><ellipse cx="32" cy="60" rx="4" ry="3.4"/></g>' +
      '<g fill="#b8925e"><circle cx="12" cy="60" r="1.6"/><circle cx="22" cy="60" r="1.6"/><circle cx="32" cy="60" r="1.6"/></g>');
  },
  hedgehog: function (season) {
    return kSvg(60, 46,
      kShadow(30, 43, 26) +
      '<path d="M4 43 Q4 10 30 8 Q56 10 56 43 Z" fill="#9a6a44"/><path d="M4 43 Q4 10 30 8 Q16 14 14 43 Z" fill="#a87650"/>' +
      '<path d="M6 34 H54 M5 26 H55 M9 18 H51" stroke="#7a5134" stroke-width="1.3"/>' +
      '<path d="M22 43 Q22 30 30 30 Q38 30 38 43 Z" fill="#2e2218"/>' +
      (season === 'winter'
        ? '<path d="M8 20 Q30 -2 52 20 Q42 12 30 12 Q18 12 8 20 Z" fill="#ffffff"/>'
        : season === 'autumn' ? '<g fill="#c2702e"><path d="M8 42 l3 -4 l3 4 z"/><path d="M46 42 l4 -3 l2 4 z"/></g>' : '<path d="M8 42 q2 -6 4 0 M48 42 q2 -5 4 0" stroke="#5f9a4a" stroke-width="1.6" fill="none"/>'));
  }
};
