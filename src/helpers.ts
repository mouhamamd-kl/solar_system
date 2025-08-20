export const SIZES = {
    width: window.innerWidth,
    height: window.innerHeight,
    aspectRatio: window.innerWidth / window.innerHeight
};

export function processValue(value: number): number {
    return value / 100;
}
