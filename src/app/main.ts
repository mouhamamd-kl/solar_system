import * as THREE from 'three';
import GUI from 'lil-gui'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { OutlinePass } from 'three/addons/postprocessing/OutlinePass.js';
import { Ring } from '../components/celestials/Ring';
import { Planet } from '../components/celestials/Planet';
import { PlanetData } from '../data/planetData';
import { planetDatas } from '../data/planets';
import { loadAsteroids } from '../components/celestials/Asteroids';
import { settings } from '../utils/interactiveSettings';
import { earthMoon, jupiterMoons, marsMoons } from '../data/moons';
import { createEarthMaterial } from '../components/materials/planetsMaterials';
import { jupiterTexturesPaths, marsTexturesPaths, mercuryTexturesPaths, neptuneTexturesPaths, plutoTexturesPaths, saturnTexturesPaths, sunTexturesPaths, uranusTexturesPaths, venusTexturesPaths } from '../utils/solarSystemFilesPaths.ts';
import { earthTexturesPaths } from '../utils/solarSystemFilesPaths';
import { staticData, initialVelocities, G } from '../data/solarSystemData.ts';
import { Scaling } from '../data/constants.ts';
import { updateAllVelocity, updateRealPosition } from '../core/pys.ts';
import { sizeMercury, sizeVenus, sizeEarth, sizeMars, sizeJupiter, sizeSaturn, sizeUranus, sizeNeptune, sizePluto, mercuryPerihelion, venusPerihelion, earthPerihelion, marsPerihelion, jupiterPerihelion, saturnPerihelion, uranusPerihelion, neptunePerihelion, plutoPerihelion } from '../config/planetCalculations.ts';
import getStarfield from '../utils/getStarField.ts';

// ******  SETUP  ******
console.log("Create the scene");
const scene = new THREE.Scene();

console.log("Create a perspective projection camera");
var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 10000000000);
camera.position.set(-175, 115, 5);

console.log("Create the renderer");
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);
renderer.toneMapping = THREE.ACESFilmicToneMapping;

console.log("Create an orbit control");
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.75;
controls.screenSpacePanning = false;

console.log("Set up texture loader");
const cubeTextureLoader = new THREE.CubeTextureLoader();
const loadTexture = new THREE.TextureLoader();

// ******  POSTPROCESSING setup ******
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));

// ******  OUTLINE PASS  ******
const outlinePass = new OutlinePass(new THREE.Vector2(window.innerWidth, window.innerHeight), scene, camera);
outlinePass.edgeStrength = 3;
outlinePass.edgeGlow = 1;
outlinePass.visibleEdgeColor.set(0xffffff);
outlinePass.hiddenEdgeColor.set(0x190a05);
composer.addPass(outlinePass);

// ******  BLOOM PASS  ******
const bloomPass = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 1, 0.4, 0.85);
bloomPass.threshold = 1;
bloomPass.radius = 0.9;
composer.addPass(bloomPass);

// ****** AMBIENT LIGHT ******
console.log("Add the ambient light");
var lightAmbient = new THREE.AmbientLight(0x222222, 6);
scene.add(lightAmbient);

const directionalLight = new THREE.DirectionalLight(0xffffff, 2);
directionalLight.position.set(1, 1, 1);
scene.add(directionalLight);

const hemisphereLight = new THREE.HemisphereLight(0xffffbb, 0x080820, 4);
scene.add(hemisphereLight);

// ******  Star background  ******
scene.add(getStarfield({ numStars: 2000 }));

// ******  CONTROLS  ******
const gui = new GUI({ autoPlace: true });
const customContainer = document.getElementById('gui-container');
if (customContainer) {
  customContainer.appendChild(gui.domElement);
}

// mouse movement
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

function onMouseMove(event: MouseEvent) {
  event.preventDefault();
  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = - (event.clientY / window.innerHeight) * 2 + 1;
}

// ******  SELECT PLANET  ******
let selectedPlanet: null | Planet = null;
let isMovingTowardsPlanet = false;
let targetCameraPosition = new THREE.Vector3();
let offset: number;

function onDocumentMouseDown(event: MouseEvent) {
  event.preventDefault();

  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = - (event.clientY / window.innerHeight) * 2 + 1;

  raycaster.setFromCamera(mouse, camera);
  var intersects = raycaster.intersectObjects(raycastTargets);

  if (intersects.length > 0) {
    const clickedObject = intersects[0].object as THREE.Mesh;
    selectedPlanet = identifyPlanet(clickedObject);
    if (selectedPlanet) {
      closeInfoNoZoomOut();

      settings.accelerationOrbit = 0; // Stop orbital movement

      // Update camera to look at the selected planet
      const planetPosition = new THREE.Vector3();
      selectedPlanet.planet.getWorldPosition(planetPosition);
      controls.target.copy(planetPosition);
      camera.lookAt(planetPosition); // Orient the camera towards the planet

      targetCameraPosition.copy(planetPosition).add(camera.position.clone().sub(planetPosition).normalize().multiplyScalar(offset));
      isMovingTowardsPlanet = true;
    }
  }
}

function identifyPlanet(clickedObject: THREE.Mesh) {
  // Logic to identify which planet was clicked based on the clicked object, different offset for camera distance
  if (clickedObject.material === mercury.planet.material) {
    offset = 10;
    return mercury;
  } else if (venus.Atmosphere && clickedObject.material === venus.Atmosphere.material) {
    offset = 25;
    return venus;
  } else if (earth.Atmosphere && clickedObject.material === earth.Atmosphere.material) {
    offset = 25;
    return earth;
  } else if (clickedObject.material === mars.planet.material) {
    offset = 15;
    return mars;
  } else if (clickedObject.material === jupiter.planet.material) {
    offset = 50;
    return jupiter;
  } else if (clickedObject.material === saturn.planet.material) {
    offset = 50;
    return saturn;
  } else if (clickedObject.material === uranus.planet.material) {
    offset = 25;
    return uranus;
  } else if (clickedObject.material === neptune.planet.material) {
    offset = 20;
    return neptune;
  } else if (clickedObject.material === pluto.planet.material) {
    offset = 10;
    return pluto;
  }

  return null;
}

// ******  SHOW PLANET INFO AFTER SELECTION  ******
function showPlanetInfo(planet: PlanetData) {
  var info = document.getElementById('planetInfo')!;
  var name = document.getElementById('planetName')!;
  var details = document.getElementById('planetDetails')!;

  name.innerText = planet.name;
  details.innerText = `Radius: ${planet.radius}\nTilt: ${planet.tilt}\nRotation: ${planet.rotation}\nOrbit: ${planet.orbit}\nDistance: ${planet.distance}\nMoons: ${planet.moons}\nInfo: ${planet.info}`;

  info.style.display = 'block';
}
let isZoomingOut = false;
let zoomOutTargetPosition = new THREE.Vector3(-175, 115, 5);
// close 'x' button function
declare global {
  interface Window {
    closeInfo: () => void;
  }
}
function closeInfo() {
  var info = document.getElementById('planetInfo')!;
  info.style.display = 'none';
  settings.accelerationOrbit = 1;
  isZoomingOut = true;
  controls.target.set(0, 0, 0);
}
window.closeInfo = closeInfo;
// close info when clicking another planet
function closeInfoNoZoomOut() {
  var info = document.getElementById('planetInfo')!;
  info.style.display = 'none';
  settings.accelerationOrbit = 1;
}
// ******  SUN  ******
let sunMat;

const sunRadiusInMeters = staticData.sunRadius * 1000;
const sunSize = (sunRadiusInMeters / Scaling.SUN_SCALE) * 1.5;

const sunGeom = new THREE.SphereGeometry(sunSize, 32, 20);
sunMat = new THREE.MeshStandardMaterial({
  emissive: 0xFFF88F,
  emissiveMap: loadTexture.load(sunTexturesPaths.color),
  emissiveIntensity: settings.sunIntensity
});
const sun = new Planet('Sun', sunSize, staticData.masses.sun, 0, 0, sunMat, null, null, null, null, scene, new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0, 0), staticData.sunRadius);

//point light in the sun
const pointLight = new THREE.PointLight(0xFDFFD3, 1200, 400, 1.4);
scene.add(pointLight);
// ******  ASTEROIDS  ******
const asteroids: THREE.Object3D[] = [];
// Earth day/night effect shader material
const earthMaterial = createEarthMaterial(sun.planet);
// ******  PLANET CREATIONS  ******

//the old code
//const SCALE_FACTOR = 0.0000001; // Example: 1 unit in Three.js = 10,000,000 km
//const SIZE_SCALE_FACTOR = 0.001; // Example: 1 unit in Three.js = 1000 km
//the new implementation
//the old code
//const distanceEarth = physics.distanceSunToEarth * SCALE_FACTOR;
//console.log(distanceEarth+":distance");
//the new implementation

const mercury = new Planet('Mercury', sizeMercury, staticData.masses.mercury, mercuryPerihelion, 0, mercuryTexturesPaths.mercuryTexture, mercuryTexturesPaths.mercuryBump, null, null, null, scene, initialVelocities.mercury, initialVelocities.mercury, staticData.mercuryRadius);
const venus = new Planet('Venus', sizeVenus, staticData.masses.venus, venusPerihelion, 3, venusTexturesPaths.venusTexture, venusTexturesPaths.venusBump, null, venusTexturesPaths.venusAtmosphere, null, scene, initialVelocities.venus, initialVelocities.venus, staticData.venusRadius);
const earth = new Planet('Earth', sizeEarth, staticData.masses.earth, earthPerihelion, 23, earthMaterial, null, null, earthTexturesPaths.earthAtmosphere, null, scene, initialVelocities.earth, initialVelocities.earth, staticData.earthRadius);
const mars = new Planet('Mars', sizeMars, staticData.masses.mars, marsPerihelion, 25, marsTexturesPaths.marsTexture, marsTexturesPaths.marsBump, null, null, null, scene, initialVelocities.mars, initialVelocities.mars, staticData.marsRadius);
const jupiter = new Planet('Jupiter', sizeJupiter, staticData.masses.jupiter, jupiterPerihelion, 3, jupiterTexturesPaths.jupiterTexture, null, null, null, null, scene, initialVelocities.jupiter, initialVelocities.jupiter, staticData.jupiterRadius);
const saturn = new Planet('Saturn', sizeSaturn, staticData.masses.saturn, saturnPerihelion, 26, saturnTexturesPaths.saturnTexture, null, null, null, null, scene, initialVelocities.saturn, initialVelocities.saturn, staticData.saturnRadius);
const uranus = new Planet('Uranus', sizeUranus, staticData.masses.uranus, uranusPerihelion, 82, uranusTexturesPaths.uranusTexture, null, null, null, null, scene, initialVelocities.uranus, initialVelocities.uranus, staticData.uranusRadius);
const neptune = new Planet('Neptune', sizeNeptune, staticData.masses.neptune, neptunePerihelion, 28, neptuneTexturesPaths.neptuneTexture, null, null, null, null, scene, initialVelocities.neptune, initialVelocities.neptune, staticData.neptuneRadius);
const pluto = new Planet('Pluto', sizePluto, staticData.masses.pluto, plutoPerihelion, 57, plutoTexturesPaths.plutoTexture, null, null, null, null, scene, initialVelocities.pluto, initialVelocities.pluto, staticData.plutoRadius);

const planets = [sun, mercury, venus, earth, mars, jupiter, saturn, uranus, neptune, pluto];

// ******  SPACETIME PLANE SETUP  ******

// This will hold the data for each gravitational source (sun and planets)
const gravitySources: any[] = [];

// Add the sun to the sources
gravitySources.push({
  position: sun.planet.position, // This is the visual position
  mass: staticData.masses.sun,
  radius: sunSize // This is the visual radius
});

// Add all the planets to the sources
planets.forEach(p => {
  gravitySources.push({
    position: p.planet.position,
    mass: p.mass,
    radius: (p.planet.geometry as THREE.SphereGeometry).parameters.radius
  });
});
const plutoScaledDistance = (staticData.distanceSunToPluto * 1000) / Scaling.DISTANCE_SCALE;
const planeSize = plutoScaledDistance * 2.2;

// Create a large plane geometry
const planeSegments = 800; // More segments = smoother curve
const gpl2 = new THREE.PlaneGeometry(planeSize, planeSize, planeSegments, planeSegments);
gpl2.rotateX(Math.PI * -0.5);
console.log(pluto.planet.position.x);
// Create the material with a custom shader
const mpl2 = new THREE.PointsMaterial({
  size: 0.2, // Adjust point size as needed
  color: 0x5555ff, // A nice blue for spacetime
});

(mpl2 as any).onBeforeCompile = (shader: any) => {
  // Pass the array of sources to the shader
  shader.uniforms.gravitySources = { value: gravitySources };
  shader.uniforms.sourceCount = { value: gravitySources.length };

  // --- ADD THE MISSING UNIFORMS HERE ---
  shader.uniforms.G = { value: G };
  shader.uniforms.c = { value: 299792458.0 };
  shader.uniforms.DISTANCE_SCALE = { value: Scaling.DISTANCE_SCALE };
  shader.uniforms.dentScale = { value: 5e-8 }; // Start with a small value

  // Modify the vertex shader
  shader.vertexShader = `
            // Define a struct to hold our data
            struct GravitySource {
                vec3 position;
                float mass;
                float radius;
            };

            // The array of sources
            uniform GravitySource gravitySources[${gravitySources.length}];
            uniform int sourceCount;

            // Function to calculate the dent from a single source
            float getGravityWell(vec3 p, vec3 sourcePos, float sourceMass) {
                float dist_m = length(p.xz - sourcePos.xz) * DISTANCE_SCALE;
                float rs = (2.0 * G * sourceMass) / (c * c);
                if (dist_m <= rs) { return 0.0; }
                float displacement = 2.0 * sqrt(rs * (dist_m - rs));
                return displacement;
            }

            ${shader.vertexShader}
        `.replace(
    `#include <begin_vertex>`,
    `#include <begin_vertex>

            float totalWell = 0.0;
            for (int i = 0; i < sourceCount; i++) {
                // --- FIX #1: Use the correct argument (mass) ---
                totalWell += getGravityWell(transformed, gravitySources[i].position, gravitySources[i].mass);
            }

            // --- FIX #2: Use the correct variable and assignment ---
            transformed.y -= totalWell * dentScale;
            `
  );
};

const spacetimePlane3D = new THREE.Points(gpl2, mpl2);
scene.add(spacetimePlane3D);

// Create a large plane geometry
const gpl = new THREE.PlaneGeometry(planeSize, planeSize, planeSegments, planeSegments);
gpl.rotateX(Math.PI * -0.5);
console.log(pluto.planet.position.x);
// Create the material with a custom shader
const mpl = new THREE.PointsMaterial({
  size: 0.2, // Adjust point size as needed
  color: 0x5555ff, // A nice blue for spacetime
});

mpl.onBeforeCompile = (shader) => {
  // Pass the array of sources to the shader
  shader.uniforms.gravitySources = { value: gravitySources };
  shader.uniforms.sourceCount = { value: gravitySources.length };

  // Modify the vertex shader
  shader.vertexShader = `
            // Define a struct to hold our data
            struct GravitySource {
                vec3 position;
                float mass;
                float radius;
            };

            // The array of sources
            uniform GravitySource gravitySources[${gravitySources.length}];
            uniform int sourceCount;

            // Function to calculate the dent from a single source
            float getGravityWell(vec3 p, vec3 sourcePos, float sourceRadius) {
                float dist = length(p.xz - sourcePos.xz);
                float well = 0.0;
                if (dist < sourceRadius) {
                    // Make a smooth curve inside the radius
                    well = -sourceRadius * (1.0 - cos((dist / sourceRadius) * 1.5707)); // Quarter-sine wave
                } else {
                    // Decay outside the radius
                    well = -sourceRadius * sourceRadius / (dist + 0.001);
                }
                return well;
            }

            ${shader.vertexShader}
        `.replace(
    `#include <begin_vertex>`,
    `#include <begin_vertex>

            // Calculate the combined effect of all gravity wells
            float totalWell = 0.0;
            for (int i = 0; i < sourceCount; i++) {
                // We use the mass to scale the effect, a simple log makes it look good
                float effectScale = log(gravitySources[i].mass) * 0.05;
                totalWell += getGravityWell(transformed, gravitySources[i].position, gravitySources[i].radius) * effectScale;
            }

            transformed.y = totalWell;
            `
  );
};

const spacetimePlane = new THREE.Points(gpl, mpl);
scene.add(spacetimePlane);

// Array of planets and atmospheres for raycasting
const raycastTargets = [
  mercury.planet, venus.planet, venus.Atmosphere, earth.planet, earth.Atmosphere,
  mars.planet, jupiter.planet, saturn.planet, uranus.planet, neptune.planet, pluto.planet
].filter(Boolean) as THREE.Object3D[];

// ******  SHADOWS  ******
renderer.shadowMap.enabled = true;
pointLight.castShadow = true;

//properties for the point light
pointLight.shadow.mapSize.width = 1024;
pointLight.shadow.mapSize.height = 1024;
pointLight.shadow.camera.near = 10;
pointLight.shadow.camera.far = 20;

//casting and receiving shadows
earth.planet.castShadow = true;
earth.planet.receiveShadow = true;
if (earth.Atmosphere) {
  earth.Atmosphere.castShadow = true;
  earth.Atmosphere.receiveShadow = true;
}
// earth.moons.forEach(moon => {
//   moon.mesh.castShadow = true;
//   moon.mesh.receiveShadow = true;
// });
mercury.planet.castShadow = true;
mercury.planet.receiveShadow = true;
venus.planet.castShadow = true;
venus.planet.receiveShadow = true;
if (venus.Atmosphere) {
  venus.Atmosphere.receiveShadow = true;
}
mars.planet.castShadow = true;
mars.planet.receiveShadow = true;
jupiter.planet.castShadow = true;
jupiter.planet.receiveShadow = true;
// jupiter.moons.forEach(moon => {
//   moon.mesh.castShadow = true;
//   moon.mesh.receiveShadow = true;
// });
saturn.planet.castShadow = true;
saturn.planet.receiveShadow = true;
if (saturn.Ring) {
  saturn.Ring.receiveShadow = true;
}
uranus.planet.receiveShadow = true;
neptune.planet.receiveShadow = true;
pluto.planet.receiveShadow = true;


const clock = new THREE.Clock();
let simulatedTime = 0;
let lastUpdateTime = 0;
let SIMULATION_SPEED = 400; // Default speed
const PHYSICS_TIME_STEP = 3600 * 2;

const simulationOptions = {
  speed: SIMULATION_SPEED,
  resetView: () => {
    closeInfo();
    isZoomingOut = true;
    zoomOutTargetPosition.set(-175, 115, 5);
    controls.target.set(0, 0, 0);
    settings.accelerationOrbit = 1;
  },
  toggleOrbits: () => {
    settings.accelerationOrbit = settings.accelerationOrbit === 0 ? 1 : 0;
  },
  showSpacetimeGrid: true,
  showSpacetimePlane: true
};

gui.add(simulationOptions, 'speed', 1, 10000).name('Simulation Speed').onChange((value: number) => {
  SIMULATION_SPEED = value;
});
gui.add(simulationOptions, 'resetView').name('Reset View');
gui.add(simulationOptions, 'toggleOrbits').name('Toggle Orbits');
gui.add(simulationOptions, 'showSpacetimeGrid').name('Show Spacetime Grid').onChange((value: boolean) => {
    spacetimePlane3D.visible = value;
});
gui.add(simulationOptions, 'showSpacetimePlane').name('Show Spacetime Plane').onChange((value: boolean) => {
    spacetimePlane.visible = value;
});

// --- NEW NAVIGATION GUI SETUP ---

// 1. Create a new folder for navigation
const navigationFolder = gui.addFolder('Navigate To Planet');

// 2. Create an empty object to hold the functions for our buttons
const navigationActions: { [key: string]: () => void } = {};

// 3. Loop through all the celestial bodies to create a button for each
planets.forEach(planet => {
    // For each planet, add a new property to our actions object.
    // The property is a function that calls navigateToPlanet with that planet's name.
    navigationActions[planet.name] = () => {
        navigateToPlanet(planet.name);
    };
    // Add a button to the folder. The button's label is the planet's name,
    // and clicking it will trigger the function we just created.
    navigationFolder.add(navigationActions, planet.name);
});

// Optional: You can have the folder closed by default to keep the UI clean
navigationFolder.close();

const planetPositions: { [key: string]: THREE.Vector3[] } = {};
planets.forEach(p => planetPositions[p.name] = []);

let keplerVisualizationObjects: THREE.Mesh[] = [];

function visualizeKepler(planet: Planet) {
  // Clear previous visualization
  keplerVisualizationObjects.forEach(obj => scene.remove(obj));
  keplerVisualizationObjects = [];

  const positions = planetPositions[planet.name];
  const timeInterval = 10; // Number of steps to show the swept area

  if (positions.length < staticData.orbitalPeriods[planet.name.toLowerCase() as keyof typeof staticData.orbitalPeriods] / 2) {
    console.warn(`Not enough data for ${planet.name}. Let the simulation run for at least half an orbit.`);
    return;
  }

  // Find perihelion (closest) and aphelion (farthest) points
  let perihelionIndex = 0;
  let aphelionIndex = 0;
  let minDistanceSq = Infinity;
  let maxDistanceSq = -Infinity;

  for (let i = 0; i < positions.length; i++) {
    const distanceSq = positions[i].lengthSq();
    if (distanceSq < minDistanceSq) {
      minDistanceSq = distanceSq;
      perihelionIndex = i;
    }
    if (distanceSq > maxDistanceSq) {
      maxDistanceSq = distanceSq;
      aphelionIndex = i;
    }
  }

  if (perihelionIndex + timeInterval >= positions.length || aphelionIndex + timeInterval >= positions.length) {
    console.warn(`Not enough subsequent data points for ${planet.name} to draw the second triangle area. Let the simulation run longer.`);
    return;
  }

  // Define the points for the triangles
  const sunPosition = new THREE.Vector3(0, 0, 0);
  const p1 = positions[perihelionIndex].clone().divideScalar(Scaling.DISTANCE_SCALE);
  const p2 = positions[perihelionIndex + timeInterval].clone().divideScalar(Scaling.DISTANCE_SCALE);
  const a1 = positions[aphelionIndex].clone().divideScalar(Scaling.DISTANCE_SCALE);
  const a2 = positions[aphelionIndex + timeInterval].clone().divideScalar(Scaling.DISTANCE_SCALE);

  // Create geometries
  const perihelionGeo = new THREE.BufferGeometry().setFromPoints([sunPosition, p1, p2]);
  const aphelionGeo = new THREE.BufferGeometry().setFromPoints([sunPosition, a1, a2]);

  // Create and add meshes to the scene
  const material = new THREE.MeshBasicMaterial({ color: 0x00ff00, side: THREE.DoubleSide, transparent: true, opacity: 0.5 });
  const perihelionMesh = new THREE.Mesh(perihelionGeo, material);
  const aphelionMesh = new THREE.Mesh(aphelionGeo, material);

  scene.add(perihelionMesh);
  scene.add(aphelionMesh);

  keplerVisualizationObjects.push(perihelionMesh, aphelionMesh);
}

planets.forEach(planet => {
  const folder = gui.addFolder(planet.name);
  folder.add({ visualize: () => visualizeKepler(planet) }, 'visualize').name("Kepler's Law");
  folder.add(planet, 'mass', planet.mass / 1e6, planet.mass * 1e6).name('Mass');

  // Add toggles for the orbit lines
  folder.add(planet.idealOrbitLine, 'visible').name('Show Ideal Orbit');
  folder.add(planet.realTrajectoryLine, 'visible').name('Show Real Trajectory');
});

// In main.ts, replace your entire animate function with this one.

function animate() {
    // --- 1. TIME CALCULATION (Runs once per frame) ---
    const deltaTime = clock.getDelta();
    const steps = Math.floor(deltaTime * SIMULATION_SPEED);

    // --- 2. PHYSICS LOOP (Runs many times per frame) ---
    // This loop calculates the new "real" positions of the planets.
    // It does NOT touch any visual objects.
    for (let i = 0; i < steps; i++) {
        simulatedTime += PHYSICS_TIME_STEP;
        updateAllVelocity(planets, PHYSICS_TIME_STEP);
        updateRealPosition(planets, PHYSICS_TIME_STEP);
    }

    // --- 3. VISUAL UPDATE LOOP (Runs once per frame) ---
    // This loop takes the final, calculated real positions and updates the screen.
    for (const planet of planets) {
        // Update the planet's visual position
        const scenePosition = planet.realPosition.clone().divideScalar(Scaling.DISTANCE_SCALE);
        planet.planet.position.copy(scenePosition);

        // Update the planet's self-rotation
        planet.currentRotationY += planet.angularVelocity * deltaTime * SIMULATION_SPEED;
        planet.planet.rotation.y = planet.currentRotationY;

        // --- CORRECTED DYNAMIC TRAJECTORY LOGIC ---
        planet.trajectoryPoints.push(planet.planet.position.clone());

        if (planet.trajectoryPoints.length > planet.maxTrajectoryPoints) {
            planet.trajectoryPoints.shift();
        }

        // Get the underlying position attribute of the geometry
        const positions = planet.realTrajectoryLine.geometry.attributes.position;

        // Copy the points from your array into the geometry's buffer
        for (let i = 0; i < planet.trajectoryPoints.length; i++) {
            positions.setXYZ(i, planet.trajectoryPoints[i].x, planet.trajectoryPoints[i].y, planet.trajectoryPoints[i].z);
        }

        // Tell Three.js that the position data has changed
        positions.needsUpdate = true;

        // Update the draw range to the current number of valid points
        planet.realTrajectoryLine.geometry.setDrawRange(0, planet.trajectoryPoints.length);
    }

    // --- 4. DEBUGGING: Check the console for this message ---
    // It should print the number of points in Earth's trajectory.
    // If this number increases, the logic is working.
    if (earth.trajectoryPoints.length > 1) {
        console.log("Earth trajectory has points:", earth.trajectoryPoints.length);
    }


    // --- 5. RENDER THE SCENE (Runs once per frame) ---
    // (Your uniform updates and rendering code remain the same)
    if ((spacetimePlane3D.material as any).uniforms) {
        for (let i = 0; i < planets.length; i++) {
            (spacetimePlane3D.material as any).uniforms.gravitySources.value[i].position = planets[i].planet.position;
        }
    }

    renderer.render(scene, camera);
    controls.update();
    requestAnimationFrame(animate);
    composer.render();
}
loadAsteroids('/asteroids/asteroidPack.glb', 1000, 130, 160, scene, asteroids);
loadAsteroids('/asteroids/asteroidPack.glb', 3000, 352, 370, scene, asteroids);
animate();

window.addEventListener('mousemove', onMouseMove, false);
window.addEventListener('mousedown', onDocumentMouseDown, false);
window.addEventListener('resize', function () {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  composer.setSize(window.innerWidth, window.innerHeight);
});

// Setup planet navigation GUI
// setupPlanetNavigation();

// ******  PLANET NAVIGATION GUI  ******

function navigateToPlanet(planetName: string) {
  closeInfoNoZoomOut();
  settings.accelerationOrbit = 0; // Stop orbital movement

  let targetPlanet: Planet | null = null;
  let targetOffset = 20;

  // Find the target planet and set appropriate offset
  switch (planetName) {
    case 'Sun':
      targetPlanet = { planet: sun } as any;
      targetOffset = 30;
      break;
    case 'Mercury':
      targetPlanet = mercury;
      targetOffset = 10;
      break;
    case 'Venus':
      targetPlanet = venus;
      targetOffset = 25;
      break;
    case 'Earth':
      targetPlanet = earth;
      targetOffset = 25;
      break;
    case 'Mars':
      targetPlanet = mars;
      targetOffset = 15;
      break;
    case 'Jupiter':
      targetPlanet = jupiter;
      targetOffset = 50;
      break;
    case 'Saturn':
      targetPlanet = saturn;
      targetOffset = 50;
      break;
    case 'Uranus':
      targetPlanet = uranus;
      targetOffset = 25;
      break;
    case 'Neptune':
      targetPlanet = neptune;
      targetOffset = 20;
      break;
    case 'Pluto':
      targetPlanet = pluto;
      targetOffset = 10;
      break;
  }

  if (targetPlanet) {
    selectedPlanet = targetPlanet;

    // Update camera to look at the selected planet
    const planetPosition = new THREE.Vector3();
    targetPlanet.planet.getWorldPosition(planetPosition);
    controls.target.copy(planetPosition);
    camera.lookAt(planetPosition);

    // Calculate target camera position
    targetCameraPosition.copy(planetPosition).add(
      camera.position.clone().sub(planetPosition).normalize().multiplyScalar(targetOffset)
    );

    isMovingTowardsPlanet = true;

    // Show planet info if it's a planet (not the sun)
    if (planetName !== 'Sun' && planetDatas[planetName]) {
      showPlanetInfo(planetDatas[planetName]);
    }
  }
}
