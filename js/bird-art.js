/* Birdfeeder: bird drawings
   Hand-drawn SVG art for every species. Shared by all regions: a region
   pack points each bird at one of these with its svg field.
*/
'use strict';

// Hand-drawn European Robin: small brown bird with an orange-red chest (there is no robin emoji).
var ROBIN_SVG =
  '<svg class="robin-icon" viewBox="0 0 64 64" width="1em" height="1em" aria-hidden="true">' +
    '<path d="M50 34 L62 28 L60 36 Z" fill="#6b4a31"/>' +                                   // tail
    '<ellipse cx="36" cy="38" rx="20" ry="16" fill="#8a6142"/>' +                            // body
    '<path d="M44 30 Q56 32 54 42 Q46 40 40 34 Z" fill="#6b4a31"/>' +                        // wing
    '<circle cx="22" cy="24" r="12" fill="#8a6142"/>' +                                      // head
    '<path d="M13 22 Q14 34 22 44 Q30 52 38 50 Q30 40 30 30 Q26 22 13 22 Z" fill="#e2603a"/>' + // red face and chest
    '<path d="M26 48 Q36 54 46 50 Q40 46 34 46 Z" fill="#f1e4d0"/>' +                         // pale belly
    '<circle cx="19" cy="21" r="2.4" fill="#2b211a"/>' +                                     // eye
    '<circle cx="18.3" cy="20.3" r="0.8" fill="#ffffff"/>' +
    '<path d="M10 24 L4 25.5 L10 27 Z" fill="#3a2d22"/>' +                                    // beak
    '<path d="M32 53 L30 60 M38 53 L38 60" stroke="#6b4a31" stroke-width="2" stroke-linecap="round"/>' + // legs
  '</svg>';

// Hand-drawn Eurasian Blue Tit: blue cap, white cheeks, black eye-stripe, yellow breast, blue wings.
var BLUETIT_SVG =
  '<svg class="robin-icon" viewBox="0 0 64 64" width="1em" height="1em" aria-hidden="true">' +
    '<path d="M50 33 L63 26 L61 36 Z" fill="#3f7fc4"/>' +                                    // tail
    '<ellipse cx="36" cy="38" rx="20" ry="16" fill="#9bb86a"/>' +                            // olive-green back
    '<path d="M18 36 Q20 52 36 53 Q50 52 52 42 Q40 44 30 36 Z" fill="#f6d34a"/>' +           // yellow breast
    '<path d="M42 29 Q57 31 55 43 Q46 41 39 34 Z" fill="#4a8fd6"/>' +                         // blue wing
    '<path d="M44 34 L53 36" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"/>' + // white wing bar
    '<circle cx="22" cy="24" r="12" fill="#ffffff"/>' +                                      // white face
    '<path d="M10.5 21 Q13 11 22 11.5 Q31 12 33.5 21 Q27 17 22 17.5 Q15 18 10.5 21 Z" fill="#3f86d6"/>' + // blue cap
    '<path d="M10 25 Q18 23 32 27" stroke="#1f2a44" stroke-width="2.4" fill="none" stroke-linecap="round"/>' + // eye-stripe
    '<path d="M32 27 Q31 35 24 36.5 Q17 37 13 33" stroke="#1f2a44" stroke-width="2.2" fill="none" stroke-linecap="round"/>' + // dark collar
    '<path d="M22 36.5 L23 42" stroke="#1f2a44" stroke-width="2" stroke-linecap="round"/>' + // bib
    '<circle cx="18" cy="24.5" r="2.2" fill="#111827"/>' +                                   // eye
    '<circle cx="17.3" cy="23.8" r="0.7" fill="#ffffff"/>' +
    '<path d="M10.5 26 L5.5 27.2 L10.5 28.6 Z" fill="#2b2f36"/>' +                            // beak
    '<path d="M32 53 L30 60 M38 53 L38 60" stroke="#5d6b85" stroke-width="2" stroke-linecap="round"/>' + // legs
  '</svg>';

// Hand-drawn Eurasian Tree Sparrow: chestnut crown, white cheeks with a black spot, black bib,
// white collar, streaky brown back, brown wings with white wing bars, pale buff-grey belly.
var SPARROW_SVG =
  '<svg class="robin-icon" viewBox="0 0 64 64" width="1em" height="1em" aria-hidden="true">' +
    '<path d="M50 33 L63 27 L61 37 Z" fill="#5a3e2b"/>' +                                    // tail
    '<ellipse cx="36" cy="38" rx="20" ry="16" fill="#9a6b45"/>' +                            // brown back
    '<path d="M40 30 L46 33 M44 28 L50 31 M38 35 L44 38" stroke="#3b2a1e" stroke-width="1.8" stroke-linecap="round"/>' + // back streaks
    '<path d="M18 37 Q20 52 36 53 Q50 52 52 43 Q40 45 30 37 Z" fill="#ddd3c4"/>' +           // pale buff belly
    '<path d="M42 31 Q57 32 55 44 Q46 42 39 35 Z" fill="#7a5233"/>' +                         // wing
    '<path d="M44 35.5 L53 37.5 M45 39.5 L53 41" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"/>' + // two white wing bars
    '<path d="M15 33 Q23 38 32 31" stroke="#ffffff" stroke-width="3.2" fill="none" stroke-linecap="round"/>' + // white collar
    '<circle cx="22" cy="24" r="12" fill="#ffffff"/>' +                                      // white face
    '<path d="M10.5 21.5 Q12.5 11 22 11.5 Q31.5 12 33.8 22 Q27 18.5 22 19 Q15 19.5 10.5 21.5 Z" fill="#8b4a26"/>' + // chestnut crown
    '<circle cx="26.5" cy="27" r="2.6" fill="#1a1a1a"/>' +                                   // black cheek spot
    '<path d="M10.5 22.5 Q14 21.5 18.5 23" stroke="#1a1a1a" stroke-width="2.2" fill="none" stroke-linecap="round"/>' + // dark lores
    '<path d="M11 28 Q15 37 21 36 Q19 31 18 28.5 Z" fill="#1a1a1a"/>' +                      // small black bib
    '<circle cx="18.5" cy="23.5" r="2.2" fill="#111111"/>' +                                 // eye
    '<circle cx="17.8" cy="22.8" r="0.7" fill="#ffffff"/>' +
    '<path d="M10.5 25 L5 26.4 L10.5 28.2 Z" fill="#2f2a26"/>' +                              // beak
    '<path d="M32 53 L30 60 M38 53 L38 60" stroke="#7a5a42" stroke-width="2" stroke-linecap="round"/>' + // legs
  '</svg>';

// ---- Year 1 London species, drawn in the same style (64×64, facing left) ----

// House Sparrow (male): grey crown, chestnut behind the eye, pale grey cheeks, black bib.
var HOUSESPARROW_SVG =
  '<svg class="robin-icon" viewBox="0 0 64 64" width="1em" height="1em" aria-hidden="true">' +
    '<path d="M50 33 L63 27 L61 37 Z" fill="#5a3e2b"/>' +
    '<ellipse cx="36" cy="38" rx="20" ry="16" fill="#9a6b45"/>' +
    '<path d="M40 30 L46 33 M44 28 L50 31 M38 35 L44 38" stroke="#3b2a1e" stroke-width="1.8" stroke-linecap="round"/>' +
    '<path d="M18 37 Q20 52 36 53 Q50 52 52 43 Q40 45 30 37 Z" fill="#c9c7c2"/>' +
    '<path d="M42 31 Q57 32 55 44 Q46 42 39 35 Z" fill="#7a5233"/>' +
    '<path d="M44 36.5 L53 38.5" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"/>' +
    '<circle cx="22" cy="24" r="12" fill="#d8d5cf"/>' +
    '<path d="M23 13 Q33 14.5 34 24 Q32 30.5 27 32 Q29.5 24 27 18.5 Q25 15 23 13 Z" fill="#8b4a26"/>' +
    '<path d="M10.5 21 Q12.5 11.5 22 11.5 Q29 12 31 16 Q25 15 21 16.5 Q14 18 10.5 21 Z" fill="#8e9196"/>' +
    '<path d="M11 27 Q13.5 40 23 40.5 Q25.5 34 22.5 29 Q17 27 11 27 Z" fill="#1a1a1a"/>' +
    '<path d="M10.5 22.8 Q14 22 19 23.6" stroke="#1a1a1a" stroke-width="2" fill="none" stroke-linecap="round"/>' +
    '<circle cx="18.5" cy="23.5" r="2.2" fill="#111111"/><circle cx="17.8" cy="22.8" r="0.7" fill="#ffffff"/>' +
    '<path d="M10.5 25 L5 26.4 L10.5 28.2 Z" fill="#2f2a26"/>' +
    '<path d="M32 53 L30 60 M38 53 L38 60" stroke="#7a5a42" stroke-width="2" stroke-linecap="round"/>' +
  '</svg>';

// Great Tit: glossy black head, white cheeks, yellow breast with a black stripe, green back.
var GREATTIT_SVG =
  '<svg class="robin-icon" viewBox="0 0 64 64" width="1em" height="1em" aria-hidden="true">' +
    '<path d="M50 33 L63 27 L61 37 Z" fill="#4e6378"/>' +
    '<ellipse cx="36" cy="38" rx="20" ry="16" fill="#9fb466"/>' +
    '<path d="M18 36 Q20 52 36 53 Q50 52 52 43 Q40 45 30 36 Z" fill="#f2cf3a"/>' +
    '<path d="M42 30 Q57 31 55 43 Q46 41 39 34 Z" fill="#6f8aa6"/>' +
    '<path d="M44 34.5 L53 36.5" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"/>' +
    '<path d="M22 35 Q27 44 33 52" stroke="#1c1c1e" stroke-width="3.2" fill="none" stroke-linecap="round"/>' +
    '<circle cx="22" cy="24" r="12" fill="#1c1c1e"/>' +
    '<ellipse cx="23.5" cy="27.5" rx="7.5" ry="5.3" fill="#ffffff"/>' +
    '<circle cx="31" cy="18.5" r="1.6" fill="#f4f1e4"/>' +
    '<circle cx="18" cy="21.5" r="2.3" fill="#3a3a3a"/><circle cx="17.3" cy="20.8" r="0.8" fill="#ffffff"/>' +
    '<path d="M10.5 24.5 L5 26 L10.5 27.8 Z" fill="#2b2b2b"/>' +
    '<path d="M32 53 L30 60 M38 53 L38 60" stroke="#6f7a8a" stroke-width="2" stroke-linecap="round"/>' +
  '</svg>';

// Goldfinch: red face, black-and-white head, buff body, black wings with a bright yellow bar.
var GOLDFINCH_SVG =
  '<svg class="robin-icon" viewBox="0 0 64 64" width="1em" height="1em" aria-hidden="true">' +
    '<path d="M50 33 L63 28 L61 37 Z" fill="#1f1f1f"/>' +
    '<ellipse cx="36" cy="38" rx="20" ry="16" fill="#c8a07a"/>' +
    '<path d="M18 37 Q20 52 36 53 Q50 52 52 43 Q40 45 30 37 Z" fill="#f3ebe0"/>' +
    '<path d="M42 30 Q57 31 55 43 Q46 41 39 34 Z" fill="#1f1f1f"/>' +
    '<path d="M41 33.5 Q48 35 55 37.5" stroke="#f7cf2b" stroke-width="3.4" fill="none" stroke-linecap="round"/>' +
    '<path d="M49 41 L54 42" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round"/>' +
    '<circle cx="22" cy="24" r="12" fill="#faf8f2"/>' +
    '<path d="M18 12.5 Q31 11 34 22 Q33.5 30 28 33 Q30.5 24 27 18.5 Q24 14.5 18 13.5 Z" fill="#1f1f1f"/>' +
    '<ellipse cx="15.5" cy="24.5" rx="6.8" ry="6.6" fill="#d8362b"/>' +
    '<circle cx="19.5" cy="22.5" r="2" fill="#111111"/><circle cx="18.9" cy="21.9" r="0.7" fill="#ffffff"/>' +
    '<path d="M9.5 24.4 L3 26 L9.5 27.8 Z" fill="#efe2cf"/>' +
    '<path d="M32 53 L30 60 M38 53 L38 60" stroke="#b88d7c" stroke-width="2" stroke-linecap="round"/>' +
  '</svg>';

// Starling: glossy black with green and purple sheen, pale spots, long yellow beak.
var STARLING_SVG =
  '<svg class="robin-icon" viewBox="0 0 64 64" width="1em" height="1em" aria-hidden="true">' +
    '<path d="M50 34 L60 30 L59 38 Z" fill="#24212f"/>' +
    '<ellipse cx="36" cy="38" rx="20" ry="16" fill="#2b2838"/>' +
    '<ellipse cx="33" cy="34" rx="12" ry="7" fill="#4f7a5a" opacity="0.45"/>' +
    '<ellipse cx="40" cy="43" rx="10" ry="6" fill="#6a4d86" opacity="0.45"/>' +
    '<path d="M42 30 Q57 31 55 43 Q46 41 39 34 Z" fill="#3a3448"/>' +
    '<path d="M45 35 L52 37 M46 39 L53 40.5" stroke="#b49a6a" stroke-width="1" stroke-linecap="round"/>' +
    '<circle cx="27" cy="40" r="1.1" fill="#efe6cc"/><circle cx="32" cy="45" r="1.1" fill="#efe6cc"/>' +
    '<circle cx="37" cy="40.5" r="1.1" fill="#efe6cc"/><circle cx="42" cy="47" r="1.1" fill="#efe6cc"/>' +
    '<circle cx="30" cy="49" r="1.1" fill="#efe6cc"/><circle cx="24" cy="45" r="1.1" fill="#efe6cc"/>' +
    '<circle cx="47" cy="44" r="1.1" fill="#efe6cc"/>' +
    '<circle cx="22" cy="24" r="12" fill="#2b2838"/>' +
    '<circle cx="25" cy="20" r="6" fill="#5a8a62" opacity="0.35"/>' +
    '<circle cx="18.5" cy="22.5" r="2" fill="#1a1010"/><circle cx="17.9" cy="21.9" r="0.7" fill="#ffffff"/>' +
    '<path d="M11 23.8 L0 26 L11 28.6 Z" fill="#f0c232"/>' +
    '<path d="M32 53 L30 60 M38 53 L38 60" stroke="#c77a62" stroke-width="2" stroke-linecap="round"/>' +
  '</svg>';

// Blackbird (male): all black with a golden-orange beak and eye-ring.
var BLACKBIRD_SVG =
  '<svg class="robin-icon" viewBox="0 0 64 64" width="1em" height="1em" aria-hidden="true">' +
    '<path d="M49 32 L65 26 L64 38 Z" fill="#18181a"/>' +
    '<ellipse cx="36" cy="38" rx="20" ry="16" fill="#232327"/>' +
    '<path d="M42 30 Q57 31 55 43 Q46 41 39 34 Z" fill="#18181a"/>' +
    '<path d="M45 35 L52 37" stroke="#3a3a42" stroke-width="1" stroke-linecap="round"/>' +
    '<circle cx="22" cy="24" r="12" fill="#232327"/>' +
    '<circle cx="18.5" cy="22.5" r="3.1" fill="#f2a516"/>' +
    '<circle cx="18.5" cy="22.5" r="2" fill="#111111"/><circle cx="17.9" cy="21.9" r="0.7" fill="#ffffff"/>' +
    '<path d="M10.5 24 L3 26 L10.5 28.6 Z" fill="#f2a516"/>' +
    '<path d="M32 53 L30 60 M38 53 L38 60" stroke="#4a3f36" stroke-width="2" stroke-linecap="round"/>' +
  '</svg>';

// Woodpigeon: big grey bird, pink breast, small head, white neck patch, white wing bar.
var WOODPIGEON_SVG =
  '<svg class="robin-icon" viewBox="0 0 64 64" width="1em" height="1em" aria-hidden="true">' +
    '<path d="M51 34 L64 30 L63 40 Z" fill="#5d6676"/>' +
    '<ellipse cx="37" cy="38" rx="21" ry="16" fill="#9aa4b4"/>' +
    '<path d="M19 33 Q17 48 32 53 Q40 47 34 34 Z" fill="#c79ea3"/>' +
    '<path d="M40 29 Q58 30 57 45 Q46 44 38 34 Z" fill="#8792a3"/>' +
    '<path d="M42 31 Q47 33 49 38" stroke="#ffffff" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
    '<path d="M52 40 Q57 42 57 45 L50 44 Z" fill="#3f4654"/>' +
    '<circle cx="21" cy="23" r="9.5" fill="#9aa4b4"/>' +
    '<path d="M26 27 Q31 29 31 34 L27 34 Q25 31 24 29 Z" fill="#6b9a7c" opacity="0.8"/>' +
    '<ellipse cx="28.5" cy="31" rx="3.2" ry="2" fill="#ffffff" transform="rotate(-20 28.5 31)"/>' +
    '<circle cx="17.5" cy="21.5" r="2" fill="#f2d34a"/><circle cx="17.5" cy="21.5" r="1" fill="#111111"/>' +
    '<path d="M12 23.4 L7 24.8 L12 26.3 Z" fill="#d97c7c"/><path d="M8.6 24.2 L7 24.8 L8.6 25.4 Z" fill="#f1d9a8"/>' +
    '<path d="M33 53 L31 60 M39 53 L39 60" stroke="#d67a78" stroke-width="2.2" stroke-linecap="round"/>' +
  '</svg>';

// Collared Dove: pale buff-grey, black half-collar, dark red eye, long white-tipped tail.
var COLLAREDDOVE_SVG =
  '<svg class="robin-icon" viewBox="0 0 64 64" width="1em" height="1em" aria-hidden="true">' +
    '<path d="M50 34 L66 31 L65 41 Z" fill="#cbbca9"/>' +
    '<path d="M62.5 30.5 L66 31 L65 41 L61.5 40.5 Z" fill="#f4f0ea"/>' +
    '<ellipse cx="36" cy="38" rx="20" ry="15" fill="#d9cbb8"/>' +
    '<path d="M19 33 Q17 47 31 52 Q38 46 33 34 Z" fill="#e3cfc4"/>' +
    '<path d="M40 29 Q57 30 56 44 Q46 43 38 34 Z" fill="#c9b8a2"/>' +
    '<path d="M51 40 Q56 42 56 44 L49 43 Z" fill="#6d655d"/>' +
    '<circle cx="21" cy="23" r="9.5" fill="#d6c6b3"/>' +
    '<path d="M25.5 29 Q29.5 27.5 31.5 30.5" stroke="#ffffff" stroke-width="1.2" fill="none" stroke-linecap="round"/>' +
    '<path d="M25.5 30.6 Q29.5 29 31.5 32" stroke="#1c1c1c" stroke-width="2" fill="none" stroke-linecap="round"/>' +
    '<circle cx="17.5" cy="21.5" r="2" fill="#7a1f22"/><circle cx="17" cy="21" r="0.6" fill="#ffffff"/>' +
    '<path d="M12 23.4 L7 24.8 L12 26.3 Z" fill="#3a3330"/>' +
    '<path d="M32 52 L30 59 M38 52 L38 59" stroke="#c8807a" stroke-width="2" stroke-linecap="round"/>' +
  '</svg>';

// Magpie: black and white, blue-green sheen on the wing, very long tail.
var MAGPIE_SVG =
  '<svg class="robin-icon" viewBox="0 0 64 64" width="1em" height="1em" aria-hidden="true">' +
    '<path d="M48 34 L76 25 L75 32 L50 41 Z" fill="#20343e"/>' +
    '<path d="M52 36 L74 28.5" stroke="#3f7f8f" stroke-width="1.2" stroke-linecap="round"/>' +
    '<ellipse cx="36" cy="38" rx="19" ry="15" fill="#161616"/>' +
    '<path d="M24 38 Q26 52 38 52 Q46 50 48 44 Q38 44 30 37 Z" fill="#f7f7f5"/>' +
    '<path d="M40 29 Q56 30 54 42 Q46 41 38 34 Z" fill="#1e2a4a"/>' +
    '<path d="M40 31 Q48 32 52 36 Q46 37.5 40 34.5 Z" fill="#f7f7f5"/>' +
    '<circle cx="22" cy="24" r="11" fill="#161616"/>' +
    '<circle cx="18.5" cy="22.5" r="2.1" fill="#050505"/><circle cx="17.8" cy="21.8" r="0.75" fill="#ffffff"/>' +
    '<path d="M11.5 22.8 L2 25.6 L11.5 28.8 Z" fill="#111111"/>' +
    '<path d="M32 52 L30 60 M38 52 L38 60" stroke="#222222" stroke-width="2.2" stroke-linecap="round"/>' +
  '</svg>';

// Ring-necked Parakeet: bright green, red hooked beak, black-and-pink neck ring, long tail.
var PARAKEET_SVG =
  '<svg class="robin-icon" viewBox="0 0 64 64" width="1em" height="1em" aria-hidden="true">' +
    '<path d="M48 37 L76 47 L74 51 L48 43 Z" fill="#3f9a36"/>' +
    '<ellipse cx="36" cy="38" rx="19" ry="15" fill="#66c04f"/>' +
    '<path d="M19 37 Q21 51 35 52 Q46 51 50 44 Q39 45 30 37 Z" fill="#9bd86f"/>' +
    '<path d="M41 29 Q56 30 54 43 Q46 42 38 34 Z" fill="#4aa13c"/>' +
    '<path d="M48 38 Q53 40 54 43 L47 42 Z" fill="#2f7f3a"/>' +
    '<circle cx="22" cy="24" r="11.5" fill="#6cc552"/>' +
    '<path d="M14 33 Q22 37.5 32.5 31" stroke="#1a1a1a" stroke-width="1.8" fill="none" stroke-linecap="round"/>' +
    '<path d="M15.5 35 Q23 39 33 33" stroke="#e98aa8" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
    '<circle cx="19" cy="21.5" r="2.2" fill="#f4f1d6"/><circle cx="18.8" cy="21.5" r="1.1" fill="#111111"/>' +
    '<path d="M12.5 20.5 Q5 21 5.5 27.5 Q8 25 11.8 27.3 Z" fill="#d8342c"/>' +
    '<path d="M8.8 26.8 L12.2 28.2 L10 29.2 Z" fill="#3a1a1a"/>' +
    '<path d="M32 52 L30 59 M38 52 L38 59" stroke="#8c8c8c" stroke-width="2" stroke-linecap="round"/>' +
  '</svg>';

// Long-tailed Tit: tiny pinkish-white ball, broad black eye-stripe, very long black-and-white tail.
var LONGTAILEDTIT_SVG =
  '<svg class="robin-icon" viewBox="0 0 64 64" width="1em" height="1em" aria-hidden="true">' +
    '<path d="M44 36 L77 30.5 L77 34.5 L46 41 Z" fill="#1e1e1e"/>' +
    '<path d="M47 40 L77 33.8" stroke="#f4f4f4" stroke-width="1.2" stroke-linecap="round"/>' +
    '<ellipse cx="34" cy="39" rx="15" ry="13" fill="#f3e9ea"/>' +
    '<ellipse cx="38" cy="34" rx="9" ry="5" fill="#d9a3b1"/>' +
    '<ellipse cx="34" cy="47" rx="9" ry="4" fill="#ecc9cf"/>' +
    '<path d="M29 27.5 Q40 25.5 47 32 Q40 30 31 31.5 Z" fill="#1e1e1e"/>' +
    '<path d="M38 33 Q48 33 48 41 Q42 40 37 37 Z" fill="#2a2a2a"/>' +
    '<path d="M40 37 L47 39" stroke="#f4f4f4" stroke-width="1" stroke-linecap="round"/>' +
    '<circle cx="22" cy="27" r="10" fill="#f8f4f2"/>' +
    '<path d="M12.5 23.5 Q20 18 30 21.5 Q31.5 24 29.5 26 Q21.5 22 13.5 26.5 Z" fill="#1e1e1e"/>' +
    '<circle cx="17" cy="25.5" r="2.4" fill="#e2b04a"/>' +
    '<circle cx="17" cy="25.5" r="1.6" fill="#111111"/><circle cx="16.5" cy="25" r="0.55" fill="#ffffff"/>' +
    '<path d="M12.5 27.6 L9 28.6 L12.5 29.8 Z" fill="#1e1e1e"/>' +
    '<path d="M30 51 L29 57 M36 51 L36 57" stroke="#3a3a3a" stroke-width="1.8" stroke-linecap="round"/>' +
  '</svg>';

// Redwing: brown thrush with a cream eyebrow, spotted breast and red-orange flanks.
var REDWING_SVG =
  '<svg class="robin-icon" viewBox="0 0 64 64" width="1em" height="1em" aria-hidden="true">' +
    '<path d="M50 33 L63 28 L61 38 Z" fill="#5e4530"/>' +
    '<ellipse cx="36" cy="38" rx="20" ry="16" fill="#7d5c40"/>' +
    '<path d="M18 36 Q20 52 36 53 Q50 52 52 43 Q40 45 30 36 Z" fill="#f1ebe0"/>' +
    '<path d="M26 40 Q32 46 42 45 Q38 40 32 37 Z" fill="#c8452e"/>' +
    '<circle cx="21" cy="40" r="1.1" fill="#5b4632"/><circle cx="24" cy="44.5" r="1.1" fill="#5b4632"/>' +
    '<circle cx="28" cy="48.5" r="1.1" fill="#5b4632"/><circle cx="21" cy="46.5" r="1" fill="#5b4632"/>' +
    '<circle cx="33" cy="50" r="1" fill="#5b4632"/>' +
    '<path d="M42 30 Q57 31 55 43 Q46 41 39 34 Z" fill="#6a4c34"/>' +
    '<circle cx="22" cy="24" r="12" fill="#7d5c40"/>' +
    '<path d="M11 29 Q15 34 21 35 Q24 33 24 30 Q17 31 11 29 Z" fill="#f1ebe0"/>' +
    '<path d="M10.5 20 Q18 15.5 30 19" stroke="#f3e8c6" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
    '<path d="M12.5 28 Q17 30.5 23.5 29.5" stroke="#f3e8c6" stroke-width="2" fill="none" stroke-linecap="round"/>' +
    '<circle cx="18" cy="23.2" r="2" fill="#111111"/><circle cx="17.4" cy="22.6" r="0.7" fill="#ffffff"/>' +
    '<path d="M10.5 24.5 L4 26 L10.5 28 Z" fill="#2b241c"/><path d="M10.5 26.6 L7 26.6 L10.5 28 Z" fill="#d9b24a"/>' +
    '<path d="M32 53 L30 60 M38 53 L38 60" stroke="#b98a6a" stroke-width="2" stroke-linecap="round"/>' +
  '</svg>';


// ---- Future birds (shown on the splash screen; not in the London roster yet) ----

// Bullfinch (male): rosy-pink breast and cheeks, black cap, grey back, black wings with a pale bar, white rump.
var BULLFINCH_SVG =
  '<svg class="robin-icon" viewBox="0 0 64 64" width="1em" height="1em" aria-hidden="true">' +
    '<path d="M50 33 L63 28 L61 38 Z" fill="#1d1d1f"/>' +
    '<ellipse cx="36" cy="38" rx="20" ry="16" fill="#8e939b"/>' +
    '<ellipse cx="53" cy="36.5" rx="3.6" ry="3.2" fill="#ffffff"/>' +
    '<path d="M17 33 Q18 52 36 53 Q49 52 52 44 Q40 45 31 35 Z" fill="#e5685a"/>' +
    '<path d="M42 30 Q57 31 55 43 Q46 41 39 34 Z" fill="#1d1d1f"/>' +
    '<path d="M41 33.5 Q48 35 54 37" stroke="#e8e3dc" stroke-width="2.8" fill="none" stroke-linecap="round"/>' +
    '<circle cx="22" cy="24" r="12" fill="#e5685a"/>' +
    '<path d="M29 14.5 Q34.5 18.5 34 26 Q30.5 23 28 21 Z" fill="#8e939b"/>' +
    '<path d="M10 24.5 Q11 11.5 22 11.5 Q31.5 12 33.5 20.5 Q28 19 22.5 19.5 Q16 20.5 13.5 28 Q11 27.5 10 24.5 Z" fill="#1d1d1f"/>' +
    '<circle cx="18" cy="21.5" r="2" fill="#3a3a3a"/><circle cx="17.4" cy="20.9" r="0.7" fill="#ffffff"/>' +
    '<path d="M11 23.2 Q4.5 25.2 11 29 Z" fill="#1d1d1f"/>' +
    '<path d="M32 53 L30 60 M38 53 L38 60" stroke="#7a6a62" stroke-width="2" stroke-linecap="round"/>' +
  '</svg>';

// Waxwing: pinkish-buff with a swept-back crest, black mask and bib, yellow tail tip, red waxy wing tips.
var WAXWING_SVG =
  '<svg class="robin-icon" viewBox="0 0 64 64" width="1em" height="1em" aria-hidden="true">' +
    '<path d="M50 33 L63 28 L61 38 Z" fill="#6f6b70"/>' +
    '<path d="M60.8 28.6 L63 28 L61 38 L59.4 37.4 Z" fill="#f2c62f"/>' +
    '<ellipse cx="36" cy="38" rx="20" ry="16" fill="#c9a08a"/>' +
    '<path d="M18 37 Q20 52 36 53 Q50 52 52 43 Q40 45 30 37 Z" fill="#dcbfa8"/>' +
    '<path d="M42 30 Q57 31 55 43 Q46 41 39 34 Z" fill="#4a4a52"/>' +
    '<path d="M44 33.5 L52 35.5" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round"/>' +
    '<path d="M46 40.5 L54.5 42" stroke="#f2c62f" stroke-width="1.6" stroke-linecap="round"/>' +
    '<circle cx="49" cy="37.6" r="1.1" fill="#d8342c"/><circle cx="52" cy="38.6" r="1.1" fill="#d8342c"/>' +
    '<path d="M23 14 Q33 3 45 9 Q37 11.5 32.5 18.5 Z" fill="#c49377"/>' +
    '<circle cx="22" cy="24" r="12" fill="#c9a08a"/>' +
    '<path d="M10.5 23 Q17 19.2 27 21 Q30 23 31.5 26.5 Q22 23.2 13 26.2 Z" fill="#1d1d1d"/>' +
    '<path d="M11 27.5 Q14 34.5 20.5 34.5 Q19.5 30.5 17 28.2 Z" fill="#1d1d1d"/>' +
    '<circle cx="18.6" cy="22.9" r="1.3" fill="#ffffff"/>' +
    '<path d="M10.5 24.5 L5 26 L10.5 28 Z" fill="#1d1d1d"/>' +
    '<path d="M32 53 L30 60 M38 53 L38 60" stroke="#4a4a4a" stroke-width="2" stroke-linecap="round"/>' +
  '</svg>';


// ---- Species from the other locations (same style: 64×64, facing left) ----
function birdSvg(inner) {
  return '<svg class="robin-icon" viewBox="0 0 64 64" width="1em" height="1em" aria-hidden="true">' + inner + '</svg>';
}
var LEGS = function (colour) {
  return '<path d="M32 53 L30 60 M38 53 L38 60" stroke="' + colour + '" stroke-width="2" stroke-linecap="round"/>';
};
var EYE = function (x, y) {
  return '<circle cx="' + x + '" cy="' + y + '" r="2" fill="#111111"/><circle cx="' + (x - 0.6) + '" cy="' + (y - 0.6) + '" r="0.7" fill="#ffffff"/>';
};

// Chaffinch (male): blue-grey cap, pinkish face and breast, chestnut back, black wings with white bars.
var CHAFFINCH_SVG = birdSvg(
  '<path d="M50 33 L63 28 L61 38 Z" fill="#3a3a3a"/>' +
  '<ellipse cx="36" cy="38" rx="20" ry="16" fill="#9b6a48"/>' +
  '<ellipse cx="51" cy="35" rx="3" ry="3" fill="#8aa66a"/>' +
  '<path d="M17 33 Q18 52 36 53 Q49 52 52 44 Q40 45 31 35 Z" fill="#d98f72"/>' +
  '<path d="M42 30 Q57 31 55 43 Q46 41 39 34 Z" fill="#2a2a2a"/>' +
  '<path d="M41 32.5 L49 34" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/>' +
  '<path d="M44 38 L53 39.5" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/>' +
  '<circle cx="22" cy="24" r="12" fill="#d98f72"/>' +
  '<path d="M10.5 21.5 Q12 11.5 22 11.5 Q32 12 34 22 Q33 28 29 31 Q30 24 27 19 Q21 16.5 10.5 21.5 Z" fill="#6f8eaa"/>' +
  EYE(18.5, 22.8) +
  '<path d="M10.5 24.5 L5 26 L10.5 27.8 Z" fill="#8a9aa8"/>' + LEGS('#a7877a'));

// Dunnock: streaky brown back, slate-grey head and breast, thin dark beak.
var DUNNOCK_SVG = birdSvg(
  '<path d="M50 33 L63 28 L61 38 Z" fill="#5e4632"/>' +
  '<ellipse cx="36" cy="38" rx="20" ry="16" fill="#8a6447"/>' +
  '<path d="M40 30 L46 33 M44 28 L50 31 M38 35 L44 38" stroke="#4a3526" stroke-width="1.6" stroke-linecap="round"/>' +
  '<path d="M18 36 Q20 52 36 53 Q50 52 52 43 Q40 45 30 36 Z" fill="#9a9da3"/>' +
  '<path d="M38 46 L42 47 M43 44 L47 45" stroke="#6f5340" stroke-width="1.2" stroke-linecap="round"/>' +
  '<path d="M42 30 Q57 31 55 43 Q46 41 39 34 Z" fill="#6f4e36"/>' +
  '<path d="M45 34 L52 36 M46 38 L53 39.5" stroke="#3e2b1e" stroke-width="1.2" stroke-linecap="round"/>' +
  '<circle cx="22" cy="24" r="12" fill="#8b8f97"/>' +
  '<ellipse cx="26.5" cy="26" rx="5" ry="3.6" fill="#8a6447" opacity="0.75"/>' +
  '<path d="M15 15 L18 17 M21 13 L23 16 M27 14 L28 17" stroke="#6e5a48" stroke-width="1.2" stroke-linecap="round"/>' +
  '<circle cx="18.5" cy="22.8" r="2" fill="#6a2a1f"/><circle cx="17.9" cy="22.2" r="0.7" fill="#ffffff"/>' +
  '<path d="M10.5 24.8 L4.5 26.2 L10.5 27.5 Z" fill="#2b2520"/>' + LEGS('#c79a7d'));

// Coal Tit: black cap and bib, white cheeks and nape patch, grey back, buff belly.
var COALTIT_SVG = birdSvg(
  '<path d="M50 33 L63 28 L61 37 Z" fill="#5c6466"/>' +
  '<ellipse cx="36" cy="38" rx="20" ry="16" fill="#7f8a86"/>' +
  '<path d="M18 37 Q20 52 36 53 Q50 52 52 43 Q40 45 30 37 Z" fill="#e6d6be"/>' +
  '<path d="M42 30 Q57 31 55 43 Q46 41 39 34 Z" fill="#5e676a"/>' +
  '<path d="M42 33 L50 34.5 M44 37.5 L52 39" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round"/>' +
  '<circle cx="22" cy="24" r="12" fill="#1c1c1e"/>' +
  '<ellipse cx="23" cy="27" rx="7" ry="5" fill="#ffffff"/>' +
  '<ellipse cx="31.5" cy="19.5" rx="2.4" ry="4" fill="#ffffff"/>' +
  '<circle cx="18" cy="21.5" r="2.2" fill="#3a3a3a"/><circle cx="17.3" cy="20.8" r="0.8" fill="#ffffff"/>' +
  '<path d="M10.5 24.5 L5.5 25.9 L10.5 27.5 Z" fill="#222222"/>' + LEGS('#6f7a8a'));

// Greenfinch: olive green with bright yellow wing flash and a pale, heavy beak.
var GREENFINCH_SVG = birdSvg(
  '<path d="M50 33 L63 28 L61 38 Z" fill="#5f7530"/>' +
  '<path d="M51 33.5 L58 31 L57.5 35.5 Z" fill="#f2d23a"/>' +
  '<ellipse cx="36" cy="38" rx="20" ry="16" fill="#7f9b3c"/>' +
  '<path d="M18 37 Q20 52 36 53 Q50 52 52 43 Q40 45 30 37 Z" fill="#a4bb4e"/>' +
  '<path d="M42 30 Q57 31 55 43 Q46 41 39 34 Z" fill="#6c7c4a"/>' +
  '<path d="M41 33 Q48 34 54 36.5" stroke="#f2d23a" stroke-width="3" fill="none" stroke-linecap="round"/>' +
  '<circle cx="22" cy="24" r="12" fill="#86a23f"/>' +
  '<ellipse cx="16" cy="23" rx="3" ry="2" fill="#5b6f2c"/>' +
  EYE(18.5, 22.5) +
  '<path d="M11 22.8 Q3.5 25.5 11 29 Z" fill="#d9b9a6"/>' + LEGS('#c9a79a'));

// Great Spotted Woodpecker: black and white, white shoulder patches, red nape and red under the tail.
var WOODPECKER_SVG = birdSvg(
  '<path d="M50 32 L63 26 L62 37 Z" fill="#1b1b1b"/>' +
  '<ellipse cx="36" cy="38" rx="20" ry="16" fill="#1b1b1b"/>' +
  '<path d="M18 37 Q20 52 36 53 Q50 52 52 43 Q40 45 30 37 Z" fill="#efece4"/>' +
  '<path d="M40 47 Q46 51 51 45.5 Q46 44 42 44 Z" fill="#d8342c"/>' +
  '<path d="M42 30 Q57 31 55 43 Q46 41 39 34 Z" fill="#1b1b1b"/>' +
  '<ellipse cx="44" cy="33" rx="5" ry="2.6" fill="#ffffff" transform="rotate(15 44 33)"/>' +
  '<circle cx="48" cy="38.5" r="0.9" fill="#ffffff"/><circle cx="51" cy="39.3" r="0.9" fill="#ffffff"/>' +
  '<circle cx="53.5" cy="40.3" r="0.9" fill="#ffffff"/><circle cx="49.5" cy="41.5" r="0.9" fill="#ffffff"/>' +
  '<circle cx="22" cy="24" r="12" fill="#efece4"/>' +
  '<path d="M10.5 21 Q12 11.5 22 11.5 Q30 12 33 18 Q25 16 18 17 Q13 18 10.5 21 Z" fill="#1b1b1b"/>' +
  '<ellipse cx="31.5" cy="20.5" rx="3" ry="2.6" fill="#d8342c"/>' +
  '<path d="M12.5 28 Q22 31.5 31.5 25.5" stroke="#1b1b1b" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
  EYE(18.5, 22.5) +
  '<path d="M10.5 23.5 L1.5 25.8 L10.5 27.8 Z" fill="#3a3a3a"/>' + LEGS('#6b6b6b'));

// Jay: pinkish-buff, black moustache, bright blue barred wing patch, white rump, black tail.
var JAY_SVG = birdSvg(
  '<path d="M49 32 L64 27 L63 38 Z" fill="#1d1d1d"/>' +
  '<ellipse cx="51" cy="36" rx="3.5" ry="3" fill="#ffffff"/>' +
  '<ellipse cx="36" cy="38" rx="20" ry="16" fill="#c9a08f"/>' +
  '<path d="M18 37 Q20 52 36 53 Q50 52 52 43 Q40 45 30 37 Z" fill="#dcc1b3"/>' +
  '<path d="M42 30 Q57 31 55 43 Q46 41 39 34 Z" fill="#3a3a3a"/>' +
  '<path d="M41 31 Q46 30.5 49.5 32 L48.5 35.5 Q44 34.5 41 35 Z" fill="#4a8fd6"/>' +
  '<path d="M43 31 L42.6 34.6 M45.5 30.8 L45.1 34.4 M48 31.4 L47.6 34.8" stroke="#1d1d1d" stroke-width="0.8"/>' +
  '<path d="M47 37 Q52 37.5 55 40 Q51 40.5 47 39.5 Z" fill="#ffffff"/>' +
  '<circle cx="22" cy="24" r="12" fill="#c9a08f"/>' +
  '<path d="M15 15 L16.5 18 M19 13 L20 16.5 M23 12.5 L23.5 16 M27 13.5 L27 17" stroke="#5b4a42" stroke-width="1.1" stroke-linecap="round"/>' +
  '<path d="M11.5 28 Q15 33 21 33.5 Q20 30 18 28.5 Z" fill="#f1ebe3"/>' +
  '<path d="M12 28.5 Q17 31 21.5 34" stroke="#1d1d1d" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
  '<circle cx="18.5" cy="22.5" r="2.3" fill="#cfe3f0"/><circle cx="18.4" cy="22.5" r="1.1" fill="#111111"/>' +
  '<path d="M11 23.5 L3.5 25.8 L11 28.2 Z" fill="#2b2b2b"/>' + LEGS('#b89a8a'));

// Song Thrush: warm brown back, cream breast covered in dark arrowhead spots.
var SONGTHRUSH_SVG = birdSvg(
  '<path d="M50 33 L63 28 L61 38 Z" fill="#7a5a3c"/>' +
  '<ellipse cx="36" cy="38" rx="20" ry="16" fill="#8b6a48"/>' +
  '<path d="M18 36 Q20 52 36 53 Q50 52 52 43 Q40 45 30 36 Z" fill="#f4ead8"/>' +
  '<path d="M18 37 Q20 44 27 45 Q24 39 22 36 Z" fill="#ead2a6" opacity="0.8"/>' +
  '<g fill="#4b3826">' +
    '<ellipse cx="21" cy="40" rx="1.1" ry="1.4"/><ellipse cx="25" cy="43" rx="1.1" ry="1.4"/><ellipse cx="29" cy="46.5" rx="1.1" ry="1.4"/>' +
    '<ellipse cx="22" cy="46" rx="1.1" ry="1.4"/><ellipse cx="33" cy="49.5" rx="1.1" ry="1.4"/><ellipse cx="27" cy="50" rx="1.1" ry="1.4"/>' +
    '<ellipse cx="37" cy="47" rx="1.1" ry="1.4"/><ellipse cx="31" cy="42" rx="1.1" ry="1.4"/>' +
  '</g>' +
  '<path d="M42 30 Q57 31 55 43 Q46 41 39 34 Z" fill="#7d5d40"/>' +
  '<path d="M44 34 L52 36" stroke="#c9a679" stroke-width="1.2" stroke-linecap="round"/>' +
  '<circle cx="22" cy="24" r="12" fill="#8b6a48"/>' +
  '<path d="M11.5 28 Q15 33.5 21 34 Q23 31 22 29 Q16 30 11.5 28 Z" fill="#f4ead8"/>' +
  EYE(18.5, 22.8) +
  '<path d="M10.5 24.2 L4 26 L10.5 28 Z" fill="#3b2f24"/>' + LEGS('#d6b49a'));

// Nuthatch: blue-grey back, black eye-stripe, white cheeks, orange-buff belly, long dagger beak.
var NUTHATCH_SVG = birdSvg(
  '<path d="M50 33 L59 30 L58 37 Z" fill="#5f7890"/>' +
  '<ellipse cx="36" cy="38" rx="20" ry="16" fill="#7d97b2"/>' +
  '<path d="M18 36 Q20 52 36 53 Q50 52 52 43 Q40 45 30 36 Z" fill="#e5a96a"/>' +
  '<path d="M42 47 Q48 48 51 44 Q46 43 43 43.5 Z" fill="#b8643a"/>' +
  '<path d="M42 30 Q57 31 55 43 Q46 41 39 34 Z" fill="#6c86a2"/>' +
  '<circle cx="22" cy="24" r="12" fill="#7d97b2"/>' +
  '<path d="M10.5 25 Q12 34 22 36 Q30 33 32 27 Q22 27 10.5 25 Z" fill="#f6f1ea"/>' +
  '<path d="M10 23.5 Q20 21 33 23.8" stroke="#1d1d1d" stroke-width="2.3" fill="none" stroke-linecap="round"/>' +
  '<circle cx="18.5" cy="22.6" r="1.6" fill="#111111"/><circle cx="18" cy="22.1" r="0.55" fill="#ffffff"/>' +
  '<path d="M10.5 23 L1 25 L10.5 26.8 Z" fill="#3d4652"/>' + LEGS('#b49a86'));

// Wren: tiny, round and warm brown, with a cocked tail and pale eyebrow.
var WREN_SVG = birdSvg(
  '<path d="M46 33 L53 14 L58 17 L50 35 Z" fill="#7a5233"/>' +
  '<path d="M50 24 L55 26 M48.5 28.5 L53.5 30.5 M51.5 19.5 L56 21.5" stroke="#4e321f" stroke-width="1" stroke-linecap="round"/>' +
  '<ellipse cx="34" cy="39" rx="15" ry="12" fill="#8a5e3b"/>' +
  '<path d="M21 40 Q23 50 34 51 Q44 50 46 44 Q36 45 28 39 Z" fill="#b88a63"/>' +
  '<path d="M36 33 Q46 33 47 41 Q41 40 35 37 Z" fill="#76502f"/>' +
  '<path d="M38 35 L44 36.5 M38.5 37.5 L45 39" stroke="#4e321f" stroke-width="0.9" stroke-linecap="round"/>' +
  '<circle cx="22" cy="28" r="9" fill="#8a5e3b"/>' +
  '<path d="M13.5 24.5 Q19 21.5 27 23.5" stroke="#e8d3b0" stroke-width="1.8" fill="none" stroke-linecap="round"/>' +
  '<circle cx="18" cy="27" r="1.6" fill="#111111"/><circle cx="17.5" cy="26.5" r="0.55" fill="#ffffff"/>' +
  '<path d="M13.5 28 L7 29 L13.5 30 Z" fill="#3b2a1e"/>' +
  '<path d="M30 50 L29 56 M36 50 L36 56" stroke="#c59a7a" stroke-width="1.8" stroke-linecap="round"/>');

// Goldcrest: tiny olive bird with a black-edged golden crown stripe and big dark eye.
var GOLDCREST_SVG = birdSvg(
  '<path d="M46 36 L58 33 L57 39 Z" fill="#6b7a3a"/>' +
  '<ellipse cx="34" cy="39" rx="15" ry="12.5" fill="#9aaa55"/>' +
  '<path d="M21 40 Q23 51 34 51.5 Q44 50 46 44 Q36 45 28 39 Z" fill="#d7ddb0"/>' +
  '<path d="M36 33 Q47 33 47 42 Q41 40 35 37 Z" fill="#5c6a33"/>' +
  '<path d="M38 35.5 L45 37 M39 38.5 L45.5 40" stroke="#ffffff" stroke-width="1.1" stroke-linecap="round"/>' +
  '<circle cx="22" cy="28" r="10" fill="#a5b461"/>' +
  '<path d="M13 23.5 Q22 16 31 22.5" stroke="#1d1d1d" stroke-width="3.6" fill="none" stroke-linecap="round"/>' +
  '<path d="M14 22.5 Q22 16.5 30 21.8" stroke="#f2c230" stroke-width="1.8" fill="none" stroke-linecap="round"/>' +
  '<circle cx="18" cy="27.5" r="2.6" fill="#eef0dc"/>' +
  '<circle cx="18" cy="27.5" r="1.6" fill="#111111"/><circle cx="17.5" cy="27" r="0.55" fill="#ffffff"/>' +
  '<path d="M13.5 28.4 L9.5 29.3 L13.5 30.2 Z" fill="#2b2b2b"/>' +
  '<path d="M30 51 L29 57 M36 51 L36 57" stroke="#b09a6a" stroke-width="1.8" stroke-linecap="round"/>');

// Siskin (male): yellow-green finch with a black cap and bib and yellow wing bars.
var SISKIN_SVG = birdSvg(
  '<path d="M50 33 L63 28 L61 38 Z" fill="#222222"/>' +
  '<path d="M50 33 L54.5 31.5 L53.5 36 Z" fill="#e6d43a"/>' +
  '<ellipse cx="36" cy="38" rx="20" ry="16" fill="#9cae3c"/>' +
  '<path d="M18 37 Q20 52 36 53 Q50 52 52 43 Q40 45 30 37 Z" fill="#e8e47a"/>' +
  '<path d="M36 46 L40 47 M41 43.5 L45 44.5 M31 49 L35 50" stroke="#5b6b2a" stroke-width="1.1" stroke-linecap="round"/>' +
  '<path d="M42 30 Q57 31 55 43 Q46 41 39 34 Z" fill="#2a2a2a"/>' +
  '<path d="M41 33 Q48 34 54 36.5" stroke="#e6d43a" stroke-width="2.8" fill="none" stroke-linecap="round"/>' +
  '<path d="M44 38.5 L53 40" stroke="#e6d43a" stroke-width="1.6" stroke-linecap="round"/>' +
  '<circle cx="22" cy="24" r="12" fill="#c7d34c"/>' +
  '<path d="M10.5 21.5 Q12 11.5 22 11.5 Q30 12 33 18 Q26 16 20 17 Q14 18 10.5 21.5 Z" fill="#1d1d1d"/>' +
  '<path d="M12 29 Q14 32.8 18.5 32.6 Q17.5 30.5 16 29 Z" fill="#1d1d1d"/>' +
  EYE(18.5, 22.8) +
  '<path d="M10.5 24.6 L4 26 L10.5 27.6 Z" fill="#d0b9a2"/>' + LEGS('#b89a8a'));

// Treecreeper: streaky brown back, silvery-white belly, thin down-curved beak, stiff pointed tail.
var TREECREEPER_SVG = birdSvg(
  '<path d="M48 34 L66 32 L64 37 L50 40 Z" fill="#7a5a3c"/>' +
  '<ellipse cx="36" cy="38" rx="19" ry="15" fill="#8a6a4a"/>' +
  '<g fill="#d9c7a8"><circle cx="38" cy="31" r="0.9"/><circle cx="43" cy="30" r="0.9"/><circle cx="47" cy="33" r="0.9"/><circle cx="41" cy="35" r="0.9"/></g>' +
  '<path d="M19 37 Q21 52 36 52.5 Q49 51 51 43 Q40 45 30 37 Z" fill="#f4f1ea"/>' +
  '<path d="M42 30 Q56 31 54 42 Q46 41 39 34 Z" fill="#6f5238"/>' +
  '<path d="M43 35 Q48 36 53 38.5" stroke="#d9c7a8" stroke-width="1.3" fill="none" stroke-linecap="round"/>' +
  '<circle cx="22" cy="24" r="11.5" fill="#8a6a4a"/>' +
  '<path d="M11.5 28 Q15 33 21 34 Q23 31 22 29 Q16 30 11.5 28 Z" fill="#f4f1ea"/>' +
  '<path d="M12 21 Q19 18 29 20.5" stroke="#f4f1ea" stroke-width="2" fill="none" stroke-linecap="round"/>' +
  EYE(18.5, 23.5) +
  '<path d="M11 24 Q5 25 1.5 29.5 Q6.5 26.4 11 26.8 Z" fill="#3b2f24"/>' + LEGS('#c5a582'));

// Blackcap (male): soft grey all over with a neat black cap.
var BLACKCAP_SVG = birdSvg(
  '<path d="M50 33 L63 28 L61 38 Z" fill="#6f747a"/>' +
  '<ellipse cx="36" cy="38" rx="20" ry="16" fill="#9aa0a3"/>' +
  '<path d="M18 37 Q20 52 36 53 Q50 52 52 43 Q40 45 30 37 Z" fill="#cfd2cf"/>' +
  '<path d="M42 30 Q57 31 55 43 Q46 41 39 34 Z" fill="#80878b"/>' +
  '<circle cx="22" cy="24" r="12" fill="#a9aeb0"/>' +
  '<path d="M10.5 21 Q12 11 22 11.5 Q31 12 33.5 19.5 Q27 17 21 17.5 Q14 18.5 10.5 21 Z" fill="#1d1d1d"/>' +
  EYE(18.5, 23) +
  '<path d="M10.5 24.6 L4.5 26 L10.5 27.6 Z" fill="#3a3a3a"/>' + LEGS('#6f6f6f'));

// Fieldfare: grey head and rump, chestnut back, golden spotted breast, black tail.
var FIELDFARE_SVG = birdSvg(
  '<path d="M50 33 L64 28 L62 39 Z" fill="#2a2420"/>' +
  '<ellipse cx="50.5" cy="35" rx="4" ry="3.5" fill="#9ba0a8"/>' +
  '<ellipse cx="36" cy="38" rx="20" ry="16" fill="#8b5a3a"/>' +
  '<path d="M18 36 Q20 52 36 53 Q50 52 52 43 Q40 45 30 36 Z" fill="#f3ead6"/>' +
  '<path d="M18 36.5 Q19.5 44 28 45.5 Q26 39 23 35.5 Z" fill="#e8c27a"/>' +
  '<g fill="#3a2a1e">' +
    '<path d="M21 39 l1.2 2 l1.2 -2 Z"/><path d="M25 42 l1.2 2 l1.2 -2 Z"/><path d="M21 45 l1.2 2 l1.2 -2 Z"/>' +
    '<path d="M29 45.5 l1.2 2 l1.2 -2 Z"/><path d="M33 48.5 l1.2 2 l1.2 -2 Z"/><path d="M26 49 l1.2 2 l1.2 -2 Z"/>' +
    '<path d="M38 46 l1.2 2 l1.2 -2 Z"/>' +
  '</g>' +
  '<path d="M42 30 Q57 31 55 43 Q46 41 39 34 Z" fill="#7a4c30"/>' +
  '<circle cx="22" cy="24" r="12" fill="#9ba0a8"/>' +
  '<ellipse cx="15.5" cy="23.5" rx="3" ry="2" fill="#4a4a4a"/>' +
  '<path d="M12 20.5 Q19 18 28 20" stroke="#d8dbe0" stroke-width="1.4" fill="none" stroke-linecap="round"/>' +
  EYE(18.5, 23) +
  '<path d="M10.5 24 L4 26 L10.5 28 Z" fill="#e2b33a"/><path d="M6 25.4 L4 26 L6 26.6 Z" fill="#3a2a1e"/>' + LEGS('#5a4a3a'));

// Mistle Thrush: big, pale grey-brown thrush with bold round spots.
var MISTLETHRUSH_SVG = birdSvg(
  '<path d="M50 33 L64 28 L62 39 Z" fill="#8a8270"/>' +
  '<path d="M61 28.8 L64 28 L62 39 L59.6 38.3 Z" fill="#e8e2d2"/>' +
  '<ellipse cx="36" cy="38" rx="20" ry="16" fill="#9b8f78"/>' +
  '<path d="M18 36 Q20 52 36 53 Q50 52 52 43 Q40 45 30 36 Z" fill="#f1ece0"/>' +
  '<g fill="#3b3326">' +
    '<circle cx="21" cy="40" r="1.4"/><circle cx="25.5" cy="43" r="1.4"/><circle cx="30" cy="46.5" r="1.4"/><circle cx="21.5" cy="46" r="1.4"/>' +
    '<circle cx="34.5" cy="49.5" r="1.4"/><circle cx="27" cy="50" r="1.4"/><circle cx="38" cy="46.5" r="1.4"/><circle cx="31.5" cy="41.5" r="1.4"/>' +
    '<circle cx="42" cy="48" r="1.3"/>' +
  '</g>' +
  '<path d="M42 30 Q57 31 55 43 Q46 41 39 34 Z" fill="#8a7f68"/>' +
  '<path d="M44 34 L52 36 M45 38 L53 39.5" stroke="#d7cdb6" stroke-width="1.1" stroke-linecap="round"/>' +
  '<circle cx="22" cy="24" r="12" fill="#9b8f78"/>' +
  '<path d="M11.5 27 Q15 33 22 33.5 Q24 30 23 28 Q16 29 11.5 27 Z" fill="#f1ece0"/>' +
  EYE(18.5, 22.8) +
  '<path d="M10.5 24 L4 26 L10.5 28 Z" fill="#3b3326"/>' + LEGS('#d1b4a0'));

// Pied Wagtail (male): black and white, black bib and crown, very long tail.
var PIEDWAGTAIL_SVG = birdSvg(
  '<path d="M46 35 L72 31 L71 36 L48 41 Z" fill="#1d1d1d"/>' +
  '<path d="M48 40 L71 35" stroke="#ffffff" stroke-width="1.1" stroke-linecap="round"/>' +
  '<ellipse cx="35" cy="38" rx="18" ry="14.5" fill="#2a2a2a"/>' +
  '<path d="M19 38 Q21 51 35 51.5 Q47 50 50 43 Q39 44.5 30 38 Z" fill="#f7f7f5"/>' +
  '<path d="M41 31 Q55 32 53 42 Q45 40.5 38 34 Z" fill="#2a2a2a"/>' +
  '<path d="M42 33.5 L52 36.5 M43.5 37.5 L52 39.5" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round"/>' +
  '<circle cx="22" cy="25" r="11" fill="#fafafa"/>' +
  '<path d="M14 16 Q22 11 32 15.5 Q34.5 21 33 27 Q30 20.5 24 18 Q18 16.8 14 16 Z" fill="#1d1d1d"/>' +
  '<path d="M11 30 Q14 40 26 40 Q27 34 24.5 31 Q18 32 11 30 Z" fill="#1d1d1d"/>' +
  EYE(18.5, 23.5) +
  '<path d="M11 25 L5 26.3 L11 27.6 Z" fill="#1d1d1d"/>' +
  '<path d="M31 51 L29.5 60 M37 51 L37 60" stroke="#2b2b2b" stroke-width="1.6" stroke-linecap="round"/>');

// Sparrowhawk (male): blue-grey back, orange-barred chest, fierce yellow eye, hooked beak, barred tail.
var SPARROWHAWK_SVG = birdSvg(
  '<path d="M48 34 L70 34 L69 41 L49 41 Z" fill="#6f7f93"/>' +
  '<path d="M55 34 L55 41 M61 34 L61 41 M67 34 L67 41" stroke="#4b586a" stroke-width="1.3"/>' +
  '<ellipse cx="36" cy="38" rx="20" ry="16" fill="#7d8da2"/>' +
  '<path d="M18 36 Q20 52 36 53 Q50 52 52 43 Q40 45 30 36 Z" fill="#f4e8dc"/>' +
  '<path d="M20 40 Q24 41 27 40 M20 44 Q25 45.5 30 44 M23 48 Q28 49.5 33 48 M29 51 Q34 52 39 50.5 M32 41.5 Q36 42.5 39 41.5 M35 46 Q39 47 43 45.5" stroke="#d9874f" stroke-width="1.3" fill="none" stroke-linecap="round"/>' +
  '<path d="M40 28 Q60 30 60 44 Q48 42 38 34 Z" fill="#6f7f93"/>' +
  '<circle cx="22" cy="24" r="12" fill="#7d8da2"/>' +
  '<ellipse cx="22" cy="29.5" rx="6" ry="4" fill="#e39a62" opacity="0.75"/>' +
  '<circle cx="18" cy="22" r="2.7" fill="#f2c230"/><circle cx="18" cy="22" r="1.25" fill="#111111"/>' +
  '<path d="M12 21.5 Q5.5 22 6.2 27.2 Q8.4 25 12 26.6 Z" fill="#3a3a3a"/>' +
  '<circle cx="12" cy="22.4" r="1" fill="#f2c230"/>' +
  '<path d="M32 53 L30 60 M38 53 L38 60" stroke="#e8c032" stroke-width="2.2" stroke-linecap="round"/>');

// Brambling (winter male): orange breast and shoulders, mottled dark head, white belly and rump.
var BRAMBLING_SVG = birdSvg(
  '<path d="M50 33 L63 28 L61 38 Z" fill="#222222"/>' +
  '<ellipse cx="51" cy="35.5" rx="3" ry="3" fill="#ffffff"/>' +
  '<ellipse cx="36" cy="38" rx="20" ry="16" fill="#3a3330"/>' +
  '<path d="M18 37 Q20 52 36 53 Q50 52 52 43 Q40 45 30 37 Z" fill="#f7f4ee"/>' +
  '<path d="M17 33 Q17 43 25 47.5 Q33 46 35 38 Q30 33 25 32 Z" fill="#e8923e"/>' +
  '<path d="M42 30 Q57 31 55 43 Q46 41 39 34 Z" fill="#2a2a2a"/>' +
  '<path d="M41 30 Q47 29.5 50 32 Q45 33.6 41 33 Z" fill="#e8923e"/>' +
  '<path d="M44 37 L53 39" stroke="#f0b070" stroke-width="1.8" stroke-linecap="round"/>' +
  '<circle cx="22" cy="24" r="12" fill="#6a5f58"/>' +
  '<path d="M11 21 Q13 12 22 12 Q31 12.5 33 20 Q26 17 20 18 Q14 19 11 21 Z" fill="#2f2a27"/>' +
  '<g fill="#8f837b"><circle cx="25" cy="27" r="1"/><circle cx="28.5" cy="24" r="1"/><circle cx="21" cy="30" r="1"/></g>' +
  EYE(18.5, 22.8) +
  '<path d="M10.5 24.5 L4.5 26 L10.5 27.8 Z" fill="#e6c25a"/><path d="M6.4 25.5 L4.5 26 L6.4 26.5 Z" fill="#2a2a2a"/>' + LEGS('#b89a8a'));

// Marsh Tit: glossy black cap, small black bib, pale cheeks, brown-grey back, buff belly.
var MARSHTIT_SVG = birdSvg(
  '<path d="M50 33 L63 28 L61 37 Z" fill="#7a6b5c"/>' +
  '<ellipse cx="36" cy="38" rx="20" ry="16" fill="#8f8070"/>' +
  '<path d="M18 37 Q20 52 36 53 Q50 52 52 43 Q40 45 30 37 Z" fill="#e8ddcc"/>' +
  '<path d="M42 30 Q57 31 55 43 Q46 41 39 34 Z" fill="#7d6e60"/>' +
  '<circle cx="22" cy="24" r="12" fill="#efe8dc"/>' +
  '<path d="M10.5 23 Q11 11.5 22 11.5 Q32 12 34 22 Q28 19.5 22 19.8 Q15 20.5 10.5 23 Z" fill="#1d1d1d"/>' +
  '<path d="M12.5 29 Q14.5 32.6 18.2 32.2 Q17.2 30 16 28.8 Z" fill="#1d1d1d"/>' +
  EYE(18.5, 23.2) +
  '<path d="M10.5 24.8 L5.5 26.1 L10.5 27.5 Z" fill="#222222"/>' + LEGS('#6f7a8a'));
