// Terra Uncharted world generator (one section = one 255 x 255 tilemap).
// The world is planned in a byte grid first (fast), then written to the tilemap once.
//  - surface: rolling plains, stepped jungle cliffs, tundra mountains
//  - ground: dirt, three stone layers with soft, pocketed edges
//  - caves: winding tunnel networks, big open caverns, surface entrances and underground pools.
//    Caves are open (you see the cave scenery behind them); only some patches have a rock backing.
//    Deep down, lava pools sit in the dips of cave floors.
//  - underworld: a tall cavern with stalactites, ash hills, lava lakes, pillars and floating islands
namespace terrain {
    export const AIR = 0
    export const TOP = 1
    export const DIRT = 2
    export const STONE = 3
    export const DARK = 4
    export const DEEP = 5
    export const ASH = 6
    export const ASHTOP = 7
    export const LAVA = 8
    export const LAVATOP = 9
    export const BG1 = 10
    export const BG2 = 11
    export const BG3 = 12
    // 13 and 14 are unused
    export const SAND = 15
    export const ICE = 16
    export const MOSSROCK = 17
    export const UWAIR = 18
    export const GRAVEL = 19

    const N = 255
    let g: Buffer = null
    let salt = 1
    export let uwCeil: number[] = []
    // Sectional worlds: every section past the first has its own landscape feature.
    //  0 heartland, 1 highlands, 2 mesas (flat-topped terraces), 3 hollows (more caves), 4 rich veins, 5 the great rift, 6 ember reach
    export let features: number[] = []
    export let feature = 0
    export function featureOf(section: number): number {
        return section < features.length ? features[section] : 0
    }
    // Sectional worlds are one long continuous landscape: every noise lookup uses the column's
    // position in the whole world, so hills, rock layers and caves carry on across section edges.
    // (Walking left takes you to the next section, so each section sits 255 columns further left.)
    let xoff = 0

    function at(c: number, r: number): number {
        if (c < 0 || r < 0 || c >= N || r >= N) return STONE
        return g[r * N + c]
    }
    function put(c: number, r: number, v: number) {
        if (c < 0 || r < 0 || c >= N || r >= N) return
        g[r * N + c] = v
    }
    export function solid(v: number): boolean {
        return v == TOP || v == DIRT || v == STONE || v == DARK || v == DEEP || v == ASH || v == ASHTOP || v == SAND || v == ICE || v == MOSSROCK || v == GRAVEL
    }
    function open(v: number): boolean {
        return v == AIR || v == BG1 || v == BG2 || v == BG3 || v == UWAIR
    }

    // ------------------------------------------------------------ noise (deterministic per world)
    function hash(x: number, y: number): number {
        let h = (Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(salt, 1442695041)) | 0
        h = Math.imul(h ^ (h >>> 13), 1274126177)
        h = h ^ (h >>> 16)
        return (h & 0xffff) / 65535
    }
    function fade(t: number) { return t * t * (3 - 2 * t) }
    export function noise(x: number, y: number, scale: number): number {
        const fx = (x + xoff) / scale
        const fy = y / scale
        const x0 = Math.floor(fx)
        const y0 = Math.floor(fy)
        const tx = fade(fx - x0)
        const ty = fade(fy - y0)
        const a = hash(x0, y0)
        const b = hash(x0 + 1, y0)
        const c = hash(x0, y0 + 1)
        const d = hash(x0 + 1, y0 + 1)
        const top = a + (b - a) * tx
        const bot = c + (d - c) * tx
        return top + (bot - top) * ty
    }
    function fbm(x: number, y: number, scale: number): number {
        return noise(x, y, scale) * 0.6 + noise(x + 913, y + 377, scale / 2) * 0.28 + noise(x + 151, y + 733, scale / 4) * 0.12
    }
    function blur(list: number[], passes: number) {
        for (let p = 0; p < passes; p++)
            for (let i = 1; i < N - 1; i++) list[i] = (list[i - 1] + list[i] + list[i + 1]) / 3
    }
    function biomeMask(which: number): number[] {
        const m: number[] = []
        for (let c = 0; c < N; c++) m.push(biome_map[c] == which ? 1 : 0)
        blur(m, 10)
        return m
    }

    // ------------------------------------------------------------ 1. the shape of the land
    export function makeHeights() {
        salt = world_seed % 999983 + 1
        xoff = secworld == 1 ? 0 - world * N : 0
        feature = 0
        if (secworld == 1 && world > 0) feature = wrand(1, 6)
        while (features.length <= world) features.push(0)
        features[world] = feature
        const plains = biomeMask(0)
        const jungle = biomeMask(1)
        const tundra = biomeMask(2)
        heights = []
        for (let c = 0; c < N; c++) {
            const rough = (0.45 * plains[c] + 1.0 * jungle[c] + 1.2 * tundra[c]) * (feature == 1 ? 1.7 : 1)
            let h = 60 + (noise(c, 1000, 95) - 0.5) * 14
            h += (fbm(c, 2000, 38) - 0.5) * 30 * rough
            h += (noise(c, 3000, 7) - 0.5) * 3 * Math.max(0, rough - 0.4)
            // tundra: sharp mountain ridges
            const mtn = Math.max(0, (noise(c, 4000, 40) - 0.35) / 0.65)
            const peak = 1 - Math.abs(noise(c, 4100, 14) * 2 - 1)
            h -= (fade(mtn) * 30 + mtn * peak * 8) * (feature == 1 ? Math.max(tundra[c], 0.6) : tundra[c])
            // mesas: big flat-topped terraces with cliffs between them
            if (feature == 2) {
                h += (fbm(c, 5500, 50) - 0.5) * 30
                const mesa = Math.round(h / 8) * 8
                h = h + (mesa - h) * 0.85
            }
            // jungle: stepped cliffs and ledges
            if (jungle[c] > 0.3) {
                const step = Math.round(h / 5) * 5
                h = h + (step - h) * 0.7 * jungle[c]
            }
            // plains: wide shallow valleys
            const vale = noise(c, 5000, 44)
            if (vale > 0.66) h += (vale - 0.66) * 38 * (plains[c] + jungle[c] * 0.5)
            heights.push(h)
        }
        blur(heights, 2)
        if (feature == 1) for (let c = 0; c < N; c++) heights[c] = heights[c] - 6
        for (let c = 0; c < N; c++) heights[c] = Math.max(22, Math.min(92, Math.round(heights[c])))
        // sectional worlds: the edges line up with the neighbouring sections
        if (secworld == 1 && seam_height > 0)
            for (let i = 0; i < 30; i++) heights[225 + i] = Math.round(heights[225 + i] + (seam_height - heights[225 + i]) * ((i + 1) / 30))
        if (secworld == 1 && world == secnum - 1 && first_right_height > 0)
            for (let j = 0; j < 30; j++) heights[29 - j] = Math.round(heights[29 - j] + (first_right_height - heights[29 - j]) * ((j + 1) / 30))
        // steep spots become bare rock, and the dirt is thicker in the lowlands
        rocky = []
        dirt_depth = []
        for (let c = 0; c < N; c++) {
            const steep = c > 0 && c < N - 1 && Math.abs(heights[c + 1] - heights[c - 1]) >= 4
            rocky.push(steep ? 1 : 0)
            let dd = 7 + Math.round(noise(c, 6000, 11) * 6) + Math.max(0, Math.idiv(heights[c] - 50, 5))
            if (tundra[c] > 0.5 && heights[c] < 45) dd = 2   // snowy peaks are mostly rock
            dirt_depth.push(dd)
        }
        layer1 = []; layer2 = []; layer3 = []; uw_floor = []; uwCeil = []
        for (let c = 0; c < N; c++) {
            layer1.push(Math.round(102 + (fbm(c, 7000, 30) - 0.5) * 22))
            layer2.push(Math.round(152 + (fbm(c, 8000, 34) - 0.5) * 26))
            const ceil = Math.round(203 + (fbm(c, 9000, 22) - 0.5) * 8)
            layer3.push(ceil)
            uwCeil.push(ceil)
            uw_floor.push(Math.round(239 + (fbm(c, 9500, 36) - 0.5) * 16))
        }
    }

    // ------------------------------------------------------------ 2. ground and layers
    function fillGround() {
        for (let c = 0; c < N; c++) {
            const h = heights[c]
            for (let r = h; r < N; r++) {
                const j = Math.round((noise(c, r, 4) - 0.5) * 4)
                let v = STONE
                if (r == h) v = rocky[c] == 1 ? STONE : TOP
                else if (r < h + dirt_depth[c] + j - rocky[c] * 3) v = DIRT
                else if (r < layer1[c] + j) v = STONE
                else if (r < layer2[c] + j) v = DARK
                else if (r < layer3[c]) v = DEEP
                else if (r < uw_floor[c]) v = UWAIR
                else if (r == uw_floor[c]) v = ASHTOP
                else v = ASH
                // pockets: dirt in the upper stone, stone in the dirt, gravel and old rock deeper down
                if (v == STONE && r < layer1[c] - 6 && fbm(c + 300, r, 10) > 0.68) v = DIRT
                else if (v == DIRT && r > h + 1 && noise(c + 700, r, 5) > 0.8) v = STONE
                else if (v == DARK && fbm(c + 1100, r, 9) > 0.7) v = STONE
                else if (v == DEEP && fbm(c + 1500, r, 9) > 0.72) v = DARK
                else if ((v == STONE || v == DARK) && noise(c + 1900, r, 6) > 0.84) v = GRAVEL
                put(c, r, v)
            }
        }
    }

    // ------------------------------------------------------------ 3. caves
    function carveDisc(cx: number, cy: number, rad: number) {
        const ri = Math.ceil(rad)
        for (let dy = -ri; dy <= ri; dy++)
            for (let dx = -ri; dx <= ri; dx++)
                if (dx * dx + dy * dy <= rad * rad + 0.5) {
                    const c = Math.round(cx) + dx
                    const r = Math.round(cy) + dy
                    if (c >= 1 && c <= N - 2 && r > heights[Math.max(0, Math.min(N - 1, c))] - 1 && r < layer3[Math.max(0, Math.min(N - 1, c))] - 2) {
                        if (solid(at(c, r))) put(c, r, AIR)
                    }
                }
    }
    // a wandering tunnel ("worm"); some branch off into smaller ones
    function worm(x: number, y: number, ang: number, len: number, rad: number, dive: number, depth: number) {
        for (let i = 0; i < len; i++) {
            const rr = rad * (0.75 + 0.5 * noise(i + x, 77 + depth * 50, 9))
            carveDisc(x, y, rr)
            ang += (noise(i, 500 + x + depth * 31, 12) - 0.5) * 0.6
            // keep tunnels mostly sideways, sometimes diving
            const dy = Math.sin(ang) * 0.6 + dive
            x += Math.cos(ang)
            y += dy
            if (x < 3 || x > N - 4) { ang = Math.PI - ang; x = Math.max(3, Math.min(N - 4, x)) }
            if (y > 196) { y = 196; ang = -Math.abs(ang) }
            if (depth < 1 && wchance(1)) worm(x, y, ang + (wchance(50) ? 1.3 : -1.3), Math.idiv(len - i, 2), Math.max(1, rad - 0.6), 0.05, depth + 1)
        }
    }
    function makeCaves() {
        const amt = cave_amount + (feature == 3 ? 1.5 : 0)   // 0 few, 1 normal, 2 lots
        // big caverns and cave systems (blobby "cheese" caves), more of them deeper down
        for (let c = 1; c < N - 1; c++) {
            const h = heights[c]
            for (let r = h + 10; r < layer3[c] - 3; r++) {
                const depth = Math.min(1, (r - h) / 120)
                const t = 0.745 - depth * 0.035 - amt * 0.022
                if (fbm(c, r * 1.8, 34) > t) put(c, r, AIR)
            }
        }
        // winding tunnel networks: thin lines where a smooth noise crosses the middle
        for (let c = 1; c < N - 1; c++) {
            const h = heights[c]
            for (let r = h + 7; r < layer3[c] - 3; r++) {
                const w = 0.011 + 0.007 * amt + 0.009 * noise(c, r, 40)
                if (Math.abs(noise(c + 2500, r * 1.5, 34) - 0.5) < w) put(c, r, AIR)
            }
        }
        // cave entrances from the surface, and a few long deep worms
        for (let e = 0; e < 3 + amt * 2; e++) {
            const ex = wrand(12, 242)
            if (Math.abs(ex - spawn_col) > 10) worm(ex, heights[ex] - 1, Math.PI / 2 + (wchance(50) ? 0.6 : -0.6), wrand(45, 90), 1.7, 0.35, 0)
        }
        for (let d = 0; d < 4 + amt * 3; d++) worm(wrand(10, 244), wrand(90, 185), wchance(50) ? 0 : Math.PI, wrand(60, 140), 1.4 + wrand(0, 10) / 10, 0.02, 0)
        // smooth: fill tiny pits, remove floating crumbs
        for (let pass = 0; pass < 2; pass++) {
            const copy = g.slice()
            for (let r = 2; r < 200; r++) {
                for (let c = 1; c < N - 1; c++) {
                    if (r <= heights[c] + 2) continue
                    let s = 0
                    for (let dy = -1; dy <= 1; dy++)
                        for (let dx = -1; dx <= 1; dx++)
                            if ((dx != 0 || dy != 0) && solid(copy[(r + dy) * N + c + dx])) s++
                    const v = copy[r * N + c]
                    if (v == AIR && s >= 7) put(c, r, r < layer1[c] ? STONE : DARK)
                    else if (solid(v) && s <= 2) put(c, r, AIR)
                }
            }
        }
    }
    function makeRift() {
        const cx = wrand(60, 194)
        const deep = wrand(60, 95)
        for (let r = 0; r < deep; r++) {
            const y = heights[cx] - 2 + r
            const half = Math.max(1.5, 9 * (1 - r / deep) + 2 * noise(r, 9100, 8))
            const wob = (noise(r, 9200, 18) - 0.5) * 16
            for (let dx = -Math.ceil(half); dx <= Math.ceil(half); dx++) {
                const c = Math.round(cx + wob + dx)
                if (c > 2 && c < N - 3 && y > heights[c] - 1 && y < layer3[c] - 4) put(c, y, AIR)
            }
        }
        use_space(cx - 20, heights[cx] - 10, cx + 20, heights[cx] + deep)
    }
    // rock backing only in patches, so most caves show the scenery behind them
    function backPatches() {
        for (let c = 0; c < N; c++) {
            for (let r = heights[c] + 4; r < layer3[c]; r++) {
                if (at(c, r) == AIR && fbm(c + 4100, r, 11) > 0.62) put(c, r, r < layer1[c] ? BG1 : (r < layer2[c] ? BG2 : BG3))
            }
        }
    }

    // ------------------------------------------------------------ 4. lava pools
    // Lava pools in the dips of deep cave floors, close to the underworld.
    function pool(c: number, r: number, liquid: number, liquidTop: number) {
        let filled = 0
        for (let lv = 0; lv < 4; lv++) {
            const row = r - lv
            let a = c
            let b = c
            let ok = true
            while (ok && open(at(a - 1, row))) { a--; if (c - a > 22 || !(solid(at(a, row + 1)) || at(a, row + 1) == liquid)) ok = false }
            while (ok && open(at(b + 1, row))) { b++; if (b - c > 22 || !(solid(at(b, row + 1)) || at(b, row + 1) == liquid)) ok = false }
            if (!ok || !solid(at(a - 1, row)) || !solid(at(b + 1, row))) break
            for (let k = a; k <= b; k++) put(k, row, liquid)
            filled = lv + 1
        }
        if (filled > 0) {
            const top = r - filled + 1
            for (let k = c - 23; k <= c + 23; k++) if (at(k, top) == liquid) put(k, top, liquidTop)
        }
    }
    function makePools() {
        for (let i = 0; i < 160; i++) {
            const c = wrand(4, 250)
            let r = wrand(heights[c] + 14, 196)
            if (!open(at(c, r))) continue
            while (r < 198 && open(at(c, r + 1))) r++
            if (r >= 198 || !solid(at(c, r + 1))) continue
            if ((r > layer2[c] + 10 || (feature == 6 && r > layer1[c])) && wchance(feature == 6 ? 85 : 55)) pool(c, r, LAVA, LAVATOP)
        }
    }

    // ------------------------------------------------------------ 5. the underworld
    function makeUnderworld() {
        // stalactites hang from the ceiling, stalagmites rise from the floor
        for (let i = 0; i < 70; i++) {
            const c = wrand(2, 252)
            const len = wrand(2, 10)
            const wide = wrand(0, 1)
            for (let k = 0; k < len; k++)
                for (let dx = -wide; dx <= wide; dx++)
                    if (k < len - Math.abs(dx) * 3 && at(c + dx, layer3[c] + k) == UWAIR) put(c + dx, layer3[c] + k, DEEP)
        }
        for (let i = 0; i < 40; i++) {
            const c = wrand(2, 252)
            const len = wrand(2, 6)
            for (let k = 1; k <= len; k++) if (at(c, uw_floor[c] - k) == UWAIR) put(c, uw_floor[c] - k, ASH)
        }
        // stone pillars holding up the roof
        for (let i = 0; i < wrand(3, 6); i++) {
            const c = wrand(15, 239)
            for (let r = layer3[c]; r < uw_floor[c]; r++) {
                const half = 1 + Math.round(noise(c, r, 6) * 1.6)
                for (let dx = -half; dx <= half; dx++) if (at(c + dx, r) == UWAIR) put(c + dx, r, ASH)
            }
        }
        // floating ash islands
        for (let i = 0; i < wrand(4, 7); i++) {
            const ic = wrand(15, 239)
            const ir = wrand(layer3[ic] + 9, uw_floor[ic] - 9)
            const rw = wrand(4, 8)
            for (let dx = -rw; dx <= rw; dx++) {
                const thick = Math.round((1 - (dx * dx) / (rw * rw + 1)) * 4)
                for (let k = 0; k <= thick; k++) if (at(ic + dx, ir + k) == UWAIR) put(ic + dx, ir + k, k == 0 ? ASHTOP : ASH)
            }
        }
        // lava lakes in the low parts of the floor
        let c = 1
        while (c < N - 1) {
            let lmin = 999
            let rmin = 999
            for (let k = 0; k <= 18; k++) {
                if (c - k >= 0) lmin = Math.min(lmin, uw_floor[c - k])
                if (c + k < N) rmin = Math.min(rmin, uw_floor[c + k])
            }
            const lv = Math.max(lmin, rmin) + (feature == 6 ? 0 : 1)
            if (lv < uw_floor[c]) {
                for (let r = lv; r < uw_floor[c]; r++) if (at(c, r) == UWAIR || at(c, r) == ASH) put(c, r, r == lv ? LAVATOP : LAVA)
                put(c, uw_floor[c], ASH)
            }
            c++
        }
        // a few lava pits sunk into the floor
        for (let p = 0; p < wrand(3, 5); p++) {
            const pc = wrand(12, 242)
            const half = wrand(3, 6)
            for (let i = -half; i <= half; i++) {
                const dip = Math.round(wrand(3, 5) * (1 + Math.cos(i / half * Math.PI)) / 2)
                for (let k = 0; k < dip; k++) put(pc + i, uw_floor[pc + i] + k, k == 0 ? LAVATOP : LAVA)
            }
        }
    }

    // ------------------------------------------------------------ build and write
    export function build() {
        g = control.createBuffer(N * N)
        fillGround()
        makeCaves()
        if (feature == 5) makeRift()
        makePools()
        backPatches()
        makeUnderworld()
    }
    export function write() {
        const tops = [assets.tile`myTile15`, assets.tile`myTile65`, assets.tile`myTile60`]
        const dirts = [assets.tile`myTile1`, assets.tile`myTile64`, assets.tile`myTile61`]
        const img: Image[] = [null, null, null,
            assets.tile`myTile13`, assets.tile`myTile14`, assets.tile`myTile16`, assets.tile`myTile3`, assets.tile`myTile6`,
            assets.tile`myTile44`, assets.tile`myTile50`, assets.tile`myTile35`, assets.tile`myTile34`, assets.tile`myTile54`,
            null, null, assets.tile`sand`, assets.tile`iceBlock`, assets.tile`mossRock`, null,
            assets.tile`gravel`]
        for (let r = 0; r < N; r++) {
            for (let c = 0; c < N; c++) {
                const v = g[r * N + c]
                if (v == AIR || v == UWAIR) continue
                let t = img[v]
                if (v == TOP) t = tops[biome_map[c]]
                else if (v == DIRT) t = dirts[biome_map[c]]
                // the deepest stone gets a glowing edge where it meets the underworld
                else if (v == DEEP && r >= layer3[c] - 1 && at(c, r + 1) == UWAIR) t = assets.tile`myTile53`
                tiles.setTileAt(tiles.getTileLocation(c, r), t)
            }
        }
        g = null
    }
    // Is this an open cave spot (air or a cave backing, underground)?
    export function caveAir(c: number, r: number): boolean {
        if (c < 0 || c > 254 || r <= heights[c] + 2) return false
        const l = tiles.getTileLocation(c, r)
        return tiles.tileAtLocationEquals(l, assets.tile`transparency16`) || tiles.tileAtLocationEquals(l, assets.tile`myTile35`) ||
            tiles.tileAtLocationEquals(l, assets.tile`myTile34`) || tiles.tileAtLocationEquals(l, assets.tile`myTile54`)
    }
}
