import { physics } from "./constants";
export const scales = {
    planetScale: 0.05, // Scale factor for the planets
    distanceScale: 10
};
// export let planetScale = 1; // Scale factor for the planets
// export let distanceScale = 0.01;
export const AU = (physics.distanceSunToEarth); // Astronomical Unit in km


export function toAU(kilometers: number): number {
    return kilometers / AU;
}

export function fromAU(au: number): number {
    return au * AU;
}

export const sceneScale = toAU(physics.distanceSunToNeptune); // Scale factor for the scene
