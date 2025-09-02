import * as THREE from 'three';
import { Planet } from "../components/celestials/Planet";
import { G, staticData } from '../data/solarSystemData';
import { Scaling } from '../data/constants';

// This function will return an array of Vector3 points representing the orbit
export function calculateOrbitPath(
    planetMass: number, initialPosition: THREE.Vector3, initialVelocity: THREE.Vector3, orbitalPeriodInDays: number): THREE.Vector3[] {

    const sunMass = staticData.masses.sun;
    const timeStep = 3600 * 24; // Simulate one step per day
    const steps = orbitalPeriodInDays;

    let currentPosition = initialPosition.clone();
    let currentVelocity = initialVelocity.clone();

    const pathPoints: THREE.Vector3[] = [];

    for (let i = 0; i < steps; i++) {
        // Simplified gravity calculation (only sun's influence)
        const distanceToSun = new THREE.Vector3().subVectors(new THREE.Vector3(0, 0, 0), currentPosition);
        const sqrDstToSun = distanceToSun.lengthSq();
        const forceMagSun = G * planetMass * sunMass / sqrDstToSun;
        const forceDirSun = distanceToSun.clone().normalize();
        const accelerationSun = forceDirSun.multiplyScalar(forceMagSun / planetMass);

        // Update velocity and position
        currentVelocity.add(accelerationSun.multiplyScalar(timeStep));
        currentPosition.add(currentVelocity.clone().multiplyScalar(timeStep));

        // Scale the REAL position down to a SCENE position and store it
        pathPoints.push(currentPosition.clone().divideScalar(Scaling.DISTANCE_SCALE));
    }

    return pathPoints;
}

export function updateAllVelocity(planets: Planet[], timeStep: number) {

    for (const planet of planets) {

        for (const otherPlanet of planets) {
            if (planet !== otherPlanet) {
                const distanceVector = new THREE.Vector3().subVectors(otherPlanet.realPosition, planet.realPosition);
                const sqrDst = distanceVector.lengthSq();

                if (sqrDst === 0) continue;

                const forceMagnitude = G * planet.mass * otherPlanet.mass / sqrDst;

                const forceDirection = distanceVector.clone().normalize();
                const acceleration = forceDirection.multiplyScalar(forceMagnitude / planet.mass);

                planet.currentVelocity.add(acceleration.clone().multiplyScalar(timeStep));
            }
        }
    }
}

export function updateVelocity(planets: Planet[], sunMass: number, timeStep: number) {
    const sunPosition = new THREE.Vector3(0, 0, 0);

    for (const planet of planets) {
        const distanceToSun = new THREE.Vector3().subVectors(sunPosition, planet.realPosition);
        const sqrDstToSun = distanceToSun.lengthSq();

        if (sqrDstToSun === 0) continue;

        const forceMagSun = G * planet.mass * sunMass / sqrDstToSun;

        const forceDirSun = distanceToSun.clone().normalize();

        const accelerationSun = forceDirSun.multiplyScalar(forceMagSun / planet.mass);

        planet.currentVelocity.add(accelerationSun.clone().multiplyScalar(timeStep));



        for (const otherPlanet of planets) {
            if (planet !== otherPlanet) {
                const distanceVector = new THREE.Vector3().subVectors(otherPlanet.realPosition, planet.realPosition);
                const sqrDst = distanceVector.lengthSq();

                if (sqrDst === 0) continue;

                const forceMagnitude = G * planet.mass * otherPlanet.mass / sqrDst;

                const forceDirection = distanceVector.clone().normalize();
                const acceleration = forceDirection.multiplyScalar(forceMagnitude / planet.mass);

                planet.currentVelocity.add(acceleration.clone().multiplyScalar(timeStep));
            }
        }
    }
}


export function updateRealPosition(planets: Planet[], timeStep: number) {
    for (const planet of planets) {
        planet.realPosition.add(planet.currentVelocity.clone().multiplyScalar(timeStep));
    }
}


export function updateAllVelocitiesWithRelativity(celestialBodies: any[], timeStep: number) {
    const c = 299792458.0; // Speed of light in m/s
    const c_squared = c * c;

    for (const body of celestialBodies) {
        for (const otherBody of celestialBodies) {
            if (body === otherBody) continue;

            const distanceVector = new THREE.Vector3().subVectors(otherBody.realPosition, body.realPosition);
            const r = distanceVector.length(); // The actual distance, r
            const r_squared = r * r;

            if (r_squared === 0) continue;

            // --- 1. Calculate the standard Newtonian Force ---
            const newtonianForceMag = G * body.mass * otherBody.mass / r_squared;

            // --- 2. Calculate the General Relativity Correction ---
            // This formula is a simplified approximation of the relativistic effect.
            // L is the angular momentum, which for a near-circular orbit is approximately m*v*r
            const L = body.mass * body.currentVelocity.length() * r;
            const relativisticCorrection = (3 * G * otherBody.mass * L * L) / (c_squared * body.mass * Math.pow(r, 4));

            // --- 3. Add the forces together ---
            const totalForceMag = newtonianForceMag + relativisticCorrection;

            // --- 4. Apply the total force to update velocity (same as before) ---
            const forceDirection = distanceVector.clone().normalize();
            const acceleration = forceDirection.multiplyScalar(totalForceMag / body.mass);

            body.currentVelocity.add(acceleration.clone().multiplyScalar(timeStep));
        }
    }
}

/**
 * @returns The angular velocity in radians per second.
 */
export function calculateAngularVelocity(rotationalPeriodInDays: number): number {
    // Convert days to seconds
    const periodInSeconds = rotationalPeriodInDays * 24 * 3600;

    // Calculate angular velocity (omega = 2 * PI / T)
    const angularVelocity = (2 * Math.PI) / periodInSeconds;

    return angularVelocity;
}
