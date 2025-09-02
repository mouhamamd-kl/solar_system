const PLANET_SCALE = Math.pow(10, 6);  
const AU = 1.496 * Math.pow(10, 11);
const DISTANCE_SCALE = AU / 300;  // distances are shrunk by a factor of 1 AU to 300 pixels
const MOON_FAC = 12;
const SUN_SCALE = 1.2 * Math.pow(10, 7);

export const Scaling = {
    SUN_SCALE,
    PLANET_SCALE,
    DISTANCE_SCALE,
    MOON_FAC
};
