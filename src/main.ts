import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import GUI from 'lil-gui'
import { loadEarthTextures, loadSunTextures } from './helpers2'
import { getFresnelMat } from './getFresnelMat'
import getStarfield from './getStarField'
import { physics } from './constants'
import { sceneScale } from './scaling'
/**
 * Base
 */
// Debug


// Canvas
const canvas = document.querySelector('canvas.webgl') as HTMLCanvasElement;

// Scene
const scene = new THREE.Scene()

/**
 * Materials
 */

const textures = await loadEarthTextures(); // If using async/await
const earthGroup = new THREE.Group();
earthGroup.rotation.z = -23.4 * Math.PI / 180;
scene.add(earthGroup);
const detail = 12;
const geometry = new THREE.IcosahedronGeometry(1, detail);
const earthMaterial = new THREE.MeshStandardMaterial({
    map: textures.color,

})
const earthMesh = new THREE.Mesh(
    geometry,
    earthMaterial
);
earthGroup.add(earthMesh);


const lightMat = new THREE.MeshBasicMaterial({
    // color: 0x00ff00,
    // transparent: true, 
    map: textures.emissive,
    blending: THREE.AdditiveBlending
});
const lightMesh = new THREE.Mesh(geometry, lightMat);
earthGroup.add(lightMesh);

const cloudMat = new THREE.MeshStandardMaterial({
    map: textures.clouds,
    blending: THREE.AdditiveBlending
})
const cloudMesh = new THREE.Mesh(geometry, cloudMat);
cloudMesh.scale.setScalar(1.003)
earthGroup.add(cloudMesh);

const transCloudMat = new THREE.MeshStandardMaterial({
    map: textures.cloudsTrans,
    blending: THREE.AdditiveBlending
})
const transCloudMesh = new THREE.Mesh(geometry, transCloudMat);
earthGroup.add(transCloudMesh);

const fresnelMat = getFresnelMat();
const glowMesh = new THREE.Mesh(geometry, fresnelMat);
glowMesh.scale.setScalar(1.01);
earthGroup.add(glowMesh);
function animate() {
    // earthMesh.rotation.x += 0.001;
    lightMesh.rotation.y += 0.002;
    cloudMesh.rotation.y += 0.0023;
    transCloudMesh.rotation.y += 0.0023;
    earthMesh.rotation.y += 0.002;
}


const stars = getStarfield({ numStars: 2000 });
scene.add(stars);

const sunLight = new THREE.DirectionalLight(0xffffff);
sunLight.position.set(-2, 0.5, 1.5);
scene.add(sunLight);



const sunTextures = await loadSunTextures(); // If using async/await
const sunGroup = new THREE.Group();
sunGroup.position.set(0, 0, 0);
scene.add(sunGroup);
const sunDetail = 12;
const sunGeometry = new THREE.IcosahedronGeometry(1, sunDetail);
const sunMaterial = new THREE.MeshStandardMaterial({
    map: sunTextures.color,

})
const sunMesh = new THREE.Mesh(
    sunGeometry,
    sunMaterial
);
sunMesh.scale.setScalar(2);
sunGroup.add(sunMesh);
const sunFresnelMat = getFresnelMat({ rimHex: 0xff8524, facingHex: 0xf5d642 });
const sunGlowMesh = new THREE.Mesh(sunGeometry, sunFresnelMat);
sunGlowMesh.scale.setScalar(2.02);
sunGroup.add(sunGlowMesh);

earthGroup.position.set(5, 0, 0);
function sunAnimate() {
    // earthMesh.rotation.x += 0.001;
    sunGlowMesh.rotation.y += 0.002;
    sunMesh.rotation.y += 0.0023;
}

/**
 * Models
 */


/**
 * Floor
 */


/**
 * Lights
 */
// HemisphereLight (sky color, ground color, intensity)
// const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444);
// scene.add(hemiLight); // Add hemiLight, not ambientLight



/**
 * Sizes
 */
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

window.addEventListener('resize', () => {
    // Update sizes
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    // Update camera
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    // Update renderer
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

/**
 * Camera
 */
// Base camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.set(2, 2, 2)
scene.add(camera)

// Controls
const controls = new OrbitControls(camera, canvas)
controls.target.set(0, 0.75, 0)
controls.enableDamping = true

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
    canvas: canvas, antialias: true,
})
// THREE.ColorManagement.enabled = true;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
renderer.shadowMap.enabled = true
renderer.shadowMap.type = THREE.PCFSoftShadowMap
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

/**
 * Animate
 */
const clock = new THREE.Clock()
let previousTime = 0

const tick = () => {
    const elapsedTime = clock.getElapsedTime()
    const deltaTime = elapsedTime - previousTime
    previousTime = elapsedTime

    // Update controls
    controls.update()

    // Render
    renderer.render(scene, camera)
    animate()
    sunAnimate()
    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

tick()
