// Block edges: gives solid blocks a little depth. Where a block meets open space its edge is
// shaded with darker colours from the palette (sides and bottom) and caught by light on top,
// so the ground looks carved and rounded instead of flat squares. Drawn every frame, only on screen.
namespace edges {
    let enabled = true
    export function setEnabled(on: boolean) { enabled = on }
    // one step darker / lighter for each palette colour
    const DARK = [15, 13, 14, 12, 14, 4, 12, 3, 12, 6, 12, 10, 15, 11, 8, 15]
    const LIGHT = [0, 1, 4, 7, 5, 1, 9, 5, 14, 1, 11, 13, 11, 1, 4, 12]
    function mk(src: number[], times: number): Buffer {
        const b = control.createBuffer(16)
        for (let i = 0; i < 16; i++) {
            let v = i
            for (let t = 0; t < times; t++) v = src[v]
            b[i] = v
        }
        return b
    }
    const d1 = mk(DARK, 1)
    const d2 = mk(DARK, 2)
    const l1 = mk(LIGHT, 1)

    // which edges of each tile picture are solid all the way along (1 top, 2 bottom, 4 left, 8 right)
    let solidEdges: number[] = []
    let cachedFor: any = null
    function edgeMask(data: tiles.TileMapData, index: number): number {
        while (solidEdges.length <= index) solidEdges.push(-1)
        if (solidEdges[index] < 0) {
            const im = data.getTileImage(index)
            let m = 0
            if (im) {
                let t = true, b = true, l = true, r = true
                for (let i = 0; i < 16; i++) {
                    if (!im.getPixel(i, 0)) t = false
                    if (!im.getPixel(i, 15)) b = false
                    if (!im.getPixel(0, i)) l = false
                    if (!im.getPixel(15, i)) r = false
                }
                m = (t ? 1 : 0) | (b ? 2 : 0) | (l ? 4 : 0) | (r ? 8 : 0)
            }
            solidEdges[index] = m
        }
        return solidEdges[index]
    }
    scene.createRenderable(-0.5, (target: Image, camera: scene.Camera) => {
        if (!enabled) return
        const tm = game.currentScene().tileMap
        if (!tm || !tm.data) return
        const data = tm.data
        if (cachedFor !== data) { solidEdges = []; cachedFor = data }
        const ox = camera.drawOffsetX
        const oy = camera.drawOffsetY
        const c0 = Math.max(0, Math.idiv(ox, 16))
        const r0 = Math.max(0, Math.idiv(oy, 16))
        const c1 = Math.min(254, c0 + Math.idiv(target.width, 16) + 1)
        const r1 = Math.min(254, r0 + Math.idiv(target.height, 16) + 1)
        for (let r = r0; r <= r1; r++) {
            for (let c = c0; c <= c1; c++) {
                if (!tm.isObstacle(c, r)) continue
                const x = c * 16 - ox
                const y = r * 16 - oy
                const m = edgeMask(data, data.getTile(c, r))
                if (m == 0) continue
                // a side only counts as open if the neighbour is not solid AND its facing side is see-through
                // (so dirt next to a slope, or under a slope, is not shaded)
                const up = (m & 1) && r > 0 && !tm.isObstacle(c, r - 1) && !(edgeMask(data, data.getTile(c, r - 1)) & 2)
                const dn = (m & 2) && r < 254 && !tm.isObstacle(c, r + 1) && !(edgeMask(data, data.getTile(c, r + 1)) & 1)
                const lf = (m & 4) && c > 0 && !tm.isObstacle(c - 1, r) && !(edgeMask(data, data.getTile(c - 1, r)) & 8)
                const rt = (m & 8) && c < 254 && !tm.isObstacle(c + 1, r) && !(edgeMask(data, data.getTile(c + 1, r)) & 4)
                if (!(up || dn || lf || rt)) continue
                if (up) target.mapRect(x, y, 16, 1, l1)
                if (dn) { target.mapRect(x, y + 15, 16, 1, d2); target.mapRect(x, y + 13, 16, 2, d1) }
                if (lf) { target.mapRect(x, y, 1, 16, up ? l1 : d1) }
                if (rt) { target.mapRect(x + 15, y, 1, 16, d2); target.mapRect(x + 14, y + (up ? 1 : 0), 1, 16 - (up ? 1 : 0), d1) }
                // round off outer corners
                if (up && lf) { target.mapRect(x, y, 2, 1, d2); target.mapRect(x, y + 1, 1, 1, d2) }
                if (up && rt) { target.mapRect(x + 14, y, 2, 1, d2); target.mapRect(x + 15, y + 1, 1, 1, d2) }
                if (dn && lf) { target.mapRect(x, y + 15, 2, 1, d2); target.mapRect(x, y + 14, 1, 1, d2) }
                if (dn && rt) { target.mapRect(x + 14, y + 15, 2, 1, d2); target.mapRect(x + 15, y + 14, 1, 1, d2) }
            }
        }
    })
}
