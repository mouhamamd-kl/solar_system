// import * as THREE from 'three'
// import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
// import GUI from 'lil-gui'
// import getStarfield from './getStarField'
// import { physics } from './constants';
// import { PlanetFactory } from './planets/planetFactory';
// import { planets } from './planets/planets';
// import { scales, toAU } from './scaling';

// /**
//  * Base
//  */
// // Debug
// const gui = new GUI()
// const ScaleMode = {
//     RealDistance: 'real distance scale',
//     RealSize: 'real size scale',
//     Appeal: 'appeal scale',
//     RealBoth: 'real scale both size and distance'
// } as const;

// const selected = {
//     value: ScaleMode.Appeal
// };

// gui.add(selected, 'value', Object.values(ScaleMode)).name('Scale');

// // Canvas
// const canvas = document.querySelector('canvas.webgl') as HTMLCanvasElement;

// // Scene
// const scene = new THREE.Scene()

// const planetFactory = new PlanetFactory(scene);

// const planetGroups: { [key: string]: THREE.Group } = {};

// for (const planet of planets) {
//     planetGroups[planet.name] = await planetFactory.createPlanet(planet);
// }

// const sunGroup = planetGroups['sun'];

// function animate() {
//     for (const planetName in planetGroups) {
//         planetGroups[planetName].rotation.y += 0.001;
//     }
// }

// const stars = getStarfield({ numStars: 2000 });
// scene.add(stars);

// const pointLight = new THREE.PointLight(0xffffff, 1, 1000);
// pointLight.position.set(0, 0, 0);
// scene.add(pointLight);

// const ambientLight = new THREE.AmbientLight(0xffffff, 0.1);
// scene.add(ambientLight);

// const hemisphereLight = new THREE.HemisphereLight(0xffffff, 0x000000, 0.5);
// scene.add(hemisphereLight);


// // if (selected.value === ScaleMode.) {

// // } if (selected.value === ScaleMode.RealDistance) {
// //     distanceScale = 1;
// // } if (selected.value === ScaleMode.RealSize) {

// // }

// // const sunScale = ((physics.sunRadius / physics.earthRadius) * scales.planetScale);
// // planetGroups.moon.position.set(toAU(physics.distanceSunToMoon) + sunScale, 0, 0);
// // planetGroups.earth.position.set((toAU(physics.distanceSunToEarth)) + sunScale, 0, 0);
// // planetGroups.mercury.position.set(toAU(physics.distanceSunToMercury) + sunScale, 0, 0);
// // planetGroups.venus.position.set(toAU(physics.distanceSunToVenus) + sunScale, 0, 0);
// // planetGroups.mars.position.set(toAU(physics.distanceSunToMars) + sunScale, 0, 0);
// // planetGroups.jupiter.position.set(toAU(physics.distanceSunToJupiter) + sunScale, 0, 0);
// // planetGroups.saturn.position.set(toAU(physics.distanceSunToSaturn) + sunScale, 0, 0);
// // planetGroups.uranus.position.set(toAU(physics.distanceSunToUranus) + sunScale, 0, 0);
// // planetGroups.neptune.position.set(toAU(physics.distanceSunToNeptune) + sunScale, 0, 0);

// // Arrow Helper for Earth
// const dir = new THREE.Vector3();
// dir.subVectors(planetGroups.earth.position, sunGroup.position).normalize();
// const origin = sunGroup.position;
// const length = planetGroups.earth.position.distanceTo(sunGroup.position);
// const hex = 0xffff00;
// const arrowHelper = new THREE.ArrowHelper(dir, origin, length, hex);
// scene.add(arrowHelper);

// function sunAnimate() {
//     sunGroup.rotation.y += 0.0023;
// }


// // HemisphereLight (sky color, ground color, intensity)
// // const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444);
// // scene.add(hemiLight); // Add hemiLight, not ambientLight



// /**
//  * Sizes
//  */
// const sizes = {
//     width: window.innerWidth,
//     height: window.innerHeight
// }

// window.addEventListener('resize', () => {
//     // Update sizes
//     sizes.width = window.innerWidth
//     sizes.height = window.innerHeight

//     // Update camera
//     camera.aspect = sizes.width / sizes.height
//     camera.updateProjectionMatrix()

//     // Update renderer
//     renderer.setSize(sizes.width, sizes.height)
//     renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
// })

// /**
//  * Camera
//  */
// // Base camera
// const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100000)
// camera.position.set(2, 2, 2)
// scene.add(camera)

// // Controls
// const controls = new OrbitControls(camera, canvas)
// controls.target.set(0, 0.75, 0)
// controls.enableDamping = true

// const appealSizes: { [key: string]: number } = {
//     sun: 697 / 40, // 17.425
//     mercury: 2.4,
//     venus: 6.1,
//     earth: 6.4,
//     mars: 3.4,
//     jupiter: 69 / 4, // 17.25
//     saturn: 58 / 4, // 14.5
//     uranus: 25 / 4, // 6.25
//     neptune: 24 / 4, // 6
//     pluto: 1,
//     moon: 1.6
// };

// const appealDistances: { [key: string]: number } = {
//     mercury: 40,
//     venus: 65,
//     earth: 90,
//     mars: 115,
//     jupiter: 200,
//     saturn: 270,
//     uranus: 320,
//     neptune: 340,
//     pluto: 350
// };

// /**
//  * Renderer
//  */
// const renderer = new THREE.WebGLRenderer({
//     canvas: canvas, antialias: true,
// })
// // THREE.ColorManagement.enabled = true;
// renderer.toneMapping = THREE.ACESFilmicToneMapping;
// renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
// renderer.shadowMap.enabled = true
// renderer.shadowMap.type = THREE.PCFSoftShadowMap
// renderer.setSize(sizes.width, sizes.height)
// renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

// /**
//  * Animate
//  */
// const clock = new THREE.Clock()
// let previousTime = 0

// const tick = () => {
//     const elapsedTime = clock.getElapsedTime()
//     const deltaTime = elapsedTime - previousTime
//     previousTime = elapsedTime

//     // Update controls
//     controls.update()

//     // Render
//     renderer.render(scene, camera)
//     animate()
//     sunAnimate()


// // In your main tick function, position and rotate properly
// if (selected.value === ScaleMode.Appeal) {
//     for (const planetName in planetGroups) {

//         // Position the planet system (orbit container)
//         if (appealDistances[planetName]) {
//             planetGroups[planetName].position.set(appealDistances[planetName], 0, 0);
//         }

//         // Scale the planet group (the actual planet)
//         if (appealSizes[planetName]) {
//             planetGroups[planetName].scale.setScalar(appealSizes[planetName]);
//         }

//     }

//     // // Handle moon separately - parent it to Earth
//     // if (planetGroups.moon && planetGroups.earth) {
//     //     // Remove moon from scene and add it to Earth's planetGroup
//     //     scene.remove(planetGroups.moon.planetSystem);
//     //     planetGroups.earth.planetGroup.add(planetGroups.moon.planetSystem);

//     //     // Position moon relative to Earth
//     //     planetGroups.moon.planetSystem.position.set(moonOrbitRadius, 0, 0);
//     //     planetGroups.moon.planetGroup.scale.setScalar(appealSizes.moon);
//     // }
// } else {
//     const sunScale = ((physics.sunRadius / physics.earthRadius) * scales.planetScale);
//     planetGroups.moon.position.set(toAU(physics.distanceSunToMoon) + sunScale, 0, 0);
//     planetGroups.earth.position.set((toAU(physics.distanceSunToEarth)) + sunScale, 0, 0);
//     planetGroups.mercury.position.set(toAU(physics.distanceSunToMercury) + sunScale, 0, 0);
//     planetGroups.venus.position.set(toAU(physics.distanceSunToVenus) + sunScale, 0, 0);
//     planetGroups.mars.position.set(toAU(physics.distanceSunToMars) + sunScale, 0, 0);
//     planetGroups.jupiter.position.set(toAU(physics.distanceSunToJupiter) + sunScale, 0, 0);
//     planetGroups.saturn.position.set(toAU(physics.distanceSunToSaturn) + sunScale, 0, 0);
//     planetGroups.uranus.position.set(toAU(physics.distanceSunToUranus) + sunScale, 0, 0);
//     planetGroups.neptune.position.set(toAU(physics.distanceSunToNeptune) + sunScale, 0, 0);
// }

//     console.log(selected.value);

//     // Call tick again on the next frame
//     window.requestAnimationFrame(tick)
// }

// tick()
