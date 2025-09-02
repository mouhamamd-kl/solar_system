// import * as THREE from 'three';
// import GUI from 'lil-gui'
// import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
// import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
// import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
// import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
// import { OutlinePass } from 'three/addons/postprocessing/OutlinePass.js';


// import sunTexture from '../static/textures/images/sun.jpg';

// import mercuryTexture from '../static/textures/images/mercurymap.jpg';
// import mercuryBump from '../static/textures/images/mercurybump.jpg';

// import venusTexture from '../static/textures/images/venusmap.jpg';
// import venusBump from '../static/textures/images/venusmap.jpg';
// import venusAtmosphere from '../static/textures/images/venus_atmosphere.jpg';

// import marsTexture from '../static/textures/images/marsmap.jpg';
// import marsBump from '../static/textures/images/marsbump.jpg';

// import jupiterTexture from '../static/textures/images/jupiter.jpg';


// import saturnTexture from '../static/textures/images/saturnmap.jpg';
// import satRingTexture from '../static/textures/images/saturn_ring.png';

// import uranusTexture from '../static/textures/images/uranus.jpg';
// import uraRingTexture from '../static/textures/images/uranus_ring.png';

// import neptuneTexture from '../static/textures/images/neptune.jpg';

// import plutoTexture from '../static/textures/images/plutomap.jpg';

// import { loadBackGroundTextures, } from '../textureLoader';
// import { earthTexturesPaths, } from '../solarSystemFilesPaths';
// import { Ring } from '../cellices/Ring';
// import { Planet } from '../cellices/Planet';
// import { PlanetData } from '../util/planetData';
// import { planets } from '../util/planets';
// import { loadAsteroids } from '../cellices/asteroids';
// import { settings } from '../util/interactiveSettings';
// import { earthMoon, jupiterMoons, marsMoons } from '../cellices/moons';
// import { createEarthMaterial } from '../cellices/planetsMaterials';

// // ******  SETUP  ******
// console.log("Create the scene");
// const scene = new THREE.Scene();

// console.log("Create a perspective projection camera");
// var camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
// camera.position.set(-175, 115, 5);

// console.log("Create the renderer");
// const renderer = new THREE.WebGLRenderer();
// renderer.setSize(window.innerWidth, window.innerHeight);
// document.body.appendChild(renderer.domElement);
// renderer.toneMapping = THREE.ACESFilmicToneMapping;

// console.log("Create an orbit control");
// const controls = new OrbitControls(camera, renderer.domElement);
// controls.enableDamping = true;
// controls.dampingFactor = 0.75;
// controls.screenSpacePanning = false;

// console.log("Set up texture loader");
// const cubeTextureLoader = new THREE.CubeTextureLoader();
// const loadTexture = new THREE.TextureLoader();

// // ******  POSTPROCESSING setup ******
// const composer = new EffectComposer(renderer);
// composer.addPass(new RenderPass(scene, camera));

// // ******  OUTLINE PASS  ******
// const outlinePass = new OutlinePass(new THREE.Vector2(window.innerWidth, window.innerHeight), scene, camera);
// outlinePass.edgeStrength = 3;
// outlinePass.edgeGlow = 1;
// outlinePass.visibleEdgeColor.set(0xffffff);
// outlinePass.hiddenEdgeColor.set(0x190a05);
// composer.addPass(outlinePass);

// // ******  BLOOM PASS  ******
// const bloomPass = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 1, 0.4, 0.85);
// bloomPass.threshold = 1;
// bloomPass.radius = 0.9;
// composer.addPass(bloomPass);

// // ****** AMBIENT LIGHT ******
// console.log("Add the ambient light");
// var lightAmbient = new THREE.AmbientLight(0x222222, 6);
// scene.add(lightAmbient);

// // ******  Star background  ******
// const bgTextures = loadBackGroundTextures();
// scene.background = cubeTextureLoader.load(bgTextures);

// // ******  CONTROLS  ******
// const gui = new GUI({ autoPlace: false });
// const customContainer = document.getElementById('gui-container');
// if (customContainer) {
//   customContainer.appendChild(gui.domElement);
// }

// // mouse movement
// const raycaster = new THREE.Raycaster();
// const mouse = new THREE.Vector2();

// function onMouseMove(event: MouseEvent) {
//   event.preventDefault();
//   mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
//   mouse.y = - (event.clientY / window.innerHeight) * 2 + 1;
// }

// // ******  SELECT PLANET  ******
// let selectedPlanet: null | Planet = null;
// let isMovingTowardsPlanet = false;
// let targetCameraPosition = new THREE.Vector3();
// let offset: number;

// function onDocumentMouseDown(event: MouseEvent) {
//   event.preventDefault();

//   mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
//   mouse.y = - (event.clientY / window.innerHeight) * 2 + 1;

//   raycaster.setFromCamera(mouse, camera);
//   var intersects = raycaster.intersectObjects(raycastTargets);

//   if (intersects.length > 0) {
//     const clickedObject = intersects[0].object as THREE.Mesh;
//     selectedPlanet = identifyPlanet(clickedObject);
//     if (selectedPlanet) {
//       closeInfoNoZoomOut();

//       settings.accelerationOrbit = 0; // Stop orbital movement

//       // Update camera to look at the selected planet
//       const planetPosition = new THREE.Vector3();
//       selectedPlanet.planet.getWorldPosition(planetPosition);
//       controls.target.copy(planetPosition);
//       camera.lookAt(planetPosition); // Orient the camera towards the planet

//       targetCameraPosition.copy(planetPosition).add(camera.position.clone().sub(planetPosition).normalize().multiplyScalar(offset));
//       isMovingTowardsPlanet = true;
//     }
//   }
// }

// function identifyPlanet(clickedObject: THREE.Mesh) {
//   // Logic to identify which planet was clicked based on the clicked object, different offset for camera distance
//   if (clickedObject.material === mercury.planet.material) {
//     offset = 10;
//     return mercury;
//   } else if (venus.Atmosphere && clickedObject.material === venus.Atmosphere.material) {
//     offset = 25;
//     return venus;
//   } else if (earth.Atmosphere && clickedObject.material === earth.Atmosphere.material) {
//     offset = 25;
//     return earth;
//   } else if (clickedObject.material === mars.planet.material) {
//     offset = 15;
//     return mars;
//   } else if (clickedObject.material === jupiter.planet.material) {
//     offset = 50;
//     return jupiter;
//   } else if (clickedObject.material === saturn.planet.material) {
//     offset = 50;
//     return saturn;
//   } else if (clickedObject.material === uranus.planet.material) {
//     offset = 25;
//     return uranus;
//   } else if (clickedObject.material === neptune.planet.material) {
//     offset = 20;
//     return neptune;
//   } else if (clickedObject.material === pluto.planet.material) {
//     offset = 10;
//     return pluto;
//   }

//   return null;
// }

// // ******  SHOW PLANET INFO AFTER SELECTION  ******
// function showPlanetInfo(planet: PlanetData) {
//   var info = document.getElementById('planetInfo')!;
//   var name = document.getElementById('planetName')!;
//   var details = document.getElementById('planetDetails')!;

//   name.innerText = planet.name;
//   details.innerText = `Radius: ${planet.radius}\nTilt: ${planet.tilt}\nRotation: ${planet.rotation}\nOrbit: ${planet.orbit}\nDistance: ${planet.distance}\nMoons: ${planet.moons}\nInfo: ${planet.info}`;

//   info.style.display = 'block';
// }
// let isZoomingOut = false;
// let zoomOutTargetPosition = new THREE.Vector3(-175, 115, 5);
// // close 'x' button function
// declare global {
//   interface Window {
//     closeInfo: () => void;
//   }
// }
// function closeInfo() {
//   var info = document.getElementById('planetInfo')!;
//   info.style.display = 'none';
//   settings.accelerationOrbit = 1;
//   isZoomingOut = true;
//   controls.target.set(0, 0, 0);
// }
// window.closeInfo = closeInfo;
// // close info when clicking another planet
// function closeInfoNoZoomOut() {
//   var info = document.getElementById('planetInfo')!;
//   info.style.display = 'none';
//   settings.accelerationOrbit = 1;
// }
// // ******  SUN  ******
// let sunMat;

// const sunSize = 697 / 40; // 40 times smaller scale than earth
// const sunGeom = new THREE.SphereGeometry(sunSize, 32, 20);
// sunMat = new THREE.MeshStandardMaterial({
//   emissive: 0xFFF88F,
//   emissiveMap: loadTexture.load(sunTexture),
//   emissiveIntensity: settings.sunIntensity
// });
// const sun = new THREE.Mesh(sunGeom, sunMat);
// scene.add(sun);

// //point light in the sun
// const pointLight = new THREE.PointLight(0xFDFFD3, 1200, 400, 1.4);
// scene.add(pointLight);


// // ******  PLANET CREATION FUNCTION  ******







// // ******  LOADING OBJECTS METHOD  ******


// // ******  ASTEROIDS  ******
// const asteroids: THREE.Object3D[] = [];



// // Earth day/night effect shader material
// const earthMaterial = createEarthMaterial(sun);


// // ******  PLANET CREATIONS  ******
// const mercury = new Planet('Mercury', 2.4, 40, 0, mercuryTexture, mercuryBump, null, null, null, scene);
// const venus = new Planet('Venus', 6.1, 65, 3, venusTexture, venusBump, null, venusAtmosphere, null, scene);
// const earth = new Planet('Earth', 6.4, 90, 23, earthMaterial, null, null, earthTexturesPaths.earthAtmosphere, earthMoon, scene);
// const mars = new Planet('Mars', 3.4, 115, 25, marsTexture, marsBump, null, null, marsMoons, scene);

// const jupiter = new Planet('Jupiter', 69 / 4, 200, 3, jupiterTexture, null, null, null, jupiterMoons, scene);
// const saturn = new Planet('Saturn', 58 / 4, 270, 26, saturnTexture, null, new Ring(satRingTexture, 29, 18), null, null, scene);
// const uranus = new Planet('Uranus', 25 / 4, 320, 82, uranusTexture, null, new Ring(uraRingTexture, 8, 6), null, null, scene);
// const neptune = new Planet('Neptune', 24 / 4, 340, 28, neptuneTexture, null, null, null, null, scene);
// const pluto = new Planet('Pluto', 1, 350, 57, plutoTexture, null, null, null, null, scene);

// // Array of planets and atmospheres for raycasting
// const raycastTargets = [
//   mercury.planet, venus.planet, venus.Atmosphere, earth.planet, earth.Atmosphere,
//   mars.planet, jupiter.planet, saturn.planet, uranus.planet, neptune.planet, pluto.planet
// ].filter(Boolean) as THREE.Object3D[];

// // ******  SHADOWS  ******
// renderer.shadowMap.enabled = true;
// pointLight.castShadow = true;

// //properties for the point light
// pointLight.shadow.mapSize.width = 1024;
// pointLight.shadow.mapSize.height = 1024;
// pointLight.shadow.camera.near = 10;
// pointLight.shadow.camera.far = 20;

// //casting and receiving shadows
// earth.planet.castShadow = true;
// earth.planet.receiveShadow = true;
// if (earth.Atmosphere) {
//   earth.Atmosphere.castShadow = true;
//   earth.Atmosphere.receiveShadow = true;
// }
// earth.moons.forEach(moon => {
//   moon.mesh.castShadow = true;
//   moon.mesh.receiveShadow = true;
// });
// mercury.planet.castShadow = true;
// mercury.planet.receiveShadow = true;
// venus.planet.castShadow = true;
// venus.planet.receiveShadow = true;
// if (venus.Atmosphere) {
//   venus.Atmosphere.receiveShadow = true;
// }
// mars.planet.castShadow = true;
// mars.planet.receiveShadow = true;
// jupiter.planet.castShadow = true;
// jupiter.planet.receiveShadow = true;
// jupiter.moons.forEach(moon => {
//   moon.mesh.castShadow = true;
//   moon.mesh.receiveShadow = true;
// });
// saturn.planet.castShadow = true;
// saturn.planet.receiveShadow = true;
// if (saturn.Ring) {
//   saturn.Ring.receiveShadow = true;
// }
// uranus.planet.receiveShadow = true;
// neptune.planet.receiveShadow = true;
// pluto.planet.receiveShadow = true;




// function animate() {
//   const planets: Planet[] = [mercury, venus, earth, mars, jupiter, saturn, uranus, neptune, pluto];

//   planets.forEach(p => {
//     if (p.moons) {
//       p.moons.forEach(moon => {
//         if (moon.mesh) {
//           const time = performance.now();
//           const moonX = p.planet.position.x + moon.orbitRadius * Math.cos(time * moon.orbitSpeed);
//           const moonY = moon.orbitRadius * Math.sin(time * moon.orbitSpeed);
//           const moonZ = p.planet.position.z + moon.orbitRadius * Math.sin(time * moon.orbitSpeed);

//           moon.mesh.position.set(moonX, moonY, moonZ);
//           moon.mesh.rotateY(0.001);
//         }
//       });
//     }
//   });
//   //rotating planets around the sun and itself
//   sun.rotateY(0.001 * settings.acceleration);
//   mercury.planet.rotateY(0.001 * settings.acceleration);
//   mercury.planet3d.rotateY(0.004 * settings.accelerationOrbit);
//   venus.planet.rotateY(0.0005 * settings.acceleration)
//   if (venus.Atmosphere) {
//     venus.Atmosphere.rotateY(0.0005 * settings.acceleration);
//   }
//   venus.planet3d.rotateY(0.0006 * settings.accelerationOrbit);
//   earth.planet.rotateY(0.005 * settings.acceleration);
//   if (earth.Atmosphere) {
//     earth.Atmosphere.rotateY(0.001 * settings.acceleration);
//   }
//   earth.planet3d.rotateY(0.001 * settings.accelerationOrbit);
//   mars.planet.rotateY(0.01 * settings.acceleration);
//   mars.planet3d.rotateY(0.0007 * settings.accelerationOrbit);
//   jupiter.planet.rotateY(0.005 * settings.acceleration);
//   jupiter.planet3d.rotateY(0.0003 * settings.accelerationOrbit);
//   saturn.planet.rotateY(0.01 * settings.acceleration);
//   saturn.planet3d.rotateY(0.0002 * settings.accelerationOrbit);
//   uranus.planet.rotateY(0.005 * settings.acceleration);
//   uranus.planet3d.rotateY(0.0001 * settings.accelerationOrbit);
//   neptune.planet.rotateY(0.005 * settings.acceleration);
//   neptune.planet3d.rotateY(0.00008 * settings.accelerationOrbit);
//   pluto.planet.rotateY(0.001 * settings.acceleration)
//   pluto.planet3d.rotateY(0.00006 * settings.accelerationOrbit)

//   // Rotate asteroids
//   asteroids.forEach(asteroid => {
//     asteroid.rotation.y += 0.0001;
//     asteroid.position.x = asteroid.position.x * Math.cos(0.0001 * settings.accelerationOrbit) + asteroid.position.z * Math.sin(0.0001 * settings.accelerationOrbit);
//     asteroid.position.z = asteroid.position.z * Math.cos(0.0001 * settings.accelerationOrbit) - asteroid.position.x * Math.sin(0.0001 * settings.accelerationOrbit);
//   });

//   // ****** OUTLINES ON PLANETS ******
//   raycaster.setFromCamera(mouse, camera);

//   // Check for intersections
//   var intersects = raycaster.intersectObjects(raycastTargets);

//   // Reset all outlines
//   outlinePass.selectedObjects = [];

//   if (intersects.length > 0) {
//     const intersectedObject = intersects[0].object;

//     // If the intersected object is an atmosphere, find the corresponding planet
//     if (intersectedObject === earth.Atmosphere) {
//       outlinePass.selectedObjects = [earth.planet];
//     } else if (intersectedObject === venus.Atmosphere) {
//       outlinePass.selectedObjects = [venus.planet];
//     } else {
//       // For other planets, outline the intersected object itself
//       outlinePass.selectedObjects = [intersectedObject];
//     }
//   }
//   // ******  ZOOM IN/OUT  ******
//   if (isMovingTowardsPlanet) {
//     // Smoothly move the camera towards the target position
//     camera.position.lerp(targetCameraPosition, 0.03);

//     // Check if the camera is close to the target position
//     if (camera.position.distanceTo(targetCameraPosition) < 1) {
//       isMovingTowardsPlanet = false;
//       showPlanetInfo(planets[selectedPlanet!.name]);

//     }
//   } else if (isZoomingOut) {
//     camera.position.lerp(zoomOutTargetPosition, 0.05);

//     if (camera.position.distanceTo(zoomOutTargetPosition) < 1) {
//       isZoomingOut = false;
//     }
//   }

//   controls.update();
//   requestAnimationFrame(animate);
//   composer.render();
// }
// loadAsteroids('/asteroids/asteroidPack.glb', 1000, 130, 160, scene, asteroids);
// loadAsteroids('/asteroids/asteroidPack.glb', 3000, 352, 370, scene, asteroids);
// animate();

// window.addEventListener('mousemove', onMouseMove, false);
// window.addEventListener('mousedown', onDocumentMouseDown, false);
// window.addEventListener('resize', function () {
//   camera.aspect = window.innerWidth / window.innerHeight;
//   camera.updateProjectionMatrix();
//   renderer.setSize(window.innerWidth, window.innerHeight);
//   composer.setSize(window.innerWidth, window.innerHeight);
// });
