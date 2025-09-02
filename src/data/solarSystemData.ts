import * as THREE from 'three';
export const G = 6.67430e-11; // m^3 kg^-1 s^-2

export const staticData = {
    orbitalPeriods: { // in Earth days
        mercury: 88,
        venus: 225,
        earth: 365,
        mars: 687,
        jupiter: 4333,
        saturn: 10759,
        uranus: 30687,
        neptune: 60190,
    },
    sunRadius: 696340, // km
    earthRadius: 6371, // km
    mercuryRadius: 2440, // km
    venusRadius: 6052, // km
    marsRadius: 3390, // km
    jupiterRadius: 69911, // km
    saturnRadius: 58232, // km
    uranusRadius: 25362, // km
    neptuneRadius: 24622, // km
    plutoRadius: 1195, // km
    moonRadius: 1737, // km
    distanceSunToEarth: 149600000, // km, 1 AU
    distanceSunToMercury: 57900000, // km
    distanceSunToVenus: 108200000, // km
    distanceSunToMars: 227900000, // km
    distanceSunToJupiter: 778600000, // km
    distanceSunToSaturn: 1433500000, // km
    distanceSunToUranus: 2872500000, // km
    distanceSunToNeptune: 4495100000, // km
    distanceSunToPluto: 5906000000, // km
    distanceSunToMoon: 152503397,
    distanceEarthToMoon: 384400, // km

    masses: { // in kg
        sun: 1.989e30,
        mercury: 3.3011e23,
        venus: 4.8675e24,
        earth: 5.9722e24,
        mars: 6.4171e23,
        jupiter: 1.8982e27,
        saturn: 5.6834e26,
        uranus: 8.6810e25,
        neptune: 1.0241e26,
        pluto: 1.30900e22, // kg
        moon: 7.342e22
    },
    eccentricities: {
        mercury: 0.2056,
        venus: 0.0068,
        earth: 0.0167,
        mars: 0.0934,
        jupiter: 0.0484,
        saturn: 0.0542,
        uranus: 0.0472,
        neptune: 0.0086,
        pluto: 0.2488
    },
    rotationalPeriods: {
        sun: 25.38,
        mercury: 58.65,
        venus: -243.02, // Negative indicates retrograde (backwards) rotation
        earth: 0.997,
        mars: 1.026,
        jupiter: 0.414,
        saturn: 0.444,
        uranus: -0.718, // Retrograde
        neptune: 0.671,
        pluto: -6.387 // Retrograde
    },
};

export function getInitialVelocityVector(
    massOfCentralBody: number,
    semiMajorAxis: number, // This is the average distance in km
    eccentricity: number,
    isClockwise: boolean = true
): THREE.Vector3 {

    const a = semiMajorAxis * 1000; // Convert semi-major axis to meters
    const e = eccentricity;

    // Calculate the perihelion speed
    const speed = Math.sqrt((G * massOfCentralBody / a) * ((1 + e) / (1 - e)));

    const direction = isClockwise ? -1 : 1;
    return new THREE.Vector3(0, 0, direction * speed);
}


export const earthVelocity = getInitialVelocityVector(staticData.masses.sun, staticData.distanceSunToEarth, staticData.eccentricities.earth);

export const initialVelocities = {
    sun: new THREE.Vector3(0, 0, 0),
    mercury: getInitialVelocityVector(staticData.masses.sun, staticData.distanceSunToMercury, staticData.eccentricities.mercury),
    venus: getInitialVelocityVector(staticData.masses.sun, staticData.distanceSunToVenus, staticData.eccentricities.venus),
    earth: getInitialVelocityVector(staticData.masses.sun, staticData.distanceSunToEarth, staticData.eccentricities.earth),
    mars: getInitialVelocityVector(staticData.masses.sun, staticData.distanceSunToMars, staticData.eccentricities.mars),
    jupiter: getInitialVelocityVector(staticData.masses.sun, staticData.distanceSunToJupiter, staticData.eccentricities.jupiter),
    saturn: getInitialVelocityVector(staticData.masses.sun, staticData.distanceSunToSaturn, staticData.eccentricities.saturn),
    uranus: getInitialVelocityVector(staticData.masses.sun, staticData.distanceSunToUranus, staticData.eccentricities.uranus),
    neptune: getInitialVelocityVector(staticData.masses.sun, staticData.distanceSunToNeptune, staticData.eccentricities.neptune),
    pluto: getInitialVelocityVector(staticData.masses.sun, staticData.distanceSunToPluto, staticData.eccentricities.pluto),
    moon: getInitialVelocityVector(staticData.masses.earth, staticData.distanceEarthToMoon, 0),
};
