import { physics } from "./constants";

const AU = physics.distanceSunToEarth; // Astronomical Unit in km

export function toAU(kilometers: number): number {
    return kilometers / AU;
}

export function fromAU(au: number): number {
    return au * AU;
}

export const sceneScale = 1 / toAU(physics.sunRadius * 20); // Scale factor for the scene
