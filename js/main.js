/* Birdfeeder: start-up
   Runs last, once every other script has loaded.
*/
'use strict';

document.title = REGION.docTitle;
loadGame();
renderSplash();
showScreen('splash');
