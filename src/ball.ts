import * as THREE from 'three';

export class Ball {
    radius: number;
    mass: number;
    position: THREE.Vector2;
    velocity: THREE.Vector2;
    mesh: THREE.Mesh;

    constructor(x: number, y: number, radius: number, color: number | string,  mass: number) {
        this.radius = radius;
        this.mass = mass;
        this.position = new THREE.Vector2(x, y);
        this.velocity = new THREE.Vector2(0, 0);

        const geometry = new THREE.CircleGeometry(radius, 100);
        const material = new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide });
        this.mesh = new THREE.Mesh(geometry, material);
        this.mesh.position.set(this.position.x, this.position.y, 0);
    }

    accelerate(x: number, y: number) {
        this.velocity.x += x;
        this.velocity.y += y;
    }

    update() {
        this.position.add(this.velocity.clone().divideScalar(1000));
        this.mesh.position.set(this.position.x, this.position.y, 0);
    }
}
