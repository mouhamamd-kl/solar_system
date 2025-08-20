import type { Ball } from "./ball";
import * as THREE from 'three';

// export function handleCollisions(balls: Ball[]) {
//     for (let i = 0; i < balls.length; i++) {
//         for (let j = i + 1; j < balls.length; j++) {
//             const ballA = balls[i];
//             const ballB = balls[j];
//             const diff = new THREE.Vector2().subVectors(ballB.position, ballA.position);
//             const distance = diff.length();

//             if (distance < ballA.radius + ballB.radius) {
//                 resolveCollision(ballA, ballB, diff, distance);
//             }
//         }
//     }
// }
// export function G() {
//     return 6.67430 * Math.pow(10, -11);
// }
// export function accelerated_motion(balls: Ball[]) {
//     for (let i = 0; i < balls.length; i++) {
//         for (let j = i + 1; j < balls.length; j++) {
//             const ballA = balls[i];
//             const ballB = balls[j];
//             let dx = ballA.position.x - ballB.position.x;
//             let dy = ballA.position.y - ballB.position.y;
//             let distance = Math.sqrt(dx * dx + dy * dy);
//             let directionX = dx / distance;
//             let directionY = dy / distance;

//             distance *= 1000;

//             let Gforce = (G() * ballA.mass * ballB.mass) / (distance * distance);
//             let acc1 = Gforce / ballA.mass;
//             let accX = acc1 * directionX;
//             let accY = acc1 * directionY;

//             ballA.accelerate(accX, accY);
//         }
//     }
// }

// export function resolveCollision(ballA: Ball, ballB: Ball, diff: THREE.Vector2, distance: number) {
//     // 1. Prevent overlap
//     const overlap = (ballA.radius + ballB.radius) - distance;
//     const normal = diff.normalize();
//     ballA.position.sub(normal.clone().multiplyScalar(overlap / 2));
//     ballB.position.add(normal.clone().multiplyScalar(overlap / 2));

//     // 2. Elastic collision response
//     const v1 = ballA.velocity;
//     const v2 = ballB.velocity;
//     const m1 = ballA.mass;
//     const m2 = ballB.mass;
//     const x1 = ballA.position;
//     const x2 = ballB.position;

//     const vDiff = new THREE.Vector2().subVectors(v1, v2);
//     const xDiff = new THREE.Vector2().subVectors(x1, x2);
//     const dotProduct = vDiff.dot(xDiff);
//     const scale = (2 * dotProduct) / ((m1 + m2) * xDiff.lengthSq());

//     const impulse = xDiff.clone().multiplyScalar(scale);

//     ballA.velocity.sub(impulse.clone().multiplyScalar(m2));
//     ballB.velocity.add(impulse.clone().multiplyScalar(m1));
// }