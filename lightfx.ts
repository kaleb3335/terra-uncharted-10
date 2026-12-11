// Smooth colour lighting.
// Instead of covering the screen with black dots, every 4x4 pixel block on screen is shaded by
// swapping each colour for a darker one from the palette (white -> pale -> mauve -> grey -> purple -> black).
// The light levels come from the game's light grid (one value per tile) and are blended smoothly
// between tiles, with a fine dither between shade steps.
namespace lightfx {
    const B = 4            // block size in pixels
    const STEPS = 5        // 0 = full light ... 5 = black
    let enabled = false
    let levels: Buffer = null
    let bw = 0
    let bh = 0
    let bx0 = 0            // world block of levels[0]
    let by0 = 0
    let maps: Buffer[] = []
    let ambient = 0        // extra light added everywhere (for flashes)

    // one darkening step for each palette colour
    const DARKER = [15, 13, 14, 12, 14, 4, 12, 3, 12, 6, 12, 10, 15, 11, 8, 15]
    function makeMaps() {
        maps = []
        let cur: number[] = []
        for (let i = 0; i < 16; i++) cur.push(i == 0 ? 15 : i)
        for (let s = 0; s <= STEPS; s++) {
            const m = control.createBuffer(16)
            for (let i = 0; i < 16; i++) m[i] = cur[i]
            maps.push(m)
            const next: number[] = []
            for (let i = 0; i < 16; i++) next.push(DARKER[cur[i]])
            cur = next
        }
    }
    makeMaps()

    export function setEnabled(on: boolean) { enabled = on }
    export function flash(on: boolean) { ambient = on ? 8 : 0 }

    // a fine 2x2 dither between shade steps (a coarser one made blotchy staircases)
    const BAYER2 = [0.5, 2.5, 3.5, 1.5]
    // grid: light per tile (0 dark .. 8+ bright), w x h tiles, top-left tile (c0, r0)
    export function update(grid: number[], w: number, h: number, c0: number, r0: number) {
        const per = 16 / B
        bw = w * per
        bh = h * per
        bx0 = c0 * per
        by0 = r0 * per
        if (!levels || levels.length != bw * bh) levels = control.createBuffer(bw * bh)
        for (let y = 0; y < bh; y++) {
            // position between tile centres
            const fy = (y + 0.5) / per - 0.5
            let ty = Math.floor(fy)
            const wy = fy - ty
            if (ty < 0) ty = 0
            const ty1 = Math.min(h - 1, ty + 1)
            for (let x = 0; x < bw; x++) {
                const fx = (x + 0.5) / per - 0.5
                let tx = Math.floor(fx)
                const wx = fx - tx
                if (tx < 0) tx = 0
                const tx1 = Math.min(w - 1, tx + 1)
                const a = grid[ty * w + tx]
                const b = grid[ty * w + tx1]
                const c = grid[ty1 * w + tx]
                const d = grid[ty1 * w + tx1]
                const v = (a + (b - a) * wx) * (1 - wy) + (c + (d - c) * wx) * wy
                // darkness 0..STEPS with an ordered dither between steps
                let dark = (7.2 - v) * STEPS / 7.2
                if (dark <= 0) { levels[y * bw + x] = 0; continue }
                const t = BAYER2[((by0 + y) & 1) * 2 + ((bx0 + x) & 1)] / 4
                let lv = Math.floor(dark + t)
                if (lv > STEPS) lv = STEPS
                levels[y * bw + x] = lv
            }
        }
        buildRuns()
    }

    // shade runs per block row, rebuilt when the light changes: [row start index] -> (x0, x1, level) triples
    let rowStart: number[] = []
    let runs: number[] = []
    function buildRuns() {
        rowStart = []
        runs = []
        for (let y = 0; y < bh; y++) {
            rowStart.push(runs.length)
            let x = 0
            while (x < bw) {
                const lv = levels[y * bw + x]
                let e = x + 1
                while (e < bw && levels[y * bw + e] == lv) e++
                if (lv > 0) { runs.push(x); runs.push(e); runs.push(lv) }
                x = e
            }
        }
        rowStart.push(runs.length)
    }

    export let perfMs = 0
    let perfN = 0
    let perfT = 0
    scene.createRenderable(50, (target: Image, camera: scene.Camera) => {
        if (!enabled || !levels || ambient > 0) return
        const t0 = control.micros()
        const ox = camera.drawOffsetX
        const oy = camera.drawOffsetY
        const sw = target.width
        // block rows on screen
        const firstRow = Math.floor(oy / B) - by0
        const lastRow = Math.floor((oy + target.height) / B) - by0
        for (let ly = firstRow; ly <= lastRow; ly++) {
            const py = (ly + by0) * B - oy
            if (ly < 0 || ly >= bh) { target.fillRect(0, py, sw, B, 15); continue }
            const base = (bx0 * B) - ox
            for (let k = rowStart[ly]; k < rowStart[ly + 1]; k += 3) {
                const px = base + runs[k] * B
                const pw = (runs[k + 1] - runs[k]) * B
                if (px + pw <= 0 || px >= sw) continue
                const lv = runs[k + 2]
                if (lv >= STEPS) target.fillRect(px, py, pw, B, 15)
                else target.mapRect(px, py, pw, B, maps[lv])
            }
        }
        perfT += control.micros() - t0
        perfN++
        if (perfN >= 100) { perfMs = perfT / perfN / 1000; perfN = 0; perfT = 0 }
    })
}
