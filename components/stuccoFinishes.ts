import * as THREE from "three";

export const stuccoMaterials = {
  traditional: { color: 0xe0c19d, roughness: 0.91, relief: 1.0 },
  acrylic: { color: 0xe9d0b9, roughness: 0.63, relief: 0.88 },
  synthetic: { color: 0xe4ddcb, roughness: 0.78, relief: 0.68 },
  cement: { color: 0xb6ada0, roughness: 0.98, relief: 1.18 },
};

const profiles = {
  smooth: { scale: 0.009, profile: (_x: number, _y: number, grain: number) => 0.46 + grain * 0.08 },
  sand: { scale: 0.043, profile: (_x: number, _y: number, grain: number) => grain },
  dash: { scale: 0.073, profile: (x: number, y: number, grain: number) => Math.max(grain * 0.34, Math.sin(x * 42 + Math.sin(y * 34) * 2) * Math.sin(y * 46)) },
  lace: { scale: 0.085, profile: (x: number, y: number, grain: number) => 0.3 + 0.46 * Math.min(1, Math.abs(Math.sin(x * 24 + Math.sin(y * 18) * 2) + Math.cos(y * 28))) + grain * 0.13 },
  "spanish-lace": { scale: 0.105, profile: (x: number, y: number, grain: number) => 0.27 + 0.61 * Math.max(0, Math.sin(x * 12 + Math.sin(y * 22) * 3) * Math.cos(y * 16)) + grain * 0.12 },
};

export function createStuccoFinishes() {
  return Object.fromEntries(Object.entries(profiles).map(([name, { scale, profile }]) => {
    const side = 128;
    const pixels = new Uint8Array(side * side);
    const color = new Uint8Array(side * side * 4);
    for (let y = 0; y < side; y++) {
      for (let x = 0; x < side; x++) {
        const index = y * side + x;
        const grain = ((Math.imul(index ^ (index >>> 5), 1597334677) >>> 12) & 255) / 255;
        const height = THREE.MathUtils.clamp(profile(x / side, y / side, grain), 0, 1);
        pixels[index] = Math.round(255 * height);
        const shade = Math.round(224 + height * 31);
        color.set([shade, shade, shade, 255], index * 4);
      }
    }
    const map = new THREE.DataTexture(pixels, side, side, THREE.RedFormat);
    map.magFilter = map.minFilter = THREE.LinearFilter;
    map.needsUpdate = true;
    const albedo = new THREE.DataTexture(color, side, side);
    albedo.colorSpace = THREE.SRGBColorSpace;
    albedo.magFilter = albedo.minFilter = THREE.LinearFilter;
    albedo.needsUpdate = true;
    return [name, { map, albedo, scale }];
  }));
}
