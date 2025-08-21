import * as THREE from 'three';
export class Moon {
    texture?: string;
    size?: number;
    bump?: string;
    mesh!: THREE.Mesh | THREE.Group;
    orbitSpeed: number;
    orbitRadius: number;
    modelPath?: string;
    scale?: number;

    constructor(
        orbitSpeed: number,
        orbitRadius: number,
        texture?: string,
        size?: number,
        bump?: string,
        modelPath?: string,
        scale?: number
    ) {
        this.orbitSpeed = orbitSpeed;
        this.orbitRadius = orbitRadius;
        this.texture = texture;
        this.size = size;
        this.bump = bump;
        this.modelPath = modelPath;
        this.scale = scale;
    }
}