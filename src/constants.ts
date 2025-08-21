// constants.js
export const texturesPath = '../static/textures/';
const earthPath = 'earth/';
const sunPath = 'sun/';
const starPath = 'stars/';
const mercuryPath = 'mercury/';
const venusPath = 'venus/';
const marsPath = 'mars/';
const jupiterPath = 'jupiter/';
const saturnPath = 'saturn/';
const uranusPath = 'uranus/';
const neptunePath = 'neptune/';
const moonPath = 'moon/';
const backgroundPath = 'background/';

export const backGroundTexturesPaths = {
    bgTexture1: texturesPath + backgroundPath + 'bg_1.jpg',
    bgTexture2: texturesPath + backgroundPath + 'bg_2.jpg',
    bgTexture3: texturesPath + backgroundPath + 'bg_3.jpg',
    bgTexture4: texturesPath + backgroundPath + 'bg_4.jpg',
};

export const earthTexturesPaths = {
    earthTexture: texturesPath + earthPath + 'earth_daymap.jpg',
    earthNightTexture: texturesPath + earthPath + 'earth_nightmap.jpg',
    earthAtmosphere: texturesPath + earthPath + 'earth_atmosphere.jpg',


    // color: texturesPath + earthPath + 'diffuse_4k.jpg',
    // bump: texturesPath + earthPath + 'bump_1k.jpg',
    // specular: texturesPath + earthPath + 'specular_1k.jpg',
    // emissive: texturesPath + earthPath + 'emissive_4k.jpg',
    // clouds: texturesPath + earthPath + 'clouds_4k.jpg',
    // cloudsTrans: texturesPath + earthPath + 'clouds_alpha.jpg'
};

export const moonTexturesPaths = {
    earthMoonTexture: texturesPath + moonPath + 'moonmap.jpg',
    earthMoonBump: texturesPath + moonPath + 'moonbump.jpg',
};


export const sunTexturesPaths = {
    color: texturesPath + sunPath + 'diffuse_4k.jpg',
};

export const mercuryTexturesPaths = {
    color: texturesPath + mercuryPath + 'diffuse_8k.jpg',
};

export const venusTexturesPaths = {
    surface: texturesPath + venusPath + 'surface_8k.jpg',
    atmosphere: texturesPath + venusPath + 'atmosphere_4k.jpg',
};

export const marsTexturesPaths = {
    color: texturesPath + marsPath + 'diffuse_8k.jpg',
};

export const marsMoonsTexturesPaths = {
    deimos: texturesPath + marsPath + 'deimos.glb',
    phobos: texturesPath + marsPath + 'phobos.glb'
}

export const jupiterTexturesPaths = {
    color: texturesPath + jupiterPath + 'diffuse_8k.jpg',
};

export const jupiterMoonsPaths = {
    ioTexture: texturesPath + jupiterPath + 'jupiterIo.jpg',
    europaTexture: texturesPath + jupiterPath + 'jupiterEuropa.jpg',
    ganymedeTexture: texturesPath + jupiterPath + 'jupiterGanymede.jpg',
    callistoTexture: texturesPath + jupiterPath + 'jupiterCallisto.jpg',
}

export const saturnTexturesPaths = {
    color: texturesPath + saturnPath + 'diffuse_8k.jpg',
};

export const uranusTexturesPaths = {
    color: texturesPath + uranusPath + 'diffuse_4k.jpg',
};

export const neptuneTexturesPaths = {
    color: texturesPath + neptunePath + 'diffuse_2k.jpg',
};


export const starTexturesPaths = {
    color: texturesPath + starPath + 'circle.png'
}

export const physics = {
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
    moonRadius: 1737, // km
    distanceSunToEarth: 149600000, // km, 1 AU
    distanceSunToMercury: 57900000, // km
    distanceSunToVenus: 108200000, // km
    distanceSunToMars: 227900000, // km
    distanceSunToJupiter: 778600000, // km
    distanceSunToSaturn: 1433500000, // km
    distanceSunToUranus: 2872500000, // km
    distanceSunToNeptune: 4495100000, // km
    distanceSunToMoon: 152503397,
    distanceEarthToMoon: 384.400, // km
}
