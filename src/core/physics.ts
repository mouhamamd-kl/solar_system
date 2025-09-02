import * as THREE from 'three';
import { G } from '../data/solarSystemData';

/**
 * Represents a celestial body with physical properties.
 */
export interface CelestialBody {
    mass: number;
    position: THREE.Vector3;
    velocity: THREE.Vector3;
    mesh: THREE.Object3D;
}

/**
 * Calculates the gravitational force exerted by body2 on body1.
 * F = G * (m1 * m2) / r^2
 * The force is a vector pointing from body1 to body2.
 *
 * @param body1 The first celestial body.
 * @param body2 The second celestial body.
 * @returns The gravitational force vector exerted by body2 on body1.
 */
export function calculateGravitationalForce(body1: CelestialBody, body2: CelestialBody): THREE.Vector3 {
    const distanceVector = new THREE.Vector3().subVectors(body2.position, body1.position);
    const distanceSquared = distanceVector.lengthSq();

    if (distanceSquared === 0) {
        return new THREE.Vector3(0, 0, 0);
    }

    const forceMagnitude = G * (body1.mass * body2.mass) / distanceSquared;
    const forceVector = distanceVector.normalize().multiplyScalar(forceMagnitude);

    return forceVector;
}

/**
 * Updates the velocity and position of a celestial body based on the net force and time step.
 *
 * @param body The celestial body to update.
 * @param netForce The net force acting on the body.
 * @param deltaTime The time step in seconds.
 */
export function updateBody(body: CelestialBody, netForce: THREE.Vector3, deltaTime: number): void {
    // a = F / m
    const acceleration = netForce.clone().divideScalar(body.mass);

    // v = v0 + a * dt
    body.velocity.add(acceleration.multiplyScalar(deltaTime));

    // p = p0 + v * dt
    body.position.add(body.velocity.clone().multiplyScalar(deltaTime));

    // Update the mesh position
    body.mesh.position.copy(body.position);
}

/**
 * Applies Kepler's third law to set the initial velocity for a stable circular orbit.
 * v = sqrt(G * M / r)
 * This is a simplification and assumes the central body's mass (M) is much larger than the orbiting body's mass.
 *
 * @param orbitingBody The body in orbit.
 * @param centralBody The body being orbited.
 * @returns The initial velocity vector for a circular orbit.
 */
export function getInitialOrbitalVelocity(orbitingBody: CelestialBody, centralBody: CelestialBody): THREE.Vector3 {
    const distanceVector = new THREE.Vector3().subVectors(orbitingBody.position, centralBody.position);
    const distance = distanceVector.length();

    if (distance === 0) {
        return new THREE.Vector3(0, 0, 0);
    }

    const speed = Math.sqrt((G * centralBody.mass) / distance);

    // Velocity should be perpendicular to the distance vector.
    // For a simple orbit in the XY plane, we can rotate the distance vector by 90 degrees.
    const velocity = new THREE.Vector3(-distanceVector.y, distanceVector.x, 0).normalize().multiplyScalar(speed);

    return velocity;
}
