import * as THREE from 'three';
import { backGroundTexturesPaths, earthTexturesPaths, jupiterMoonsPaths, jupiterTexturesPaths, marsTexturesPaths, mercuryTexturesPaths, moonTexturesPaths, neptuneTexturesPaths, saturnTexturesPaths, starTexturesPaths, sunTexturesPaths, uranusTexturesPaths, venusTexturesPaths } from './solarSystemFilesPaths';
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

export function loadBackGroundTextures() {
    return Object.values(backGroundTexturesPaths);
}

export async function loadEarthTextures() {
    return {
        earthTexture: textureLoader.load(earthTexturesPaths.earthTexture),
        earthNightTexture: textureLoader.load(earthTexturesPaths.earthNightTexture),
        earthAtmosphere: textureLoader.load(earthTexturesPaths.earthAtmosphere),

        // color: textureLoader.load(earthTextures.color),
        // bump: textureLoader.load(earthTextures.bump),
        // specular: textureLoader.load(earthTextures.specular),
        // emissive: textureLoader.load(earthTextures.emissive),
        // clouds: textureLoader.load(earthTextures.clouds),
        // cloudsTrans: textureLoader.load(earthTextures.cloudsTrans)
    };
}

export async function loadSunTextures() {
    return {
        color: textureLoader.load(sunTexturesPaths.color),
        // bump: textureLoader.load(earthTextures.bump),
        // specular: textureLoader.load(earthTextures.specular),
        // emissive: textureLoader.load(earthTextures.emissive),
        // clouds: textureLoader.load(earthTextures.clouds),
        // cloudsTrans: textureLoader.load(earthTextures.cloudsTrans)
    };
}

export function loadStarTextures() {
    return {
        color: textureLoader.load(starTexturesPaths.color)
    }
}

export async function loadMercuryTextures() {
    return {
        color: textureLoader.load(mercuryTexturesPaths.mercuryTexture),
    };
}

export async function loadVenusTextures() {
    return {
        surface: textureLoader.load(venusTexturesPaths.venusTexture),
        atmosphere: textureLoader.load(venusTexturesPaths.venusAtmosphere),
    };
}

export async function loadMarsTextures() {
    return {
        color: textureLoader.load(marsTexturesPaths.marsTexture),
    };
}

export async function loadJupiterTextures() {
    return {
        color: textureLoader.load(jupiterTexturesPaths.jupiterTexture),
    };
}

export async function JupiterMoonsTextures() {
    return {
        ioTexture: textureLoader.load(jupiterMoonsPaths.ioTexture),
        europaTexture: textureLoader.load(jupiterMoonsPaths.europaTexture),
        ganymedeTexture: textureLoader.load(jupiterMoonsPaths.ganymedeTexture),
        callistoTexture: textureLoader.load(jupiterMoonsPaths.callistoTexture),
    };
}


export async function loadSaturnTextures() {
    return {
        color: textureLoader.load(saturnTexturesPaths.saturnTexture),
    };
}

export async function loadUranusTextures() {
    return {
        color: textureLoader.load(uranusTexturesPaths.uranusTexture),
    };
}

export async function loadNeptuneTextures() {
    return {
        color: textureLoader.load(neptuneTexturesPaths.neptuneTexture),
    };
}

export async function loadMoonTextures() {
    return {
        earthMoonTexture: textureLoader.load(moonTexturesPaths.earthMoonTexture),
        earthMoonBump: textureLoader.load(moonTexturesPaths.earthMoonBump),
    };
}
