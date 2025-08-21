export class Ring {
    outerRadius: number;
    innerRadius: number;
    texture: string;

    constructor(texture: string, outerRadius: number, innerRadius: number) {
        this.texture = texture;
        this.outerRadius = outerRadius;
        this.innerRadius = innerRadius;
    }
}