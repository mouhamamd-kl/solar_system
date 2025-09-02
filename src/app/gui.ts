import GUI from 'lil-gui';
import { Planet } from '../components/celestials/Planet';
import { Scaling } from '../data/constants';
import { staticData } from '../data/solarSystemData';

export const simulationOptions = {
    speed: 2500,
    resetView: () => {},
    toggleOrbits: () => {}
};

export function setupGUI(planets: Planet[], visualizeKepler: (planet: Planet) => void) {
    const gui = new GUI({ autoPlace: true });
    const customContainer = document.getElementById('gui-container');
    if (customContainer) {
        customContainer.appendChild(gui.domElement);
    }

    gui.add(simulationOptions, 'speed', 1, 10000).name('Simulation Speed');
    gui.add(simulationOptions, 'resetView').name('Reset View');
    gui.add(simulationOptions, 'toggleOrbits').name('Toggle Orbits');

    planets.forEach(planet => {
        const folder = gui.addFolder(planet.name);
        folder.add({ visualize: () => visualizeKepler(planet) }, 'visualize').name("Kepler's Law");
        folder.add(planet, 'mass', planet.mass / 1e6, planet.mass * 1e6).name('Mass');
    });
}
