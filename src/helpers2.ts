// helpers.js
import * as THREE from 'three';
import { earthTextures, starTextures, sunTextures } from './constants.js';
const loadingManager = new THREE.LoadingManager()
loadingManager.onStart = () => {
    console.log("starting");
}
loadingManager.onProgress = () => {
    console.log("progress");

}
loadingManager.onLoad = () => {
    console.log("loading");

}
loadingManager.onError = (e) => {
    console.log(e);
    console.log("error");

}

const textureLoader = new THREE.TextureLoader(loadingManager);

export async function loadEarthTextures() {
    return {
        color: textureLoader.load(earthTextures.color),
        bump: textureLoader.load(earthTextures.bump),
        specular: textureLoader.load(earthTextures.specular),
        emissive: textureLoader.load(earthTextures.emissive),
        clouds: textureLoader.load(earthTextures.clouds),
        cloudsTrans: textureLoader.load(earthTextures.cloudsTrans)
    };
}

export async function loadSunTextures() {
    return {
        color: textureLoader.load(sunTextures.color),
        // bump: textureLoader.load(earthTextures.bump),
        // specular: textureLoader.load(earthTextures.specular),
        // emissive: textureLoader.load(earthTextures.emissive),
        // clouds: textureLoader.load(earthTextures.clouds),
        // cloudsTrans: textureLoader.load(earthTextures.cloudsTrans)
    };
}

export function loadStarTextures() {
    return {
        color: textureLoader.load(starTextures.color)
    }
}
