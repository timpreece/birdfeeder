/* Birdfeeder: US region pack (placeholder)
   For now: the UK birds and locations with US labels and its own save.
   Replace with US birds, locations, map and store. Load with ?region=us
*/
'use strict';

var US_REGION = Object.assign({}, UK_REGION, {
  id: 'us',
  docTitle: 'BirdFeeder Match-3: US Edition',
  edition: 'US edition',
  splashKicker: 'A cozy birdwatching puzzle',
  locale: 'en-US'
});


REGIONS.us = US_REGION;
