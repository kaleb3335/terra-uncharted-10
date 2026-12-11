// A second tile layer for background walls (like Terraria).
// MakeCode tilemaps only have one layer, so the walls are kept here (one byte per spot)
// and drawn behind the tilemap every frame. Only walls on screen are drawn, and a
// section only uses memory once something is built in it.
namespace walls {
    let images: Image[] = [null];
    let layers: Buffer[] = [];
    let current = 0;
    // The pictures for wall types 1, 2, 3...
    export function setImages(wallImages: Image[]) {
        images = [null];
        for (const im of wallImages) images.push(im);
    }
    // Forgets all walls (a new world with this many sections).
    export function reset(sections: number) {
        layers = [];
        for (let i = 0; i < sections; i++) layers.push(null);
    }
    // Which section is on screen.
    export function setSection(section: number) {
        current = section;
    }
    // The wall type at this spot (0 = none).
    export function get(section: number, col: number, row: number): number {
        const layer = layers[section];
        if (!layer || col < 0 || row < 0 || col > 254 || row > 254) return 0;
        return layer[row * 255 + col];
    }
    export function set(section: number, col: number, row: number, wallType: number) {
        if (col < 0 || row < 0 || col > 254 || row > 254 || section >= layers.length) return;
        if (!layers[section]) {
            if (wallType == 0) return;
            layers[section] = control.createBuffer(255 * 255);
        }
        layers[section][row * 255 + col] = wallType;
    }
    // Drawn just behind the tilemap (which is at z -1), in front of the scrolling backgrounds.
    scene.createRenderable(-2, (target: Image, camera: scene.Camera) => {
        const layer = layers[current];
        if (!layer) return;
        const ox = camera.drawOffsetX;
        const oy = camera.drawOffsetY;
        const c0 = Math.max(0, Math.idiv(ox, 16));
        const r0 = Math.max(0, Math.idiv(oy, 16));
        const c1 = Math.min(254, c0 + 21);
        const r1 = Math.min(254, r0 + 16);
        for (let r = r0; r <= r1; r++) {
            for (let c = c0; c <= c1; c++) {
                const w = layer[r * 255 + c];
                if (w) target.drawImage(images[w], c * 16 - ox, r * 16 - oy);
            }
        }
    });
}
