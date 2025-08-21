import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import * as THREE from 'three';

export function loadObject(path: string, position: number, scale: number, callback: (model: THREE.Group) => void, scene: THREE.Scene) {
    const loader = new GLTFLoader();

    loader.load(path, function (gltf) {
        const obj = gltf.scene;
        obj.position.set(position, 0, 0);
        obj.scale.set(scale, scale, scale);
        scene.add(obj);
        if (callback) {
            callback(obj);
        }
    }, undefined, function (error) {
        console.error('An error happened', error);
    });
}