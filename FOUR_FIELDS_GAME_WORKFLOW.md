# Four Fields — Game Workflow

Date: 2026-07-23

## Product Goal

Build a compact top-down 3D farming time-attack game at `/four-fields`.
The player controls one farmer and clears four sequential crop plots:

1. corn;
2. potatoes;
3. tomatoes;
4. strawberries.

The finished game is intentionally not a farming simulator. There is no
planting inventory, watering, selling, crafting, tool selection, or economy.
The complete loop is movement, harvesting, plot progression, escalating
timers, full-run failure, and victory.

## Production Boundary

All visible and audible production content comes from Mint MCP. Three.js may
load, normalize, place, light, animate, collide with, and render Mint-authored
assets. CSS and DOM own deterministic text, HUD layout, meters, accessible
controls, and interaction states.

No Gaussian splat is used. The world uses one solid Mint-authored grass parcel
as the authoritative visible floor plus discrete Mint-authored farm modules.
No procedural Three.js mesh, texture, particle system, SVG, canvas drawing, or
synthesized sound may substitute for missing production content.

## Original Visual Language

Title: **Four Fields**

Direction: an original storybook miniature farm diorama with rounded chunky
silhouettes, hand-painted PBR surfaces, warm morning light, cheerful color
separation, and oversized crop shapes that remain readable from a high
three-quarter perspective follow camera.

Palette:

- fresh grass green and sage;
- warm barn red and cream;
- honey wood and terracotta soil;
- bright crop-specific yellow, green, red, and berry pink;
- denim blue and sunflower yellow on the farmer.

Forbidden:

- direct imitation of Animal Crossing characters, buildings, logos, or UI;
- photorealism;
- plastic toy gloss;
- tiny crop detail that disappears from the gameplay camera;
- embedded text or signage;
- black voids, exposed world edges, or a visible horizon;
- overlapping floor surfaces.

## Camera And Layout

- High three-quarter perspective follow camera, using the successful
  character-centered aerial behavior from the Winter Tung Tung benchmark.
- No player-controlled orbit, zoom, or pitch.
- The camera hovers directly over and behind the farmer, eases toward the
  gameplay anchor, and keeps a fixed character-centered look target. Movement
  direction never rotates or swings the camera.
- The full farm is deliberately larger than one camera frame. Nearby crops,
  lanes, animals, and buildings become readable exploration-scale objects
  instead of miniature board pieces.
- Barn and farmhouse occupy the upper edge of the parcel.
- Three large Mint-authored soil beds and one compact bordered berry bed form
  the four sequential crop destinations below and between the buildings.
- The compact berry bed reuses a filled bounded patch extracted from the same
  Mint farmstead mesh. Its extraction extends beyond the source soil boundary
  so the complete authored raised rim survives on all four sides, then the bed
  is scaled and placed nearly flush with the grass. It introduces no
  procedural or non-Mint visible content.
- Small disconnected decorative weed tufts from the Mint farmstead are omitted
  by complete low-profile component bounds during import. This includes both
  their upright blades, shallow flattened bases, and zero-thickness planar
  leaves because any part can produce unstable black flicker from a close
  camera.
- The three disconnected components that form the front swinging gate door are
  omitted at import while the adjoining fence rails and posts remain. The
  static farmstead receives shadows but does not cast into its own grass
  surface, eliminating the broad orange shadow smear beside the tomato bed.
  Crops, the farmer, scythe, and animals keep their normal gameplay shadows.
- Cat, dog, and two chicken instances stay in fixed decorative positions.
- Runtime crop roots share the calibrated farm surface at `y = 0.86`.
- The Mint farmstead is expanded horizontally by approximately 1.43× while
  retaining its authored vertical proportions. Plot anchors, collisions,
  animals, and player bounds share the same horizontal transform.
- Major buildings, fence edges, and plot borders receive invisible colliders.

## Core Controls

- Keyboard: WASD or arrow keys move.
- Keyboard: press Space near a mature plant to perform one harvest swing.
- Touch: virtual movement control plus a one-press Harvest button.
- The harvest interaction is forgiving and selects the closest mature crop
  inside a generous radius. Holding the control never queues repeated swings.
- The farmer faces the direction of travel and stops against major collision.
- Music and sound start only after the first user gesture.

## Progression State

There are twelve harvestable plant instances in each plot. Provisional timers
will be tuned in live play:

| Plot | Crop | Timer |
| --- | --- | ---: |
| 1 | Corn | 70 seconds |
| 2 | Potatoes | 50 seconds |
| 3 | Tomatoes | 36 seconds |
| 4 | Strawberries | 26 seconds |

Opening state:

- plot 1 contains mature corn and is active;
- plot 2 contains potato sprouts;
- plots 3 and 4 show prepared soil only.

After corn is cleared:

- the timer stops immediately;
- potatoes transition from sprouts to mature plants;
- tomato sprouts appear in plot 3;
- the potato timer begins after a brief readable transition.

After potatoes are cleared:

- tomatoes mature;
- strawberry sprouts appear in plot 4;
- the tomato timer begins after the transition.

After tomatoes are cleared:

- strawberries mature;
- the strawberry timer begins after the transition.

After strawberries are cleared:

- the timer stops immediately;
- the farmer performs a victory action;
- the victory overlay offers a complete replay.

If any timer reaches zero, the timeout response plays and the entire game
returns to the opening state after a short failure overlay. No partial plot
progress survives.

## Animation Policy

- Farmer production rig requires idle, neutral walk, ground-level
  harvesting/picking, a full-body reaping swing, and victory celebration clips
  from compatible Mint animation passes.
- A Mint-authored rigid scythe remains attached to the right-hand bone through
  idle, walking, and the reaping swing. Its carry mount points the blade upward
  in world space outside the harvest action, cancelling incidental wrist
  rotation before blending into the hand-relative working grip for the swing.
- Harvesting briefly locks locomotion and plays only the single clean reaping
  arc extracted from frames 30–73 of the approved Mint clip. It then blends
  directly back into idle or walking. Later secondary motions in the source
  clip are never played, and held input cannot interrupt or repeat the action.
- The gameplay root owns translation and facing. Any destructive clip root
  motion must be stripped or countered.
- Cat, dog, and chicken models are placed as complete Mint-authored roots in
  fixed non-crop positions. They remain decorative and cannot block the farmer.
- Crop growth uses the two approved Mint states per crop. Three.js may animate
  scale and vertical placement during the state transition but may not invent
  replacement plant geometry.

## Audio Policy

All audio is Mint-authored:

- loopable country-twang score beneath gameplay;
- loopable farm morning ambience;
- crop harvest rustle/pop;
- plot-complete banjo flourish;
- sprout/growth flourish;
- urgent timer warning;
- timeout/defeat twang;
- full-game victory sting;
- wooden UI start/restart click.

Music and ambience remain quieter than harvest, warning, and objective sounds.
Every successful crop cut hard-restarts the louder harvest rustle/pop so each
individual swing has immediate audible confirmation.
Mute state is visible, keyboard accessible, touch accessible, and synchronized
with playback.

## HUD

- Timer: top-right.
- Current plot, crop name, and harvested count: bottom-left.
- Four-stage progress strip: top-left.
- Compact controls reminder: lower edge, clear of the farmer.
- Start, failure, and victory overlays are concise and keep the farm visible.
- Deterministic text remains HTML/CSS and is never baked into a Mint asset.

## Required QA

- Every production runtime path exists and loads.
- Farmer rig and every required clip parse and play without T-poses or drift.
- Sprout and mature crop states remain distinct from the gameplay camera.
- Each plot progression transition and timer handoff works.
- Any timeout restores the entire opening state.
- Buildings, fence, and plot boundaries feel physical.
- All forty-eight crop instances are reachable.
- Animals remain outside crop rows and do not block play.
- Desktop and mobile controls fit without overlap.
- Camera never reveals a void or hides the active crop.
- Music, ambience, every SFX, mute, restart, victory, and failure work.
- Production build, console, and network requests are clean.
- Gameplay-camera screenshots confirm grounding, scale, crop readability, and
  complete farm composition.
