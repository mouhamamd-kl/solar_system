export class PlanetData {
    name: string;
    radius: string;
    tilt: string;
    rotation: string;
    orbit: string;
    distance: string;
    moons: string;
    info: string;
    constructor(name: string, radius: string, tilt: string, rotation: string, orbit: string, distance: string, moons: string, info: string) {
        this.name = name;
        this.radius = radius;
        this.tilt = tilt;
        this.rotation = rotation;
        this.orbit = orbit;
        this.distance = distance;
        this.moons = moons;
        this.info = info;
    }
}