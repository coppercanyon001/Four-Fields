# Four Fields — Mint Asset Manifest

Date: 2026-07-23
Route: `/four-fields`
Status: complete and runtime-approved

## Production Contract

Every visible and audible production asset for Four Fields is created through
Mint MCP. Three.js owns loading, transforms, lighting, animation playback,
collision, interaction, crop-family extraction, and rendering. CSS and DOM own
deterministic text, controls, meters, and accessible states.

No pending, partial, rejected, superseded, or unvalidated artifact may enter
the runtime map.

## Shared Style Contract

Original storybook miniature farm diorama; chunky rounded silhouettes;
hand-painted surfaces; warm cheerful morning palette; readable from a fixed
high three-quarter perspective follow camera. The direction uses the broad
friendliness of cozy life-simulation games without imitating any Animal
Crossing identity, character, building, logo, or UI.

## Authoritative Runtime Map

| Semantic content | Mint artifact | Runtime path | Validation |
| --- | --- | --- | --- |
| Grass parcel, three large soil beds, barn, farmhouse, fence, gate opening, hay, trough | Four Plot Farmstead | `public/models/four-fields/world/farmstead.glb` | Accepted preview; valid GLB; 1 mesh; 3,923 source triangles; unstable crossed-plane ground details and the front swinging gate door omitted at import |
| Fourth berry bed | Filled bounded geometry extracted from Four Plot Farmstead | Runtime-only assembly from `public/models/four-fields/world/farmstead.glb` | Original Mint geometry, interpolated attributes, UVs, material, and complete raised rim preserved; placed nearly flush with the authoritative grass |
| Corn, potato, tomato, strawberry sprouts | Storybook Sprout Quartet | `public/models/four-fields/crops/sprout-quartet.glb` | Accepted preview; valid GLB; 1 mesh; 5,047 triangles; nonzero bounds |
| Mature potato, tomato, strawberry | Storybook Crop Trio | `public/models/four-fields/crops/mature-trio.glb` | Accepted preview; valid GLB; 1 mesh; 4,722 triangles; nonzero bounds |
| Mature corn | Golden Tassel Corn | `public/models/four-fields/crops/corn-mature.glb` | Accepted preview; valid GLB; 1 mesh; 4,786 triangles; nonzero bounds |
| Farm cat | Farm Friends cat | `public/models/four-fields/animals/cat.glb` | Accepted preview; valid GLB; nonzero bounds |
| Farm dog | Farm Friends dog | `public/models/four-fields/animals/dog.glb` | Accepted preview; valid GLB; nonzero bounds |
| Chicken, instanced twice | Farm Friends chicken | `public/models/four-fields/animals/chicken.glb` | Accepted preview; valid GLB; nonzero bounds |
| Farmer body and rig | Storybook Farmer | `public/models/four-fields/farmer/farmer-rigged.glb` | Accepted preview; valid skinned GLB |
| Farmer harvesting tool | Honeywood Harvest Scythe | `public/models/four-fields/tools/scythe.glb` | Accepted preview; valid rigid GLB; 1 mesh; no animations; nonzero bounds |
| Farmer idle | Compatible farmer animation | `public/animations/four-fields/farmer-idle.glb` | 4.033 s; 72 tracks |
| Farmer walk | Compatible farmer animation | `public/animations/four-fields/farmer-walk.glb` | 4.233 s; 72 tracks |
| Farmer harvest | Compatible farmer animation | `public/animations/four-fields/farmer-harvest.glb` | 9.600 s; 72 tracks |
| Farmer reaping swing | Compatible farmer animation | `public/animations/four-fields/farmer-reap.glb` | 5.967 s; 72 tracks; runtime uses only frames 30–73 as one complete harvest arc |
| Farmer victory | Compatible farmer animation | `public/animations/four-fields/farmer-victory.glb` | 9.367 s; 72 tracks |
| Country-twang score | Mint audio | `public/audio/four-fields/country-twang-score.mp3` | Valid MP3; 60.03 s |
| Farm morning ambience | Mint audio | `public/audio/four-fields/farm-morning-ambience.mp3` | Valid MP3; 45.04 s |
| Harvest rustle-pop | Mint audio | `public/audio/four-fields/harvest.mp3` | Valid MP3; 1.23 s |
| Plot objective flourish | Mint audio | `public/audio/four-fields/plot-complete.mp3` | Valid MP3; 2.51 s |
| Growth flourish | Mint audio | `public/audio/four-fields/growth.mp3` | Valid MP3; 1.80 s |
| Timer warning | Mint audio | `public/audio/four-fields/timer-warning.mp3` | Valid MP3; 1.04 s |
| Timeout twang | Mint audio | `public/audio/four-fields/timeout.mp3` | Valid MP3; 3.03 s |
| Full-game victory | Mint audio | `public/audio/four-fields/victory.mp3` | Valid MP3; 5.04 s |
| Wooden UI click | Mint audio | `public/audio/four-fields/ui-click.mp3` | Valid MP3; 0.52 s |

## Consolidated Asset Assembly

Mint authored the farmstead as one complete visible diorama. This avoids
overlapping grass floors and guarantees that the barn, farmhouse, fence, and
three large soil beds share one spatial composition. The delivered mesh
visually resolves three filled beds, so runtime assembly clips a complete
authored soil bed from the farmstead triangles, interpolates the original
attributes and UVs at the cut edges, scales it to 82%, raises it only 0.055
units for depth separation, and places it in the open lane between the
buildings as the fourth berry bed. A true parallel polygon offset extends every
source edge 0.85 world units beyond the measured soil boundary so the complete
Mint-authored raised rim remains intact, including the right-hand side. The
copied bed stays out of the shadow pass so its grass margin cannot draw a
second rectangular line on the authoritative farm surface.
The patch remains entirely Mint-authored; Three.js only selects, clips, and
transforms that content.

The farmstead also contains small crossed-plane decorative weed tufts. Their
backfaces intermittently rendered as black striped fragments from the gameplay
camera. Runtime import identifies the complete low, compact component family,
including vertically raised blades, shallow flattened bases, and the two
zero-thickness planar leaves that appeared beside the potato bed and below the
fence, and omits it. This removes broken embedded Mint content without
introducing a replacement surface or altering the authoritative grass parcel,
soil beds, buildings, or fence.

The front swinging gate door is a separate three-component assembly inside the
same accepted Mint farmstead. Runtime import omits those three components while
retaining the adjacent posts and continuous perimeter fence. The static
farmstead remains the authoritative visible world and receives shadows, but it
does not cast into its own grass surface; this removes the broad orange shadow
smear beside the tomato soil bed. The farmer, crops, scythe, and animals retain
their normal cast shadows.

Mint authored sprouts as a separated four-member family and mature
potato/tomato/strawberry as a separated three-member family. Each family is a
single textured mesh with deliberate gaps between plants. Runtime preprocessing
extracts the disconnected geometry groups by local horizontal position,
preserves the original Mint material and attributes, recenters each extracted
plant, and then instances the extracted source. It does not synthesize or
replace any visible geometry. The strawberry instances use a wider 82% row
spread and a lower 0.78-unit canopy height so their silhouettes remain
distinct instead of merging into one dense mound.

## Structural Validation Contract

For every GLB:

- valid GLB header and declared byte length;
- parses through Three.js `GLTFLoader`;
- at least one mesh and material;
- nonzero finite bounds;
- no unexpected cameras, lights, duplicate floors, text, transparent shells,
  or unrelated embedded props;
- one-time runtime normalization and grounding from measured bounds.

For the farmer:

- the rig and every clip download and parse;
- all clips contain 72 compatible animation tracks;
- the gameplay root owns translation and facing;
- root drift is not applied to the gameplay anchor.

For audio:

- every file has a recognized browser-playable MP3 structure;
- duration is nonzero and matches its intended role;
- music and ambience begin only after a user gesture.

## Mint Production Log

| Family | Mint source | Decision |
| --- | --- | --- |
| Farmstead | [Open in Mint](https://mint.gg/chat/ph75j9vx5d2dq9e4jgy6jtppwh8b2464) | Accepted and downloaded |
| Sprout quartet | [Open in Mint](https://mint.gg/chat/ph7fxpyhs45nz5m7dqvqjjb5x18b2w3b) | Accepted and downloaded |
| Mature crop trio | [Open in Mint](https://mint.gg/chat/ph71qqhax1m3wq2ypww7xs0es98b35wv) | Accepted and downloaded |
| Mature corn | [Open in Mint](https://mint.gg/chat/ph7758bsv86kp6fh56whf3n2418b214d) | Corrected floorless version accepted |
| Farm animals | [Open in Mint](https://mint.gg/chat/ph79shk52rw6v25evy8bvasa9n8b228y) | Cat, dog, and chicken accepted |
| Farmer animation pass | [Open in Mint](https://mint.gg/chat/ph7d6a2b1dn64q57a9asbk08dn8b3861) | Rig and four compatible actions accepted |
| Farmer reaping revision | [Open in Mint](https://mint.gg/chat/ph7d6a2b1dn64q57a9asbk08dn8b3861) | Reaping Swing action 99 accepted and downloaded |
| Farmer scythe | [Open in Mint](https://mint.gg/chat/ph7eam3pmcdecchfej0yq8k54s8b3fvg) | Honeywood Harvest Scythe accepted, downloaded, and attached to the right-hand bone |
| Country-twang score | [Open in Mint](https://mint.gg/chat/ph7c85hrryt84n9hrvg4kv50as8b2t8h) | Accepted |
| Farm ambience | [Open in Mint](https://mint.gg/chat/ph70r758wadvsj6a9wjbzx1jph8b3agd) | Accepted |
| Harvest SFX | [Open in Mint](https://mint.gg/chat/ph7b4yyc618rwh6e8g1s2r869n8b3aaz) | Accepted |
| Plot-complete SFX | [Open in Mint](https://mint.gg/chat/ph75mayr095wq9rf1r0wqm98ex8b2y6k) | Accepted |
| Growth SFX | [Open in Mint](https://mint.gg/chat/ph73rmkx18s2ng5jbcntzse9vs8b39tb) | Accepted |
| Warning SFX | [Open in Mint](https://mint.gg/chat/ph79r5ztjkr2h0drmwjmz4c9rx8b34ad) | Accepted |
| Timeout SFX | [Open in Mint](https://mint.gg/chat/ph74aft61ng07stdwyh8qm8ymh8b2632) | Accepted |
| Victory SFX | [Open in Mint](https://mint.gg/chat/ph729mbe596wcb4f66rbhwrrp18b3cm0) | Accepted |
| UI click | [Open in Mint](https://mint.gg/chat/ph78xeyn15jce75f4n62vd730x8b2q02) | Accepted |

The earlier per-item world and crop packs were previewed but superseded before
runtime import by the consolidated farmstead and family assets. Two
image-reference corn correction attempts ended in transient backend failures;
the accepted text-authored correction is the only corn artifact in the runtime.

## Resolved Requested Addition

The earlier scythe blocker was cleared after new Mint usage credits became
available. Honeywood Harvest Scythe is the production tool. It is normalized
from measured bounds, attached directly to the farmer's right-hand bone, and
inherits the compatible Mint Reaping Swing animation. A runtime attachment
mount cancels incidental animated wrist rotation to hold its blade upright in
world space during idle and locomotion, blends it into the working grip only
during the Mint reaping clip, and returns it upright after the locomotion lock
ends. The prior combat-sword
and fantasy-staff candidates remain rejected because they do not match the
farm's visual language.
