# Street-level pedestrians

`web/pedestrians.js` supplies walkers, waiting groups and shop staff to the district, neighbourhoods and metro platform. A lane and person index seed each outfit, build, head shape, hair treatment, stance and cadence. Moving out of range and returning preserves those choices.

## Sources and interpretation

The base heads, hair cards and relaxed hand come from the packaged Reallusion iClone `male02` and `female02` models, adapted via the Three.js OBJ examples. See [source credits](../../web/assets/azadi/credits.txt) and the [binary and atlas builder](../../tools/azadi_people.py). The head and hair surfaces retain their original texture coordinates. `web/pedestrian-tailor.js` corrects the heads' different rest angles and fits them to a common walking skeleton.

The clothing and accessories are original procedural interpretations of everyday adult streetwear in Tehran: varying lengths of manteau, loose and wrapped scarves, open jackets, quilted outerwear, overshirts, denim, trainers, glasses, two-strap backpacks and crossbody bags. `web/pedestrian-cloth.js` draws seams, pocket flaps, checks, woven borders, folds and grain into one shared dye-mask atlas. Wardrobe combinations are illustrative; they do not represent surveyed frequencies, specific individuals or a demographic model.

## Motion and cost

The public entry point remains `pedestrians(parent, sites, lanes, origin)`, returning an update function that takes east, south and milliseconds. Paths use eased starts and stops. `web/pedestrian-pose.js` solves the two legs from travel distance, counter-swings shoulders and elbows, lifts the coat hem with the knees, and varies breathing and gaze. A soft body shadow and small sole contacts use the existing radial shadow map.

The two static near templates and two simplified distant templates share their buffers across crowds. Each visible template uses one instanced draw; shadows share one more. At 28 m the geometry changes from about 6.6–8.5k to 1–1.5k triangles per person. Contact details stop at 19 m; indoor and outdoor culling remain at 22 m and 96 m respectively.

## Limits and checks

Bodies and faces are variations on two base models. The walk assumes a level surface locally; a root samples the terrain, with no separate foot placement on stairs. Clothing and straps approximate drape and may intersect at extreme poses. Distant heads simplify to a silhouette. These are scripted lanes and waits, without crowd avoidance or simulated social behaviour.

Isolated Chromium checks used a pedestrian-height camera, front/side/back views, moving and waiting lanes, near and distant batches, daytime and night lighting, fog and shadows. They check model and shader behaviour independently of street placement.
