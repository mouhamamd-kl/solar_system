// ******  MOONS  ******

import { Moon } from "../components/celestials/Moon";
import { settings } from "../utils/interactiveSettings.ts";
import { jupiterMoonsPaths, marsMoonsTexturesPaths, moonTexturesPaths } from "../utils/solarSystemFilesPaths.ts";

// Earth
export const earthMoon = [
    new Moon(0.001 * settings.accelerationOrbit, 10, moonTexturesPaths.earthMoonTexture, 1.6, moonTexturesPaths.earthMoonBump)
];

// Mars' moons with path to 3D models (phobos & deimos)
export const marsMoons = [
    new Moon(0.002 * settings.accelerationOrbit, 5, undefined, undefined, undefined, marsMoonsTexturesPaths.phobos, 0.1),
    new Moon(0.0005 * settings.accelerationOrbit, 9, undefined, undefined, undefined, marsMoonsTexturesPaths.deimos, 0.1)
];

// Jupiter
export const jupiterMoons = [
    new Moon(0.0005 * settings.accelerationOrbit, 20, jupiterMoonsPaths.ioTexture, 1.6),
    new Moon(0.00025 * settings.accelerationOrbit, 24, jupiterMoonsPaths.europaTexture, 1.4),
    new Moon(0.000125 * settings.accelerationOrbit, 28, jupiterMoonsPaths.ganymedeTexture, 2),
    new Moon(0.00006 * settings.accelerationOrbit, 32, jupiterMoonsPaths.callistoTexture, 1.7)
];
