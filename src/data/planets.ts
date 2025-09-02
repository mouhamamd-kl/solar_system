import { PlanetData } from "./planetData";

export const planetDatas: { [key: string]: PlanetData } = {
    'Sun': new PlanetData('Sun', '696,340 km', '0°', '25-35 Earth days', 'N/A', '0 km', '8 planets + dwarf planets', 'The star at the center of our solar system, providing light and energy to all planets.'),
    'Mercury': new PlanetData('Mercury', '2,439.7 km', '0.034°', '58.6 Earth days', '88 Earth days', '57.9 million km', '0', 'The smallest planet in our solar system and nearest to the Sun.'),
    'Venus': new PlanetData('Venus', '6,051.8 km', '177.4°', '243 Earth days', '225 Earth days', '108.2 million km', '0', 'Second planet from the Sun, known for its extreme temperatures and thick atmosphere.'),
    'Earth': new PlanetData('Earth', '6,371 km', '23.5°', '24 hours', '365 days', '150 million km', '1 (Moon)', 'Third planet from the Sun and the only known planet to harbor life.'),
    'Mars': new PlanetData('Mars', '3,389.5 km', '25.19°', '1.03 Earth days', '687 Earth days', '227.9 million km', '2 (Phobos and Deimos)', 'Known as the Red Planet, famous for its reddish appearance and potential for human colonization.'),
    'Jupiter': new PlanetData('Jupiter', '69,911 km', '3.13°', '9.9 hours', '12 Earth years', '778.5 million km', '95 known moons (Ganymede, Callisto, Europa, Io are the 4 largest)', 'The largest planet in our solar system, known for its Great Red Spot.'),
    'Saturn': new PlanetData('Saturn', '58,232 km', '26.73°', '10.7 hours', '29.5 Earth years', '1.4 billion km', '146 known moons', 'Distinguished by its extensive ring system, the second-largest planet in our solar system.'),
    'Uranus': new PlanetData('Uranus', '25,362 km', '97.77°', '17.2 hours', '84 Earth years', '2.9 billion km', '27 known moons', 'Known for its unique sideways rotation and pale blue color.'),
    'Neptune': new PlanetData('Neptune', '24,622 km', '28.32°', '16.1 hours', '165 Earth years', '4.5 billion km', '14 known moons', 'The most distant planet from the Sun in our solar system, known for its deep blue color.'),
    'Pluto': new PlanetData('Pluto', '1,188.3 km', '122.53°', '6.4 Earth days', '248 Earth years', '5.9 billion km', '5 (Charon, Styx, Nix, Kerberos, Hydra)', 'Originally classified as the ninth planet, Pluto is now considered a dwarf planet.')
};
