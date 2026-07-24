export const FOUR_FIELDS_ASSETS = {
  world: "/models/four-fields/world/farmstead.glb",
  crops: {
    sprouts: "/models/four-fields/crops/sprout-quartet.glb",
    matureTrio: "/models/four-fields/crops/mature-trio.glb",
    corn: "/models/four-fields/crops/corn-mature.glb",
  },
  animals: {
    cat: "/models/four-fields/animals/cat.glb",
    dog: "/models/four-fields/animals/dog.glb",
    chicken: "/models/four-fields/animals/chicken.glb",
  },
  farmer: {
    rig: "/models/four-fields/farmer/farmer-rigged.glb",
    scythe: "/models/four-fields/tools/scythe.glb",
    idle: "/animations/four-fields/farmer-idle.glb",
    walk: "/animations/four-fields/farmer-walk.glb",
    harvest: "/animations/four-fields/farmer-harvest.glb",
    reap: "/animations/four-fields/farmer-reap.glb",
    victory: "/animations/four-fields/farmer-victory.glb",
  },
  audio: {
    music: "/audio/four-fields/country-twang-score.mp3",
    ambience: "/audio/four-fields/farm-morning-ambience.mp3",
    harvest: "/audio/four-fields/harvest.mp3",
    complete: "/audio/four-fields/plot-complete.mp3",
    growth: "/audio/four-fields/growth.mp3",
    warning: "/audio/four-fields/timer-warning.mp3",
    timeout: "/audio/four-fields/timeout.mp3",
    victory: "/audio/four-fields/victory.mp3",
    click: "/audio/four-fields/ui-click.mp3",
  },
} as const;
