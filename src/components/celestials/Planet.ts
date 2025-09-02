import * as THREE from 'three';
import { loadObject } from '../../utils/loadObject';
import { calculateAngularVelocity, calculateOrbitPath } from '../../core/pys';
import { staticData } from '../../data/solarSystemData';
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
    mass: number;
    radius: number;
    initalVelocity: THREE.Vector3;
    currentVelocity: THREE.Vector3;
    realPosition: THREE.Vector3;
    angularVelocity: number;
    currentRotationY: number;

    // For the pre-calculated, "perfect" orbit
    idealOrbitLine: THREE.LineLoop;

    // For the dynamic, "real" trajectory
    realTrajectoryLine: THREE.LineLoop;
    trajectoryPoints: THREE.Vector3[] = [];
    maxTrajectoryPoints: number = 1000;

    constructor(planetName: string, size: number, mass: number, realDistanceInMeters: number, tilt: number, texture: THREE.Material | string, bump: string | null, ring: Ring | null, atmosphere: string | null, moons: Moon[] | null, scene: THREE.Scene, initalVelocity: THREE.Vector3, currentVelocity: THREE.Vector3, radius: number) {
        const loadTexture = new THREE.TextureLoader();
        this.mass = mass;
        this.name = planetName;
        this.realPosition = new THREE.Vector3(realDistanceInMeters, 0, 0);
        this.moons = moons || [];
        this.Atmosphere = null;
        this.Ring = null;
        this.currentRotationY = 0; // Initial rotation
        const rotationalPeriod = staticData.rotationalPeriods[this.name.toLowerCase() as keyof typeof staticData.rotationalPeriods];
        this.angularVelocity = calculateAngularVelocity(rotationalPeriod);

        this.radius = radius;
        this.initalVelocity = initalVelocity;
        this.currentVelocity = initalVelocity;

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
        const scenePosition = this.realPosition.clone().divideScalar(100000);
        this.planet.position.copy(scenePosition);
        this.planet.rotation.z = tilt * Math.PI / 180;

        // --- 1. CREATE THE IDEAL ORBIT (PRE-CALCULATED) ---
        const orbitalPeriod = staticData.orbitalPeriods[this.name.toLowerCase() as keyof typeof staticData.orbitalPeriods];
        const idealPathPoints = calculateOrbitPath(
            this.mass,
            this.realPosition,
            this.currentVelocity,
            orbitalPeriod
        );
        const idealOrbitGeometry = new THREE.BufferGeometry().setFromPoints(idealPathPoints);
        // Use a distinct color, like blue, for the ideal path
        const idealOrbitMaterial = new THREE.LineBasicMaterial({ color: 0x0000ff, transparent: true, opacity: 0.4 });
        this.idealOrbitLine = new THREE.LineLoop(idealOrbitGeometry, idealOrbitMaterial);
        this.planetSystem.add(this.idealOrbitLine);


        // --- 2. CREATE THE REAL TRAJECTORY (DYNAMIC) ---

        // Create an array of empty points with the maximum size
        const initialPoints = new Array(this.maxTrajectoryPoints).fill(new THREE.Vector3());
        
        // Create the geometry with this pre-allocated array
        const realTrajectoryGeometry = new THREE.BufferGeometry().setFromPoints(initialPoints);

        // Tell Three.js that this buffer will be updated frequently
        realTrajectoryGeometry.setDrawRange(0, 0); // Initially, draw 0 points

        const realTrajectoryMaterial = new THREE.LineBasicMaterial({ color: 0x00ff00, transparent: true, opacity: 0.7 });
        this.realTrajectoryLine = new THREE.LineLoop(realTrajectoryGeometry, realTrajectoryMaterial);
        this.planetSystem.add(this.realTrajectoryLine);

        //add ring
        if (ring) {
            const RingGeo = new THREE.RingGeometry(ring.innerRadius, ring.outerRadius, 30);
            const RingMat = new THREE.MeshStandardMaterial({
                map: loadTexture.load(ring.texture),
                side: THREE.DoubleSide
            });
            this.Ring = new THREE.Mesh(RingGeo, RingMat);
            this.planetSystem.add(this.Ring);
            this.Ring.position.x = scenePosition.x;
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
