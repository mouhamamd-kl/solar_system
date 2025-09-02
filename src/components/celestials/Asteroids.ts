import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import * as THREE from 'three';

export function loadAsteroids(path: string, numberOfAsteroids: number, minOrbitRadius: number, maxOrbitRadius: number, scene: THREE.Scene, asteroids: THREE.Object3D[]) {
    const loader = new GLTFLoader();
    loader.load(path, function (gltf) {
        gltf.scene.traverse(function (child: THREE.Object3D) {
            if ((child as THREE.Mesh).isMesh) {
                for (let i = 0; i < numberOfAsteroids / 12; i++) { // Divide by 12 because there are 12 asteroids in the pack
                    const asteroid = child.clone();
                    const orbitRadius = THREE.MathUtils.randFloat(minOrbitRadius, maxOrbitRadius);
                    const angle = Math.random() * Math.PI * 2;
                    const x = orbitRadius * Math.cos(angle);
                    const y = 0;
                    const z = orbitRadius * Math.sin(angle);
                    (child as THREE.Mesh).receiveShadow = true;
                    asteroid.position.set(x, y, z);
                    asteroid.scale.setScalar(THREE.MathUtils.randFloat(0.8, 1.2));
                    scene.add(asteroid);
                    asteroids.push(asteroid);
                }
            }
        });
    }, undefined, function (error) {
        console.error('An error happened', error);
    });
}