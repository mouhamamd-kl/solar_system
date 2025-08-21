// import * as THREE from 'three';
// import { getFresnelMat } from '../getFresnelMat';
// import { physics } from '../constants';
// import { loadSunTextures } from '../helpers2';

// const detail = 12;

// export class PlanetFactory {
//     private scene: THREE.Scene;

//     constructor(scene: THREE.Scene) {
//         this.scene = scene;
//     }

//     async createPlanet(options: {
//         name: string,
//         radius: number,
//         textureLoader: () => Promise<any>,
//         fresnelParams: { rimHex: number, facingHex: number }
//     }) {
//         const { name, radius, textureLoader, fresnelParams } = options;
//         const textures = await textureLoader();
//         const group = new THREE.Group();
//         const geometry = new THREE.IcosahedronGeometry(1, detail);

//         const material = new THREE.MeshStandardMaterial({
//             map: textures.color || textures.surface,
//             emissive: 0xffffff,
//             emissiveMap: textures.color || textures.surface,
//         });
//         const mesh = new THREE.Mesh(geometry, material);
//         mesh.scale.setScalar(radius);
//         group.add(mesh);

//         if (textures.clouds) {
//             const cloudMat = new THREE.MeshStandardMaterial({
//                 map: textures.clouds,
//                 blending: THREE.AdditiveBlending
//             });
//             const cloudMesh = new THREE.Mesh(geometry, cloudMat);
//             cloudMesh.scale.setScalar(radius * 1.003);
//             group.add(cloudMesh);
//         }

//         if (textures.atmosphere) {
//             const atmosphereMat = new THREE.MeshStandardMaterial({
//                 map: textures.atmosphere,
//                 blending: THREE.AdditiveBlending
//             });
//             const atmosphereMesh = new THREE.Mesh(geometry, atmosphereMat);
//             atmosphereMesh.scale.setScalar(radius * 1.01);
//             group.add(atmosphereMesh);
//         }

//         const fresnelMat = getFresnelMat(fresnelParams);
//         const glowMesh = new THREE.Mesh(geometry, fresnelMat);
//         glowMesh.scale.setScalar(radius * 1.01);
//         group.add(glowMesh);

//         this.scene.add(group);
//         return group;
//     }

// }
