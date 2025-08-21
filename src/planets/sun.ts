// import * as THREE from 'three';
// import { getFresnelMat } from '../getFresnelMat';
// import { physics } from '../constants';
// import { loadSunTextures } from '../helpers2';
// import { scales } from '../scaling';

// const detail = 12;

// export async function createSun(scene: THREE.Scene) {
//     const sunTextures = await loadSunTextures();
//     const sunGroup = new THREE.Group();
//     sunGroup.position.set(0, 0, 0);
//     const sunGeometry = new THREE.IcosahedronGeometry(1, detail);
//     const sunMaterial = new THREE.MeshStandardMaterial({
//         map: sunTextures.color,
//         emissive: 0xffffff,
//         emissiveMap: sunTextures.color,
//     });
//     const sunMesh = new THREE.Mesh(sunGeometry, sunMaterial);
//     const sunScale = ((physics.sunRadius / physics.earthRadius) * scales.planetScale);
//     sunMesh.scale.setScalar(sunScale);
//     sunGroup.add(sunMesh);

//     const sunFresnelMat = getFresnelMat({ rimHex: 0xff8524, facingHex: 0xf5d642 });
//     const sunGlowMesh = new THREE.Mesh(sunGeometry, sunFresnelMat);
//     sunGlowMesh.scale.setScalar(sunScale * 1.01);
//     sunGroup.add(sunGlowMesh);

//     scene.add(sunGroup);
//     return sunGroup;
// }
