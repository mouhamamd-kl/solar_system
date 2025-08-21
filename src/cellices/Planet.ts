import * as THREE from 'three';
import { loadObject } from '../util/loadObject';
import type { Moon } from './Moon';
import type { Ring } from './Ring';
export class Planet {
    name: string;
    planet: THREE.Mesh;
    planet3d: THREE.Object3D;
    moons: Moon[];
    planetSystem: THREE.Group;
    Atmosphere: THREE.Mesh | null;
    Ring: THREE.Mesh | null;

    constructor(planetName: string, size: number, position: number, tilt: number, texture: THREE.Material | string, bump: string | null, ring: Ring | null, atmosphere: string | null, moons: Moon[] | null, scene: THREE.Scene) {
        const loadTexture = new THREE.TextureLoader();

        this.name = planetName;
        this.moons = moons || [];
        this.Atmosphere = null;
        this.Ring = null;
        let material;
        if (texture instanceof THREE.Material) {
            material = texture;
        }
        else if (bump) {
            material = new THREE.MeshPhongMaterial({
                map: loadTexture.load(texture),
                bumpMap: loadTexture.load(bump),
                bumpScale: 0.7
            });
        }
        else {
            material = new THREE.MeshPhongMaterial({
                map: loadTexture.load(texture)
            });
        }

        const geometry = new THREE.SphereGeometry(size, 32, 20);
        this.planet = new THREE.Mesh(geometry, material);
        this.planet3d = new THREE.Object3D;
        this.planetSystem = new THREE.Group();
        this.planetSystem.add(this.planet);
        this.planet.position.x = position;
        this.planet.rotation.z = tilt * Math.PI / 180;

        // add orbit path
        const orbitPath = new THREE.EllipseCurve(
            0, 0,            // ax, aY
            position, position, // xRadius, yRadius
            0, 2 * Math.PI,   // aStartAngle, aEndAngle
            false,            // aClockwise
            0                 // aRotation
        );

        const pathPoints = orbitPath.getPoints(100);
        const orbitGeometry = new THREE.BufferGeometry().setFromPoints(pathPoints);
        const orbitMaterial = new THREE.LineBasicMaterial({ color: 0xFFFFFF, transparent: true, opacity: 0.03 });
        const orbit = new THREE.LineLoop(orbitGeometry, orbitMaterial);
        orbit.rotation.x = Math.PI / 2;
        this.planetSystem.add(orbit);

        //add ring
        if (ring) {
            const RingGeo = new THREE.RingGeometry(ring.innerRadius, ring.outerRadius, 30);
            const RingMat = new THREE.MeshStandardMaterial({
                map: loadTexture.load(ring.texture),
                side: THREE.DoubleSide
            });
            this.Ring = new THREE.Mesh(RingGeo, RingMat);
            this.planetSystem.add(this.Ring);
            this.Ring.position.x = position;
            this.Ring.rotation.x = -0.5 * Math.PI;
            this.Ring.rotation.y = -tilt * Math.PI / 180;
        }

        //add atmosphere
        if (atmosphere) {
            const atmosphereGeom = new THREE.SphereGeometry(size + 0.1, 32, 20);
            const atmosphereMaterial = new THREE.MeshPhongMaterial({
                map: loadTexture.load(atmosphere),
                transparent: true,
                opacity: 0.4,
                depthTest: true,
                depthWrite: false
            })
            this.Atmosphere = new THREE.Mesh(atmosphereGeom, atmosphereMaterial)

            this.Atmosphere.rotation.z = 0.41;
            this.planet.add(this.Atmosphere);
        }

        //add moons
        if (moons) {
            moons.forEach(moon => {
                if (moon.modelPath) {
                    loadObject(moon.modelPath, 0, moon.scale || 1, (loadedModel) => {
                        moon.mesh = loadedModel;
                        this.planetSystem.add(moon.mesh);
                        moon.mesh.traverse(function (child: any) {
                            if (child.isMesh) {
                                child.castShadow = true;
                                child.receiveShadow = true;
                            }
                        });
                    }, scene);
                } else {
                    let moonMaterial;

                    if (moon.bump && moon.texture) {
                        moonMaterial = new THREE.MeshStandardMaterial({
                            map: loadTexture.load(moon.texture),
                            bumpMap: loadTexture.load(moon.bump),
                            bumpScale: 0.5
                        });
                    } else if (moon.texture) {
                        moonMaterial = new THREE.MeshStandardMaterial({
                            map: loadTexture.load(moon.texture)
                        });
                    }
                    const moonGeometry = new THREE.SphereGeometry(moon.size, 32, 20);
                    const moonMesh = new THREE.Mesh(moonGeometry, moonMaterial);
                    const moonOrbitDistance = size * 1.5;
                    moonMesh.position.set(moonOrbitDistance, 0, 0);
                    this.planetSystem.add(moonMesh);
                    moon.mesh = moonMesh;
                }
            });
        }
        //add planet system to planet3d object and to the scene
        this.planet3d.add(this.planetSystem);
        scene.add(this.planet3d);
    }
}
