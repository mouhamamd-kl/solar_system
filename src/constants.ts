// constants.js
export const texturesPath = '../static/textures/';
const earthPath = 'earth/';
const sunPath = 'sun/';
const starPath = 'stars/';
export const earthTextures = {
    color: texturesPath + earthPath + '00_earthmap4k.jpg',
    bump: texturesPath + earthPath + '01_earthbump1k.jpg',
    specular: texturesPath + earthPath + '02_earthspec1k.jpg',
    emissive: texturesPath + earthPath + '03_earthlights4k.jpg',
    clouds: texturesPath + earthPath + '06_earthhiresclouds4K.jpg',
    cloudsTrans: texturesPath + earthPath + '05_earthcloudmaptrans.jpg'
};

export const sunTextures = {
    color: texturesPath + sunPath + '00_sunmap4k.jpg',
    // bump: texturesPath + earthPath + '01_earthbump1k.jpg',
};

export const starTextures = {
    color: texturesPath + starPath + 'circle.png'
}

export const physics = {
    sunRadius: 696340, // km
    earthRadius: 6371, // km
    distanceSunToEarth: 149600000, // km, 1 AU
}
