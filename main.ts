let chip_img: Image;
namespace SpriteKind {
    export const rain = SpriteKind.create()
    export const rain2 = SpriteKind.create()
    export const boss = SpriteKind.create()
    export const boss_shot = SpriteKind.create()
    export const fx = SpriteKind.create()
    export const fx_eyes = SpriteKind.create()
    export const slash = SpriteKind.create()
    export const title_fx = SpriteKind.create()
    export const animal = SpriteKind.create()
    export const cursor = SpriteKind.create()
    export const light = SpriteKind.create()
    export const hud = SpriteKind.create()
}

namespace StatusBarKind {
    export const temperature = StatusBarKind.create()
    export const boss_hp = StatusBarKind.create()
}

namespace userconfig {
    export const ARCADE_SCREEN_WIDTH = 320
    export const ARCADE_SCREEN_HEIGHT = 240
}

//  =====================================================================
//   SETTINGS (saved between plays)
//  =====================================================================
let lighting_names = ["Off", "Fast", "Smooth"]
let difficulty_names = ["Peaceful", "Easy", "Normal", "Hard"]
let amount_names = ["Few", "Normal", "Lots"]
let size_names = ["Small", "Normal", "Large"]
let volume_names = ["Off", "Low", "Medium", "High"]
let on_off_names = ["Off", "On"]
let day_minutes_options = [5, 10, 20]
let lighting_mode = 2
let difficulty = 2
let day_option = 1
let temperature_on = 1
let aim_with_keys = 0
let show_fps = 0
let sound_level = 2
let pickup_messages = 1
let music_on = 1
let music_level = 1
let music_level_names = ["Quiet", "Normal", "Loud"]
//  effects (the heavier ones can be turned off in Settings > Effects)
let fx_particles = 1
let fx_flicker = 1
let fx_details = 1
let fx_screen = 1
let fx_grade = 1
let fx_ambient = 1
let fx_goals = 1
let cave_amount = 1
let ore_amount = 1
let biome_size = 1
function load_settings() {
    
    if (settings.exists("tu_music")) {
        music_on = settings.readNumber("tu_music")
    }
    
    if (settings.exists("tu_music_level")) {
        music_level = settings.readNumber("tu_music_level")
    }
    
    if (settings.exists("tu_fx_particles")) {
        fx_particles = settings.readNumber("tu_fx_particles")
        fx_flicker = settings.readNumber("tu_fx_flicker")
        fx_details = settings.readNumber("tu_fx_details")
        fx_screen = settings.readNumber("tu_fx_screen")
        fx_grade = settings.readNumber("tu_fx_grade")
        fx_ambient = settings.readNumber("tu_fx_ambient")
    }
    
    if (settings.exists("tu_fx_goals")) {
        fx_goals = settings.readNumber("tu_fx_goals")
    }
    
    if (settings.exists("tu_lighting")) {
        lighting_mode = settings.readNumber("tu_lighting")
        difficulty = settings.readNumber("tu_difficulty")
        day_option = settings.readNumber("tu_day")
        temperature_on = settings.readNumber("tu_temp")
        aim_with_keys = settings.readNumber("tu_aim")
        show_fps = settings.readNumber("tu_fps")
        sound_level = settings.readNumber("tu_sound")
        pickup_messages = settings.readNumber("tu_pickup")
        cave_amount = settings.readNumber("tu_caves")
        ore_amount = settings.readNumber("tu_ores")
        biome_size = settings.readNumber("tu_biomes")
    }
    
}

function save_settings() {
    settings.writeNumber("tu_lighting", lighting_mode)
    settings.writeNumber("tu_difficulty", difficulty)
    settings.writeNumber("tu_day", day_option)
    settings.writeNumber("tu_temp", temperature_on)
    settings.writeNumber("tu_aim", aim_with_keys)
    settings.writeNumber("tu_fps", show_fps)
    settings.writeNumber("tu_sound", sound_level)
    settings.writeNumber("tu_pickup", pickup_messages)
    settings.writeNumber("tu_music", music_on)
    settings.writeNumber("tu_music_level", music_level)
    settings.writeNumber("tu_caves", cave_amount)
    settings.writeNumber("tu_ores", ore_amount)
    settings.writeNumber("tu_biomes", biome_size)
    settings.writeNumber("tu_fx_particles", fx_particles)
    settings.writeNumber("tu_fx_flicker", fx_flicker)
    settings.writeNumber("tu_fx_details", fx_details)
    settings.writeNumber("tu_fx_screen", fx_screen)
    settings.writeNumber("tu_fx_grade", fx_grade)
    settings.writeNumber("tu_fx_ambient", fx_ambient)
    settings.writeNumber("tu_fx_goals", fx_goals)
}

function apply_settings() {
    
    DAY_LENGTH = day_minutes_options[day_option] * 60
    music.setVolume([0, 25, 70, 140][sound_level])
    if (music_on == 0) {
        stop_music()
    }
    
    stats.turnStats(show_fps == 1)
    set_lighting(lighting_mode)
    apply_effects()
}

//  =====================================================================
//   ITEMS
//  =====================================================================
let item_names : string[] = []
let item_icons : Image[] = []
let item_place : Image[] = []
let item_solid : boolean[] = []
let inv : number[] = []
let chest_inv : number[] = []
function add_item(name: string, icon: Image, place_tile: Image, solid: boolean) {
    item_names.push(name)
    item_icons.push(icon)
    item_place.push(place_tile)
    item_solid.push(solid)
    inv.push(0)
    chest_inv.push(0)
}

add_item("Dirt", assets.tile`
    myTile1
    `, assets.tile`
    myTile1
    `, true)
add_item("Stone", assets.tile`
    myTile13
    `, assets.tile`
    myTile13
    `, true)
add_item("Black stone", assets.tile`
    myTile14
    `, assets.tile`
    myTile14
    `, true)
add_item("Wood", assets.tile`
    myTile11
    `, null, false)
add_item("Sticks", assets.tile`
    myTile19
    `, null, false)
add_item("Stone wall", assets.tile`
    myTile8
    `, assets.tile`
    myTile8
    `, true)
add_item("Black stone wall", assets.tile`
    myTile7
    `, assets.tile`
    myTile7
    `, true)
add_item("Wood backing", assets.tile`
    myTile17
    `, assets.tile`
    myTile17
    `, false)
add_item("Wood floor", assets.tile`
    myTile18
    `, assets.tile`
    myTile18
    `, true)
add_item("Wood ceiling", assets.tile`
    myTile23
    `, assets.tile`
    myTile23
    `, true)
add_item("Wood roof", assets.tile`
    myTile21
    `, assets.tile`
    myTile21
    `, true)
add_item("Torch", assets.tile`
    torch
    `, assets.tile`
    torch
    `, false)
add_item("Carrot", assets.tile`
    myTile92
    `, assets.tile`
    carrotSprout
    `, false)
add_item("Tree seed", assets.tile`
    sapling
    `, assets.tile`
    sapling
    `, false)
add_item("Meat", assets.image`
    itemMeat
    `, null, false)
add_item("Hide", assets.image`
    itemHide
    `, null, false)
add_item("Copper ore", assets.tile`
    oreCopper
    `, null, false)
add_item("Iron ore", assets.tile`
    oreIron
    `, null, false)
add_item("Gold ore", assets.tile`
    oreGold
    `, null, false)
add_item("Copper bar", assets.image`
    barCopper
    `, null, false)
add_item("Iron bar", assets.image`
    barIron
    `, null, false)
add_item("Gold bar", assets.image`
    barGold
    `, null, false)
add_item("Mushroom", assets.image`
    itemMushroom
    `, null, false)
add_item("Gel", assets.image`
    itemGel
    `, null, false)
add_item("Frost shard", assets.image`
    itemShard
    `, null, false)
add_item("Ember", assets.image`
    itemEmber
    `, null, false)
add_item("Crafting table", assets.tile`
    myTile9
    `, assets.tile`
    myTile9
    `, false)
add_item("Furnace", assets.tile`
    furnace
    `, assets.tile`
    furnace
    `, false)
add_item("Chest", assets.tile`
    chest
    `, assets.tile`
    chest
    `, false)
add_item("Bed", assets.tile`
    bed
    `, assets.tile`
    bed
    `, false)
add_item("Wood platform", assets.tile`
    woodPlatform
    `, assets.tile`
    woodPlatform
    `, true)
add_item("Stone ledge", assets.tile`
    ledgeStone
    `, assets.tile`
    ledgeStone
    `, true)
add_item("Wood pickaxe", assets.image`
    pickWood
    `, null, false)
add_item("Copper pickaxe", assets.image`
    pickCopper
    `, null, false)
add_item("Iron pickaxe", assets.image`
    pickIron
    `, null, false)
add_item("Gold pickaxe", assets.image`
    pickGold
    `, null, false)
add_item("Warm coat", assets.image`
    itemCoat
    `, null, false)
add_item("Lava charm", assets.image`
    itemCharm
    `, null, false)
add_item("Ash rock", assets.tile`
    myTile3
    `, assets.tile`
    myTile3
    `, true)
add_item("Glow shroom", assets.tile`
    glowShroom
    `, assets.tile`
    glowShroom
    `, false)
add_item("Ancient brick", assets.tile`
    ruinBrick
    `, assets.tile`
    ruinBrick
    `, true)
add_item("Crystal", assets.image`
    itemCrystal
    `, null, false)
add_item("Cooked meat", assets.image`
    itemCookedMeat
    `, null, false)
add_item("Veggie stew", assets.image`
    itemStew
    `, null, false)
add_item("Healing tonic", assets.image`
    itemTonic
    `, null, false)
add_item("Campfire", assets.tile`
    campfire
    `, assets.tile`
    campfire
    `, false)
add_item("Crystal lamp", assets.tile`
    crystalLamp
    `, assets.tile`
    crystalLamp
    `, false)
add_item("Copper sword", assets.image`
    swordCopper
    `, null, false)
add_item("Iron sword", assets.image`
    swordIron
    `, null, false)
add_item("Gold sword", assets.image`
    swordGold
    `, null, false)
add_item("Crystal blade", assets.image`
    swordCrystal
    `, null, false)
add_item("Hide armor", assets.image`
    armorHide
    `, null, false)
add_item("Copper armor", assets.image`
    armorCopper
    `, null, false)
add_item("Iron armor", assets.image`
    armorIron
    `, null, false)
add_item("Gold armor", assets.image`
    armorGold
    `, null, false)
add_item("Thorn idol", assets.image`
    idolThorn
    `, null, false)
add_item("Frost idol", assets.image`
    idolFrost
    `, null, false)
add_item("Gloom idol", assets.image`
    idolGloom
    `, null, false)
add_item("Cinder idol", assets.image`
    idolCinder
    `, null, false)
add_item("Thorn core", assets.image`
    coreThorn
    `, null, false)
add_item("Rime core", assets.image`
    coreRime
    `, null, false)
add_item("Gloom core", assets.image`
    coreGloom
    `, null, false)
add_item("Cinder core", assets.image`
    coreCinder
    `, null, false)
add_item("Vine boots", assets.image`
    itemVineBoots
    `, null, false)
add_item("Rime cloak", assets.image`
    itemRimeCloak
    `, null, false)
add_item("Gloom lens", assets.image`
    itemGloomLens
    `, null, false)
add_item("Cinder pickaxe", assets.image`
    pickCinder
    `, null, false)
add_item("Warden blade", assets.image`
    swordWarden
    `, null, false)
add_item("Swift boots", assets.image`
    itemSwiftBoots
    `, null, false)
add_item("Lucky coin", assets.image`
    itemLuckyCoin
    `, null, false)
add_item("Hearth stone", assets.image`
    itemHearthStone
    `, null, false)
add_item("Climbing claws", assets.image`
    itemClaws
    `, null, false)
add_item("Dungeon key", assets.image`
    itemKey
    `, null, false)
add_item("Clay bricks", assets.tile`
    clayBricks
    `, assets.tile`
    clayBricks
    `, true)
add_item("Cobblestone", assets.tile`
    cobble
    `, assets.tile`
    cobble
    `, true)
add_item("Mossy stone", assets.tile`
    mossStone
    `, assets.tile`
    mossStone
    `, true)
add_item("Ice bricks", assets.tile`
    iceBricks
    `, assets.tile`
    iceBricks
    `, true)
add_item("Glass", assets.tile`
    glass
    `, assets.tile`
    glass
    `, true)
add_item("Thatch roof", assets.tile`
    thatch
    `, assets.tile`
    thatch
    `, true)
add_item("Iron block", assets.tile`
    ironBlock
    `, assets.tile`
    ironBlock
    `, true)
add_item("Gold block", assets.tile`
    goldBlock
    `, assets.tile`
    goldBlock
    `, true)
add_item("Stone backing", assets.tile`
    stoneBacking
    `, assets.tile`
    stoneBacking
    `, false)
add_item("Brick backing", assets.tile`
    brickBacking
    `, assets.tile`
    brickBacking
    `, false)
add_item("Window", assets.tile`
    window
    `, assets.tile`
    window
    `, false)
add_item("Wood door", assets.tile`
    doorClosed
    `, assets.tile`
    doorClosed
    `, true)
add_item("Ladder", assets.tile`
    ladder
    `, assets.tile`
    ladder
    `, false)
add_item("Wood fence", assets.tile`
    fence
    `, assets.tile`
    fence
    `, false)
add_item("Lantern", assets.tile`
    lantern
    `, assets.tile`
    lantern
    `, false)
add_item("Bookshelf", assets.tile`
    bookshelfP
    `, assets.tile`
    bookshelfP
    `, false)
add_item("Barrel", assets.tile`
    barrelP
    `, assets.tile`
    barrelP
    `, false)
add_item("Banner", assets.tile`
    bannerP
    `, assets.tile`
    bannerP
    `, false)
add_item("Sand", assets.tile`
    sand
    `, assets.tile`
    sand
    `, true)
add_item("Clay", assets.image`
    itemClay
    `, assets.tile`
    clay
    `, true)
add_item("Ice", assets.tile`
    iceBlock
    `, assets.tile`
    iceBlock
    `, true)
add_item("Moss", assets.image`
    itemMoss
    `, null, false)
add_item("Plant fiber", assets.image`
    itemFiber
    `, null, false)
add_item("Cloth", assets.image`
    itemCloth
    `, null, false)
//  item numbers (same order as above)
let I_DIRT = 0
let I_STONE = 1
let I_BLKSTONE = 2
let I_WOOD = 3
let I_STICKS = 4
let I_TORCH = 11
let I_CARROT = 12
let I_SEED = 13
let I_MEAT = 14
let I_HIDE = 15
let I_COPPER_ORE = 16
let I_IRON_ORE = 17
let I_GOLD_ORE = 18
let I_COPPER_BAR = 19
let I_IRON_BAR = 20
let I_GOLD_BAR = 21
let I_MUSHROOM = 22
let I_GEL = 23
let I_SHARD = 24
let I_EMBER = 25
let I_TABLE = 26
let I_FURNACE = 27
let I_CHEST = 28
let I_BED = 29
let I_PICK_WOOD = 32
let I_PICK_COPPER = 33
let I_PICK_IRON = 34
let I_PICK_GOLD = 35
let I_COAT = 36
let I_CHARM = 37
let I_BRICK = 40
let I_CRYSTAL = 41
let I_COOKED = 42
let I_STEW = 43
let I_TONIC = 44
let I_CAMPFIRE = 45
let I_LAMP = 46
let I_IDOL = 55
let I_CORE = 59
let I_VINE_BOOTS = 63
let I_RIME_CLOAK = 64
let I_GLOOM_LENS = 65
let I_PICK_CINDER = 66
let I_WARDEN_BLADE = 67
let I_SWIFT_BOOTS = 68
let I_LUCKY_COIN = 69
let I_HEARTH = 70
let I_CLAWS = 71
let I_KEY = 72
let I_CLAY = 73
let I_GLASS = 77
let I_DOOR = 84
let I_LADDER = 85
let I_LANTERN = 87
let I_SAND = 91
let I_CLAYBALL = 92
let I_ICE = 93
let I_MOSS = 94
let I_FIBER = 95
let I_CLOTH = 96
//  Swords (best one counts) and armor (best one counts).
let sword_items = [47, 48, 49, 50, 67]
let sword_damage = [2, 3, 4, 6, 10]
let armor_items = [51, 52, 53, 54]
//  Gear you keep on you (never put in a chest).
function is_gear(gear_item: number) {
    return gear_item >= I_PICK_WOOD && gear_item <= I_CHARM || gear_item >= 47 && gear_item <= 54 || gear_item >= I_VINE_BOOTS
}

function weapon_damage(): number {
    
    best_damage = 1 + Math.idiv(pick_tier(), 2)
    for (let sword_i = 0; sword_i < sword_items.length; sword_i++) {
        if (inv[sword_items[sword_i]] > 0) {
            best_damage = Math.max(best_damage, sword_damage[sword_i])
        }
        
    }
    return best_damage
}

let best_damage = 0
function armor_level(): number {
    
    best_armor = 0
    for (let armor_i = 0; armor_i < armor_items.length; armor_i++) {
        if (inv[armor_items[armor_i]] > 0) {
            best_armor = armor_i + 1
        }
        
    }
    return best_armor
}

let best_armor = 0
//  Every hit on the player goes through here, so armor always counts.
function hurt_player(hurt_amount: number) {
    
    if (hurt_amount > 0) {
        hurt_until = game.runtime() + 800
        player_health.value += 0 - Math.max(1, Math.round(hurt_amount * (1 - 0.15 * armor_level())))
        sfx_hurt()
        scene.cameraShake(2, 150)
    }
    
}

//  =====================================================================
//   WHAT EACH BLOCK DROPS, HOW LONG IT TAKES AND WHICH PICKAXE IT NEEDS
//   (tier 0 = hands, 1 = wood, 2 = copper, 3 = iron, 4 = gold)
//  =====================================================================
let mine_tiles : Image[] = []
let mine_item : number[] = []
let mine_min : number[] = []
let mine_max : number[] = []
let mine_time : number[] = []
let mine_tier : number[] = []
function add_mine(tile: Image, item: number, min_amount: number, max_amount: number, time_ms: number, tier: number) {
    mine_tiles.push(tile)
    mine_item.push(item)
    mine_min.push(min_amount)
    mine_max.push(max_amount)
    mine_time.push(time_ms)
    mine_tier.push(tier)
}

function add_mine_list(tile_list: Image[], item: number, min_amount: number, max_amount: number, time_ms: number, tier: number) {
    for (let mine_entry of tile_list) {
        add_mine(mine_entry, item, min_amount, max_amount, time_ms, tier)
    }
}

add_mine_list([assets.tile`
    myTile26
    `, assets.tile`
    myTile28
    `, assets.tile`
    myTile2
    `, assets.tile`
    myTile66
    `, assets.tile`
    myTile71
    `, assets.tile`
    myTile84
    `, assets.tile`
    myTile46
    `, assets.tile`
    sw_myTile26
    `, assets.tile`
    sw_myTile28
    `, assets.tile`
    sw_myTile2
    `, assets.tile`
    sw_myTile66
    `, assets.tile`
    sw_myTile71
    `, assets.tile`
    sw_myTile84
    `, assets.tile`
    sw_myTile46
    `], I_FIBER, 0, 1, 0, 0)
add_mine_list([assets.tile`
    myTile1
    `, assets.tile`
    myTile15
    `, assets.tile`
    myTile64
    `, assets.tile`
    myTile65
    `, assets.tile`
    myTile61
    `, assets.tile`
    myTile60
    `], I_DIRT, 1, 2, 300, 0)
add_mine_list([assets.tile`
    myTile24
    `, assets.tile`
    myTile25
    `, assets.tile`
    myTile62
    `, assets.tile`
    myTile63
    `, assets.tile`
    myTile75
    `, assets.tile`
    myTile76
    `], I_DIRT, 1, 1, 150, 0)
add_mine(assets.tile`
    myTile13
    `, I_STONE, 1, 2, 700, 0)
add_mine(assets.tile`
    gravel
    `, I_STONE, 1, 1, 450, 0)
add_mine(assets.tile`
    mushGrass
    `, I_STONE, 1, 1, 600, 0)
add_mine(assets.tile`
    myTile14
    `, I_BLKSTONE, 1, 2, 900, 0)
add_mine_list([assets.tile`
    myTile16
    `, assets.tile`
    myTile53
    `, assets.tile`
    myTile55
    `, assets.tile`
    myTile56
    `, assets.tile`
    myTile57
    `], I_BLKSTONE, 1, 1, 1200, 1)
add_mine_list([assets.tile`
    myTile3
    `, assets.tile`
    myTile6
    `], 38, 1, 1, 1200, 1)
add_mine(assets.tile`
    oreCopper
    `, I_COPPER_ORE, 1, 2, 900, 1)
add_mine(assets.tile`
    oreIron
    `, I_IRON_ORE, 1, 2, 1200, 2)
add_mine(assets.tile`
    oreGold
    `, I_GOLD_ORE, 1, 2, 1500, 3)
add_mine(assets.tile`
    ledgeStone
    `, 31, 1, 1, 500, 0)
add_mine_list([assets.tile`
    myTile10
    `, assets.tile`
    myTile11
    `, assets.tile`
    myTile91
    `, assets.tile`
    myTile70
    `, assets.tile`
    myTile79
    `, assets.tile`
    myTile80
    `, assets.tile`
    myTile74
    `, assets.tile`
    myTile86
    `, assets.tile`
    myTile87
    `, assets.tile`
    myTile43
    `, assets.tile`
    myTile41
    `, assets.tile`
    myTile45
    `, assets.tile`
    myTile67
    `, assets.tile`
    myTile68
    `, assets.tile`
    myTile69
    `], I_WOOD, 2, 4, 500, 0)
add_mine_list([assets.tile`
    mushStem
    `, assets.tile`
    mushCapL
    `, assets.tile`
    mushCap
    `, assets.tile`
    mushCapR
    `], I_MUSHROOM, 1, 2, 300, 0)
add_mine_list([assets.tile`
    myTile12
    `, assets.tile`
    myTile20
    `, assets.tile`
    myTile49
    `, assets.tile`
    leafTL
    `, assets.tile`
    leafT
    `, assets.tile`
    leafTR
    `, assets.tile`
    myTile81
    `, assets.tile`
    myTile82
    `, assets.tile`
    myTile83
    `, assets.tile`
    myTile77
    `, assets.tile`
    myTile78
    `, assets.tile`
    myTile95
    `, assets.tile`
    myTile94
    `, assets.tile`
    myTile96
    `, assets.tile`
    myTile47
    `], I_SEED, -3, 1, 100, 0)
add_mine_list([assets.tile`
    myTile26
    `, assets.tile`
    myTile28
    `, assets.tile`
    myTile2
    `, assets.tile`
    myTile66
    `, assets.tile`
    myTile71
    `, assets.tile`
    myTile84
    `, assets.tile`
    myTile46
    `, assets.tile`
    myTile42
    `, assets.tile`
    myTile39
    `, assets.tile`
    myTile52
    `, assets.tile`
    myTile33
    `, assets.tile`
    myTile4
    `, assets.tile`
    myTile29
    `, assets.tile`
    myTile31
    `, assets.tile`
    myTile32
    `, assets.tile`
    myTile48
    `, assets.tile`
    myTile51
    `, assets.tile`
    myTile58
    `, assets.tile`
    myTile59
    `], I_SEED, -6, 1, 0, 0)
add_mine(assets.tile`
    glowShroom
    `, 39, 1, 1, 0, 0)
add_mine(assets.tile`
    myTile92
    `, I_CARROT, 1, 3, 0, 0)
add_mine(assets.tile`
    carrotSprout
    `, I_CARROT, 1, 1, 0, 0)
add_mine(assets.tile`
    sapling
    `, I_SEED, 1, 1, 0, 0)
add_mine(assets.tile`
    myTile19
    `, I_STICKS, 2, 3, 0, 0)
add_mine(assets.tile`
    torch
    `, I_TORCH, 1, 1, 0, 0)
add_mine(assets.tile`
    myTile8
    `, 5, 1, 1, 700, 0)
add_mine(assets.tile`
    myTile7
    `, 6, 1, 1, 900, 0)
add_mine(assets.tile`
    myTile17
    `, 7, 1, 1, 300, 0)
add_mine(assets.tile`
    myTile18
    `, 8, 1, 1, 400, 0)
add_mine(assets.tile`
    myTile23
    `, 9, 1, 1, 400, 0)
add_mine_list([assets.tile`
    myTile21
    `, assets.tile`
    myTile22
    `], 10, 1, 1, 400, 0)
add_mine(assets.tile`
    myTile9
    `, I_TABLE, 1, 1, 400, 0)
add_mine(assets.tile`
    furnace
    `, I_FURNACE, 1, 1, 600, 0)
add_mine(assets.tile`
    chest
    `, I_CHEST, 1, 1, 400, 0)
add_mine(assets.tile`
    bed
    `, I_BED, 1, 1, 400, 0)
add_mine(assets.tile`
    woodPlatform
    `, 30, 1, 1, 300, 0)
add_mine_list([assets.tile`
    ruinBrick
    `, assets.tile`
    ruinMoss
    `, assets.tile`
    ruinIce
    `, assets.tile`
    ruinCinder
    `], I_BRICK, 1, 1, 1500, 2)
add_mine(assets.tile`
    oreCrystal
    `, I_CRYSTAL, 1, 2, 1800, 3)
add_mine(assets.tile`
    campfire
    `, I_CAMPFIRE, 1, 1, 300, 0)
add_mine(assets.tile`
    crystalLamp
    `, I_LAMP, 1, 1, 300, 0)
add_mine_list([assets.tile`
    caveWeb
    `, assets.tile`
    caveVine
    `], I_STICKS, 0, 1, 100, 0)
add_mine(assets.tile`
    caveCrystal
    `, I_CRYSTAL, 1, 1, 600, 0)
add_mine(assets.tile`
    mineCart
    `, I_IRON_ORE, 2, 3, 800, 1)
add_mine(assets.tile`
    skeleton
    `, I_STICKS, 0, 0, 200, 0)
add_mine(assets.tile`
    snowPrint
    `, I_DIRT, 1, 2, 300, 0)
add_mine(assets.tile`
    spawner
    `, I_BRICK, 2, 2, 1500, 2)
add_mine_list([assets.tile`
    bookshelf
    `, assets.tile`
    weaponRack
    `, assets.tile`
    barrel
    `], I_WOOD, 1, 2, 400, 0)
add_mine(assets.tile`
    banner
    `, I_HIDE, 0, 1, 200, 0)
add_mine(assets.tile`
    rail
    `, I_IRON_ORE, 0, 1, 400, 0)
add_mine_list([assets.tile`
    spikes
    `, assets.tile`
    spikesIce
    `], I_IRON_ORE, 0, 1, 600, 1)
add_mine(assets.tile`
    clayBricks
    `, 73, 1, 1, 900, 0)
add_mine(assets.tile`
    cobble
    `, 74, 1, 1, 700, 0)
add_mine(assets.tile`
    mossStone
    `, 75, 1, 1, 700, 0)
add_mine(assets.tile`
    iceBricks
    `, 76, 1, 1, 700, 0)
add_mine(assets.tile`
    glass
    `, 77, 1, 1, 300, 0)
add_mine(assets.tile`
    thatch
    `, 78, 1, 1, 300, 0)
add_mine(assets.tile`
    ironBlock
    `, 79, 1, 1, 1500, 2)
add_mine(assets.tile`
    goldBlock
    `, 80, 1, 1, 1500, 3)
add_mine(assets.tile`
    stoneBacking
    `, 81, 1, 1, 400, 0)
add_mine(assets.tile`
    brickBacking
    `, 82, 1, 1, 400, 0)
add_mine(assets.tile`
    window
    `, 83, 1, 1, 300, 0)
add_mine_list([assets.tile`
    doorClosed
    `, assets.tile`
    doorOpen
    `], 84, 1, 1, 400, 0)
add_mine(assets.tile`
    ladder
    `, 85, 1, 1, 300, 0)
add_mine(assets.tile`
    fence
    `, 86, 1, 1, 300, 0)
add_mine(assets.tile`
    lantern
    `, 87, 1, 1, 200, 0)
add_mine(assets.tile`
    bookshelfP
    `, 88, 1, 1, 400, 0)
add_mine(assets.tile`
    barrelP
    `, 89, 1, 1, 400, 0)
add_mine(assets.tile`
    bannerP
    `, 90, 1, 1, 200, 0)
add_mine(assets.tile`
    sand
    `, I_SAND, 1, 1, 300, 0)
add_mine(assets.tile`
    clay
    `, I_CLAYBALL, 1, 2, 400, 0)
add_mine(assets.tile`
    iceBlock
    `, I_ICE, 1, 1, 600, 1)
add_mine(assets.tile`
    mossRock
    `, I_MOSS, 1, 2, 600, 0)
//  Objects that can stand in front of a wall (a torch on a stone wall, a chest in a cave...).
//  Each pair of wall + object has its own tile: comp_tiles[wall * 15 + object].
let comp_objs = [assets.tile`
    torch
    `, assets.tile`
    lantern
    `, assets.tile`
    crystalLamp
    `, assets.tile`
    campfire
    `, assets.tile`
    myTile9
    `, assets.tile`
    furnace
    `, assets.tile`
    chest
    `, assets.tile`
    bed
    `, assets.tile`
    doorClosed
    `, assets.tile`
    doorOpen
    `, assets.tile`
    ladder
    `, assets.tile`
    fence
    `, assets.tile`
    bookshelfP
    `, assets.tile`
    barrelP
    `, assets.tile`
    bannerP
    `]
let comp_obj_items = [I_TORCH, I_LANTERN, I_LAMP, I_CAMPFIRE, I_TABLE, I_FURNACE, I_CHEST, I_BED, I_DOOR, -1, I_LADDER, 86, 88, 89, 90]
let comp_backs = [assets.tile`
    myTile17
    `, assets.tile`
    stoneBacking
    `, assets.tile`
    brickBacking
    `, assets.tile`
    myTile35
    `, assets.tile`
    ruinBg
    `]
let comp_back_items = [7, 81, 82]
let comp_tiles = [assets.tile`
    on_myTile17_torch
    `, assets.tile`
    on_myTile17_lantern
    `, assets.tile`
    on_myTile17_crystalLamp
    `, assets.tile`
    on_myTile17_campfire
    `, assets.tile`
    on_myTile17_myTile9
    `, assets.tile`
    on_myTile17_furnace
    `, assets.tile`
    on_myTile17_chest
    `, assets.tile`
    on_myTile17_bed
    `, assets.tile`
    on_myTile17_doorClosed
    `, assets.tile`
    on_myTile17_doorOpen
    `, assets.tile`
    on_myTile17_ladder
    `, assets.tile`
    on_myTile17_fence
    `, assets.tile`
    on_myTile17_bookshelfP
    `, assets.tile`
    on_myTile17_barrelP
    `, assets.tile`
    on_myTile17_bannerP
    `, assets.tile`
    on_stoneBacking_torch
    `, assets.tile`
    on_stoneBacking_lantern
    `, assets.tile`
    on_stoneBacking_crystalLamp
    `, assets.tile`
    on_stoneBacking_campfire
    `, assets.tile`
    on_stoneBacking_myTile9
    `, assets.tile`
    on_stoneBacking_furnace
    `, assets.tile`
    on_stoneBacking_chest
    `, assets.tile`
    on_stoneBacking_bed
    `, assets.tile`
    on_stoneBacking_doorClosed
    `, assets.tile`
    on_stoneBacking_doorOpen
    `, assets.tile`
    on_stoneBacking_ladder
    `, assets.tile`
    on_stoneBacking_fence
    `, assets.tile`
    on_stoneBacking_bookshelfP
    `, assets.tile`
    on_stoneBacking_barrelP
    `, assets.tile`
    on_stoneBacking_bannerP
    `, assets.tile`
    on_brickBacking_torch
    `, assets.tile`
    on_brickBacking_lantern
    `, assets.tile`
    on_brickBacking_crystalLamp
    `, assets.tile`
    on_brickBacking_campfire
    `, assets.tile`
    on_brickBacking_myTile9
    `, assets.tile`
    on_brickBacking_furnace
    `, assets.tile`
    on_brickBacking_chest
    `, assets.tile`
    on_brickBacking_bed
    `, assets.tile`
    on_brickBacking_doorClosed
    `, assets.tile`
    on_brickBacking_doorOpen
    `, assets.tile`
    on_brickBacking_ladder
    `, assets.tile`
    on_brickBacking_fence
    `, assets.tile`
    on_brickBacking_bookshelfP
    `, assets.tile`
    on_brickBacking_barrelP
    `, assets.tile`
    on_brickBacking_bannerP
    `, assets.tile`
    on_myTile35_torch
    `, assets.tile`
    on_myTile35_lantern
    `, assets.tile`
    on_myTile35_crystalLamp
    `, assets.tile`
    on_myTile35_campfire
    `, assets.tile`
    on_myTile35_myTile9
    `, assets.tile`
    on_myTile35_furnace
    `, assets.tile`
    on_myTile35_chest
    `, assets.tile`
    on_myTile35_bed
    `, assets.tile`
    on_myTile35_doorClosed
    `, assets.tile`
    on_myTile35_doorOpen
    `, assets.tile`
    on_myTile35_ladder
    `, assets.tile`
    on_myTile35_fence
    `, assets.tile`
    on_myTile35_bookshelfP
    `, assets.tile`
    on_myTile35_barrelP
    `, assets.tile`
    on_myTile35_bannerP
    `, assets.tile`
    on_ruinBg_torch
    `, assets.tile`
    on_ruinBg_lantern
    `, assets.tile`
    on_ruinBg_crystalLamp
    `, assets.tile`
    on_ruinBg_campfire
    `, assets.tile`
    on_ruinBg_myTile9
    `, assets.tile`
    on_ruinBg_furnace
    `, assets.tile`
    on_ruinBg_chest
    `, assets.tile`
    on_ruinBg_bed
    `, assets.tile`
    on_ruinBg_doorClosed
    `, assets.tile`
    on_ruinBg_doorOpen
    `, assets.tile`
    on_ruinBg_ladder
    `, assets.tile`
    on_ruinBg_fence
    `, assets.tile`
    on_ruinBg_bookshelfP
    `, assets.tile`
    on_ruinBg_barrelP
    `, assets.tile`
    on_ruinBg_bannerP
    `]
for (let comp_i = 0; comp_i < comp_tiles.length; comp_i++) {
    if (comp_i % 15 == 9) {
        add_mine(comp_tiles[comp_i], I_DOOR, 1, 1, 400, 0)
    } else {
        add_mine(comp_tiles[comp_i], comp_obj_items[comp_i % 15], 1, 1, 300, 0)
    }
    
}
function comp_index(comp_loc: tiles.Location): number {
    return comp_tiles.indexOf(tiles.tileImageAtLocation(comp_loc))
}

//  Is this object here (on its own, or in front of a wall)?
function obj_is(obj_loc: tiles.Location, obj_tile: Image): boolean {
    if (tile_is(obj_loc, obj_tile)) {
        return true
    }
    
    return comp_index(obj_loc) >= 0 && comp_objs[comp_index(obj_loc) % 15] == obj_tile
}

//  Which wall is here (with nothing in front of it)? -1 if none.
function back_index(wall_loc: tiles.Location): number {
    
    found_back = -1
    for (let back_i = 0; back_i < comp_backs.length; back_i++) {
        if (tile_is(wall_loc, comp_backs[back_i])) {
            found_back = back_i
        }
        
    }
    return found_back
}

let found_back = 0
//  Which object is standing here on its own (no wall behind it)? -1 if none.
function lone_obj_index(lone_loc: tiles.Location): number {
    
    found_obj = -1
    for (let lone_i = 0; lone_i < comp_objs.length; lone_i++) {
        if (tile_is(lone_loc, comp_objs[lone_i])) {
            found_obj = lone_i
        }
        
    }
    return found_obj
}

let found_obj = 0
function place_composite(comp_back: number, comp_obj: number) {
    
    tiles.setTileAt(place_spot, comp_tiles[comp_back * 15 + comp_obj])
    tiles.setWallAt(place_spot, comp_obj == 8)
    record_change(place_spot)
    inv[selected_item] = inv[selected_item] - 1
    if (comp_obj <= 3) {
        remove_location(torches, place_spot)
        torches.push(place_spot)
        torch_placed = true
    }
    
    select.startEffect(effects.ashes, 150)
    sfx_place()
    block_changed(place_spot)
    mark_hud_dirty()
}

//  Opens or closes a door (on its own or in front of a wall).
function toggle_door(door_spot2: tiles.Location, open_it: boolean) {
    if (comp_index(door_spot2) >= 0) {
        if (open_it) {
            tiles.setTileAt(door_spot2, comp_tiles[Math.idiv(comp_index(door_spot2), 15) * 15 + 9])
        } else {
            tiles.setTileAt(door_spot2, comp_tiles[Math.idiv(comp_index(door_spot2), 15) * 15 + 8])
        }
        
    } else if (open_it) {
        tiles.setTileAt(door_spot2, assets.tile`
    doorOpen
    `)
    } else {
        tiles.setTileAt(door_spot2, assets.tile`
    doorClosed
    `)
    }
    
    tiles.setWallAt(door_spot2, !open_it)
    record_change(door_spot2)
    if (open_it) {
        music.play(music.createSoundEffect(WaveShape.Square, 300, 200, 120, 0, 120, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
    } else {
        music.play(music.createSoundEffect(WaveShape.Square, 200, 120, 140, 0, 120, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
    }
    
    block_changed(door_spot2)
}

add_mine_list([assets.tile`
    sw_myTile26
    `, assets.tile`
    sw_myTile28
    `, assets.tile`
    sw_myTile2
    `, assets.tile`
    sw_myTile66
    `, assets.tile`
    sw_myTile71
    `, assets.tile`
    sw_myTile84
    `, assets.tile`
    sw_myTile46
    `, assets.tile`
    sw_myTile42
    `, assets.tile`
    sw_myTile39
    `, assets.tile`
    sw_myTile52
    `, assets.tile`
    sw_myTile33
    `], I_SEED, -6, 1, 0, 0)
add_mine_list([assets.tile`
    tentTL
    `, assets.tile`
    tentTR
    `, assets.tile`
    tentBL
    `, assets.tile`
    tentBR
    `], I_HIDE, 0, 1, 300, 0)
//  blocks that are solid when the world is made
let solid_tiles = [assets.tile`
    myTile1
    `, assets.tile`
    myTile15
    `, assets.tile`
    myTile64
    `, assets.tile`
    myTile65
    `, assets.tile`
    myTile61
    `, assets.tile`
    myTile60
    `, assets.tile`
    myTile13
    `, assets.tile`
    myTile14
    `, assets.tile`
    myTile16
    `, assets.tile`
    myTile53
    `, assets.tile`
    myTile55
    `, assets.tile`
    myTile56
    `, assets.tile`
    myTile57
    `, assets.tile`
    myTile3
    `, assets.tile`
    myTile6
    `, assets.tile`
    oreCopper
    `, assets.tile`
    oreIron
    `, assets.tile`
    oreGold
    `, assets.tile`
    mushGrass
    `, assets.tile`
    ledgeStone
    `, assets.tile`
    woodPlatform
    `, assets.tile`
    ruinBrick
    `, assets.tile`
    ruinMoss
    `, assets.tile`
    ruinIce
    `, assets.tile`
    ruinCinder
    `, assets.tile`
    oreCrystal
    `, assets.tile`
    dungeonMoss
    `, assets.tile`
    dungeonIce
    `, assets.tile`
    dungeonDark
    `, assets.tile`
    dungeonCinder
    `, assets.tile`
    dungeonDoor
    `, assets.tile`
    dartTrap
    `, assets.tile`
    iceDripper
    `, assets.tile`
    ventFire
    `, assets.tile`
    gloomTrap
    `, assets.tile`
    sand
    `, assets.tile`
    clay
    `, assets.tile`
    iceBlock
    `, assets.tile`
    mossRock
    `, assets.tile`
    gravel
    `]
//  Finds a block in the mining table. Returns -1 if it can't be mined.
function find_mine(loc: tiles.Location): number {
    
    found_tile = tiles.tileImageAtLocation(loc)
    for (let mine_i = 0; mine_i < mine_tiles.length; mine_i++) {
        if (mine_tiles[mine_i].equals(found_tile)) {
            return mine_i
        }
        
    }
    return -1
}

function tile_is(loc: tiles.Location, tile: Image): boolean {
    return tiles.tileImageAtLocation(loc).equals(tile)
}

//  =====================================================================
//   CRAFTING RECIPES  (station: 0 = anywhere, 1 = crafting table, 2 = furnace)
//  =====================================================================
let recipe_result : number[] = []
let recipe_amount : number[] = []
let recipe_a : number[] = []
let recipe_a_count : number[] = []
let recipe_b : number[] = []
let recipe_b_count : number[] = []
let recipe_station : number[] = []
function add_recipe(result: number, amount: number, a: number, a_count: number, b: number, b_count: number, station: number) {
    recipe_result.push(result)
    recipe_amount.push(amount)
    recipe_a.push(a)
    recipe_a_count.push(a_count)
    recipe_b.push(b)
    recipe_b_count.push(b_count)
    recipe_station.push(station)
}

add_recipe(I_TABLE, 1, I_WOOD, 6, -1, 0, 0)
add_recipe(I_TORCH, 4, I_WOOD, 1, I_STICKS, 1, 0)
add_recipe(I_TORCH, 8, I_GEL, 1, I_STICKS, 1, 0)
add_recipe(30, 4, I_WOOD, 2, -1, 0, 0)
add_recipe(I_PICK_WOOD, 1, I_WOOD, 8, I_STICKS, 3, 1)
add_recipe(I_FURNACE, 1, I_STONE, 15, I_WOOD, 3, 1)
add_recipe(I_CHEST, 1, I_WOOD, 8, I_STICKS, 2, 1)
add_recipe(I_BED, 1, I_WOOD, 10, I_HIDE, 3, 1)
add_recipe(5, 2, I_STONE, 4, -1, 0, 1)
add_recipe(6, 2, I_BLKSTONE, 4, -1, 0, 1)
add_recipe(7, 4, I_WOOD, 3, -1, 0, 1)
add_recipe(8, 4, I_WOOD, 3, -1, 0, 1)
add_recipe(9, 4, I_WOOD, 3, -1, 0, 1)
add_recipe(10, 4, I_WOOD, 3, -1, 0, 1)
add_recipe(I_COPPER_BAR, 1, I_COPPER_ORE, 2, I_WOOD, 1, 2)
add_recipe(I_IRON_BAR, 1, I_IRON_ORE, 2, I_WOOD, 1, 2)
add_recipe(I_GOLD_BAR, 1, I_GOLD_ORE, 2, I_WOOD, 1, 2)
add_recipe(I_PICK_COPPER, 1, I_COPPER_BAR, 6, I_STICKS, 2, 1)
add_recipe(I_PICK_IRON, 1, I_IRON_BAR, 6, I_STICKS, 2, 1)
add_recipe(I_PICK_GOLD, 1, I_GOLD_BAR, 6, I_STICKS, 2, 1)
add_recipe(I_COAT, 1, I_HIDE, 5, -1, 0, 1)
add_recipe(I_COAT, 1, I_SHARD, 3, I_HIDE, 1, 1)
add_recipe(I_CHARM, 1, I_EMBER, 5, I_GOLD_BAR, 2, 1)
add_recipe(I_COOKED, 1, I_MEAT, 1, I_WOOD, 1, 2)
add_recipe(I_STEW, 1, I_CARROT, 2, I_MUSHROOM, 2, 1)
add_recipe(I_TONIC, 1, I_GEL, 2, 39, 1, 1)
add_recipe(I_CAMPFIRE, 1, I_WOOD, 6, I_STONE, 4, 0)
add_recipe(I_LAMP, 2, I_CRYSTAL, 1, I_IRON_BAR, 1, 1)
add_recipe(I_BRICK, 2, I_STONE, 2, I_BLKSTONE, 2, 1)
add_recipe(47, 1, I_COPPER_BAR, 5, I_WOOD, 2, 1)
add_recipe(48, 1, I_IRON_BAR, 5, I_WOOD, 2, 1)
add_recipe(49, 1, I_GOLD_BAR, 5, I_WOOD, 2, 1)
add_recipe(50, 1, I_CRYSTAL, 8, I_GOLD_BAR, 3, 1)
add_recipe(I_WARDEN_BLADE, 1, 50, 1, I_CORE + 3, 1, 1)
add_recipe(51, 1, I_HIDE, 8, -1, 0, 1)
add_recipe(52, 1, I_COPPER_BAR, 10, -1, 0, 1)
add_recipe(53, 1, I_IRON_BAR, 10, -1, 0, 1)
add_recipe(54, 1, I_GOLD_BAR, 10, I_HIDE, 2, 1)
add_recipe(I_IDOL, 1, I_GEL, 6, I_BRICK, 3, 1)
add_recipe(I_IDOL + 1, 1, I_SHARD, 4, I_CORE, 1, 1)
add_recipe(I_IDOL + 2, 1, I_CRYSTAL, 5, I_CORE + 1, 1, 1)
add_recipe(I_IDOL + 3, 1, I_EMBER, 6, I_CORE + 2, 1, 1)
add_recipe(73, 4, I_CLAYBALL, 2, -1, 0, 2)
add_recipe(74, 4, I_STONE, 4, -1, 0, 0)
add_recipe(75, 4, I_STONE, 4, I_MOSS, 1, 1)
add_recipe(76, 4, I_ICE, 2, -1, 0, 1)
add_recipe(77, 2, I_SAND, 2, I_WOOD, 1, 2)
add_recipe(78, 4, I_FIBER, 4, -1, 0, 1)
add_recipe(79, 1, I_IRON_BAR, 4, -1, 0, 1)
add_recipe(80, 1, I_GOLD_BAR, 4, -1, 0, 1)
add_recipe(81, 4, I_STONE, 2, -1, 0, 1)
add_recipe(82, 4, 73, 2, -1, 0, 1)
add_recipe(83, 2, 77, 2, I_WOOD, 1, 1)
add_recipe(84, 1, I_WOOD, 6, -1, 0, 1)
add_recipe(85, 4, I_WOOD, 2, I_STICKS, 4, 1)
add_recipe(86, 4, I_WOOD, 2, I_STICKS, 2, 1)
add_recipe(87, 2, I_IRON_BAR, 1, 77, 1, 1)
add_recipe(88, 1, I_WOOD, 4, I_CLOTH, 2, 1)
add_recipe(89, 1, I_WOOD, 5, I_COPPER_BAR, 1, 1)
add_recipe(90, 1, I_CLOTH, 2, I_STICKS, 1, 1)
add_recipe(I_CLOTH, 1, I_FIBER, 3, -1, 0, 1)
let station_names = ["", " [table]", " [furnace]"]
//  =====================================================================
//   GAME STATE
//  =====================================================================
let player1 : Sprite = null
let select : Sprite = null
let crack : Sprite = null
let player_health : StatusBarSprite = null
let hunger_bar : StatusBarSprite = null
let temp_bar : StatusBarSprite = null
let statusbar : StatusBarSprite = null
let myMenu : miniMenu.MenuSprite = null
let world_gen_done = 0
let inmenu = 0
let secworld = 0
let secnum = 1
let world = 0
let tilemaps : tiles.TileMapData[] = []
let tilemap_1 : tiles.TileMapData = null
let load_p = 0
let selected_item = 0
let spawn_world = 0
let spawn_col = 127
let spawn_x = 0
let spawn_y = 0
let has_bed = false
let bed_world = 0
let bed_col = 0
let bed_row = 0
let storm = 0
let storm_size = 0
let rain_ : Sprite = null
let DAY_LENGTH = 600
let time_of_day = 0
let sky_level = 10
let found_tile : Image = null
let UW_ROW = 200
let song = 0
function pick_song() {
    
    song = 0
}

function pick_tier(): number {
    if (inv[I_PICK_CINDER] > 0) {
        return 5
    }
    
    if (inv[I_PICK_GOLD] > 0) {
        return 4
    }
    
    if (inv[I_PICK_IRON] > 0) {
        return 3
    }
    
    if (inv[I_PICK_COPPER] > 0) {
        return 2
    }
    
    if (inv[I_PICK_WOOD] > 0) {
        return 1
    }
    
    return 0
}

function is_night() {
    return time_of_day >= DAY_LENGTH * 0.6 && time_of_day < DAY_LENGTH * 0.95
}

//  =====================================================================
//   LIGHTING
//   Light goes from 0 (black) to 10 (daylight). Around the camera the game
//   works out sky light, glow from the underworld and mushroom caves, the
//   player's lantern and torches, spreads it out (walls block more light),
//   then draws soft dithered shadows on one overlay sprite. It only redraws
//   when something changes.
//  =====================================================================
let LIGHT_PAD = 2
let LIGHT_MARGIN = 4
let LIGHT_DRAW_W = 21 + LIGHT_PAD * 2
let LIGHT_DRAW_H = 16 + LIGHT_PAD * 2
let LIGHT_W = LIGHT_DRAW_W + LIGHT_MARGIN * 2
let LIGHT_H = LIGHT_DRAW_H + LIGHT_MARGIN * 2
let light_overlay : Sprite = null
let light_image : Image = null
let light_grid : number[] = []
let light_cost : number[] = []
let sky_row : number[] = []
let light_dirty = true
let next_light_time = 0
let light_c0 = 0
let light_r0 = 0
let last_light_pcol = -1
let last_light_prow = -1
let shades_small = [assets.image`
    shadeS1
    `, assets.image`
    shadeS2
    `, assets.image`
    shadeS3
    `, assets.image`
    shadeS4
    `, assets.image`
    shadeS5
    `, assets.image`
    shadeS6
    `, assets.image`
    shadeS7
    `]
let shades_large = [assets.image`
    shadeL1
    `, assets.image`
    shadeL2
    `, assets.image`
    shadeL3
    `, assets.image`
    shadeL4
    `, assets.image`
    shadeL5
    `, assets.image`
    shadeL6
    `, assets.image`
    shadeL7
    `]
function set_lighting(mode: number) {
    
    lighting_mode = mode
    if (light_overlay) {
        light_overlay.setFlag(SpriteFlag.Invisible, lighting_mode != 1)
    }
    
    lightfx.setEnabled(lighting_mode == 2)
    light_dirty = true
}

function update_sky_column(col: number) {
    
    sky_scan = 0
    while (sky_scan < 255 && !tiles.tileAtLocationIsWall(tiles.getTileLocation(col, sky_scan))) {
        sky_scan += 1
    }
    sky_row[col] = sky_scan
}

let sky_scan = 0
function compute_sky_rows() {
    
    sky_row = []
    for (let index50 = 0; index50 < 255; index50++) {
        sky_row.push(255)
    }
    for (let col2 = 0; col2 < 255; col2++) {
        update_sky_column(col2)
    }
}

function in_mushroom_zone(zcol: number, zrow: number): boolean {
    if (world >= mush_x0.length) {
        return false
    }
    
    return zcol >= mush_x0[world] && (zcol <= mush_x1[world] && (zrow >= mush_y0[world] && zrow <= mush_y1[world]))
}

function add_point_light(light_col: number, light_row: number, strength: number) {
    
    light_gx = light_col - light_c0
    light_gy = light_row - light_r0
    if (light_gx >= 0 && (light_gx < LIGHT_W && (light_gy >= 0 && light_gy < LIGHT_H))) {
        light_cell = light_gy * LIGHT_W + light_gx
        light_grid[light_cell] = Math.max(light_grid[light_cell], strength)
    }
    
}

let light_cell = 0
let light_gx = 0
let light_gy = 0
let light_wcol = 0
let light_wrow = 0
let light_value = 0
function update_lighting() {
    
    if (bg_zone == 0 && (bg_phase == 2 && bg_biome == 2)) {
        aurora_light = 6
    } else {
        aurora_light = 0
    }
    
    light_c0 = Math.trunc(scene.cameraProperty(CameraProperty.Left) / 16) - LIGHT_PAD - LIGHT_MARGIN
    light_r0 = Math.trunc(scene.cameraProperty(CameraProperty.Top) / 16) - LIGHT_PAD - LIGHT_MARGIN
    //  1. where light starts, and how hard each cell is for light to pass
    light_cell = 0
    for (let light_y = 0; light_y < LIGHT_H; light_y++) {
        light_wrow = light_r0 + light_y
        for (let light_x = 0; light_x < LIGHT_W; light_x++) {
            light_wcol = light_c0 + light_x
            if (light_wcol < 0 || light_wcol > 254 || light_wrow > 254) {
                light_grid[light_cell] = 0
                light_cost[light_cell] = 2
            } else if (light_wrow < 0) {
                light_grid[light_cell] = sky_level
                light_cost[light_cell] = 1
            } else {
                if (tiles.tileAtLocationIsWall(tiles.getTileLocation(light_wcol, light_wrow))) {
                    light_cost[light_cell] = 1.6
                } else {
                    light_cost[light_cell] = 1
                }
                
                if (light_wrow < sky_row[light_wcol]) {
                    light_grid[light_cell] = Math.max(sky_level, aurora_light)
                } else if (light_cost[light_cell] == 1 && light_wrow >= UW_ROW) {
                    light_grid[light_cell] = 9
                } else if (light_cost[light_cell] == 1 && in_mushroom_zone(light_wcol, light_wrow)) {
                    light_grid[light_cell] = 6
                } else if (light_cost[light_cell] == 1 && lighting_mode == 2) {
                    light_grid[light_cell] = 3
                } else {
                    light_grid[light_cell] = 0
                }
                
            }
            
            light_cell += 1
        }
    }
    //  2. the player's lantern and every torch in this section
    if (warden && boss_type == 2) {
        //  the Gloom Lantern swallows your light; only its lure shines
        add_point_light(player1.tilemapLocation().column, player1.tilemapLocation().row, 4)
        add_point_light(warden.tilemapLocation().column, warden.tilemapLocation().row, 10)
    } else if (inv[I_GLOOM_LENS] > 0) {
        add_point_light(player1.tilemapLocation().column, player1.tilemapLocation().row, 12)
    } else {
        add_point_light(player1.tilemapLocation().column, player1.tilemapLocation().row, lantern_strength())
        if (warden) {
            add_point_light(warden.tilemapLocation().column, warden.tilemapLocation().row, 9)
        }
        
    }
    
    for (let torch_spot of torches) {
        if (tile_is(torch_spot, assets.tile`
    crystalLamp
    `)) {
            add_point_light(torch_spot.column, torch_spot.row, 12)
        } else {
            add_point_light(torch_spot.column, torch_spot.row, 10 - torch_flick(torch_spot))
        }
        
    }
    for (let glow_spot of glow_spots) {
        add_point_light(glow_spot.column, glow_spot.row, 5)
    }
    //  3. spread the light (down-right sweep, then up-left sweep, twice)
    for (let light_pass = 0; light_pass < 2; light_pass++) {
        light_cell = 0
        for (let light_y2 = 0; light_y2 < LIGHT_H; light_y2++) {
            for (let light_x2 = 0; light_x2 < LIGHT_W; light_x2++) {
                light_value = light_grid[light_cell]
                if (light_x2 > 0) {
                    light_value = Math.max(light_value, light_grid[light_cell - 1] - light_cost[light_cell])
                }
                
                if (light_y2 > 0) {
                    light_value = Math.max(light_value, light_grid[light_cell - LIGHT_W] - light_cost[light_cell])
                    if (light_x2 > 0) {
                        light_value = Math.max(light_value, light_grid[light_cell - LIGHT_W - 1] - light_cost[light_cell] * 1.41)
                    }
                    
                    if (light_x2 < LIGHT_W - 1) {
                        light_value = Math.max(light_value, light_grid[light_cell - LIGHT_W + 1] - light_cost[light_cell] * 1.41)
                    }
                    
                }
                
                light_grid[light_cell] = light_value
                light_cell += 1
            }
        }
        light_cell = LIGHT_W * LIGHT_H - 1
        for (let light_y3 = 0; light_y3 < LIGHT_H; light_y3++) {
            for (let light_x3 = 0; light_x3 < LIGHT_W; light_x3++) {
                light_value = light_grid[light_cell]
                if (light_x3 > 0) {
                    light_value = Math.max(light_value, light_grid[light_cell + 1] - light_cost[light_cell])
                }
                
                if (light_y3 > 0) {
                    light_value = Math.max(light_value, light_grid[light_cell + LIGHT_W] - light_cost[light_cell])
                    if (light_x3 > 0) {
                        light_value = Math.max(light_value, light_grid[light_cell + LIGHT_W + 1] - light_cost[light_cell] * 1.41)
                    }
                    
                    if (light_x3 < LIGHT_W - 1) {
                        light_value = Math.max(light_value, light_grid[light_cell + LIGHT_W - 1] - light_cost[light_cell] * 1.41)
                    }
                    
                }
                
                light_grid[light_cell] = light_value
                light_cell += -1
            }
        }
    }
    //  4. draw the shadows
    if (lighting_mode == 2) {
        lightfx.update(light_grid, LIGHT_W, LIGHT_H, light_c0, light_r0)
        return
    }
    
    light_image.fill(0)
    for (let light_y4 = 0; light_y4 < LIGHT_DRAW_H; light_y4++) {
        for (let light_x4 = 0; light_x4 < LIGHT_DRAW_W; light_x4++) {
            light_cell = (light_y4 + LIGHT_MARGIN) * LIGHT_W + (light_x4 + LIGHT_MARGIN)
            if (lighting_mode == 2) {
                //  smooth: each block is split in four and blended with its neighbours
                draw_shade(light_x4 * 16, light_y4 * 16, (2 * light_grid[light_cell] + light_grid[light_cell - 1] + light_grid[light_cell - LIGHT_W]) / 4, true)
                draw_shade(light_x4 * 16 + 8, light_y4 * 16, (2 * light_grid[light_cell] + light_grid[light_cell + 1] + light_grid[light_cell - LIGHT_W]) / 4, true)
                draw_shade(light_x4 * 16, light_y4 * 16 + 8, (2 * light_grid[light_cell] + light_grid[light_cell - 1] + light_grid[light_cell + LIGHT_W]) / 4, true)
                draw_shade(light_x4 * 16 + 8, light_y4 * 16 + 8, (2 * light_grid[light_cell] + light_grid[light_cell + 1] + light_grid[light_cell + LIGHT_W]) / 4, true)
            } else {
                draw_shade(light_x4 * 16, light_y4 * 16, light_grid[light_cell], false)
            }
            
        }
    }
    light_overlay.left = (light_c0 + LIGHT_MARGIN) * 16
    light_overlay.top = (light_r0 + LIGHT_MARGIN) * 16
}

let shade_level = 0
function draw_shade(sx: number, sy: number, value: number, small: boolean) {
    
    shade_level = Math.round(8 - value)
    if (shade_level >= 8) {
        if (small) {
            light_image.fillRect(sx, sy, 8, 8, 15)
        } else {
            light_image.fillRect(sx, sy, 16, 16, 15)
        }
        
    } else if (shade_level >= 1) {
        if (small) {
            light_image.drawTransparentImage(shades_small[shade_level - 1], sx, sy)
        } else {
            light_image.drawTransparentImage(shades_large[shade_level - 1], sx, sy)
        }
        
    }
    
}

function make_light_overlay() {
    
    light_grid = []
    light_cost = []
    for (let index51 = 0; index51 < LIGHT_W * LIGHT_H; index51++) {
        light_grid.push(0)
        light_cost.push(1)
    }
    light_image = image.create(LIGHT_DRAW_W * 16, LIGHT_DRAW_H * 16)
    light_overlay = sprites.create(light_image, SpriteKind.light)
    light_overlay.setFlag(SpriteFlag.Ghost, true)
    light_overlay.z = 50
    set_lighting(lighting_mode)
}

function mark_light_dirty() {
    
    light_dirty = true
}

//  Redraw the light when something changed (at most 8 times a second).
game.onUpdate(function on_update_lighting() {
    
    if (world_gen_done == 1 && lighting_mode > 0) {
        if (player1.tilemapLocation().column != last_light_pcol || player1.tilemapLocation().row != last_light_prow) {
            last_light_pcol = player1.tilemapLocation().column
            last_light_prow = player1.tilemapLocation().row
            light_dirty = true
        }
        
        if (Math.abs(Math.trunc(scene.cameraProperty(CameraProperty.Left) / 16) - LIGHT_PAD - LIGHT_MARGIN - light_c0) >= LIGHT_PAD || Math.abs(Math.trunc(scene.cameraProperty(CameraProperty.Top) / 16) - LIGHT_PAD - LIGHT_MARGIN - light_r0) >= LIGHT_PAD) {
            light_dirty = true
            next_light_time = 0
        }
        
        if (light_dirty && game.runtime() >= next_light_time) {
            light_dirty = false
            next_light_time = game.runtime() + 120
            update_lighting()
        }
        
    }
    
})
//  =====================================================================
//   BACKGROUNDS (parallax layers that follow the biome, depth and time)
//  =====================================================================
let blank_image = assets.image`
    blank
    `
let bg_key = -1
let bg_biome = 0
let bg_zone = 0
let bg_phase = 0
let sky_images = [assets.image`
    bgSkyDay
    `, assets.image`
    bgSkySunset
    `, assets.image`
    bgSkyNight
    `]
let mountain_images = [assets.image`
    bgMtnPlains
    `, assets.image`
    bgMtnJungle
    `, assets.image`
    bgMtnTundra
    `]
let hill_images = [assets.image`
    bgHillPlains
    `, assets.image`
    bgHillJungle
    `, assets.image`
    bgHillTundra
    `]
function start_backgrounds() {
    scene.setBackgroundColor(15)
    scroller.scrollBackgroundWithCamera(scroller.CameraScrollMode.OnlyHorizontal, scroller.BackgroundLayer.Layer0)
    scroller.scrollBackgroundWithCamera(scroller.CameraScrollMode.OnlyHorizontal, scroller.BackgroundLayer.Layer1)
    scroller.scrollBackgroundWithCamera(scroller.CameraScrollMode.OnlyHorizontal, scroller.BackgroundLayer.Layer2)
    scroller.setCameraScrollingMultipliers(0.15, 0, scroller.BackgroundLayer.Layer1)
    scroller.setCameraScrollingMultipliers(0.35, 0, scroller.BackgroundLayer.Layer2)
}

//  Which surface biome is under this column? 0 plains, 1 jungle, 2 tundra, -1 unknown.
function biome_at(bcol: number): number {
    
    if (sky_row[bcol] >= 255) {
        return -1
    }
    
    biome_spot = tiles.getTileLocation(bcol, sky_row[bcol])
    if (tile_is(biome_spot, assets.tile`
    myTile15
    `) || tile_is(biome_spot, assets.tile`
    myTile1
    `)) {
        return 0
    }
    
    if (tile_is(biome_spot, assets.tile`
    myTile65
    `) || tile_is(biome_spot, assets.tile`
    myTile64
    `)) {
        return 1
    }
    
    if (tile_is(biome_spot, assets.tile`
    myTile60
    `) || (tile_is(biome_spot, assets.tile`
    myTile61
    `) || tile_is(biome_spot, assets.tile`
    snowPrint
    `))) {
        return 2
    }
    
    return -1
}

let biome_spot : tiles.Location = null
game.onUpdateInterval(250, function on_update_interval_background() {
    
    if (world_gen_done == 1) {
        if (player1.y >= (UW_ROW - 6) * 16) {
            bg_zone = 3
        } else if (in_mushroom_zone(player1.tilemapLocation().column, player1.tilemapLocation().row)) {
            bg_zone = 2
        } else if (player1.tilemapLocation().row > sky_row[player1.tilemapLocation().column] + 8) {
            bg_zone = 1
        } else {
            bg_zone = 0
            if (biome_at(player1.tilemapLocation().column) >= 0) {
                bg_biome = biome_at(player1.tilemapLocation().column)
            }
            
        }
        
        if (time_of_day < DAY_LENGTH * 0.5 || time_of_day >= DAY_LENGTH * 0.97) {
            bg_phase = 0
        } else if (time_of_day < DAY_LENGTH * 0.6 || time_of_day >= DAY_LENGTH * 0.9) {
            bg_phase = 1
        } else {
            bg_phase = 2
        }
        
        if (bg_zone == 1 && last_zone != 1) {
            cave_entered = game.runtime()
        }
        
        last_zone = bg_zone
        current_bg = bg_zone * 10 + bg_biome
        if (warden) {
            play_music(10)
        } else if (bg_zone == 0 && storm == 1) {
            play_music(8)
        } else if (bg_zone == 0 && bg_phase == 2) {
            play_music(3)
        } else if (bg_zone == 0 && bg_phase == 1) {
            play_music(9)
        } else if (bg_zone == 0) {
            play_music(bg_biome)
        } else if (bg_zone == 1 && game.runtime() - cave_entered < 45000 && sprites.allOfKind(SpriteKind.Enemy).length == 0) {
            //  caves start quiet: just drips and echoes, until something shows up
            play_music(11)
        } else {
            play_music(3 + bg_zone)
        }
        
        if (bg_zone * 100 + bg_biome * 10 + bg_phase != bg_key) {
            bg_key = bg_zone * 100 + bg_biome * 10 + bg_phase
            if (bg_zone == 0) {
                if (bg_phase == 2 && bg_biome == 2) {
                    scroller.setLayerImage(scroller.BackgroundLayer.Layer0, assets.image`
    bgSkyAurora
    `)
                } else {
                    scroller.setLayerImage(scroller.BackgroundLayer.Layer0, sky_images[bg_phase])
                }
                
                scroller.setLayerImage(scroller.BackgroundLayer.Layer1, mountain_images[bg_biome])
                scroller.setLayerImage(scroller.BackgroundLayer.Layer2, hill_images[bg_biome])
                scroller.setCameraScrollingMultipliers(0, 0, scroller.BackgroundLayer.Layer0)
            } else {
                if (bg_zone == 1) {
                    scroller.setLayerImage(scroller.BackgroundLayer.Layer0, assets.image`
    bgCave
    `)
                } else if (bg_zone == 2) {
                    scroller.setLayerImage(scroller.BackgroundLayer.Layer0, assets.image`
    bgMushroom
    `)
                } else {
                    scroller.setLayerImage(scroller.BackgroundLayer.Layer0, assets.image`
    bgUnderworld
    `)
                }
                
                scroller.setLayerImage(scroller.BackgroundLayer.Layer1, blank_image)
                scroller.setLayerImage(scroller.BackgroundLayer.Layer2, blank_image)
                scroller.setCameraScrollingMultipliers(0.3, 0, scroller.BackgroundLayer.Layer0)
            }
            
        }
        
    }
    
})
let current_bg = 0
//  =====================================================================
//   SECTIONS, TORCHES, FARMING
//  =====================================================================
let torches : tiles.Location[] = []
let saplings : tiles.Location[] = []
let carrot_sprouts : tiles.Location[] = []
let mush_x0 : number[] = []
let mush_x1 : number[] = []
let mush_y0 : number[] = []
let mush_y1 : number[] = []
//  Re-reads things that belong to the current world section.
function load_section_state() {
    
    sprites.destroyAllSpritesOfKind(SpriteKind.Enemy)
    sprites.destroyAllSpritesOfKind(SpriteKind.animal)
    compute_sky_rows()
    if (warden) {
        boss_leave()
    }
    
    torches = tiles.getTilesByType(assets.tile`
    torch
    `)
    for (let fire_spot of tiles.getTilesByType(assets.tile`
    campfire
    `)) {
        torches.push(fire_spot)
    }
    for (let lantern_spot of tiles.getTilesByType(assets.tile`
    lantern
    `)) {
        torches.push(lantern_spot)
    }
    for (let light_back = 0; light_back < 5; light_back++) {
        for (let light_obj = 0; light_obj < 4; light_obj++) {
            for (let wall_light of tiles.getTilesByType(comp_tiles[light_back * 15 + light_obj])) {
                torches.push(wall_light)
            }
        }
    }
    for (let lamp_spot of tiles.getTilesByType(assets.tile`
    crystalLamp
    `)) {
        torches.push(lamp_spot)
    }
    load_atmosphere_state()
    load_dungeon_state()
    walls.setSection(world)
    saplings = tiles.getTilesByType(assets.tile`
    sapling
    `)
    carrot_sprouts = tiles.getTilesByType(assets.tile`
    carrotSprout
    `)
    mark_light_dirty()
}

function remove_location(loc_list: tiles.Location[], loc: tiles.Location) {
    
    rm_index = loc_list.length - 1
    while (rm_index >= 0) {
        if (loc_list[rm_index].column == loc.column && loc_list[rm_index].row == loc.row) {
            loc_list.removeAt(rm_index)
        }
        
        rm_index += -1
    }
}

let rm_index = 0
function block_changed(loc: tiles.Location) {
    update_sky_column(loc.column)
    mark_light_dirty()
}

//  Walking off the left or right edge of a sectional world moves you to the next section.
function switch_section(direction: number, enter_col: number) {
    
    section_row = player1.tilemapLocation().row
    world += direction
    if (world >= tilemaps.length) {
        world = 0
    }
    
    if (world < 0) {
        world = tilemaps.length - 1
    }
    
    tiles.setCurrentTilemap(tilemaps[world])
    //  make a safe 2-block gap to arrive in (never removes the floor)
    for (let gap_i = 0; gap_i < 2; gap_i++) {
        if (tiles.tileAtLocationIsWall(tiles.getTileLocation(enter_col, section_row - gap_i))) {
            tiles.setTileAt(tiles.getTileLocation(enter_col, section_row - gap_i), assets.tile`
    transparency16
    `)
            tiles.setWallAt(tiles.getTileLocation(enter_col, section_row - gap_i), false)
        }
        
    }
    tiles.placeOnTile(player1, tiles.getTileLocation(enter_col, section_row))
    player1.vy = 0
    load_section_state()
    color.startFade(color.Black, color.originalPalette, 350)
    say_section()
    save_game(false)
    music.play(music.createSoundEffect(WaveShape.Sine, 200, 900, 90, 0, 400, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
}

let section_row = 0
//  How far this section is from the one you started in (sections wrap around the world).
function sec_dist(): number {
    if (secworld == 0) {
        return 0
    }
    
    return Math.min(world, secnum - world)
}

function say_section() {
    if (sec_dist() == 0) {
        player1.sayText("Section " + ("" + (world + 1)) + " / " + ("" + secnum) + "   Home", 2500)
    } else {
        player1.sayText("Section " + ("" + (world + 1)) + " / " + ("" + secnum) + "   Danger " + ("" + sec_dist()), 2500)
    }
    
}

game.onUpdate(function on_update_sections() {
    if (secworld == 1 && (world_gen_done == 1 && inmenu == 0)) {
        if (player1.x < 10 && controller.left.isPressed()) {
            timer.throttle("section", 600, function on_throttle_left() {
                switch_section(1, 253)
            })
        } else if (player1.x > 255 * 16 - 10 && controller.right.isPressed()) {
            timer.throttle("section", 600, function on_throttle_right() {
                switch_section(-1, 1)
            })
        }
        
    }
    
})
//  Grows a plains tree (with a 3x2 crown) on the given spot.
function grow_tree(base: tiles.Location) {
    
    tiles.setTileAt(base, assets.tile`
    myTile10
    `)
    tree_spot = base
    tree_grown = 0
    tree_height = randint(2, 4)
    while (tree_grown < tree_height && tile_is(tree_spot.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    transparency16
    `)) {
        tree_spot = tree_spot.getNeighboringLocation(CollisionDirection.Top)
        if (Math.percentChance(70)) {
            tiles.setTileAt(tree_spot, assets.tile`
    myTile11
    `)
        } else {
            tiles.setTileAt(tree_spot, assets.tile`
    myTile91
    `)
        }
        
        tree_grown += 1
    }
    if (tile_is(tree_spot.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    transparency16
    `)) {
        tree_spot = tree_spot.getNeighboringLocation(CollisionDirection.Top)
        place_if_air(tree_spot, assets.tile`
    myTile12
    `)
        place_if_air(tree_spot.getNeighboringLocation(CollisionDirection.Left), assets.tile`
    myTile49
    `)
        place_if_air(tree_spot.getNeighboringLocation(CollisionDirection.Right), assets.tile`
    myTile20
    `)
        tree_spot = tree_spot.getNeighboringLocation(CollisionDirection.Top)
        place_if_air(tree_spot, assets.tile`
    leafT
    `)
        place_if_air(tree_spot.getNeighboringLocation(CollisionDirection.Left), assets.tile`
    leafTL
    `)
        place_if_air(tree_spot.getNeighboringLocation(CollisionDirection.Right), assets.tile`
    leafTR
    `)
    }
    
    block_changed(base)
}

let tree_spot : tiles.Location = null
let tree_grown = 0
let tree_height = 0
function place_if_air(loc: tiles.Location, tile: Image) {
    if (tile_is(loc, assets.tile`
    transparency16
    `)) {
        tiles.setTileAt(loc, tile)
    }
    
}

//  =====================================================================
//   HUD: bars, sun/moon, hotbar, pickup messages
//  =====================================================================
let hud_dirty = true
let hotbar_img : Image = null
let hotbar : Sprite = null
let hotbar_items : number[] = []
let hotbar_texts : TextSprite[] = []
let sun_icon : Sprite = null
function make_hud() {
    let hud_text: TextSprite;
    
    player_health = statusbars.create(70, 6, StatusBarKind.Health)
    player_health.setColor(7, 2)
    player_health.setBarBorder(1, 15)
    player_health.setLabel("HP", 1)
    player_health.setPosition(60, 8)
    hunger_bar = statusbars.create(70, 6, StatusBarKind.Energy)
    hunger_bar.setColor(4, 12)
    hunger_bar.setBarBorder(1, 15)
    hunger_bar.setLabel("FOOD", 1)
    hunger_bar.setPosition(60, 17)
    temp_bar = statusbars.create(70, 6, StatusBarKind.temperature)
    temp_bar.setColor(5, 9)
    temp_bar.setBarBorder(1, 15)
    temp_bar.setLabel("HEAT", 1)
    temp_bar.setPosition(60, 26)
    temp_bar.value = 50
    sun_icon = sprites.create(assets.image`
    sun
    `, SpriteKind.hud)
    sun_icon.setFlag(SpriteFlag.RelativeToCamera, true)
    sun_icon.setFlag(SpriteFlag.Ghost, true)
    sun_icon.setPosition(116, 17)
    sun_icon.z = 150
    hotbar_img = image.create(9 * 22 + 2, 24)
    hotbar = sprites.create(hotbar_img, SpriteKind.hud)
    hotbar.setFlag(SpriteFlag.RelativeToCamera, true)
    hotbar.setFlag(SpriteFlag.Ghost, true)
    hotbar.setPosition(160, 225)
    hotbar.z = 150
    for (let slot = 0; slot < 9; slot++) {
        hud_text = textsprite.create("", 0, 1)
        hud_text.setOutline(1, 15)
        hud_text.setFlag(SpriteFlag.RelativeToCamera, true)
        hud_text.setFlag(SpriteFlag.Ghost, true)
        hud_text.z = 151
        hotbar_texts.push(hud_text)
    }
}

let hud_text : TextSprite = null
//  The hotbar shows the first 9 things you own that can be placed.
function redraw_hud() {
    let slot_x: number;
    
    hud_dirty = false
    hotbar_items = []
    for (let item_id = 0; item_id < item_names.length; item_id++) {
        if (item_place[item_id] && (inv[item_id] > 0 && hotbar_items.length < 9)) {
            hotbar_items.push(item_id)
        }
        
    }
    hotbar_img.fill(0)
    for (let slot2 = 0; slot2 < 9; slot2++) {
        slot_x = slot2 * 22
        if (slot2 < hotbar_items.length && hotbar_items[slot2] == selected_item) {
            //  the selected slot: lit up, with a bright double frame
            hotbar_img.fillRect(slot_x + 1, 1, 20, 22, 11)
            hotbar_img.fillRect(slot_x + 2, 2, 18, 20, 12)
            hotbar_img.drawRect(slot_x, 0, 22, 24, 5)
            hotbar_img.drawRect(slot_x + 1, 1, 20, 22, 4)
        } else {
            //  bevelled slot: dark inside, light top-left edge, shadow bottom-right
            hotbar_img.fillRect(slot_x + 1, 2, 20, 20, 15)
            hotbar_img.fillRect(slot_x + 2, 3, 18, 18, 12)
            hotbar_img.drawLine(slot_x + 2, 3, slot_x + 19, 3, 11)
            hotbar_img.drawLine(slot_x + 2, 3, slot_x + 2, 20, 11)
            hotbar_img.drawLine(slot_x + 2, 20, slot_x + 19, 20, 15)
            hotbar_img.drawLine(slot_x + 19, 4, slot_x + 19, 20, 15)
        }
        
        if (slot2 < hotbar_items.length) {
            hotbar_img.drawTransparentImage(item_icons[hotbar_items[slot2]], slot2 * 22 + 3, 4)
            hotbar_texts[slot2].setText("" + inv[hotbar_items[slot2]])
        } else {
            hotbar_texts[slot2].setText("")
        }
        
        //  counts sit in the bottom-right corner of the slot
        hotbar_texts[slot2].right = 160 - 99 + slot2 * 22 + 21
        hotbar_texts[slot2].bottom = 236
    }
    show_selected_name()
}

let shown_item = -1
let item_label : TextSprite = null
//  When you pick a different item, its name pops up above the hotbar for a moment.
function show_selected_name() {
    
    if (selected_item != shown_item) {
        shown_item = selected_item
        if (item_label) {
            sprites.destroy(item_label)
        }
        
        if (inv[selected_item] > 0) {
            item_label = textsprite.create(item_names[selected_item], 0, 5)
            item_label.setOutline(1, 15)
            item_label.setFlag(SpriteFlag.RelativeToCamera, true)
            item_label.setFlag(SpriteFlag.Ghost, true)
            item_label.setPosition(160, 205)
            item_label.z = 152
            item_label.lifespan = 1400
        }
        
    }
    
}

let low_hp_beat = false
game.onUpdateInterval(450, function on_update_interval_low_hp() {
    
    if (world_gen_done == 1 && player_health && player_health.value > 0 && player_health.value <= 25) {
        low_hp_beat = !low_hp_beat
        if (low_hp_beat) {
            player_health.setColor(2, 15)
            music.play(music.createSoundEffect(WaveShape.Sine, 90, 60, 160, 0, 90, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
        } else {
            player_health.setColor(7, 2)
        }
        
    } else if (player_health && low_hp_beat) {
        low_hp_beat = false
        player_health.setColor(7, 2)
    }
    
})
function mark_hud_dirty() {
    
    hud_dirty = true
}

game.onUpdate(function on_update_hud() {
    if (world_gen_done == 1 && hud_dirty) {
        redraw_hud()
    }
    
})
function popup(text: string) {
    let popup_text: TextSprite;
    if (pickup_messages == 1) {
        popup_text = textsprite.create(text, 0, 1)
        popup_text.setOutline(1, 15)
        popup_text.setPosition(player1.x, player1.y - 16)
        popup_text.vy = -18
        popup_text.lifespan = 900
        popup_text.z = 160
        popup_text.setFlag(SpriteFlag.Ghost, true)
    }
    
}

let popup_text : TextSprite = null
function give(item: number, amount: number) {
    if (amount > 0) {
        timer.throttle("pickup", 150, function sfx_pickup() {
            music.play(music.createSoundEffect(WaveShape.Sine, 988, 988, 96, 0, 50, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
            timer.after(50, function on_after_pickup_2() {
                music.play(music.createSoundEffect(WaveShape.Sine, 1319, 1480, 96, 0, 70, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
            })
        })
        inv[item] = inv[item] + amount
        popup("+" + ("" + amount) + " " + item_names[item])
        mark_hud_dirty()
    }
    
}

//  =====================================================================
//   MENUS
//  =====================================================================
function style_menu_look(menu: miniMenu.MenuSprite, title: string, width: number, height: number) {
    menu.setTitle(title)
    menu.z = 200
    menu.setFlag(SpriteFlag.RelativeToCamera, true)
    menu.setMenuStyleProperty(miniMenu.MenuStyleProperty.Border, 1)
    menu.setMenuStyleProperty(miniMenu.MenuStyleProperty.BorderColor, 13)
    menu.setMenuStyleProperty(miniMenu.MenuStyleProperty.BackgroundColor, 12)
    menu.setMenuStyleProperty(miniMenu.MenuStyleProperty.ScrollIndicatorColor, 5)
    menu.setStyleProperty(miniMenu.StyleKind.Default, miniMenu.StyleProperty.Foreground, 1)
    menu.setStyleProperty(miniMenu.StyleKind.Default, miniMenu.StyleProperty.Background, 12)
    menu.setStyleProperty(miniMenu.StyleKind.Selected, miniMenu.StyleProperty.Foreground, 15)
    menu.setStyleProperty(miniMenu.StyleKind.Selected, miniMenu.StyleProperty.Background, 5)
    menu.setStyleProperty(miniMenu.StyleKind.Title, miniMenu.StyleProperty.Foreground, 5)
    menu.setStyleProperty(miniMenu.StyleKind.Title, miniMenu.StyleProperty.Background, 12)
    menu.setStyleProperty(miniMenu.StyleKind.DefaultAndSelected, miniMenu.StyleProperty.Padding, 2)
    menu.setDimensions(width, height)
    menu.x = 160
    menu.y = 120
}

function style_menu(menu: miniMenu.MenuSprite, title: string, width: number, height: number) {
    style_menu_look(menu, title, width, height)
    menu.onButtonPressed(controller.B, function on_menu_b(selection7: any, selectedIndex7: any) {
        close_menus()
    })
}

function open_menu_start() {
    
    inmenu = 1
    sfx_menu()
    sprites.destroyAllSpritesOfKind(SpriteKind.MiniMenu)
}

//  Closes every menu. Movement comes back a moment later so the same key press
//  doesn't also make the player jump or open another menu.
function close_menus() {
    sprites.destroyAllSpritesOfKind(SpriteKind.MiniMenu)
    timer.after(150, function on_after_close() {
        
        inmenu = 0
    })
}

//  Text boxes and splash screens hide the world for a moment. dialog_open tells the
//  background loops to wait until they are closed.
let dialog_open = 0
function show_text(dialog_text: string, dialog_layout: number) {
    
    dialog_open += 1
    game.showLongText(dialog_text, dialog_layout)
    dialog_open += -1
}

function show_splash(splash_title: string, splash_sub: string) {
    
    dialog_open += 1
    game.splash(splash_title, splash_sub)
    dialog_open += -1
}

function show_help() {
    show_text("PHONE / CONTROLLER\n" + `D-pad: move (up = jump) and aim at the block next to you. Diagonals work, e.g. down + right.
` + `A: hold to mine, tap to attack
` + `B: tap to place the chosen block or use a chest, bed, table or furnace
` + "Hold B: menu (inventory, build, crafting, eat, settings)", DialogLayout.Full)
    show_text("KEYBOARD + MOUSE\n" + `Move: A / D or arrows    Jump: W or Up
` + `Mouse: aim    Left click: mine / attack
` + `Right click: place or use
` + `1-9: hotbar    Tab: inventory    C: crafting
` + "F: eat    M: menu    H: help", DialogLayout.Full)
    show_text("SURVIVAL TIPS\n" + `Keep the orange FOOD bar up: press F to eat meat, mushrooms or carrots.
` + `HEAT is your body warmth. The tundra is cold, the underworld is hot.
` + `Make a crafting table (C), then a wood pickaxe. Better pickaxes mine faster and can break harder ore.
` + `Smelt ore into bars in a furnace. Torches keep the dark away. Sleep in a bed to skip the night.
` + "Backing walls and windows go BEHIND blocks and furniture. Mine an empty spot to take a wall down.", DialogLayout.Full)
    show_text("THE UNCHARTED\n" + `A lost expedition came here before you. Find their signs at camps, ruins and dungeons (B to read). Every sign has a different note.
` + `Four Wardens wait at the end of dungeons: under the jungle and ice temples, deep in the caves, and in the underworld.
` + `Find the dungeon key, open the big door, then use an idol on the altar. Each Warden drops a core and a power.
` + `V: map    J: expedition log
` + "Big worlds: the land carries on from section to section. Sections far from home are more dangerous, but richer.", DialogLayout.Full)
}

//  ---------------- Build list (B button) ----------------
let build_choices : number[] = []
function open_build_list() {
    
    open_menu_start()
    build_choices = []
    let build_entries : miniMenu.MenuItem[] = []
    for (let item_id2 = 0; item_id2 < item_names.length; item_id2++) {
        if (item_place[item_id2] && inv[item_id2] > 0) {
            build_choices.push(item_id2)
            build_entries.push(miniMenu.createMenuItem(item_names[item_id2] + " x" + ("" + inv[item_id2]), item_icons[item_id2]))
        }
        
    }
    if (build_choices.length == 0) {
        build_entries.push(miniMenu.createMenuItem("Nothing to place yet - go mine!"))
    }
    
    myMenu = miniMenu.createMenuFromArray(build_entries)
    style_menu(myMenu, "Build   A: pick   B: close", 236, 170)
    myMenu.onButtonPressed(controller.A, function on_build_pick(selection2: any, selectedIndex2: number) {
        
        close_menus()
        if (selectedIndex2 < build_choices.length) {
            selected_item = build_choices[selectedIndex2]
            mark_hud_dirty()
            player1.sayText("tap B or right click to place", 1500)
        }
        
    })
}

//  B button: tap to place / use, hold for the game menu (works on phones too).
let b_down_time = 0
let b_valid = false
controller.B.onEvent(ControllerButtonEvent.Pressed, function on_b_pressed() {
    
    b_down_time = game.runtime()
    b_valid = inmenu == 0 && world_gen_done == 1
    if (map_open) {
        close_map()
    }
    
})
controller.B.onEvent(ControllerButtonEvent.Released, function on_b_released() {
    
    if (b_valid && (inmenu == 0 && game.runtime() - b_down_time < 400)) {
        place_or_use()
    }
    
    b_valid = false
})
game.onUpdate(function on_update_b_hold() {
    
    if (b_valid && (controller.B.isPressed() && game.runtime() - b_down_time >= 400)) {
        b_valid = false
        open_game_menu()
    }
    
})
//  Everything in one place, for players without a keyboard.
function open_game_menu() {
    
    open_menu_start()
    myMenu = miniMenu.createMenu(miniMenu.createMenuItem("Inventory"), miniMenu.createMenuItem("Choose block to place"), miniMenu.createMenuItem("Crafting"), miniMenu.createMenuItem("Eat"), miniMenu.createMenuItem("Settings"), miniMenu.createMenuItem("Controls and help"), miniMenu.createMenuItem("Back to game"), miniMenu.createMenuItem("Expedition log"), miniMenu.createMenuItem("Save game"), miniMenu.createMenuItem("Map"))
    style_menu(myMenu, "Menu   A: pick   B: close", 200, 170)
    myMenu.onButtonPressed(controller.A, function on_game_menu_pick(selection10: any, selectedIndex10: any) {
        close_menus()
        timer.after(160, function on_after_menu() {
            if (selectedIndex10 == 0) {
                open_inventory()
            } else if (selectedIndex10 == 1) {
                open_build_list()
            } else if (selectedIndex10 == 2) {
                open_crafting()
            } else if (selectedIndex10 == 3) {
                eat()
            } else if (selectedIndex10 == 4) {
                open_settings()
            } else if (selectedIndex10 == 5) {
                show_help()
            } else if (selectedIndex10 == 7) {
                open_journal()
            } else if (selectedIndex10 == 8) {
                save_game(true)
            } else if (selectedIndex10 == 9) {
                open_map()
            }
            
        })
    })
}

//  ---------------- Inventory (Tab) ----------------
let inv_choices : number[] = []
function open_inventory() {
    
    open_menu_start()
    inv_choices = []
    let inv_entries : miniMenu.MenuItem[] = []
    inv_entries.push(miniMenu.createMenuItem("Pickaxe: " + ["hands", "wood", "copper", "iron", "gold", "cinder"][pick_tier()] + "   Damage " + ("" + weapon_damage()) + "   Armor " + ("" + armor_level())))
    inv_choices.push(-1)
    for (let item_id3 = 0; item_id3 < item_names.length; item_id3++) {
        if (inv[item_id3] > 0) {
            inv_choices.push(item_id3)
            inv_entries.push(miniMenu.createMenuItem(item_names[item_id3] + " x" + ("" + inv[item_id3]), item_icons[item_id3]))
        }
        
    }
    myMenu = miniMenu.createMenuFromArray(inv_entries)
    style_menu(myMenu, "Inventory   A: use/select   B: close", 260, 180)
    myMenu.onButtonPressed(controller.A, function on_inventory_pick(selection4: any, selectedIndex4: number) {
        
        close_menus()
        if (selectedIndex4 < inv_choices.length && inv_choices[selectedIndex4] >= 0) {
            if (item_place[inv_choices[selectedIndex4]]) {
                selected_item = inv_choices[selectedIndex4]
                mark_hud_dirty()
                player1.sayText("tap B or right click to place", 1500)
            } else if (food_items.indexOf(inv_choices[selectedIndex4]) >= 0) {
                eat_food(food_items.indexOf(inv_choices[selectedIndex4]))
            }
            
        }
        
    })
}

browserEvents.Tab.onEvent(browserEvents.KeyEvent.Pressed, function on_tab_pressed() {
    if (inmenu == 0 && world_gen_done == 1) {
        open_inventory()
    }
    
})
//  ---------------- Crafting (C, or right click a table / furnace) ----------------
function near_tile(tile: Image): boolean {
    for (let near_dy = 0; near_dy < 7; near_dy++) {
        for (let near_dx = 0; near_dx < 9; near_dx++) {
            if (obj_is(tiles.getTileLocation(player1.tilemapLocation().column - 4 + near_dx, player1.tilemapLocation().row - 3 + near_dy), tile)) {
                return true
            }
            
        }
    }
    return false
}

function can_make(recipe: number): boolean {
    if (inv[recipe_a[recipe]] < recipe_a_count[recipe]) {
        return false
    }
    
    if (recipe_b[recipe] >= 0 && inv[recipe_b[recipe]] < recipe_b_count[recipe]) {
        return false
    }
    
    return true
}

let near_table = false
let near_furnace = false
//  Recipe groups shown in the first crafting menu.
let craft_cat_names = ["Stations", "Tools and gear", "Building", "Light", "Smelting", "Food and tonics", "Weapons and armor", "Warden idols"]
let craft_cat_icons = [assets.tile`
    myTile9
    `, assets.image`
    pickWood
    `, assets.tile`
    myTile8
    `, assets.tile`
    torch
    `, assets.image`
    barCopper
    `, assets.image`
    itemCookedMeat
    `, assets.image`
    swordIron
    `, assets.image`
    idolThorn
    `]
//  which group each recipe is in (same order as the recipes above)
let recipe_cat = [0, 3, 3, 2, 1, 0, 0, 0, 2, 2, 2, 2, 2, 2, 4, 4, 4, 1, 1, 1, 1, 1, 1, 5, 5, 5, 3, 3, 2, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 2, 2, 2, 2]
let craft_cat = 0
let craft_recipe = 0
let craft_choices : number[] = []
let craft_amounts : number[] = []
//  Is the station for this recipe close by?
function station_ok(recipe2: number) {
    return recipe_station[recipe2] == 0 || (recipe_station[recipe2] == 1 && near_table || recipe_station[recipe2] == 2 && near_furnace)
}

//  How many times you could make this recipe with what you have.
function max_crafts(recipe3: number): number {
    
    craft_max = Math.idiv(inv[recipe_a[recipe3]], recipe_a_count[recipe3])
    if (recipe_b[recipe3] >= 0) {
        craft_max = Math.min(craft_max, Math.idiv(inv[recipe_b[recipe3]], recipe_b_count[recipe3]))
    }
    
    //  tools and gear: you only ever need one
    if (recipe_cat[recipe3] == 1 || recipe_cat[recipe3] == 6) {
        craft_max = Math.min(craft_max, 1)
    }
    
    return craft_max
}

let craft_max = 0
//  Step 1: pick a group.
function open_crafting() {
    let cat_ready: number;
    
    open_menu_start()
    near_table = near_tile(assets.tile`
    myTile9
    `)
    near_furnace = near_tile(assets.tile`
    furnace
    `)
    let cat_entries : miniMenu.MenuItem[] = []
    for (let cat_id = 0; cat_id < craft_cat_names.length; cat_id++) {
        cat_ready = 0
        for (let recipe_id = 0; recipe_id < recipe_result.length; recipe_id++) {
            if (recipe_cat[recipe_id] == cat_id && (station_ok(recipe_id) && max_crafts(recipe_id) > 0)) {
                cat_ready += 1
            }
            
        }
        if (cat_ready > 0) {
            cat_entries.push(miniMenu.createMenuItem(craft_cat_names[cat_id] + "  (" + ("" + cat_ready) + " ready)", craft_cat_icons[cat_id]))
        } else {
            cat_entries.push(miniMenu.createMenuItem(craft_cat_names[cat_id], craft_cat_icons[cat_id]))
        }
        
    }
    myMenu = miniMenu.createMenuFromArray(cat_entries)
    style_menu(myMenu, "Crafting   A: open   B: close", 236, 130)
    myMenu.onButtonPressed(controller.A, function on_cat_pick(selection11: any, selectedIndex11: number) {
        
        craft_cat = selectedIndex11
        sprites.destroyAllSpritesOfKind(SpriteKind.MiniMenu)
        sfx_menu_select()
        open_recipe_list()
    })
}

//  Step 2: the recipes in that group. "> " means you can make it right now.
function open_recipe_list() {
    let craft_label: string;
    
    craft_choices = []
    let recipe_entries : miniMenu.MenuItem[] = []
    for (let recipe_id2 = 0; recipe_id2 < recipe_result.length; recipe_id2++) {
        if (recipe_cat[recipe_id2] == craft_cat) {
            craft_choices.push(recipe_id2)
            craft_label = item_names[recipe_result[recipe_id2]]
            if (recipe_amount[recipe_id2] > 1) {
                craft_label = "" + recipe_amount[recipe_id2] + " " + craft_label
            }
            
            craft_label = craft_label + ": " + ("" + recipe_a_count[recipe_id2]) + " " + item_names[recipe_a[recipe_id2]]
            if (recipe_b[recipe_id2] >= 0) {
                craft_label = craft_label + ", " + ("" + recipe_b_count[recipe_id2]) + " " + item_names[recipe_b[recipe_id2]]
            }
            
            craft_label = craft_label + station_names[recipe_station[recipe_id2]]
            if (station_ok(recipe_id2) && max_crafts(recipe_id2) > 0) {
                craft_label = "> " + craft_label
            } else {
                craft_label = "  " + craft_label
            }
            
            recipe_entries.push(miniMenu.createMenuItem(craft_label, item_icons[recipe_result[recipe_id2]]))
        }
        
    }
    myMenu = miniMenu.createMenuFromArray(recipe_entries)
    style_menu_look(myMenu, craft_cat_names[craft_cat] + "   A: make   B: back", 304, 180)
    myMenu.onButtonPressed(controller.B, function on_recipe_back(selection12: any, selectedIndex12: any) {
        sprites.destroyAllSpritesOfKind(SpriteKind.MiniMenu)
        sfx_menu_back()
        open_crafting()
    })
    myMenu.onButtonPressed(controller.A, function on_recipe_pick(selection13: any, selectedIndex13: number) {
        
        craft_recipe = craft_choices[selectedIndex13]
        if (recipe_station[craft_recipe] == 1 && !near_table) {
            sfx_error()
            player1.sayText("I need to stand next to a crafting table", 1500)
        } else if (recipe_station[craft_recipe] == 2 && !near_furnace) {
            sfx_error()
            player1.sayText("I need to stand next to a furnace", 1500)
        } else if (max_crafts(craft_recipe) <= 0) {
            sfx_error()
            player1.sayText("Not enough materials yet", 1500)
        } else if (max_crafts(craft_recipe) == 1) {
            sprites.destroyAllSpritesOfKind(SpriteKind.MiniMenu)
            do_craft(craft_recipe, 1)
            open_recipe_list()
        } else {
            sprites.destroyAllSpritesOfKind(SpriteKind.MiniMenu)
            sfx_menu_select()
            open_amount_menu()
        }
        
    })
}

//  Step 3: how many? (1, 5, 10 or as many as you can afford)
function open_amount_menu() {
    
    craft_amounts = []
    let amount_entries : miniMenu.MenuItem[] = []
    for (let amount_option of [1, 5, 10]) {
        if (amount_option < max_crafts(craft_recipe)) {
            craft_amounts.push(amount_option)
            amount_entries.push(miniMenu.createMenuItem("Make " + ("" + amount_option * recipe_amount[craft_recipe]) + " " + item_names[recipe_result[craft_recipe]], item_icons[recipe_result[craft_recipe]]))
        }
        
    }
    craft_amounts.push(max_crafts(craft_recipe))
    amount_entries.push(miniMenu.createMenuItem("Make all I can: " + ("" + max_crafts(craft_recipe) * recipe_amount[craft_recipe]) + " " + item_names[recipe_result[craft_recipe]], item_icons[recipe_result[craft_recipe]]))
    myMenu = miniMenu.createMenuFromArray(amount_entries)
    style_menu_look(myMenu, "How many?   A: make   B: back", 236, 110)
    myMenu.onButtonPressed(controller.B, function on_amount_back(selection14: any, selectedIndex14: any) {
        sprites.destroyAllSpritesOfKind(SpriteKind.MiniMenu)
        sfx_menu_back()
        open_recipe_list()
    })
    myMenu.onButtonPressed(controller.A, function on_amount_pick(selection15: any, selectedIndex15: number) {
        sprites.destroyAllSpritesOfKind(SpriteKind.MiniMenu)
        do_craft(craft_recipe, craft_amounts[selectedIndex15])
        open_recipe_list()
    })
}

//  Uses up the materials and gives you the result `times` times.
function do_craft(recipe4: number, times: number) {
    times = Math.min(times, max_crafts(recipe4))
    if (times > 0) {
        inv[recipe_a[recipe4]] = inv[recipe_a[recipe4]] - recipe_a_count[recipe4] * times
        if (recipe_b[recipe4] >= 0) {
            inv[recipe_b[recipe4]] = inv[recipe_b[recipe4]] - recipe_b_count[recipe4] * times
        }
        
        give(recipe_result[recipe4], recipe_amount[recipe4] * times)
        crafted[recipe_result[recipe4]] = 1
        sfx_craft()
    }
    
}

let craft_label = ""
browserEvents.C.onEvent(browserEvents.KeyEvent.Pressed, function on_c_key_pressed() {
    if (inmenu == 0 && world_gen_done == 1) {
        open_crafting()
    }
    
})
//  ---------------- Chest (all chests share one storage) ----------------
let chest_choices : number[] = []
function open_chest() {
    
    open_menu_start()
    chest_choices = [-1, -2]
    let chest_entries : miniMenu.MenuItem[] = []
    chest_entries.push(miniMenu.createMenuItem("Put everything in"))
    chest_entries.push(miniMenu.createMenuItem("Take everything out"))
    for (let item_id4 = 0; item_id4 < item_names.length; item_id4++) {
        if (chest_inv[item_id4] > 0) {
            chest_choices.push(item_id4)
            chest_entries.push(miniMenu.createMenuItem("Take " + item_names[item_id4] + " x" + ("" + chest_inv[item_id4]), item_icons[item_id4]))
        }
        
    }
    myMenu = miniMenu.createMenuFromArray(chest_entries)
    style_menu(myMenu, "Chest (all chests share it)", 260, 180)
    myMenu.onButtonPressed(controller.A, function on_chest_pick(selection8: any, selectedIndex8: number) {
        close_menus()
        for (let item_id5 = 0; item_id5 < item_names.length; item_id5++) {
            //  tools and the coat stay with you
            if (!is_gear(item_id5)) {
                if (chest_choices[selectedIndex8] == -1) {
                    chest_inv[item_id5] = chest_inv[item_id5] + inv[item_id5]
                    inv[item_id5] = 0
                } else if (chest_choices[selectedIndex8] == -2 || chest_choices[selectedIndex8] == item_id5) {
                    inv[item_id5] = inv[item_id5] + chest_inv[item_id5]
                    chest_inv[item_id5] = 0
                }
                
            }
            
        }
        mark_hud_dirty()
    })
}

//  ---------------- Bed ----------------
function use_bed(bed_loc: tiles.Location) {
    
    has_bed = true
    bed_world = world
    bed_col = bed_loc.column
    bed_row = bed_loc.row
    if (is_night()) {
        play_jingle(17)
        color.startFade(color.originalPalette, color.Black, 600)
        pause(700)
        time_of_day = 0
        color.startFade(color.Black, color.originalPalette, 600)
        player1.sayText("Good morning! Respawn point set.", 2000)
        save_game(false)
    } else {
        player1.sayText("Respawn point set. You can only sleep at night.", 2000)
    }
    
}

//  ---------------- Settings ----------------
function open_settings() {
    
    open_menu_start()
    myMenu = miniMenu.createMenuFromArray([miniMenu.createMenuItem("Lighting: " + lighting_names[lighting_mode]), miniMenu.createMenuItem("Day length: " + ("" + day_minutes_options[day_option]) + " min"), miniMenu.createMenuItem("Difficulty: " + difficulty_names[difficulty]), miniMenu.createMenuItem("Temperature: " + on_off_names[temperature_on]), miniMenu.createMenuItem("Aim with: " + ["Mouse + buttons", "Buttons only"][aim_with_keys]), miniMenu.createMenuItem("Show FPS: " + on_off_names[show_fps]), miniMenu.createMenuItem("Volume: " + volume_names[sound_level]), miniMenu.createMenuItem("Music: " + on_off_names[music_on]), miniMenu.createMenuItem("Music volume: " + music_level_names[music_level]), miniMenu.createMenuItem("Pickup messages: " + on_off_names[pickup_messages]), miniMenu.createMenuItem("Effects and performance..."), miniMenu.createMenuItem("Controls and help"), miniMenu.createMenuItem("Back to game")])
    style_menu(myMenu, "Settings   A: change   B: close", 236, 180)
    myMenu.onButtonPressed(controller.A, function on_settings_pick(selection3: any, selectedIndex3: any) {
        
        close_menus()
        if (selectedIndex3 == 0) {
            lighting_mode = (lighting_mode + 2) % 3
        } else if (selectedIndex3 == 1) {
            day_option = (day_option + 1) % 3
        } else if (selectedIndex3 == 2) {
            difficulty = (difficulty + 1) % 4
        } else if (selectedIndex3 == 3) {
            temperature_on = 1 - temperature_on
        } else if (selectedIndex3 == 4) {
            aim_with_keys = 1 - aim_with_keys
        } else if (selectedIndex3 == 5) {
            show_fps = 1 - show_fps
        } else if (selectedIndex3 == 6) {
            sound_level = (sound_level + 1) % 4
        } else if (selectedIndex3 == 7) {
            music_on = 1 - music_on
        } else if (selectedIndex3 == 8) {
            music_level = (music_level + 1) % 3
            stop_music()
        } else if (selectedIndex3 == 9) {
            pickup_messages = 1 - pickup_messages
        } else if (selectedIndex3 == 10) {
            timer.after(200, open_effects_settings)
        } else if (selectedIndex3 == 11) {
            show_help()
        }
        
        if (selectedIndex3 <= 9) {
            save_settings()
            apply_settings()
            timer.after(200, function on_after_reopen() {
                if (inmenu == 0) {
                    open_settings()
                }
                
            })
        }
        
    })
}

function on_settings_key() {
    if (inmenu == 0 && world_gen_done == 1) {
        open_game_menu()
    }
    
}

controller.menu.onEvent(ControllerButtonEvent.Pressed, on_settings_key)
browserEvents.M.onEvent(browserEvents.KeyEvent.Pressed, on_settings_key)
browserEvents.H.onEvent(browserEvents.KeyEvent.Pressed, function on_h_key_pressed() {
    
    if (world_gen_done == 1 && inmenu == 0) {
        inmenu = 1
        show_help()
        close_menus()
    }
    
})
//  Hotbar keys 1-9
function pick_hotbar(slot3: number) {
    
    if (world_gen_done == 1 && inmenu == 0 && slot3 < hotbar_items.length) {
        selected_item = hotbar_items[slot3]
        mark_hud_dirty()
    }
    
}

browserEvents.One.onEvent(browserEvents.KeyEvent.Pressed, function on_key1() {
    pick_hotbar(0)
})
browserEvents.Two.onEvent(browserEvents.KeyEvent.Pressed, function on_key2() {
    pick_hotbar(1)
})
browserEvents.Three.onEvent(browserEvents.KeyEvent.Pressed, function on_key3() {
    pick_hotbar(2)
})
browserEvents.Four.onEvent(browserEvents.KeyEvent.Pressed, function on_key4() {
    pick_hotbar(3)
})
browserEvents.Five.onEvent(browserEvents.KeyEvent.Pressed, function on_key5() {
    pick_hotbar(4)
})
browserEvents.Six.onEvent(browserEvents.KeyEvent.Pressed, function on_key6() {
    pick_hotbar(5)
})
browserEvents.Seven.onEvent(browserEvents.KeyEvent.Pressed, function on_key7() {
    pick_hotbar(6)
})
browserEvents.Eight.onEvent(browserEvents.KeyEvent.Pressed, function on_key8() {
    pick_hotbar(7)
})
browserEvents.Nine.onEvent(browserEvents.KeyEvent.Pressed, function on_key9() {
    pick_hotbar(8)
})
//  ---------------- Eating (F) ----------------
let food_items = [I_COOKED, I_STEW, I_MEAT, I_CARROT, I_MUSHROOM, I_TONIC]
let food_hunger = [55, 45, 30, 20, 15, 0]
let food_heal = [15, 20, 8, 5, 5, 45]
//  F eats the best food you have. Tonics are drunk when you are hurt and have no food that helps.
function eat() {
    
    food_pick = -1
    if (player_health.value <= 50 && inv[I_TONIC] > 0) {
        food_pick = 5
    } else if (hunger_bar.value < 100) {
        for (let food_i = 0; food_i < 5; food_i++) {
            if (food_pick < 0 && inv[food_items[food_i]] > 0) {
                food_pick = food_i
            }
            
        }
    }
    
    if (food_pick >= 0) {
        eat_food(food_pick)
    } else if (hunger_bar.value >= 100) {
        player1.sayText("I'm full", 1000)
    } else {
        player1.sayText("no food", 1000)
    }
    
}

let food_pick = 0
function eat_food(food_index: number) {
    if (inv[food_items[food_index]] > 0) {
        inv[food_items[food_index]] = inv[food_items[food_index]] - 1
        hunger_bar.value += food_hunger[food_index]
        player_health.value += food_heal[food_index]
        player1.startEffect(effects.hearts, 300)
        sfx_eat()
        mark_hud_dirty()
    }
    
}

browserEvents.F.onEvent(browserEvents.KeyEvent.Pressed, function on_f_key_pressed() {
    if (world_gen_done == 1 && inmenu == 0) {
        eat()
    }
    
})
//  =====================================================================
//   ORIGINAL TERRA UNCHARTED GENERATION AND WEATHER
//  =====================================================================
let cave_seed_col = 0
function make_trees(num: number) {
    statusbar.value += load_p
    pause(100)
    for (let value8 of tiles.getTilesByType(assets.tile`
    myTile15
    `)) {
        if (tiles.tileAtLocationEquals(value8.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    transparency16
    `)) {
            if (wchance(wrand(45, 75))) {
                tiles.setTileAt(value8.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile10
    `)
            }
            
        }
        
    }
    for (let value9 of tiles.getTilesByType(assets.tile`
    myTile10
    `)) {
        if (tiles.tileAtLocationEquals(value9.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    transparency16
    `)) {
            tiles.setTileAt(value9.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile11
    `)
        }
        
    }
    for (let index = 0; index < 2; index++) {
        for (let index2 = 0; index2 < wrand(1, 4); index2++) {
            for (let value10 of tiles.getTilesByType(assets.tile`
    myTile11
    `)) {
                if (tiles.tileAtLocationEquals(value10.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    transparency16
    `)) {
                    if (wchance(50)) {
                        tiles.setTileAt(value10.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile11
    `)
                    } else if (wchance(50)) {
                        tiles.setTileAt(value10.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile91
    `)
                    }
                    
                }
                
            }
        }
    }
    for (let value11 of tiles.getTilesByType(assets.tile`
    myTile11
    `)) {
        if (tiles.tileAtLocationEquals(value11.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    transparency16
    `)) {
            tiles.setTileAt(value11.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile12
    `)
        }
        
    }
    for (let value112 of tiles.getTilesByType(assets.tile`
    myTile91
    `)) {
        if (tiles.tileAtLocationEquals(value112.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    transparency16
    `)) {
            tiles.setTileAt(value112.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile12
    `)
        }
        
    }
    for (let value12 of tiles.getTilesByType(assets.tile`
    myTile12
    `)) {
        if (tiles.tileAtLocationEquals(value12.getNeighboringLocation(CollisionDirection.Right), assets.tile`
    transparency16
    `)) {
            tiles.setTileAt(value12.getNeighboringLocation(CollisionDirection.Right), assets.tile`
    myTile20
    `)
        }
        
        if (tiles.tileAtLocationEquals(value12.getNeighboringLocation(CollisionDirection.Left), assets.tile`
    transparency16
    `)) {
            tiles.setTileAt(value12.getNeighboringLocation(CollisionDirection.Left), assets.tile`
    myTile49
    `)
        }
        
    }
    for (let value82 of tiles.getTilesByType(assets.tile`
    myTile65
    `)) {
        if (tiles.tileAtLocationEquals(value82.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    transparency16
    `)) {
            if (wchance(wrand(30, 75))) {
                tiles.setTileAt(value82.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile70
    `)
            }
            
        }
        
    }
    for (let value83 of tiles.getTilesByType(assets.tile`
    myTile70
    `)) {
        if (tiles.tileAtLocationEquals(value83.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    transparency16
    `)) {
            tiles.setTileAt(value83.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile79
    `)
        }
        
    }
    for (let index3 = 0; index3 < 2; index3++) {
        for (let index4 = 0; index4 < wrand(1, 4); index4++) {
            for (let value102 of tiles.getTilesByType(assets.tile`
    myTile79
    `)) {
                if (tiles.tileAtLocationEquals(value102.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    transparency16
    `)) {
                    if (wchance(50)) {
                        tiles.setTileAt(value102.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile80
    `)
                    }
                    
                }
                
            }
            for (let value103 of tiles.getTilesByType(assets.tile`
    myTile80
    `)) {
                if (tiles.tileAtLocationEquals(value103.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    transparency16
    `)) {
                    if (wchance(50)) {
                        tiles.setTileAt(value103.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile79
    `)
                    }
                    
                }
                
            }
        }
    }
    for (let value113 of tiles.getTilesByType(assets.tile`
    myTile80
    `)) {
        if (tiles.tileAtLocationEquals(value113.getNeighboringLocation(CollisionDirection.Right), assets.tile`
    transparency16
    `)) {
            tiles.setTileAt(value113.getNeighboringLocation(CollisionDirection.Right), assets.tile`
    myTile78
    `)
        }
        
    }
    for (let value114 of tiles.getTilesByType(assets.tile`
    myTile80
    `)) {
        if (tiles.tileAtLocationEquals(value114.getNeighboringLocation(CollisionDirection.Left), assets.tile`
    transparency16
    `)) {
            tiles.setTileAt(value114.getNeighboringLocation(CollisionDirection.Left), assets.tile`
    myTile77
    `)
        }
        
    }
    for (let value115 of tiles.getTilesByType(assets.tile`
    myTile74
    `)) {
        if (tiles.tileAtLocationEquals(value115.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    transparency16
    `)) {
            tiles.setTileAt(value115.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile80
    `)
        }
        
    }
    for (let value116 of tiles.getTilesByType(assets.tile`
    myTile79
    `)) {
        if (tiles.tileAtLocationEquals(value116.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    transparency16
    `)) {
            tiles.setTileAt(value116.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile80
    `)
        }
        
    }
    for (let value117 of tiles.getTilesByType(assets.tile`
    myTile80
    `)) {
        if (tiles.tileAtLocationEquals(value117.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    transparency16
    `)) {
            tiles.setTileAt(value117.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile80
    `)
        }
        
    }
    for (let value118 of tiles.getTilesByType(assets.tile`
    myTile80
    `)) {
        if (tiles.tileAtLocationEquals(value118.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    transparency16
    `)) {
            tiles.setTileAt(value118.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile81
    `)
        }
        
    }
    for (let value119 of tiles.getTilesByType(assets.tile`
    myTile81
    `)) {
        if (tiles.tileAtLocationEquals(value119.getNeighboringLocation(CollisionDirection.Right), assets.tile`
    transparency16
    `)) {
            tiles.setTileAt(value119.getNeighboringLocation(CollisionDirection.Right), assets.tile`
    myTile83
    `)
        }
        
    }
    for (let value1110 of tiles.getTilesByType(assets.tile`
    myTile81
    `)) {
        if (tiles.tileAtLocationEquals(value1110.getNeighboringLocation(CollisionDirection.Left), assets.tile`
    transparency16
    `)) {
            tiles.setTileAt(value1110.getNeighboringLocation(CollisionDirection.Left), assets.tile`
    myTile82
    `)
        }
        
    }
    for (let value84 of tiles.getTilesByType(assets.tile`
    myTile60
    `)) {
        if (tiles.tileAtLocationEquals(value84.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    transparency16
    `)) {
            if (wchance(wrand(40, 75))) {
                tiles.setTileAt(value84.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile86
    `)
            }
            
        }
        
    }
    for (let value92 of tiles.getTilesByType(assets.tile`
    myTile86
    `)) {
        if (tiles.tileAtLocationEquals(value92.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    transparency16
    `)) {
            tiles.setTileAt(value92.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile87
    `)
        }
        
    }
    for (let index5 = 0; index5 < 3; index5++) {
        for (let index6 = 0; index6 < wrand(1, 4); index6++) {
            for (let value104 of tiles.getTilesByType(assets.tile`
    myTile87
    `)) {
                if (tiles.tileAtLocationEquals(value104.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    transparency16
    `)) {
                    if (wchance(50)) {
                        tiles.setTileAt(value104.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile87
    `)
                    }
                    
                }
                
            }
        }
    }
    for (let value1111 of tiles.getTilesByType(assets.tile`
    myTile87
    `)) {
        if (tiles.tileAtLocationEquals(value1111.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    transparency16
    `)) {
            tiles.setTileAt(value1111.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile95
    `)
        }
        
    }
    for (let value122 of tiles.getTilesByType(assets.tile`
    myTile95
    `)) {
        if (tiles.tileAtLocationEquals(value122.getNeighboringLocation(CollisionDirection.Right), assets.tile`
    transparency16
    `)) {
            tiles.setTileAt(value122.getNeighboringLocation(CollisionDirection.Right), assets.tile`
    myTile94
    `)
        }
        
        if (tiles.tileAtLocationEquals(value122.getNeighboringLocation(CollisionDirection.Left), assets.tile`
    transparency16
    `)) {
            tiles.setTileAt(value122.getNeighboringLocation(CollisionDirection.Left), assets.tile`
    myTile96
    `)
        }
        
    }
    for (let value85 of tiles.getTilesByType(assets.tile`
    myTile65
    `)) {
        if (tiles.tileAtLocationEquals(value85.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    transparency16
    `)) {
            if (wchance(wrand(45, 80))) {
                tiles.setTileAt(value85.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile67
    `)
            }
            
        }
        
    }
    for (let index7 = 0; index7 < 3; index7++) {
        for (let index8 = 0; index8 < wrand(1, 4); index8++) {
            for (let value105 of tiles.getTilesByType(assets.tile`
    myTile67
    `)) {
                if (tiles.tileAtLocationEquals(value105.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    transparency16
    `)) {
                    if (wchance(50)) {
                        tiles.setTileAt(value105.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile69
    `)
                    }
                    
                }
                
            }
            for (let value106 of tiles.getTilesByType(assets.tile`
    myTile69
    `)) {
                if (tiles.tileAtLocationEquals(value106.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    transparency16
    `)) {
                    if (wchance(50)) {
                        tiles.setTileAt(value106.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile67
    `)
                    }
                    
                }
                
            }
        }
    }
    for (let value1112 of tiles.getTilesByType(assets.tile`
    myTile67
    `)) {
        if (tiles.tileAtLocationEquals(value1112.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    transparency16
    `)) {
            tiles.setTileAt(value1112.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile68
    `)
        }
        
    }
    for (let value1113 of tiles.getTilesByType(assets.tile`
    myTile69
    `)) {
        if (tiles.tileAtLocationEquals(value1113.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    transparency16
    `)) {
            tiles.setTileAt(value1113.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile68
    `)
        }
        
    }
    for (let value832 of tiles.getTilesByType(assets.tile`
    myTile15
    `)) {
        if (tiles.tileAtLocationEquals(value832.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    transparency16
    `)) {
            if (wchance(25)) {
                tiles.setTileAt(value832.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile26
    `)
            } else if (wchance(25)) {
                tiles.setTileAt(value832.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile28
    `)
            } else if (wchance(25)) {
                tiles.setTileAt(value832.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile46
    `)
            } else if (wchance(25)) {
                tiles.setTileAt(value832.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile92
    `)
            }
            
        }
        
    }
    for (let value833 of tiles.getTilesByType(assets.tile`
    myTile65
    `)) {
        if (tiles.tileAtLocationEquals(value833.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    transparency16
    `)) {
            if (wchance(25)) {
                tiles.setTileAt(value833.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile2
    `)
            } else if (wchance(25)) {
                tiles.setTileAt(value833.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile66
    `)
            } else if (wchance(25)) {
                tiles.setTileAt(value833.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile71
    `)
            } else if (wchance(25)) {
                tiles.setTileAt(value833.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile46
    `)
            } else if (wchance(25)) {
                tiles.setTileAt(value833.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile84
    `)
            }
            
        }
        
    }
}

function make_sticks() {
    statusbar.value += load_p
    pause(100)
    for (let value8222 of tiles.getTilesByType(assets.tile`
    myTile15
    `)) {
        if (tiles.tileAtLocationEquals(value8222.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    transparency16
    `)) {
            if (wchance(20)) {
                tiles.setTileAt(value8222.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile19
    `)
            }
            
        }
        
    }
}

function make_underworld_deco() {
    statusbar.value += load_p
    pause(50)
    for (let value6323 of tiles.getTilesByType(assets.tile`
    myTile6
    `)) {
        if (wchance(10)) {
            tiles.setTileAt(value6323.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile42
    `)
        } else if (wchance(10)) {
            tiles.setTileAt(value6323.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile39
    `)
        } else if (wchance(10)) {
            tiles.setTileAt(value6323.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile52
    `)
        } else if (wchance(10)) {
            tiles.setTileAt(value6323.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile33
    `)
        }
        
    }
    for (let value822 of tiles.getTilesByType(assets.tile`
    myTile6
    `)) {
        if (tiles.tileAtLocationEquals(value822.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    transparency16
    `)) {
            if (wchance(wrand(35, 75))) {
                tiles.setTileAt(value822.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile43
    `)
            }
            
        }
        
    }
    for (let value922 of tiles.getTilesByType(assets.tile`
    myTile43
    `)) {
        if (tiles.tileAtLocationEquals(value922.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    transparency16
    `)) {
            tiles.setTileAt(value922.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile41
    `)
        }
        
    }
    for (let index17 = 0; index17 < 2; index17++) {
        for (let index18 = 0; index18 < wrand(1, 4); index18++) {
            for (let value1022 of tiles.getTilesByType(assets.tile`
    myTile41
    `)) {
                if (tiles.tileAtLocationEquals(value1022.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    transparency16
    `)) {
                    if (wchance(50)) {
                        tiles.setTileAt(value1022.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile45
    `)
                    }
                    
                }
                
            }
            for (let value1032 of tiles.getTilesByType(assets.tile`
    myTile45
    `)) {
                if (tiles.tileAtLocationEquals(value1032.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    transparency16
    `)) {
                    if (wchance(50)) {
                        tiles.setTileAt(value1032.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile41
    `)
                    }
                    
                }
                
            }
        }
    }
    for (let value1122 of tiles.getTilesByType(assets.tile`
    myTile41
    `)) {
        if (tiles.tileAtLocationEquals(value1122.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    transparency16
    `)) {
            tiles.setTileAt(value1122.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile47
    `)
        }
        
    }
    for (let value1133 of tiles.getTilesByType(assets.tile`
    myTile45
    `)) {
        if (tiles.tileAtLocationEquals(value1133.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    transparency16
    `)) {
            tiles.setTileAt(value1133.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    myTile47
    `)
        }
        
    }
}

game.onUpdateInterval(240000, function on_update_interval() {
    
    if (Math.percentChance(storm_chance) && world_gen_done == 1) {
        if (storm == 0) {
            color.Darken.startScreenEffect(500)
            storm = 1
            storm_size = randint(100, 350)
            timer.after(storm_size * 1000, function on_after9() {
                
                color.startFadeFromCurrent(color.originalPalette, 500)
                storm = 0
            })
        }
        
    }
    
})
game.onUpdateInterval(2000, function on_update_interval2() {
    if (world_gen_done == 1) {
        if (player1.y <= 2000) {
            for (let value14 of tiles.getTilesByType(assets.tile`
    myTile32
    `)) {
                if (tiles.tileAtLocationEquals(value14.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    transparency16
    `)) {
                    tiles.setTileAt(value14.getNeighboringLocation(CollisionDirection.Top).getNeighboringLocation(CollisionDirection.Bottom), assets.tile`
    transparency16
    `)
                }
                
            }
        }
        
    }
    
})
game.onUpdateInterval(50, function on_update_interval3() {
    
    if (world_gen_done == 1 && (storm == 1 && player1.y <= 1500)) {
        rain_ = sprites.create(rain_images._pickRandom(), SpriteKind.rain)
        rain_.setPosition(player1.x + randint(-160, 160), 700)
        rain_.setVelocity(0, 250)
        rain_.lifespan = 4000
        if (Math.percentChance(randint(0.1, 0.5))) {
            color.startFadeFromCurrent(color.GrayScale, randint(60, 100))
            music.play(music.melodyPlayable(music.bigCrash), music.PlaybackMode.InBackground)
            lightning_flash()
            timer.after(randint(200, 280), function on_after10() {
                color.startFadeFromCurrent(color.originalPalette, randint(200, 280))
                timer.after(140, function on_after11() {
                    color.Darken.startScreenEffect(500)
                })
            })
        }
        
    }
    
})
game.onUpdateInterval(20000, function on_update_interval4() {
    let root_c0: number;
    let root_r0: number;
    let root_c: number;
    let root_r: number;
    let root_spot: tiles.Location;
    if (world_gen_done == 1 && inmenu == 0) {
        root_c0 = player1.tilemapLocation().column
        root_r0 = player1.tilemapLocation().row
        for (let root_dy = -12; root_dy < 13; root_dy++) {
            for (let root_dx = -20; root_dx < 21; root_dx++) {
                root_c = root_c0 + root_dx
                root_r = root_r0 + root_dy
                if (root_c >= 1 && root_c <= 253 && root_r >= 1 && root_r <= 125) {
                    root_spot = tiles.getTileLocation(root_c, root_r)
                    if (tile_is(root_spot, assets.tile`
    myTile4
    `)) {
                        if (Math.percentChance(25)) {
                            tiles.setTileAt(root_spot, assets.tile`
    myTile29
    `)
                        }
                        
                    } else if (tile_is(root_spot, assets.tile`
    myTile29
    `)) {
                        if (Math.percentChance(25)) {
                            tiles.setTileAt(root_spot, assets.tile`
    myTile31
    `)
                        }
                        
                    } else if (tile_is(root_spot, assets.tile`
    myTile31
    `)) {
                        if (Math.percentChance(15) && tile_is(root_spot.getNeighboringLocation(CollisionDirection.Bottom), assets.tile`
    transparency16
    `)) {
                            tiles.setTileAt(root_spot.getNeighboringLocation(CollisionDirection.Bottom), assets.tile`
    myTile32
    `)
                        }
                        
                    } else if ((tile_is(root_spot, assets.tile`
    myTile1
    `) || tile_is(root_spot, assets.tile`
    myTile64
    `)) && root_r < sky_row[root_c] + 12) {
                        if (Math.percentChance(6) && tile_is(root_spot.getNeighboringLocation(CollisionDirection.Bottom), assets.tile`
    transparency16
    `)) {
                            tiles.setTileAt(root_spot.getNeighboringLocation(CollisionDirection.Bottom), assets.tile`
    myTile4
    `)
                        }
                        
                    }
                    
                }
                
            }
        }
    }
    
})
//  =====================================================================
//   WORLD GENERATION
//  =====================================================================
let noise_list : number[] = []
let noise_a = 0
let noise_b = 0
let noise_t = 0
let biome_map : number[] = []
let heights : number[] = []
let hills : number[] = []
let bumps : number[] = []
let detail : number[] = []
let rough_list : number[] = []
let dirt_depth : number[] = []
let layer1 : number[] = []
let layer2 : number[] = []
let layer3 : number[] = []
let uw_floor : number[] = []
let rocky : number[] = []
let seam_height = 0
let seam_biome = -1
let first_right_height = 0
let first_right_biome = -1
//  Splits the map into biome strips (0 plains, 1 jungle, 2 tundra). Strips never
//  repeat side by side, and in sectional worlds they continue across the edges.
function pick_biomes() {
    let spare_parts: number[];
    
    biome_count = [5, 3, 2][biome_size]
    force_part = -1
    force_part2 = -1
    must_have = -1
    must_have2 = -1
    if (secworld == 0) {
        biome_count = Math.max(3, biome_count)
        //  random strips (never the same twice in a row), plains in the middle
        first_strips = []
        for (let strip_i = 0; strip_i < biome_count; strip_i++) {
            if (strip_i == Math.idiv(biome_count, 2)) {
                first_strips.push(0)
            } else if (strip_i == 0) {
                first_strips.push(wrand(0, 2))
            } else {
                first_strips.push((first_strips[strip_i - 1] + wrand(1, 2)) % 3)
            }
            
        }
        //  make sure jungle and tundra are both there: replace a strip whose biome shows up more than once
        for (let need_biome of [1, 2]) {
            if (first_strips.indexOf(need_biome) < 0) {
                spare_parts = []
                for (let spare_i = 0; spare_i < biome_count; spare_i++) {
                    if (spare_i != Math.idiv(biome_count, 2) && strip_count(first_strips[spare_i]) > 1) {
                        spare_parts.push(spare_i)
                    }
                    
                }
                if (spare_parts.length > 0) {
                    first_strips[spare_parts[wrand(0, spare_parts.length - 1)]] = need_biome
                }
                
            }
            
        }
    } else {
        if (world == jungle_home) {
            must_have = 1
        }
        
        if (world == tundra_home) {
            must_have2 = 2
        }
        
        if (must_have >= 0 || must_have2 >= 0) {
            biome_count = Math.max(3, biome_count)
            //  a random strip that is free to change (not the spawn plains, not a strip that joins a neighbour)
            force_part = free_part(biome_count)
            force_part2 = free_part(biome_count)
            if (force_part2 == force_part) {
                force_part2 = (force_part + 1) % biome_count
            }
            
        }
        
    }
    
    biome_map = []
    biome_now = wrand(0, 2)
    if (secworld == 1 && world == secnum - 1 && first_right_biome >= 0) {
        biome_now = first_right_biome
    }
    
    biome_end = 0
    for (let biome_part = 0; biome_part < biome_count; biome_part++) {
        if (biome_part == biome_count - 1) {
            biome_end = 255
            if (secworld == 1 && seam_biome >= 0) {
                biome_now = seam_biome
            }
            
        } else {
            biome_end = Math.min(254, Math.round((biome_part + 1) * 255 / biome_count) + wrand(-15, 15))
        }
        
        //  the first section always has plains in the middle, so you start somewhere mild
        if (secworld == 0) {
            biome_now = first_strips[biome_part]
        } else if (world == 0 && biome_part == Math.idiv(biome_count, 2)) {
            biome_now = 0
        }
        
        if (biome_part == force_part && must_have >= 0) {
            biome_now = must_have
        }
        
        if (biome_part == force_part2 && must_have2 >= 0) {
            biome_now = must_have2
        }
        
        if (world == 0 && biome_now == 0 && spawn_col == 127) {
            spawn_col = Math.round((biome_map.length + biome_end) / 2)
        }
        
        while (biome_map.length < biome_end) {
            biome_map.push(biome_now)
        }
        biome_now = (biome_now + wrand(1, 2)) % 3
    }
}

let biome_count = 3
let first_strips : number[] = []
let force_part = -1
let force_part2 = -1
let must_have = -1
let must_have2 = -1
let jungle_home = 0
let tundra_home = 0
//  A strip in this section that can be changed freely: not the middle plains of section 1,
//  not the last strip (it joins the next section) and not the first strip of the last section.
function free_part(part_count: number): number {
    let free_try_part: number;
    
    free_pick = -1
    for (let free_try = 0; free_try < 20; free_try++) {
        if (free_pick < 0) {
            free_try_part = wrand(0, part_count - 1)
            if (!(world == 0 && free_try_part == Math.idiv(part_count, 2)) && free_try_part != part_count - 1 && !(world == secnum - 1 && free_try_part == 0)) {
                free_pick = free_try_part
            }
            
        }
        
    }
    if (free_pick < 0) {
        free_pick = 1
    }
    
    return free_pick
}

let free_pick = 0
//  How many strips of this section are this biome?
function strip_count(count_biome: number): number {
    
    counted_strips = 0
    for (let counted_biome of first_strips) {
        if (counted_biome == count_biome) {
            counted_strips += 1
        }
        
    }
    return counted_strips
}

let counted_strips = 0
let biome_now = 0
let biome_end = 0
let gen_row = 0
let gen_top : Image = null
let gen_fill : Image = null
let layer_roll = 0
let pit_center = 0
let pit_half = 0
let pit_depth = 0
let pit_dip = 0
let pit_col = 0
let carve_col = 0
let carve_row = 0
let tun_x = 0
let tun_y = 0
let tun_dir = 0
let cav_x = 0
let cav_y = 0
let cav_rx = 0
let cav_ry = 0
//  Fills an oval (with a wobbly edge) with a cave wall tile.
function carve_blob(bx: number, by: number, brx: number, bry: number, wall_tile: Image) {
    
    for (let blob_dy = 0; blob_dy < bry * 2 + 1; blob_dy++) {
        for (let blob_dx = 0; blob_dx < brx * 2 + 1; blob_dx++) {
            blob_col = bx - brx + blob_dx
            blob_row = by - bry + blob_dy
            if (blob_col >= 1 && (blob_col <= 253 && blob_row < 230)) {
                if ((blob_dx - brx) / brx * ((blob_dx - brx) / brx) + (blob_dy - bry) / bry * ((blob_dy - bry) / bry) <= 0.75 + wrand(0, 25) / 100) {
                    tiles.setTileAt(tiles.getTileLocation(blob_col, blob_row), wall_tile)
                }
                
            }
            
        }
    }
}

let blob_col = 0
let blob_row = 0
//  A short floating platform: rock ledges in caves, or old wooden mine platforms.
function make_ledge(lx: number, ly: number, stone_ledge: boolean) {
    
    ledge_len = wrand(3, 6)
    for (let ledge_i = 0; ledge_i < ledge_len; ledge_i++) {
        if (lx + ledge_i >= 1 && lx + ledge_i <= 253) {
            if (!tiles.tileAtLocationIsWall(tiles.getTileLocation(lx + ledge_i, ly)) && !tile_is(tiles.getTileLocation(lx + ledge_i, ly), assets.tile`
    transparency16
    `)) {
                if (stone_ledge) {
                    tiles.setTileAt(tiles.getTileLocation(lx + ledge_i, ly), assets.tile`
    ledgeStone
    `)
                } else {
                    tiles.setTileAt(tiles.getTileLocation(lx + ledge_i, ly), assets.tile`
    woodPlatform
    `)
                }
                
            }
            
        }
        
    }
    if (!stone_ledge && wchance(50)) {
        place_if_cave(tiles.getTileLocation(lx, ly - 1), assets.tile`
    torch
    `)
    }
    
}

let ledge_len = 0
function place_if_cave(loc: tiles.Location, tile: Image) {
    if (!tiles.tileAtLocationIsWall(loc) && terrain.caveAir(loc.column, loc.row)) {
        tiles.setTileAt(loc, tile)
    }
    
}

//  Extra ledges scattered through the ordinary caves.
function make_cave_platforms() {
    
    for (let plat = 0; plat < 30 + cave_amount * 15; plat++) {
        plat_x = wrand(3, 248)
        plat_y = wrand(80, 200)
        if (terrain.caveAir(plat_x, plat_y) && terrain.caveAir(plat_x, plat_y - 1)) {
            if (terrain.caveAir(plat_x, plat_y + 3) && terrain.caveAir(plat_x, plat_y + 2)) {
                make_ledge(plat_x, plat_y, wchance(65))
            }
            
        }
        
    }
}

let plat_x = 0
let plat_y = 0
//  The glowing mushroom cave biome: a big cavern with glowing moss, giant mushrooms
//  and small glowing shrooms. Not every section has one.
function make_mushroom_cave() {
    
    while (mush_x0.length <= world) {
        mush_x0.push(-1)
        mush_x1.push(-1)
        mush_y0.push(-1)
        mush_y1.push(-1)
    }
    if (wchance(65) || world == 0) {
        mush_cx = wrand(40, 215)
        mush_cy = wrand(125, 160)
        mush_rx = wrand(18, 26)
        mush_ry = wrand(8, 11)
        carve_blob(mush_cx, mush_cy, mush_rx, mush_ry, assets.tile`
    mushBg
    `)
        mush_x0[world] = mush_cx - mush_rx
        mush_x1[world] = mush_cx + mush_rx
        mush_y0[world] = mush_cy - mush_ry
        mush_y1[world] = mush_cy + mush_ry
        for (let mcol_i = 0; mcol_i < mush_rx * 2 + 1; mcol_i++) {
            mush_floor = mush_cy
            while (mush_floor < mush_cy + mush_ry + 3 && !tiles.tileAtLocationIsWall(tiles.getTileLocation(mush_cx - mush_rx + mcol_i, mush_floor)) && !tile_is(tiles.getTileLocation(mush_cx - mush_rx + mcol_i, mush_floor), assets.tile`
    myTile14
    `) && !tile_is(tiles.getTileLocation(mush_cx - mush_rx + mcol_i, mush_floor), assets.tile`
    myTile13
    `) && !tile_is(tiles.getTileLocation(mush_cx - mush_rx + mcol_i, mush_floor), assets.tile`
    myTile16
    `)) {
                mush_floor += 1
            }
            if (mush_floor < mush_cy + mush_ry + 3) {
                tiles.setTileAt(tiles.getTileLocation(mush_cx - mush_rx + mcol_i, mush_floor), assets.tile`
    mushGrass
    `)
                if (wchance(30)) {
                    tiles.setTileAt(tiles.getTileLocation(mush_cx - mush_rx + mcol_i, mush_floor - 1), assets.tile`
    glowShroom
    `)
                } else if (wchance(9) && (mcol_i > 2 && mcol_i < mush_rx * 2 - 2)) {
                    grow_mushroom(mush_cx - mush_rx + mcol_i, mush_floor - 1)
                }
                
            }
            
        }
    }
    
}

let mush_cx = 0
let mush_cy = 0
let mush_rx = 0
let mush_ry = 0
let mush_floor = 0
function grow_mushroom(gx: number, gy: number) {
    
    stem_top = gy - wrand(2, 5)
    for (let stem_i = 0; stem_i < gy - stem_top + 1; stem_i++) {
        tiles.setTileAt(tiles.getTileLocation(gx, gy - stem_i), assets.tile`
    mushStem
    `)
    }
    tiles.setTileAt(tiles.getTileLocation(gx - 1, stem_top - 1), assets.tile`
    mushCapL
    `)
    tiles.setTileAt(tiles.getTileLocation(gx, stem_top - 1), assets.tile`
    mushCap
    `)
    tiles.setTileAt(tiles.getTileLocation(gx + 1, stem_top - 1), assets.tile`
    mushCapR
    `)
}

let stem_top = 0
//  Ore veins: copper in the top stone, iron in the middle, gold in the black stone.
function make_ores() {
    for (let vein = 0; vein < [20, 35, 55][ore_amount]; vein++) {
        make_vein(assets.tile`
    oreCopper
    `, assets.tile`
    myTile13
    `, wrand(70, 115))
    }
    for (let vein2 = 0; vein2 < [15, 28, 45][ore_amount]; vein2++) {
        make_vein(assets.tile`
    oreIron
    `, assets.tile`
    myTile14
    `, wrand(105, 165))
    }
    for (let vein3 = 0; vein3 < [10, 18, 30][ore_amount]; vein3++) {
        make_vein(assets.tile`
    oreGold
    `, assets.tile`
    myTile16
    `, wrand(152, 200))
    }
}

function make_vein(ore_tile: Image, host_tile: Image, vy: number) {
    
    vein_x = wrand(2, 252)
    vein_y = vy
    for (let vein_step = 0; vein_step < wrand(3, 8); vein_step++) {
        if (tile_is(tiles.getTileLocation(vein_x, vein_y), host_tile)) {
            tiles.setTileAt(tiles.getTileLocation(vein_x, vein_y), ore_tile)
        }
        
        vein_x = Math.max(1, Math.min(253, vein_x + wrand(-1, 1)))
        vein_y = vein_y + wrand(-1, 1)
    }
}

let vein_x = 0
let vein_y = 0
//  Puts a slope on every one-block step of the surface so walking is smooth.
function make_slopes() {
    
    for (let scol = 0; scol < 253; scol++) {
        slope_col = scol + 1
        if (heights[slope_col - 1] == heights[slope_col] + 1 && rocky[slope_col - 1] == 0) {
            place_slope(slope_col - 1, heights[slope_col], true)
        }
        
        if (heights[slope_col + 1] == heights[slope_col] + 1 && rocky[slope_col + 1] == 0) {
            place_slope(slope_col + 1, heights[slope_col], false)
        }
        
    }
}

let slope_col = 0
function place_slope(pcol: number, prow: number, rising_right: boolean) {
    if (tile_is(tiles.getTileLocation(pcol, prow), assets.tile`
    transparency16
    `) && tiles.tileAtLocationIsWall(tiles.getTileLocation(pcol, prow + 1)) == false) {
        if (biome_map[pcol] == 0) {
            if (rising_right) {
                tiles.setTileAt(tiles.getTileLocation(pcol, prow), assets.tile`
    myTile24
    `)
            } else {
                tiles.setTileAt(tiles.getTileLocation(pcol, prow), assets.tile`
    myTile25
    `)
            }
            
            tiles.setTileAt(tiles.getTileLocation(pcol, prow + 1), assets.tile`
    myTile1
    `)
        } else if (biome_map[pcol] == 1) {
            if (rising_right) {
                tiles.setTileAt(tiles.getTileLocation(pcol, prow), assets.tile`
    myTile76
    `)
            } else {
                tiles.setTileAt(tiles.getTileLocation(pcol, prow), assets.tile`
    myTile75
    `)
            }
            
            tiles.setTileAt(tiles.getTileLocation(pcol, prow + 1), assets.tile`
    myTile64
    `)
        } else {
            if (rising_right) {
                tiles.setTileAt(tiles.getTileLocation(pcol, prow), assets.tile`
    myTile62
    `)
            } else {
                tiles.setTileAt(tiles.getTileLocation(pcol, prow), assets.tile`
    myTile63
    `)
            }
            
            tiles.setTileAt(tiles.getTileLocation(pcol, prow + 1), assets.tile`
    myTile61
    `)
        }
        
    }
    
}

//  Adds the top row of leaves to plains trees (their crowns are 3 x 2 blocks).
function finish_tree_crowns() {
    for (let crown_spot of tiles.getTilesByType(assets.tile`
    myTile12
    `)) {
        place_if_air(crown_spot.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    leafT
    `)
    }
    for (let crown_spot2 of tiles.getTilesByType(assets.tile`
    myTile49
    `)) {
        place_if_air(crown_spot2.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    leafTL
    `)
    }
    for (let crown_spot3 of tiles.getTilesByType(assets.tile`
    myTile20
    `)) {
        place_if_air(crown_spot3.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    leafTR
    `)
    }
}

function world_gen() {
    
    pick_biomes()
    terrain.makeHeights()
    statusbar.value += load_p
    pause(30)
    terrain.build()
    statusbar.value += load_p * 2
    pause(30)
    terrain.write()
    statusbar.value += load_p
    pause(30)
    make_ores()
    //  rich veins, and sections far from home, get extra ore
    for (let extra_ore = 0; extra_ore < Math.idiv(sec_dist(), 2) + (terrain.feature == 4 ? 1 : 0); extra_ore++) {
        make_ores()
    }
    make_materials()
    statusbar.value += load_p
    pause(30)
    make_mushroom_cave()
    make_cave_platforms()
    make_slopes()
    make_structures()
    make_cave_deco()
    statusbar.value += load_p
    make_trees(1)
    finish_tree_crowns()
    make_sticks()
    make_underworld_deco()
    wg_done()
    seam_height = heights[0]
    seam_biome = biome_map[0]
    if (world == 0) {
        first_right_height = heights[254]
        first_right_biome = biome_map[254]
    }
    
}

function wg_done() {
    for (let solid_tile of solid_tiles) {
        tileUtil.setWalls(solid_tile, true)
    }
}

//  =====================================================================
//   PLAYER
//  =====================================================================
function makeplayer() {
    
    sprites.destroy(statusbar)
    world = 0
    if (secworld == 1) {
        tiles.setCurrentTilemap(tilemaps[0])
    } else {
        tiles.setCurrentTilemap(tilemap_1)
    }
    
    compute_sky_rows()
    player1 = sprites.create(img`
            . . . . . . . c c c . . . . . .
            . . . . . . c b 5 c . . . . . .
            . . . . c c c 5 5 c c c . . . .
            . . c c b c 5 5 5 5 c c c c . .
            . c b b 5 b 5 5 5 5 b 5 b b c .
            . c b 5 5 b b 5 5 b b 5 5 b c .
            . . f 5 5 5 b b b b 5 5 5 c . .
            . . f f 5 5 5 5 5 5 5 5 f f . .
            . . f f f b f e e f b f f f . .
            . . f f f 1 f b b f 1 f f f . .
            . . . f f b b b b b b f f . . .
            . . . e e f e e e e f e e . . .
            . . e b c b 5 b b 5 b f b e . .
            . . e e f 5 5 5 5 5 5 f e e . .
            . . . . c b 5 5 5 5 b c . . . .
            . . . . . f f f f f f . . . . .
            `, SpriteKind.Player)
    select = sprites.create(img`
            5 5 5 5 . . . . . . . . 5 5 5 5
            5 5 . . . . . . . . . . . . 5 5
            5 . . . . . . . . . . . . . . 5
            5 . . . . . . . . . . . . . . 5
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            5 . . . . . . . . . . . . . . 5
            5 . . . . . . . . . . . . . . 5
            5 5 . . . . . . . . . . . . 5 5
            5 5 5 5 . . . . . . . . 5 5 5 5
            `, SpriteKind.cursor)
    select.z = 60
    crack = sprites.create(assets.image`
    crack1
    `, SpriteKind.hud)
    crack.setFlag(SpriteFlag.Ghost, true)
    crack.setFlag(SpriteFlag.Invisible, true)
    crack.z = 59
    //  spawn on top of the ground in the plains of section 1
    for (let spawn_clear = 0; spawn_clear < 2; spawn_clear++) {
        tiles.setTileAt(tiles.getTileLocation(spawn_col, sky_row[spawn_col] - 1 - spawn_clear), assets.tile`
    transparency16
    `)
    }
    tiles.placeOnTile(player1, tiles.getTileLocation(spawn_col, sky_row[spawn_col] - 1))
    spawn_x = player1.x
    spawn_y = player1.y
    player1.ay = 500
    make_light_overlay()
    make_hud()
    scene.cameraFollowSprite(player1)
    start_backgrounds()
    characterAnimations.loopFrames(player1, [img`
                . . . . . . . c c . . . . . . .
                . . . . . . . c 5 c . . . . . .
                . . . . c c c 5 5 5 c c . . . .
                . . c c b c 5 5 5 5 c c c c . .
                . c b b 5 b 5 5 5 5 b 5 b b c .
                . c b 5 5 b b 5 5 b b 5 5 b c .
                . . f 5 5 5 b b b b 5 5 5 c . .
                . . f f 5 5 5 5 5 5 5 5 f . . .
                . . f f e e b f e e e f . . . .
                . . f f f b 1 f b b e f . . . .
                . . . f f b b b b b b f . . . .
                . . . e e f e e e e f . . . . .
                . . . e b b e b b 5 f . . . . .
                . . . e b b e 5 5 5 5 f . . . .
                . . . . e e 5 5 5 5 b c . . . .
                . . . . . f f f f f f . . . . .
                `, img`
                . . . . . . . . . . . . . . . .
                . . . . . . . c c . . . . . . .
                . . . . . . c 5 c c . . . . . .
                . . . . c c c 5 5 5 c c . . . .
                . . c c b c 5 5 5 5 c c c c . .
                . c b b 5 b 5 5 5 5 b 5 b b c .
                . c b 5 5 b b 5 5 b b 5 5 b c .
                . . f 5 5 5 b b b b 5 5 5 c . .
                . . f f 5 5 5 5 5 5 5 5 f . . .
                . . f f e e b f e e e f . . . .
                . . f f f b 1 f b b e f . . . .
                . . . f f e e b b b b f . . . .
                . . . f e b b e e e f . . . . .
                . . . . e b b e b b 5 f . . . .
                . . . . f e e 5 5 5 5 c . . . .
                . . . . . f f f f f f . . . . .
                `, img`
                . . . . . . . c c . . . . . . .
                . . . . . . . c 5 c . . . . . .
                . . . . c c c 5 5 5 c c . . . .
                . . c c b c 5 5 5 5 c c c c . .
                . c b b 5 b 5 5 5 5 b 5 b b c .
                . c b 5 5 b b 5 5 b b 5 5 b c .
                . . f 5 5 5 b b b b 5 5 5 c . .
                . . f f 5 5 5 5 5 5 5 5 f . . .
                . . f f e e b f e e e f . . . .
                . . f f f b 1 f b b e f . . . .
                . . . f f b b b b b b f . . . .
                . . . e e f e e e e f . . . . .
                . . . e b b e b b 5 f . . . . .
                . . . e b b e 5 5 5 5 f . . . .
                . . . . e e 5 5 5 5 b c . . . .
                . . . . . f f f f f f . . . . .
                `, img`
                . . . . . . . . . . . . . . . .
                . . . . . . . c c . . . . . . .
                . . . . . . c 5 c c . . . . . .
                . . . . c c c 5 5 5 c c . . . .
                . . c c b c 5 5 5 5 c c c c . .
                . c b b 5 b 5 5 5 5 b 5 b b c .
                . c b 5 5 b b 5 5 b b 5 5 b c .
                . . f 5 5 5 b b b b 5 5 5 c . .
                . . f f 5 5 5 5 5 5 5 5 f . . .
                . . f f e e b f e e e f . . . .
                . . f f f b 1 f b b e f . . . .
                . . . f f b b b b b b f . . . .
                . . e b b e e e e e f . . . . .
                . . e b b e b b b 5 5 f . . . .
                . . . e e e 5 5 5 5 5 c . . . .
                . . . . . f f f f f f . . . . .
                `], 100, characterAnimations.rule(Predicate.MovingRight))
    characterAnimations.loopFrames(player1, [img`
                . . . . . . . c c c . . . . . .
                . . . . . . c b 5 c . . . . . .
                . . . . c c c 5 5 c c c . . . .
                . . c c b c 5 5 5 5 c c c c . .
                . c b b 5 b 5 5 5 5 b 5 b b c .
                . c b 5 5 b b 5 5 b b 5 5 b c .
                . . f 5 5 5 b b b b 5 5 5 c . .
                . . f f 5 5 5 5 5 5 5 5 f f . .
                . . f f f b f e e f b f f f . .
                . . f f f 1 f b b f 1 f f f . .
                . . . f f b b b b b b f f . . .
                . . . e e f e e e e f e e . . .
                . . e b c b 5 b b 5 b f b e . .
                . . e e f 5 5 5 5 5 5 f e e . .
                . . . . c b 5 5 5 5 b c . . . .
                . . . . . f f f f f f . . . . .
                `, img`
                . . . . . . . . . . . . . . . .
                . . . . . . c c . . . . . . . .
                . . . . . . c 5 c . . . . . . .
                . . . . c c c 5 5 c c c . . . .
                . . c c c c 5 5 5 5 c b c c . .
                . c b b 5 b 5 5 5 5 b 5 b b c .
                . c b 5 5 b b 5 5 b b 5 5 b c .
                . . c 5 5 5 b b b b 5 5 5 f . .
                . . f f 5 5 5 5 5 5 5 5 f f . .
                . . f f f b f e e f b f f f . .
                . . f f f 1 f b b f 1 f f f . .
                . . . f f b b b b e e e f . . .
                . . e b b f e e e e b b e . . .
                . . e e f 5 5 b b e b b e . . .
                . . . f 5 5 5 5 5 e e c . . . .
                . . . . f f f f f f f . . . . .
                `, img`
                . . . . . . c c c . . . . . . .
                . . . . . . c 5 b c . . . . . .
                . . . . c c c 5 5 c c c . . . .
                . . c c c c 5 5 5 5 c b c c . .
                . c b b 5 b 5 5 5 5 b 5 b b c .
                . c b 5 5 b b 5 5 b b 5 5 b c .
                . . c 5 5 5 b b b b 5 5 5 f . .
                . . f f 5 5 5 5 5 5 5 5 f f . .
                . . f f f b f e e f b f f f . .
                . . f f f 1 f b b f 1 f f f . .
                . . . f f b b b b b b f f . . .
                . . . e e f e e e e f e e . . .
                . . e b f b 5 b b 5 b c b e . .
                . . e e f 5 5 5 5 5 5 f e e . .
                . . . . c b 5 5 5 5 b c . . . .
                . . . . . f f f f f f . . . . .
                `, img`
                . . . . . . . . . . . . . . . .
                . . . . . . . . c c . . . . . .
                . . . . . . . c 5 c . . . . . .
                . . . . c c c 5 5 c c c . . . .
                . . c c b c 5 5 5 5 c c c c . .
                . c b b 5 b 5 5 5 5 b 5 b b c .
                . c b 5 5 b b 5 5 b b 5 5 b c .
                . . f 5 5 5 b b b b 5 5 5 c . .
                . . f f 5 5 5 5 5 5 5 5 f f . .
                . . f f f b f e e f b f f f . .
                . . f f f 1 f b b f 1 f f f . .
                . . . f e e e b b b b f f . . .
                . . . e b b e e e e f b b e . .
                . . . e b b e b b 5 5 f e e . .
                . . . . c e e 5 5 5 5 5 f . . .
                . . . . . f f f f f f f . . . .
                `], 100, characterAnimations.rule(Predicate.MovingUp))
    characterAnimations.loopFrames(player1, [img`
                . . . . . . . c c . . . . . . .
                . . . . . . c 5 c . . . . . . .
                . . . . c c 5 5 5 c c c . . . .
                . . c c c c 5 5 5 5 c b c c . .
                . c b b 5 b 5 5 5 5 b 5 b b c .
                . c b 5 5 b b 5 5 b b 5 5 b c .
                . . c 5 5 5 b b b b 5 5 5 f . .
                . . . f 5 5 5 5 5 5 5 5 f f . .
                . . . . f e e e f b e e f f . .
                . . . . f e b b f 1 b f f f . .
                . . . . f b b b b b b f f . . .
                . . . . . f e e e e f e e . . .
                . . . . . f 5 b b e b b e . . .
                . . . . f 5 5 5 5 e b b e . . .
                . . . . c b 5 5 5 5 e e . . . .
                . . . . . f f f f f f . . . . .
                `, img`
                . . . . . . . . . . . . . . . .
                . . . . . . . c c . . . . . . .
                . . . . . . c c 5 c . . . . . .
                . . . . c c 5 5 5 c c c . . . .
                . . c c c c 5 5 5 5 c b c c . .
                . c b b 5 b 5 5 5 5 b 5 b b c .
                . c b 5 5 b b 5 5 b b 5 5 b c .
                . . c 5 5 5 b b b b 5 5 5 f . .
                . . . f 5 5 5 5 5 5 5 5 f f . .
                . . . . f e e e f b e e f f . .
                . . . . f e b b f 1 b f f f . .
                . . . . f b b b b e e f f . . .
                . . . . . f e e e b b e f . . .
                . . . . f 5 b b e b b e . . . .
                . . . . c 5 5 5 5 e e f . . . .
                . . . . . f f f f f f . . . . .
                `, img`
                . . . . . . . c c . . . . . . .
                . . . . . . c 5 c . . . . . . .
                . . . . c c 5 5 5 c c c . . . .
                . . c c c c 5 5 5 5 c b c c . .
                . c b b 5 b 5 5 5 5 b 5 b b c .
                . c b 5 5 b b 5 5 b b 5 5 b c .
                . . c 5 5 5 b b b b 5 5 5 f . .
                . . . f 5 5 5 5 5 5 5 5 f f . .
                . . . . f e e e f b e e f f . .
                . . . . f e b b f 1 b f f f . .
                . . . . f b b b b b b f f . . .
                . . . . . f e e e e f e e . . .
                . . . . . f 5 b b e b b e . . .
                . . . . f 5 5 5 5 e b b e . . .
                . . . . c b 5 5 5 5 e e . . . .
                . . . . . f f f f f f . . . . .
                `, img`
                . . . . . . . . . . . . . . . .
                . . . . . . . c c . . . . . . .
                . . . . . . c c 5 c . . . . . .
                . . . . c c 5 5 5 c c c . . . .
                . . c c c c 5 5 5 5 c b c c . .
                . c b b 5 b 5 5 5 5 b 5 b b c .
                . c b 5 5 b b 5 5 b b 5 5 b c .
                . . c 5 5 5 b b b b 5 5 5 f . .
                . . . f 5 5 5 5 5 5 5 5 f f . .
                . . . . f e e e f b e e f f . .
                . . . . f e b b f 1 b f f f . .
                . . . . f b b b b b b f f . . .
                . . . . . f e e e e e b b e . .
                . . . . f 5 5 b b b e b b e . .
                . . . . c 5 5 5 5 5 e e e . . .
                . . . . . f f f f f f . . . . .
                `], 100, characterAnimations.rule(Predicate.MovingLeft))
    load_section_state()
    apply_settings()
    world_gen_done = 1
    mark_hud_dirty()
    pause(800)
    if (loading_save == 0) {
        show_help()
    }
    
}

function respawn() {
    
    sprites.destroyAllSpritesOfKind(SpriteKind.Enemy)
    if (warden) {
        boss_leave()
    }
    
    if (has_bed) {
        if (secworld == 1 && world != bed_world) {
            world = bed_world
            tiles.setCurrentTilemap(tilemaps[world])
            load_section_state()
        }
        
        tiles.placeOnTile(player1, tiles.getTileLocation(bed_col, bed_row))
    } else {
        if (secworld == 1 && world != 0) {
            world = 0
            tiles.setCurrentTilemap(tilemaps[world])
            load_section_state()
        }
        
        player1.setPosition(spawn_x, spawn_y)
    }
    
    player1.vy = 0
    player_health.value = 100
    hunger_bar.value = 60
    temp_bar.value = 50
}

statusbars.onZero(StatusBarKind.Health, function on_status_zero(status: StatusBarSprite) {
    if (world_gen_done == 1 && status == player_health) {
        sfx_death()
        play_jingle(18)
        show_splash("You died!", "Back to your bed or the start...")
        respawn()
    }
    
})
//  Pushes a sprite up a slope tile when it walks into it from the side.
function step_up(sprite: Sprite) {
    if (sprite.isHittingTile(CollisionDirection.Right) || sprite.isHittingTile(CollisionDirection.Left)) {
        sprite.y += -3
    }
    
}

scene.onOverlapTile(SpriteKind.Player, assets.tile`
    myTile24
    `, function on_overlap_slope1(sprite: Sprite, location: tiles.Location) {
    step_up(sprite)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`
    myTile25
    `, function on_overlap_slope2(sprite2: Sprite, location2: tiles.Location) {
    step_up(sprite2)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`
    myTile75
    `, function on_overlap_slope3(sprite3: Sprite, location3: tiles.Location) {
    step_up(sprite3)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`
    myTile76
    `, function on_overlap_slope4(sprite4: Sprite, location4: tiles.Location) {
    step_up(sprite4)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`
    myTile62
    `, function on_overlap_slope5(sprite5: Sprite, location5: tiles.Location) {
    step_up(sprite5)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`
    myTile63
    `, function on_overlap_slope6(sprite6: Sprite, location6: tiles.Location) {
    step_up(sprite6)
})
scene.onHitWall(SpriteKind.rain, function on_hit_wall(sprite7: Sprite, location7: tiles.Location) {
    let splash: Sprite;
    if (fx_particles > 0 && Math.percentChance(50)) {
        splash = sprites.create(assets.image`
    fxSplash
    `, SpriteKind.fx)
        splash.setPosition(sprite7.x, sprite7.y + 4)
        splash.setFlag(SpriteFlag.Ghost, true)
        splash.lifespan = 150
    }
    
    sprites.destroy(sprite7)
})
let air_jump = 0
controller.up.onEvent(ControllerButtonEvent.Pressed, function on_up_pressed() {
    
    if (world_gen_done == 1 && inmenu == 0) {
        if (player1.isHittingTile(CollisionDirection.Bottom)) {
            player1.vy = -200
            air_jump = 1
            sfx_jump()
        } else if (inv[I_CLAWS] > 0 && (player1.isHittingTile(CollisionDirection.Left) || player1.isHittingTile(CollisionDirection.Right))) {
            //  climbing claws: tap up while touching a wall to climb it
            player1.vy = -170
            sfx_jump()
        } else if (inv[I_VINE_BOOTS] > 0 && air_jump == 1) {
            air_jump = 0
            player1.vy = -180
            player1.startEffect(effects.trail, 200)
            sfx_jump()
        }
        
    }
    
})
//  Walking, and lava
forever(function on_forever_move() {
    
    if (world_gen_done == 1 && dialog_open == 0) {
        if (controller.left.isPressed()) {
            player_facing = -1
        } else if (controller.right.isPressed()) {
            player_facing = 1
        } else if (using_mouse && game.runtime() - last_mouse_time < 4000) {
            if (scene.cameraProperty(CameraProperty.Left) + mouse_x < player1.x) {
                player_facing = -1
            } else {
                player_facing = 1
            }
            
        }
        
        //  you blink for a moment after getting hurt
        player1.setFlag(SpriteFlag.Invisible, game.runtime() < hurt_until && Math.idiv(game.runtime(), 100) % 2 == 0)
        if (tile_is(player1.tilemapLocation(), assets.tile`
    myTile50
    `) || tile_is(player1.tilemapLocation(), assets.tile`
    myTile44
    `)) {
            timer.throttle("lava", 500, function on_throttle_lava() {
                scene.cameraShake(2, 100)
                player1.startEffect(effects.fire, 100)
                player_health.value += -5
                sfx_hurt()
            })
            player1.ay = 200
            controller.moveSprite(player1, 25, 0)
        } else if (obj_is(player1.tilemapLocation(), assets.tile`
    ladder
    `)) {
            player1.ay = 0
            if (inmenu == 0 && controller.up.isPressed()) {
                player1.vy = -80
            } else if (inmenu == 0 && controller.down.isPressed()) {
                player1.vy = 80
            } else {
                player1.vy = 0
            }
            
            if (inmenu == 0) {
                controller.moveSprite(player1, 60, 0)
            } else {
                controller.moveSprite(player1, 0, 0)
            }
            
        } else {
            player1.ay = 500
            if (inmenu == 0) {
                if (inv[I_SWIFT_BOOTS] > 0) {
                    controller.moveSprite(player1, 92, 0)
                } else {
                    controller.moveSprite(player1, 70, 0)
                }
                
            } else {
                controller.moveSprite(player1, 0, 0)
            }
            
            if (player1.isHittingTile(CollisionDirection.Bottom)) {
                if (was_in_air) {
                    sfx_land()
                    if (fx_particles > 0) {
                        for (let dust_i = 0; dust_i < 4; dust_i++) {
                            spawn_fx(assets.image`
    fxDust
    `, player1.x + randint(-6, 6), player1.bottom - 2, randint(-40, 40), randint(-25, -8), 400, 40, 9)
                        }
                    }
                    
                }
                
                if (Math.abs(player1.vx) > 10) {
                    timer.throttle("step", 300, function on_throttle_step() {
                        sfx_step(mine_item_below(), tile_is(player1.tilemapLocation().getNeighboringLocation(CollisionDirection.Bottom), assets.tile`
    myTile60
    `) || (tile_is(player1.tilemapLocation().getNeighboringLocation(CollisionDirection.Bottom), assets.tile`
    myTile61
    `) || tile_is(player1.tilemapLocation().getNeighboringLocation(CollisionDirection.Bottom), assets.tile`
    snowPrint
    `)))
                    })
                    if (fx_particles > 0 && Math.abs(player1.vx) > 60 && Math.percentChance(25)) {
                        spawn_fx(assets.image`
    fxDust
    `, player1.x - player_facing * 5, player1.bottom - 2, 0 - player_facing * randint(10, 30), randint(-15, -5), 350, 40, 9)
                    }
                    
                    if (fx_details == 1 && tile_is(player1.tilemapLocation().getNeighboringLocation(CollisionDirection.Bottom), assets.tile`
    myTile60
    `)) {
                        tiles.setTileAt(player1.tilemapLocation().getNeighboringLocation(CollisionDirection.Bottom), assets.tile`
    snowPrint
    `)
                        print_spots.push(player1.tilemapLocation().getNeighboringLocation(CollisionDirection.Bottom))
                        print_times.push(game.runtime())
                    }
                    
                }
                
                was_in_air = false
            } else {
                was_in_air = player1.vy > 120
            }
            
        }
        
    }
    
    pause(50)
})
let was_in_air = false
//  What item the block under the player would drop (used for footstep sounds).
function mine_item_below(): number {
    
    below_index = find_mine(player1.tilemapLocation().getNeighboringLocation(CollisionDirection.Bottom))
    if (below_index < 0) {
        return I_DIRT
    }
    
    return mine_item[below_index]
}

let below_index = 0
//  ---------------- Aiming ----------------
let mouse_x = 0
let mouse_y = 0
let using_mouse = false
let aim_col = 0
let aim_row = 0
let cursor_ok = true
let last_mouse_time = -10000
browserEvents.onMouseMove(function on_mouse_move(x: number, y: number) {
    
    miniMenu.updateMenuPosition(x, y)
    
    mouse_x = x
    mouse_y = y
    using_mouse = true
    last_mouse_time = game.runtime()
})
browserEvents.onWheel(function on_on_wheel(dx: number, dy: number, dz: number) {
    if (dy > 0) {
        miniMenu.scrollMenus(miniMenu.MenuScroll.Down)
    } else if (dy < 0) {
        miniMenu.scrollMenus(miniMenu.MenuScroll.Up)
    }
    
})
forever(function on_forever_aim() {
    
    if (world_gen_done == 1 && dialog_open == 0) {
        if (aim_with_keys == 0 && (using_mouse && game.runtime() - last_mouse_time < 4000)) {
            //  aim with the mouse, up to 5 blocks away from the player
            aim_col = Math.trunc((scene.cameraProperty(CameraProperty.Left) + mouse_x) / 16)
            aim_row = Math.trunc((scene.cameraProperty(CameraProperty.Top) + mouse_y) / 16)
            if (Math.abs(aim_col - player1.tilemapLocation().column) <= 5 && Math.abs(aim_row - player1.tilemapLocation().row) <= 5) {
                select.setPosition(aim_col * 16 + 8, aim_row * 16 + 8)
                select.setFlag(SpriteFlag.Invisible, false)
                cursor_ok = true
            } else {
                select.setFlag(SpriteFlag.Invisible, true)
                cursor_ok = false
            }
            
        } else {
            //  aim with the D-pad: the block next to you (diagonals too, e.g. down + right)
            if (controller.left.isPressed()) {
                aim_dx = -1
            } else if (controller.right.isPressed()) {
                aim_dx = 1
            }
            
            if (controller.up.isPressed()) {
                aim_dy = -1
            } else if (controller.down.isPressed()) {
                aim_dy = 1
            } else if (controller.left.isPressed() || controller.right.isPressed()) {
                aim_dy = 0
            }
            
            if ((controller.up.isPressed() || controller.down.isPressed()) && !(controller.left.isPressed() || controller.right.isPressed())) {
                aim_dx = 0
            }
            
            if (aim_dx == 0 && aim_dy == 0) {
                aim_dx = 1
            }
            
            select.setPosition((player1.tilemapLocation().column + aim_dx) * 16 + 8, (player1.tilemapLocation().row + aim_dy) * 16 + 8)
            select.setFlag(SpriteFlag.Invisible, false)
            cursor_ok = true
        }
        
    }
    
})
let aim_dx = 1
let aim_dy = 0
//  ---------------- Mining (hold left click) ----------------
let mine_col = -1
let mine_row = -1
let mine_index = -1
let mine_progress = 0
let mine_last_time = 0
let tool_speeds = [1, 1.6, 2.2, 3, 4, 6]
game.onUpdate(function on_update_mining() {
    
    if (world_gen_done == 1 && (inmenu == 0 && (cursor_ok && (browserEvents.MouseLeft.isPressed() || controller.A.isPressed())))) {
        mine_spot = select.tilemapLocation()
        if (mine_spot.column != mine_col || mine_spot.row != mine_row) {
            mine_col = mine_spot.column
            mine_row = mine_spot.row
            mine_index = find_mine(mine_spot)
            mine_progress = 0
            crack.setFlag(SpriteFlag.Invisible, true)
        } else {
            mine_progress += game.runtime() - mine_last_time
        }
        
        if (mine_index >= 0) {
            if (pick_tier() < mine_tier[mine_index]) {
                timer.throttle("tier", 1500, function on_throttle_tier() {
                    player1.sayText("I need a better pickaxe", 1000)
                })
            } else if (mine_progress >= mine_time[mine_index] / tool_speeds[pick_tier()]) {
                break_block(mine_spot, mine_index)
                mine_col = -1
                crack.setFlag(SpriteFlag.Invisible, true)
            } else if (mine_time[mine_index] > 0) {
                timer.throttle("dig", 230, function on_throttle_dig() {
                    sfx_block(mine_item[mine_index], false)
                })
                crack.setPosition(mine_spot.x, mine_spot.y)
                crack.setFlag(SpriteFlag.Invisible, false)
                if (mine_progress * tool_speeds[pick_tier()] < mine_time[mine_index] / 3) {
                    crack.setImage(assets.image`
    crack1
    `)
                } else if (mine_progress * tool_speeds[pick_tier()] < mine_time[mine_index] * 2 / 3) {
                    crack.setImage(assets.image`
    crack2
    `)
                } else {
                    crack.setImage(assets.image`
    crack3
    `)
                }
                
            }
            
        } else if (tile_is(mine_spot, assets.tile`
    transparency16
    `) && walls.get(world, mine_spot.column, mine_spot.row) > 0) {
            if (mine_progress >= 400 / tool_speeds[pick_tier()]) {
                break_wall(mine_spot)
                mine_col = -1
                crack.setFlag(SpriteFlag.Invisible, true)
            } else {
                timer.throttle("dig", 230, function on_throttle_dig_wall() {
                    sfx_block(wall_items[walls.get(world, mine_spot.column, mine_spot.row) - 1], false)
                })
                crack.setPosition(mine_spot.x, mine_spot.y)
                crack.setFlag(SpriteFlag.Invisible, false)
                if (mine_progress * tool_speeds[pick_tier()] < 200) {
                    crack.setImage(assets.image`
    crack1
    `)
                } else {
                    crack.setImage(assets.image`
    crack2
    `)
                }
                
            }
            
        }
        
    } else {
        mine_col = -1
        if (crack) {
            crack.setFlag(SpriteFlag.Invisible, true)
        }
        
    }
    
    mine_last_time = game.runtime()
})
let mine_spot : tiles.Location = null
let chip_imgs : Image[] = []
for (let chip_c = 0; chip_c < 16; chip_c++) {
    chip_img = image.create(3, 3)
    chip_img.fill(chip_c)
    chip_img.setPixel(2, 2, 15)
    chip_img.setPixel(0, 0, 0)
    chip_imgs.push(chip_img)
}
function burst_chips(chip_loc: tiles.Location) {
    let chip_src: Image;
    let chip_col: number;
    if (fx_particles > 0) {
        chip_src = tiles.tileImageAtLocation(chip_loc)
        for (let chip_i = 0; chip_i < 4 + fx_particles * 2; chip_i++) {
            chip_col = chip_src.getPixel(randint(2, 13), randint(2, 13))
            if (chip_col > 0) {
                spawn_fx(chip_imgs[chip_col], chip_loc.x + randint(-5, 5), chip_loc.y + randint(-5, 5), randint(-70, 70), randint(-130, -50), randint(500, 800), 40, 9)
                fx_bit.ay = 420
            }
            
        }
    }
    
}

function break_block(loc: tiles.Location, index: number) {
    
    deco_restore = deco_base(loc)
    remove_location(glow_spots, loc)
    if (tile_is(loc, assets.tile`
    torch
    `) || tile_is(loc, assets.tile`
    campfire
    `) || tile_is(loc, assets.tile`
    crystalLamp
    `) || (tile_is(loc, assets.tile`
    lantern
    `) || comp_index(loc) >= 0)) {
        remove_location(torches, loc)
    } else if (tile_is(loc, assets.tile`
    sapling
    `)) {
        remove_location(saplings, loc)
    } else if (tile_is(loc, assets.tile`
    carrotSprout
    `)) {
        remove_location(carrot_sprouts, loc)
    } else if (tile_is(loc, assets.tile`
    chest
    `)) {
        //  keep the chest's items safe: they stay in the shared storage
        
    }
    
    burst_chips(loc)
    tiles.setTileAt(loc, assets.tile`
    transparency16
    `)
    if (deco_restore) {
        tiles.setTileAt(loc, deco_restore)
    }
    
    record_change(loc)
    tiles.setWallAt(loc, false)
    select.startEffect(effects.ashes, 150)
    sfx_block(mine_item[index], true)
    give(mine_item[index], Math.max(0, randint(mine_min[index], mine_max[index])))
    //  the lucky coin sometimes gives an extra piece of ore
    if (inv[I_LUCKY_COIN] > 0 && (mine_item[index] == I_COPPER_ORE || mine_item[index] == I_IRON_ORE || mine_item[index] == I_GOLD_ORE || mine_item[index] == I_CRYSTAL) && Math.percentChance(35)) {
        give(mine_item[index], 1)
    }
    
    //  plants on top of a mined block and vines under it fall too
    if (find_mine(loc.getNeighboringLocation(CollisionDirection.Top)) >= 0 && mine_time[find_mine(loc.getNeighboringLocation(CollisionDirection.Top))] == 0 && !tile_is(loc.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    torch
    `)) {
        tiles.setTileAt(loc.getNeighboringLocation(CollisionDirection.Top), assets.tile`
    transparency16
    `)
        record_change(loc.getNeighboringLocation(CollisionDirection.Top))
    }
    
    block_changed(loc)
}

//  ---------------- Attacking (click) ----------------
browserEvents.MouseLeft.onEvent(browserEvents.MouseButtonEvent.Pressed, function on_mouse_left_button_pressed(x2: number, y2: number) {
    miniMenu.clickMenuAtPosition(controller.A, x2, y2)
    if (map_open) {
        close_map()
    } else if (world_gen_done == 1 && inmenu == 0) {
        attack_mobs()
    }
    
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function on_a_pressed() {
    if (map_open) {
        close_map()
    } else if (world_gen_done == 1 && inmenu == 0) {
        attack_mobs()
    }
    
})
//  ---------------- Placing and using (hold right click) ----------------
//  Free = air, a cave wall in the background, or a small plant (plants get replaced).
function cursor_spot_free(): boolean {
    
    if (tiles.tileAtLocationIsWall(select.tilemapLocation())) {
        return false
    }
    
    if (tile_is(select.tilemapLocation(), assets.tile`
    transparency16
    `) || (tile_is(select.tilemapLocation(), assets.tile`
    myTile35
    `) || (tile_is(select.tilemapLocation(), assets.tile`
    myTile34
    `) || (tile_is(select.tilemapLocation(), assets.tile`
    myTile54
    `) || (tile_is(select.tilemapLocation(), assets.tile`
    mushBg
    `) || (tile_is(select.tilemapLocation(), assets.tile`
    ruinBg
    `) || (tile_is(select.tilemapLocation(), assets.tile`
    myTile17
    `) || (tile_is(select.tilemapLocation(), assets.tile`
    stoneBacking
    `) || tile_is(select.tilemapLocation(), assets.tile`
    brickBacking
    `))))))))) {
        return true
    }
    
    free_index = find_mine(select.tilemapLocation())
    return free_index >= 0 && (mine_time[free_index] == 0 && ((mine_item[free_index] == I_SEED || mine_item[free_index] == I_FIBER) && !tile_is(select.tilemapLocation(), assets.tile`
    sapling
    `)))
}

let free_index = 0
function cursor_on_ground() {
    return cursor_spot_free() && tiles.tileAtLocationIsWall(select.tilemapLocation().getNeighboringLocation(CollisionDirection.Bottom))
}

//  Places the chosen block at the cursor, or uses a chest / bed / table / furnace there.
function place_or_use() {
    
    place_spot = select.tilemapLocation()
    if (inv[selected_item] > 0 && (wall_items.indexOf(selected_item) >= 0 && walls.get(world, place_spot.column, place_spot.row) == 0)) {
        place_wall(place_spot, wall_items.indexOf(selected_item) + 1)
    } else if (obj_is(place_spot, assets.tile`
    chest
    `)) {
        open_chest()
    } else if (obj_is(place_spot, assets.tile`
    bed
    `)) {
        use_bed(place_spot)
    } else if (obj_is(place_spot, assets.tile`
    myTile9
    `) || obj_is(place_spot, assets.tile`
    furnace
    `)) {
        open_crafting()
    } else if (tile_is(place_spot, assets.tile`
    crate
    `)) {
        open_crate(place_spot)
    } else if (tile_is(place_spot, assets.tile`
    keyChest
    `)) {
        open_key_chest(place_spot)
    } else if (tile_is(place_spot, assets.tile`
    dungeonDoor
    `)) {
        use_door(place_spot)
    } else if (tile_is(place_spot, assets.tile`
    crateStarter
    `)) {
        open_starter_crate(place_spot)
    } else if (obj_is(place_spot, assets.tile`
    doorClosed
    `)) {
        toggle_door(place_spot, true)
    } else if (obj_is(place_spot, assets.tile`
    doorOpen
    `) && !(place_spot.column == player1.tilemapLocation().column && place_spot.row == player1.tilemapLocation().row)) {
        toggle_door(place_spot, false)
    } else if (tile_is(place_spot, assets.tile`
    lorePost
    `)) {
        read_sign(place_spot)
    } else if (altar_kind(place_spot) >= 0) {
        use_altar(altar_kind(place_spot), place_spot)
    } else if (inv[selected_item] > 0 && (comp_obj_items.indexOf(selected_item) >= 0 && back_index(place_spot) >= 0)) {
        place_composite(back_index(place_spot), comp_obj_items.indexOf(selected_item))
    } else if (inv[selected_item] > 0 && item_place[selected_item] && cursor_spot_free()) {
        if ((selected_item == I_CARROT || selected_item == I_SEED) && !cursor_on_ground()) {
            player1.sayText("plant it on the ground", 1000)
        } else {
            tiles.setTileAt(place_spot, item_place[selected_item])
            record_change(place_spot)
            tiles.setWallAt(place_spot, item_solid[selected_item])
            inv[selected_item] = inv[selected_item] - 1
            if (selected_item == I_TORCH || selected_item == I_CAMPFIRE || selected_item == I_LAMP || selected_item == I_LANTERN) {
                torches.push(place_spot)
                torch_placed = true
            } else if (selected_item == I_CARROT) {
                carrot_sprouts.push(place_spot)
            } else if (selected_item == I_SEED) {
                saplings.push(place_spot)
            }
            
            select.startEffect(effects.ashes, 150)
            sfx_place()
            block_changed(place_spot)
            mark_hud_dirty()
        }
        
    }
    
}

game.onUpdate(function on_update_place() {
    if (world_gen_done == 1 && (inmenu == 0 && (cursor_ok && browserEvents.MouseRight.isPressed()))) {
        timer.throttle("place", 220, place_or_use)
    }
    
})
let place_spot : tiles.Location = null
//  =====================================================================
//   DAY AND NIGHT
//  =====================================================================
game.onUpdateInterval(1000, function on_update_interval_clock() {
    
    if (world_gen_done == 1) {
        time_of_day = (time_of_day + 1) % DAY_LENGTH
        if (time_of_day < DAY_LENGTH * 0.5) {
            sky_level = 10
        } else if (time_of_day < DAY_LENGTH * 0.6) {
            sky_level = 10 - Math.trunc((time_of_day - DAY_LENGTH * 0.5) / (DAY_LENGTH * 0.1) * 6)
        } else if (time_of_day < DAY_LENGTH * 0.9) {
            sky_level = 4
        } else {
            sky_level = 4 + Math.trunc((time_of_day - DAY_LENGTH * 0.9) / (DAY_LENGTH * 0.1) * 6)
        }
        
        if (storm == 1) {
            sky_level = Math.max(sky_level - 3, 2)
        }
        
        if (sky_level != last_sky_level) {
            last_sky_level = sky_level
            mark_light_dirty()
        }
        
        if (is_night()) {
            sun_icon.setImage(assets.image`
    moon
    `)
        } else {
            sun_icon.setImage(assets.image`
    sun
    `)
        }
        
    }
    
})
let last_sky_level = 10
//  =====================================================================
//   FARMING
//  =====================================================================
let grow_index = 0
game.onUpdateInterval(15000, function on_update_interval_farming() {
    
    if (world_gen_done == 1) {
        grow_index = carrot_sprouts.length - 1
        while (grow_index >= 0) {
            if (!tile_is(carrot_sprouts[grow_index], assets.tile`
    carrotSprout
    `)) {
                carrot_sprouts.removeAt(grow_index)
            } else if (Math.percentChance(30)) {
                tiles.setTileAt(carrot_sprouts[grow_index], assets.tile`
    myTile92
    `)
                carrot_sprouts.removeAt(grow_index)
            }
            
            grow_index += -1
        }
        grow_index = saplings.length - 1
        while (grow_index >= 0) {
            if (!tile_is(saplings[grow_index], assets.tile`
    sapling
    `)) {
                saplings.removeAt(grow_index)
            } else if (Math.percentChance(20)) {
                grow_tree(saplings[grow_index])
                saplings.removeAt(grow_index)
            }
            
            grow_index += -1
        }
    }
    
})
//  =====================================================================
//   HUNGER AND TEMPERATURE (they pause while a menu is open)
//  =====================================================================
let hunger_timer = 0
let hunger_periods = [14000, 9000, 6000, 4000]
game.onUpdateInterval(2000, function on_update_interval_survival() {
    
    if (world_gen_done == 1 && inmenu == 0) {
        hunger_timer += 2000
        if (hunger_timer >= hunger_periods[difficulty]) {
            hunger_timer = 0
            hunger_bar.value += -1
        }
        
        if (hunger_bar.value <= 0) {
            player_health.value += -2
        } else if (hunger_bar.value >= 70) {
            player_health.value += 1
        }
        
        if (temperature_on == 1) {
            temp_now = target_temperature()
            if (temp_bar.value < temp_now) {
                temp_bar.value += Math.min(3, temp_now - temp_bar.value)
            } else if (temp_bar.value > temp_now) {
                temp_bar.value += 0 - Math.min(3, temp_bar.value - temp_now)
            }
            
            if (temp_bar.value <= 20) {
                player_health.value += -3
                player1.sayText("brrr", 800)
            } else if (temp_bar.value >= 85) {
                player_health.value += -2
                player1.sayText("so hot", 800)
            }
            
        } else {
            temp_bar.value = 50
        }
        
    }
    
})
let temp_now = 50
let temp_goal = 50
//  50 is comfortable. Below 20 you freeze, above 85 you overheat.
function target_temperature(): number {
    
    if (player1.y >= (UW_ROW - 2) * 16) {
        temp_goal = 88
        if (inv[I_CHARM] > 0) {
            temp_goal = 55
        }
        
    } else if (player1.tilemapLocation().row > sky_row[player1.tilemapLocation().column] + 8) {
        temp_goal = 45
    } else if (bg_biome == 2) {
        temp_goal = 15
        if (is_night()) {
            temp_goal = 5
        }
        
        if (player1.tilemapLocation().row >= sky_row[player1.tilemapLocation().column]) {
            temp_goal += 15
        }
        
        if (inv[I_COAT] > 0) {
            temp_goal += 25
        }
        
    } else if (bg_biome == 1) {
        temp_goal = 75
        if (is_night()) {
            temp_goal = 60
        }
        
    } else {
        temp_goal = 50
        if (is_night()) {
            temp_goal = 40
        }
        
    }
    
    for (let heat_spot of torches) {
        if (Math.abs(heat_spot.column - player1.tilemapLocation().column) <= 3 && Math.abs(heat_spot.row - player1.tilemapLocation().row) <= 3) {
            if (tile_is(heat_spot, assets.tile`
    campfire
    `)) {
                temp_goal = Math.max(temp_goal, 62)
            } else {
                temp_goal = Math.max(temp_goal, 50)
            }
            
        }
        
    }
    //  the Rime Warden freezes the air, the Cinder Colossus scorches it
    if (warden && boss_type == 1) {
        temp_goal += -35
    } else if (warden && boss_type == 3) {
        temp_goal += 20
        if (inv[I_CHARM] > 0) {
            temp_goal += -15
        }
        
    }
    
    if (temp_goal < 50) {
        if (inv[I_RIME_CLOAK] > 0) {
            temp_goal = 50
        } else if (inv[I_HEARTH] > 0) {
            temp_goal = Math.min(50, temp_goal + 20)
        }
        
    }
    
    return temp_goal
}

//  =====================================================================
//   MOBS
//   0 crawler (night plains, caves)   1 slime (night jungle)   2 frost wisp (night tundra)
//   3 fire imp (underworld)           4 spore walker (mushroom caves)
//  =====================================================================
let mob_frames1 = [assets.image`
    mobCrawler1
    `, assets.image`
    mobSlime1
    `, assets.image`
    mobWisp1
    `, assets.image`
    mobImp1
    `, assets.image`
    mobSpore1
    `]
let mob_frames2 = [assets.image`
    mobCrawler2
    `, assets.image`
    mobSlime2
    `, assets.image`
    mobWisp2
    `, assets.image`
    mobImp2
    `, assets.image`
    mobSpore2
    `]
let mob_hp = [3, 2, 3, 4, 3]
let mob_flies = [false, false, true, true, false]
let mob_speed = [40, 55, 35, 50, 25]
let mob_caps = [0, 2, 4, 6]
let mob_damage = [0, 4, 8, 12]
let mob : Sprite = null
let mob_spot : tiles.Location = null
let mob_tries = 0
let mob_type = 0
function pick_mob_type(): number {
    if (player1.y >= (UW_ROW - 4) * 16) {
        return 3
    }
    
    if (in_mushroom_zone(player1.tilemapLocation().column, player1.tilemapLocation().row)) {
        return 4
    }
    
    if (player1.tilemapLocation().row > sky_row[player1.tilemapLocation().column] + 8) {
        return 0
    }
    
    if (!is_night()) {
        return -1
    }
    
    return [0, 1, 2][bg_biome]
}

//  Tries a few random spots just off screen for a free spot with ground under it.
function spawn_mob() {
    
    mob_type = pick_mob_type()
    mob_tries = 0
    if (mob_type < 0) {
        mob_tries = 99
    }
    
    while (mob_tries < 6) {
        mob_tries += 1
        if (Math.percentChance(50)) {
            mob_spot = tiles.getTileLocation(player1.tilemapLocation().column + randint(11, 16), player1.tilemapLocation().row + randint(-6, 6))
        } else {
            mob_spot = tiles.getTileLocation(player1.tilemapLocation().column - randint(11, 16), player1.tilemapLocation().row + randint(-6, 6))
        }
        
        if (mob_spot.column >= 1 && (mob_spot.column <= 253 && (mob_spot.row >= 1 && mob_spot.row <= 253))) {
            if (!tiles.tileAtLocationIsWall(mob_spot) && (!tiles.tileAtLocationIsWall(mob_spot.getNeighboringLocation(CollisionDirection.Top)) && (mob_flies[mob_type] || tiles.tileAtLocationIsWall(mob_spot.getNeighboringLocation(CollisionDirection.Bottom))))) {
                mob = sprites.create(mob_frames1[mob_type], SpriteKind.Enemy)
                tiles.placeOnTile(mob, mob_spot)
                if (!mob_flies[mob_type]) {
                    mob.ay = 500
                }
                
                sprites.setDataNumber(mob, "type", mob_type)
                sprites.setDataNumber(mob, "hp", mob_hp[mob_type] + sec_dist())
                animation.runImageAnimation(mob, [mob_frames1[mob_type], mob_frames2[mob_type]], 300, true)
                add_eyes(mob, mob_type)
                mob_tries = 99
            }
            
        }
        
    }
}

game.onUpdateInterval(3000, function on_update_interval_spawn() {
    if (world_gen_done == 1 && inmenu == 0) {
        if (sprites.allOfKind(SpriteKind.Enemy).length < mob_caps[difficulty] + (difficulty > 0 ? Math.min(2, sec_dist()) : 0)) {
            if (Math.percentChance(45)) {
                spawn_mob()
            }
            
        }
        
    }
    
})
//  Mobs move toward the player. Walkers hop over blocks, slimes bounce, wisps and imps fly.
game.onUpdateInterval(200, function on_update_interval_mob_ai() {
    let mob_type2: number;
    for (let chaser of sprites.allOfKind(SpriteKind.Enemy)) {
        if (Math.abs(chaser.x - player1.x) > 400 || Math.abs(chaser.y - player1.y) > 300) {
            sprites.destroy(chaser)
        } else if (inmenu == 1) {
            chaser.vx = 0
            if (mob_flies[sprites.readDataNumber(chaser, "type")]) {
                chaser.vy = 0
            }
            
        } else if (!is_night() && (player1.tilemapLocation().row <= sky_row[player1.tilemapLocation().column] + 8 && Math.abs(chaser.x - player1.x) > 180)) {
            sprites.destroy(chaser)
        } else {
            mob_type2 = sprites.readDataNumber(chaser, "type")
            if (chaser.x < player1.x - 4) {
                chaser.vx = mob_speed[mob_type2]
            } else if (chaser.x > player1.x + 4) {
                chaser.vx = 0 - mob_speed[mob_type2]
            } else {
                chaser.vx = 0
            }
            
            if (mob_flies[mob_type2]) {
                if (chaser.y < player1.y - 4) {
                    chaser.vy = mob_speed[mob_type2] * 0.7
                } else if (chaser.y > player1.y + 4) {
                    chaser.vy = 0 - mob_speed[mob_type2] * 0.7
                } else {
                    chaser.vy = 0
                }
                
            } else if (mob_type2 == 1) {
                if (chaser.isHittingTile(CollisionDirection.Bottom) && Math.percentChance(35)) {
                    chaser.vy = -230
                }
                
            } else if (chaser.isHittingTile(CollisionDirection.Bottom) && (chaser.isHittingTile(CollisionDirection.Left) || chaser.isHittingTile(CollisionDirection.Right))) {
                chaser.vy = -200
            }
            
        }
        
    }
})
let mob_type2 = 0
function attack_mobs() {
    swing()
    attack_animals()
    attack_boss()
    for (let target of sprites.allOfKind(SpriteKind.Enemy)) {
        if (Math.abs(target.x - player1.x) <= 32 && Math.abs(target.y - player1.y) <= 32) {
            sprites.changeDataNumberBy(target, "hp", 0 - weapon_damage())
            sfx_hit()
            damage_number(target.x, target.y, weapon_damage())
            show_mob_health(target)
            //  knock it back, away from you
            target.vy = -120
            if (target.x < player1.x) {
                target.vx = -140
            } else {
                target.vx = 140
            }
            
            target.startEffect(effects.spray, 120)
            if (sprites.readDataNumber(target, "hp") <= 0) {
                mob_drops(sprites.readDataNumber(target, "type"))
                sfx_mob_die()
                target.destroy(effects.disintegrate, 200)
            }
            
        }
        
    }
}

function mob_drops(kind: number) {
    if (kind == 0) {
        give(I_MEAT, 1)
        if (Math.percentChance(60)) {
            give(I_HIDE, 1)
        }
        
    } else if (kind == 1) {
        give(I_GEL, randint(1, 2))
    } else if (kind == 2) {
        give(I_SHARD, randint(1, 2))
        if (Math.percentChance(30)) {
            give(I_HIDE, 1)
        }
        
    } else if (kind == 3) {
        give(I_EMBER, randint(1, 2))
    } else {
        give(I_MUSHROOM, randint(1, 2))
    }
    
}

sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function on_mob_touch(sprite8: Sprite, otherSprite: Sprite) {
    if (inmenu == 0) {
        timer.throttle("hurt", 1000, function on_throttle_hurt() {
            hurt_player(mob_damage[difficulty] + (difficulty > 0 ? 2 * Math.min(4, sec_dist()) : 0))
            player1.vy = -150
            //  knock the mob back so it can't hit again straight away
            if (otherSprite.x < player1.x) {
                otherSprite.vx = -150
            } else {
                otherSprite.vx = 150
            }
            
            otherSprite.vy = -100
        })
    }
    
})
//  =====================================================================
//   MUSIC (a looping tune for each place, and one for night)
//   0 plains  1 jungle  2 tundra  3 night  4 caves  5 mushroom caves  6 underworld  7 title
//  =====================================================================
//  The songs are in the project's assets: open them in the song editor to change them.
let music_songs = [assets.song`
    songPlains
    `, assets.song`
    songJungle
    `, assets.song`
    songTundra
    `, assets.song`
    songNight
    `, assets.song`
    songCaves
    `, assets.song`
    songMushroom
    `, assets.song`
    songUnderworld
    `, assets.song`
    songTitle
    `, assets.song`
    songPlains2
    `, assets.song`
    songJungle2
    `, assets.song`
    songTundra2
    `, assets.song`
    songNight2
    `, assets.song`
    songCaves2
    `, assets.song`
    songMushroom2
    `, assets.song`
    songUnderworld2
    `, assets.song`
    songStorm
    `, assets.song`
    songSunset
    `, assets.song`
    jingleSleep
    `, assets.song`
    jingleDeath
    `, assets.song`
    songBoss
    `, assets.song`
    jingleVictory
    `]
//  Music groups: 0 plains, 1 jungle, 2 tundra, 3 night, 4 caves, 5 mushroom caves,
//  6 underworld, 7 title, 8 storm, 9 sunset/sunrise.
//  Each group has one or two songs (-1 = none); one is picked at random.
let group_song_a = [0, 1, 2, 3, 4, 5, 6, 7, 15, 16, 19, -1]
let group_song_b = [8, 9, 10, 11, 12, 13, 14, -1, -1, -1, -1, -1]
let current_music = -1
let jingle_until = 0
let music_want = -1
let music_want_since = 0
let music_last_song = -1
let music_plays = 0
let music_rest_until = 0
//  The game calls this all the time with the music it wants for where you are; the music
//  director below decides when to actually change.
function play_music(group: number) {
    
    if (group != music_want) {
        music_want = group
        music_want_since = control.millis()
    }
    
}

function music_volume(): number {
    return Math.round(base_volume() * [0.3, 0.5, 0.75][music_level])
}

function base_volume(): number {
    return [0, 25, 70, 140][sound_level]
}

//  Pick a song for a place, taking turns when the place has two.
function choose_song(song_group: number): number {
    if (song_group < 0 || group_song_a[song_group] < 0) {
        return -1
    }
    
    if (group_song_b[song_group] < 0) {
        return group_song_a[song_group]
    }
    
    if (music_last_song == group_song_a[song_group]) {
        return group_song_b[song_group]
    }
    
    if (music_last_song == group_song_b[song_group]) {
        return group_song_a[song_group]
    }
    
    if (Math.percentChance(50)) {
        return group_song_b[song_group]
    }
    
    return group_song_a[song_group]
}

function start_music_group(start_group: number, fade_ms: number) {
    
    current_music = start_group
    music_plays = 0
    music_rest_until = 0
    let start_song = choose_song(start_group)
    if (start_song < 0) {
        //  a quiet place (caves at first): just fade out
        music_last_song = -1
        musicbox.stop(fade_ms)
    } else {
        music_last_song = start_song
        musicbox.play(music_songs[start_song], false, fade_ms)
    }
    
}

function on_update_interval_music_director() {
    let urgent: any;
    
    musicbox.setLevel(music_volume())
    if (music_on == 0 || control.millis() < jingle_until) {
        return
    }
    
    if (music_want != current_music) {
        //  Wardens, the title and coming back from silence change at once; other changes wait a moment
        urgent = music_want == 10 || music_want == 7 || current_music == 10 || current_music < 0
        if (urgent) {
            start_music_group(music_want, 500)
        } else if (control.millis() - music_want_since > 2500) {
            start_music_group(music_want, 2000)
        }
        
        return
    }
    
    if (music_last_song >= 0 && !musicbox.isPlaying()) {
        if (music_plays < 1 || current_music == 10 || current_music == 7) {
            //  play it through once more (fights and the title keep going)
            music_plays += 1
            musicbox.play(music_songs[music_last_song], false, 50)
        } else if (music_rest_until == 0) {
            //  a short quiet rest, then something new
            music_rest_until = control.millis() + randint(6000, 16000)
        } else if (control.millis() >= music_rest_until) {
            start_music_group(current_music, 50)
        }
        
    }
    
}

//  runs in the background, so the music carries on while a dialog or menu is open
control.runInParallel(function music_director_loop() {
    while (true) {
        on_update_interval_music_director()
        pause(500)
    }
})
//  A short tune (sleeping, dying, a relic). The normal music comes back after it.
function play_jingle(song_index: number) {
    
    if (music_on == 1) {
        musicbox.play(music_songs[song_index], false, 250)
        current_music = -1
        jingle_until = control.millis() + 3500
    }
    
}

function stop_music() {
    
    current_music = -1
    musicbox.stop(500)
}

//  =====================================================================
//   SOUND EFFECTS
//  =====================================================================
//  Every sound is two or more effects played together (or one after another)
//  so it sounds fuller than a single beep.
function sfx_jump() {
    music.play(music.createSoundEffect(WaveShape.Sine, 220, 520, 112, 0, 120, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
    music.play(music.createSoundEffect(WaveShape.Noise, 900, 400, 40, 0, 60, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
}

function sfx_land() {
    music.play(music.createSoundEffect(WaveShape.Noise, 300, 80, 96, 0, 70, SoundExpressionEffect.None, InterpolationCurve.Logarithmic), music.PlaybackMode.InBackground)
}

function sfx_hurt() {
    music.play(music.createSoundEffect(WaveShape.Sawtooth, 420, 110, 240, 0, 260, SoundExpressionEffect.Vibrato, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
    music.play(music.createSoundEffect(WaveShape.Noise, 1200, 200, 176, 0, 120, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
}

function sfx_hit() {
    music.play(music.createSoundEffect(WaveShape.Noise, 1600, 300, 224, 0, 90, SoundExpressionEffect.None, InterpolationCurve.Logarithmic), music.PlaybackMode.InBackground)
    music.play(music.createSoundEffect(WaveShape.Square, 240, 90, 144, 0, 90, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
}

function sfx_mob_die() {
    music.play(music.createSoundEffect(WaveShape.Square, 700, 60, 176, 0, 420, SoundExpressionEffect.Vibrato, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
    music.play(music.createSoundEffect(WaveShape.Noise, 2000, 100, 144, 0, 300, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
}

function sfx_menu() {
    music.play(music.createSoundEffect(WaveShape.Sine, 660, 990, 96, 0, 60, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
}

function sfx_menu_select() {
    music.play(music.createSoundEffect(WaveShape.Square, 880, 880, 72, 0, 40, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
    timer.after(45, function on_after_select_2() {
        music.play(music.createSoundEffect(WaveShape.Square, 1320, 1320, 64, 0, 50, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
    })
}

function sfx_menu_back() {
    music.play(music.createSoundEffect(WaveShape.Sine, 990, 600, 80, 0, 70, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
}

function sfx_error() {
    music.play(music.createSoundEffect(WaveShape.Square, 200, 180, 112, 0, 120, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
    timer.after(130, function on_after_error_2() {
        music.play(music.createSoundEffect(WaveShape.Square, 150, 140, 112, 0, 160, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
    })
}

//  Little rising arpeggio when you make something.
function sfx_craft() {
    music.play(music.createSoundEffect(WaveShape.Triangle, 523, 523, 144, 0, 80, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
    timer.after(80, function on_after_craft_2() {
        music.play(music.createSoundEffect(WaveShape.Triangle, 659, 659, 144, 0, 80, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
    })
    timer.after(160, function on_after_craft_3() {
        music.play(music.createSoundEffect(WaveShape.Triangle, 784, 784, 144, 0, 80, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
        music.play(music.createSoundEffect(WaveShape.Sine, 1568, 1568, 80, 0, 220, SoundExpressionEffect.Tremolo, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
    })
}

//  Three quick crunches.
function sfx_eat() {
    music.play(music.createSoundEffect(WaveShape.Noise, 500, 150, 176, 0, 70, SoundExpressionEffect.None, InterpolationCurve.Logarithmic), music.PlaybackMode.InBackground)
    timer.after(120, function on_after_eat_2() {
        music.play(music.createSoundEffect(WaveShape.Noise, 420, 120, 160, 0, 70, SoundExpressionEffect.None, InterpolationCurve.Logarithmic), music.PlaybackMode.InBackground)
    })
    timer.after(240, function on_after_eat_3() {
        music.play(music.createSoundEffect(WaveShape.Noise, 380, 100, 144, 0, 70, SoundExpressionEffect.None, InterpolationCurve.Logarithmic), music.PlaybackMode.InBackground)
        music.play(music.createSoundEffect(WaveShape.Sine, 600, 900, 64, 0, 120, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
    })
}

function sfx_place() {
    music.play(music.createSoundEffect(WaveShape.Square, 170, 60, 176, 0, 90, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
    music.play(music.createSoundEffect(WaveShape.Noise, 500, 100, 128, 0, 70, SoundExpressionEffect.None, InterpolationCurve.Logarithmic), music.PlaybackMode.InBackground)
}

function sfx_death() {
    music.play(music.createSoundEffect(WaveShape.Triangle, 600, 60, 255, 0, 900, SoundExpressionEffect.Vibrato, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
    music.play(music.createSoundEffect(WaveShape.Noise, 800, 60, 144, 0, 700, SoundExpressionEffect.None, InterpolationCurve.Logarithmic), music.PlaybackMode.InBackground)
}

//  Material of a block: 0 dirt / plants, 1 stone and ore, 2 wood, 3 snow
function block_material(item2: number): number {
    if (item2 == I_STONE || (item2 == I_BLKSTONE || (item2 == 38 || (item2 == 5 || (item2 == 6 || (item2 == 31 || item2 >= I_COPPER_ORE && item2 <= I_GOLD_ORE)))))) {
        return 1
    }
    
    if (item2 == I_WOOD || (item2 == 30 || (item2 >= 7 && item2 <= 10 || item2 >= I_TABLE && item2 <= I_BED))) {
        return 2
    }
    
    return 0
}

//  Digging: stone clinks, wood knocks, dirt crunches. A bigger version when it breaks.
function sfx_block(item: number, broken: boolean) {
    if (block_material(item) == 1) {
        if (broken) {
            music.play(music.createSoundEffect(WaveShape.Noise, 3000, 500, 240, 0, 200, SoundExpressionEffect.None, InterpolationCurve.Logarithmic), music.PlaybackMode.InBackground)
            music.play(music.createSoundEffect(WaveShape.Square, 1800, 1500, 96, 0, 90, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
            music.play(music.createSoundEffect(WaveShape.Triangle, 180, 70, 160, 0, 150, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
        } else {
            music.play(music.createSoundEffect(WaveShape.Square, 2100, 1800, 88, 0, 40, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
            music.play(music.createSoundEffect(WaveShape.Noise, 4000, 2000, 80, 0, 30, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
        }
        
    } else if (block_material(item) == 2) {
        if (broken) {
            music.play(music.createSoundEffect(WaveShape.Triangle, 320, 100, 255, 0, 200, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
            music.play(music.createSoundEffect(WaveShape.Noise, 900, 200, 144, 0, 150, SoundExpressionEffect.None, InterpolationCurve.Logarithmic), music.PlaybackMode.InBackground)
        } else {
            music.play(music.createSoundEffect(WaveShape.Triangle, 280, 200, 192, 0, 60, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
            music.play(music.createSoundEffect(WaveShape.Noise, 700, 400, 64, 0, 40, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
        }
        
    } else if (broken) {
        music.play(music.createSoundEffect(WaveShape.Noise, 700, 90, 224, 0, 180, SoundExpressionEffect.None, InterpolationCurve.Logarithmic), music.PlaybackMode.InBackground)
        music.play(music.createSoundEffect(WaveShape.Triangle, 140, 60, 128, 0, 120, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
    } else {
        music.play(music.createSoundEffect(WaveShape.Noise, 400, 180, 120, 0, 45, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
    }
    
}

//  Footsteps, by what you're walking on (snow crunches softly).
function sfx_step(step_item: number, on_snow: boolean) {
    if (on_snow) {
        music.play(music.createSoundEffect(WaveShape.Noise, 1400, 700, 48, 0, 60, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
    } else if (block_material(step_item) == 1) {
        music.play(music.createSoundEffect(WaveShape.Noise, 2400, 1600, 35, 0, 30, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
    } else if (block_material(step_item) == 2) {
        music.play(music.createSoundEffect(WaveShape.Triangle, 240, 200, 56, 0, 40, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
    } else {
        music.play(music.createSoundEffect(WaveShape.Noise, 500, 250, 42, 0, 40, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
    }
    
}

//  =====================================================================
//   ANIMALS (friendly, out in the daytime)
//   0 cow (plains)  1 pig (plains, jungle)  2 chicken (plains)
//   3 snow rabbit (tundra)  4 parrot (jungle)
//  =====================================================================
let animal_right1 = [assets.image`
    animalCow1
    `, assets.image`
    animalPig1
    `, assets.image`
    animalHen1
    `, assets.image`
    animalRabbit1
    `, assets.image`
    animalParrot1
    `]
let animal_right2 = [assets.image`
    animalCow2
    `, assets.image`
    animalPig2
    `, assets.image`
    animalHen2
    `, assets.image`
    animalRabbit2
    `, assets.image`
    animalParrot2
    `]
let animal_left1 = [assets.image`
    animalCow1L
    `, assets.image`
    animalPig1L
    `, assets.image`
    animalHen1L
    `, assets.image`
    animalRabbit1L
    `, assets.image`
    animalParrot1L
    `]
let animal_left2 = [assets.image`
    animalCow2L
    `, assets.image`
    animalPig2L
    `, assets.image`
    animalHen2L
    `, assets.image`
    animalRabbit2L
    `, assets.image`
    animalParrot2L
    `]
let animal_speed = [18, 24, 28, 45, 35]
let animal_hp = [4, 3, 2, 2, 2]
let animal : Sprite = null
let animal_spot : tiles.Location = null
let animal_type = 0
let animal_col = 0
function pick_animal_type(): number {
    if (bg_biome == 0) {
        return [0, 0, 1, 2, 2][randint(0, 4)]
    }
    
    if (bg_biome == 1) {
        return [4, 4, 1][randint(0, 2)]
    }
    
    return 3
}

//  Animals appear on the ground just off screen.
function spawn_animal() {
    
    animal_type = pick_animal_type()
    if (Math.percentChance(50)) {
        animal_col = player1.tilemapLocation().column + randint(11, 17)
    } else {
        animal_col = player1.tilemapLocation().column - randint(11, 17)
    }
    
    if (animal_col >= 1 && (animal_col <= 253 && sky_row[animal_col] < 250)) {
        animal_spot = tiles.getTileLocation(animal_col, sky_row[animal_col] - 1)
        if (!tiles.tileAtLocationIsWall(animal_spot)) {
            animal = sprites.create(animal_right1[animal_type], SpriteKind.animal)
            tiles.placeOnTile(animal, animal_spot)
            animal.ay = 500
            if (animal_type == 4) {
                animal.ay = 220
            }
            
            sprites.setDataNumber(animal, "type", animal_type)
            sprites.setDataNumber(animal, "hp", animal_hp[animal_type])
            sprites.setDataNumber(animal, "dir", 0)
            sprites.setDataNumber(animal, "flee", 0)
        }
        
    }
    
}

game.onUpdateInterval(4000, function on_update_interval_animal_spawn() {
    if (world_gen_done == 1 && (inmenu == 0 && !is_night())) {
        if (player1.tilemapLocation().row <= sky_row[player1.tilemapLocation().column] + 6) {
            if (sprites.allOfKind(SpriteKind.animal).length < 5 && Math.percentChance(45)) {
                spawn_animal()
            }
            
        }
        
    }
    
})
function set_animal_walk(critter: Sprite, walk_dir: number) {
    
    critter_type = sprites.readDataNumber(critter, "type")
    sprites.setDataNumber(critter, "dir", walk_dir)
    animation.stopAnimation(animation.AnimationTypes.All, critter)
    if (walk_dir > 0) {
        animation.runImageAnimation(critter, [animal_right1[critter_type], animal_right2[critter_type]], 250, true)
    } else if (walk_dir < 0) {
        animation.runImageAnimation(critter, [animal_left1[critter_type], animal_left2[critter_type]], 250, true)
    }
    
}

let critter_type = 0
//  Animals wander about, hop over blocks, and run away after being hit.
game.onUpdateInterval(400, function on_update_interval_animal_ai() {
    
    for (let critter of sprites.allOfKind(SpriteKind.animal)) {
        if (Math.abs(critter.x - player1.x) > 420 || Math.abs(critter.y - player1.y) > 300) {
            sprites.destroy(critter)
        } else if (inmenu == 1) {
            critter.vx = 0
        } else {
            critter_dir = sprites.readDataNumber(critter, "dir")
            if (sprites.readDataNumber(critter, "flee") > game.runtime()) {
                if (critter.x < player1.x) {
                    critter_dir = -1
                } else {
                    critter_dir = 1
                }
                
            } else if (Math.percentChance(25)) {
                critter_dir = randint(-1, 1)
            }
            
            if (critter_dir != sprites.readDataNumber(critter, "dir")) {
                set_animal_walk(critter, critter_dir)
            }
            
            critter.vx = critter_dir * animal_speed[sprites.readDataNumber(critter, "type")]
            if (sprites.readDataNumber(critter, "flee") > game.runtime()) {
                critter.vx = critter.vx * 2.5
            }
            
            if (critter.isHittingTile(CollisionDirection.Bottom) && (critter.isHittingTile(CollisionDirection.Left) || critter.isHittingTile(CollisionDirection.Right))) {
                critter.vy = -190
            } else if (sprites.readDataNumber(critter, "type") == 4 && Math.percentChance(15)) {
                critter.vy = -110
            }
            
        }
        
    }
})
let critter_dir = 0
function animal_sound(kind: number) {
    if (kind == 0) {
        music.play(music.createSoundEffect(WaveShape.Sawtooth, 190, 120, 110, 0, 650, SoundExpressionEffect.Vibrato, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
    } else if (kind == 1) {
        music.play(music.createSoundEffect(WaveShape.Square, 320, 200, 90, 0, 140, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
    } else if (kind == 2) {
        music.play(music.createSoundEffect(WaveShape.Square, 900, 1300, 60, 0, 80, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
    } else if (kind == 3) {
        music.play(music.createSoundEffect(WaveShape.Sine, 1300, 1700, 50, 0, 60, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
    } else {
        music.play(music.createSoundEffect(WaveShape.Triangle, 1500, 2300, 80, 0, 140, SoundExpressionEffect.Warble, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
    }
    
}

//  Now and then a nearby animal makes a noise.
game.onUpdateInterval(5000, function on_update_interval_animal_noise() {
    
    if (world_gen_done == 1 && inmenu == 0) {
        noise_made = false
        for (let noisy of sprites.allOfKind(SpriteKind.animal)) {
            if (!noise_made && (Math.abs(noisy.x - player1.x) < 170 && Math.percentChance(30))) {
                animal_sound(sprites.readDataNumber(noisy, "type"))
                noise_made = true
            }
            
        }
    }
    
})
let noise_made = false
function attack_animals() {
    for (let prey of sprites.allOfKind(SpriteKind.animal)) {
        if (Math.abs(prey.x - player1.x) <= 32 && Math.abs(prey.y - player1.y) <= 32) {
            sprites.changeDataNumberBy(prey, "hp", 0 - (1 + Math.idiv(pick_tier(), 2)))
            sprites.setDataNumber(prey, "flee", game.runtime() + 2500)
            prey.vy = -110
            sfx_hit()
            animal_sound(sprites.readDataNumber(prey, "type"))
            if (sprites.readDataNumber(prey, "hp") <= 0) {
                animal_drops(sprites.readDataNumber(prey, "type"))
                prey.destroy(effects.disintegrate, 200)
            }
            
        }
        
    }
}

function animal_drops(kind2: number) {
    if (kind2 == 0) {
        give(I_MEAT, 2)
        give(I_HIDE, 1)
    } else if (kind2 == 1) {
        give(I_MEAT, 2)
    } else if (kind2 == 2) {
        give(I_MEAT, 1)
    } else if (kind2 == 3) {
        give(I_MEAT, 1)
        if (Math.percentChance(50)) {
            give(I_HIDE, 1)
        }
        
    } else {
        give(I_MEAT, 1)
    }
    
}

//  =====================================================================
//   TITLE SCREEN AND WORLD OPTIONS
//  =====================================================================
load_settings()
scene.setBackgroundImage(assets.image`
    bgTitle
    `)
let rain_images = [img`
        . . . . . . . 1 . . . . . . . .
        . . . . . . . 9 . . . . . . . .
        . . . . . . . 9 . . . . . . . .
        . . . . . . . 9 . . . . . . . .
        . . . . . . . 9 . . . . . . . .
        . . . . . . . 9 . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        `, img`
        . . . . . . . . 1 . . . . . . .
        . . . . . . . . 9 . . . . . . .
        . . . . . . . . 9 . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        `, img`
        . . . . . . . . 1 . . . . . . .
        . . . . . . . . 9 . . . . . . .
        . . . . . . . . 9 . . . . . . .
        . . . . . . . . 9 . . . . . . .
        . . . . . . . . 9 . . . . . . .
        . . . . . . . . 9 . . . . . . .
        . . . . . . . . 9 . . . . . . .
        . . . . . . . . 9 . . . . . . .
        . . . . . . . . 9 . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        `]
let storm_chance = randint(15, 35)
function make_loading_bar() {
    
    statusbar = statusbars.create(200, 8, StatusBarKind.Health)
    statusbar.value = 0
    statusbar.setColor(7, 12)
    statusbar.setBarBorder(1, 13)
    statusbar.setLabel("Generating world", 1)
    statusbar.setPosition(160, 200)
    statusbar.setFlag(SpriteFlag.RelativeToCamera, true)
    pause(100)
}

function open_title_menu() {
    
    let title_entries : miniMenu.MenuItem[] = []
    title_offset = 0
    if (settings.exists("tu_save_state")) {
        title_offset = 1
        title_entries.push(miniMenu.createMenuItem("Continue your world"))
    }
    
    title_entries.push(miniMenu.createMenuItem("New normal world"))
    title_entries.push(miniMenu.createMenuItem("New sectional world (bigger)"))
    title_entries.push(miniMenu.createMenuItem("World options"))
    myMenu = miniMenu.createMenuFromArray(title_entries)
    if (title_offset == 1) {
        style_menu_look(myMenu, "A new world replaces your save", 200, 85)
    } else {
        style_menu_look(myMenu, "Choose a world", 200, 70)
    }
    
    myMenu.y = 150
    myMenu.onButtonPressed(controller.A, function on_title_pick(selection: any, selectedIndex: number) {
        sprites.destroyAllSpritesOfKind(SpriteKind.MiniMenu)
        if (selectedIndex - title_offset == -1) {
            continue_world()
        } else if (selectedIndex - title_offset == 0) {
            start_world(1)
        } else if (selectedIndex - title_offset == 1) {
            open_size_menu()
        } else {
            open_world_options()
        }
        
    })
}

let title_offset = 0
function open_world_options() {
    
    myMenu = miniMenu.createMenu(miniMenu.createMenuItem("Caves: " + amount_names[cave_amount]), miniMenu.createMenuItem("Ores: " + amount_names[ore_amount]), miniMenu.createMenuItem("Biome size: " + size_names[biome_size]), miniMenu.createMenuItem("Difficulty: " + difficulty_names[difficulty]), miniMenu.createMenuItem("Back"))
    style_menu_look(myMenu, "World options", 180, 100)
    myMenu.y = 150
    myMenu.onButtonPressed(controller.A, function on_option_pick(selection9: any, selectedIndex9: any) {
        
        sprites.destroyAllSpritesOfKind(SpriteKind.MiniMenu)
        if (selectedIndex9 == 0) {
            cave_amount = (cave_amount + 1) % 3
        } else if (selectedIndex9 == 1) {
            ore_amount = (ore_amount + 1) % 3
        } else if (selectedIndex9 == 2) {
            biome_size = (biome_size + 1) % 3
        } else if (selectedIndex9 == 3) {
            difficulty = (difficulty + 1) % 4
        }
        
        save_settings()
        if (selectedIndex9 == 4) {
            open_title_menu()
        } else {
            open_world_options()
        }
        
    })
}

function open_size_menu() {
    
    myMenu = miniMenu.createMenu(miniMenu.createMenuItem("4 sections"), miniMenu.createMenuItem("6 sections"), miniMenu.createMenuItem("8 sections"), miniMenu.createMenuItem("Custom size"))
    style_menu_look(myMenu, "How big?", 180, 90)
    myMenu.y = 150
    myMenu.onButtonPressed(controller.A, function on_size_pick(selection6: any, selectedIndex6: any) {
        sprites.destroyAllSpritesOfKind(SpriteKind.MiniMenu)
        if (selectedIndex6 == 0) {
            start_world(4)
        } else if (selectedIndex6 == 1) {
            start_world(6)
        } else if (selectedIndex6 == 2) {
            start_world(8)
        } else {
            start_world(Math.max(2, Math.min(99, game.askForNumber("How many sections? (2-99)", 2))))
        }
        
    })
}

function start_world(sections: number) {
    
    if (loading_save == 0) {
        play_intro()
    }
    
    make_loading_bar()
    if (loading_save == 0) {
        world_seed = randint(1, 2000000000)
    }
    
    gen_reseed(world_seed)
    spawn_col = 127
    jungle_home = wrand(0, sections - 1)
    tundra_home = wrand(0, sections - 1)
    if (sections > 1 && tundra_home == jungle_home) {
        tundra_home = (jungle_home + wrand(1, sections - 1)) % sections
    }
    
    DAY_LENGTH = day_minutes_options[day_option] * 60
    secnum = sections
    sprites.destroyAllSpritesOfKind(SpriteKind.title_fx)
    init_explored()
    walls.reset(Math.max(1, secnum))
    world = 0
    load_p = 100 / (8 * sections)
    if (sections == 1) {
        secworld = 0
        tilemap_1 = tilemap`
    level4
    `
        tiles.setCurrentTilemap(tilemap_1)
        world_gen()
    } else {
        secworld = 1
        tilemaps = []
        for (let index43 = 0; index43 < sections; index43++) {
            tilemaps.push(tilemap`
    level4
    `)
        }
        for (let index44 = 0; index44 < sections; index44++) {
            tiles.setCurrentTilemap(tilemaps[world])
            world_gen()
            world += 1
        }
    }
    
    makeplayer()
    if (loading_save == 1) {
        apply_save()
    } else {
        save_game(false)
    }
    
}

//  =====================================================================
//   STRUCTURES
//   Warden shrines (jungle and tundra surface), the Gloom vault (deep caves),
//   the Cinder forge (underworld), lost expedition camps and buried ruins.
//  =====================================================================
function make_structures() {
    reset_used_space()
    //  sectional worlds: a temple is sure to be in its home section, elsewhere only sometimes
    if (secworld == 0 || world == jungle_home || wchance(20)) {
        make_dungeon_surface(0)
    }
    
    if (secworld == 0 || world == tundra_home || wchance(20)) {
        make_dungeon_surface(1)
    }
    
    make_dungeon_gloom()
    make_dungeon_cinder()
    if (world == 0) {
        make_watchtower()
    }
    
    for (let camp_i = 0; camp_i < wrand(2, 3); camp_i++) {
        make_camp()
    }
    for (let ruin_i = 0; ruin_i < 3 + wrand(0, 2); ruin_i++) {
        make_themed_ruin()
    }
    for (let crystal_i = 0; crystal_i < 3 + ore_amount * 2; crystal_i++) {
        make_vein(assets.tile`
    oreCrystal
    `, assets.tile`
    myTile16
    `, wrand(170, 208))
    }
}

//  A brick room: walls all round, the old back wall inside, and a door on each side.
function build_room(rx: number, ry: number, rw: number, rh: number, wall_tile: Image, door_height: number) {
    for (let room_dy = 0; room_dy < rh; room_dy++) {
        for (let room_dx = 0; room_dx < rw; room_dx++) {
            if (rx + room_dx >= 1 && (rx + room_dx <= 253 && (ry + room_dy >= 1 && ry + room_dy <= 253))) {
                if (room_dx == 0 || room_dx == rw - 1 || room_dy == 0 || room_dy == rh - 1) {
                    tiles.setTileAt(tiles.getTileLocation(rx + room_dx, ry + room_dy), wall_tile)
                } else {
                    tiles.setTileAt(tiles.getTileLocation(rx + room_dx, ry + room_dy), assets.tile`
    ruinBg
    `)
                }
                
            }
            
        }
    }
    for (let door_dy = 0; door_dy < door_height; door_dy++) {
        if (rx >= 1) {
            tiles.setTileAt(tiles.getTileLocation(rx, ry + rh - 2 - door_dy), assets.tile`
    ruinBg
    `)
        }
        
        if (rx + rw - 1 <= 253) {
            tiles.setTileAt(tiles.getTileLocation(rx + rw - 1, ry + rh - 2 - door_dy), assets.tile`
    ruinBg
    `)
        }
        
    }
}

//  Fills empty space under a building so it never floats.
function fill_under(fcol2: number, frow2: number, fill_tile: Image) {
    for (let under_i = 0; under_i < 10; under_i++) {
        if (frow2 + under_i <= 253 && !tiles.tileAtLocationIsWall(tiles.getTileLocation(fcol2, frow2 + under_i))) {
            if (tile_is(tiles.getTileLocation(fcol2, frow2 + under_i), assets.tile`
    transparency16
    `) || (tile_is(tiles.getTileLocation(fcol2, frow2 + under_i), assets.tile`
    myTile44
    `) || tile_is(tiles.getTileLocation(fcol2, frow2 + under_i), assets.tile`
    myTile50
    `))) {
                tiles.setTileAt(tiles.getTileLocation(fcol2, frow2 + under_i), fill_tile)
            }
            
        }
        
    }
}

let shrine_cols : number[] = []
let shrine_col = 0
let shrine_floor = 0
//  A stepped temple on the surface in the middle of a jungle or tundra strip.
function make_shrine(shrine_biome: number) {
    
    shrine_cols = []
    for (let scan_col = 0; scan_col < 200; scan_col++) {
        if (biome_map[scan_col + 25] == shrine_biome) {
            shrine_cols.push(scan_col + 25)
        }
        
    }
    //  the first section always gets both shrines, even if that biome is missing there
    if (shrine_cols.length < 20 && world == 0) {
        shrine_cols = []
        for (let fallback_col = 0; fallback_col < 40; fallback_col++) {
            if (shrine_biome == 1) {
                shrine_cols.push(30 + fallback_col)
            } else {
                shrine_cols.push(185 + fallback_col)
            }
            
        }
    }
    
    if (shrine_cols.length >= 20) {
        shrine_col = shrine_cols[Math.idiv(shrine_cols.length, 2)] - 7
        shrine_floor = heights[shrine_col + 7]
        if (shrine_biome == 1) {
            shrine_wall = assets.tile`
    ruinMoss
    `
        } else {
            shrine_wall = assets.tile`
    ruinIce
    `
        }
        
        //  cut away any hill above the temple
        for (let cut_dx = 0; cut_dx < 15; cut_dx++) {
            for (let cut_dy = 0; cut_dy < 14; cut_dy++) {
                if (shrine_floor - 8 - cut_dy >= 1) {
                    tiles.setTileAt(tiles.getTileLocation(shrine_col + cut_dx, shrine_floor - 8 - cut_dy), assets.tile`
    transparency16
    `)
                }
                
            }
        }
        build_room(shrine_col, shrine_floor - 7, 15, 8, shrine_wall, 3)
        for (let base_dx = 0; base_dx < 15; base_dx++) {
            fill_under(shrine_col + base_dx, shrine_floor + 1, shrine_wall)
        }
        //  stepped roof
        for (let roof_step = 0; roof_step < 3; roof_step++) {
            for (let roof_dx = 0; roof_dx < 13 - roof_step * 4; roof_dx++) {
                tiles.setTileAt(tiles.getTileLocation(shrine_col + 1 + roof_step * 2 + roof_dx, shrine_floor - 8 - roof_step), shrine_wall)
            }
        }
        if (shrine_biome == 1) {
            tiles.setTileAt(tiles.getTileLocation(shrine_col + 7, shrine_floor - 1), assets.tile`
    altarThorn
    `)
        } else {
            tiles.setTileAt(tiles.getTileLocation(shrine_col + 7, shrine_floor - 1), assets.tile`
    altarFrost
    `)
        }
        
        tiles.setTileAt(tiles.getTileLocation(shrine_col + 3, shrine_floor - 1), assets.tile`
    crate
    `)
        tiles.setTileAt(tiles.getTileLocation(shrine_col + 11, shrine_floor - 1), assets.tile`
    torch
    `)
        tiles.setTileAt(tiles.getTileLocation(shrine_col + 4, shrine_floor - 1), assets.tile`
    torch
    `)
    }
    
}

let shrine_wall : Image = null
let vault_x = 0
let vault_y = 0
let vault_found = 0
function is_cave_spot(ccol2: number, crow2: number): boolean {
    return terrain.caveAir(ccol2, crow2)
}

//  The Gloom vault: a big sealed hall deep in the caves, inside its own cavern.
function make_vault() {
    let try_x: number;
    let try_y: number;
    
    vault_found = 0
    vault_x = wrand(30, 205)
    vault_y = wrand(150, 180)
    for (let vault_try = 0; vault_try < 40; vault_try++) {
        try_x = wrand(30, 205)
        try_y = wrand(145, 185)
        if (vault_found == 0 && is_cave_spot(try_x, try_y)) {
            vault_x = try_x - 8
            vault_y = try_y - 4
            vault_found = 1
        }
        
    }
    carve_blob(vault_x + 8, vault_y + 4, 16, 7, assets.tile`
    myTile34
    `)
    build_room(vault_x, vault_y, 17, 8, assets.tile`
    ruinBrick
    `, 3)
    for (let vault_base = 0; vault_base < 17; vault_base++) {
        fill_under(vault_x + vault_base, vault_y + 8, assets.tile`
    ruinBrick
    `)
    }
    tiles.setTileAt(tiles.getTileLocation(vault_x + 8, vault_y + 6), assets.tile`
    altarGloom
    `)
    tiles.setTileAt(tiles.getTileLocation(vault_x + 3, vault_y + 6), assets.tile`
    crate
    `)
    tiles.setTileAt(tiles.getTileLocation(vault_x + 13, vault_y + 6), assets.tile`
    crate
    `)
    tiles.setTileAt(tiles.getTileLocation(vault_x + 5, vault_y + 6), assets.tile`
    crystalLamp
    `)
    tiles.setTileAt(tiles.getTileLocation(vault_x + 11, vault_y + 6), assets.tile`
    crystalLamp
    `)
    tiles.setTileAt(tiles.getTileLocation(vault_x + 10, vault_y + 6), assets.tile`
    skeleton
    `)
}

let try_x = 0
let try_y = 0
let forge_col = 0
let forge_floor = 0
let camp_col = 0
let camp_done = 0
//  A lost expedition camp: tent, campfire, a supply crate and a journal page.
function make_camp() {
    
    camp_done = 0
    for (let camp_try = 0; camp_try < 40; camp_try++) {
        camp_col = wrand(20, 225)
        if (camp_done == 0 && !space_taken(camp_col, heights[camp_col] - 3, camp_col + 5, heights[camp_col]) && (heights[camp_col] == heights[camp_col + 5] && (heights[camp_col + 1] == heights[camp_col] && (heights[camp_col + 2] == heights[camp_col] && (heights[camp_col + 3] == heights[camp_col] && heights[camp_col + 4] == heights[camp_col]))))) {
            camp_done = 1
            tiles.setTileAt(tiles.getTileLocation(camp_col, heights[camp_col] - 1), assets.tile`
    lorePost
    `)
            tiles.setTileAt(tiles.getTileLocation(camp_col + 1, heights[camp_col] - 2), assets.tile`
    tentTL
    `)
            tiles.setTileAt(tiles.getTileLocation(camp_col + 2, heights[camp_col] - 2), assets.tile`
    tentTR
    `)
            tiles.setTileAt(tiles.getTileLocation(camp_col + 1, heights[camp_col] - 1), assets.tile`
    tentBL
    `)
            tiles.setTileAt(tiles.getTileLocation(camp_col + 2, heights[camp_col] - 1), assets.tile`
    tentBR
    `)
            tiles.setTileAt(tiles.getTileLocation(camp_col + 4, heights[camp_col] - 1), assets.tile`
    campfire
    `)
            tiles.setTileAt(tiles.getTileLocation(camp_col + 5, heights[camp_col] - 1), assets.tile`
    crate
    `)
        }
        
    }
}

let ruin_x = 0
let ruin_y = 0
//  A small buried room somewhere in the stone with a crate (and sometimes a note).
function make_ruin() {
    
    ruin_x = wrand(20, 225)
    ruin_y = wrand(95, 195)
    build_room(ruin_x, ruin_y, 9, 5, assets.tile`
    ruinBrick
    `, 2)
    tiles.setTileAt(tiles.getTileLocation(ruin_x + 3, ruin_y + 3), assets.tile`
    crate
    `)
    if (wchance(60)) {
        tiles.setTileAt(tiles.getTileLocation(ruin_x + 7, ruin_y + 3), assets.tile`
    skeleton
    `)
    }
    
    if (wchance(40)) {
        tiles.setTileAt(tiles.getTileLocation(ruin_x + 5, ruin_y + 3), assets.tile`
    lorePost
    `)
    } else {
        tiles.setTileAt(tiles.getTileLocation(ruin_x + 5, ruin_y + 3), assets.tile`
    torch
    `)
    }
    
}

//  ---------------- Loot crates ----------------
let loot_items = [I_TORCH, I_COPPER_BAR, I_IRON_BAR, I_COOKED, I_TONIC, I_CRYSTAL, I_GOLD_BAR, I_BRICK]
let loot_counts = [6, 3, 2, 2, 1, 2, 2, 6]
let relic_items = [I_SWIFT_BOOTS, I_LUCKY_COIN, I_HEARTH, I_CLAWS]
let relic_info = ["Swift boots: you run faster", "Lucky coin: more ore when you mine", "Hearth stone: the cold hurts less", "Climbing claws: tap up on a wall to climb"]
let loot_pick = 0
function open_crate(crate_loc: tiles.Location) {
    
    if (tile_is(crate_loc.getNeighboringLocation(CollisionDirection.Left), assets.tile`
    ruinBg
    `) || tile_is(crate_loc.getNeighboringLocation(CollisionDirection.Right), assets.tile`
    ruinBg
    `)) {
        tiles.setTileAt(crate_loc, assets.tile`
    ruinBg
    `)
    } else {
        tiles.setTileAt(crate_loc, assets.tile`
    transparency16
    `)
    }
    
    record_change(crate_loc)
    music.play(music.createSoundEffect(WaveShape.Square, 300, 700, 60, 0, 250, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
    select.startEffect(effects.confetti, 300)
    if (crate_theme(crate_loc) >= 0) {
        themed_loot(crate_theme(crate_loc))
    }
    
    for (let loot_roll = 0; loot_roll < 2 + Math.min(2, sec_dist()); loot_roll++) {
        if (crate_loc.row > 120) {
            loot_pick = randint(2, 7)
        } else {
            loot_pick = randint(0, 4)
        }
        
        give(loot_items[loot_pick], loot_counts[loot_pick])
    }
    if (Math.percentChance(15 + 5 * Math.min(3, sec_dist())) || crate_loc.row > 120 && Math.percentChance(15)) {
        give_relic()
    }
    
    block_changed(crate_loc)
}

let relic_left : number[] = []
function give_relic() {
    
    relic_left = []
    for (let relic_i = 0; relic_i < relic_items.length; relic_i++) {
        if (inv[relic_items[relic_i]] == 0) {
            relic_left.push(relic_i)
        }
        
    }
    if (relic_left.length > 0) {
        loot_pick = relic_left._pickRandom()
        give(relic_items[loot_pick], 1)
        play_jingle(20)
        player1.sayText("Relic! " + relic_info[loot_pick], 3500)
    } else {
        give(I_GOLD_BAR, 3)
    }
    
}

//  ---------------- The lost expedition's journal ----------------
let lore_titles = ["The watchtower", "Four giants", "Locked doors", "The Bramble Heart", "The Rime Warden", "The Gloom Lantern", "The forge below", "The last page"]
let lore_pages = ["Survey log, day 1. The Northern Pass closed behind us in the night. All eleven of us made it through, but nobody is going home until we find another way out. We built this tower to watch the land. I left supplies in the crate. Don't waste the torches.  - M.", "Day 6. Nothing here matches the old stories. There are ruins everywhere, older than any kingdom I know, and every carving shows the same four giants: one of thorns, one of frost, one of shadow and one of fire. We call them the Wardens.", "Day 11. Every Warden sleeps at the bottom of a dungeon. The doors are locked, but the builders hid a key in the last room before each one. Some of us think the Wardens guard a treasure. I think they are guarding the land itself.", "Day 15. The jungle temple's altar wants a Thorn idol: slime gel pressed into old temple brick. We carved one and the Bramble Heart woke up roaring. We got away with its core. It still glows like a heartbeat.", "Day 23. The Bramble core, set in frost shards, makes a Frost idol. The Rime Warden's cold goes straight through any coat, so face it next to a fire. Its core is covered in stars I have never seen.", "Day 31. Deep crystal, cut with the Rime core, makes a Gloom idol. Down here the Gloom Lantern carries the only light and uses it as bait. The others went back to camp. I am writing this by its glow.", "Day 40. The last Warden sleeps in a forge at the bottom of the world. Embers and the Gloom core make the Cinder idol. With every Warden that falls, the land gets quieter, and the map in my head gets clearer.", "Last page. The Uncharted isn't unmapped by accident. The Wardens hid it, and each one we beat gave a piece of it back. When all four fall, the map will be finished and the pass may open again. If you are reading this, finish what I started.  - M."]
let lore_scraps = ["A torn note: 'If your HEAT bar drops low, get to a fire. Campfires beat torches.'", "A torn note: 'Rations for 4 days. Someone keeps humming the same song all night.'", "A torn note: 'Jungle slimes only come out at night. Bring a sword.'", "A torn note: 'Crystal grows in the deepest stone. An iron pickaxe will cut it.'", "A torn note: 'Sleep in a bed and the night is over. Best thing we ever built.'", "A torn note: 'Frost wisps drop shards. The tundra at night is the place to find them.'", "A torn note: 'Imps carry embers. The underworld is very hot, so wear the lava charm.'", "A torn note: 'The mushroom caves glow on their own. The spores make you sneeze.'"]
let found_pages = [0, 0, 0, 0, 0, 0, 0, 0]
let sign_keys : number[] = []
let sign_pages : number[] = []
let general_pages = [1, 2]
function pages_found(): number {
    
    page_total = 0
    for (let page_flag of found_pages) {
        page_total += page_flag
    }
    return page_total
}

let page_total = 0
//  Which page belongs to this sign? The watchtower and each dungeon have their own page;
//  other signs give the next story page you haven't found, then short scraps.
function sign_page(sign_loc: tiles.Location): number {
    
    let sign_key = world * 65536 + sign_loc.row * 256 + sign_loc.column
    if (sign_keys.indexOf(sign_key) >= 0) {
        return sign_pages[sign_keys.indexOf(sign_key)]
    }
    
    next_sign_page = -1
    //  the watchtower's sign (the tower stands left of where you start, or right if something was in the way)
    if (world == 0 && (sign_loc.column == spawn_col - 6 || sign_loc.column == spawn_col + 10) && sign_loc.row < 120) {
        next_sign_page = 0
    }
    
    for (let dungeon_theme = 0; dungeon_theme < 4; dungeon_theme++) {
        if (tile_is(sign_loc.getNeighboringLocation(CollisionDirection.Bottom), dungeon_walls[dungeon_theme])) {
            next_sign_page = 3 + dungeon_theme
        }
        
    }
    //  the last journal page waits beside the final altar
    for (let altar_dx = 0; altar_dx < 17; altar_dx++) {
        if (tile_is(tiles.getTileLocation(Math.constrain(sign_loc.column - 8 + altar_dx, 0, 254), sign_loc.row), assets.tile`
    altarCinder
    `)) {
            next_sign_page = 7
        }
        
    }
    if (next_sign_page < 0) {
        for (let general_page of general_pages) {
            if (next_sign_page < 0 && found_pages[general_page] == 0 && sign_pages.indexOf(general_page) < 0) {
                next_sign_page = general_page
            }
            
        }
    }
    
    if (next_sign_page < 0) {
        next_sign_page = 100 + sign_key % lore_scraps.length
    }
    
    sign_keys.push(sign_key)
    sign_pages.push(next_sign_page)
    return next_sign_page
}

let next_sign_page = 0
function read_sign(read_loc: tiles.Location) {
    let page_here = sign_page(read_loc)
    if (page_here >= 100) {
        show_scrap(page_here - 100)
    } else {
        if (found_pages[page_here] == 0) {
            found_pages[page_here] = 1
            popup("New journal page!")
        }
        
        show_page(page_here)
    }
    
}

function show_scrap(scrap_index: number) {
    
    inmenu = 1
    sfx_menu_select()
    timer.after(20, function on_show_scrap() {
        show_text(lore_scraps[scrap_index], DialogLayout.Bottom)
        close_menus()
    })
}

function show_page(page_index: number) {
    
    inmenu = 1
    sfx_menu_select()
    timer.after(20, function on_show_page() {
        show_text("JOURNAL PAGE " + ("" + (page_index + 1)) + " - " + lore_titles[page_index] + "\n" + lore_pages[page_index], DialogLayout.Full)
        close_menus()
    })
}

//  Expedition log: Wardens and pages found so far.
function open_journal() {
    
    open_menu_start()
    let journal_entries : miniMenu.MenuItem[] = []
    journal_entries.push(miniMenu.createMenuItem("Wardens defeated " + ("" + (wardens_beaten[0] + wardens_beaten[1] + wardens_beaten[2] + wardens_beaten[3])) + "/4    Pages " + ("" + pages_found()) + "/" + ("" + lore_pages.length)))
    for (let warden_i = 0; warden_i < 4; warden_i++) {
        if (wardens_beaten[warden_i] == 1) {
            journal_entries.push(miniMenu.createMenuItem(boss_names[warden_i] + ": defeated", item_icons[I_CORE + warden_i]))
        } else {
            journal_entries.push(miniMenu.createMenuItem(boss_names[warden_i] + ": asleep in the " + boss_hint[warden_i], item_icons[I_IDOL + warden_i]))
        }
        
    }
    let journal_pages : number[] = []
    for (let page_i = 0; page_i < lore_pages.length; page_i++) {
        if (found_pages[page_i] == 1) {
            journal_pages.push(page_i)
            journal_entries.push(miniMenu.createMenuItem("Page " + ("" + (page_i + 1)) + ": " + lore_titles[page_i], assets.image`
    itemPage
    `))
        }
        
    }
    myMenu = miniMenu.createMenuFromArray(journal_entries)
    style_menu(myMenu, "Expedition log   A: read   B: close", 300, 180)
    myMenu.onButtonPressed(controller.A, function on_journal_pick(selection16: any, selectedIndex16: number) {
        if (selectedIndex16 >= 5) {
            sprites.destroyAllSpritesOfKind(SpriteKind.MiniMenu)
            show_page(journal_pages[selectedIndex16 - 5])
        }
        
    })
}

browserEvents.J.onEvent(browserEvents.KeyEvent.Pressed, function on_j_key_pressed() {
    if (inmenu == 0 && world_gen_done == 1) {
        open_journal()
    }
    
})
//  =====================================================================
//   WARDENS (bosses)
//   0 Bramble Heart: hops and sprays thorns          (jungle shrine)
//   1 Rime Warden: drops icicles and freezes the air  (tundra shrine)
//   2 Gloom Lantern: puts out your light, blinks and dashes (deep cave vault)
//   3 Cinder Colossus: fire bursts, heat, calls imps  (underworld forge)
//  =====================================================================
let warden : Sprite = null
let boss_type = -1
let boss_bar : StatusBarSprite = null
let boss_label : TextSprite = null
let boss_clock = 0
let boss_rage = false
let boss_bullet : Sprite = null
let wardens_beaten = [0, 0, 0, 0]
let boss_names = ["Bramble Heart", "Rime Warden", "Gloom Lantern", "Cinder Colossus"]
let boss_hint = ["jungle shrine", "tundra shrine", "deep cave vault", "underworld forge"]
let boss_frames1 = [assets.image`
    bossThorn1
    `, assets.image`
    bossRime1
    `, assets.image`
    bossGloom1
    `, assets.image`
    bossCinder1
    `]
let boss_frames2 = [assets.image`
    bossThorn2
    `, assets.image`
    bossRime2
    `, assets.image`
    bossGloom2
    `, assets.image`
    bossCinder2
    `]
let boss_shot_images = [assets.image`
    shotThorn
    `, assets.image`
    shotIce
    `, assets.image`
    shotGloom
    `, assets.image`
    shotFire
    `]
let boss_altars = [assets.tile`
    altarThorn
    `, assets.tile`
    altarFrost
    `, assets.tile`
    altarGloom
    `, assets.tile`
    altarCinder
    `]
let boss_max_hp = [60, 90, 120, 160]
let boss_touch = [10, 12, 12, 16]
let boss_power = [0.4, 0.7, 1, 1.4]
let reward_info = ["Vine boots: jump again in mid-air", "Rime cloak: the cold can't hurt you", "Gloom lens: your light reaches much further", "Cinder pickaxe: the fastest pickaxe"]
let found_altar = 0
function altar_kind(altar_loc: tiles.Location): number {
    
    found_altar = -1
    for (let altar_i = 0; altar_i < 4; altar_i++) {
        if (tile_is(altar_loc, boss_altars[altar_i])) {
            found_altar = altar_i
        }
        
    }
    return found_altar
}

function use_altar(altar_type: number, altar_spot: tiles.Location) {
    if (warden) {
        player1.sayText("A Warden is already awake!", 1500)
    } else if (inv[I_IDOL + altar_type] <= 0) {
        sfx_error()
        player1.sayText("The altar hums. It wants a " + item_names[I_IDOL + altar_type] + ".", 2500)
    } else {
        inv[I_IDOL + altar_type] = inv[I_IDOL + altar_type] - 1
        mark_hud_dirty()
        wake_boss(altar_type, altar_spot)
    }
    
}

function wake_boss(wake_type: number, wake_spot: tiles.Location) {
    
    boss_type = wake_type
    boss_clock = 0
    scene.cameraShake(4, 800)
    music.play(music.createSoundEffect(WaveShape.Sawtooth, 60, 300, 200, 0, 900, SoundExpressionEffect.Vibrato, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
    warden = sprites.create(boss_frames1[wake_type], SpriteKind.boss)
    warden.setPosition(wake_spot.x, wake_spot.y - 40)
    warden.z = 45
    animation.runImageAnimation(warden, [boss_frames1[wake_type], boss_frames2[wake_type]], 350, true)
    if (wake_type == 0) {
        warden.ay = 500
    } else {
        warden.setFlag(SpriteFlag.GhostThroughWalls, true)
    }
    
    warden.startEffect(effects.halo, 1000)
    boss_bar = statusbars.create(120, 6, StatusBarKind.boss_hp)
    boss_bar.max = Math.round(boss_max_hp[wake_type] * (1 + 0.25 * Math.max(0, difficulty - 2)))
    boss_bar.value = boss_bar.max
    boss_bar.setColor(2, 12)
    boss_bar.setBarBorder(1, 15)
    boss_bar.setPosition(250, 22)
    boss_label = textsprite.create(boss_names[wake_type], 0, 1)
    boss_label.setOutline(1, 15)
    boss_label.setFlag(SpriteFlag.RelativeToCamera, true)
    boss_label.setFlag(SpriteFlag.Ghost, true)
    boss_label.setPosition(250, 11)
    boss_label.z = 151
    mark_light_dirty()
    player1.sayText(boss_names[wake_type] + " awakens!", 2000)
}

//  Removes the Warden's bar, name and shots (the Warden itself is removed by the caller).
function clear_boss() {
    
    sprites.destroy(boss_bar)
    sprites.destroy(boss_label)
    sprites.destroyAllSpritesOfKind(SpriteKind.boss_shot)
    warden = null
    boss_type = -1
    mark_light_dirty()
}

//  The Warden goes back to sleep (you ran away, died or changed section). You get the idol back.
function boss_leave() {
    inv[I_IDOL + boss_type] = inv[I_IDOL + boss_type] + 1
    sprites.destroy(warden)
    clear_boss()
    player1.sayText("The Warden went back to sleep. You kept the idol.", 2500)
    mark_hud_dirty()
}

let defeated_kind = 0
let first_win = false
function defeat_boss() {
    
    defeated_kind = boss_type
    first_win = wardens_beaten[defeated_kind] == 0
    wardens_beaten[defeated_kind] = 1
    warden.destroy(effects.disintegrate, 600)
    clear_boss()
    scene.cameraShake(5, 900)
    play_jingle(20)
    give(I_CORE + defeated_kind, 1)
    if (inv[I_VINE_BOOTS + defeated_kind] == 0) {
        give(I_VINE_BOOTS + defeated_kind, 1)
    }
    
    timer.after(700, function on_after_win() {
        
        inmenu = 1
        if (first_win) {
            show_splash(boss_names[defeated_kind] + " is defeated!", reward_info[defeated_kind])
        } else {
            show_splash(boss_names[defeated_kind] + " is defeated!", "It left its core behind.")
        }
        
        if (first_win && wardens_beaten[0] + wardens_beaten[1] + wardens_beaten[2] + wardens_beaten[3] == 4) {
            show_text(`THE MAP IS COMPLETE
All four Wardens have fallen, and the last lines of the map draw themselves in your mind. Far to the north, rocks shift: the Northern Pass is open again. But this land is yours now. Keep exploring!`, DialogLayout.Center)
        }
        
        close_menus()
    })
}

function attack_boss() {
    if (warden && (Math.abs(warden.x - player1.x) <= 40 && Math.abs(warden.y - player1.y) <= 40)) {
        timer.throttle("bosshit", 250, function on_throttle_boss_hit() {
            if (warden) {
                boss_bar.value += 0 - weapon_damage()
                damage_number(warden.x, warden.y - 12, weapon_damage())
                sfx_hit()
                warden.startEffect(effects.spray, 150)
                if (boss_bar.value <= 0) {
                    defeat_boss()
                }
                
            }
            
        })
    }
    
}

//  Shots: thorns, icicles, gloom orbs and fireballs.
function boss_fire(fire_x: number, fire_y: number, fire_vx: number, fire_vy: number, fire_ay: number) {
    
    boss_bullet = sprites.create(boss_shot_images[boss_type], SpriteKind.boss_shot)
    boss_bullet.setPosition(fire_x, fire_y)
    boss_bullet.vx = fire_vx
    boss_bullet.vy = fire_vy
    boss_bullet.ay = fire_ay
    boss_bullet.lifespan = 3500
    boss_bullet.z = 46
    if (boss_type == 1 || boss_type == 2) {
        boss_bullet.setFlag(SpriteFlag.GhostThroughWalls, true)
        boss_bullet.lifespan = 2200
    }
    
}

let aim_angle = 0
function boss_fire_at_player(aim_speed: number, aim_offset: number) {
    
    aim_angle = Math.atan2(player1.y - warden.y, player1.x - warden.x) + aim_offset
    boss_fire(warden.x, warden.y, Math.cos(aim_angle) * aim_speed, Math.sin(aim_angle) * aim_speed, 0)
}

function toward_player(chase_speed: number): number {
    if (warden.x < player1.x - 4) {
        return chase_speed
    } else if (warden.x > player1.x + 4) {
        return 0 - chase_speed
    }
    
    return 0
}

function thorn_ai() {
    if (warden.isHittingTile(CollisionDirection.Bottom)) {
        warden.vx = 0
        if (boss_clock % 1500 == 0 || boss_rage && boss_clock % 1500 == 800) {
            warden.vy = -300
            warden.vx = toward_player(90)
        }
        
    }
    
    if (boss_clock % 2500 == 0) {
        for (let thorn_i = 0; thorn_i < 5; thorn_i++) {
            boss_fire(warden.x, warden.y - 8, -120 + thorn_i * 60, -220, 350)
        }
        music.play(music.createSoundEffect(WaveShape.Noise, 900, 300, 120, 0, 200, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
    }
    
}

function rime_ai() {
    warden.vx = Math.constrain((player1.x + Math.sin(boss_clock / 900) * 70 - warden.x) * 1.5, -90, 90)
    warden.vy = Math.constrain((player1.y - 72 - warden.y) * 1.5, -90, 90)
    if (boss_clock % 1800 == 0 || boss_rage && boss_clock % 1800 == 900) {
        for (let ice_i = 0; ice_i < 3; ice_i++) {
            boss_fire(player1.x - 48 + ice_i * 48 + randint(-10, 10), player1.y - 120, 0, 120, 140)
        }
        music.play(music.createSoundEffect(WaveShape.Triangle, 2500, 1800, 90, 0, 250, SoundExpressionEffect.Warble, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
    }
    
}

function gloom_ai() {
    
    if (boss_clock % 3000 == 0) {
        //  blink to a new spot next to the player
        if (Math.percentChance(50)) {
            warden.setPosition(player1.x + 90, player1.y - randint(10, 50))
        } else {
            warden.setPosition(player1.x - 90, player1.y - randint(10, 50))
        }
        
        warden.vx = 0
        warden.vy = 0
        warden.startEffect(effects.halo, 400)
        music.play(music.createSoundEffect(WaveShape.Sine, 200, 1200, 80, 0, 300, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
    } else if (boss_clock % 3000 == 1200) {
        aim_angle = Math.atan2(player1.y - warden.y, player1.x - warden.x)
        if (boss_rage) {
            warden.vx = Math.cos(aim_angle) * 190
            warden.vy = Math.sin(aim_angle) * 190
        } else {
            warden.vx = Math.cos(aim_angle) * 150
            warden.vy = Math.sin(aim_angle) * 150
        }
        
    } else if (boss_clock % 3000 == 2100 || boss_rage && boss_clock % 3000 == 2600) {
        boss_fire_at_player(90, -0.3)
        boss_fire_at_player(90, 0)
        boss_fire_at_player(90, 0.3)
    } else {
        warden.vx = warden.vx * 0.92
        warden.vy = warden.vy * 0.92
    }
    
    if (boss_clock % 300 == 0) {
        mark_light_dirty()
    }
    
}

function cinder_ai() {
    if (boss_rage) {
        warden.vx = toward_player(45)
    } else {
        warden.vx = toward_player(30)
    }
    
    warden.vy = Math.constrain((player1.y - 64 - warden.y) * 0.8, -40, 40)
    if (boss_clock % 2000 == 0) {
        for (let fire_i = 0; fire_i < 8; fire_i++) {
            boss_fire(warden.x, warden.y, Math.cos(fire_i * 0.785) * 70, Math.sin(fire_i * 0.785) * 70, 0)
        }
        music.play(music.createSoundEffect(WaveShape.Noise, 400, 80, 160, 0, 400, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
    } else if (boss_clock % 2000 == 1000) {
        boss_fire_at_player(110, -0.2)
        boss_fire_at_player(110, 0.2)
    }
    
    if (boss_rage && (boss_clock % 4000 == 0 && sprites.allOfKind(SpriteKind.Enemy).length < 3)) {
        spawn_imp_at(warden.x, warden.y + 20)
    }
    
}

let imp : Sprite = null
function spawn_imp_at(imp_x: number, imp_y: number) {
    
    imp = sprites.create(mob_frames1[3], SpriteKind.Enemy)
    imp.setPosition(imp_x, imp_y)
    sprites.setDataNumber(imp, "type", 3)
    sprites.setDataNumber(imp, "hp", mob_hp[3])
    animation.runImageAnimation(imp, [mob_frames1[3], mob_frames2[3]], 300, true)
    add_eyes(imp, 3)
}

game.onUpdateInterval(100, function on_update_interval_boss() {
    
    if (warden && world_gen_done == 1) {
        if (inmenu == 1) {
            warden.vx = 0
            if (boss_type != 0) {
                warden.vy = 0
            }
            
        } else if (Math.abs(warden.x - player1.x) > 420 || Math.abs(warden.y - player1.y) > 320) {
            boss_leave()
        } else {
            boss_clock += 100
            boss_rage = boss_bar.value * 2 < boss_bar.max
            if (boss_type == 0) {
                thorn_ai()
            } else if (boss_type == 1) {
                rime_ai()
            } else if (boss_type == 2) {
                gloom_ai()
            } else {
                cinder_ai()
            }
            
        }
        
    }
    
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.boss, function on_boss_touch(sprite9: Sprite, otherSprite2: Sprite) {
    if (inmenu == 0 && warden) {
        timer.throttle("bosstouch", 900, function on_throttle_boss_touch() {
            hurt_player(boss_touch[boss_type] * boss_power[difficulty])
            player1.vy = -170
        })
    }
    
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.boss_shot, function on_shot_touch(sprite10: Sprite, otherSprite3: Sprite) {
    sprites.destroy(otherSprite3)
    if (inmenu == 0) {
        hurt_player(7 * boss_power[difficulty])
    }
    
})
scene.onHitWall(SpriteKind.boss_shot, function on_shot_wall(sprite11: Sprite, location11: tiles.Location) {
    sprites.destroy(sprite11)
})
//  =====================================================================
//   ATMOSPHERE
//   Particles, glowing things, flickering lights, swaying plants, footprints,
//   the color of the day, ambient sounds, screen edges and rare sightings.
//   The heavier parts can be turned off in Settings > Effects and performance.
//  =====================================================================
let glow_spots : tiles.Location[] = []
let altar_spots : tiles.Location[] = []
let print_spots : tiles.Location[] = []
let print_times : number[] = []
let plant_spots : tiles.Location[] = []
let plant_kinds : number[] = []
let sway_base = [assets.tile`
    myTile26
    `, assets.tile`
    myTile28
    `, assets.tile`
    myTile2
    `, assets.tile`
    myTile66
    `, assets.tile`
    myTile71
    `, assets.tile`
    myTile84
    `, assets.tile`
    myTile46
    `, assets.tile`
    myTile42
    `, assets.tile`
    myTile39
    `, assets.tile`
    myTile52
    `, assets.tile`
    myTile33
    `]
let sway_moved = [assets.tile`
    sw_myTile26
    `, assets.tile`
    sw_myTile28
    `, assets.tile`
    sw_myTile2
    `, assets.tile`
    sw_myTile66
    `, assets.tile`
    sw_myTile71
    `, assets.tile`
    sw_myTile84
    `, assets.tile`
    sw_myTile46
    `, assets.tile`
    sw_myTile42
    `, assets.tile`
    sw_myTile39
    `, assets.tile`
    sw_myTile52
    `, assets.tile`
    sw_myTile33
    `]
let mob_eyes = [assets.image`
    eyesCrawler
    `, assets.image`
    eyesSlime
    `, assets.image`
    eyesWisp
    `, assets.image`
    eyesImp
    `, assets.image`
    eyesSpore
    `]
let deco_restore : Image = null
let aurora_light = 0
let cave_entered = 0
let last_zone = -1
//  Remembers the glowing things, altars and plants of the section you are in.
function load_atmosphere_state() {
    
    sprites.destroyAllSpritesOfKind(SpriteKind.fx)
    sprites.destroyAllSpritesOfKind(SpriteKind.fx_eyes)
    glow_spots = tiles.getTilesByType(assets.tile`
    glowShroom
    `)
    for (let crystal_spot of tiles.getTilesByType(assets.tile`
    caveCrystal
    `)) {
        glow_spots.push(crystal_spot)
    }
    altar_spots = []
    for (let altar_tile of boss_altars) {
        for (let altar_spot2 of tiles.getTilesByType(altar_tile)) {
            altar_spots.push(altar_spot2)
        }
    }
    print_spots = []
    print_times = []
    plant_spots = []
    plant_kinds = []
    for (let plant_kind = 0; plant_kind < sway_base.length; plant_kind++) {
        for (let plant_spot of tiles.getTilesByType(sway_base[plant_kind])) {
            plant_spots.push(plant_spot)
            plant_kinds.push(plant_kind)
        }
    }
}

//  Cave decorations put the cave wall back when mined (ruin bones put the ruin wall back).
function deco_base(deco_loc: tiles.Location): Image {
    if (comp_index(deco_loc) >= 0) {
        return comp_backs[Math.idiv(comp_index(deco_loc), 15)]
    }
    
    if (tile_is(deco_loc, assets.tile`
    caveWeb
    `) || (tile_is(deco_loc, assets.tile`
    caveVine
    `) || (tile_is(deco_loc, assets.tile`
    caveCrystal
    `) || tile_is(deco_loc, assets.tile`
    mineCart
    `)))) {
        return assets.tile`
    transparency16
    `
    }
    
    if (tile_is(deco_loc, assets.tile`
    skeleton
    `) || (tile_is(deco_loc, assets.tile`
    bookshelf
    `) || (tile_is(deco_loc, assets.tile`
    weaponRack
    `) || (tile_is(deco_loc, assets.tile`
    barrel
    `) || (tile_is(deco_loc, assets.tile`
    banner
    `) || (tile_is(deco_loc, assets.tile`
    spikes
    `) || (tile_is(deco_loc, assets.tile`
    spikesIce
    `) || tile_is(deco_loc, assets.tile`
    spawner
    `)))))))) {
        return assets.tile`
    ruinBg
    `
    }
    
    if (tile_is(deco_loc, assets.tile`
    rail
    `)) {
        return assets.tile`
    myTile35
    `
    }
    
    return null
}

//  Your own light gets weaker the deeper you go (the Gloom lens fixes that).
function lantern_strength(): number {
    if (player1.tilemapLocation().row < 110) {
        return 10
    } else if (player1.tilemapLocation().row < 170) {
        return 9
    }
    
    return 8
}

let flicker_tick = 0
function torch_flick(flick_spot: tiles.Location): number {
    if (fx_flicker == 1 && (flick_spot.column * 3 + flick_spot.row * 5 + flicker_tick) % 4 == 0) {
        return 1
    }
    
    return 0
}

game.onUpdateInterval(300, function on_update_interval_flicker() {
    let flicker_near: boolean;
    
    if (world_gen_done == 1 && (fx_flicker == 1 && lighting_mode > 0)) {
        flicker_near = false
        for (let flicker_spot of torches) {
            if (Math.abs(flicker_spot.column - player1.tilemapLocation().column) <= 14 && Math.abs(flicker_spot.row - player1.tilemapLocation().row) <= 11) {
                flicker_near = true
            }
            
        }
        if (flicker_near) {
            flicker_tick += 1
            mark_light_dirty()
        }
        
    }
    
})
function lightning_flash() {
    if (lighting_mode > 0 && player1.tilemapLocation().row <= sky_row[player1.tilemapLocation().column] + 4) {
        light_overlay.setFlag(SpriteFlag.Invisible, true)
        lightfx.flash(true)
        timer.after(120, function on_after_flash() {
            lightfx.flash(false)
            set_lighting(lighting_mode)
        })
    }
    
}

//  ---------------- cave decorations (world generation) ----------------
let deco_x = 0
let deco_y = 0
function gen_open(open_loc: tiles.Location) {
    return tile_is(open_loc, assets.tile`
    myTile54
    `) || tile_is(open_loc, assets.tile`
    myTile35
    `) || (tile_is(open_loc, assets.tile`
    myTile34
    `) || (tile_is(open_loc, assets.tile`
    transparency16
    `) || tile_is(open_loc, assets.tile`
    mushBg
    `)))
}

function make_cave_deco() {
    
    for (let deco_try = 0; deco_try < 900 + cave_amount * 400; deco_try++) {
        deco_x = wrand(2, 252)
        deco_y = wrand(70, 205)
        if (terrain.caveAir(deco_x, deco_y)) {
            if (!gen_open(tiles.getTileLocation(deco_x, deco_y - 1))) {
                if (wchance(50)) {
                    tiles.setTileAt(tiles.getTileLocation(deco_x, deco_y), assets.tile`
    caveWeb
    `)
                } else {
                    tiles.setTileAt(tiles.getTileLocation(deco_x, deco_y), assets.tile`
    caveVine
    `)
                }
                
            } else if (!gen_open(tiles.getTileLocation(deco_x, deco_y + 1))) {
                if (deco_y > 150 && wchance(55)) {
                    tiles.setTileAt(tiles.getTileLocation(deco_x, deco_y), assets.tile`
    caveCrystal
    `)
                } else if (wchance(10)) {
                    tiles.setTileAt(tiles.getTileLocation(deco_x, deco_y), assets.tile`
    mineCart
    `)
                }
                
            }
            
        }
        
    }
}

//  ---------------- glowing eyes ----------------
function add_eyes(eye_owner: Sprite, eye_type: number) {
    let eye_sprite = sprites.create(mob_eyes[eye_type], SpriteKind.fx_eyes)
    eye_sprite.setFlag(SpriteFlag.Ghost, true)
    eye_sprite.z = 55
    eye_sprite.setPosition(eye_owner.x, eye_owner.y)
    sprites.setDataSprite(eye_owner, "eyes", eye_sprite)
}

game.onUpdate(function on_update_eyes() {
    for (let eye_mob of sprites.allOfKind(SpriteKind.Enemy)) {
        if (sprites.readDataSprite(eye_mob, "eyes")) {
            sprites.readDataSprite(eye_mob, "eyes").setPosition(eye_mob.x, eye_mob.y)
        }
        
    }
})
sprites.onDestroyed(SpriteKind.Enemy, function on_enemy_destroyed(gone_mob: Sprite) {
    if (sprites.readDataSprite(gone_mob, "eyes")) {
        sprites.destroy(sprites.readDataSprite(gone_mob, "eyes"))
    }
    
})
//  ---------------- particles ----------------
let fx_caps = [0, 7, 16]
let fx_tick = 0
let fx_bit : Sprite = null
let fx_kind = 0
function spawn_fx(fx_image: Image, fx_x: number, fx_y: number, fx_vx: number, fx_vy: number, fx_life: number, fx_z: number, fx_type: number) {
    
    fx_bit = sprites.create(fx_image, SpriteKind.fx)
    fx_bit.setFlag(SpriteFlag.Ghost, true)
    fx_bit.setPosition(fx_x, fx_y)
    fx_bit.vx = fx_vx
    fx_bit.vy = fx_vy
    fx_bit.lifespan = fx_life
    fx_bit.z = fx_z
    sprites.setDataNumber(fx_bit, "k", fx_type)
}

//  fx types: 0 firefly, 1 leaf, 2 snow, 3 spore, 4 ember, 5 dust, 6 pollen
function spawn_area_particle() {
    let fx_tick_skip: number;
    let cam_x = scene.cameraProperty(CameraProperty.Left)
    let cam_y = scene.cameraProperty(CameraProperty.Top)
    if (bg_zone == 0) {
        if (storm == 1) {
            fx_tick_skip = 1
        } else if (bg_biome == 2) {
            if (Math.percentChance(70)) {
                spawn_fx(assets.image`
    fxSnow
    `, cam_x + randint(0, 340), cam_y - 4, randint(-12, 4), randint(18, 32), 9000, 40, 2)
            } else {
                spawn_fx(assets.image`
    fxSnow2
    `, cam_x + randint(0, 340), cam_y - 4, randint(-12, 4), randint(12, 22), 9000, 40, 2)
            }
            
        } else if (bg_phase == 2) {
            spawn_fx(assets.image`
    fxFirefly
    `, cam_x + randint(0, 320), cam_y + randint(60, 220), randint(-10, 10), randint(-8, 8), 5000, 60, 0)
        } else if (bg_biome == 1) {
            if (Math.percentChance(60)) {
                spawn_fx(assets.image`
    fxLeaf
    `, cam_x + randint(0, 340), cam_y - 4, randint(-15, 15), randint(18, 30), 9000, 40, 1)
            } else {
                spawn_fx(assets.image`
    fxLeaf2
    `, cam_x + randint(0, 340), cam_y - 4, randint(-15, 15), randint(18, 30), 9000, 40, 1)
            }
            
        } else if (Math.percentChance(40)) {
            spawn_fx(assets.image`
    fxPollen
    `, cam_x + randint(0, 320), cam_y + randint(40, 200), randint(4, 10), randint(-3, 3), 6000, 40, 6)
        }
        
    } else if (bg_zone == 1) {
        spawn_fx(assets.image`
    fxDust
    `, cam_x + randint(0, 320), cam_y + randint(0, 240), randint(2, 7), randint(-3, 3), 6000, 55, 5)
    } else if (bg_zone == 2) {
        spawn_fx(assets.image`
    fxSpore
    `, cam_x + randint(0, 320), cam_y + 244, randint(-6, 6), randint(-16, -8), 9000, 60, 3)
    } else {
        spawn_fx(assets.image`
    fxEmber
    `, cam_x + randint(0, 320), cam_y + 244, randint(-8, 8), randint(-40, -20), 7000, 60, 4)
    }
    
}

game.onUpdateInterval(250, function on_update_interval_fx() {
    let fx_kind: number;
    let glint_loc: tiles.Location;
    
    if (world_gen_done == 1 && (inmenu == 0 && fx_particles > 0)) {
        fx_tick += 1
        if (sprites.allOfKind(SpriteKind.fx).length < fx_caps[fx_particles]) {
            spawn_area_particle()
        }
        
        //  fireflies wander, leaves and snow drift from side to side
        for (let fx_one of sprites.allOfKind(SpriteKind.fx)) {
            fx_kind = sprites.readDataNumber(fx_one, "k")
            if (fx_kind == 0 && Math.percentChance(30)) {
                fx_one.vx = randint(-12, 12)
                fx_one.vy = randint(-10, 10)
            } else if ((fx_kind == 1 || fx_kind == 2) && Math.percentChance(20)) {
                fx_one.vx = 0 - fx_one.vx
            }
            
        }
        //  ore and crystals glint in the dark
        if (fx_tick % 2 == 0) {
            for (let glint_try = 0; glint_try < 3; glint_try++) {
                glint_loc = tiles.getTileLocation(Math.constrain(player1.tilemapLocation().column + randint(-9, 9), 0, 254), Math.constrain(player1.tilemapLocation().row + randint(-7, 7), 0, 254))
                if (tile_is(glint_loc, assets.tile`
    oreCopper
    `) || (tile_is(glint_loc, assets.tile`
    oreIron
    `) || (tile_is(glint_loc, assets.tile`
    oreGold
    `) || (tile_is(glint_loc, assets.tile`
    oreCrystal
    `) || tile_is(glint_loc, assets.tile`
    caveCrystal
    `))))) {
                    spawn_fx(assets.image`
    fxSparkle1
    `, glint_loc.x + randint(-5, 5), glint_loc.y + randint(-5, 5), 0, 0, 350, 60, 9)
                }
                
            }
        }
        
        //  your breath shows in the cold
        if (fx_tick % 6 == 0 && (temperature_on == 1 && temp_bar.value < 35)) {
            if (player1.vx < 0) {
                spawn_fx(assets.image`
    fxBreath
    `, player1.x - 7, player1.y - 4, -8, -10, 700, 60, 9)
            } else {
                spawn_fx(assets.image`
    fxBreath
    `, player1.x + 7, player1.y - 4, 8, -10, 700, 60, 9)
            }
            
        }
        
        //  shooting stars
        if (bg_zone == 0 && (bg_phase == 2 && (storm == 0 && Math.percentChance(1)))) {
            spawn_fx(assets.image`
    fxStar
    `, scene.cameraProperty(CameraProperty.Left) + randint(80, 340), scene.cameraProperty(CameraProperty.Top) + randint(5, 50), -170, 70, 900, 55, 9)
        }
        
    }
    
})
//  ---------------- swaying plants and footprints ----------------
let sway_tick = 0
game.onUpdateInterval(500, function on_update_interval_sway() {
    let sway_spot: tiles.Location;
    
    if (world_gen_done == 1 && fx_details == 1) {
        sway_tick += 1
        for (let sway_i = 0; sway_i < plant_spots.length; sway_i++) {
            sway_spot = plant_spots[sway_i]
            if (Math.abs(sway_spot.column - player1.tilemapLocation().column) <= 11 && Math.abs(sway_spot.row - player1.tilemapLocation().row) <= 8) {
                if ((sway_spot.column + sway_tick) % 4 < 2 || sway_spot.column == player1.tilemapLocation().column && sway_spot.row == player1.tilemapLocation().row) {
                    if (tile_is(sway_spot, sway_base[plant_kinds[sway_i]])) {
                        tiles.setTileAt(sway_spot, sway_moved[plant_kinds[sway_i]])
                    }
                    
                } else if (tile_is(sway_spot, sway_moved[plant_kinds[sway_i]])) {
                    tiles.setTileAt(sway_spot, sway_base[plant_kinds[sway_i]])
                }
                
            }
            
        }
    }
    
    //  footprints fill back in after a while
    while (print_spots.length > 0 && game.runtime() - print_times[0] > 12000) {
        if (tile_is(print_spots[0], assets.tile`
    snowPrint
    `)) {
            tiles.setTileAt(print_spots[0], assets.tile`
    myTile60
    `)
        }
        
        print_spots.removeAt(0)
        print_times.removeAt(0)
    }
})
//  ---------------- screen edges ----------------
let edge_sprite : Sprite = null
let edge_mode = -1
game.onUpdateInterval(250, function on_update_interval_overlays() {
    let new_edge: number;
    
    if (world_gen_done == 1) {
        if (!edge_sprite) {
            edge_sprite = sprites.create(assets.image`
    edgeFrost
    `, SpriteKind.hud)
            edge_sprite.setFlag(SpriteFlag.RelativeToCamera, true)
            edge_sprite.setFlag(SpriteFlag.Ghost, true)
            edge_sprite.setPosition(160, 120)
            edge_sprite.z = 140
        }
        
        //  frosty, hot or hurt screen edges
        new_edge = 0
        if (fx_screen == 1) {
            if (player_health.value < 30) {
                new_edge = 3
            } else if (temperature_on == 1 && temp_bar.value <= 25) {
                new_edge = 1
            } else if (temperature_on == 1 && temp_bar.value >= 82) {
                new_edge = 2
            }
            
        }
        
        if (new_edge != edge_mode) {
            edge_mode = new_edge
            if (edge_mode == 1) {
                edge_sprite.setImage(assets.image`
    edgeFrost
    `)
            } else if (edge_mode == 2) {
                edge_sprite.setImage(assets.image`
    edgeHeat
    `)
            } else if (edge_mode == 3) {
                edge_sprite.setImage(assets.image`
    edgeHurt
    `)
            }
            
            edge_sprite.setFlag(SpriteFlag.Invisible, edge_mode == 0)
        }
        
    }
    
})
game.onUpdateInterval(1000, function on_update_interval_heartbeat() {
    if (world_gen_done == 1 && (fx_screen == 1 && (player_health.value < 30 && player_health.value > 0))) {
        music.play(music.createSoundEffect(WaveShape.Sine, 90, 50, 200, 0, 120, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
        timer.after(200, function on_after_beat() {
            music.play(music.createSoundEffect(WaveShape.Sine, 80, 45, 150, 0, 120, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
        })
    }
    
})
//  ---------------- the color of the day ----------------
let base_r = [0, 255, 216, 61, 240, 255, 42, 140, 90, 134, 125, 164, 92, 229, 145, 0]
let base_g = [0, 255, 60, 139, 138, 246, 157, 211, 53, 201, 120, 131, 64, 205, 70, 0]
let base_b = [0, 255, 60, 55, 58, 9, 159, 90, 40, 240, 137, 159, 108, 196, 61, 0]
let grade_r = 1
let grade_g = 1
let grade_b = 1
let grade_count = 0
let graded = false
game.onUpdateInterval(1000, function on_update_interval_grading() {
    let goal_r: number;
    let goal_g: number;
    let goal_b: number;
    
    if (world_gen_done == 1 && (dialog_open == 0 && storm == 0)) {
        if (fx_grade == 1) {
            goal_r = 1
            goal_g = 1
            goal_b = 1
            if (bg_zone == 0 && bg_phase == 2) {
                goal_r = 0.62
                goal_g = 0.7
                goal_b = 1
            } else if (bg_zone == 0 && (time_of_day >= DAY_LENGTH * 0.5 && time_of_day < DAY_LENGTH * 0.6)) {
                goal_r = 1.08
                goal_g = 0.86
                goal_b = 0.76
            } else if (bg_zone == 0 && (time_of_day >= DAY_LENGTH * 0.9 && time_of_day < DAY_LENGTH * 0.97)) {
                goal_r = 1.06
                goal_g = 0.95
                goal_b = 0.8
            } else if (bg_zone == 3) {
                goal_r = 1.05
                goal_g = 0.92
                goal_b = 0.88
            }
            
            grade_count += 1
            if (Math.abs(goal_r - grade_r) + Math.abs(goal_g - grade_g) + Math.abs(goal_b - grade_b) > 0.02 || grade_count % 5 == 0) {
                grade_r += (goal_r - grade_r) * 0.25
                grade_g += (goal_g - grade_g) * 0.25
                grade_b += (goal_b - grade_b) * 0.25
                for (let grade_i = 0; grade_i < 14; grade_i++) {
                    color.setColor(grade_i + 1, color.rgb(Math.min(255, Math.round(base_r[grade_i + 1] * grade_r)), Math.min(255, Math.round(base_g[grade_i + 1] * grade_g)), Math.min(255, Math.round(base_b[grade_i + 1] * grade_b))))
                }
                graded = true
            }
            
        } else if (graded) {
            graded = false
            grade_r = 1
            grade_g = 1
            grade_b = 1
            color.setPalette(color.originalPalette)
        }
        
    }
    
})
//  ---------------- ambient sounds, shrine hum and things in the dark ----------------
function ambient_sound(wave: number, f1: number, f2: number, vol: number, length: number) {
    music.play(music.createSoundEffect(wave, f1, f2, vol, 0, length, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
}

let shadow : Sprite = null
game.onUpdateInterval(2000, function on_update_interval_ambient() {
    let hum_dist: number;
    
    if (world_gen_done == 1 && (inmenu == 0 && fx_ambient == 1)) {
        if (bg_zone == 0 && storm == 0) {
            if (bg_phase == 2 && bg_biome != 2 && Math.percentChance(55)) {
                //  crickets
                ambient_sound(WaveShape.Square, 4200, 4000, 25, 40)
                timer.after(90, function on_after_cricket() {
                    ambient_sound(WaveShape.Square, 4200, 4000, 25, 40)
                })
            } else if (bg_phase != 2 && bg_biome != 2 && Math.percentChance(30)) {
                //  birds
                ambient_sound(WaveShape.Sine, 1700, 2600, 45, 120)
                timer.after(160, function on_after_bird() {
                    ambient_sound(WaveShape.Sine, 2000, 2900, 40, 100)
                })
            } else if (bg_biome == 2 && Math.percentChance(30)) {
                //  wind
                ambient_sound(WaveShape.Noise, 300, 120, 35, 1600)
            }
            
        } else if (bg_zone == 1 && Math.percentChance(35)) {
            //  water dripping
            ambient_sound(WaveShape.Sine, 1900, 800, 70, 90)
        } else if (bg_zone == 2 && Math.percentChance(25)) {
            ambient_sound(WaveShape.Triangle, 1300, 1250, 40, 400)
        } else if (bg_zone == 3 && Math.percentChance(30)) {
            ambient_sound(WaveShape.Noise, 90, 50, 70, 1200)
        }
        
        //  shrines hum when you get close
        if (!warden) {
            hum_dist = 99
            for (let hum_spot of altar_spots) {
                hum_dist = Math.min(hum_dist, Math.max(Math.abs(hum_spot.column - player1.tilemapLocation().column), Math.abs(hum_spot.row - player1.tilemapLocation().row)))
            }
            if (hum_dist <= 12) {
                music.play(music.createSoundEffect(WaveShape.Sine, 110, 104, 30 + (12 - hum_dist) * 10, 30 + (12 - hum_dist) * 10, 1900, SoundExpressionEffect.Vibrato, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
            }
            
        }
        
        //  a Warden stirs somewhere below...
        if (bg_zone >= 1 && (wardens_beaten[0] + wardens_beaten[1] + wardens_beaten[2] + wardens_beaten[3] == 0 && Math.percentChance(1))) {
            ambient_sound(WaveShape.Sawtooth, 70, 45, 90, 1600)
            scene.cameraShake(1, 600)
        }
        
        //  ...and sometimes something watches you from the dark
        if (!shadow && ((bg_zone == 1 || bg_zone == 0 && bg_phase == 2) && Math.percentChance(1))) {
            shadow = sprites.create(assets.image`
    shadowFigure
    `, SpriteKind.fx_eyes)
            shadow.setFlag(SpriteFlag.Ghost, true)
            shadow.z = 55
            if (Math.percentChance(50)) {
                shadow.setPosition(player1.x + 128, player1.y - 5)
            } else {
                shadow.setPosition(player1.x - 128, player1.y - 5)
            }
            
            shadow.lifespan = 6000
        }
        
    }
    
    if (shadow) {
        if (Math.abs(shadow.x - player1.x) < 80) {
            shadow.destroy(effects.disintegrate, 300)
            shadow = null
        }
        
    }
    
})
sprites.onDestroyed(SpriteKind.fx_eyes, function on_shadow_gone(gone_shadow: Sprite) {
    
    if (gone_shadow == shadow) {
        shadow = null
    }
    
})
//  ---------------- Settings > Effects and performance ----------------
function apply_effects() {
    if (edge_sprite && fx_screen == 0) {
        edge_sprite.setFlag(SpriteFlag.Invisible, true)
    }
    
    if (fx_particles == 0) {
        sprites.destroyAllSpritesOfKind(SpriteKind.fx)
    }
    
    mark_light_dirty()
}

function open_effects_settings() {
    
    open_menu_start()
    myMenu = miniMenu.createMenuFromArray([miniMenu.createMenuItem("Particles: " + ["Off", "Low", "High"][fx_particles]), miniMenu.createMenuItem("Flickering lights: " + on_off_names[fx_flicker]), miniMenu.createMenuItem("Swaying plants, footprints: " + on_off_names[fx_details]), miniMenu.createMenuItem("Cold / heat / hurt screen: " + on_off_names[fx_screen]), miniMenu.createMenuItem("Color of the day: " + on_off_names[fx_grade]), miniMenu.createMenuItem("Ambient sounds: " + on_off_names[fx_ambient]), miniMenu.createMenuItem("Goal hints: " + on_off_names[fx_goals]), miniMenu.createMenuItem("Fastest: everything off"), miniMenu.createMenuItem("Prettiest: everything on"), miniMenu.createMenuItem("Back")])
    style_menu(myMenu, "Effects   A: change   B: close", 260, 190)
    myMenu.onButtonPressed(controller.A, function on_effects_pick(selection17: any, selectedIndex17: any) {
        
        close_menus()
        if (selectedIndex17 == 0) {
            fx_particles = (fx_particles + 1) % 3
        } else if (selectedIndex17 == 1) {
            fx_flicker = 1 - fx_flicker
        } else if (selectedIndex17 == 2) {
            fx_details = 1 - fx_details
        } else if (selectedIndex17 == 3) {
            fx_screen = 1 - fx_screen
        } else if (selectedIndex17 == 4) {
            fx_grade = 1 - fx_grade
        } else if (selectedIndex17 == 5) {
            fx_ambient = 1 - fx_ambient
        } else if (selectedIndex17 == 6) {
            fx_goals = 1 - fx_goals
        } else if (selectedIndex17 == 7) {
            fx_particles = 0
            fx_flicker = 0
            fx_details = 0
            fx_screen = 0
            fx_grade = 0
            fx_ambient = 0
        } else if (selectedIndex17 == 8) {
            fx_particles = 2
            fx_flicker = 1
            fx_details = 1
            fx_screen = 1
            fx_grade = 1
            fx_ambient = 1
        }
        
        if (selectedIndex17 <= 8) {
            save_settings()
            apply_effects()
            timer.after(200, function on_after_effects() {
                if (inmenu == 0) {
                    open_effects_settings()
                }
                
            })
        } else {
            timer.after(200, open_settings)
        }
        
    })
}

//  =====================================================================
//   SAVING
//   MakeCode only gives a game 16 KB of storage, far too little for a whole
//   world. So the world is rebuilt from its seed (world generation uses wrand
//   and wchance below, which always give the same numbers for the same seed),
//   and only the blocks you changed are saved: 3 bytes each.
//   Saved: blocks you changed, inventory, chest, health, food, heat, time,
//   bed, Wardens, journal pages and where you are.
//  =====================================================================
let SAVE_VERSION = 6
let MAX_CHANGES = 3000
let world_seed = 1
let gen_state = 1
let loading_save = 0
function gen_reseed(new_seed: number) {
    
    gen_state = new_seed % 2147483646 + 1
}

//  Like randint, but repeatable: the same seed always builds the same world.
function wrand(low: number, high: number): number {
    
    gen_state = gen_state * 16807 % 2147483647
    return low + Math.floor((gen_state - 1) / 2147483646 * (high - low + 1))
}

function wchance(percent: number): boolean {
    return wrand(0, 9999) < percent * 100
}

//  Every block a player can leave behind, with whether it is solid.
//  (Only add to the end of this list, or old saves will load the wrong blocks.)
let save_tiles = [assets.tile`
    transparency16
    `, assets.tile`
    myTile35
    `, assets.tile`
    ruinBg
    `, assets.tile`
    myTile1
    `, assets.tile`
    myTile13
    `, assets.tile`
    myTile14
    `, assets.tile`
    myTile8
    `, assets.tile`
    myTile7
    `, assets.tile`
    myTile17
    `, assets.tile`
    myTile18
    `, assets.tile`
    myTile23
    `, assets.tile`
    myTile21
    `, assets.tile`
    torch
    `, assets.tile`
    carrotSprout
    `, assets.tile`
    sapling
    `, assets.tile`
    myTile9
    `, assets.tile`
    furnace
    `, assets.tile`
    chest
    `, assets.tile`
    bed
    `, assets.tile`
    woodPlatform
    `, assets.tile`
    ledgeStone
    `, assets.tile`
    myTile3
    `, assets.tile`
    glowShroom
    `, assets.tile`
    ruinBrick
    `, assets.tile`
    campfire
    `, assets.tile`
    crystalLamp
    `, assets.tile`
    clayBricks
    `, assets.tile`
    cobble
    `, assets.tile`
    mossStone
    `, assets.tile`
    iceBricks
    `, assets.tile`
    glass
    `, assets.tile`
    thatch
    `, assets.tile`
    ironBlock
    `, assets.tile`
    goldBlock
    `, assets.tile`
    stoneBacking
    `, assets.tile`
    brickBacking
    `, assets.tile`
    window
    `, assets.tile`
    doorClosed
    `, assets.tile`
    doorOpen
    `, assets.tile`
    ladder
    `, assets.tile`
    fence
    `, assets.tile`
    lantern
    `, assets.tile`
    bookshelfP
    `, assets.tile`
    barrelP
    `, assets.tile`
    bannerP
    `, assets.tile`
    sand
    `, assets.tile`
    clay
    `, assets.tile`
    iceBlock
    `]
for (let save_comp of comp_tiles) {
    save_tiles.push(save_comp)
}
let save_solid = [false, false, false, true, true, true, true, true, false, true, true, true, false, false, false, false, false, false, false, true, true, true, false, true, false, false, true, true, true, true, true, true, true, true, false, false, false, true, false, false, false, false, false, false, false, true, true, true]
for (let save_comp_i = 0; save_comp_i < comp_tiles.length; save_comp_i++) {
    save_solid.push(save_comp_i % 15 == 8)
}
let change_keys : number[] = []
let change_codes : number[] = []
let full_warned = false
function save_code(code_tile: Image): number {
    
    found_code = -1
    for (let code_i = 0; code_i < save_tiles.length; code_i++) {
        if (found_code < 0 && save_tiles[code_i].equals(code_tile)) {
            found_code = code_i
        }
        
    }
    return found_code
}

let found_code = 0
//  Remembers what is at this spot now (called whenever the player changes a block).
function record_change(rec_loc: tiles.Location) {
    let rec_key: any;
    let rec_index: number;
    
    let rec_code = save_code(tiles.tileImageAtLocation(rec_loc))
    if (rec_code >= 0) {
        rec_key = world * 65536 + rec_loc.row * 256 + rec_loc.column
        rec_index = change_keys.indexOf(rec_key)
        if (rec_index >= 0) {
            change_codes[rec_index] = rec_code
        } else if (change_keys.length < MAX_CHANGES) {
            change_keys.push(rec_key)
            change_codes.push(rec_code)
        } else if (!full_warned) {
            full_warned = true
            player1.sayText("This world has too many changes to save them all!", 3000)
        }
        
    }
    
}

//  Roughly how much of the 16 KB storage is used (MakeCode stores it as text).
function storage_used(): number {
    let used_size = 0
    for (let stored_key of settings.list("")) {
        used_size += stored_key.length + 2 + Math.idiv(settings.readBuffer(stored_key).length + 2, 3) * 4
    }
    return used_size
}

let save_sections : number[] = []
function save_game(manual: boolean) {
    let map_data: Buffer;
    let map_pos: number;
    let section_count: number;
    let saved_inv: number[];
    let save_state: number[];
    let old_map_size: number;
    let explore_data: Buffer;
    let walls_data: Buffer;
    let saved_signs: number[];
    
    if (world_gen_done == 1 && loading_save == 0) {
        //  the changed blocks, grouped by section: [section, count high, count low] then [column, row, block] for each
        save_sections = []
        for (let section_key of change_keys) {
            if (save_sections.indexOf(Math.idiv(section_key, 65536)) < 0) {
                save_sections.push(Math.idiv(section_key, 65536))
            }
            
        }
        map_data = Buffer.create(save_sections.length * 3 + change_keys.length * 3)
        map_pos = 0
        for (let save_section of save_sections) {
            section_count = 0
            for (let count_key of change_keys) {
                if (Math.idiv(count_key, 65536) == save_section) {
                    section_count += 1
                }
                
            }
            map_data.setUint8(map_pos, save_section)
            map_data.setUint8(map_pos + 1, Math.idiv(section_count, 256))
            map_data.setUint8(map_pos + 2, section_count % 256)
            map_pos += 3
            for (let change_i = 0; change_i < change_keys.length; change_i++) {
                if (Math.idiv(change_keys[change_i], 65536) == save_section) {
                    map_data.setUint8(map_pos, change_keys[change_i] % 256)
                    map_data.setUint8(map_pos + 1, Math.idiv(change_keys[change_i], 256) % 256)
                    map_data.setUint8(map_pos + 2, change_codes[change_i])
                    map_pos += 3
                }
                
            }
        }
        //  a Warden fight in progress is not saved: you keep its idol
        saved_inv = []
        for (let inv_count of inv) {
            saved_inv.push(inv_count)
        }
        if (warden) {
            saved_inv[I_IDOL + boss_type] = saved_inv[I_IDOL + boss_type] + 1
        }
        
        save_state = [SAVE_VERSION, world_seed, secnum, cave_amount, ore_amount, biome_size, world, Math.round(player1.x), Math.round(player1.y), Math.round(player_health.value), Math.round(hunger_bar.value), Math.round(temp_bar.value), Math.round(time_of_day), 0, bed_world, bed_col, bed_row, 0, wardens_beaten[0], wardens_beaten[1], wardens_beaten[2], wardens_beaten[3], selected_item, goal_index]
        if (has_bed) {
            save_state[13] = 1
        }
        
        //  never go over the storage limit (MakeCode wipes everything if a game does)
        old_map_size = 0
        if (settings.exists("tu_save_map")) {
            old_map_size = 13 + Math.idiv(settings.readBuffer("tu_save_map").length + 2, 3) * 4
        }
        
        explore_data = explored_packed()
        walls_data = walls_packed()
        if (settings.exists("tu_save_walls")) {
            old_map_size += 15 + Math.idiv(settings.readBuffer("tu_save_walls").length + 2, 3) * 4
        }
        
        if (settings.exists("tu_save_explore")) {
            old_map_size += 17 + Math.idiv(settings.readBuffer("tu_save_explore").length + 2, 3) * 4
        }
        
        if (storage_used() - old_map_size + 13 + Math.idiv(map_data.length + 2, 3) * 4 + 17 + Math.idiv(explore_data.length + 2, 3) * 4 + 15 + Math.idiv(walls_data.length + 2, 3) * 4 + 900 > 16000) {
            player1.sayText("Not enough space to save all your building!", 3000)
        } else {
            settings.writeBuffer("tu_save_map", map_data)
            settings.writeBuffer("tu_save_explore", explore_data)
            settings.writeBuffer("tu_save_walls", walls_data)
            settings.writeNumberArray("tu_save_inv", saved_inv)
            settings.writeNumberArray("tu_save_chest", chest_inv)
            saved_signs = []
            for (let saved_sign_i = 0; saved_sign_i < sign_keys.length; saved_sign_i++) {
                saved_signs.push(sign_keys[saved_sign_i])
                saved_signs.push(sign_pages[saved_sign_i])
            }
            settings.writeNumberArray("tu_save_signs", saved_signs)
            settings.writeNumberArray("tu_save_pages", found_pages)
            settings.writeNumberArray("tu_save_state", save_state)
            if (manual) {
                player1.sayText("Game saved", 1200)
                sfx_menu_select()
            }
            
        }
        
    }
    
}

game.onUpdateInterval(90000, function on_update_interval_autosave() {
    if (world_gen_done == 1 && inmenu == 0) {
        save_game(false)
    }
    
})
function continue_world() {
    
    let title_state = settings.readNumberArray("tu_save_state")
    if (title_state[0] != SAVE_VERSION) {
        show_splash("This save is from an older version", "Starting a new world")
        loading_save = 0
        start_world(1)
    } else {
        loading_save = 1
        world_seed = title_state[1]
        cave_amount = title_state[3]
        ore_amount = title_state[4]
        biome_size = title_state[5]
        start_world(title_state[2])
    }
    
}

//  Puts back everything from the save after the world has been rebuilt.
function apply_save() {
    let load_map: Buffer;
    let load_pos: number;
    let load_section: number;
    let load_count: any;
    let load_loc: tiles.Location;
    let load_pages: number[];
    let load_signs: number[];
    
    let load_state = settings.readNumberArray("tu_save_state")
    if (settings.exists("tu_save_map")) {
        load_map = settings.readBuffer("tu_save_map")
        load_pos = 0
        while (load_pos + 2 < load_map.length) {
            load_section = load_map.getUint8(load_pos)
            load_count = load_map.getUint8(load_pos + 1) * 256 + load_map.getUint8(load_pos + 2)
            load_pos += 3
            if (secworld == 1 && load_section < tilemaps.length) {
                tiles.setCurrentTilemap(tilemaps[load_section])
            }
            
            for (let load_i = 0; load_i < load_count; load_i++) {
                if (load_map.getUint8(load_pos + 2) < save_tiles.length) {
                    load_loc = tiles.getTileLocation(load_map.getUint8(load_pos), load_map.getUint8(load_pos + 1))
                    tiles.setTileAt(load_loc, save_tiles[load_map.getUint8(load_pos + 2)])
                    tiles.setWallAt(load_loc, save_solid[load_map.getUint8(load_pos + 2)])
                    change_keys.push(load_section * 65536 + load_map.getUint8(load_pos + 1) * 256 + load_map.getUint8(load_pos))
                    change_codes.push(load_map.getUint8(load_pos + 2))
                }
                
                load_pos += 3
            }
        }
    }
    
    world = load_state[6]
    if (secworld == 1) {
        tiles.setCurrentTilemap(tilemaps[world])
    }
    
    let load_inv = settings.readNumberArray("tu_save_inv")
    for (let inv_i = 0; inv_i < Math.min(load_inv.length, inv.length); inv_i++) {
        inv[inv_i] = load_inv[inv_i]
    }
    let load_chest = settings.readNumberArray("tu_save_chest")
    for (let chest_i = 0; chest_i < Math.min(load_chest.length, chest_inv.length); chest_i++) {
        chest_inv[chest_i] = load_chest[chest_i]
    }
    player1.setPosition(load_state[7], load_state[8])
    player1.vy = 0
    player_health.value = load_state[9]
    hunger_bar.value = load_state[10]
    temp_bar.value = load_state[11]
    time_of_day = load_state[12]
    has_bed = load_state[13] == 1
    bed_world = load_state[14]
    bed_col = load_state[15]
    bed_row = load_state[16]
    if (settings.exists("tu_save_pages")) {
        load_pages = settings.readNumberArray("tu_save_pages")
        for (let load_page_i = 0; load_page_i < Math.min(load_pages.length, found_pages.length); load_page_i++) {
            found_pages[load_page_i] = load_pages[load_page_i]
        }
    }
    
    if (settings.exists("tu_save_signs")) {
        load_signs = settings.readNumberArray("tu_save_signs")
        for (let load_sign_i = 0; load_sign_i < Math.idiv(load_signs.length, 2); load_sign_i++) {
            sign_keys.push(load_signs[load_sign_i * 2])
            sign_pages.push(load_signs[load_sign_i * 2 + 1])
        }
    }
    
    for (let beaten_i = 0; beaten_i < 4; beaten_i++) {
        wardens_beaten[beaten_i] = load_state[18 + beaten_i]
    }
    selected_item = load_state[22]
    goal_index = load_state[23]
    if (settings.exists("tu_save_explore")) {
        unpack_explored(settings.readBuffer("tu_save_explore"))
    }
    
    if (settings.exists("tu_save_walls")) {
        unpack_walls(settings.readBuffer("tu_save_walls"))
    }
    
    load_section_state()
    loading_save = 0
    mark_hud_dirty()
    player1.sayText("Welcome back!", 2000)
}

//  =====================================================================
//   1.0: DUNGEONS
//   Every Warden waits at the end of a dungeon: entrance, trap room, guard room
//   (with a monster spawner), key room, then a locked door and the arena.
//   Themes: 0 thorn (jungle temple), 1 frost (ice temple), 2 gloom (deep vault),
//   3 cinder (underworld forge).
//  =====================================================================
let dungeon_walls = [assets.tile`
    dungeonMoss
    `, assets.tile`
    dungeonIce
    `, assets.tile`
    dungeonDark
    `, assets.tile`
    dungeonCinder
    `]
let temple_walls = [assets.tile`
    ruinMoss
    `, assets.tile`
    ruinIce
    `]
let dungeon_room_w = [11, 13, 13, 9, 21]
let dungeon_room_h = [7, 7, 7, 7, 10]
let dg_room_x = 0
//  Space already used by dungeons, temples and towers in this section (so nothing overlaps).
let used_x0 : number[] = []
let used_y0 : number[] = []
let used_x1 : number[] = []
let used_y1 : number[] = []
function reset_used_space() {
    
    used_x0 = []
    used_y0 = []
    used_x1 = []
    used_y1 = []
}

function use_space(ux0: number, uy0: number, ux1: number, uy1: number) {
    used_x0.push(ux0)
    used_y0.push(uy0)
    used_x1.push(ux1)
    used_y1.push(uy1)
}

function space_taken(tx0: number, ty0: number, tx1: number, ty1: number): boolean {
    
    taken = false
    for (let used_i = 0; used_i < used_x0.length; used_i++) {
        if (tx0 <= used_x1[used_i] + 2 && (tx1 >= used_x0[used_i] - 2 && (ty0 <= used_y1[used_i] + 2 && ty1 >= used_y0[used_i] - 2))) {
            taken = true
        }
        
    }
    return taken
}

let taken = false
function gen_set(gx: number, gy: number, gtile: Image) {
    if (gx >= 1 && (gx <= 253 && (gy >= 1 && gy <= 253))) {
        tiles.setTileAt(tiles.getTileLocation(gx, gy), gtile)
    }
    
}

function build_dungeon(dg_x: number, dg_floor: number, dg_theme: number) {
    
    use_space(dg_x, dg_floor - 10, dg_x + 62, dg_floor + 1)
    dg_room_x = dg_x
    for (let dg_room = 0; dg_room < 5; dg_room++) {
        build_room(dg_room_x, dg_floor - dungeon_room_h[dg_room] + 1, dungeon_room_w[dg_room], dungeon_room_h[dg_room], dungeon_walls[dg_theme], 3)
        dg_room_x += dungeon_room_w[dg_room] - 1
    }
    //  the arena has no back door, and only the cinder forge is entered from the side
    for (let seal_dy = 0; seal_dy < 3; seal_dy++) {
        gen_set(dg_x + 62, dg_floor - 1 - seal_dy, dungeon_walls[dg_theme])
        if (dg_theme != 3) {
            gen_set(dg_x, dg_floor - 1 - seal_dy, dungeon_walls[dg_theme])
        }
        
        //  the locked door in front of the arena
        gen_set(dg_x + 42, dg_floor - 1 - seal_dy, assets.tile`
    dungeonDoor
    `)
    }
    //  room 0: entrance
    gen_set(dg_x + 4, dg_floor - 1, assets.tile`
    lorePost
    `)
    if (dg_theme == 3) {
        gen_set(dg_x + 56, dg_floor - 1, assets.tile`
    lorePost
    `)
    }
    
    if (dg_theme == 2) {
        gen_set(dg_x + 5, dg_floor - 1, assets.tile`
    crystalLamp
    `)
        gen_set(dg_x + 7, dg_floor - 1, assets.tile`
    skeleton
    `)
    } else {
        gen_set(dg_x + 2, dg_floor - 1, assets.tile`
    torch
    `)
        gen_set(dg_x + 8, dg_floor - 1, assets.tile`
    torch
    `)
    }
    
    //  room 1: traps (spikes on the floor, darts / icicles / gloom from the ceiling, fire from the floor)
    for (let spike_i = 0; spike_i < 5; spike_i++) {
        if (dg_theme == 1) {
            gen_set(dg_x + 14 + spike_i, dg_floor - 1, assets.tile`
    spikesIce
    `)
        } else {
            gen_set(dg_x + 14 + spike_i, dg_floor - 1, assets.tile`
    spikes
    `)
        }
        
    }
    for (let trap_i = 0; trap_i < 3; trap_i++) {
        if (dg_theme == 0) {
            gen_set(dg_x + 13 + trap_i * 3, dg_floor - 6, assets.tile`
    dartTrap
    `)
        } else if (dg_theme == 1) {
            gen_set(dg_x + 13 + trap_i * 3, dg_floor - 6, assets.tile`
    iceDripper
    `)
        } else if (dg_theme == 2) {
            gen_set(dg_x + 13 + trap_i * 3, dg_floor - 6, assets.tile`
    gloomTrap
    `)
        } else {
            gen_set(dg_x + 13 + trap_i * 3, dg_floor, assets.tile`
    ventFire
    `)
        }
        
    }
    //  room 2: guard room with a monster spawner
    gen_set(dg_x + 28, dg_floor - 1, assets.tile`
    spawner
    `)
    gen_set(dg_x + 32, dg_floor - 1, assets.tile`
    crate
    `)
    if (dg_theme != 2) {
        gen_set(dg_x + 24, dg_floor - 1, assets.tile`
    torch
    `)
    }
    
    //  room 3: the key
    gen_set(dg_x + 38, dg_floor - 1, assets.tile`
    keyChest
    `)
    gen_set(dg_x + 36, dg_floor - 1, assets.tile`
    skeleton
    `)
    if (dg_theme != 2) {
        gen_set(dg_x + 40, dg_floor - 1, assets.tile`
    torch
    `)
    }
    
    //  room 4: the arena
    gen_set(dg_x + 52, dg_floor - 1, boss_altars[dg_theme])
    gen_set(dg_x + 46, dg_floor - 6, assets.tile`
    banner
    `)
    gen_set(dg_x + 58, dg_floor - 6, assets.tile`
    banner
    `)
    if (dg_theme != 2) {
        gen_set(dg_x + 44, dg_floor - 1, assets.tile`
    torch
    `)
        gen_set(dg_x + 60, dg_floor - 1, assets.tile`
    torch
    `)
    }
    
    gen_set(dg_x + 45, dg_floor - 1, assets.tile`
    crate
    `)
}

let dg_cols : number[] = []
let dg_sc = 0
let dg_ground = 0
//  Jungle and tundra: a small temple on the surface with a shaft down to the dungeon.
function make_dungeon_surface(dg_theme2: number) {
    let try_sc: number;
    let try_depth: number;
    
    dg_cols = []
    for (let dscan = 0; dscan < 200; dscan++) {
        if (biome_map[dscan + 25] == dg_theme2 + 1) {
            dg_cols.push(dscan + 25)
        }
        
    }
    //  only spots where the whole temple stands on this biome
    let dg_good : number[] = []
    for (let good_col of dg_cols) {
        if (good_col >= 25 && good_col <= 190 && (biome_map[good_col - 4] == dg_theme2 + 1 && biome_map[good_col + 4] == dg_theme2 + 1)) {
            dg_good.push(good_col)
        }
        
    }
    let dg_depth = 0
    if (dg_good.length > 0) {
        //  try the middle of the strip first, then other spots in it, then deeper
        for (let dg_try = 0; dg_try < 35; dg_try++) {
            if (dg_depth == 0) {
                try_sc = dg_good[Math.idiv((dg_good.length - 1) * [4, 2, 6, 1, 7][dg_try % 5], 8)]
                try_depth = 22 + Math.idiv(dg_try, 5) * 10
                if (!space_taken(try_sc - 5, heights[try_sc] + try_depth - 10, try_sc + 57, heights[try_sc] + try_depth + 1) && !space_taken(try_sc - 4, heights[try_sc] - 8, try_sc + 4, heights[try_sc] + try_depth)) {
                    dg_sc = try_sc
                    dg_depth = try_depth
                }
                
            }
            
        }
    }
    
    if (dg_depth > 0) {
        dg_ground = heights[dg_sc]
        build_dungeon(dg_sc - 5, dg_ground + dg_depth, dg_theme2)
        use_space(dg_sc - 4, dg_ground - 8, dg_sc + 4, dg_ground + dg_depth)
        //  the temple
        for (let tcut_dx = 0; tcut_dx < 9; tcut_dx++) {
            for (let tcut_dy = 0; tcut_dy < 14; tcut_dy++) {
                gen_set(dg_sc - 4 + tcut_dx, dg_ground - 6 - tcut_dy, assets.tile`
    transparency16
    `)
            }
        }
        build_room(dg_sc - 4, dg_ground - 5, 9, 6, temple_walls[dg_theme2], 2)
        for (let tbase = 0; tbase < 9; tbase++) {
            fill_under(dg_sc - 4 + tbase, dg_ground + 1, temple_walls[dg_theme2])
        }
        for (let troof = 0; troof < 2; troof++) {
            for (let troof_dx = 0; troof_dx < 7 - troof * 4; troof_dx++) {
                gen_set(dg_sc - 3 + troof * 2 + troof_dx, dg_ground - 6 - troof, temple_walls[dg_theme2])
            }
        }
        gen_set(dg_sc - 3, dg_ground - 1, assets.tile`
    torch
    `)
        gen_set(dg_sc + 3, dg_ground - 1, assets.tile`
    torch
    `)
        //  the shaft down to the first room, with ledges to climb back up
        for (let shaft_row = 0; shaft_row < dg_depth - 5; shaft_row++) {
            gen_set(dg_sc - 2, dg_ground + shaft_row, temple_walls[dg_theme2])
            gen_set(dg_sc + 2, dg_ground + shaft_row, temple_walls[dg_theme2])
            for (let shaft_dx = 0; shaft_dx < 3; shaft_dx++) {
                gen_set(dg_sc - 1 + shaft_dx, dg_ground + shaft_row, assets.tile`
    ruinBg
    `)
            }
        }
        for (let ledge_i = 0; ledge_i < Math.idiv(dg_depth, 2); ledge_i++) {
            if (dg_depth - 3 - ledge_i * 2 > 0) {
                if (ledge_i % 2 == 0) {
                    gen_set(dg_sc + 1, dg_ground + dg_depth - 3 - ledge_i * 2, assets.tile`
    ledgeStone
    `)
                } else {
                    gen_set(dg_sc - 1, dg_ground + dg_depth - 3 - ledge_i * 2, assets.tile`
    ledgeStone
    `)
                }
                
            }
            
        }
    }
    
}

let dg_depth = 0
let try_sc = 0
let try_depth = 0
let dg_found = 0
//  The gloom vault: deep in the stone, with a tunnel to the nearest cave.
function make_dungeon_gloom() {
    
    let gloom_x = wrand(30, 165)
    let gloom_floor = wrand(160, 185)
    for (let gloom_try = 0; gloom_try < 8; gloom_try++) {
        if (space_taken(gloom_x - 20, gloom_floor - 10, gloom_x + 62, gloom_floor + 1)) {
            gloom_x = wrand(30, 165)
            gloom_floor = wrand(160, 185)
        }
        
    }
    build_dungeon(gloom_x, gloom_floor, 2)
    dg_found = 0
    for (let tunnel_i = 0; tunnel_i < 45; tunnel_i++) {
        if (dg_found == 0 && gloom_x - 1 - tunnel_i >= 2) {
            if (is_cave_spot(gloom_x - 1 - tunnel_i, gloom_floor - 1) || is_cave_spot(gloom_x - 1 - tunnel_i, gloom_floor - 2)) {
                dg_found = 1
            } else {
                for (let tunnel_dy = 0; tunnel_dy < 3; tunnel_dy++) {
                    gen_set(gloom_x - 1 - tunnel_i, gloom_floor - 1 - tunnel_dy, assets.tile`
    myTile35
    `)
                }
            }
            
        }
        
    }
    for (let open_dy = 0; open_dy < 3; open_dy++) {
        gen_set(gloom_x, gloom_floor - 1 - open_dy, assets.tile`
    ruinBg
    `)
    }
}

//  The cinder forge stands on the underworld floor.
function make_dungeon_cinder() {
    let cinder_x = wrand(20, 170)
    let cinder_floor = uw_floor[cinder_x + 30]
    build_dungeon(cinder_x, cinder_floor, 3)
    for (let cinder_base = 0; cinder_base < 63; cinder_base++) {
        fill_under(cinder_x + cinder_base, cinder_floor + 1, assets.tile`
    dungeonCinder
    `)
    }
}

//  The old watchtower next to where you start: climb it, open the supply crate, read the note.
function make_watchtower() {
    let tower_x = spawn_col - 12
    if (space_taken(tower_x, heights[tower_x + 2] - 15, tower_x + 9, heights[tower_x + 2])) {
        tower_x = spawn_col + 4
    }
    
    let tower_g = heights[tower_x + 2]
    use_space(tower_x, tower_g - 15, tower_x + 9, tower_g)
    for (let tower_cut = 0; tower_cut < 5; tower_cut++) {
        for (let tower_cut_dy = 0; tower_cut_dy < 20; tower_cut_dy++) {
            gen_set(tower_x + tower_cut, tower_g - 14 - tower_cut_dy, assets.tile`
    transparency16
    `)
        }
    }
    build_room(tower_x, tower_g - 13, 5, 14, assets.tile`
    ruinBrick
    `, 2)
    for (let tower_base = 0; tower_base < 5; tower_base++) {
        fill_under(tower_x + tower_base, tower_g + 1, assets.tile`
    ruinBrick
    `)
    }
    for (let tower_ledge = 0; tower_ledge < 5; tower_ledge++) {
        if (tower_ledge % 2 == 0) {
            gen_set(tower_x + 3, tower_g - 3 - tower_ledge * 2, assets.tile`
    ledgeStone
    `)
        } else {
            gen_set(tower_x + 1, tower_g - 3 - tower_ledge * 2, assets.tile`
    ledgeStone
    `)
        }
        
    }
    //  a way out onto the roof, with battlements and a torch
    gen_set(tower_x + 2, tower_g - 13, assets.tile`
    transparency16
    `)
    gen_set(tower_x, tower_g - 14, assets.tile`
    ruinBrick
    `)
    gen_set(tower_x + 4, tower_g - 14, assets.tile`
    ruinBrick
    `)
    gen_set(tower_x + 3, tower_g - 14, assets.tile`
    torch
    `)
    gen_set(tower_x + 2, tower_g - 1, assets.tile`
    crateStarter
    `)
    gen_set(tower_x + 1, tower_g - 1, assets.tile`
    torch
    `)
    gen_set(tower_x + 6, heights[tower_x + 6] - 1, assets.tile`
    lorePost
    `)
    gen_set(tower_x + 8, heights[tower_x + 8] - 1, assets.tile`
    campfire
    `)
}

//  ---------------- themed ruins ----------------
let ruin_kind = 0
function make_themed_ruin() {
    let ore_x: number;
    let ore_y: number;
    
    ruin_x = wrand(20, 228)
    ruin_y = wrand(95, 195)
    for (let ruin_try = 0; ruin_try < 8; ruin_try++) {
        if (space_taken(ruin_x, ruin_y, ruin_x + 12, ruin_y + 4)) {
            ruin_x = wrand(20, 228)
            ruin_y = wrand(95, 195)
        }
        
    }
    use_space(ruin_x, ruin_y, ruin_x + 12, ruin_y + 4)
    ruin_kind = wrand(0, 3)
    if (ruin_kind == 3) {
        //  an old mine: wooden walls, support beams, rails, a cart and ore all around
        build_room(ruin_x, ruin_y, 13, 5, assets.tile`
    myTile18
    `, 2)
        for (let mine_dx = 0; mine_dx < 11; mine_dx++) {
            for (let mine_dy = 0; mine_dy < 3; mine_dy++) {
                gen_set(ruin_x + 1 + mine_dx, ruin_y + 1 + mine_dy, assets.tile`
    myTile35
    `)
            }
            gen_set(ruin_x + 1 + mine_dx, ruin_y + 3, assets.tile`
    rail
    `)
        }
        for (let beam_dy = 0; beam_dy < 3; beam_dy++) {
            gen_set(ruin_x + 3, ruin_y + 1 + beam_dy, assets.tile`
    myTile17
    `)
            gen_set(ruin_x + 9, ruin_y + 1 + beam_dy, assets.tile`
    myTile17
    `)
        }
        gen_set(ruin_x + 6, ruin_y + 3, assets.tile`
    mineCart
    `)
        gen_set(ruin_x + 11, ruin_y + 3, assets.tile`
    crate
    `)
        gen_set(ruin_x + 5, ruin_y + 1, assets.tile`
    torch
    `)
        for (let ore_i = 0; ore_i < 6; ore_i++) {
            ore_x = ruin_x + wrand(-2, 14)
            ore_y = ruin_y + wrand(-2, 6)
            if (tile_is(tiles.getTileLocation(ore_x, ore_y), assets.tile`
    myTile13
    `) || tile_is(tiles.getTileLocation(ore_x, ore_y), assets.tile`
    myTile14
    `)) {
                if (wchance(50)) {
                    gen_set(ore_x, ore_y, assets.tile`
    oreIron
    `)
                } else {
                    gen_set(ore_x, ore_y, assets.tile`
    oreCopper
    `)
                }
                
            }
            
        }
    } else {
        build_room(ruin_x, ruin_y, 11, 5, assets.tile`
    ruinBrick
    `, 2)
        gen_set(ruin_x + 5, ruin_y + 3, assets.tile`
    crate
    `)
        if (ruin_kind == 0) {
            //  a lost library
            for (let shelf_dx of [1, 2, 8, 9]) {
                gen_set(ruin_x + shelf_dx, ruin_y + 2, assets.tile`
    bookshelf
    `)
                gen_set(ruin_x + shelf_dx, ruin_y + 3, assets.tile`
    bookshelf
    `)
            }
            gen_set(ruin_x + 6, ruin_y + 3, assets.tile`
    lorePost
    `)
        } else if (ruin_kind == 1) {
            //  an armory
            gen_set(ruin_x + 1, ruin_y + 3, assets.tile`
    weaponRack
    `)
            gen_set(ruin_x + 2, ruin_y + 3, assets.tile`
    weaponRack
    `)
            gen_set(ruin_x + 9, ruin_y + 3, assets.tile`
    weaponRack
    `)
            gen_set(ruin_x + 8, ruin_y + 1, assets.tile`
    banner
    `)
        } else {
            //  a storehouse
            for (let barrel_dx of [1, 2, 8, 9]) {
                gen_set(ruin_x + barrel_dx, ruin_y + 3, assets.tile`
    barrel
    `)
            }
            gen_set(ruin_x + 1, ruin_y + 2, assets.tile`
    barrel
    `)
        }
        
        if (wchance(40)) {
            gen_set(ruin_x + 7, ruin_y + 3, assets.tile`
    skeleton
    `)
        }
        
        gen_set(ruin_x + 4, ruin_y + 1, assets.tile`
    torch
    `)
    }
    
}

//  ---------------- keys, doors and special crates ----------------
function open_key_chest(key_loc: tiles.Location) {
    tiles.setTileAt(key_loc, assets.tile`
    ruinBg
    `)
    record_change(key_loc)
    give(I_KEY, 1)
    give(I_GOLD_BAR, 1)
    play_jingle(20)
    player1.sayText("A dungeon key! It opens the big door.", 2500)
}

function use_door(door_loc: tiles.Location) {
    let door_spot: tiles.Location;
    if (inv[I_KEY] > 0) {
        inv[I_KEY] = inv[I_KEY] - 1
        for (let door_dy = 0; door_dy < 7; door_dy++) {
            door_spot = tiles.getTileLocation(door_loc.column, door_loc.row - 3 + door_dy)
            if (tile_is(door_spot, assets.tile`
    dungeonDoor
    `)) {
                tiles.setTileAt(door_spot, assets.tile`
    ruinBg
    `)
                tiles.setWallAt(door_spot, false)
                record_change(door_spot)
            }
            
        }
        music.play(music.createSoundEffect(WaveShape.Square, 200, 90, 120, 0, 500, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
        scene.cameraShake(2, 300)
        player1.sayText("The door creaks open...", 2000)
        block_changed(door_loc)
        mark_hud_dirty()
    } else {
        sfx_error()
        player1.sayText("Locked. The key must be somewhere in here.", 2500)
    }
    
}

function open_starter_crate(start_loc: tiles.Location) {
    tiles.setTileAt(start_loc, assets.tile`
    ruinBg
    `)
    record_change(start_loc)
    give(I_WOOD, 12)
    give(I_TORCH, 8)
    give(I_COOKED, 3)
    give(I_STICKS, 4)
    play_jingle(20)
    player1.sayText("Supplies left by the expedition!", 2500)
}

//  What kind of ruin is this crate in? 0 library, 1 armory, 2 storehouse, 3 mine, -1 none.
function crate_theme(theme_loc: tiles.Location): number {
    let theme_spot: tiles.Location;
    
    found_theme = -1
    for (let theme_dy = 0; theme_dy < 5; theme_dy++) {
        for (let theme_dx = 0; theme_dx < 13; theme_dx++) {
            theme_spot = tiles.getTileLocation(Math.constrain(theme_loc.column - 6 + theme_dx, 0, 254), Math.constrain(theme_loc.row - 2 + theme_dy, 0, 254))
            if (tile_is(theme_spot, assets.tile`
    bookshelf
    `)) {
                found_theme = 0
            } else if (tile_is(theme_spot, assets.tile`
    weaponRack
    `)) {
                found_theme = 1
            } else if (tile_is(theme_spot, assets.tile`
    barrel
    `)) {
                found_theme = 2
            } else if (tile_is(theme_spot, assets.tile`
    rail
    `)) {
                found_theme = 3
            }
            
        }
    }
    return found_theme
}

let found_theme = 0
let armory_items = [47, 48, 51, 52, 49, 53]
function themed_loot(loot_theme: number) {
    let armory_given: boolean;
    if (loot_theme == 0) {
        give(I_TONIC, 2)
        give(I_GOLD_BAR, 2)
        if (Math.percentChance(40)) {
            give_relic()
        }
        
    } else if (loot_theme == 1) {
        armory_given = false
        for (let armory_item of armory_items) {
            if (!armory_given && inv[armory_item] == 0) {
                give(armory_item, 1)
                armory_given = true
            }
            
        }
        give(I_IRON_BAR, 3)
    } else if (loot_theme == 2) {
        give(I_COOKED, 3)
        give(I_STEW, 2)
        give(I_CARROT, 4)
    } else {
        give(I_IRON_ORE, 4)
        give(I_GOLD_ORE, 2)
        give(I_TORCH, 6)
    }
    
}

//  ---------------- traps and spawners ----------------
let trap_spots : tiles.Location[] = []
let trap_kinds : number[] = []
let spawner_spots : tiles.Location[] = []
let trap_images = [assets.image`
    shotThorn
    `, assets.image`
    shotIce
    `, assets.image`
    shotGloom
    `, assets.image`
    shotFire
    `]
let trap_tiles = [assets.tile`
    dartTrap
    `, assets.tile`
    iceDripper
    `, assets.tile`
    gloomTrap
    `, assets.tile`
    ventFire
    `]
function load_dungeon_state() {
    
    trap_spots = []
    trap_kinds = []
    for (let trap_kind = 0; trap_kind < 4; trap_kind++) {
        for (let trap_spot of tiles.getTilesByType(trap_tiles[trap_kind])) {
            trap_spots.push(trap_spot)
            trap_kinds.push(trap_kind)
        }
    }
    spawner_spots = tiles.getTilesByType(assets.tile`
    spawner
    `)
}

let trap_tick = 0
let trap_bolt : Sprite = null
game.onUpdateInterval(600, function on_update_interval_traps() {
    let trap_at: tiles.Location;
    
    if (world_gen_done == 1 && inmenu == 0) {
        trap_tick += 1
        for (let trap_i2 = 0; trap_i2 < trap_spots.length; trap_i2++) {
            trap_at = trap_spots[trap_i2]
            if (Math.abs(trap_at.column - player1.tilemapLocation().column) <= 9 && Math.abs(trap_at.row - player1.tilemapLocation().row) <= 7 && (trap_tick + trap_at.column) % 3 == 0) {
                trap_bolt = sprites.create(trap_images[trap_kinds[trap_i2]], SpriteKind.boss_shot)
                trap_bolt.lifespan = 2000
                trap_bolt.z = 46
                if (trap_kinds[trap_i2] == 3) {
                    trap_bolt.setPosition(trap_at.x, trap_at.y - 12)
                    trap_bolt.vy = -170
                    trap_bolt.ay = 150
                } else {
                    trap_bolt.setPosition(trap_at.x, trap_at.y + 12)
                    trap_bolt.vy = 40
                    trap_bolt.ay = 320
                }
                
            }
            
        }
    }
    
})
let spawned_mob : Sprite = null
game.onUpdateInterval(3000, function on_update_interval_spawners() {
    let guard_count: number;
    let guard_type: number;
    
    if (world_gen_done == 1 && inmenu == 0) {
        for (let spawn_at of spawner_spots) {
            if (Math.abs(spawn_at.column - player1.tilemapLocation().column) <= 10 && Math.abs(spawn_at.row - player1.tilemapLocation().row) <= 6 && tile_is(spawn_at, assets.tile`
    spawner
    `)) {
                guard_count = 0
                for (let guard of sprites.allOfKind(SpriteKind.Enemy)) {
                    if (sprites.readDataNumber(guard, "dg") == 1) {
                        guard_count += 1
                    }
                    
                }
                if (guard_count < 3) {
                    guard_type = 0
                    for (let theme_i = 0; theme_i < 4; theme_i++) {
                        if (tile_is(spawn_at.getNeighboringLocation(CollisionDirection.Bottom), dungeon_walls[theme_i])) {
                            guard_type = [1, 2, 0, 3][theme_i]
                        }
                        
                    }
                    spawned_mob = sprites.create(mob_frames1[guard_type], SpriteKind.Enemy)
                    tiles.placeOnTile(spawned_mob, spawn_at)
                    if (!mob_flies[guard_type]) {
                        spawned_mob.ay = 500
                    }
                    
                    sprites.setDataNumber(spawned_mob, "type", guard_type)
                    sprites.setDataNumber(spawned_mob, "hp", mob_hp[guard_type])
                    sprites.setDataNumber(spawned_mob, "dg", 1)
                    animation.runImageAnimation(spawned_mob, [mob_frames1[guard_type], mob_frames2[guard_type]], 300, true)
                    add_eyes(spawned_mob, guard_type)
                    spawned_mob.startEffect(effects.halo, 400)
                }
                
            }
            
        }
    }
    
})
function on_spikes(sprite12: Sprite, location12: tiles.Location) {
    timer.throttle("spikes", 700, function on_throttle_spikes() {
        hurt_player(8 * boss_power[difficulty])
        player1.vy = -170
    })
}

scene.onOverlapTile(SpriteKind.Player, assets.tile`
    spikes
    `, on_spikes)
scene.onOverlapTile(SpriteKind.Player, assets.tile`
    spikesIce
    `, on_spikes)
//  =====================================================================
//   MAP (V, or Menu > Map). It fills in as you explore.
//  =====================================================================
let explored : Buffer[] = []
function init_explored() {
    
    explored = []
    for (let explore_sec = 0; explore_sec < Math.max(1, secnum); explore_sec++) {
        explored.push(Buffer.create(4096))
    }
}

game.onUpdateInterval(500, function on_update_interval_explore() {
    let ex_col: number;
    let ex_row: number;
    if (world_gen_done == 1 && world < explored.length) {
        ex_col = Math.idiv(player1.tilemapLocation().column, 4)
        ex_row = Math.idiv(player1.tilemapLocation().row, 4)
        for (let ex_dy = 0; ex_dy < 9; ex_dy++) {
            for (let ex_dx = 0; ex_dx < 9; ex_dx++) {
                if (ex_col - 4 + ex_dx >= 0 && (ex_col - 4 + ex_dx < 64 && (ex_row - 4 + ex_dy >= 0 && ex_row - 4 + ex_dy < 64))) {
                    explored[world].setUint8((ex_row - 4 + ex_dy) * 64 + ex_col - 4 + ex_dx, 1)
                }
                
            }
        }
    }
    
})
function map_color(map_col: number, map_row: number): number {
    if (tiles.tileAtLocationIsWall(tiles.getTileLocation(map_col, map_row))) {
        if (map_row <= sky_row[map_col] + 1) {
            return [7, 3, 1][Math.max(0, biome_at(map_col))]
        } else if (map_row < sky_row[map_col] + 8) {
            return 14
        } else if (map_row >= UW_ROW - 2) {
            return 8
        } else if (map_row > 152) {
            return 12
        }
        
        return 10
    }
    
    if (tile_is(tiles.getTileLocation(map_col, map_row), assets.tile`
    myTile44
    `) || tile_is(tiles.getTileLocation(map_col, map_row), assets.tile`
    myTile50
    `)) {
        return 4
    }
    
    if (map_row < sky_row[map_col]) {
        return 9
    }
    
    if (map_row >= UW_ROW - 6) {
        return 2
    }
    
    if (in_mushroom_zone(map_col, map_row)) {
        return 6
    }
    
    return 11
}

let map_open = false
let map_sprite : Sprite = null
function open_map() {
    let map_img: Image;
    
    if (world < explored.length) {
        inmenu = 1
        map_open = true
        sfx_menu()
        map_img = image.create(204, 214)
        map_img.fill(15)
        map_img.drawRect(0, 0, 204, 214, 13)
        if (secworld == 1) {
            map_img.print("MAP  section " + ("" + (world + 1)) + "/" + ("" + secnum), 6, 4, 1)
        } else {
            map_img.print("MAP", 6, 4, 1)
        }
        
        for (let map_by = 0; map_by < 64; map_by++) {
            for (let map_bx = 0; map_bx < 64; map_bx++) {
                if (explored[world].getUint8(map_by * 64 + map_bx) == 1) {
                    map_img.fillRect(6 + map_bx * 3, 16 + map_by * 3, 3, 3, map_color(map_bx * 4 + 2, map_by * 4 + 2))
                }
                
            }
        }
        //  Warden altars, your bed and you
        for (let map_altar of altar_spots) {
            if (explored[world].getUint8(Math.idiv(map_altar.row, 4) * 64 + Math.idiv(map_altar.column, 4)) == 1) {
                map_img.fillRect(5 + Math.idiv(map_altar.column, 4) * 3, 15 + Math.idiv(map_altar.row, 4) * 3, 5, 5, 5)
            }
            
        }
        if (has_bed && bed_world == world) {
            map_img.fillRect(5 + Math.idiv(bed_col, 4) * 3, 15 + Math.idiv(bed_row, 4) * 3, 5, 5, 2)
        }
        
        map_img.fillRect(4 + Math.idiv(player1.tilemapLocation().column, 4) * 3, 14 + Math.idiv(player1.tilemapLocation().row, 4) * 3, 7, 7, 15)
        map_img.fillRect(5 + Math.idiv(player1.tilemapLocation().column, 4) * 3, 15 + Math.idiv(player1.tilemapLocation().row, 4) * 3, 5, 5, 1)
        map_img.print("you", 150, 4, 1)
        map_img.fillRect(140, 5, 5, 5, 1)
        map_sprite = sprites.create(map_img, SpriteKind.hud)
        map_sprite.setFlag(SpriteFlag.RelativeToCamera, true)
        map_sprite.setFlag(SpriteFlag.Ghost, true)
        map_sprite.setPosition(160, 116)
        map_sprite.z = 300
    }
    
}

function close_map() {
    
    map_open = false
    sprites.destroy(map_sprite)
    sfx_menu_back()
    close_menus()
}

browserEvents.V.onEvent(browserEvents.KeyEvent.Pressed, function on_v_key_pressed() {
    if (map_open) {
        close_map()
    } else if (inmenu == 0 && world_gen_done == 1) {
        open_map()
    }
    
})
//  Saves which parts of the map you have seen, run-length packed to save space.
function explored_packed(): Buffer {
    let pack_value: number;
    let pack_run: number;
    let packed : number[] = []
    for (let pack_sec = 0; pack_sec < explored.length; pack_sec++) {
        pack_value = 0
        pack_run = 0
        for (let pack_i = 0; pack_i < 4096; pack_i++) {
            if (explored[pack_sec].getUint8(pack_i) == pack_value) {
                if (pack_run == 255) {
                    packed.push(255)
                    packed.push(0)
                    pack_run = 0
                }
                
                pack_run += 1
            } else {
                packed.push(pack_run)
                pack_value = 1 - pack_value
                pack_run = 1
            }
            
        }
        packed.push(pack_run)
    }
    let packed_buf = Buffer.create(packed.length)
    for (let packed_i = 0; packed_i < packed.length; packed_i++) {
        packed_buf.setUint8(packed_i, packed[packed_i])
    }
    return packed_buf
}

function unpack_explored(unpack_buf: Buffer) {
    let unpack_cell: number;
    let unpack_value: number;
    let unpack_run: number;
    let unpack_pos = 0
    for (let unpack_sec = 0; unpack_sec < explored.length; unpack_sec++) {
        unpack_cell = 0
        unpack_value = 0
        while (unpack_cell < 4096 && unpack_pos < unpack_buf.length) {
            unpack_run = unpack_buf.getUint8(unpack_pos)
            unpack_pos += 1
            for (let unpack_k = 0; unpack_k < unpack_run; unpack_k++) {
                if (unpack_cell + unpack_k < 4096) {
                    explored[unpack_sec].setUint8(unpack_cell + unpack_k, unpack_value)
                }
                
            }
            unpack_cell += unpack_run
            unpack_value = 1 - unpack_value
        }
    }
}

//  =====================================================================
//   GOALS (a gentle guide through the game, shown above the hotbar)
//  =====================================================================
let goal_texts = ["Chop trees until you have 5 wood", "Read the note by the old watchtower", "Make a crafting table (C)", "Make a wood pickaxe", "Place a torch", "Make a bed and sleep in it", "Smelt a copper bar in a furnace", "Make a copper sword or armor", "Craft a Thorn idol", "Beat the Bramble Heart (jungle temple)", "Beat the Rime Warden (ice temple)", "Beat the Gloom Lantern (deep vault)", "Beat the Cinder Colossus (underworld)"]
let goal_index = 0
let torch_placed = false
let crafted : number[] = []
for (let crafted_i = 0; crafted_i < item_names.length; crafted_i++) {
    crafted.push(0)
}
let goal_text : TextSprite = null
function goal_done(goal_i: number): boolean {
    if (goal_i == 0) {
        return inv[I_WOOD] >= 5 || crafted[I_TABLE] == 1
    } else if (goal_i == 1) {
        return found_pages[0] == 1
    } else if (goal_i == 2) {
        return crafted[I_TABLE] == 1
    } else if (goal_i == 3) {
        return pick_tier() >= 1
    } else if (goal_i == 4) {
        return torch_placed
    } else if (goal_i == 5) {
        return has_bed
    } else if (goal_i == 6) {
        return inv[I_COPPER_BAR] > 0 || (pick_tier() >= 2 || crafted[I_COPPER_BAR] == 1)
    } else if (goal_i == 7) {
        return weapon_damage() >= 2 || armor_level() >= 2
    } else if (goal_i == 8) {
        return inv[I_IDOL] > 0 || wardens_beaten[0] == 1
    }
    
    return wardens_beaten[goal_i - 9] == 1
}

game.onUpdateInterval(1000, function on_update_interval_goals() {
    let goal_moved: boolean;
    
    if (world_gen_done == 1) {
        if (!goal_text) {
            goal_text = textsprite.create("", 0, 5)
            goal_text.setOutline(1, 15)
            goal_text.setFlag(SpriteFlag.RelativeToCamera, true)
            goal_text.setFlag(SpriteFlag.Ghost, true)
            goal_text.z = 149
        }
        
        goal_moved = false
        while (goal_index < goal_texts.length && goal_done(goal_index)) {
            goal_index += 1
            goal_moved = true
        }
        if (goal_moved && loading_save == 0) {
            popup("Goal complete!")
            music.play(music.createSoundEffect(WaveShape.Sine, 800, 1600, 120, 0, 250, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
        }
        
        if (fx_goals == 1 && (goal_index < goal_texts.length && (!warden && inmenu == 0))) {
            goal_text.setText("Goal: " + goal_texts[goal_index])
            goal_text.setPosition(160, 204)
            goal_text.setFlag(SpriteFlag.Invisible, false)
        } else {
            goal_text.setFlag(SpriteFlag.Invisible, true)
        }
        
    }
    
})
//  =====================================================================
//   COMBAT FEEL: sword swings, damage numbers, health bars, knockback
//  =====================================================================
let player_facing = 1
let hurt_until = 0
let swing_sprite : Sprite = null
function swing() {
    
    timer.throttle("swing", 200, function on_throttle_swing() {
        
        if (player_facing > 0) {
            swing_sprite = sprites.create(assets.image`
    slashR
    `, SpriteKind.slash)
        } else {
            swing_sprite = sprites.create(assets.image`
    slashL
    `, SpriteKind.slash)
        }
        
        swing_sprite.setFlag(SpriteFlag.Ghost, true)
        swing_sprite.setPosition(player1.x + player_facing * 13, player1.y)
        swing_sprite.vx = player1.vx
        swing_sprite.lifespan = 120
        swing_sprite.z = 61
    })
}

function damage_number(dmg_x: number, dmg_y: number, dmg_amount: number) {
    let dmg_text = textsprite.create("" + dmg_amount, 0, 2)
    dmg_text.setOutline(1, 15)
    dmg_text.setFlag(SpriteFlag.Ghost, true)
    dmg_text.setPosition(dmg_x + randint(-4, 4), dmg_y - 10)
    dmg_text.vy = -35
    dmg_text.lifespan = 550
    dmg_text.z = 160
}

function show_mob_health(hit_mob: Sprite) {
    let mob_bar = statusbars.getStatusBarAttachedTo(StatusBarKind.EnemyHealth, hit_mob)
    if (!mob_bar) {
        mob_bar = statusbars.create(14, 2, StatusBarKind.EnemyHealth)
        mob_bar.attachToSprite(hit_mob, 2, 0)
        mob_bar.setColor(2, 15)
        mob_bar.max = mob_hp[sprites.readDataNumber(hit_mob, "type")]
    }
    
    mob_bar.value = Math.max(0, sprites.readDataNumber(hit_mob, "hp"))
}

//  =====================================================================
//   TITLE SCREEN
//  =====================================================================
let title_press : TextSprite = null
let title_blink = false
game.onUpdateInterval(500, function on_update_interval_title() {
    for (let title_cloud of sprites.allOfKind(SpriteKind.title_fx)) {
        if (title_cloud.x > 360) {
            title_cloud.x = -40
        }
        
    }
    
    if (title_press) {
        title_blink = !title_blink
        title_press.setFlag(SpriteFlag.Invisible, title_blink)
    }
    
})
function show_title() {
    let title_sky: Sprite;
    
    for (let cloud_i = 0; cloud_i < 4; cloud_i++) {
        title_sky = sprites.create(assets.image`
    titleCloud
    `, SpriteKind.title_fx)
        title_sky.setFlag(SpriteFlag.Ghost, true)
        title_sky.setPosition(randint(0, 320), randint(10, 70))
        title_sky.vx = randint(4, 9)
        title_sky.z = -5
    }
    title_press = textsprite.create("Press A to start", 0, 1)
    title_press.setOutline(1, 15)
    title_press.setPosition(160, 190)
    let title_version = textsprite.create("v1.0", 0, 1)
    title_version.setPosition(18, 232)
    let title_credit = textsprite.create("by Wall Games", 0, 1)
    title_credit.setPosition(276, 232)
    while (!(controller.A.isPressed() || browserEvents.MouseLeft.isPressed())) {
        pause(20)
    }
    sfx_menu_select()
    while (controller.A.isPressed() || browserEvents.MouseLeft.isPressed()) {
        pause(20)
    }
    sprites.destroy(title_press)
    title_press = null
    sprites.destroy(title_version)
    sprites.destroy(title_credit)
    open_title_menu()
}

//  =====================================================================
//   OPENING CUTSCENE
//  =====================================================================
let intro_on = false
let intro_skip = false
let intro_texts = ["For a hundred years nobody crossed the Shattered Peaks. Beyond them lies a land that is on no map: the Uncharted.", "Last spring the Cartographers' Guild sent eleven explorers through the Northern Pass to map it. None of them have returned.", "Now the Guild has sent you. Halfway through the pass the mountain roared... and the way home vanished under the rocks.", "You wake up on the far side, next to an old stone watchtower. Someone was here before you.", "Find the expedition's notes. Chart the land. And find out what they woke up."]
let intro_skies = [assets.image`
    bgSkyDay
    `, assets.image`
    bgSkyNight
    `, assets.image`
    bgSkyNight
    `, assets.image`
    bgSkySunset
    `, assets.image`
    bgSkyAurora
    `]
let intro_mountains = [assets.image`
    bgMtnTundra
    `, assets.image`
    bgMtnTundra
    `, assets.image`
    bgMtnTundra
    `, assets.image`
    bgMtnPlains
    `, assets.image`
    bgMtnJungle
    `]
let intro_hills = [assets.image`
    bgHillTundra
    `, assets.image`
    bgHillTundra
    `, assets.image`
    bgHillTundra
    `, assets.image`
    bgHillPlains
    `, assets.image`
    bgHillJungle
    `]
//  Splits text into lines that fit the screen.
function wrap_lines(wrap_text: string, wrap_width: number): string[] {
    let wrapped : string[] = []
    let wrap_line = ""
    for (let wrap_word of wrap_text.split(" ")) {
        if (wrap_line.length + wrap_word.length + 1 > wrap_width && wrap_line.length > 0) {
            wrapped.push(wrap_line)
            wrap_line = wrap_word
        } else if (wrap_line.length > 0) {
            wrap_line = wrap_line + " " + wrap_word
        } else {
            wrap_line = wrap_word
        }
        
    }
    if (wrap_line.length > 0) {
        wrapped.push(wrap_line)
    }
    
    return wrapped
}

function intro_button_down() {
    return controller.A.isPressed() || (controller.B.isPressed() || browserEvents.MouseLeft.isPressed())
}

let cine_skip = false
let cine_caption : Sprite = null
let cine_props : Sprite[] = []
function cine_check_skip(): boolean {
    
    if (controller.B.isPressed()) {
        cine_skip = true
    }
    
    return cine_skip
}

function cine_wait(cine_ms: number) {
    let cine_start = game.runtime()
    while (!cine_check_skip() && game.runtime() - cine_start < cine_ms) {
        pause(20)
    }
}

function cine_fade_out(fade_ms: number) {
    if (!cine_skip) {
        color.startFade(color.originalPalette, color.Black, fade_ms)
        cine_wait(fade_ms)
    }
    
}

function cine_fade_in(fade_ms2: number) {
    if (!cine_skip) {
        color.startFade(color.Black, color.originalPalette, fade_ms2)
        cine_wait(fade_ms2)
    }
    
}

//  A scene: a sky, plus mountains and hills that scroll at different speeds (like a camera pan).
function cine_scene(cine_sky: Image, cine_mtn: Image, cine_hill: Image, mtn_speed: number, hill_speed: number) {
    
    for (let old_prop of cine_props) {
        sprites.destroy(old_prop)
    }
    cine_props = []
    scene.setBackgroundImage(cine_sky)
    scroller.setLayerImage(scroller.BackgroundLayer.Layer0, cine_mtn)
    scroller.setLayerImage(scroller.BackgroundLayer.Layer1, cine_hill)
    scroller.scrollBackgroundWithSpeed(0 - mtn_speed, 0, scroller.BackgroundLayer.Layer0)
    scroller.scrollBackgroundWithSpeed(0 - hill_speed, 0, scroller.BackgroundLayer.Layer1)
}

function cine_prop(prop_image: Image, prop_x: number, prop_y: number, prop_z: number): Sprite {
    let cine_new = sprites.create(prop_image, SpriteKind.title_fx)
    cine_new.setFlag(SpriteFlag.Ghost, true)
    cine_new.setPosition(prop_x, prop_y)
    cine_new.z = prop_z
    cine_props.push(cine_new)
    return cine_new
}

//  Types the caption one letter at a time. A shows it all at once, then moves on.
function cine_say(say_text: string) {
    let say_left: number;
    let say_lines = wrap_lines(say_text, 50)
    let say_total = 0
    for (let say_line of say_lines) {
        say_total += say_line.length
    }
    let say_img = image.create(320, 40)
    cine_caption.setImage(say_img)
    let say_shown = 0
    let a_ready = !(controller.A.isPressed() || browserEvents.MouseLeft.isPressed())
    while (!cine_check_skip() && say_shown < say_total) {
        if ((controller.A.isPressed() || browserEvents.MouseLeft.isPressed()) && a_ready) {
            say_shown = say_total
            a_ready = false
        } else {
            say_shown += 1
        }
        
        if (!(controller.A.isPressed() || browserEvents.MouseLeft.isPressed())) {
            a_ready = true
        }
        
        say_img.fill(0)
        say_left = say_shown
        for (let say_i = 0; say_i < say_lines.length; say_i++) {
            if (say_left > 0) {
                say_img.print(say_lines[say_i].slice(0, Math.min(say_left, say_lines[say_i].length)), 10, 4 + say_i * 11, 1)
            }
            
            say_left += 0 - say_lines[say_i].length
        }
        if (say_shown % 3 == 0) {
            music.play(music.createSoundEffect(WaveShape.Square, 1300, 1300, 35, 0, 12, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
        }
        
        pause(28)
    }
    say_img.print("A", 300, 28, 11)
    let say_wait = game.runtime()
    while (!cine_check_skip() && game.runtime() - say_wait < 3000) {
        if ((controller.A.isPressed() || browserEvents.MouseLeft.isPressed()) && a_ready) {
            say_wait = -10000
        }
        
        if (!(controller.A.isPressed() || browserEvents.MouseLeft.isPressed())) {
            a_ready = true
        }
        
        pause(20)
    }
}

function play_intro() {
    let cloud_prop: Sprite;
    let walker: Sprite;
    let lone: Sprite;
    let rock: Sprite;
    let title_card: TextSprite;
    
    intro_on = true
    cine_skip = false
    while (intro_button_down()) {
        pause(20)
    }
    color.startFade(color.originalPalette, color.Black, 500)
    pause(520)
    sprites.destroyAllSpritesOfKind(SpriteKind.title_fx)
    //  letterbox bars and the caption
    let bar_top = sprites.create(image.create(320, 22), SpriteKind.title_fx)
    bar_top.image.fill(15)
    bar_top.setPosition(160, 11)
    bar_top.z = 90
    let bar_bottom = sprites.create(image.create(320, 50), SpriteKind.title_fx)
    bar_bottom.image.fill(15)
    bar_bottom.setPosition(160, 215)
    bar_bottom.z = 90
    cine_caption = sprites.create(image.create(320, 40), SpriteKind.title_fx)
    cine_caption.setPosition(160, 216)
    cine_caption.z = 91
    //  1. the Shattered Peaks
    cine_scene(assets.image`
    bgSkyDay
    `, assets.image`
    bgMtnTundra
    `, assets.image`
    bgHillTundra
    `, 3, 9)
    for (let cine_cloud = 0; cine_cloud < 3; cine_cloud++) {
        cloud_prop = cine_prop(assets.image`
    titleCloud
    `, 60 + cine_cloud * 110, 40 + cine_cloud * 12, 2)
        cloud_prop.vx = -6 - cine_cloud * 2
    }
    cine_fade_in(900)
    if (!cine_skip) {
        cine_say(intro_texts[0])
    }
    
    //  2. the expedition walks into the pass at night
    cine_fade_out(500)
    if (!cine_skip) {
        cine_scene(assets.image`
    bgSkyNight
    `, assets.image`
    bgMtnTundra
    `, assets.image`
    bgHillTundra
    `, 5, 18)
        for (let cine_walker = 0; cine_walker < 3; cine_walker++) {
            walker = cine_prop(assets.image`
    cineWalk1
    `, 120 + cine_walker * 24, 186 - cine_walker % 2 * 2, 5)
            animation.runImageAnimation(walker, [assets.image`
    cineWalk1
    `, assets.image`
    cineWalk2
    `], 200 + cine_walker * 20, true)
        }
    }
    
    cine_fade_in(700)
    if (!cine_skip) {
        cine_say(intro_texts[1])
    }
    
    //  3. the rockslide
    if (!cine_skip) {
        cine_scene(assets.image`
    bgSkyNight
    `, assets.image`
    bgMtnTundra
    `, assets.image`
    bgHillTundra
    `, 0, 0)
        lone = cine_prop(assets.image`
    cineWalk1
    `, 150, 186, 5)
        animation.runImageAnimation(lone, [assets.image`
    cineWalk1
    `, assets.image`
    cineWalk2
    `], 260, true)
        music.play(music.createSoundEffect(WaveShape.Noise, 120, 40, 140, 140, 2500, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
        scene.cameraShake(2, 3500)
        for (let rock_i = 0; rock_i < 26; rock_i++) {
            rock = cine_prop([assets.image`
    cineRock1
    `, assets.image`
    cineRock2
    `, assets.image`
    cineRock3
    `][rock_i % 3], randint(140, 360), -20 - rock_i * 22, 6)
            rock.vx = randint(-60, -30)
            rock.vy = randint(110, 170)
            rock.ay = 120
            rock.lifespan = 6000
        }
        cine_say(intro_texts[2])
    }
    
    if (!cine_skip) {
        music.play(music.melodyPlayable(music.bigCrash), music.PlaybackMode.InBackground)
        scene.cameraShake(8, 900)
        color.startFade(color.originalPalette, color.GrayScale, 120)
        cine_wait(250)
        color.startFade(color.GrayScale, color.Black, 900)
        cine_wait(1300)
    }
    
    //  4. sunrise by the watchtower
    if (!cine_skip) {
        cine_scene(assets.image`
    bgSkySunset
    `, assets.image`
    bgMtnPlains
    `, assets.image`
    bgHillPlains
    `, 1, 3)
        cine_prop(assets.image`
    cineTower
    `, 246, 140, 4)
        cine_prop(assets.image`
    cineWalk1
    `, 170, 186, 5)
    }
    
    cine_fade_in(1500)
    if (!cine_skip) {
        cine_say(intro_texts[3])
    }
    
    //  5. under the aurora: the title
    cine_fade_out(600)
    if (!cine_skip) {
        cine_scene(assets.image`
    bgSkyAurora
    `, assets.image`
    bgMtnJungle
    `, assets.image`
    bgHillJungle
    `, 2, 6)
    }
    
    cine_fade_in(900)
    if (!cine_skip) {
        cine_say(intro_texts[4])
    }
    
    if (!cine_skip) {
        title_card = textsprite.create("TERRA UNCHARTED", 0, 5)
        title_card.setOutline(1, 15)
        title_card.setMaxFontHeight(16)
        title_card.setPosition(160, 90)
        title_card.z = 92
        cine_props.push(title_card)
        music.play(music.createSoundEffect(WaveShape.Triangle, 400, 800, 150, 0, 900, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
        cine_wait(2600)
    }
    
    cine_fade_out(900)
    //  back to normal (also when skipped)
    for (let end_prop of cine_props) {
        sprites.destroy(end_prop)
    }
    sprites.destroyAllSpritesOfKind(SpriteKind.title_fx)
    scroller.scrollBackgroundWithSpeed(0, 0, scroller.BackgroundLayer.Layer0)
    scroller.scrollBackgroundWithSpeed(0, 0, scroller.BackgroundLayer.Layer1)
    scroller.setLayerImage(scroller.BackgroundLayer.Layer0, blank_image)
    scroller.setLayerImage(scroller.BackgroundLayer.Layer1, blank_image)
    scene.setBackgroundImage(assets.image`
    bgTitle
    `)
    //  fade back in (this also replaces the last fade, which would otherwise finish one frame later and leave the screen black)
    color.startFade(color.Black, color.originalPalette, 400)
    pause(450)
    color.setPalette(color.originalPalette)
    intro_on = false
}

//  Sand and clay pockets near the surface, ice in the tundra, moss in the stone under the jungle,
//  and a few sandy patches on the plains.
function vein_at(vein_tile: Image, vein_host: Image, vein_col: number, vein_row: number) {
    for (let vein_step2 = 0; vein_step2 < wrand(4, 9); vein_step2++) {
        if (tile_is(tiles.getTileLocation(vein_col, vein_row), vein_host)) {
            tiles.setTileAt(tiles.getTileLocation(vein_col, vein_row), vein_tile)
        }
        
        vein_col = Math.constrain(vein_col + wrand(-1, 1), 1, 253)
        vein_row = vein_row + wrand(-1, 1)
    }
}

function make_materials() {
    let clay_x: number;
    let sand_x: number;
    let moss_x: number;
    let moss_y: number;
    let patch_x: number;
    //  clay and sand just under the grass, ice under the snow (placed by the real ground height)
    for (let clay_i = 0; clay_i < 30 + ore_amount * 10; clay_i++) {
        clay_x = wrand(3, 251)
        if (biome_map[clay_x] == 0) {
            vein_at(assets.tile`
    clay
    `, assets.tile`
    myTile1
    `, clay_x, heights[clay_x] + wrand(2, 7))
        } else if (biome_map[clay_x] == 1) {
            vein_at(assets.tile`
    clay
    `, assets.tile`
    myTile64
    `, clay_x, heights[clay_x] + wrand(2, 7))
        } else {
            vein_at(assets.tile`
    iceBlock
    `, assets.tile`
    myTile61
    `, clay_x, heights[clay_x] + wrand(1, 6))
        }
        
    }
    for (let sand_i = 0; sand_i < 14 + ore_amount * 5; sand_i++) {
        sand_x = wrand(3, 251)
        vein_at(assets.tile`
    sand
    `, assets.tile`
    myTile1
    `, sand_x, heights[sand_x] + wrand(2, 6))
        vein_at(assets.tile`
    sand
    `, assets.tile`
    myTile13
    `, sand_x, heights[sand_x] + wrand(14, 50))
    }
    for (let moss_i = 0; moss_i < 60; moss_i++) {
        moss_x = wrand(5, 249)
        moss_y = heights[moss_x] + wrand(12, 60)
        if (biome_map[moss_x] == 1) {
            for (let moss_step = 0; moss_step < wrand(4, 9); moss_step++) {
                if (tile_is(tiles.getTileLocation(moss_x, moss_y), assets.tile`
    myTile13
    `) || tile_is(tiles.getTileLocation(moss_x, moss_y), assets.tile`
    myTile14
    `)) {
                    tiles.setTileAt(tiles.getTileLocation(moss_x, moss_y), assets.tile`
    mossRock
    `)
                }
                
                moss_x = Math.constrain(moss_x + wrand(-1, 1), 1, 253)
                moss_y = moss_y + wrand(-1, 1)
            }
        }
        
    }
    for (let patch_i = 0; patch_i < wrand(1, 3); patch_i++) {
        patch_x = wrand(20, 225)
        if (biome_map[patch_x] == 0 && biome_map[patch_x + 6] == 0) {
            for (let patch_dx = 0; patch_dx < wrand(3, 6); patch_dx++) {
                for (let patch_dy = 0; patch_dy < 3; patch_dy++) {
                    tiles.setTileAt(tiles.getTileLocation(patch_x + patch_dx, heights[patch_x + patch_dx] + patch_dy), assets.tile`
    sand
    `)
                }
            }
        }
        
    }
}

//  =====================================================================
//   BACKGROUND WALLS (their own layer, drawn behind everything: see walls.ts)
//  =====================================================================
//  wall types 1-4 come from these items
let wall_items = [7, 81, 82, 83]
walls.setImages([assets.tile`
    myTile17
    `, assets.tile`
    stoneBacking
    `, assets.tile`
    brickBacking
    `, assets.tile`
    window
    `])
let wall_keys : number[] = []
let wall_types : number[] = []
function record_wall(wall_loc: tiles.Location, wall_kind: number) {
    let wall_key = world * 65536 + wall_loc.row * 256 + wall_loc.column
    if (wall_keys.indexOf(wall_key) >= 0) {
        wall_types[wall_keys.indexOf(wall_key)] = wall_kind
    } else {
        wall_keys.push(wall_key)
        wall_types.push(wall_kind)
    }
    
}

function place_wall(wall_spot: tiles.Location, wall_kind2: number) {
    //  a cave or ruin wall (or an old-style backing tile) makes way for the new wall
    if (comp_index(wall_spot) >= 0) {
        tiles.setTileAt(wall_spot, comp_objs[comp_index(wall_spot) % 15])
        record_change(wall_spot)
    } else if (tile_is(wall_spot, assets.tile`
    myTile35
    `) || (tile_is(wall_spot, assets.tile`
    myTile34
    `) || (tile_is(wall_spot, assets.tile`
    myTile36
    `) || (tile_is(wall_spot, assets.tile`
    myTile38
    `) || (tile_is(wall_spot, assets.tile`
    myTile54
    `) || (tile_is(wall_spot, assets.tile`
    mushBg
    `) || (tile_is(wall_spot, assets.tile`
    ruinBg
    `) || (tile_is(wall_spot, assets.tile`
    myTile17
    `) || (tile_is(wall_spot, assets.tile`
    stoneBacking
    `) || (tile_is(wall_spot, assets.tile`
    brickBacking
    `) || tile_is(wall_spot, assets.tile`
    window
    `))))))))))) {
        tiles.setTileAt(wall_spot, assets.tile`
    transparency16
    `)
        tiles.setWallAt(wall_spot, false)
        record_change(wall_spot)
    }
    
    walls.set(world, wall_spot.column, wall_spot.row, wall_kind2)
    record_wall(wall_spot, wall_kind2)
    inv[selected_item] = inv[selected_item] - 1
    select.startEffect(effects.ashes, 150)
    sfx_place()
    mark_hud_dirty()
}

function break_wall(broken_wall: tiles.Location) {
    let broken_kind = walls.get(world, broken_wall.column, broken_wall.row)
    walls.set(world, broken_wall.column, broken_wall.row, 0)
    record_wall(broken_wall, 0)
    select.startEffect(effects.ashes, 150)
    sfx_block(wall_items[broken_kind - 1], true)
    give(wall_items[broken_kind - 1], 1)
}

//  Saved like the block changes: [section, count high, count low] then [column, row, wall type] for each.
function walls_packed(): Buffer {
    let wall_sec_count: number;
    let wall_secs : number[] = []
    for (let wall_key2 of wall_keys) {
        if (wall_secs.indexOf(Math.idiv(wall_key2, 65536)) < 0) {
            wall_secs.push(Math.idiv(wall_key2, 65536))
        }
        
    }
    let wall_count_all = 0
    for (let wall_kind3 of wall_types) {
        if (wall_kind3 > 0) {
            wall_count_all += 1
        }
        
    }
    let wall_buf = Buffer.create(wall_secs.length * 3 + wall_count_all * 3)
    let wall_pos = 0
    for (let wall_sec of wall_secs) {
        wall_sec_count = 0
        for (let wall_i = 0; wall_i < wall_keys.length; wall_i++) {
            if (Math.idiv(wall_keys[wall_i], 65536) == wall_sec && wall_types[wall_i] > 0) {
                wall_sec_count += 1
            }
            
        }
        wall_buf.setUint8(wall_pos, wall_sec)
        wall_buf.setUint8(wall_pos + 1, Math.idiv(wall_sec_count, 256))
        wall_buf.setUint8(wall_pos + 2, wall_sec_count % 256)
        wall_pos += 3
        for (let wall_j = 0; wall_j < wall_keys.length; wall_j++) {
            if (Math.idiv(wall_keys[wall_j], 65536) == wall_sec && wall_types[wall_j] > 0) {
                wall_buf.setUint8(wall_pos, wall_keys[wall_j] % 256)
                wall_buf.setUint8(wall_pos + 1, Math.idiv(wall_keys[wall_j], 256) % 256)
                wall_buf.setUint8(wall_pos + 2, wall_types[wall_j])
                wall_pos += 3
            }
            
        }
    }
    return wall_buf
}

function unpack_walls(wall_data: Buffer) {
    let unpack_sec: number;
    let unpack_count: any;
    let unpack_wall_pos = 0
    while (unpack_wall_pos + 2 < wall_data.length) {
        unpack_sec = wall_data.getUint8(unpack_wall_pos)
        unpack_count = wall_data.getUint8(unpack_wall_pos + 1) * 256 + wall_data.getUint8(unpack_wall_pos + 2)
        unpack_wall_pos += 3
        for (let unpack_wall_i = 0; unpack_wall_i < unpack_count; unpack_wall_i++) {
            walls.set(unpack_sec, wall_data.getUint8(unpack_wall_pos), wall_data.getUint8(unpack_wall_pos + 1), wall_data.getUint8(unpack_wall_pos + 2))
            wall_keys.push(unpack_sec * 65536 + wall_data.getUint8(unpack_wall_pos + 1) * 256 + wall_data.getUint8(unpack_wall_pos))
            wall_types.push(wall_data.getUint8(unpack_wall_pos + 2))
            unpack_wall_pos += 3
        }
    }
}

play_music(7)
show_title()
