@namespace
class SpriteKind:
    rain = SpriteKind.create()
    rain2 = SpriteKind.create()
    boss = SpriteKind.create()
    boss_shot = SpriteKind.create()
    fx = SpriteKind.create()
    fx_eyes = SpriteKind.create()
    slash = SpriteKind.create()
    title_fx = SpriteKind.create()
    animal = SpriteKind.create()
    cursor = SpriteKind.create()
    light = SpriteKind.create()
    hud = SpriteKind.create()
@namespace
class StatusBarKind:
    temperature = StatusBarKind.create()
    boss_hp = StatusBarKind.create()
@namespace
class userconfig:
    ARCADE_SCREEN_WIDTH = 320
    ARCADE_SCREEN_HEIGHT = 240

# =====================================================================
#  SETTINGS (saved between plays)
# =====================================================================
lighting_names = ["Off", "Fast", "Smooth"]
difficulty_names = ["Peaceful", "Easy", "Normal", "Hard"]
amount_names = ["Few", "Normal", "Lots"]
size_names = ["Small", "Normal", "Large"]
volume_names = ["Off", "Low", "Medium", "High"]
on_off_names = ["Off", "On"]
day_minutes_options = [5, 10, 20]
lighting_mode = 2
difficulty = 2
day_option = 1
temperature_on = 1
aim_with_keys = 0
show_fps = 0
sound_level = 2
pickup_messages = 1
music_on = 1
music_level = 1
music_level_names = ["Quiet", "Normal", "Loud"]
# effects (the heavier ones can be turned off in Settings > Effects)
fx_particles = 1
fx_flicker = 1
fx_details = 1
fx_screen = 1
fx_grade = 1
fx_ambient = 1
fx_goals = 1
cave_amount = 1
ore_amount = 1
biome_size = 1
def load_settings():
    global lighting_mode, difficulty, day_option, temperature_on, aim_with_keys, show_fps, sound_level, pickup_messages, cave_amount, ore_amount, biome_size, music_on, music_level, fx_particles, fx_flicker, fx_details, fx_screen, fx_grade, fx_ambient, fx_goals
    if settings.exists("tu_music"):
        music_on = settings.read_number("tu_music")
    if settings.exists("tu_music_level"):
        music_level = settings.read_number("tu_music_level")
    if settings.exists("tu_fx_particles"):
        fx_particles = settings.read_number("tu_fx_particles")
        fx_flicker = settings.read_number("tu_fx_flicker")
        fx_details = settings.read_number("tu_fx_details")
        fx_screen = settings.read_number("tu_fx_screen")
        fx_grade = settings.read_number("tu_fx_grade")
        fx_ambient = settings.read_number("tu_fx_ambient")
    if settings.exists("tu_fx_goals"):
        fx_goals = settings.read_number("tu_fx_goals")
    if settings.exists("tu_lighting"):
        lighting_mode = settings.read_number("tu_lighting")
        difficulty = settings.read_number("tu_difficulty")
        day_option = settings.read_number("tu_day")
        temperature_on = settings.read_number("tu_temp")
        aim_with_keys = settings.read_number("tu_aim")
        show_fps = settings.read_number("tu_fps")
        sound_level = settings.read_number("tu_sound")
        pickup_messages = settings.read_number("tu_pickup")
        cave_amount = settings.read_number("tu_caves")
        ore_amount = settings.read_number("tu_ores")
        biome_size = settings.read_number("tu_biomes")
def save_settings():
    settings.write_number("tu_lighting", lighting_mode)
    settings.write_number("tu_difficulty", difficulty)
    settings.write_number("tu_day", day_option)
    settings.write_number("tu_temp", temperature_on)
    settings.write_number("tu_aim", aim_with_keys)
    settings.write_number("tu_fps", show_fps)
    settings.write_number("tu_sound", sound_level)
    settings.write_number("tu_pickup", pickup_messages)
    settings.write_number("tu_music", music_on)
    settings.write_number("tu_music_level", music_level)
    settings.write_number("tu_caves", cave_amount)
    settings.write_number("tu_ores", ore_amount)
    settings.write_number("tu_biomes", biome_size)
    settings.write_number("tu_fx_particles", fx_particles)
    settings.write_number("tu_fx_flicker", fx_flicker)
    settings.write_number("tu_fx_details", fx_details)
    settings.write_number("tu_fx_screen", fx_screen)
    settings.write_number("tu_fx_grade", fx_grade)
    settings.write_number("tu_fx_ambient", fx_ambient)
    settings.write_number("tu_fx_goals", fx_goals)
def apply_settings():
    global DAY_LENGTH
    DAY_LENGTH = day_minutes_options[day_option] * 60
    music.set_volume([0, 25, 70, 140][sound_level])
    if music_on == 0:
        stop_music()
    stats.turn_stats(show_fps == 1)
    set_lighting(lighting_mode)
    apply_effects()

# =====================================================================
#  ITEMS
# =====================================================================
item_names: List[str] = []
item_icons: List[Image] = []
item_place: List[Image] = []
item_solid: List[bool] = []
inv: List[number] = []
chest_inv: List[number] = []
def add_item(name: str, icon: Image, place_tile: Image, solid: bool):
    item_names.append(name)
    item_icons.append(icon)
    item_place.append(place_tile)
    item_solid.append(solid)
    inv.append(0)
    chest_inv.append(0)
add_item("Dirt", assets.tile("""
    myTile1
    """), assets.tile("""
    myTile1
    """), True)
add_item("Stone", assets.tile("""
    myTile13
    """), assets.tile("""
    myTile13
    """), True)
add_item("Black stone", assets.tile("""
    myTile14
    """), assets.tile("""
    myTile14
    """), True)
add_item("Wood", assets.tile("""
    myTile11
    """), None, False)
add_item("Sticks", assets.tile("""
    myTile19
    """), None, False)
add_item("Stone wall", assets.tile("""
    myTile8
    """), assets.tile("""
    myTile8
    """), True)
add_item("Black stone wall", assets.tile("""
    myTile7
    """), assets.tile("""
    myTile7
    """), True)
add_item("Wood backing", assets.tile("""
    myTile17
    """), assets.tile("""
    myTile17
    """), False)
add_item("Wood floor", assets.tile("""
    myTile18
    """), assets.tile("""
    myTile18
    """), True)
add_item("Wood ceiling", assets.tile("""
    myTile23
    """), assets.tile("""
    myTile23
    """), True)
add_item("Wood roof", assets.tile("""
    myTile21
    """), assets.tile("""
    myTile21
    """), True)
add_item("Torch", assets.tile("""
    torch
    """), assets.tile("""
    torch
    """), False)
add_item("Carrot", assets.tile("""
    myTile92
    """), assets.tile("""
    carrotSprout
    """), False)
add_item("Tree seed", assets.tile("""
    sapling
    """), assets.tile("""
    sapling
    """), False)
add_item("Meat", assets.image("""
    itemMeat
    """), None, False)
add_item("Hide", assets.image("""
    itemHide
    """), None, False)
add_item("Copper ore", assets.tile("""
    oreCopper
    """), None, False)
add_item("Iron ore", assets.tile("""
    oreIron
    """), None, False)
add_item("Gold ore", assets.tile("""
    oreGold
    """), None, False)
add_item("Copper bar", assets.image("""
    barCopper
    """), None, False)
add_item("Iron bar", assets.image("""
    barIron
    """), None, False)
add_item("Gold bar", assets.image("""
    barGold
    """), None, False)
add_item("Mushroom", assets.image("""
    itemMushroom
    """), None, False)
add_item("Gel", assets.image("""
    itemGel
    """), None, False)
add_item("Frost shard", assets.image("""
    itemShard
    """), None, False)
add_item("Ember", assets.image("""
    itemEmber
    """), None, False)
add_item("Crafting table", assets.tile("""
    myTile9
    """), assets.tile("""
    myTile9
    """), False)
add_item("Furnace", assets.tile("""
    furnace
    """), assets.tile("""
    furnace
    """), False)
add_item("Chest", assets.tile("""
    chest
    """), assets.tile("""
    chest
    """), False)
add_item("Bed", assets.tile("""
    bed
    """), assets.tile("""
    bed
    """), False)
add_item("Wood platform", assets.tile("""
    woodPlatform
    """), assets.tile("""
    woodPlatform
    """), True)
add_item("Stone ledge", assets.tile("""
    ledgeStone
    """), assets.tile("""
    ledgeStone
    """), True)
add_item("Wood pickaxe", assets.image("""
    pickWood
    """), None, False)
add_item("Copper pickaxe", assets.image("""
    pickCopper
    """), None, False)
add_item("Iron pickaxe", assets.image("""
    pickIron
    """), None, False)
add_item("Gold pickaxe", assets.image("""
    pickGold
    """), None, False)
add_item("Warm coat", assets.image("""
    itemCoat
    """), None, False)
add_item("Lava charm", assets.image("""
    itemCharm
    """), None, False)
add_item("Ash rock", assets.tile("""
    myTile3
    """), assets.tile("""
    myTile3
    """), True)
add_item("Glow shroom", assets.tile("""
    glowShroom
    """), assets.tile("""
    glowShroom
    """), False)
add_item("Ancient brick", assets.tile("""
    ruinBrick
    """), assets.tile("""
    ruinBrick
    """), True)
add_item("Crystal", assets.image("""
    itemCrystal
    """), None, False)
add_item("Cooked meat", assets.image("""
    itemCookedMeat
    """), None, False)
add_item("Veggie stew", assets.image("""
    itemStew
    """), None, False)
add_item("Healing tonic", assets.image("""
    itemTonic
    """), None, False)
add_item("Campfire", assets.tile("""
    campfire
    """), assets.tile("""
    campfire
    """), False)
add_item("Crystal lamp", assets.tile("""
    crystalLamp
    """), assets.tile("""
    crystalLamp
    """), False)
add_item("Copper sword", assets.image("""
    swordCopper
    """), None, False)
add_item("Iron sword", assets.image("""
    swordIron
    """), None, False)
add_item("Gold sword", assets.image("""
    swordGold
    """), None, False)
add_item("Crystal blade", assets.image("""
    swordCrystal
    """), None, False)
add_item("Hide armor", assets.image("""
    armorHide
    """), None, False)
add_item("Copper armor", assets.image("""
    armorCopper
    """), None, False)
add_item("Iron armor", assets.image("""
    armorIron
    """), None, False)
add_item("Gold armor", assets.image("""
    armorGold
    """), None, False)
add_item("Thorn idol", assets.image("""
    idolThorn
    """), None, False)
add_item("Frost idol", assets.image("""
    idolFrost
    """), None, False)
add_item("Gloom idol", assets.image("""
    idolGloom
    """), None, False)
add_item("Cinder idol", assets.image("""
    idolCinder
    """), None, False)
add_item("Thorn core", assets.image("""
    coreThorn
    """), None, False)
add_item("Rime core", assets.image("""
    coreRime
    """), None, False)
add_item("Gloom core", assets.image("""
    coreGloom
    """), None, False)
add_item("Cinder core", assets.image("""
    coreCinder
    """), None, False)
add_item("Vine boots", assets.image("""
    itemVineBoots
    """), None, False)
add_item("Rime cloak", assets.image("""
    itemRimeCloak
    """), None, False)
add_item("Gloom lens", assets.image("""
    itemGloomLens
    """), None, False)
add_item("Cinder pickaxe", assets.image("""
    pickCinder
    """), None, False)
add_item("Warden blade", assets.image("""
    swordWarden
    """), None, False)
add_item("Swift boots", assets.image("""
    itemSwiftBoots
    """), None, False)
add_item("Lucky coin", assets.image("""
    itemLuckyCoin
    """), None, False)
add_item("Hearth stone", assets.image("""
    itemHearthStone
    """), None, False)
add_item("Climbing claws", assets.image("""
    itemClaws
    """), None, False)
add_item("Dungeon key", assets.image("""
    itemKey
    """), None, False)
add_item("Clay bricks", assets.tile("""
    clayBricks
    """), assets.tile("""
    clayBricks
    """), True)
add_item("Cobblestone", assets.tile("""
    cobble
    """), assets.tile("""
    cobble
    """), True)
add_item("Mossy stone", assets.tile("""
    mossStone
    """), assets.tile("""
    mossStone
    """), True)
add_item("Ice bricks", assets.tile("""
    iceBricks
    """), assets.tile("""
    iceBricks
    """), True)
add_item("Glass", assets.tile("""
    glass
    """), assets.tile("""
    glass
    """), True)
add_item("Thatch roof", assets.tile("""
    thatch
    """), assets.tile("""
    thatch
    """), True)
add_item("Iron block", assets.tile("""
    ironBlock
    """), assets.tile("""
    ironBlock
    """), True)
add_item("Gold block", assets.tile("""
    goldBlock
    """), assets.tile("""
    goldBlock
    """), True)
add_item("Stone backing", assets.tile("""
    stoneBacking
    """), assets.tile("""
    stoneBacking
    """), False)
add_item("Brick backing", assets.tile("""
    brickBacking
    """), assets.tile("""
    brickBacking
    """), False)
add_item("Window", assets.tile("""
    window
    """), assets.tile("""
    window
    """), False)
add_item("Wood door", assets.tile("""
    doorClosed
    """), assets.tile("""
    doorClosed
    """), True)
add_item("Ladder", assets.tile("""
    ladder
    """), assets.tile("""
    ladder
    """), False)
add_item("Wood fence", assets.tile("""
    fence
    """), assets.tile("""
    fence
    """), False)
add_item("Lantern", assets.tile("""
    lantern
    """), assets.tile("""
    lantern
    """), False)
add_item("Bookshelf", assets.tile("""
    bookshelfP
    """), assets.tile("""
    bookshelfP
    """), False)
add_item("Barrel", assets.tile("""
    barrelP
    """), assets.tile("""
    barrelP
    """), False)
add_item("Banner", assets.tile("""
    bannerP
    """), assets.tile("""
    bannerP
    """), False)
add_item("Sand", assets.tile("""
    sand
    """), assets.tile("""
    sand
    """), True)
add_item("Clay", assets.image("""
    itemClay
    """), assets.tile("""
    clay
    """), True)
add_item("Ice", assets.tile("""
    iceBlock
    """), assets.tile("""
    iceBlock
    """), True)
add_item("Moss", assets.image("""
    itemMoss
    """), None, False)
add_item("Plant fiber", assets.image("""
    itemFiber
    """), None, False)
add_item("Cloth", assets.image("""
    itemCloth
    """), None, False)
# item numbers (same order as above)
I_DIRT = 0
I_STONE = 1
I_BLKSTONE = 2
I_WOOD = 3
I_STICKS = 4
I_TORCH = 11
I_CARROT = 12
I_SEED = 13
I_MEAT = 14
I_HIDE = 15
I_COPPER_ORE = 16
I_IRON_ORE = 17
I_GOLD_ORE = 18
I_COPPER_BAR = 19
I_IRON_BAR = 20
I_GOLD_BAR = 21
I_MUSHROOM = 22
I_GEL = 23
I_SHARD = 24
I_EMBER = 25
I_TABLE = 26
I_FURNACE = 27
I_CHEST = 28
I_BED = 29
I_PICK_WOOD = 32
I_PICK_COPPER = 33
I_PICK_IRON = 34
I_PICK_GOLD = 35
I_COAT = 36
I_CHARM = 37
I_BRICK = 40
I_CRYSTAL = 41
I_COOKED = 42
I_STEW = 43
I_TONIC = 44
I_CAMPFIRE = 45
I_LAMP = 46
I_IDOL = 55
I_CORE = 59
I_VINE_BOOTS = 63
I_RIME_CLOAK = 64
I_GLOOM_LENS = 65
I_PICK_CINDER = 66
I_WARDEN_BLADE = 67
I_SWIFT_BOOTS = 68
I_LUCKY_COIN = 69
I_HEARTH = 70
I_CLAWS = 71
I_KEY = 72
I_CLAY = 73
I_GLASS = 77
I_DOOR = 84
I_LADDER = 85
I_LANTERN = 87
I_SAND = 91
I_CLAYBALL = 92
I_ICE = 93
I_MOSS = 94
I_FIBER = 95
I_CLOTH = 96
# Swords (best one counts) and armor (best one counts).
sword_items = [47, 48, 49, 50, 67]
sword_damage = [2, 3, 4, 6, 10]
armor_items = [51, 52, 53, 54]
# Gear you keep on you (never put in a chest).
def is_gear(gear_item: number):
    return (gear_item >= I_PICK_WOOD and gear_item <= I_CHARM) or (gear_item >= 47 and gear_item <= 54) or gear_item >= I_VINE_BOOTS
def weapon_damage():
    global best_damage
    best_damage = 1 + Math.idiv(pick_tier(), 2)
    for sword_i in range(len(sword_items)):
        if inv[sword_items[sword_i]] > 0:
            best_damage = Math.max(best_damage, sword_damage[sword_i])
    return best_damage
best_damage = 0
def armor_level():
    global best_armor
    best_armor = 0
    for armor_i in range(len(armor_items)):
        if inv[armor_items[armor_i]] > 0:
            best_armor = armor_i + 1
    return best_armor
best_armor = 0
# Every hit on the player goes through here, so armor always counts.
def hurt_player(hurt_amount: number):
    global hurt_until
    if hurt_amount > 0:
        hurt_until = game.runtime() + 800
        player_health.value += 0 - Math.max(1, Math.round(hurt_amount * (1 - 0.15 * armor_level())))
        sfx_hurt()
        scene.camera_shake(2, 150)

# =====================================================================
#  WHAT EACH BLOCK DROPS, HOW LONG IT TAKES AND WHICH PICKAXE IT NEEDS
#  (tier 0 = hands, 1 = wood, 2 = copper, 3 = iron, 4 = gold)
# =====================================================================
mine_tiles: List[Image] = []
mine_item: List[number] = []
mine_min: List[number] = []
mine_max: List[number] = []
mine_time: List[number] = []
mine_tier: List[number] = []
def add_mine(tile: Image, item: number, min_amount: number, max_amount: number, time_ms: number, tier: number):
    mine_tiles.append(tile)
    mine_item.append(item)
    mine_min.append(min_amount)
    mine_max.append(max_amount)
    mine_time.append(time_ms)
    mine_tier.append(tier)
def add_mine_list(tile_list: List[Image], item: number, min_amount: number, max_amount: number, time_ms: number, tier: number):
    for mine_entry in tile_list:
        add_mine(mine_entry, item, min_amount, max_amount, time_ms, tier)
add_mine_list([assets.tile("""
    myTile26
    """), assets.tile("""
    myTile28
    """), assets.tile("""
    myTile2
    """), assets.tile("""
    myTile66
    """), assets.tile("""
    myTile71
    """), assets.tile("""
    myTile84
    """), assets.tile("""
    myTile46
    """),
    assets.tile("""
    sw_myTile26
    """), assets.tile("""
    sw_myTile28
    """), assets.tile("""
    sw_myTile2
    """), assets.tile("""
    sw_myTile66
    """), assets.tile("""
    sw_myTile71
    """), assets.tile("""
    sw_myTile84
    """), assets.tile("""
    sw_myTile46
    """)], I_FIBER, 0, 1, 0, 0)
add_mine_list([assets.tile("""
    myTile1
    """), assets.tile("""
    myTile15
    """), assets.tile("""
    myTile64
    """), assets.tile("""
    myTile65
    """), assets.tile("""
    myTile61
    """), assets.tile("""
    myTile60
    """)], I_DIRT, 1, 2, 300, 0)
add_mine_list([assets.tile("""
    myTile24
    """), assets.tile("""
    myTile25
    """), assets.tile("""
    myTile62
    """), assets.tile("""
    myTile63
    """), assets.tile("""
    myTile75
    """), assets.tile("""
    myTile76
    """)], I_DIRT, 1, 1, 150, 0)
add_mine(assets.tile("""
    myTile13
    """), I_STONE, 1, 2, 700, 0)
add_mine(assets.tile("""
    gravel
    """), I_STONE, 1, 1, 450, 0)
add_mine(assets.tile("""
    mushGrass
    """), I_STONE, 1, 1, 600, 0)
add_mine(assets.tile("""
    myTile14
    """), I_BLKSTONE, 1, 2, 900, 0)
add_mine_list([assets.tile("""
    myTile16
    """), assets.tile("""
    myTile53
    """), assets.tile("""
    myTile55
    """), assets.tile("""
    myTile56
    """), assets.tile("""
    myTile57
    """)], I_BLKSTONE, 1, 1, 1200, 1)
add_mine_list([assets.tile("""
    myTile3
    """), assets.tile("""
    myTile6
    """)], 38, 1, 1, 1200, 1)
add_mine(assets.tile("""
    oreCopper
    """), I_COPPER_ORE, 1, 2, 900, 1)
add_mine(assets.tile("""
    oreIron
    """), I_IRON_ORE, 1, 2, 1200, 2)
add_mine(assets.tile("""
    oreGold
    """), I_GOLD_ORE, 1, 2, 1500, 3)
add_mine(assets.tile("""
    ledgeStone
    """), 31, 1, 1, 500, 0)
add_mine_list([assets.tile("""
    myTile10
    """), assets.tile("""
    myTile11
    """), assets.tile("""
    myTile91
    """), assets.tile("""
    myTile70
    """), assets.tile("""
    myTile79
    """), assets.tile("""
    myTile80
    """), assets.tile("""
    myTile74
    """), assets.tile("""
    myTile86
    """), assets.tile("""
    myTile87
    """), assets.tile("""
    myTile43
    """), assets.tile("""
    myTile41
    """), assets.tile("""
    myTile45
    """), assets.tile("""
    myTile67
    """), assets.tile("""
    myTile68
    """), assets.tile("""
    myTile69
    """)], I_WOOD, 2, 4, 500, 0)
add_mine_list([assets.tile("""
    mushStem
    """), assets.tile("""
    mushCapL
    """), assets.tile("""
    mushCap
    """), assets.tile("""
    mushCapR
    """)], I_MUSHROOM, 1, 2, 300, 0)
add_mine_list([assets.tile("""
    myTile12
    """), assets.tile("""
    myTile20
    """), assets.tile("""
    myTile49
    """), assets.tile("""
    leafTL
    """), assets.tile("""
    leafT
    """), assets.tile("""
    leafTR
    """), assets.tile("""
    myTile81
    """), assets.tile("""
    myTile82
    """), assets.tile("""
    myTile83
    """), assets.tile("""
    myTile77
    """), assets.tile("""
    myTile78
    """), assets.tile("""
    myTile95
    """), assets.tile("""
    myTile94
    """), assets.tile("""
    myTile96
    """), assets.tile("""
    myTile47
    """)], I_SEED, -3, 1, 100, 0)
add_mine_list([assets.tile("""
    myTile26
    """), assets.tile("""
    myTile28
    """), assets.tile("""
    myTile2
    """), assets.tile("""
    myTile66
    """), assets.tile("""
    myTile71
    """), assets.tile("""
    myTile84
    """), assets.tile("""
    myTile46
    """), assets.tile("""
    myTile42
    """), assets.tile("""
    myTile39
    """), assets.tile("""
    myTile52
    """), assets.tile("""
    myTile33
    """), assets.tile("""
    myTile4
    """), assets.tile("""
    myTile29
    """), assets.tile("""
    myTile31
    """), assets.tile("""
    myTile32
    """), assets.tile("""
    myTile48
    """), assets.tile("""
    myTile51
    """), assets.tile("""
    myTile58
    """), assets.tile("""
    myTile59
    """)], I_SEED, -6, 1, 0, 0)
add_mine(assets.tile("""
    glowShroom
    """), 39, 1, 1, 0, 0)
add_mine(assets.tile("""
    myTile92
    """), I_CARROT, 1, 3, 0, 0)
add_mine(assets.tile("""
    carrotSprout
    """), I_CARROT, 1, 1, 0, 0)
add_mine(assets.tile("""
    sapling
    """), I_SEED, 1, 1, 0, 0)
add_mine(assets.tile("""
    myTile19
    """), I_STICKS, 2, 3, 0, 0)
add_mine(assets.tile("""
    torch
    """), I_TORCH, 1, 1, 0, 0)
add_mine(assets.tile("""
    myTile8
    """), 5, 1, 1, 700, 0)
add_mine(assets.tile("""
    myTile7
    """), 6, 1, 1, 900, 0)
add_mine(assets.tile("""
    myTile17
    """), 7, 1, 1, 300, 0)
add_mine(assets.tile("""
    myTile18
    """), 8, 1, 1, 400, 0)
add_mine(assets.tile("""
    myTile23
    """), 9, 1, 1, 400, 0)
add_mine_list([assets.tile("""
    myTile21
    """), assets.tile("""
    myTile22
    """)], 10, 1, 1, 400, 0)
add_mine(assets.tile("""
    myTile9
    """), I_TABLE, 1, 1, 400, 0)
add_mine(assets.tile("""
    furnace
    """), I_FURNACE, 1, 1, 600, 0)
add_mine(assets.tile("""
    chest
    """), I_CHEST, 1, 1, 400, 0)
add_mine(assets.tile("""
    bed
    """), I_BED, 1, 1, 400, 0)
add_mine(assets.tile("""
    woodPlatform
    """), 30, 1, 1, 300, 0)
add_mine_list([assets.tile("""
    ruinBrick
    """), assets.tile("""
    ruinMoss
    """), assets.tile("""
    ruinIce
    """), assets.tile("""
    ruinCinder
    """)], I_BRICK, 1, 1, 1500, 2)
add_mine(assets.tile("""
    oreCrystal
    """), I_CRYSTAL, 1, 2, 1800, 3)
add_mine(assets.tile("""
    campfire
    """), I_CAMPFIRE, 1, 1, 300, 0)
add_mine(assets.tile("""
    crystalLamp
    """), I_LAMP, 1, 1, 300, 0)
add_mine_list([assets.tile("""
    caveWeb
    """), assets.tile("""
    caveVine
    """)], I_STICKS, 0, 1, 100, 0)
add_mine(assets.tile("""
    caveCrystal
    """), I_CRYSTAL, 1, 1, 600, 0)
add_mine(assets.tile("""
    mineCart
    """), I_IRON_ORE, 2, 3, 800, 1)
add_mine(assets.tile("""
    skeleton
    """), I_STICKS, 0, 0, 200, 0)
add_mine(assets.tile("""
    snowPrint
    """), I_DIRT, 1, 2, 300, 0)
add_mine(assets.tile("""
    spawner
    """), I_BRICK, 2, 2, 1500, 2)
add_mine_list([assets.tile("""
    bookshelf
    """), assets.tile("""
    weaponRack
    """), assets.tile("""
    barrel
    """)], I_WOOD, 1, 2, 400, 0)
add_mine(assets.tile("""
    banner
    """), I_HIDE, 0, 1, 200, 0)
add_mine(assets.tile("""
    rail
    """), I_IRON_ORE, 0, 1, 400, 0)
add_mine_list([assets.tile("""
    spikes
    """), assets.tile("""
    spikesIce
    """)], I_IRON_ORE, 0, 1, 600, 1)
add_mine(assets.tile("""
    clayBricks
    """), 73, 1, 1, 900, 0)
add_mine(assets.tile("""
    cobble
    """), 74, 1, 1, 700, 0)
add_mine(assets.tile("""
    mossStone
    """), 75, 1, 1, 700, 0)
add_mine(assets.tile("""
    iceBricks
    """), 76, 1, 1, 700, 0)
add_mine(assets.tile("""
    glass
    """), 77, 1, 1, 300, 0)
add_mine(assets.tile("""
    thatch
    """), 78, 1, 1, 300, 0)
add_mine(assets.tile("""
    ironBlock
    """), 79, 1, 1, 1500, 2)
add_mine(assets.tile("""
    goldBlock
    """), 80, 1, 1, 1500, 3)
add_mine(assets.tile("""
    stoneBacking
    """), 81, 1, 1, 400, 0)
add_mine(assets.tile("""
    brickBacking
    """), 82, 1, 1, 400, 0)
add_mine(assets.tile("""
    window
    """), 83, 1, 1, 300, 0)
add_mine_list([assets.tile("""
    doorClosed
    """), assets.tile("""
    doorOpen
    """)], 84, 1, 1, 400, 0)
add_mine(assets.tile("""
    ladder
    """), 85, 1, 1, 300, 0)
add_mine(assets.tile("""
    fence
    """), 86, 1, 1, 300, 0)
add_mine(assets.tile("""
    lantern
    """), 87, 1, 1, 200, 0)
add_mine(assets.tile("""
    bookshelfP
    """), 88, 1, 1, 400, 0)
add_mine(assets.tile("""
    barrelP
    """), 89, 1, 1, 400, 0)
add_mine(assets.tile("""
    bannerP
    """), 90, 1, 1, 200, 0)
add_mine(assets.tile("""
    sand
    """), I_SAND, 1, 1, 300, 0)
add_mine(assets.tile("""
    clay
    """), I_CLAYBALL, 1, 2, 400, 0)
add_mine(assets.tile("""
    iceBlock
    """), I_ICE, 1, 1, 600, 1)
add_mine(assets.tile("""
    mossRock
    """), I_MOSS, 1, 2, 600, 0)

# Objects that can stand in front of a wall (a torch on a stone wall, a chest in a cave...).
# Each pair of wall + object has its own tile: comp_tiles[wall * 15 + object].
comp_objs = [assets.tile("""
    torch
    """), assets.tile("""
    lantern
    """), assets.tile("""
    crystalLamp
    """), assets.tile("""
    campfire
    """), assets.tile("""
    myTile9
    """),
    assets.tile("""
    furnace
    """), assets.tile("""
    chest
    """), assets.tile("""
    bed
    """), assets.tile("""
    doorClosed
    """), assets.tile("""
    doorOpen
    """),
    assets.tile("""
    ladder
    """), assets.tile("""
    fence
    """), assets.tile("""
    bookshelfP
    """), assets.tile("""
    barrelP
    """), assets.tile("""
    bannerP
    """)]
comp_obj_items = [I_TORCH, I_LANTERN, I_LAMP, I_CAMPFIRE, I_TABLE, I_FURNACE, I_CHEST, I_BED, I_DOOR, -1, I_LADDER, 86, 88, 89, 90]
comp_backs = [assets.tile("""
    myTile17
    """), assets.tile("""
    stoneBacking
    """), assets.tile("""
    brickBacking
    """), assets.tile("""
    myTile35
    """), assets.tile("""
    ruinBg
    """)]
comp_back_items = [7, 81, 82]
comp_tiles = [assets.tile("""
    on_myTile17_torch
    """), assets.tile("""
    on_myTile17_lantern
    """), assets.tile("""
    on_myTile17_crystalLamp
    """), assets.tile("""
    on_myTile17_campfire
    """), assets.tile("""
    on_myTile17_myTile9
    """),
    assets.tile("""
    on_myTile17_furnace
    """), assets.tile("""
    on_myTile17_chest
    """), assets.tile("""
    on_myTile17_bed
    """), assets.tile("""
    on_myTile17_doorClosed
    """), assets.tile("""
    on_myTile17_doorOpen
    """),
    assets.tile("""
    on_myTile17_ladder
    """), assets.tile("""
    on_myTile17_fence
    """), assets.tile("""
    on_myTile17_bookshelfP
    """), assets.tile("""
    on_myTile17_barrelP
    """), assets.tile("""
    on_myTile17_bannerP
    """),
    assets.tile("""
    on_stoneBacking_torch
    """), assets.tile("""
    on_stoneBacking_lantern
    """), assets.tile("""
    on_stoneBacking_crystalLamp
    """), assets.tile("""
    on_stoneBacking_campfire
    """), assets.tile("""
    on_stoneBacking_myTile9
    """),
    assets.tile("""
    on_stoneBacking_furnace
    """), assets.tile("""
    on_stoneBacking_chest
    """), assets.tile("""
    on_stoneBacking_bed
    """), assets.tile("""
    on_stoneBacking_doorClosed
    """), assets.tile("""
    on_stoneBacking_doorOpen
    """),
    assets.tile("""
    on_stoneBacking_ladder
    """), assets.tile("""
    on_stoneBacking_fence
    """), assets.tile("""
    on_stoneBacking_bookshelfP
    """), assets.tile("""
    on_stoneBacking_barrelP
    """), assets.tile("""
    on_stoneBacking_bannerP
    """),
    assets.tile("""
    on_brickBacking_torch
    """), assets.tile("""
    on_brickBacking_lantern
    """), assets.tile("""
    on_brickBacking_crystalLamp
    """), assets.tile("""
    on_brickBacking_campfire
    """), assets.tile("""
    on_brickBacking_myTile9
    """),
    assets.tile("""
    on_brickBacking_furnace
    """), assets.tile("""
    on_brickBacking_chest
    """), assets.tile("""
    on_brickBacking_bed
    """), assets.tile("""
    on_brickBacking_doorClosed
    """), assets.tile("""
    on_brickBacking_doorOpen
    """),
    assets.tile("""
    on_brickBacking_ladder
    """), assets.tile("""
    on_brickBacking_fence
    """), assets.tile("""
    on_brickBacking_bookshelfP
    """), assets.tile("""
    on_brickBacking_barrelP
    """), assets.tile("""
    on_brickBacking_bannerP
    """),
    assets.tile("""
    on_myTile35_torch
    """), assets.tile("""
    on_myTile35_lantern
    """), assets.tile("""
    on_myTile35_crystalLamp
    """), assets.tile("""
    on_myTile35_campfire
    """), assets.tile("""
    on_myTile35_myTile9
    """),
    assets.tile("""
    on_myTile35_furnace
    """), assets.tile("""
    on_myTile35_chest
    """), assets.tile("""
    on_myTile35_bed
    """), assets.tile("""
    on_myTile35_doorClosed
    """), assets.tile("""
    on_myTile35_doorOpen
    """),
    assets.tile("""
    on_myTile35_ladder
    """), assets.tile("""
    on_myTile35_fence
    """), assets.tile("""
    on_myTile35_bookshelfP
    """), assets.tile("""
    on_myTile35_barrelP
    """), assets.tile("""
    on_myTile35_bannerP
    """),
    assets.tile("""
    on_ruinBg_torch
    """), assets.tile("""
    on_ruinBg_lantern
    """), assets.tile("""
    on_ruinBg_crystalLamp
    """), assets.tile("""
    on_ruinBg_campfire
    """), assets.tile("""
    on_ruinBg_myTile9
    """),
    assets.tile("""
    on_ruinBg_furnace
    """), assets.tile("""
    on_ruinBg_chest
    """), assets.tile("""
    on_ruinBg_bed
    """), assets.tile("""
    on_ruinBg_doorClosed
    """), assets.tile("""
    on_ruinBg_doorOpen
    """),
    assets.tile("""
    on_ruinBg_ladder
    """), assets.tile("""
    on_ruinBg_fence
    """), assets.tile("""
    on_ruinBg_bookshelfP
    """), assets.tile("""
    on_ruinBg_barrelP
    """), assets.tile("""
    on_ruinBg_bannerP
    """)]
for comp_i in range(len(comp_tiles)):
    if comp_i % 15 == 9:
        add_mine(comp_tiles[comp_i], I_DOOR, 1, 1, 400, 0)
    else:
        add_mine(comp_tiles[comp_i], comp_obj_items[comp_i % 15], 1, 1, 300, 0)
def comp_index(comp_loc: tiles.Location):
    return comp_tiles.index_of(tiles.tile_image_at_location(comp_loc))
# Is this object here (on its own, or in front of a wall)?
def obj_is(obj_loc: tiles.Location, obj_tile: Image):
    if tile_is(obj_loc, obj_tile):
        return True
    return comp_index(obj_loc) >= 0 and comp_objs[comp_index(obj_loc) % 15] == obj_tile
# Which wall is here (with nothing in front of it)? -1 if none.
def back_index(wall_loc: tiles.Location):
    global found_back
    found_back = -1
    for back_i in range(len(comp_backs)):
        if tile_is(wall_loc, comp_backs[back_i]):
            found_back = back_i
    return found_back
found_back = 0
# Which object is standing here on its own (no wall behind it)? -1 if none.
def lone_obj_index(lone_loc: tiles.Location):
    global found_obj
    found_obj = -1
    for lone_i in range(len(comp_objs)):
        if tile_is(lone_loc, comp_objs[lone_i]):
            found_obj = lone_i
    return found_obj
found_obj = 0
def place_composite(comp_back: number, comp_obj: number):
    global torch_placed
    tiles.set_tile_at(place_spot, comp_tiles[comp_back * 15 + comp_obj])
    tiles.set_wall_at(place_spot, comp_obj == 8)
    record_change(place_spot)
    inv[selected_item] = inv[selected_item] - 1
    if comp_obj <= 3:
        remove_location(torches, place_spot)
        torches.append(place_spot)
        torch_placed = True
    select.start_effect(effects.ashes, 150)
    sfx_place()
    block_changed(place_spot)
    mark_hud_dirty()
# Opens or closes a door (on its own or in front of a wall).
def toggle_door(door_spot2: tiles.Location, open_it: bool):
    if comp_index(door_spot2) >= 0:
        if open_it:
            tiles.set_tile_at(door_spot2, comp_tiles[Math.idiv(comp_index(door_spot2), 15) * 15 + 9])
        else:
            tiles.set_tile_at(door_spot2, comp_tiles[Math.idiv(comp_index(door_spot2), 15) * 15 + 8])
    elif open_it:
        tiles.set_tile_at(door_spot2, assets.tile("""
    doorOpen
    """))
    else:
        tiles.set_tile_at(door_spot2, assets.tile("""
    doorClosed
    """))
    tiles.set_wall_at(door_spot2, not (open_it))
    record_change(door_spot2)
    if open_it:
        music.play(music.create_sound_effect(WaveShape.SQUARE, 300, 200, 120, 0, 120, SoundExpressionEffect.NONE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
    else:
        music.play(music.create_sound_effect(WaveShape.SQUARE, 200, 120, 140, 0, 120, SoundExpressionEffect.NONE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
    block_changed(door_spot2)
add_mine_list([assets.tile("""
    sw_myTile26
    """), assets.tile("""
    sw_myTile28
    """), assets.tile("""
    sw_myTile2
    """), assets.tile("""
    sw_myTile66
    """), assets.tile("""
    sw_myTile71
    """), assets.tile("""
    sw_myTile84
    """), assets.tile("""
    sw_myTile46
    """), assets.tile("""
    sw_myTile42
    """), assets.tile("""
    sw_myTile39
    """), assets.tile("""
    sw_myTile52
    """), assets.tile("""
    sw_myTile33
    """)], I_SEED, -6, 1, 0, 0)
add_mine_list([assets.tile("""
    tentTL
    """), assets.tile("""
    tentTR
    """), assets.tile("""
    tentBL
    """), assets.tile("""
    tentBR
    """)], I_HIDE, 0, 1, 300, 0)
# blocks that are solid when the world is made
solid_tiles = [assets.tile("""
    myTile1
    """), assets.tile("""
    myTile15
    """), assets.tile("""
    myTile64
    """), assets.tile("""
    myTile65
    """), assets.tile("""
    myTile61
    """), assets.tile("""
    myTile60
    """), assets.tile("""
    myTile13
    """), assets.tile("""
    myTile14
    """), assets.tile("""
    myTile16
    """), assets.tile("""
    myTile53
    """), assets.tile("""
    myTile55
    """), assets.tile("""
    myTile56
    """), assets.tile("""
    myTile57
    """), assets.tile("""
    myTile3
    """), assets.tile("""
    myTile6
    """), assets.tile("""
    oreCopper
    """), assets.tile("""
    oreIron
    """), assets.tile("""
    oreGold
    """), assets.tile("""
    mushGrass
    """), assets.tile("""
    ledgeStone
    """), assets.tile("""
    woodPlatform
    """), assets.tile("""
    ruinBrick
    """), assets.tile("""
    ruinMoss
    """), assets.tile("""
    ruinIce
    """), assets.tile("""
    ruinCinder
    """), assets.tile("""
    oreCrystal
    """), assets.tile("""
    dungeonMoss
    """), assets.tile("""
    dungeonIce
    """), assets.tile("""
    dungeonDark
    """), assets.tile("""
    dungeonCinder
    """), assets.tile("""
    dungeonDoor
    """), assets.tile("""
    dartTrap
    """), assets.tile("""
    iceDripper
    """), assets.tile("""
    ventFire
    """), assets.tile("""
    gloomTrap
    """), assets.tile("""
    sand
    """), assets.tile("""
    clay
    """), assets.tile("""
    iceBlock
    """), assets.tile("""
    mossRock
    """), assets.tile("""
    gravel
    """)]
# Finds a block in the mining table. Returns -1 if it can't be mined.
def find_mine(loc: tiles.Location):
    global found_tile
    found_tile = tiles.tile_image_at_location(loc)
    for mine_i in range(len(mine_tiles)):
        if mine_tiles[mine_i].equals(found_tile):
            return mine_i
    return -1
def tile_is(loc: tiles.Location, tile: Image):
    return tiles.tile_image_at_location(loc).equals(tile)

# =====================================================================
#  CRAFTING RECIPES  (station: 0 = anywhere, 1 = crafting table, 2 = furnace)
# =====================================================================
recipe_result: List[number] = []
recipe_amount: List[number] = []
recipe_a: List[number] = []
recipe_a_count: List[number] = []
recipe_b: List[number] = []
recipe_b_count: List[number] = []
recipe_station: List[number] = []
def add_recipe(result: number, amount: number, a: number, a_count: number, b: number, b_count: number, station: number):
    recipe_result.append(result)
    recipe_amount.append(amount)
    recipe_a.append(a)
    recipe_a_count.append(a_count)
    recipe_b.append(b)
    recipe_b_count.append(b_count)
    recipe_station.append(station)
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
station_names = ["", " [table]", " [furnace]"]

# =====================================================================
#  GAME STATE
# =====================================================================
player1: Sprite = None
select: Sprite = None
crack: Sprite = None
player_health: StatusBarSprite = None
hunger_bar: StatusBarSprite = None
temp_bar: StatusBarSprite = None
statusbar: StatusBarSprite = None
myMenu: miniMenu.MenuSprite = None
world_gen_done = 0
inmenu = 0
secworld = 0
secnum = 1
world = 0
tilemaps: List[tiles.TileMapData] = []
tilemap_1: tiles.TileMapData = None
load_p = 0
selected_item = 0
spawn_world = 0
spawn_col = 127
spawn_x = 0
spawn_y = 0
has_bed = False
bed_world = 0
bed_col = 0
bed_row = 0
storm = 0
storm_size = 0
rain_: Sprite = None
DAY_LENGTH = 600
time_of_day = 0
sky_level = 10
found_tile: Image = None
UW_ROW = 200
song = 0
def pick_song():
    global song
    song = 0
def pick_tier():
    if inv[I_PICK_CINDER] > 0:
        return 5
    if inv[I_PICK_GOLD] > 0:
        return 4
    if inv[I_PICK_IRON] > 0:
        return 3
    if inv[I_PICK_COPPER] > 0:
        return 2
    if inv[I_PICK_WOOD] > 0:
        return 1
    return 0
def is_night():
    return time_of_day >= DAY_LENGTH * 0.6 and time_of_day < DAY_LENGTH * 0.95

# =====================================================================
#  LIGHTING
#  Light goes from 0 (black) to 10 (daylight). Around the camera the game
#  works out sky light, glow from the underworld and mushroom caves, the
#  player's lantern and torches, spreads it out (walls block more light),
#  then draws soft dithered shadows on one overlay sprite. It only redraws
#  when something changes.
# =====================================================================
LIGHT_PAD = 2
LIGHT_MARGIN = 4
LIGHT_DRAW_W = 21 + LIGHT_PAD * 2
LIGHT_DRAW_H = 16 + LIGHT_PAD * 2
LIGHT_W = LIGHT_DRAW_W + LIGHT_MARGIN * 2
LIGHT_H = LIGHT_DRAW_H + LIGHT_MARGIN * 2
light_overlay: Sprite = None
light_image: Image = None
light_grid: List[number] = []
light_cost: List[number] = []
sky_row: List[number] = []
light_dirty = True
next_light_time = 0
light_c0 = 0
light_r0 = 0
last_light_pcol = -1
last_light_prow = -1
shades_small = [assets.image("""
    shadeS1
    """), assets.image("""
    shadeS2
    """), assets.image("""
    shadeS3
    """), assets.image("""
    shadeS4
    """), assets.image("""
    shadeS5
    """), assets.image("""
    shadeS6
    """), assets.image("""
    shadeS7
    """)]
shades_large = [assets.image("""
    shadeL1
    """), assets.image("""
    shadeL2
    """), assets.image("""
    shadeL3
    """), assets.image("""
    shadeL4
    """), assets.image("""
    shadeL5
    """), assets.image("""
    shadeL6
    """), assets.image("""
    shadeL7
    """)]
def set_lighting(mode: number):
    global lighting_mode, light_dirty
    lighting_mode = mode
    if light_overlay:
        light_overlay.set_flag(SpriteFlag.INVISIBLE, lighting_mode != 1)
    lightfx.set_enabled(lighting_mode == 2)
    light_dirty = True
def update_sky_column(col: number):
    global sky_scan
    sky_scan = 0
    while sky_scan < 255 and not (tiles.tile_at_location_is_wall(tiles.get_tile_location(col, sky_scan))):
        sky_scan += 1
    sky_row[col] = sky_scan
sky_scan = 0
def compute_sky_rows():
    global sky_row
    sky_row = []
    for index50 in range(255):
        sky_row.append(255)
    for col2 in range(255):
        update_sky_column(col2)
def in_mushroom_zone(zcol: number, zrow: number):
    if world >= len(mush_x0):
        return False
    return zcol >= mush_x0[world] and (zcol <= mush_x1[world] and (zrow >= mush_y0[world] and zrow <= mush_y1[world]))
def add_point_light(light_col: number, light_row: number, strength: number):
    global light_cell, light_gx, light_gy
    light_gx = light_col - light_c0
    light_gy = light_row - light_r0
    if light_gx >= 0 and (light_gx < LIGHT_W and (light_gy >= 0 and light_gy < LIGHT_H)):
        light_cell = light_gy * LIGHT_W + light_gx
        light_grid[light_cell] = Math.max(light_grid[light_cell], strength)
light_cell = 0
light_gx = 0
light_gy = 0
light_wcol = 0
light_wrow = 0
light_value = 0
def update_lighting():
    global aurora_light, light_c0, light_r0, light_cell, light_wcol, light_wrow, light_value
    if bg_zone == 0 and (bg_phase == 2 and bg_biome == 2):
        aurora_light = 6
    else:
        aurora_light = 0
    light_c0 = int(scene.camera_property(CameraProperty.LEFT) / 16) - LIGHT_PAD - LIGHT_MARGIN
    light_r0 = int(scene.camera_property(CameraProperty.TOP) / 16) - LIGHT_PAD - LIGHT_MARGIN
    # 1. where light starts, and how hard each cell is for light to pass
    light_cell = 0
    for light_y in range(LIGHT_H):
        light_wrow = light_r0 + light_y
        for light_x in range(LIGHT_W):
            light_wcol = light_c0 + light_x
            if light_wcol < 0 or light_wcol > 254 or light_wrow > 254:
                light_grid[light_cell] = 0
                light_cost[light_cell] = 2
            elif light_wrow < 0:
                light_grid[light_cell] = sky_level
                light_cost[light_cell] = 1
            else:
                if tiles.tile_at_location_is_wall(tiles.get_tile_location(light_wcol, light_wrow)):
                    light_cost[light_cell] = 1.6
                else:
                    light_cost[light_cell] = 1
                if light_wrow < sky_row[light_wcol]:
                    light_grid[light_cell] = Math.max(sky_level, aurora_light)
                elif light_cost[light_cell] == 1 and light_wrow >= UW_ROW:
                    light_grid[light_cell] = 9
                elif light_cost[light_cell] == 1 and in_mushroom_zone(light_wcol, light_wrow):
                    light_grid[light_cell] = 6
                elif light_cost[light_cell] == 1 and lighting_mode == 2:
                    light_grid[light_cell] = 3
                else:
                    light_grid[light_cell] = 0
            light_cell += 1
    # 2. the player's lantern and every torch in this section
    if warden and boss_type == 2:
        # the Gloom Lantern swallows your light; only its lure shines
        add_point_light(player1.tilemap_location().column, player1.tilemap_location().row, 4)
        add_point_light(warden.tilemap_location().column, warden.tilemap_location().row, 10)
    elif inv[I_GLOOM_LENS] > 0:
        add_point_light(player1.tilemap_location().column, player1.tilemap_location().row, 12)
    else:
        add_point_light(player1.tilemap_location().column, player1.tilemap_location().row, lantern_strength())
        if warden:
            add_point_light(warden.tilemap_location().column, warden.tilemap_location().row, 9)
    for torch_spot in torches:
        if tile_is(torch_spot, assets.tile("""
    crystalLamp
    """)):
            add_point_light(torch_spot.column, torch_spot.row, 12)
        else:
            add_point_light(torch_spot.column, torch_spot.row, 10 - torch_flick(torch_spot))
    for glow_spot in glow_spots:
        add_point_light(glow_spot.column, glow_spot.row, 5)
    # 3. spread the light (down-right sweep, then up-left sweep, twice)
    for light_pass in range(2):
        light_cell = 0
        for light_y2 in range(LIGHT_H):
            for light_x2 in range(LIGHT_W):
                light_value = light_grid[light_cell]
                if light_x2 > 0:
                    light_value = Math.max(light_value, light_grid[light_cell - 1] - light_cost[light_cell])
                if light_y2 > 0:
                    light_value = Math.max(light_value, light_grid[light_cell - LIGHT_W] - light_cost[light_cell])
                    if light_x2 > 0:
                        light_value = Math.max(light_value, light_grid[light_cell - LIGHT_W - 1] - light_cost[light_cell] * 1.41)
                    if light_x2 < LIGHT_W - 1:
                        light_value = Math.max(light_value, light_grid[light_cell - LIGHT_W + 1] - light_cost[light_cell] * 1.41)
                light_grid[light_cell] = light_value
                light_cell += 1
        light_cell = LIGHT_W * LIGHT_H - 1
        for light_y3 in range(LIGHT_H):
            for light_x3 in range(LIGHT_W):
                light_value = light_grid[light_cell]
                if light_x3 > 0:
                    light_value = Math.max(light_value, light_grid[light_cell + 1] - light_cost[light_cell])
                if light_y3 > 0:
                    light_value = Math.max(light_value, light_grid[light_cell + LIGHT_W] - light_cost[light_cell])
                    if light_x3 > 0:
                        light_value = Math.max(light_value, light_grid[light_cell + LIGHT_W + 1] - light_cost[light_cell] * 1.41)
                    if light_x3 < LIGHT_W - 1:
                        light_value = Math.max(light_value, light_grid[light_cell + LIGHT_W - 1] - light_cost[light_cell] * 1.41)
                light_grid[light_cell] = light_value
                light_cell += -1
    # 4. draw the shadows
    if lighting_mode == 2:
        lightfx.update(light_grid, LIGHT_W, LIGHT_H, light_c0, light_r0)
        return
    light_image.fill(0)
    for light_y4 in range(LIGHT_DRAW_H):
        for light_x4 in range(LIGHT_DRAW_W):
            light_cell = (light_y4 + LIGHT_MARGIN) * LIGHT_W + (light_x4 + LIGHT_MARGIN)
            if lighting_mode == 2:
                # smooth: each block is split in four and blended with its neighbours
                draw_shade(light_x4 * 16, light_y4 * 16, (2 * light_grid[light_cell] + light_grid[light_cell - 1] + light_grid[light_cell - LIGHT_W]) / 4, True)
                draw_shade(light_x4 * 16 + 8, light_y4 * 16, (2 * light_grid[light_cell] + light_grid[light_cell + 1] + light_grid[light_cell - LIGHT_W]) / 4, True)
                draw_shade(light_x4 * 16, light_y4 * 16 + 8, (2 * light_grid[light_cell] + light_grid[light_cell - 1] + light_grid[light_cell + LIGHT_W]) / 4, True)
                draw_shade(light_x4 * 16 + 8, light_y4 * 16 + 8, (2 * light_grid[light_cell] + light_grid[light_cell + 1] + light_grid[light_cell + LIGHT_W]) / 4, True)
            else:
                draw_shade(light_x4 * 16, light_y4 * 16, light_grid[light_cell], False)
    light_overlay.left = (light_c0 + LIGHT_MARGIN) * 16
    light_overlay.top = (light_r0 + LIGHT_MARGIN) * 16
shade_level = 0
def draw_shade(sx: number, sy: number, value: number, small: bool):
    global shade_level
    shade_level = Math.round(8 - value)
    if shade_level >= 8:
        if small:
            light_image.fill_rect(sx, sy, 8, 8, 15)
        else:
            light_image.fill_rect(sx, sy, 16, 16, 15)
    elif shade_level >= 1:
        if small:
            light_image.draw_transparent_image(shades_small[shade_level - 1], sx, sy)
        else:
            light_image.draw_transparent_image(shades_large[shade_level - 1], sx, sy)
def make_light_overlay():
    global light_image, light_overlay, light_grid, light_cost
    light_grid = []
    light_cost = []
    for index51 in range(LIGHT_W * LIGHT_H):
        light_grid.append(0)
        light_cost.append(1)
    light_image = image.create(LIGHT_DRAW_W * 16, LIGHT_DRAW_H * 16)
    light_overlay = sprites.create(light_image, SpriteKind.light)
    light_overlay.set_flag(SpriteFlag.GHOST, True)
    light_overlay.z = 50
    set_lighting(lighting_mode)
def mark_light_dirty():
    global light_dirty
    light_dirty = True
# Redraw the light when something changed (at most 8 times a second).
def on_update_lighting():
    global next_light_time, light_dirty, last_light_pcol, last_light_prow
    if world_gen_done == 1 and lighting_mode > 0:
        if player1.tilemap_location().column != last_light_pcol or player1.tilemap_location().row != last_light_prow:
            last_light_pcol = player1.tilemap_location().column
            last_light_prow = player1.tilemap_location().row
            light_dirty = True
        if abs(int(scene.camera_property(CameraProperty.LEFT) / 16) - LIGHT_PAD - LIGHT_MARGIN - light_c0) >= LIGHT_PAD or abs(int(scene.camera_property(CameraProperty.TOP) / 16) - LIGHT_PAD - LIGHT_MARGIN - light_r0) >= LIGHT_PAD:
            light_dirty = True
            next_light_time = 0
        if light_dirty and game.runtime() >= next_light_time:
            light_dirty = False
            next_light_time = game.runtime() + 120
            update_lighting()
game.on_update(on_update_lighting)

# =====================================================================
#  BACKGROUNDS (parallax layers that follow the biome, depth and time)
# =====================================================================
blank_image = assets.image("""
    blank
    """)
bg_key = -1
bg_biome = 0
bg_zone = 0
bg_phase = 0
sky_images = [assets.image("""
    bgSkyDay
    """), assets.image("""
    bgSkySunset
    """), assets.image("""
    bgSkyNight
    """)]
mountain_images = [assets.image("""
    bgMtnPlains
    """), assets.image("""
    bgMtnJungle
    """), assets.image("""
    bgMtnTundra
    """)]
hill_images = [assets.image("""
    bgHillPlains
    """), assets.image("""
    bgHillJungle
    """), assets.image("""
    bgHillTundra
    """)]
def start_backgrounds():
    scene.set_background_color(15)
    scroller.scroll_background_with_camera(scroller.CameraScrollMode.ONLY_HORIZONTAL, scroller.BackgroundLayer.LAYER0)
    scroller.scroll_background_with_camera(scroller.CameraScrollMode.ONLY_HORIZONTAL, scroller.BackgroundLayer.LAYER1)
    scroller.scroll_background_with_camera(scroller.CameraScrollMode.ONLY_HORIZONTAL, scroller.BackgroundLayer.LAYER2)
    scroller.set_camera_scrolling_multipliers(0.15, 0, scroller.BackgroundLayer.LAYER1)
    scroller.set_camera_scrolling_multipliers(0.35, 0, scroller.BackgroundLayer.LAYER2)
# Which surface biome is under this column? 0 plains, 1 jungle, 2 tundra, -1 unknown.
def biome_at(bcol: number):
    global biome_spot
    if sky_row[bcol] >= 255:
        return -1
    biome_spot = tiles.get_tile_location(bcol, sky_row[bcol])
    if tile_is(biome_spot, assets.tile("""
    myTile15
    """)) or tile_is(biome_spot, assets.tile("""
    myTile1
    """)):
        return 0
    if tile_is(biome_spot, assets.tile("""
    myTile65
    """)) or tile_is(biome_spot, assets.tile("""
    myTile64
    """)):
        return 1
    if tile_is(biome_spot, assets.tile("""
    myTile60
    """)) or (tile_is(biome_spot, assets.tile("""
    myTile61
    """)) or tile_is(biome_spot, assets.tile("""
    snowPrint
    """))):
        return 2
    return -1
biome_spot: tiles.Location = None
def on_update_interval_background():
    global bg_key, bg_biome, bg_zone, bg_phase, current_bg, cave_entered, last_zone
    if world_gen_done == 1:
        if player1.y >= (UW_ROW - 6) * 16:
            bg_zone = 3
        elif in_mushroom_zone(player1.tilemap_location().column, player1.tilemap_location().row):
            bg_zone = 2
        elif player1.tilemap_location().row > sky_row[player1.tilemap_location().column] + 8:
            bg_zone = 1
        else:
            bg_zone = 0
            if biome_at(player1.tilemap_location().column) >= 0:
                bg_biome = biome_at(player1.tilemap_location().column)
        if time_of_day < DAY_LENGTH * 0.5 or time_of_day >= DAY_LENGTH * 0.97:
            bg_phase = 0
        elif time_of_day < DAY_LENGTH * 0.6 or time_of_day >= DAY_LENGTH * 0.9:
            bg_phase = 1
        else:
            bg_phase = 2
        if bg_zone == 1 and last_zone != 1:
            cave_entered = game.runtime()
        last_zone = bg_zone
        current_bg = bg_zone * 10 + bg_biome
        if warden:
            play_music(10)
        elif bg_zone == 0 and storm == 1:
            play_music(8)
        elif bg_zone == 0 and bg_phase == 2:
            play_music(3)
        elif bg_zone == 0 and bg_phase == 1:
            play_music(9)
        elif bg_zone == 0:
            play_music(bg_biome)
        elif bg_zone == 1 and game.runtime() - cave_entered < 45000 and len(sprites.all_of_kind(SpriteKind.enemy)) == 0:
            # caves start quiet: just drips and echoes, until something shows up
            play_music(11)
        else:
            play_music(3 + bg_zone)
        if bg_zone * 100 + bg_biome * 10 + bg_phase != bg_key:
            bg_key = bg_zone * 100 + bg_biome * 10 + bg_phase
            if bg_zone == 0:
                if bg_phase == 2 and bg_biome == 2:
                    scroller.set_layer_image(scroller.BackgroundLayer.LAYER0, assets.image("""
    bgSkyAurora
    """))
                else:
                    scroller.set_layer_image(scroller.BackgroundLayer.LAYER0, sky_images[bg_phase])
                scroller.set_layer_image(scroller.BackgroundLayer.LAYER1, mountain_images[bg_biome])
                scroller.set_layer_image(scroller.BackgroundLayer.LAYER2, hill_images[bg_biome])
                scroller.set_camera_scrolling_multipliers(0, 0, scroller.BackgroundLayer.LAYER0)
            else:
                if bg_zone == 1:
                    scroller.set_layer_image(scroller.BackgroundLayer.LAYER0, assets.image("""
    bgCave
    """))
                elif bg_zone == 2:
                    scroller.set_layer_image(scroller.BackgroundLayer.LAYER0, assets.image("""
    bgMushroom
    """))
                else:
                    scroller.set_layer_image(scroller.BackgroundLayer.LAYER0, assets.image("""
    bgUnderworld
    """))
                scroller.set_layer_image(scroller.BackgroundLayer.LAYER1, blank_image)
                scroller.set_layer_image(scroller.BackgroundLayer.LAYER2, blank_image)
                scroller.set_camera_scrolling_multipliers(0.3, 0, scroller.BackgroundLayer.LAYER0)
game.on_update_interval(250, on_update_interval_background)
current_bg = 0

# =====================================================================
#  SECTIONS, TORCHES, FARMING
# =====================================================================
torches: List[tiles.Location] = []
saplings: List[tiles.Location] = []
carrot_sprouts: List[tiles.Location] = []
mush_x0: List[number] = []
mush_x1: List[number] = []
mush_y0: List[number] = []
mush_y1: List[number] = []
# Re-reads things that belong to the current world section.
def load_section_state():
    global torches, saplings, carrot_sprouts
    sprites.destroy_all_sprites_of_kind(SpriteKind.enemy)
    sprites.destroy_all_sprites_of_kind(SpriteKind.animal)
    compute_sky_rows()
    if warden:
        boss_leave()
    torches = tiles.get_tiles_by_type(assets.tile("""
    torch
    """))
    for fire_spot in tiles.get_tiles_by_type(assets.tile("""
    campfire
    """)):
        torches.append(fire_spot)
    for lantern_spot in tiles.get_tiles_by_type(assets.tile("""
    lantern
    """)):
        torches.append(lantern_spot)
    for light_back in range(5):
        for light_obj in range(4):
            for wall_light in tiles.get_tiles_by_type(comp_tiles[light_back * 15 + light_obj]):
                torches.append(wall_light)
    for lamp_spot in tiles.get_tiles_by_type(assets.tile("""
    crystalLamp
    """)):
        torches.append(lamp_spot)
    load_atmosphere_state()
    load_dungeon_state()
    walls.set_section(world)
    saplings = tiles.get_tiles_by_type(assets.tile("""
    sapling
    """))
    carrot_sprouts = tiles.get_tiles_by_type(assets.tile("""
    carrotSprout
    """))
    mark_light_dirty()
def remove_location(loc_list: List[tiles.Location], loc: tiles.Location):
    global rm_index
    rm_index = len(loc_list) - 1
    while rm_index >= 0:
        if loc_list[rm_index].column == loc.column and loc_list[rm_index].row == loc.row:
            loc_list.remove_at(rm_index)
        rm_index += -1
rm_index = 0
def block_changed(loc: tiles.Location):
    update_sky_column(loc.column)
    mark_light_dirty()
# Walking off the left or right edge of a sectional world moves you to the next section.
def switch_section(direction: number, enter_col: number):
    global world, section_row
    section_row = player1.tilemap_location().row
    world += direction
    if world >= len(tilemaps):
        world = 0
    if world < 0:
        world = len(tilemaps) - 1
    tiles.set_current_tilemap(tilemaps[world])
    # make a safe 2-block gap to arrive in (never removes the floor)
    for gap_i in range(2):
        if tiles.tile_at_location_is_wall(tiles.get_tile_location(enter_col, section_row - gap_i)):
            tiles.set_tile_at(tiles.get_tile_location(enter_col, section_row - gap_i), assets.tile("""
    transparency16
    """))
            tiles.set_wall_at(tiles.get_tile_location(enter_col, section_row - gap_i), False)
    tiles.place_on_tile(player1, tiles.get_tile_location(enter_col, section_row))
    player1.vy = 0
    load_section_state()
    color.start_fade(color.black, color.original_palette, 350)
    say_section()
    save_game(False)
    music.play(music.create_sound_effect(WaveShape.SINE, 200, 900, 90, 0, 400, SoundExpressionEffect.NONE, InterpolationCurve.CURVE), music.PlaybackMode.IN_BACKGROUND)
section_row = 0
# How far this section is from the one you started in (sections wrap around the world).
def sec_dist():
    if secworld == 0:
        return 0
    return Math.min(world, secnum - world)
def say_section():
    if sec_dist() == 0:
        player1.say_text("Section " + str(world + 1) + " / " + str(secnum) + "   Home", 2500)
    else:
        player1.say_text("Section " + str(world + 1) + " / " + str(secnum) + "   Danger " + str(sec_dist()), 2500)

def on_update_sections():
    if secworld == 1 and (world_gen_done == 1 and inmenu == 0):
        if player1.x < 10 and controller.left.is_pressed():
            def on_throttle_left():
                switch_section(1, 253)
            timer.throttle("section", 600, on_throttle_left)
        elif player1.x > 255 * 16 - 10 and controller.right.is_pressed():
            def on_throttle_right():
                switch_section(-1, 1)
            timer.throttle("section", 600, on_throttle_right)
game.on_update(on_update_sections)
# Grows a plains tree (with a 3x2 crown) on the given spot.
def grow_tree(base: tiles.Location):
    global tree_spot, tree_grown, tree_height
    tiles.set_tile_at(base, assets.tile("""
    myTile10
    """))
    tree_spot = base
    tree_grown = 0
    tree_height = randint(2, 4)
    while tree_grown < tree_height and tile_is(tree_spot.get_neighboring_location(CollisionDirection.TOP), assets.tile("""
    transparency16
    """)):
        tree_spot = tree_spot.get_neighboring_location(CollisionDirection.TOP)
        if Math.percent_chance(70):
            tiles.set_tile_at(tree_spot, assets.tile("""
    myTile11
    """))
        else:
            tiles.set_tile_at(tree_spot, assets.tile("""
    myTile91
    """))
        tree_grown += 1
    if tile_is(tree_spot.get_neighboring_location(CollisionDirection.TOP), assets.tile("""
    transparency16
    """)):
        tree_spot = tree_spot.get_neighboring_location(CollisionDirection.TOP)
        place_if_air(tree_spot, assets.tile("""
    myTile12
    """))
        place_if_air(tree_spot.get_neighboring_location(CollisionDirection.LEFT), assets.tile("""
    myTile49
    """))
        place_if_air(tree_spot.get_neighboring_location(CollisionDirection.RIGHT), assets.tile("""
    myTile20
    """))
        tree_spot = tree_spot.get_neighboring_location(CollisionDirection.TOP)
        place_if_air(tree_spot, assets.tile("""
    leafT
    """))
        place_if_air(tree_spot.get_neighboring_location(CollisionDirection.LEFT), assets.tile("""
    leafTL
    """))
        place_if_air(tree_spot.get_neighboring_location(CollisionDirection.RIGHT), assets.tile("""
    leafTR
    """))
    block_changed(base)
tree_spot: tiles.Location = None
tree_grown = 0
tree_height = 0
def place_if_air(loc: tiles.Location, tile: Image):
    if tile_is(loc, assets.tile("""
    transparency16
    """)):
        tiles.set_tile_at(loc, tile)

# =====================================================================
#  HUD: bars, sun/moon, hotbar, pickup messages
# =====================================================================
hud_dirty = True
hotbar_img: Image = None
hotbar: Sprite = None
hotbar_items: List[number] = []
hotbar_texts: List[TextSprite] = []
sun_icon: Sprite = None
def make_hud():
    global player_health, hunger_bar, temp_bar, hotbar_img, hotbar, sun_icon
    player_health = statusbars.create(70, 6, StatusBarKind.health)
    player_health.set_color(7, 2)
    player_health.set_bar_border(1, 15)
    player_health.set_label("HP", 1)
    player_health.set_position(60, 8)
    hunger_bar = statusbars.create(70, 6, StatusBarKind.energy)
    hunger_bar.set_color(4, 12)
    hunger_bar.set_bar_border(1, 15)
    hunger_bar.set_label("FOOD", 1)
    hunger_bar.set_position(60, 17)
    temp_bar = statusbars.create(70, 6, StatusBarKind.temperature)
    temp_bar.set_color(5, 9)
    temp_bar.set_bar_border(1, 15)
    temp_bar.set_label("HEAT", 1)
    temp_bar.set_position(60, 26)
    temp_bar.value = 50
    sun_icon = sprites.create(assets.image("""
    sun
    """), SpriteKind.hud)
    sun_icon.set_flag(SpriteFlag.RELATIVE_TO_CAMERA, True)
    sun_icon.set_flag(SpriteFlag.GHOST, True)
    sun_icon.set_position(116, 17)
    sun_icon.z = 150
    hotbar_img = image.create(9 * 22 + 2, 24)
    hotbar = sprites.create(hotbar_img, SpriteKind.hud)
    hotbar.set_flag(SpriteFlag.RELATIVE_TO_CAMERA, True)
    hotbar.set_flag(SpriteFlag.GHOST, True)
    hotbar.set_position(160, 225)
    hotbar.z = 150
    for slot in range(9):
        hud_text = textsprite.create("", 0, 1)
        hud_text.set_outline(1, 15)
        hud_text.set_flag(SpriteFlag.RELATIVE_TO_CAMERA, True)
        hud_text.set_flag(SpriteFlag.GHOST, True)
        hud_text.z = 151
        hotbar_texts.append(hud_text)
hud_text: TextSprite = None
# The hotbar shows the first 9 things you own that can be placed.
def redraw_hud():
    global hotbar_items, hud_dirty
    hud_dirty = False
    hotbar_items = []
    for item_id in range(len(item_names)):
        if item_place[item_id] and (inv[item_id] > 0 and len(hotbar_items) < 9):
            hotbar_items.append(item_id)
    hotbar_img.fill(0)
    for slot2 in range(9):
        slot_x = slot2 * 22
        if slot2 < len(hotbar_items) and hotbar_items[slot2] == selected_item:
            # the selected slot: lit up, with a bright double frame
            hotbar_img.fill_rect(slot_x + 1, 1, 20, 22, 11)
            hotbar_img.fill_rect(slot_x + 2, 2, 18, 20, 12)
            hotbar_img.draw_rect(slot_x, 0, 22, 24, 5)
            hotbar_img.draw_rect(slot_x + 1, 1, 20, 22, 4)
        else:
            # bevelled slot: dark inside, light top-left edge, shadow bottom-right
            hotbar_img.fill_rect(slot_x + 1, 2, 20, 20, 15)
            hotbar_img.fill_rect(slot_x + 2, 3, 18, 18, 12)
            hotbar_img.draw_line(slot_x + 2, 3, slot_x + 19, 3, 11)
            hotbar_img.draw_line(slot_x + 2, 3, slot_x + 2, 20, 11)
            hotbar_img.draw_line(slot_x + 2, 20, slot_x + 19, 20, 15)
            hotbar_img.draw_line(slot_x + 19, 4, slot_x + 19, 20, 15)
        if slot2 < len(hotbar_items):
            hotbar_img.draw_transparent_image(item_icons[hotbar_items[slot2]], slot2 * 22 + 3, 4)
            hotbar_texts[slot2].set_text(str(inv[hotbar_items[slot2]]))
        else:
            hotbar_texts[slot2].set_text("")
        # counts sit in the bottom-right corner of the slot
        hotbar_texts[slot2].right = 160 - 99 + slot2 * 22 + 21
        hotbar_texts[slot2].bottom = 236
    show_selected_name()
shown_item = -1
item_label: TextSprite = None
# When you pick a different item, its name pops up above the hotbar for a moment.
def show_selected_name():
    global shown_item, item_label
    if selected_item != shown_item:
        shown_item = selected_item
        if item_label:
            sprites.destroy(item_label)
        if inv[selected_item] > 0:
            item_label = textsprite.create(item_names[selected_item], 0, 5)
            item_label.set_outline(1, 15)
            item_label.set_flag(SpriteFlag.RELATIVE_TO_CAMERA, True)
            item_label.set_flag(SpriteFlag.GHOST, True)
            item_label.set_position(160, 205)
            item_label.z = 152
            item_label.lifespan = 1400
low_hp_beat = False
def on_update_interval_low_hp():
    global low_hp_beat
    if world_gen_done == 1 and player_health and player_health.value > 0 and player_health.value <= 25:
        low_hp_beat = not low_hp_beat
        if low_hp_beat:
            player_health.set_color(2, 15)
            music.play(music.create_sound_effect(WaveShape.SINE, 90, 60, 160, 0, 90, SoundExpressionEffect.NONE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
        else:
            player_health.set_color(7, 2)
    elif player_health and low_hp_beat:
        low_hp_beat = False
        player_health.set_color(7, 2)
game.on_update_interval(450, on_update_interval_low_hp)
def mark_hud_dirty():
    global hud_dirty
    hud_dirty = True
def on_update_hud():
    if world_gen_done == 1 and hud_dirty:
        redraw_hud()
game.on_update(on_update_hud)
def popup(text: str):
    if pickup_messages == 1:
        popup_text = textsprite.create(text, 0, 1)
        popup_text.set_outline(1, 15)
        popup_text.set_position(player1.x, player1.y - 16)
        popup_text.vy = -18
        popup_text.lifespan = 900
        popup_text.z = 160
        popup_text.set_flag(SpriteFlag.GHOST, True)
popup_text: TextSprite = None
def give(item: number, amount: number):
    if amount > 0:
        timer.throttle("pickup", 150, sfx_pickup)
        inv[item] = inv[item] + amount
        popup("+" + str(amount) + " " + item_names[item])
        mark_hud_dirty()

# =====================================================================
#  MENUS
# =====================================================================
def style_menu_look(menu: miniMenu.MenuSprite, title: str, width: number, height: number):
    menu.set_title(title)
    menu.z = 200
    menu.set_flag(SpriteFlag.RELATIVE_TO_CAMERA, True)
    menu.set_menu_style_property(miniMenu.MenuStyleProperty.BORDER, 1)
    menu.set_menu_style_property(miniMenu.MenuStyleProperty.BORDER_COLOR, 13)
    menu.set_menu_style_property(miniMenu.MenuStyleProperty.BACKGROUND_COLOR, 12)
    menu.set_menu_style_property(miniMenu.MenuStyleProperty.SCROLL_INDICATOR_COLOR, 5)
    menu.set_style_property(miniMenu.StyleKind.DEFAULT, miniMenu.StyleProperty.FOREGROUND, 1)
    menu.set_style_property(miniMenu.StyleKind.DEFAULT, miniMenu.StyleProperty.BACKGROUND, 12)
    menu.set_style_property(miniMenu.StyleKind.SELECTED, miniMenu.StyleProperty.FOREGROUND, 15)
    menu.set_style_property(miniMenu.StyleKind.SELECTED, miniMenu.StyleProperty.BACKGROUND, 5)
    menu.set_style_property(miniMenu.StyleKind.TITLE, miniMenu.StyleProperty.FOREGROUND, 5)
    menu.set_style_property(miniMenu.StyleKind.TITLE, miniMenu.StyleProperty.BACKGROUND, 12)
    menu.set_style_property(miniMenu.StyleKind.DEFAULT_AND_SELECTED, miniMenu.StyleProperty.PADDING, 2)
    menu.set_dimensions(width, height)
    menu.x = 160
    menu.y = 120
def style_menu(menu: miniMenu.MenuSprite, title: str, width: number, height: number):
    style_menu_look(menu, title, width, height)
    def on_menu_b(selection7, selectedIndex7):
        close_menus()
    menu.on_button_pressed(controller.B, on_menu_b)
def open_menu_start():
    global inmenu
    inmenu = 1
    sfx_menu()
    sprites.destroy_all_sprites_of_kind(SpriteKind.mini_menu)
# Closes every menu. Movement comes back a moment later so the same key press
# doesn't also make the player jump or open another menu.
def close_menus():
    sprites.destroy_all_sprites_of_kind(SpriteKind.mini_menu)
    def on_after_close():
        global inmenu
        inmenu = 0
    timer.after(150, on_after_close)
# Text boxes and splash screens hide the world for a moment. dialog_open tells the
# background loops to wait until they are closed.
dialog_open = 0
def show_text(dialog_text: str, dialog_layout: DialogLayout):
    global dialog_open
    dialog_open += 1
    game.show_long_text(dialog_text, dialog_layout)
    dialog_open += -1
def show_splash(splash_title: str, splash_sub: str):
    global dialog_open
    dialog_open += 1
    game.splash(splash_title, splash_sub)
    dialog_open += -1
def show_help():
    show_text("PHONE / CONTROLLER\n" + "D-pad: move (up = jump) and aim at the block next to you. Diagonals work, e.g. down + right.\n" + "A: hold to mine, tap to attack\n" + "B: tap to place the chosen block or use a chest, bed, table or furnace\n" + "Hold B: menu (inventory, build, crafting, eat, settings)", DialogLayout.FULL)
    show_text("KEYBOARD + MOUSE\n" + "Move: A / D or arrows    Jump: W or Up\n" + "Mouse: aim    Left click: mine / attack\n" + "Right click: place or use\n" + "1-9: hotbar    Tab: inventory    C: crafting\n" + "F: eat    M: menu    H: help", DialogLayout.FULL)
    show_text("SURVIVAL TIPS\n" + "Keep the orange FOOD bar up: press F to eat meat, mushrooms or carrots.\n" + "HEAT is your body warmth. The tundra is cold, the underworld is hot.\n" + "Make a crafting table (C), then a wood pickaxe. Better pickaxes mine faster and can break harder ore.\n" + "Smelt ore into bars in a furnace. Torches keep the dark away. Sleep in a bed to skip the night.\n" + "Backing walls and windows go BEHIND blocks and furniture. Mine an empty spot to take a wall down.", DialogLayout.FULL)
    show_text("THE UNCHARTED\n" + "A lost expedition came here before you. Find their signs at camps, ruins and dungeons (B to read). Every sign has a different note.\n" + "Four Wardens wait at the end of dungeons: under the jungle and ice temples, deep in the caves, and in the underworld.\n" + "Find the dungeon key, open the big door, then use an idol on the altar. Each Warden drops a core and a power.\n" + "V: map    J: expedition log\n" + "Big worlds: the land carries on from section to section. Sections far from home are more dangerous, but richer.", DialogLayout.FULL)

# ---------------- Build list (B button) ----------------
build_choices: List[number] = []
def open_build_list():
    global myMenu, build_choices
    open_menu_start()
    build_choices = []
    build_entries: List[miniMenu.MenuItem] = []
    for item_id2 in range(len(item_names)):
        if item_place[item_id2] and inv[item_id2] > 0:
            build_choices.append(item_id2)
            build_entries.append(miniMenu.create_menu_item(item_names[item_id2] + " x" + str(inv[item_id2]), item_icons[item_id2]))
    if len(build_choices) == 0:
        build_entries.append(miniMenu.create_menu_item("Nothing to place yet - go mine!"))
    myMenu = miniMenu.create_menu_from_array(build_entries)
    style_menu(myMenu, "Build   A: pick   B: close", 236, 170)
    def on_build_pick(selection2, selectedIndex2):
        global selected_item
        close_menus()
        if selectedIndex2 < len(build_choices):
            selected_item = build_choices[selectedIndex2]
            mark_hud_dirty()
            player1.say_text("tap B or right click to place", 1500)
    myMenu.on_button_pressed(controller.A, on_build_pick)
# B button: tap to place / use, hold for the game menu (works on phones too).
b_down_time = 0
b_valid = False
def on_b_pressed():
    global b_down_time, b_valid
    b_down_time = game.runtime()
    b_valid = inmenu == 0 and world_gen_done == 1
    if map_open:
        close_map()
controller.B.on_event(ControllerButtonEvent.PRESSED, on_b_pressed)
def on_b_released():
    global b_valid
    if b_valid and (inmenu == 0 and game.runtime() - b_down_time < 400):
        place_or_use()
    b_valid = False
controller.B.on_event(ControllerButtonEvent.RELEASED, on_b_released)
def on_update_b_hold():
    global b_valid
    if b_valid and (controller.B.is_pressed() and game.runtime() - b_down_time >= 400):
        b_valid = False
        open_game_menu()
game.on_update(on_update_b_hold)
# Everything in one place, for players without a keyboard.
def open_game_menu():
    global myMenu
    open_menu_start()
    myMenu = miniMenu.create_menu(miniMenu.create_menu_item("Inventory"),
        miniMenu.create_menu_item("Choose block to place"),
        miniMenu.create_menu_item("Crafting"),
        miniMenu.create_menu_item("Eat"),
        miniMenu.create_menu_item("Settings"),
        miniMenu.create_menu_item("Controls and help"),
        miniMenu.create_menu_item("Back to game"),
        miniMenu.create_menu_item("Expedition log"),
        miniMenu.create_menu_item("Save game"),
        miniMenu.create_menu_item("Map"))
    style_menu(myMenu, "Menu   A: pick   B: close", 200, 170)
    def on_game_menu_pick(selection10, selectedIndex10):
        close_menus()
        def on_after_menu():
            if selectedIndex10 == 0:
                open_inventory()
            elif selectedIndex10 == 1:
                open_build_list()
            elif selectedIndex10 == 2:
                open_crafting()
            elif selectedIndex10 == 3:
                eat()
            elif selectedIndex10 == 4:
                open_settings()
            elif selectedIndex10 == 5:
                show_help()
            elif selectedIndex10 == 7:
                open_journal()
            elif selectedIndex10 == 8:
                save_game(True)
            elif selectedIndex10 == 9:
                open_map()
        timer.after(160, on_after_menu)
    myMenu.on_button_pressed(controller.A, on_game_menu_pick)

# ---------------- Inventory (Tab) ----------------
inv_choices: List[number] = []
def open_inventory():
    global myMenu, inv_choices
    open_menu_start()
    inv_choices = []
    inv_entries: List[miniMenu.MenuItem] = []
    inv_entries.append(miniMenu.create_menu_item("Pickaxe: " + ["hands", "wood", "copper", "iron", "gold", "cinder"][pick_tier()] + "   Damage " + str(weapon_damage()) + "   Armor " + str(armor_level())))
    inv_choices.append(-1)
    for item_id3 in range(len(item_names)):
        if inv[item_id3] > 0:
            inv_choices.append(item_id3)
            inv_entries.append(miniMenu.create_menu_item(item_names[item_id3] + " x" + str(inv[item_id3]), item_icons[item_id3]))
    myMenu = miniMenu.create_menu_from_array(inv_entries)
    style_menu(myMenu, "Inventory   A: use/select   B: close", 260, 180)
    def on_inventory_pick(selection4, selectedIndex4):
        global selected_item
        close_menus()
        if selectedIndex4 < len(inv_choices) and inv_choices[selectedIndex4] >= 0:
            if item_place[inv_choices[selectedIndex4]]:
                selected_item = inv_choices[selectedIndex4]
                mark_hud_dirty()
                player1.say_text("tap B or right click to place", 1500)
            elif food_items.index_of(inv_choices[selectedIndex4]) >= 0:
                eat_food(food_items.index_of(inv_choices[selectedIndex4]))
    myMenu.on_button_pressed(controller.A, on_inventory_pick)
def on_tab_pressed():
    if inmenu == 0 and world_gen_done == 1:
        open_inventory()
browserEvents.tab.on_event(browserEvents.KeyEvent.PRESSED, on_tab_pressed)

# ---------------- Crafting (C, or right click a table / furnace) ----------------
def near_tile(tile: Image):
    for near_dy in range(7):
        for near_dx in range(9):
            if obj_is(tiles.get_tile_location(player1.tilemap_location().column - 4 + near_dx, player1.tilemap_location().row - 3 + near_dy), tile):
                return True
    return False
def can_make(recipe: number):
    if inv[recipe_a[recipe]] < recipe_a_count[recipe]:
        return False
    if recipe_b[recipe] >= 0 and inv[recipe_b[recipe]] < recipe_b_count[recipe]:
        return False
    return True
near_table = False
near_furnace = False
# Recipe groups shown in the first crafting menu.
craft_cat_names = ["Stations", "Tools and gear", "Building", "Light", "Smelting", "Food and tonics", "Weapons and armor", "Warden idols"]
craft_cat_icons = [assets.tile("""
    myTile9
    """), assets.image("""
    pickWood
    """), assets.tile("""
    myTile8
    """), assets.tile("""
    torch
    """), assets.image("""
    barCopper
    """), assets.image("""
    itemCookedMeat
    """), assets.image("""
    swordIron
    """), assets.image("""
    idolThorn
    """)]
# which group each recipe is in (same order as the recipes above)
recipe_cat = [0, 3, 3, 2, 1, 0, 0, 0, 2, 2, 2, 2, 2, 2, 4, 4, 4, 1, 1, 1, 1, 1, 1, 5, 5, 5, 3, 3, 2, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 2, 2, 2, 2]
craft_cat = 0
craft_recipe = 0
craft_choices: List[number] = []
craft_amounts: List[number] = []
# Is the station for this recipe close by?
def station_ok(recipe2: number):
    return recipe_station[recipe2] == 0 or (recipe_station[recipe2] == 1 and near_table or recipe_station[recipe2] == 2 and near_furnace)
# How many times you could make this recipe with what you have.
def max_crafts(recipe3: number):
    global craft_max
    craft_max = Math.idiv(inv[recipe_a[recipe3]], recipe_a_count[recipe3])
    if recipe_b[recipe3] >= 0:
        craft_max = Math.min(craft_max, Math.idiv(inv[recipe_b[recipe3]], recipe_b_count[recipe3]))
    # tools and gear: you only ever need one
    if recipe_cat[recipe3] == 1 or recipe_cat[recipe3] == 6:
        craft_max = Math.min(craft_max, 1)
    return craft_max
craft_max = 0
# Step 1: pick a group.
def open_crafting():
    global myMenu, near_table, near_furnace
    open_menu_start()
    near_table = near_tile(assets.tile("""
    myTile9
    """))
    near_furnace = near_tile(assets.tile("""
    furnace
    """))
    cat_entries: List[miniMenu.MenuItem] = []
    for cat_id in range(len(craft_cat_names)):
        cat_ready = 0
        for recipe_id in range(len(recipe_result)):
            if recipe_cat[recipe_id] == cat_id and (station_ok(recipe_id) and max_crafts(recipe_id) > 0):
                cat_ready += 1
        if cat_ready > 0:
            cat_entries.append(miniMenu.create_menu_item(craft_cat_names[cat_id] + "  (" + str(cat_ready) + " ready)", craft_cat_icons[cat_id]))
        else:
            cat_entries.append(miniMenu.create_menu_item(craft_cat_names[cat_id], craft_cat_icons[cat_id]))
    myMenu = miniMenu.create_menu_from_array(cat_entries)
    style_menu(myMenu, "Crafting   A: open   B: close", 236, 130)
    def on_cat_pick(selection11, selectedIndex11):
        global craft_cat
        craft_cat = selectedIndex11
        sprites.destroy_all_sprites_of_kind(SpriteKind.mini_menu)
        sfx_menu_select()
        open_recipe_list()
    myMenu.on_button_pressed(controller.A, on_cat_pick)
# Step 2: the recipes in that group. "> " means you can make it right now.
def open_recipe_list():
    global myMenu, craft_choices
    craft_choices = []
    recipe_entries: List[miniMenu.MenuItem] = []
    for recipe_id2 in range(len(recipe_result)):
        if recipe_cat[recipe_id2] == craft_cat:
            craft_choices.append(recipe_id2)
            craft_label = item_names[recipe_result[recipe_id2]]
            if recipe_amount[recipe_id2] > 1:
                craft_label = str(recipe_amount[recipe_id2]) + " " + craft_label
            craft_label = craft_label + ": " + str(recipe_a_count[recipe_id2]) + " " + item_names[recipe_a[recipe_id2]]
            if recipe_b[recipe_id2] >= 0:
                craft_label = craft_label + ", " + str(recipe_b_count[recipe_id2]) + " " + item_names[recipe_b[recipe_id2]]
            craft_label = craft_label + station_names[recipe_station[recipe_id2]]
            if station_ok(recipe_id2) and max_crafts(recipe_id2) > 0:
                craft_label = "> " + craft_label
            else:
                craft_label = "  " + craft_label
            recipe_entries.append(miniMenu.create_menu_item(craft_label, item_icons[recipe_result[recipe_id2]]))
    myMenu = miniMenu.create_menu_from_array(recipe_entries)
    style_menu_look(myMenu, craft_cat_names[craft_cat] + "   A: make   B: back", 304, 180)
    def on_recipe_back(selection12, selectedIndex12):
        sprites.destroy_all_sprites_of_kind(SpriteKind.mini_menu)
        sfx_menu_back()
        open_crafting()
    myMenu.on_button_pressed(controller.B, on_recipe_back)
    def on_recipe_pick(selection13, selectedIndex13):
        global craft_recipe
        craft_recipe = craft_choices[selectedIndex13]
        if recipe_station[craft_recipe] == 1 and not (near_table):
            sfx_error()
            player1.say_text("I need to stand next to a crafting table", 1500)
        elif recipe_station[craft_recipe] == 2 and not (near_furnace):
            sfx_error()
            player1.say_text("I need to stand next to a furnace", 1500)
        elif max_crafts(craft_recipe) <= 0:
            sfx_error()
            player1.say_text("Not enough materials yet", 1500)
        elif max_crafts(craft_recipe) == 1:
            sprites.destroy_all_sprites_of_kind(SpriteKind.mini_menu)
            do_craft(craft_recipe, 1)
            open_recipe_list()
        else:
            sprites.destroy_all_sprites_of_kind(SpriteKind.mini_menu)
            sfx_menu_select()
            open_amount_menu()
    myMenu.on_button_pressed(controller.A, on_recipe_pick)
# Step 3: how many? (1, 5, 10 or as many as you can afford)
def open_amount_menu():
    global myMenu, craft_amounts
    craft_amounts = []
    amount_entries: List[miniMenu.MenuItem] = []
    for amount_option in [1, 5, 10]:
        if amount_option < max_crafts(craft_recipe):
            craft_amounts.append(amount_option)
            amount_entries.append(miniMenu.create_menu_item("Make " + str(amount_option * recipe_amount[craft_recipe]) + " " + item_names[recipe_result[craft_recipe]], item_icons[recipe_result[craft_recipe]]))
    craft_amounts.append(max_crafts(craft_recipe))
    amount_entries.append(miniMenu.create_menu_item("Make all I can: " + str(max_crafts(craft_recipe) * recipe_amount[craft_recipe]) + " " + item_names[recipe_result[craft_recipe]], item_icons[recipe_result[craft_recipe]]))
    myMenu = miniMenu.create_menu_from_array(amount_entries)
    style_menu_look(myMenu, "How many?   A: make   B: back", 236, 110)
    def on_amount_back(selection14, selectedIndex14):
        sprites.destroy_all_sprites_of_kind(SpriteKind.mini_menu)
        sfx_menu_back()
        open_recipe_list()
    myMenu.on_button_pressed(controller.B, on_amount_back)
    def on_amount_pick(selection15, selectedIndex15):
        sprites.destroy_all_sprites_of_kind(SpriteKind.mini_menu)
        do_craft(craft_recipe, craft_amounts[selectedIndex15])
        open_recipe_list()
    myMenu.on_button_pressed(controller.A, on_amount_pick)
# Uses up the materials and gives you the result `times` times.
def do_craft(recipe4: number, times: number):
    times = Math.min(times, max_crafts(recipe4))
    if times > 0:
        inv[recipe_a[recipe4]] = inv[recipe_a[recipe4]] - recipe_a_count[recipe4] * times
        if recipe_b[recipe4] >= 0:
            inv[recipe_b[recipe4]] = inv[recipe_b[recipe4]] - recipe_b_count[recipe4] * times
        give(recipe_result[recipe4], recipe_amount[recipe4] * times)
        crafted[recipe_result[recipe4]] = 1
        sfx_craft()
craft_label = ""
def on_c_key_pressed():
    if inmenu == 0 and world_gen_done == 1:
        open_crafting()
browserEvents.C.on_event(browserEvents.KeyEvent.PRESSED, on_c_key_pressed)

# ---------------- Chest (all chests share one storage) ----------------
chest_choices: List[number] = []
def open_chest():
    global myMenu, chest_choices
    open_menu_start()
    chest_choices = [-1, -2]
    chest_entries: List[miniMenu.MenuItem] = []
    chest_entries.append(miniMenu.create_menu_item("Put everything in"))
    chest_entries.append(miniMenu.create_menu_item("Take everything out"))
    for item_id4 in range(len(item_names)):
        if chest_inv[item_id4] > 0:
            chest_choices.append(item_id4)
            chest_entries.append(miniMenu.create_menu_item("Take " + item_names[item_id4] + " x" + str(chest_inv[item_id4]), item_icons[item_id4]))
    myMenu = miniMenu.create_menu_from_array(chest_entries)
    style_menu(myMenu, "Chest (all chests share it)", 260, 180)
    def on_chest_pick(selection8, selectedIndex8):
        close_menus()
        for item_id5 in range(len(item_names)):
            # tools and the coat stay with you
            if not (is_gear(item_id5)):
                if chest_choices[selectedIndex8] == -1:
                    chest_inv[item_id5] = chest_inv[item_id5] + inv[item_id5]
                    inv[item_id5] = 0
                elif chest_choices[selectedIndex8] == -2 or chest_choices[selectedIndex8] == item_id5:
                    inv[item_id5] = inv[item_id5] + chest_inv[item_id5]
                    chest_inv[item_id5] = 0
        mark_hud_dirty()
    myMenu.on_button_pressed(controller.A, on_chest_pick)

# ---------------- Bed ----------------
def use_bed(bed_loc: tiles.Location):
    global has_bed, bed_world, bed_col, bed_row, time_of_day
    has_bed = True
    bed_world = world
    bed_col = bed_loc.column
    bed_row = bed_loc.row
    if is_night():
        play_jingle(17)
        color.start_fade(color.original_palette, color.black, 600)
        pause(700)
        time_of_day = 0
        color.start_fade(color.black, color.original_palette, 600)
        player1.say_text("Good morning! Respawn point set.", 2000)
        save_game(False)
    else:
        player1.say_text("Respawn point set. You can only sleep at night.", 2000)

# ---------------- Settings ----------------
def open_settings():
    global myMenu
    open_menu_start()
    myMenu = miniMenu.create_menu_from_array([miniMenu.create_menu_item("Lighting: " + lighting_names[lighting_mode]),
        miniMenu.create_menu_item("Day length: " + str(day_minutes_options[day_option]) + " min"),
        miniMenu.create_menu_item("Difficulty: " + difficulty_names[difficulty]),
        miniMenu.create_menu_item("Temperature: " + on_off_names[temperature_on]),
        miniMenu.create_menu_item("Aim with: " + ["Mouse + buttons", "Buttons only"][aim_with_keys]),
        miniMenu.create_menu_item("Show FPS: " + on_off_names[show_fps]),
        miniMenu.create_menu_item("Volume: " + volume_names[sound_level]),
        miniMenu.create_menu_item("Music: " + on_off_names[music_on]),
        miniMenu.create_menu_item("Music volume: " + music_level_names[music_level]),
        miniMenu.create_menu_item("Pickup messages: " + on_off_names[pickup_messages]),
        miniMenu.create_menu_item("Effects and performance..."),
        miniMenu.create_menu_item("Controls and help"),
        miniMenu.create_menu_item("Back to game")])
    style_menu(myMenu, "Settings   A: change   B: close", 236, 180)
    def on_settings_pick(selection3, selectedIndex3):
        global lighting_mode, day_option, difficulty, temperature_on, aim_with_keys, show_fps, sound_level, pickup_messages, music_on, music_level
        close_menus()
        if selectedIndex3 == 0:
            lighting_mode = (lighting_mode + 2) % 3
        elif selectedIndex3 == 1:
            day_option = (day_option + 1) % 3
        elif selectedIndex3 == 2:
            difficulty = (difficulty + 1) % 4
        elif selectedIndex3 == 3:
            temperature_on = 1 - temperature_on
        elif selectedIndex3 == 4:
            aim_with_keys = 1 - aim_with_keys
        elif selectedIndex3 == 5:
            show_fps = 1 - show_fps
        elif selectedIndex3 == 6:
            sound_level = (sound_level + 1) % 4
        elif selectedIndex3 == 7:
            music_on = 1 - music_on
        elif selectedIndex3 == 8:
            music_level = (music_level + 1) % 3
            stop_music()
        elif selectedIndex3 == 9:
            pickup_messages = 1 - pickup_messages
        elif selectedIndex3 == 10:
            timer.after(200, open_effects_settings)
        elif selectedIndex3 == 11:
            show_help()
        if selectedIndex3 <= 9:
            save_settings()
            apply_settings()
            def on_after_reopen():
                if inmenu == 0:
                    open_settings()
            timer.after(200, on_after_reopen)
    myMenu.on_button_pressed(controller.A, on_settings_pick)
def on_settings_key():
    if inmenu == 0 and world_gen_done == 1:
        open_game_menu()
controller.menu.on_event(ControllerButtonEvent.PRESSED, on_settings_key)
browserEvents.M.on_event(browserEvents.KeyEvent.PRESSED, on_settings_key)
def on_h_key_pressed():
    global inmenu
    if world_gen_done == 1 and inmenu == 0:
        inmenu = 1
        show_help()
        close_menus()
browserEvents.H.on_event(browserEvents.KeyEvent.PRESSED, on_h_key_pressed)
# Hotbar keys 1-9
def pick_hotbar(slot3: number):
    global selected_item
    if world_gen_done == 1 and inmenu == 0 and slot3 < len(hotbar_items):
        selected_item = hotbar_items[slot3]
        mark_hud_dirty()
def on_key1():
    pick_hotbar(0)
browserEvents.one.on_event(browserEvents.KeyEvent.PRESSED, on_key1)
def on_key2():
    pick_hotbar(1)
browserEvents.two.on_event(browserEvents.KeyEvent.PRESSED, on_key2)
def on_key3():
    pick_hotbar(2)
browserEvents.three.on_event(browserEvents.KeyEvent.PRESSED, on_key3)
def on_key4():
    pick_hotbar(3)
browserEvents.four.on_event(browserEvents.KeyEvent.PRESSED, on_key4)
def on_key5():
    pick_hotbar(4)
browserEvents.five.on_event(browserEvents.KeyEvent.PRESSED, on_key5)
def on_key6():
    pick_hotbar(5)
browserEvents.six.on_event(browserEvents.KeyEvent.PRESSED, on_key6)
def on_key7():
    pick_hotbar(6)
browserEvents.seven.on_event(browserEvents.KeyEvent.PRESSED, on_key7)
def on_key8():
    pick_hotbar(7)
browserEvents.eight.on_event(browserEvents.KeyEvent.PRESSED, on_key8)
def on_key9():
    pick_hotbar(8)
browserEvents.nine.on_event(browserEvents.KeyEvent.PRESSED, on_key9)

# ---------------- Eating (F) ----------------
food_items = [I_COOKED, I_STEW, I_MEAT, I_CARROT, I_MUSHROOM, I_TONIC]
food_hunger = [55, 45, 30, 20, 15, 0]
food_heal = [15, 20, 8, 5, 5, 45]
# F eats the best food you have. Tonics are drunk when you are hurt and have no food that helps.
def eat():
    global food_pick
    food_pick = -1
    if player_health.value <= 50 and inv[I_TONIC] > 0:
        food_pick = 5
    elif hunger_bar.value < 100:
        for food_i in range(5):
            if food_pick < 0 and inv[food_items[food_i]] > 0:
                food_pick = food_i
    if food_pick >= 0:
        eat_food(food_pick)
    elif hunger_bar.value >= 100:
        player1.say_text("I'm full", 1000)
    else:
        player1.say_text("no food", 1000)
food_pick = 0
def eat_food(food_index: number):
    if inv[food_items[food_index]] > 0:
        inv[food_items[food_index]] = inv[food_items[food_index]] - 1
        hunger_bar.value += food_hunger[food_index]
        player_health.value += food_heal[food_index]
        player1.start_effect(effects.hearts, 300)
        sfx_eat()
        mark_hud_dirty()
def on_f_key_pressed():
    if world_gen_done == 1 and inmenu == 0:
        eat()
browserEvents.F.on_event(browserEvents.KeyEvent.PRESSED, on_f_key_pressed)

# =====================================================================
#  ORIGINAL TERRA UNCHARTED GENERATION AND WEATHER
# =====================================================================
cave_seed_col = 0
def make_trees(num: number):
    statusbar.value += load_p
    pause(100)
    for value8 in tiles.get_tiles_by_type(assets.tile("""
    myTile15
    """)):
        if tiles.tile_at_location_equals(value8.get_neighboring_location(CollisionDirection.TOP),
            assets.tile("""
    transparency16
    """)):
            if wchance(wrand(45, 75)):
                tiles.set_tile_at(value8.get_neighboring_location(CollisionDirection.TOP),
                    assets.tile("""
    myTile10
    """))
    for value9 in tiles.get_tiles_by_type(assets.tile("""
    myTile10
    """)):
        if tiles.tile_at_location_equals(value9.get_neighboring_location(CollisionDirection.TOP),
            assets.tile("""
    transparency16
    """)):
            tiles.set_tile_at(value9.get_neighboring_location(CollisionDirection.TOP),
                assets.tile("""
    myTile11
    """))
    for index in range(2):
        for index2 in range(wrand(1, 4)):
            for value10 in tiles.get_tiles_by_type(assets.tile("""
    myTile11
    """)):
                if tiles.tile_at_location_equals(value10.get_neighboring_location(CollisionDirection.TOP),
                    assets.tile("""
    transparency16
    """)):
                    if wchance(50):
                        tiles.set_tile_at(value10.get_neighboring_location(CollisionDirection.TOP),
                            assets.tile("""
    myTile11
    """))
                    elif wchance(50):
                        tiles.set_tile_at(value10.get_neighboring_location(CollisionDirection.TOP),
                            assets.tile("""
    myTile91
    """))
    for value11 in tiles.get_tiles_by_type(assets.tile("""
    myTile11
    """)):
        if tiles.tile_at_location_equals(value11.get_neighboring_location(CollisionDirection.TOP),
            assets.tile("""
    transparency16
    """)):
            tiles.set_tile_at(value11.get_neighboring_location(CollisionDirection.TOP),
                assets.tile("""
    myTile12
    """))
    for value112 in tiles.get_tiles_by_type(assets.tile("""
    myTile91
    """)):
        if tiles.tile_at_location_equals(value112.get_neighboring_location(CollisionDirection.TOP),
            assets.tile("""
    transparency16
    """)):
            tiles.set_tile_at(value112.get_neighboring_location(CollisionDirection.TOP),
                assets.tile("""
    myTile12
    """))
    for value12 in tiles.get_tiles_by_type(assets.tile("""
    myTile12
    """)):
        if tiles.tile_at_location_equals(value12.get_neighboring_location(CollisionDirection.RIGHT),
            assets.tile("""
    transparency16
    """)):
            tiles.set_tile_at(value12.get_neighboring_location(CollisionDirection.RIGHT),
                assets.tile("""
    myTile20
    """))
        if tiles.tile_at_location_equals(value12.get_neighboring_location(CollisionDirection.LEFT),
            assets.tile("""
    transparency16
    """)):
            tiles.set_tile_at(value12.get_neighboring_location(CollisionDirection.LEFT),
                assets.tile("""
    myTile49
    """))
    for value82 in tiles.get_tiles_by_type(assets.tile("""
    myTile65
    """)):
        if tiles.tile_at_location_equals(value82.get_neighboring_location(CollisionDirection.TOP),
            assets.tile("""
    transparency16
    """)):
            if wchance(wrand(30, 75)):
                tiles.set_tile_at(value82.get_neighboring_location(CollisionDirection.TOP),
                    assets.tile("""
    myTile70
    """))
    for value83 in tiles.get_tiles_by_type(assets.tile("""
    myTile70
    """)):
        if tiles.tile_at_location_equals(value83.get_neighboring_location(CollisionDirection.TOP),
            assets.tile("""
    transparency16
    """)):
            tiles.set_tile_at(value83.get_neighboring_location(CollisionDirection.TOP),
                assets.tile("""
    myTile79
    """))
    for index3 in range(2):
        for index4 in range(wrand(1, 4)):
            for value102 in tiles.get_tiles_by_type(assets.tile("""
    myTile79
    """)):
                if tiles.tile_at_location_equals(value102.get_neighboring_location(CollisionDirection.TOP),
                    assets.tile("""
    transparency16
    """)):
                    if wchance(50):
                        tiles.set_tile_at(value102.get_neighboring_location(CollisionDirection.TOP),
                            assets.tile("""
    myTile80
    """))
            for value103 in tiles.get_tiles_by_type(assets.tile("""
    myTile80
    """)):
                if tiles.tile_at_location_equals(value103.get_neighboring_location(CollisionDirection.TOP),
                    assets.tile("""
    transparency16
    """)):
                    if wchance(50):
                        tiles.set_tile_at(value103.get_neighboring_location(CollisionDirection.TOP),
                            assets.tile("""
    myTile79
    """))
    for value113 in tiles.get_tiles_by_type(assets.tile("""
    myTile80
    """)):
        if tiles.tile_at_location_equals(value113.get_neighboring_location(CollisionDirection.RIGHT),
            assets.tile("""
    transparency16
    """)):
            tiles.set_tile_at(value113.get_neighboring_location(CollisionDirection.RIGHT),
                assets.tile("""
    myTile78
    """))
    for value114 in tiles.get_tiles_by_type(assets.tile("""
    myTile80
    """)):
        if tiles.tile_at_location_equals(value114.get_neighboring_location(CollisionDirection.LEFT),
            assets.tile("""
    transparency16
    """)):
            tiles.set_tile_at(value114.get_neighboring_location(CollisionDirection.LEFT),
                assets.tile("""
    myTile77
    """))
    for value115 in tiles.get_tiles_by_type(assets.tile("""
    myTile74
    """)):
        if tiles.tile_at_location_equals(value115.get_neighboring_location(CollisionDirection.TOP),
            assets.tile("""
    transparency16
    """)):
            tiles.set_tile_at(value115.get_neighboring_location(CollisionDirection.TOP),
                assets.tile("""
    myTile80
    """))
    for value116 in tiles.get_tiles_by_type(assets.tile("""
    myTile79
    """)):
        if tiles.tile_at_location_equals(value116.get_neighboring_location(CollisionDirection.TOP),
            assets.tile("""
    transparency16
    """)):
            tiles.set_tile_at(value116.get_neighboring_location(CollisionDirection.TOP),
                assets.tile("""
    myTile80
    """))
    for value117 in tiles.get_tiles_by_type(assets.tile("""
    myTile80
    """)):
        if tiles.tile_at_location_equals(value117.get_neighboring_location(CollisionDirection.TOP),
            assets.tile("""
    transparency16
    """)):
            tiles.set_tile_at(value117.get_neighboring_location(CollisionDirection.TOP),
                assets.tile("""
    myTile80
    """))
    for value118 in tiles.get_tiles_by_type(assets.tile("""
    myTile80
    """)):
        if tiles.tile_at_location_equals(value118.get_neighboring_location(CollisionDirection.TOP),
            assets.tile("""
    transparency16
    """)):
            tiles.set_tile_at(value118.get_neighboring_location(CollisionDirection.TOP),
                assets.tile("""
    myTile81
    """))
    for value119 in tiles.get_tiles_by_type(assets.tile("""
    myTile81
    """)):
        if tiles.tile_at_location_equals(value119.get_neighboring_location(CollisionDirection.RIGHT),
            assets.tile("""
    transparency16
    """)):
            tiles.set_tile_at(value119.get_neighboring_location(CollisionDirection.RIGHT),
                assets.tile("""
    myTile83
    """))
    for value1110 in tiles.get_tiles_by_type(assets.tile("""
    myTile81
    """)):
        if tiles.tile_at_location_equals(value1110.get_neighboring_location(CollisionDirection.LEFT),
            assets.tile("""
    transparency16
    """)):
            tiles.set_tile_at(value1110.get_neighboring_location(CollisionDirection.LEFT),
                assets.tile("""
    myTile82
    """))
    for value84 in tiles.get_tiles_by_type(assets.tile("""
    myTile60
    """)):
        if tiles.tile_at_location_equals(value84.get_neighboring_location(CollisionDirection.TOP),
            assets.tile("""
    transparency16
    """)):
            if wchance(wrand(40, 75)):
                tiles.set_tile_at(value84.get_neighboring_location(CollisionDirection.TOP),
                    assets.tile("""
    myTile86
    """))
    for value92 in tiles.get_tiles_by_type(assets.tile("""
    myTile86
    """)):
        if tiles.tile_at_location_equals(value92.get_neighboring_location(CollisionDirection.TOP),
            assets.tile("""
    transparency16
    """)):
            tiles.set_tile_at(value92.get_neighboring_location(CollisionDirection.TOP),
                assets.tile("""
    myTile87
    """))
    for index5 in range(3):
        for index6 in range(wrand(1, 4)):
            for value104 in tiles.get_tiles_by_type(assets.tile("""
    myTile87
    """)):
                if tiles.tile_at_location_equals(value104.get_neighboring_location(CollisionDirection.TOP),
                    assets.tile("""
    transparency16
    """)):
                    if wchance(50):
                        tiles.set_tile_at(value104.get_neighboring_location(CollisionDirection.TOP),
                            assets.tile("""
    myTile87
    """))
    for value1111 in tiles.get_tiles_by_type(assets.tile("""
    myTile87
    """)):
        if tiles.tile_at_location_equals(value1111.get_neighboring_location(CollisionDirection.TOP),
            assets.tile("""
    transparency16
    """)):
            tiles.set_tile_at(value1111.get_neighboring_location(CollisionDirection.TOP),
                assets.tile("""
    myTile95
    """))
    for value122 in tiles.get_tiles_by_type(assets.tile("""
    myTile95
    """)):
        if tiles.tile_at_location_equals(value122.get_neighboring_location(CollisionDirection.RIGHT),
            assets.tile("""
    transparency16
    """)):
            tiles.set_tile_at(value122.get_neighboring_location(CollisionDirection.RIGHT),
                assets.tile("""
    myTile94
    """))
        if tiles.tile_at_location_equals(value122.get_neighboring_location(CollisionDirection.LEFT),
            assets.tile("""
    transparency16
    """)):
            tiles.set_tile_at(value122.get_neighboring_location(CollisionDirection.LEFT),
                assets.tile("""
    myTile96
    """))
    for value85 in tiles.get_tiles_by_type(assets.tile("""
    myTile65
    """)):
        if tiles.tile_at_location_equals(value85.get_neighboring_location(CollisionDirection.TOP),
            assets.tile("""
    transparency16
    """)):
            if wchance(wrand(45, 80)):
                tiles.set_tile_at(value85.get_neighboring_location(CollisionDirection.TOP),
                    assets.tile("""
    myTile67
    """))
    for index7 in range(3):
        for index8 in range(wrand(1, 4)):
            for value105 in tiles.get_tiles_by_type(assets.tile("""
    myTile67
    """)):
                if tiles.tile_at_location_equals(value105.get_neighboring_location(CollisionDirection.TOP),
                    assets.tile("""
    transparency16
    """)):
                    if wchance(50):
                        tiles.set_tile_at(value105.get_neighboring_location(CollisionDirection.TOP),
                            assets.tile("""
    myTile69
    """))
            for value106 in tiles.get_tiles_by_type(assets.tile("""
    myTile69
    """)):
                if tiles.tile_at_location_equals(value106.get_neighboring_location(CollisionDirection.TOP),
                    assets.tile("""
    transparency16
    """)):
                    if wchance(50):
                        tiles.set_tile_at(value106.get_neighboring_location(CollisionDirection.TOP),
                            assets.tile("""
    myTile67
    """))
    for value1112 in tiles.get_tiles_by_type(assets.tile("""
    myTile67
    """)):
        if tiles.tile_at_location_equals(value1112.get_neighboring_location(CollisionDirection.TOP),
            assets.tile("""
    transparency16
    """)):
            tiles.set_tile_at(value1112.get_neighboring_location(CollisionDirection.TOP),
                assets.tile("""
    myTile68
    """))
    for value1113 in tiles.get_tiles_by_type(assets.tile("""
    myTile69
    """)):
        if tiles.tile_at_location_equals(value1113.get_neighboring_location(CollisionDirection.TOP),
            assets.tile("""
    transparency16
    """)):
            tiles.set_tile_at(value1113.get_neighboring_location(CollisionDirection.TOP),
                assets.tile("""
    myTile68
    """))
    for value832 in tiles.get_tiles_by_type(assets.tile("""
    myTile15
    """)):
        if tiles.tile_at_location_equals(value832.get_neighboring_location(CollisionDirection.TOP),
            assets.tile("""
    transparency16
    """)):
            if wchance(25):
                tiles.set_tile_at(value832.get_neighboring_location(CollisionDirection.TOP),
                    assets.tile("""
    myTile26
    """))
            elif wchance(25):
                tiles.set_tile_at(value832.get_neighboring_location(CollisionDirection.TOP),
                    assets.tile("""
    myTile28
    """))
            elif wchance(25):
                tiles.set_tile_at(value832.get_neighboring_location(CollisionDirection.TOP),
                    assets.tile("""
    myTile46
    """))
            elif wchance(25):
                tiles.set_tile_at(value832.get_neighboring_location(CollisionDirection.TOP),
                    assets.tile("""
    myTile92
    """))
    for value833 in tiles.get_tiles_by_type(assets.tile("""
    myTile65
    """)):
        if tiles.tile_at_location_equals(value833.get_neighboring_location(CollisionDirection.TOP),
            assets.tile("""
    transparency16
    """)):
            if wchance(25):
                tiles.set_tile_at(value833.get_neighboring_location(CollisionDirection.TOP),
                    assets.tile("""
    myTile2
    """))
            elif wchance(25):
                tiles.set_tile_at(value833.get_neighboring_location(CollisionDirection.TOP),
                    assets.tile("""
    myTile66
    """))
            elif wchance(25):
                tiles.set_tile_at(value833.get_neighboring_location(CollisionDirection.TOP),
                    assets.tile("""
    myTile71
    """))
            elif wchance(25):
                tiles.set_tile_at(value833.get_neighboring_location(CollisionDirection.TOP),
                    assets.tile("""
    myTile46
    """))
            elif wchance(25):
                tiles.set_tile_at(value833.get_neighboring_location(CollisionDirection.TOP),
                    assets.tile("""
    myTile84
    """))

def make_sticks():
    statusbar.value += load_p
    pause(100)
    for value8222 in tiles.get_tiles_by_type(assets.tile("""
    myTile15
    """)):
        if tiles.tile_at_location_equals(value8222.get_neighboring_location(CollisionDirection.TOP),
            assets.tile("""
    transparency16
    """)):
            if wchance(20):
                tiles.set_tile_at(value8222.get_neighboring_location(CollisionDirection.TOP),
                    assets.tile("""
    myTile19
    """))

def make_underworld_deco():
    statusbar.value += load_p
    pause(50)
    for value6323 in tiles.get_tiles_by_type(assets.tile("""
    myTile6
    """)):
        if wchance(10):
            tiles.set_tile_at(value6323.get_neighboring_location(CollisionDirection.TOP),
                assets.tile("""
    myTile42
    """))
        elif wchance(10):
            tiles.set_tile_at(value6323.get_neighboring_location(CollisionDirection.TOP),
                assets.tile("""
    myTile39
    """))
        elif wchance(10):
            tiles.set_tile_at(value6323.get_neighboring_location(CollisionDirection.TOP),
                assets.tile("""
    myTile52
    """))
        elif wchance(10):
            tiles.set_tile_at(value6323.get_neighboring_location(CollisionDirection.TOP),
                assets.tile("""
    myTile33
    """))
    for value822 in tiles.get_tiles_by_type(assets.tile("""
    myTile6
    """)):
        if tiles.tile_at_location_equals(value822.get_neighboring_location(CollisionDirection.TOP),
            assets.tile("""
    transparency16
    """)):
            if wchance(wrand(35, 75)):
                tiles.set_tile_at(value822.get_neighboring_location(CollisionDirection.TOP),
                    assets.tile("""
    myTile43
    """))
    for value922 in tiles.get_tiles_by_type(assets.tile("""
    myTile43
    """)):
        if tiles.tile_at_location_equals(value922.get_neighboring_location(CollisionDirection.TOP),
            assets.tile("""
    transparency16
    """)):
            tiles.set_tile_at(value922.get_neighboring_location(CollisionDirection.TOP),
                assets.tile("""
    myTile41
    """))
    for index17 in range(2):
        for index18 in range(wrand(1, 4)):
            for value1022 in tiles.get_tiles_by_type(assets.tile("""
    myTile41
    """)):
                if tiles.tile_at_location_equals(value1022.get_neighboring_location(CollisionDirection.TOP),
                    assets.tile("""
    transparency16
    """)):
                    if wchance(50):
                        tiles.set_tile_at(value1022.get_neighboring_location(CollisionDirection.TOP),
                            assets.tile("""
    myTile45
    """))
            for value1032 in tiles.get_tiles_by_type(assets.tile("""
    myTile45
    """)):
                if tiles.tile_at_location_equals(value1032.get_neighboring_location(CollisionDirection.TOP),
                    assets.tile("""
    transparency16
    """)):
                    if wchance(50):
                        tiles.set_tile_at(value1032.get_neighboring_location(CollisionDirection.TOP),
                            assets.tile("""
    myTile41
    """))
    for value1122 in tiles.get_tiles_by_type(assets.tile("""
    myTile41
    """)):
        if tiles.tile_at_location_equals(value1122.get_neighboring_location(CollisionDirection.TOP),
            assets.tile("""
    transparency16
    """)):
            tiles.set_tile_at(value1122.get_neighboring_location(CollisionDirection.TOP),
                assets.tile("""
    myTile47
    """))
    for value1133 in tiles.get_tiles_by_type(assets.tile("""
    myTile45
    """)):
        if tiles.tile_at_location_equals(value1133.get_neighboring_location(CollisionDirection.TOP),
            assets.tile("""
    transparency16
    """)):
            tiles.set_tile_at(value1133.get_neighboring_location(CollisionDirection.TOP),
                assets.tile("""
    myTile47
    """))
def on_update_interval():
    global storm, storm_size
    if Math.percent_chance(storm_chance) and world_gen_done == 1:
        if storm == 0:
            color.darken.start_screen_effect(500)
            storm = 1
            storm_size = randint(100, 350)
            
            def on_after9():
                global storm
                color.start_fade_from_current(color.original_palette, 500)
                storm = 0
            timer.after(storm_size * 1000, on_after9)
            
game.on_update_interval(240000, on_update_interval)

def on_update_interval2():
    if world_gen_done == 1:
        if player1.y <= 2000:
            for value14 in tiles.get_tiles_by_type(assets.tile("""
    myTile32
    """)):
                if tiles.tile_at_location_equals(value14.get_neighboring_location(CollisionDirection.TOP),
                    assets.tile("""
    transparency16
    """)):
                    tiles.set_tile_at(value14.get_neighboring_location(CollisionDirection.TOP).get_neighboring_location(CollisionDirection.BOTTOM),
                        assets.tile("""
    transparency16
    """))
game.on_update_interval(2000, on_update_interval2)

def on_update_interval3():
    global rain_
    if world_gen_done == 1 and (storm == 1 and player1.y <= 1500):
        rain_ = sprites.create(rain_images._pick_random(), SpriteKind.rain)
        rain_.set_position(player1.x + randint(-160, 160), 700)
        rain_.set_velocity(0, 250)
        rain_.lifespan = 4000
        if Math.percent_chance(randint(0.1, 0.5)):
            color.start_fade_from_current(color.gray_scale, randint(60, 100))
            music.play(music.melody_playable(music.big_crash),
                music.PlaybackMode.IN_BACKGROUND)
            lightning_flash()
            
            def on_after10():
                color.start_fade_from_current(color.original_palette, randint(200, 280))
                
                def on_after11():
                    color.darken.start_screen_effect(500)
                timer.after(140, on_after11)
                
            timer.after(randint(200, 280), on_after10)
            
game.on_update_interval(50, on_update_interval3)
def on_update_interval4():
    if world_gen_done == 1 and inmenu == 0:
        root_c0 = player1.tilemap_location().column
        root_r0 = player1.tilemap_location().row
        for root_dy in range(-12, 13):
            for root_dx in range(-20, 21):
                root_c = root_c0 + root_dx
                root_r = root_r0 + root_dy
                if root_c >= 1 and root_c <= 253 and root_r >= 1 and root_r <= 125:
                    root_spot = tiles.get_tile_location(root_c, root_r)
                    if tile_is(root_spot, assets.tile("""
    myTile4
    """)):
                        if Math.percent_chance(25):
                            tiles.set_tile_at(root_spot, assets.tile("""
    myTile29
    """))
                    elif tile_is(root_spot, assets.tile("""
    myTile29
    """)):
                        if Math.percent_chance(25):
                            tiles.set_tile_at(root_spot, assets.tile("""
    myTile31
    """))
                    elif tile_is(root_spot, assets.tile("""
    myTile31
    """)):
                        if Math.percent_chance(15) and tile_is(root_spot.get_neighboring_location(CollisionDirection.BOTTOM), assets.tile("""
    transparency16
    """)):
                            tiles.set_tile_at(root_spot.get_neighboring_location(CollisionDirection.BOTTOM), assets.tile("""
    myTile32
    """))
                    elif (tile_is(root_spot, assets.tile("""
    myTile1
    """)) or tile_is(root_spot, assets.tile("""
    myTile64
    """))) and root_r < sky_row[root_c] + 12:
                        if Math.percent_chance(6) and tile_is(root_spot.get_neighboring_location(CollisionDirection.BOTTOM), assets.tile("""
    transparency16
    """)):
                            tiles.set_tile_at(root_spot.get_neighboring_location(CollisionDirection.BOTTOM), assets.tile("""
    myTile4
    """))
game.on_update_interval(20000, on_update_interval4)

# =====================================================================
#  WORLD GENERATION
# =====================================================================
noise_list: List[number] = []
noise_a = 0
noise_b = 0
noise_t = 0
biome_map: List[number] = []
heights: List[number] = []
hills: List[number] = []
bumps: List[number] = []
detail: List[number] = []
rough_list: List[number] = []
dirt_depth: List[number] = []
layer1: List[number] = []
layer2: List[number] = []
layer3: List[number] = []
uw_floor: List[number] = []
rocky: List[number] = []
seam_height = 0
seam_biome = -1
first_right_height = 0
first_right_biome = -1
# Splits the map into biome strips (0 plains, 1 jungle, 2 tundra). Strips never
# repeat side by side, and in sectional worlds they continue across the edges.
def pick_biomes():
    global biome_map, biome_count, biome_now, biome_end, spawn_col, first_strips, force_part, force_part2, must_have, must_have2
    biome_count = [5, 3, 2][biome_size]
    force_part = -1
    force_part2 = -1
    must_have = -1
    must_have2 = -1
    if secworld == 0:
        biome_count = Math.max(3, biome_count)
        # random strips (never the same twice in a row), plains in the middle
        first_strips = []
        for strip_i in range(biome_count):
            if strip_i == Math.idiv(biome_count, 2):
                first_strips.append(0)
            elif strip_i == 0:
                first_strips.append(wrand(0, 2))
            else:
                first_strips.append((first_strips[strip_i - 1] + wrand(1, 2)) % 3)
        # make sure jungle and tundra are both there: replace a strip whose biome shows up more than once
        for need_biome in [1, 2]:
            if first_strips.index_of(need_biome) < 0:
                spare_parts: List[number] = []
                for spare_i in range(biome_count):
                    if spare_i != Math.idiv(biome_count, 2) and strip_count(first_strips[spare_i]) > 1:
                        spare_parts.append(spare_i)
                if len(spare_parts) > 0:
                    first_strips[spare_parts[wrand(0, len(spare_parts) - 1)]] = need_biome
    else:
        if world == jungle_home:
            must_have = 1
        if world == tundra_home:
            must_have2 = 2
        if must_have >= 0 or must_have2 >= 0:
            biome_count = Math.max(3, biome_count)
            # a random strip that is free to change (not the spawn plains, not a strip that joins a neighbour)
            force_part = free_part(biome_count)
            force_part2 = free_part(biome_count)
            if force_part2 == force_part:
                force_part2 = (force_part + 1) % biome_count
    biome_map = []
    biome_now = wrand(0, 2)
    if secworld == 1 and world == secnum - 1 and first_right_biome >= 0:
        biome_now = first_right_biome
    biome_end = 0
    for biome_part in range(biome_count):
        if biome_part == biome_count - 1:
            biome_end = 255
            if secworld == 1 and seam_biome >= 0:
                biome_now = seam_biome
        else:
            biome_end = Math.min(254, Math.round((biome_part + 1) * 255 / biome_count) + wrand(-15, 15))
        # the first section always has plains in the middle, so you start somewhere mild
        if secworld == 0:
            biome_now = first_strips[biome_part]
        elif world == 0 and biome_part == Math.idiv(biome_count, 2):
            biome_now = 0
        if biome_part == force_part and must_have >= 0:
            biome_now = must_have
        if biome_part == force_part2 and must_have2 >= 0:
            biome_now = must_have2
        if world == 0 and biome_now == 0 and spawn_col == 127:
            spawn_col = Math.round((len(biome_map) + biome_end) / 2)
        while len(biome_map) < biome_end:
            biome_map.append(biome_now)
        biome_now = (biome_now + wrand(1, 2)) % 3
biome_count = 3
first_strips: List[number] = []
force_part = -1
force_part2 = -1
must_have = -1
must_have2 = -1
jungle_home = 0
tundra_home = 0
# A strip in this section that can be changed freely: not the middle plains of section 1,
# not the last strip (it joins the next section) and not the first strip of the last section.
def free_part(part_count: number):
    global free_pick
    free_pick = -1
    for free_try in range(20):
        if free_pick < 0:
            free_try_part = wrand(0, part_count - 1)
            if not (world == 0 and free_try_part == Math.idiv(part_count, 2)) and free_try_part != part_count - 1 and not (world == secnum - 1 and free_try_part == 0):
                free_pick = free_try_part
    if free_pick < 0:
        free_pick = 1
    return free_pick
free_pick = 0
# How many strips of this section are this biome?
def strip_count(count_biome: number):
    global counted_strips
    counted_strips = 0
    for counted_biome in first_strips:
        if counted_biome == count_biome:
            counted_strips += 1
    return counted_strips
counted_strips = 0
biome_now = 0
biome_end = 0
gen_row = 0
gen_top: Image = None
gen_fill: Image = None
layer_roll = 0
pit_center = 0
pit_half = 0
pit_depth = 0
pit_dip = 0
pit_col = 0
carve_col = 0
carve_row = 0
tun_x = 0
tun_y = 0
tun_dir = 0
cav_x = 0
cav_y = 0
cav_rx = 0
cav_ry = 0
# Fills an oval (with a wobbly edge) with a cave wall tile.
def carve_blob(bx: number, by: number, brx: number, bry: number, wall_tile: Image):
    global blob_col, blob_row
    for blob_dy in range(bry * 2 + 1):
        for blob_dx in range(brx * 2 + 1):
            blob_col = bx - brx + blob_dx
            blob_row = by - bry + blob_dy
            if blob_col >= 1 and (blob_col <= 253 and blob_row < 230):
                if ((blob_dx - brx) / brx) * ((blob_dx - brx) / brx) + ((blob_dy - bry) / bry) * ((blob_dy - bry) / bry) <= 0.75 + wrand(0, 25) / 100:
                    tiles.set_tile_at(tiles.get_tile_location(blob_col, blob_row), wall_tile)
blob_col = 0
blob_row = 0
# A short floating platform: rock ledges in caves, or old wooden mine platforms.
def make_ledge(lx: number, ly: number, stone_ledge: bool):
    global ledge_len
    ledge_len = wrand(3, 6)
    for ledge_i in range(ledge_len):
        if lx + ledge_i >= 1 and lx + ledge_i <= 253:
            if not (tiles.tile_at_location_is_wall(tiles.get_tile_location(lx + ledge_i, ly))) and not (tile_is(tiles.get_tile_location(lx + ledge_i, ly), assets.tile("""
    transparency16
    """))):
                if stone_ledge:
                    tiles.set_tile_at(tiles.get_tile_location(lx + ledge_i, ly), assets.tile("""
    ledgeStone
    """))
                else:
                    tiles.set_tile_at(tiles.get_tile_location(lx + ledge_i, ly), assets.tile("""
    woodPlatform
    """))
    if not (stone_ledge) and wchance(50):
        place_if_cave(tiles.get_tile_location(lx, ly - 1), assets.tile("""
    torch
    """))
ledge_len = 0
def place_if_cave(loc: tiles.Location, tile: Image):
    if not (tiles.tile_at_location_is_wall(loc)) and terrain.cave_air(loc.column, loc.row):
        tiles.set_tile_at(loc, tile)
# Extra ledges scattered through the ordinary caves.
def make_cave_platforms():
    global plat_x, plat_y
    for plat in range(30 + cave_amount * 15):
        plat_x = wrand(3, 248)
        plat_y = wrand(80, 200)
        if terrain.cave_air(plat_x, plat_y) and terrain.cave_air(plat_x, plat_y - 1):
            if terrain.cave_air(plat_x, plat_y + 3) and terrain.cave_air(plat_x, plat_y + 2):
                make_ledge(plat_x, plat_y, wchance(65))
plat_x = 0
plat_y = 0
# The glowing mushroom cave biome: a big cavern with glowing moss, giant mushrooms
# and small glowing shrooms. Not every section has one.
def make_mushroom_cave():
    global mush_cx, mush_cy, mush_rx, mush_ry, mush_floor
    while len(mush_x0) <= world:
        mush_x0.append(-1)
        mush_x1.append(-1)
        mush_y0.append(-1)
        mush_y1.append(-1)
    if wchance(65) or world == 0:
        mush_cx = wrand(40, 215)
        mush_cy = wrand(125, 160)
        mush_rx = wrand(18, 26)
        mush_ry = wrand(8, 11)
        carve_blob(mush_cx, mush_cy, mush_rx, mush_ry, assets.tile("""
    mushBg
    """))
        mush_x0[world] = mush_cx - mush_rx
        mush_x1[world] = mush_cx + mush_rx
        mush_y0[world] = mush_cy - mush_ry
        mush_y1[world] = mush_cy + mush_ry
        for mcol_i in range(mush_rx * 2 + 1):
            mush_floor = mush_cy
            while mush_floor < mush_cy + mush_ry + 3 and not (tiles.tile_at_location_is_wall(tiles.get_tile_location(mush_cx - mush_rx + mcol_i, mush_floor))) and not (tile_is(tiles.get_tile_location(mush_cx - mush_rx + mcol_i, mush_floor), assets.tile("""
    myTile14
    """))) and not (tile_is(tiles.get_tile_location(mush_cx - mush_rx + mcol_i, mush_floor), assets.tile("""
    myTile13
    """))) and not (tile_is(tiles.get_tile_location(mush_cx - mush_rx + mcol_i, mush_floor), assets.tile("""
    myTile16
    """))):
                mush_floor += 1
            if mush_floor < mush_cy + mush_ry + 3:
                tiles.set_tile_at(tiles.get_tile_location(mush_cx - mush_rx + mcol_i, mush_floor), assets.tile("""
    mushGrass
    """))
                if wchance(30):
                    tiles.set_tile_at(tiles.get_tile_location(mush_cx - mush_rx + mcol_i, mush_floor - 1), assets.tile("""
    glowShroom
    """))
                elif wchance(9) and (mcol_i > 2 and mcol_i < mush_rx * 2 - 2):
                    grow_mushroom(mush_cx - mush_rx + mcol_i, mush_floor - 1)
mush_cx = 0
mush_cy = 0
mush_rx = 0
mush_ry = 0
mush_floor = 0
def grow_mushroom(gx: number, gy: number):
    global stem_top
    stem_top = gy - wrand(2, 5)
    for stem_i in range(gy - stem_top + 1):
        tiles.set_tile_at(tiles.get_tile_location(gx, gy - stem_i), assets.tile("""
    mushStem
    """))
    tiles.set_tile_at(tiles.get_tile_location(gx - 1, stem_top - 1), assets.tile("""
    mushCapL
    """))
    tiles.set_tile_at(tiles.get_tile_location(gx, stem_top - 1), assets.tile("""
    mushCap
    """))
    tiles.set_tile_at(tiles.get_tile_location(gx + 1, stem_top - 1), assets.tile("""
    mushCapR
    """))
stem_top = 0
# Ore veins: copper in the top stone, iron in the middle, gold in the black stone.
def make_ores():
    for vein in range([20, 35, 55][ore_amount]):
        make_vein(assets.tile("""
    oreCopper
    """), assets.tile("""
    myTile13
    """), wrand(70, 115))
    for vein2 in range([15, 28, 45][ore_amount]):
        make_vein(assets.tile("""
    oreIron
    """), assets.tile("""
    myTile14
    """), wrand(105, 165))
    for vein3 in range([10, 18, 30][ore_amount]):
        make_vein(assets.tile("""
    oreGold
    """), assets.tile("""
    myTile16
    """), wrand(152, 200))
def make_vein(ore_tile: Image, host_tile: Image, vy: number):
    global vein_x, vein_y
    vein_x = wrand(2, 252)
    vein_y = vy
    for vein_step in range(wrand(3, 8)):
        if tile_is(tiles.get_tile_location(vein_x, vein_y), host_tile):
            tiles.set_tile_at(tiles.get_tile_location(vein_x, vein_y), ore_tile)
        vein_x = Math.max(1, Math.min(253, vein_x + wrand(-1, 1)))
        vein_y = vein_y + wrand(-1, 1)
vein_x = 0
vein_y = 0
# Puts a slope on every one-block step of the surface so walking is smooth.
def make_slopes():
    global slope_col
    for scol in range(253):
        slope_col = scol + 1
        if heights[slope_col - 1] == heights[slope_col] + 1 and rocky[slope_col - 1] == 0:
            place_slope(slope_col - 1, heights[slope_col], True)
        if heights[slope_col + 1] == heights[slope_col] + 1 and rocky[slope_col + 1] == 0:
            place_slope(slope_col + 1, heights[slope_col], False)
slope_col = 0
def place_slope(pcol: number, prow: number, rising_right: bool):
    if tile_is(tiles.get_tile_location(pcol, prow), assets.tile("""
    transparency16
    """)) and tiles.tile_at_location_is_wall(tiles.get_tile_location(pcol, prow + 1)) == False:
        if biome_map[pcol] == 0:
            if rising_right:
                tiles.set_tile_at(tiles.get_tile_location(pcol, prow), assets.tile("""
    myTile24
    """))
            else:
                tiles.set_tile_at(tiles.get_tile_location(pcol, prow), assets.tile("""
    myTile25
    """))
            tiles.set_tile_at(tiles.get_tile_location(pcol, prow + 1), assets.tile("""
    myTile1
    """))
        elif biome_map[pcol] == 1:
            if rising_right:
                tiles.set_tile_at(tiles.get_tile_location(pcol, prow), assets.tile("""
    myTile76
    """))
            else:
                tiles.set_tile_at(tiles.get_tile_location(pcol, prow), assets.tile("""
    myTile75
    """))
            tiles.set_tile_at(tiles.get_tile_location(pcol, prow + 1), assets.tile("""
    myTile64
    """))
        else:
            if rising_right:
                tiles.set_tile_at(tiles.get_tile_location(pcol, prow), assets.tile("""
    myTile62
    """))
            else:
                tiles.set_tile_at(tiles.get_tile_location(pcol, prow), assets.tile("""
    myTile63
    """))
            tiles.set_tile_at(tiles.get_tile_location(pcol, prow + 1), assets.tile("""
    myTile61
    """))
# Adds the top row of leaves to plains trees (their crowns are 3 x 2 blocks).
def finish_tree_crowns():
    for crown_spot in tiles.get_tiles_by_type(assets.tile("""
    myTile12
    """)):
        place_if_air(crown_spot.get_neighboring_location(CollisionDirection.TOP), assets.tile("""
    leafT
    """))
    for crown_spot2 in tiles.get_tiles_by_type(assets.tile("""
    myTile49
    """)):
        place_if_air(crown_spot2.get_neighboring_location(CollisionDirection.TOP), assets.tile("""
    leafTL
    """))
    for crown_spot3 in tiles.get_tiles_by_type(assets.tile("""
    myTile20
    """)):
        place_if_air(crown_spot3.get_neighboring_location(CollisionDirection.TOP), assets.tile("""
    leafTR
    """))
def world_gen():
    global seam_height, seam_biome, first_right_height, first_right_biome
    pick_biomes()
    terrain.make_heights()
    statusbar.value += load_p
    pause(30)
    terrain.build()
    statusbar.value += load_p * 2
    pause(30)
    terrain.write()
    statusbar.value += load_p
    pause(30)
    make_ores()
    # rich veins, and sections far from home, get extra ore
    for extra_ore in range(Math.idiv(sec_dist(), 2) + (1 if terrain.feature == 4 else 0)):
        make_ores()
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
    if world == 0:
        first_right_height = heights[254]
        first_right_biome = biome_map[254]
def wg_done():
    for solid_tile in solid_tiles:
        tileUtil.set_walls(solid_tile, True)

# =====================================================================
#  PLAYER
# =====================================================================
def makeplayer():
    global player1, select, crack, world, world_gen_done, spawn_x, spawn_y
    sprites.destroy(statusbar)
    world = 0
    if secworld == 1:
        tiles.set_current_tilemap(tilemaps[0])
    else:
        tiles.set_current_tilemap(tilemap_1)
    compute_sky_rows()
    player1 = sprites.create(img("""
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
            """), SpriteKind.player)
    select = sprites.create(img("""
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
            """), SpriteKind.cursor)
    select.z = 60
    crack = sprites.create(assets.image("""
    crack1
    """), SpriteKind.hud)
    crack.set_flag(SpriteFlag.GHOST, True)
    crack.set_flag(SpriteFlag.INVISIBLE, True)
    crack.z = 59
    # spawn on top of the ground in the plains of section 1
    for spawn_clear in range(2):
        tiles.set_tile_at(tiles.get_tile_location(spawn_col, sky_row[spawn_col] - 1 - spawn_clear), assets.tile("""
    transparency16
    """))
    tiles.place_on_tile(player1, tiles.get_tile_location(spawn_col, sky_row[spawn_col] - 1))
    spawn_x = player1.x
    spawn_y = player1.y
    player1.ay = 500
    make_light_overlay()
    make_hud()
    scene.camera_follow_sprite(player1)
    start_backgrounds()
    characterAnimations.loop_frames(player1,
        [img("""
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
                """),
            img("""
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
                """),
            img("""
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
                """),
            img("""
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
                """)],
        100,
        characterAnimations.rule(Predicate.MOVING_RIGHT))
    characterAnimations.loop_frames(player1,
        [img("""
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
                """),
            img("""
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
                """),
            img("""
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
                """),
            img("""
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
                """)],
        100,
        characterAnimations.rule(Predicate.MOVING_UP))
    characterAnimations.loop_frames(player1,
        [img("""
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
                """),
            img("""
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
                """),
            img("""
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
                """),
            img("""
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
                """)],
        100,
        characterAnimations.rule(Predicate.MOVING_LEFT))
    load_section_state()
    apply_settings()
    world_gen_done = 1
    mark_hud_dirty()
    pause(800)
    if loading_save == 0:
        show_help()
def respawn():
    global world
    sprites.destroy_all_sprites_of_kind(SpriteKind.enemy)
    if warden:
        boss_leave()
    if has_bed:
        if secworld == 1 and world != bed_world:
            world = bed_world
            tiles.set_current_tilemap(tilemaps[world])
            load_section_state()
        tiles.place_on_tile(player1, tiles.get_tile_location(bed_col, bed_row))
    else:
        if secworld == 1 and world != 0:
            world = 0
            tiles.set_current_tilemap(tilemaps[world])
            load_section_state()
        player1.set_position(spawn_x, spawn_y)
    player1.vy = 0
    player_health.value = 100
    hunger_bar.value = 60
    temp_bar.value = 50
def on_status_zero(status):
    if world_gen_done == 1 and status == player_health:
        sfx_death()
        play_jingle(18)
        show_splash("You died!", "Back to your bed or the start...")
        respawn()
statusbars.on_zero(StatusBarKind.health, on_status_zero)

# Pushes a sprite up a slope tile when it walks into it from the side.
def step_up(sprite: Sprite):
    if sprite.is_hitting_tile(CollisionDirection.RIGHT) or sprite.is_hitting_tile(CollisionDirection.LEFT):
        sprite.y += -3
def on_overlap_slope1(sprite, location):
    step_up(sprite)
scene.on_overlap_tile(SpriteKind.player, assets.tile("""
    myTile24
    """), on_overlap_slope1)
def on_overlap_slope2(sprite2, location2):
    step_up(sprite2)
scene.on_overlap_tile(SpriteKind.player, assets.tile("""
    myTile25
    """), on_overlap_slope2)
def on_overlap_slope3(sprite3, location3):
    step_up(sprite3)
scene.on_overlap_tile(SpriteKind.player, assets.tile("""
    myTile75
    """), on_overlap_slope3)
def on_overlap_slope4(sprite4, location4):
    step_up(sprite4)
scene.on_overlap_tile(SpriteKind.player, assets.tile("""
    myTile76
    """), on_overlap_slope4)
def on_overlap_slope5(sprite5, location5):
    step_up(sprite5)
scene.on_overlap_tile(SpriteKind.player, assets.tile("""
    myTile62
    """), on_overlap_slope5)
def on_overlap_slope6(sprite6, location6):
    step_up(sprite6)
scene.on_overlap_tile(SpriteKind.player, assets.tile("""
    myTile63
    """), on_overlap_slope6)
def on_hit_wall(sprite7, location7):
    if fx_particles > 0 and Math.percent_chance(50):
        splash = sprites.create(assets.image("""
    fxSplash
    """), SpriteKind.fx)
        splash.set_position(sprite7.x, sprite7.y + 4)
        splash.set_flag(SpriteFlag.GHOST, True)
        splash.lifespan = 150
    sprites.destroy(sprite7)
scene.on_hit_wall(SpriteKind.rain, on_hit_wall)

air_jump = 0
def on_up_pressed():
    global air_jump
    if world_gen_done == 1 and inmenu == 0:
        if player1.is_hitting_tile(CollisionDirection.BOTTOM):
            player1.vy = -200
            air_jump = 1
            sfx_jump()
        elif inv[I_CLAWS] > 0 and (player1.is_hitting_tile(CollisionDirection.LEFT) or player1.is_hitting_tile(CollisionDirection.RIGHT)):
            # climbing claws: tap up while touching a wall to climb it
            player1.vy = -170
            sfx_jump()
        elif inv[I_VINE_BOOTS] > 0 and air_jump == 1:
            air_jump = 0
            player1.vy = -180
            player1.start_effect(effects.trail, 200)
            sfx_jump()
controller.up.on_event(ControllerButtonEvent.PRESSED, on_up_pressed)
# Walking, and lava
def on_forever_move():
    global was_in_air, player_facing
    if world_gen_done == 1 and dialog_open == 0:
        if controller.left.is_pressed():
            player_facing = -1
        elif controller.right.is_pressed():
            player_facing = 1
        elif using_mouse and game.runtime() - last_mouse_time < 4000:
            if scene.camera_property(CameraProperty.LEFT) + mouse_x < player1.x:
                player_facing = -1
            else:
                player_facing = 1
        # you blink for a moment after getting hurt
        player1.set_flag(SpriteFlag.INVISIBLE, game.runtime() < hurt_until and Math.idiv(game.runtime(), 100) % 2 == 0)
        if tile_is(player1.tilemap_location(), assets.tile("""
    myTile50
    """)) or tile_is(player1.tilemap_location(), assets.tile("""
    myTile44
    """)):
            def on_throttle_lava():
                scene.camera_shake(2, 100)
                player1.start_effect(effects.fire, 100)
                player_health.value += -5
                sfx_hurt()
            timer.throttle("lava", 500, on_throttle_lava)
            player1.ay = 200
            controller.move_sprite(player1, 25, 0)
        elif obj_is(player1.tilemap_location(), assets.tile("""
    ladder
    """)):
            player1.ay = 0
            if inmenu == 0 and controller.up.is_pressed():
                player1.vy = -80
            elif inmenu == 0 and controller.down.is_pressed():
                player1.vy = 80
            else:
                player1.vy = 0
            if inmenu == 0:
                controller.move_sprite(player1, 60, 0)
            else:
                controller.move_sprite(player1, 0, 0)
        else:
            player1.ay = 500
            if inmenu == 0:
                if inv[I_SWIFT_BOOTS] > 0:
                    controller.move_sprite(player1, 92, 0)
                else:
                    controller.move_sprite(player1, 70, 0)
            else:
                controller.move_sprite(player1, 0, 0)
            if player1.is_hitting_tile(CollisionDirection.BOTTOM):
                if was_in_air:
                    sfx_land()
                    if fx_particles > 0:
                        for dust_i in range(4):
                            spawn_fx(assets.image("""
    fxDust
    """), player1.x + randint(-6, 6), player1.bottom - 2, randint(-40, 40), randint(-25, -8), 400, 40, 9)
                if abs(player1.vx) > 10:
                    def on_throttle_step():
                        sfx_step(mine_item_below(), tile_is(player1.tilemap_location().get_neighboring_location(CollisionDirection.BOTTOM), assets.tile("""
    myTile60
    """)) or (tile_is(player1.tilemap_location().get_neighboring_location(CollisionDirection.BOTTOM), assets.tile("""
    myTile61
    """)) or tile_is(player1.tilemap_location().get_neighboring_location(CollisionDirection.BOTTOM), assets.tile("""
    snowPrint
    """))))
                    timer.throttle("step", 300, on_throttle_step)
                    if fx_particles > 0 and abs(player1.vx) > 60 and Math.percent_chance(25):
                        spawn_fx(assets.image("""
    fxDust
    """), player1.x - player_facing * 5, player1.bottom - 2, 0 - player_facing * randint(10, 30), randint(-15, -5), 350, 40, 9)
                    if fx_details == 1 and tile_is(player1.tilemap_location().get_neighboring_location(CollisionDirection.BOTTOM), assets.tile("""
    myTile60
    """)):
                        tiles.set_tile_at(player1.tilemap_location().get_neighboring_location(CollisionDirection.BOTTOM), assets.tile("""
    snowPrint
    """))
                        print_spots.append(player1.tilemap_location().get_neighboring_location(CollisionDirection.BOTTOM))
                        print_times.append(game.runtime())
                was_in_air = False
            else:
                was_in_air = player1.vy > 120
    pause(50)
forever(on_forever_move)
was_in_air = False
# What item the block under the player would drop (used for footstep sounds).
def mine_item_below():
    global below_index
    below_index = find_mine(player1.tilemap_location().get_neighboring_location(CollisionDirection.BOTTOM))
    if below_index < 0:
        return I_DIRT
    return mine_item[below_index]
below_index = 0

# ---------------- Aiming ----------------
mouse_x = 0
mouse_y = 0
using_mouse = False
aim_col = 0
aim_row = 0
cursor_ok = True
last_mouse_time = -10000
def on_mouse_move(x, y):
    global mouse_x, mouse_y, using_mouse
    miniMenu.update_menu_position(x, y)
    global last_mouse_time
    mouse_x = x
    mouse_y = y
    using_mouse = True
    last_mouse_time = game.runtime()
browserEvents.on_mouse_move(on_mouse_move)
def on_on_wheel(dx, dy, dz):
    if dy > 0:
        miniMenu.scroll_menus(miniMenu.MenuScroll.DOWN)
    elif dy < 0:
        miniMenu.scroll_menus(miniMenu.MenuScroll.UP)
browserEvents.on_wheel(on_on_wheel)
def on_forever_aim():
    global aim_col, aim_row, cursor_ok, aim_dx, aim_dy
    if world_gen_done == 1 and dialog_open == 0:
        if aim_with_keys == 0 and (using_mouse and game.runtime() - last_mouse_time < 4000):
            # aim with the mouse, up to 5 blocks away from the player
            aim_col = int((scene.camera_property(CameraProperty.LEFT) + mouse_x) / 16)
            aim_row = int((scene.camera_property(CameraProperty.TOP) + mouse_y) / 16)
            if abs(aim_col - player1.tilemap_location().column) <= 5 and abs(aim_row - player1.tilemap_location().row) <= 5:
                select.set_position(aim_col * 16 + 8, aim_row * 16 + 8)
                select.set_flag(SpriteFlag.INVISIBLE, False)
                cursor_ok = True
            else:
                select.set_flag(SpriteFlag.INVISIBLE, True)
                cursor_ok = False
        else:
            # aim with the D-pad: the block next to you (diagonals too, e.g. down + right)
            if controller.left.is_pressed():
                aim_dx = -1
            elif controller.right.is_pressed():
                aim_dx = 1
            if controller.up.is_pressed():
                aim_dy = -1
            elif controller.down.is_pressed():
                aim_dy = 1
            elif controller.left.is_pressed() or controller.right.is_pressed():
                aim_dy = 0
            if (controller.up.is_pressed() or controller.down.is_pressed()) and not (controller.left.is_pressed() or controller.right.is_pressed()):
                aim_dx = 0
            if aim_dx == 0 and aim_dy == 0:
                aim_dx = 1
            select.set_position((player1.tilemap_location().column + aim_dx) * 16 + 8, (player1.tilemap_location().row + aim_dy) * 16 + 8)
            select.set_flag(SpriteFlag.INVISIBLE, False)
            cursor_ok = True
forever(on_forever_aim)
aim_dx = 1
aim_dy = 0

# ---------------- Mining (hold left click) ----------------
mine_col = -1
mine_row = -1
mine_index = -1
mine_progress = 0
mine_last_time = 0
tool_speeds = [1, 1.6, 2.2, 3, 4, 6]
def on_update_mining():
    global mine_spot, mine_col, mine_row, mine_index, mine_progress, mine_last_time
    if world_gen_done == 1 and (inmenu == 0 and (cursor_ok and (browserEvents.mouse_left.is_pressed() or controller.A.is_pressed()))):
        mine_spot = select.tilemap_location()
        if mine_spot.column != mine_col or mine_spot.row != mine_row:
            mine_col = mine_spot.column
            mine_row = mine_spot.row
            mine_index = find_mine(mine_spot)
            mine_progress = 0
            crack.set_flag(SpriteFlag.INVISIBLE, True)
        else:
            mine_progress += game.runtime() - mine_last_time
        if mine_index >= 0:
            if pick_tier() < mine_tier[mine_index]:
                def on_throttle_tier():
                    player1.say_text("I need a better pickaxe", 1000)
                timer.throttle("tier", 1500, on_throttle_tier)
            elif mine_progress >= mine_time[mine_index] / tool_speeds[pick_tier()]:
                break_block(mine_spot, mine_index)
                mine_col = -1
                crack.set_flag(SpriteFlag.INVISIBLE, True)
            elif mine_time[mine_index] > 0:
                def on_throttle_dig():
                    sfx_block(mine_item[mine_index], False)
                timer.throttle("dig", 230, on_throttle_dig)
                crack.set_position(mine_spot.x, mine_spot.y)
                crack.set_flag(SpriteFlag.INVISIBLE, False)
                if mine_progress * tool_speeds[pick_tier()] < mine_time[mine_index] / 3:
                    crack.set_image(assets.image("""
    crack1
    """))
                elif mine_progress * tool_speeds[pick_tier()] < mine_time[mine_index] * 2 / 3:
                    crack.set_image(assets.image("""
    crack2
    """))
                else:
                    crack.set_image(assets.image("""
    crack3
    """))
        elif tile_is(mine_spot, assets.tile("""
    transparency16
    """)) and walls.get(world, mine_spot.column, mine_spot.row) > 0:
            if mine_progress >= 400 / tool_speeds[pick_tier()]:
                break_wall(mine_spot)
                mine_col = -1
                crack.set_flag(SpriteFlag.INVISIBLE, True)
            else:
                def on_throttle_dig_wall():
                    sfx_block(wall_items[walls.get(world, mine_spot.column, mine_spot.row) - 1], False)
                timer.throttle("dig", 230, on_throttle_dig_wall)
                crack.set_position(mine_spot.x, mine_spot.y)
                crack.set_flag(SpriteFlag.INVISIBLE, False)
                if mine_progress * tool_speeds[pick_tier()] < 200:
                    crack.set_image(assets.image("""
    crack1
    """))
                else:
                    crack.set_image(assets.image("""
    crack2
    """))
    else:
        mine_col = -1
        if crack:
            crack.set_flag(SpriteFlag.INVISIBLE, True)
    mine_last_time = game.runtime()
game.on_update(on_update_mining)
mine_spot: tiles.Location = None
chip_imgs: List[Image] = []
for chip_c in range(16):
    chip_img = image.create(3, 3)
    chip_img.fill(chip_c)
    chip_img.set_pixel(2, 2, 15)
    chip_img.set_pixel(0, 0, 0)
    chip_imgs.append(chip_img)
def burst_chips(chip_loc: tiles.Location):
    if fx_particles > 0:
        chip_src = tiles.tile_image_at_location(chip_loc)
        for chip_i in range(4 + fx_particles * 2):
            chip_col = chip_src.get_pixel(randint(2, 13), randint(2, 13))
            if chip_col > 0:
                spawn_fx(chip_imgs[chip_col], chip_loc.x + randint(-5, 5), chip_loc.y + randint(-5, 5), randint(-70, 70), randint(-130, -50), randint(500, 800), 40, 9)
                fx_bit.ay = 420
def break_block(loc: tiles.Location, index: number):
    global deco_restore
    deco_restore = deco_base(loc)
    remove_location(glow_spots, loc)
    if tile_is(loc, assets.tile("""
    torch
    """)) or tile_is(loc, assets.tile("""
    campfire
    """)) or tile_is(loc, assets.tile("""
    crystalLamp
    """)) or (tile_is(loc, assets.tile("""
    lantern
    """)) or comp_index(loc) >= 0):
        remove_location(torches, loc)
    elif tile_is(loc, assets.tile("""
    sapling
    """)):
        remove_location(saplings, loc)
    elif tile_is(loc, assets.tile("""
    carrotSprout
    """)):
        remove_location(carrot_sprouts, loc)
    elif tile_is(loc, assets.tile("""
    chest
    """)):
        # keep the chest's items safe: they stay in the shared storage
        pass
    burst_chips(loc)
    tiles.set_tile_at(loc, assets.tile("""
    transparency16
    """))
    if deco_restore:
        tiles.set_tile_at(loc, deco_restore)
    record_change(loc)
    tiles.set_wall_at(loc, False)
    select.start_effect(effects.ashes, 150)
    sfx_block(mine_item[index], True)
    give(mine_item[index], Math.max(0, randint(mine_min[index], mine_max[index])))
    # the lucky coin sometimes gives an extra piece of ore
    if inv[I_LUCKY_COIN] > 0 and (mine_item[index] == I_COPPER_ORE or mine_item[index] == I_IRON_ORE or mine_item[index] == I_GOLD_ORE or mine_item[index] == I_CRYSTAL) and Math.percent_chance(35):
        give(mine_item[index], 1)
    # plants on top of a mined block and vines under it fall too
    if find_mine(loc.get_neighboring_location(CollisionDirection.TOP)) >= 0 and mine_time[find_mine(loc.get_neighboring_location(CollisionDirection.TOP))] == 0 and not (tile_is(loc.get_neighboring_location(CollisionDirection.TOP), assets.tile("""
    torch
    """))):
        tiles.set_tile_at(loc.get_neighboring_location(CollisionDirection.TOP), assets.tile("""
    transparency16
    """))
        record_change(loc.get_neighboring_location(CollisionDirection.TOP))
    block_changed(loc)

# ---------------- Attacking (click) ----------------
def on_mouse_left_button_pressed(x2, y2):
    miniMenu.click_menu_at_position(controller.A, x2, y2)
    if map_open:
        close_map()
    elif world_gen_done == 1 and inmenu == 0:
        attack_mobs()
browserEvents.mouse_left.on_event(browserEvents.MouseButtonEvent.PRESSED, on_mouse_left_button_pressed)
def on_a_pressed():
    if map_open:
        close_map()
    elif world_gen_done == 1 and inmenu == 0:
        attack_mobs()
controller.A.on_event(ControllerButtonEvent.PRESSED, on_a_pressed)

# ---------------- Placing and using (hold right click) ----------------
# Free = air, a cave wall in the background, or a small plant (plants get replaced).
def cursor_spot_free():
    global free_index
    if tiles.tile_at_location_is_wall(select.tilemap_location()):
        return False
    if tile_is(select.tilemap_location(), assets.tile("""
    transparency16
    """)) or (tile_is(select.tilemap_location(), assets.tile("""
    myTile35
    """)) or (tile_is(select.tilemap_location(), assets.tile("""
    myTile34
    """)) or (tile_is(select.tilemap_location(), assets.tile("""
    myTile54
    """)) or (tile_is(select.tilemap_location(), assets.tile("""
    mushBg
    """)) or (tile_is(select.tilemap_location(), assets.tile("""
    ruinBg
    """)) or (tile_is(select.tilemap_location(), assets.tile("""
    myTile17
    """)) or (tile_is(select.tilemap_location(), assets.tile("""
    stoneBacking
    """)) or tile_is(select.tilemap_location(), assets.tile("""
    brickBacking
    """))))))))):
        return True
    free_index = find_mine(select.tilemap_location())
    return free_index >= 0 and (mine_time[free_index] == 0 and ((mine_item[free_index] == I_SEED or mine_item[free_index] == I_FIBER) and not (tile_is(select.tilemap_location(), assets.tile("""
    sapling
    """)))))
free_index = 0
def cursor_on_ground():
    return cursor_spot_free() and tiles.tile_at_location_is_wall(select.tilemap_location().get_neighboring_location(CollisionDirection.BOTTOM))
# Places the chosen block at the cursor, or uses a chest / bed / table / furnace there.
def place_or_use():
    global place_spot, torch_placed
    place_spot = select.tilemap_location()
    if inv[selected_item] > 0 and (wall_items.index_of(selected_item) >= 0 and walls.get(world, place_spot.column, place_spot.row) == 0):
        place_wall(place_spot, wall_items.index_of(selected_item) + 1)
    elif obj_is(place_spot, assets.tile("""
    chest
    """)):
        open_chest()
    elif obj_is(place_spot, assets.tile("""
    bed
    """)):
        use_bed(place_spot)
    elif obj_is(place_spot, assets.tile("""
    myTile9
    """)) or obj_is(place_spot, assets.tile("""
    furnace
    """)):
        open_crafting()
    elif tile_is(place_spot, assets.tile("""
    crate
    """)):
        open_crate(place_spot)
    elif tile_is(place_spot, assets.tile("""
    keyChest
    """)):
        open_key_chest(place_spot)
    elif tile_is(place_spot, assets.tile("""
    dungeonDoor
    """)):
        use_door(place_spot)
    elif tile_is(place_spot, assets.tile("""
    crateStarter
    """)):
        open_starter_crate(place_spot)
    elif obj_is(place_spot, assets.tile("""
    doorClosed
    """)):
        toggle_door(place_spot, True)
    elif obj_is(place_spot, assets.tile("""
    doorOpen
    """)) and not (place_spot.column == player1.tilemap_location().column and place_spot.row == player1.tilemap_location().row):
        toggle_door(place_spot, False)
    elif tile_is(place_spot, assets.tile("""
    lorePost
    """)):
        read_sign(place_spot)
    elif altar_kind(place_spot) >= 0:
        use_altar(altar_kind(place_spot), place_spot)
    elif inv[selected_item] > 0 and (comp_obj_items.index_of(selected_item) >= 0 and back_index(place_spot) >= 0):
        place_composite(back_index(place_spot), comp_obj_items.index_of(selected_item))
    elif inv[selected_item] > 0 and item_place[selected_item] and cursor_spot_free():
        if (selected_item == I_CARROT or selected_item == I_SEED) and not (cursor_on_ground()):
            player1.say_text("plant it on the ground", 1000)
        else:
            tiles.set_tile_at(place_spot, item_place[selected_item])
            record_change(place_spot)
            tiles.set_wall_at(place_spot, item_solid[selected_item])
            inv[selected_item] = inv[selected_item] - 1
            if selected_item == I_TORCH or selected_item == I_CAMPFIRE or selected_item == I_LAMP or selected_item == I_LANTERN:
                torches.append(place_spot)
                torch_placed = True
            elif selected_item == I_CARROT:
                carrot_sprouts.append(place_spot)
            elif selected_item == I_SEED:
                saplings.append(place_spot)
            select.start_effect(effects.ashes, 150)
            sfx_place()
            block_changed(place_spot)
            mark_hud_dirty()
def on_update_place():
    if world_gen_done == 1 and (inmenu == 0 and (cursor_ok and browserEvents.mouse_right.is_pressed())):
        timer.throttle("place", 220, place_or_use)
game.on_update(on_update_place)
place_spot: tiles.Location = None

# =====================================================================
#  DAY AND NIGHT
# =====================================================================
def on_update_interval_clock():
    global time_of_day, sky_level, last_sky_level
    if world_gen_done == 1:
        time_of_day = (time_of_day + 1) % DAY_LENGTH
        if time_of_day < DAY_LENGTH * 0.5:
            sky_level = 10
        elif time_of_day < DAY_LENGTH * 0.6:
            sky_level = 10 - int((time_of_day - DAY_LENGTH * 0.5) / (DAY_LENGTH * 0.1) * 6)
        elif time_of_day < DAY_LENGTH * 0.9:
            sky_level = 4
        else:
            sky_level = 4 + int((time_of_day - DAY_LENGTH * 0.9) / (DAY_LENGTH * 0.1) * 6)
        if storm == 1:
            sky_level = Math.max(sky_level - 3, 2)
        if sky_level != last_sky_level:
            last_sky_level = sky_level
            mark_light_dirty()
        if is_night():
            sun_icon.set_image(assets.image("""
    moon
    """))
        else:
            sun_icon.set_image(assets.image("""
    sun
    """))
game.on_update_interval(1000, on_update_interval_clock)
last_sky_level = 10

# =====================================================================
#  FARMING
# =====================================================================
grow_index = 0
def on_update_interval_farming():
    global grow_index
    if world_gen_done == 1:
        grow_index = len(carrot_sprouts) - 1
        while grow_index >= 0:
            if not (tile_is(carrot_sprouts[grow_index], assets.tile("""
    carrotSprout
    """))):
                carrot_sprouts.remove_at(grow_index)
            elif Math.percent_chance(30):
                tiles.set_tile_at(carrot_sprouts[grow_index], assets.tile("""
    myTile92
    """))
                carrot_sprouts.remove_at(grow_index)
            grow_index += -1
        grow_index = len(saplings) - 1
        while grow_index >= 0:
            if not (tile_is(saplings[grow_index], assets.tile("""
    sapling
    """))):
                saplings.remove_at(grow_index)
            elif Math.percent_chance(20):
                grow_tree(saplings[grow_index])
                saplings.remove_at(grow_index)
            grow_index += -1
game.on_update_interval(15000, on_update_interval_farming)

# =====================================================================
#  HUNGER AND TEMPERATURE (they pause while a menu is open)
# =====================================================================
hunger_timer = 0
hunger_periods = [14000, 9000, 6000, 4000]
def on_update_interval_survival():
    global hunger_timer, temp_now
    if world_gen_done == 1 and inmenu == 0:
        hunger_timer += 2000
        if hunger_timer >= hunger_periods[difficulty]:
            hunger_timer = 0
            hunger_bar.value += -1
        if hunger_bar.value <= 0:
            player_health.value += -2
        elif hunger_bar.value >= 70:
            player_health.value += 1
        if temperature_on == 1:
            temp_now = target_temperature()
            if temp_bar.value < temp_now:
                temp_bar.value += Math.min(3, temp_now - temp_bar.value)
            elif temp_bar.value > temp_now:
                temp_bar.value += 0 - Math.min(3, temp_bar.value - temp_now)
            if temp_bar.value <= 20:
                player_health.value += -3
                player1.say_text("brrr", 800)
            elif temp_bar.value >= 85:
                player_health.value += -2
                player1.say_text("so hot", 800)
        else:
            temp_bar.value = 50
game.on_update_interval(2000, on_update_interval_survival)
temp_now = 50
temp_goal = 50
# 50 is comfortable. Below 20 you freeze, above 85 you overheat.
def target_temperature():
    global temp_goal
    if player1.y >= (UW_ROW - 2) * 16:
        temp_goal = 88
        if inv[I_CHARM] > 0:
            temp_goal = 55
    elif player1.tilemap_location().row > sky_row[player1.tilemap_location().column] + 8:
        temp_goal = 45
    elif bg_biome == 2:
        temp_goal = 15
        if is_night():
            temp_goal = 5
        if player1.tilemap_location().row >= sky_row[player1.tilemap_location().column]:
            temp_goal += 15
        if inv[I_COAT] > 0:
            temp_goal += 25
    elif bg_biome == 1:
        temp_goal = 75
        if is_night():
            temp_goal = 60
    else:
        temp_goal = 50
        if is_night():
            temp_goal = 40
    for heat_spot in torches:
        if abs(heat_spot.column - player1.tilemap_location().column) <= 3 and abs(heat_spot.row - player1.tilemap_location().row) <= 3:
            if tile_is(heat_spot, assets.tile("""
    campfire
    """)):
                temp_goal = Math.max(temp_goal, 62)
            else:
                temp_goal = Math.max(temp_goal, 50)
    # the Rime Warden freezes the air, the Cinder Colossus scorches it
    if warden and boss_type == 1:
        temp_goal += -35
    elif warden and boss_type == 3:
        temp_goal += 20
        if inv[I_CHARM] > 0:
            temp_goal += -15
    if temp_goal < 50:
        if inv[I_RIME_CLOAK] > 0:
            temp_goal = 50
        elif inv[I_HEARTH] > 0:
            temp_goal = Math.min(50, temp_goal + 20)
    return temp_goal

# =====================================================================
#  MOBS
#  0 crawler (night plains, caves)   1 slime (night jungle)   2 frost wisp (night tundra)
#  3 fire imp (underworld)           4 spore walker (mushroom caves)
# =====================================================================
mob_frames1 = [assets.image("""
    mobCrawler1
    """), assets.image("""
    mobSlime1
    """), assets.image("""
    mobWisp1
    """), assets.image("""
    mobImp1
    """), assets.image("""
    mobSpore1
    """)]
mob_frames2 = [assets.image("""
    mobCrawler2
    """), assets.image("""
    mobSlime2
    """), assets.image("""
    mobWisp2
    """), assets.image("""
    mobImp2
    """), assets.image("""
    mobSpore2
    """)]
mob_hp = [3, 2, 3, 4, 3]
mob_flies = [False, False, True, True, False]
mob_speed = [40, 55, 35, 50, 25]
mob_caps = [0, 2, 4, 6]
mob_damage = [0, 4, 8, 12]
mob: Sprite = None
mob_spot: tiles.Location = None
mob_tries = 0
mob_type = 0
def pick_mob_type():
    if player1.y >= (UW_ROW - 4) * 16:
        return 3
    if in_mushroom_zone(player1.tilemap_location().column, player1.tilemap_location().row):
        return 4
    if player1.tilemap_location().row > sky_row[player1.tilemap_location().column] + 8:
        return 0
    if not (is_night()):
        return -1
    return [0, 1, 2][bg_biome]
# Tries a few random spots just off screen for a free spot with ground under it.
def spawn_mob():
    global mob_spot, mob, mob_tries, mob_type
    mob_type = pick_mob_type()
    mob_tries = 0
    if mob_type < 0:
        mob_tries = 99
    while mob_tries < 6:
        mob_tries += 1
        if Math.percent_chance(50):
            mob_spot = tiles.get_tile_location(player1.tilemap_location().column + randint(11, 16), player1.tilemap_location().row + randint(-6, 6))
        else:
            mob_spot = tiles.get_tile_location(player1.tilemap_location().column - randint(11, 16), player1.tilemap_location().row + randint(-6, 6))
        if mob_spot.column >= 1 and (mob_spot.column <= 253 and (mob_spot.row >= 1 and mob_spot.row <= 253)):
            if not (tiles.tile_at_location_is_wall(mob_spot)) and (not (tiles.tile_at_location_is_wall(mob_spot.get_neighboring_location(CollisionDirection.TOP))) and (mob_flies[mob_type] or tiles.tile_at_location_is_wall(mob_spot.get_neighboring_location(CollisionDirection.BOTTOM)))):
                mob = sprites.create(mob_frames1[mob_type], SpriteKind.enemy)
                tiles.place_on_tile(mob, mob_spot)
                if not (mob_flies[mob_type]):
                    mob.ay = 500
                sprites.set_data_number(mob, "type", mob_type)
                sprites.set_data_number(mob, "hp", mob_hp[mob_type] + sec_dist())
                animation.run_image_animation(mob, [mob_frames1[mob_type], mob_frames2[mob_type]], 300, True)
                add_eyes(mob, mob_type)
                mob_tries = 99
def on_update_interval_spawn():
    if world_gen_done == 1 and inmenu == 0:
        if len(sprites.all_of_kind(SpriteKind.enemy)) < mob_caps[difficulty] + (Math.min(2, sec_dist()) if difficulty > 0 else 0):
            if Math.percent_chance(45):
                spawn_mob()
game.on_update_interval(3000, on_update_interval_spawn)
# Mobs move toward the player. Walkers hop over blocks, slimes bounce, wisps and imps fly.
def on_update_interval_mob_ai():
    for chaser in sprites.all_of_kind(SpriteKind.enemy):
        if abs(chaser.x - player1.x) > 400 or abs(chaser.y - player1.y) > 300:
            sprites.destroy(chaser)
        elif inmenu == 1:
            chaser.vx = 0
            if mob_flies[sprites.read_data_number(chaser, "type")]:
                chaser.vy = 0
        elif not (is_night()) and (player1.tilemap_location().row <= sky_row[player1.tilemap_location().column] + 8 and abs(chaser.x - player1.x) > 180):
            sprites.destroy(chaser)
        else:
            mob_type2 = sprites.read_data_number(chaser, "type")
            if chaser.x < player1.x - 4:
                chaser.vx = mob_speed[mob_type2]
            elif chaser.x > player1.x + 4:
                chaser.vx = 0 - mob_speed[mob_type2]
            else:
                chaser.vx = 0
            if mob_flies[mob_type2]:
                if chaser.y < player1.y - 4:
                    chaser.vy = mob_speed[mob_type2] * 0.7
                elif chaser.y > player1.y + 4:
                    chaser.vy = 0 - mob_speed[mob_type2] * 0.7
                else:
                    chaser.vy = 0
            elif mob_type2 == 1:
                if chaser.is_hitting_tile(CollisionDirection.BOTTOM) and Math.percent_chance(35):
                    chaser.vy = -230
            elif chaser.is_hitting_tile(CollisionDirection.BOTTOM) and (chaser.is_hitting_tile(CollisionDirection.LEFT) or chaser.is_hitting_tile(CollisionDirection.RIGHT)):
                chaser.vy = -200
game.on_update_interval(200, on_update_interval_mob_ai)
mob_type2 = 0
def attack_mobs():
    swing()
    attack_animals()
    attack_boss()
    for target in sprites.all_of_kind(SpriteKind.enemy):
        if abs(target.x - player1.x) <= 32 and abs(target.y - player1.y) <= 32:
            sprites.change_data_number_by(target, "hp", 0 - weapon_damage())
            sfx_hit()
            damage_number(target.x, target.y, weapon_damage())
            show_mob_health(target)
            # knock it back, away from you
            target.vy = -120
            if target.x < player1.x:
                target.vx = -140
            else:
                target.vx = 140
            target.start_effect(effects.spray, 120)
            if sprites.read_data_number(target, "hp") <= 0:
                mob_drops(sprites.read_data_number(target, "type"))
                sfx_mob_die()
                target.destroy(effects.disintegrate, 200)
def mob_drops(kind: number):
    if kind == 0:
        give(I_MEAT, 1)
        if Math.percent_chance(60):
            give(I_HIDE, 1)
    elif kind == 1:
        give(I_GEL, randint(1, 2))
    elif kind == 2:
        give(I_SHARD, randint(1, 2))
        if Math.percent_chance(30):
            give(I_HIDE, 1)
    elif kind == 3:
        give(I_EMBER, randint(1, 2))
    else:
        give(I_MUSHROOM, randint(1, 2))
def on_mob_touch(sprite8, otherSprite):
    if inmenu == 0:
        def on_throttle_hurt():
            hurt_player(mob_damage[difficulty] + (2 * Math.min(4, sec_dist()) if difficulty > 0 else 0))
            player1.vy = -150
            # knock the mob back so it can't hit again straight away
            if otherSprite.x < player1.x:
                otherSprite.vx = -150
            else:
                otherSprite.vx = 150
            otherSprite.vy = -100
        timer.throttle("hurt", 1000, on_throttle_hurt)
sprites.on_overlap(SpriteKind.player, SpriteKind.enemy, on_mob_touch)


# =====================================================================
#  MUSIC (a looping tune for each place, and one for night)
#  0 plains  1 jungle  2 tundra  3 night  4 caves  5 mushroom caves  6 underworld  7 title
# =====================================================================
# The songs are in the project's assets: open them in the song editor to change them.
music_songs = [assets.song("""
    songPlains
    """),
    assets.song("""
    songJungle
    """),
    assets.song("""
    songTundra
    """),
    assets.song("""
    songNight
    """),
    assets.song("""
    songCaves
    """),
    assets.song("""
    songMushroom
    """),
    assets.song("""
    songUnderworld
    """),
    assets.song("""
    songTitle
    """),
    assets.song("""
    songPlains2
    """),
    assets.song("""
    songJungle2
    """),
    assets.song("""
    songTundra2
    """),
    assets.song("""
    songNight2
    """),
    assets.song("""
    songCaves2
    """),
    assets.song("""
    songMushroom2
    """),
    assets.song("""
    songUnderworld2
    """),
    assets.song("""
    songStorm
    """),
    assets.song("""
    songSunset
    """),
    assets.song("""
    jingleSleep
    """),
    assets.song("""
    jingleDeath
    """),
    assets.song("""
    songBoss
    """),
    assets.song("""
    jingleVictory
    """)]
# Music groups: 0 plains, 1 jungle, 2 tundra, 3 night, 4 caves, 5 mushroom caves,
# 6 underworld, 7 title, 8 storm, 9 sunset/sunrise.
# Each group has one or two songs (-1 = none); one is picked at random.
group_song_a = [0, 1, 2, 3, 4, 5, 6, 7, 15, 16, 19, -1]
group_song_b = [8, 9, 10, 11, 12, 13, 14, -1, -1, -1, -1, -1]
current_music = -1
jingle_until = 0
music_want = -1
music_want_since = 0
music_last_song = -1
music_plays = 0
music_rest_until = 0
# The game calls this all the time with the music it wants for where you are; the music
# director below decides when to actually change.
def play_music(group: number):
    global music_want, music_want_since
    if group != music_want:
        music_want = group
        music_want_since = control.millis()
def music_volume():
    return Math.round(base_volume() * [0.3, 0.5, 0.75][music_level])
def base_volume():
    return [0, 25, 70, 140][sound_level]
# Pick a song for a place, taking turns when the place has two.
def choose_song(song_group: number):
    if song_group < 0 or group_song_a[song_group] < 0:
        return -1
    if group_song_b[song_group] < 0:
        return group_song_a[song_group]
    if music_last_song == group_song_a[song_group]:
        return group_song_b[song_group]
    if music_last_song == group_song_b[song_group]:
        return group_song_a[song_group]
    if Math.percent_chance(50):
        return group_song_b[song_group]
    return group_song_a[song_group]
def start_music_group(start_group: number, fade_ms: number):
    global current_music, music_last_song, music_plays, music_rest_until
    current_music = start_group
    music_plays = 0
    music_rest_until = 0
    start_song = choose_song(start_group)
    if start_song < 0:
        # a quiet place (caves at first): just fade out
        music_last_song = -1
        musicbox.stop(fade_ms)
    else:
        music_last_song = start_song
        musicbox.play(music_songs[start_song], False, fade_ms)
def on_update_interval_music_director():
    global music_plays, music_rest_until
    musicbox.set_level(music_volume())
    if music_on == 0 or control.millis() < jingle_until:
        return
    if music_want != current_music:
        # Wardens, the title and coming back from silence change at once; other changes wait a moment
        urgent = music_want == 10 or music_want == 7 or current_music == 10 or current_music < 0
        if urgent:
            start_music_group(music_want, 500)
        elif control.millis() - music_want_since > 2500:
            start_music_group(music_want, 2000)
        return
    if music_last_song >= 0 and not (musicbox.is_playing()):
        if music_plays < 1 or current_music == 10 or current_music == 7:
            # play it through once more (fights and the title keep going)
            music_plays += 1
            musicbox.play(music_songs[music_last_song], False, 50)
        elif music_rest_until == 0:
            # a short quiet rest, then something new
            music_rest_until = control.millis() + randint(6000, 16000)
        elif control.millis() >= music_rest_until:
            start_music_group(current_music, 50)
# runs in the background, so the music carries on while a dialog or menu is open
def music_director_loop():
    while True:
        on_update_interval_music_director()
        pause(500)
control.run_in_parallel(music_director_loop)
# A short tune (sleeping, dying, a relic). The normal music comes back after it.
def play_jingle(song_index: number):
    global current_music, jingle_until
    if music_on == 1:
        musicbox.play(music_songs[song_index], False, 250)
        current_music = -1
        jingle_until = control.millis() + 3500
def stop_music():
    global current_music
    current_music = -1
    musicbox.stop(500)

# =====================================================================
#  SOUND EFFECTS
# =====================================================================
# Every sound is two or more effects played together (or one after another)
# so it sounds fuller than a single beep.
def sfx_jump():
    music.play(music.create_sound_effect(WaveShape.SINE, 220, 520, 112, 0, 120, SoundExpressionEffect.NONE, InterpolationCurve.CURVE), music.PlaybackMode.IN_BACKGROUND)
    music.play(music.create_sound_effect(WaveShape.NOISE, 900, 400, 40, 0, 60, SoundExpressionEffect.NONE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
def sfx_land():
    music.play(music.create_sound_effect(WaveShape.NOISE, 300, 80, 96, 0, 70, SoundExpressionEffect.NONE, InterpolationCurve.LOGARITHMIC), music.PlaybackMode.IN_BACKGROUND)
def sfx_hurt():
    music.play(music.create_sound_effect(WaveShape.SAWTOOTH, 420, 110, 240, 0, 260, SoundExpressionEffect.VIBRATO, InterpolationCurve.CURVE), music.PlaybackMode.IN_BACKGROUND)
    music.play(music.create_sound_effect(WaveShape.NOISE, 1200, 200, 176, 0, 120, SoundExpressionEffect.NONE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
def sfx_hit():
    music.play(music.create_sound_effect(WaveShape.NOISE, 1600, 300, 224, 0, 90, SoundExpressionEffect.NONE, InterpolationCurve.LOGARITHMIC), music.PlaybackMode.IN_BACKGROUND)
    music.play(music.create_sound_effect(WaveShape.SQUARE, 240, 90, 144, 0, 90, SoundExpressionEffect.NONE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
def sfx_mob_die():
    music.play(music.create_sound_effect(WaveShape.SQUARE, 700, 60, 176, 0, 420, SoundExpressionEffect.VIBRATO, InterpolationCurve.CURVE), music.PlaybackMode.IN_BACKGROUND)
    music.play(music.create_sound_effect(WaveShape.NOISE, 2000, 100, 144, 0, 300, SoundExpressionEffect.NONE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
def sfx_menu():
    music.play(music.create_sound_effect(WaveShape.SINE, 660, 990, 96, 0, 60, SoundExpressionEffect.NONE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
def sfx_menu_select():
    music.play(music.create_sound_effect(WaveShape.SQUARE, 880, 880, 72, 0, 40, SoundExpressionEffect.NONE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
    def on_after_select_2():
        music.play(music.create_sound_effect(WaveShape.SQUARE, 1320, 1320, 64, 0, 50, SoundExpressionEffect.NONE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
    timer.after(45, on_after_select_2)
def sfx_menu_back():
    music.play(music.create_sound_effect(WaveShape.SINE, 990, 600, 80, 0, 70, SoundExpressionEffect.NONE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
def sfx_error():
    music.play(music.create_sound_effect(WaveShape.SQUARE, 200, 180, 112, 0, 120, SoundExpressionEffect.NONE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
    def on_after_error_2():
        music.play(music.create_sound_effect(WaveShape.SQUARE, 150, 140, 112, 0, 160, SoundExpressionEffect.NONE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
    timer.after(130, on_after_error_2)
# Little rising arpeggio when you make something.
def sfx_craft():
    music.play(music.create_sound_effect(WaveShape.TRIANGLE, 523, 523, 144, 0, 80, SoundExpressionEffect.NONE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
    def on_after_craft_2():
        music.play(music.create_sound_effect(WaveShape.TRIANGLE, 659, 659, 144, 0, 80, SoundExpressionEffect.NONE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
    timer.after(80, on_after_craft_2)
    def on_after_craft_3():
        music.play(music.create_sound_effect(WaveShape.TRIANGLE, 784, 784, 144, 0, 80, SoundExpressionEffect.NONE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
        music.play(music.create_sound_effect(WaveShape.SINE, 1568, 1568, 80, 0, 220, SoundExpressionEffect.TREMOLO, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
    timer.after(160, on_after_craft_3)
def sfx_pickup():
    music.play(music.create_sound_effect(WaveShape.SINE, 988, 988, 96, 0, 50, SoundExpressionEffect.NONE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
    def on_after_pickup_2():
        music.play(music.create_sound_effect(WaveShape.SINE, 1319, 1480, 96, 0, 70, SoundExpressionEffect.NONE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
    timer.after(50, on_after_pickup_2)
# Three quick crunches.
def sfx_eat():
    music.play(music.create_sound_effect(WaveShape.NOISE, 500, 150, 176, 0, 70, SoundExpressionEffect.NONE, InterpolationCurve.LOGARITHMIC), music.PlaybackMode.IN_BACKGROUND)
    def on_after_eat_2():
        music.play(music.create_sound_effect(WaveShape.NOISE, 420, 120, 160, 0, 70, SoundExpressionEffect.NONE, InterpolationCurve.LOGARITHMIC), music.PlaybackMode.IN_BACKGROUND)
    timer.after(120, on_after_eat_2)
    def on_after_eat_3():
        music.play(music.create_sound_effect(WaveShape.NOISE, 380, 100, 144, 0, 70, SoundExpressionEffect.NONE, InterpolationCurve.LOGARITHMIC), music.PlaybackMode.IN_BACKGROUND)
        music.play(music.create_sound_effect(WaveShape.SINE, 600, 900, 64, 0, 120, SoundExpressionEffect.NONE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
    timer.after(240, on_after_eat_3)
def sfx_place():
    music.play(music.create_sound_effect(WaveShape.SQUARE, 170, 60, 176, 0, 90, SoundExpressionEffect.NONE, InterpolationCurve.CURVE), music.PlaybackMode.IN_BACKGROUND)
    music.play(music.create_sound_effect(WaveShape.NOISE, 500, 100, 128, 0, 70, SoundExpressionEffect.NONE, InterpolationCurve.LOGARITHMIC), music.PlaybackMode.IN_BACKGROUND)
def sfx_death():
    music.play(music.create_sound_effect(WaveShape.TRIANGLE, 600, 60, 255, 0, 900, SoundExpressionEffect.VIBRATO, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
    music.play(music.create_sound_effect(WaveShape.NOISE, 800, 60, 144, 0, 700, SoundExpressionEffect.NONE, InterpolationCurve.LOGARITHMIC), music.PlaybackMode.IN_BACKGROUND)
# Material of a block: 0 dirt / plants, 1 stone and ore, 2 wood, 3 snow
def block_material(item2: number):
    if item2 == I_STONE or (item2 == I_BLKSTONE or (item2 == 38 or (item2 == 5 or (item2 == 6 or (item2 == 31 or (item2 >= I_COPPER_ORE and item2 <= I_GOLD_ORE)))))):
        return 1
    if item2 == I_WOOD or (item2 == 30 or (item2 >= 7 and item2 <= 10 or item2 >= I_TABLE and item2 <= I_BED)):
        return 2
    return 0
# Digging: stone clinks, wood knocks, dirt crunches. A bigger version when it breaks.
def sfx_block(item: number, broken: bool):
    if block_material(item) == 1:
        if broken:
            music.play(music.create_sound_effect(WaveShape.NOISE, 3000, 500, 240, 0, 200, SoundExpressionEffect.NONE, InterpolationCurve.LOGARITHMIC), music.PlaybackMode.IN_BACKGROUND)
            music.play(music.create_sound_effect(WaveShape.SQUARE, 1800, 1500, 96, 0, 90, SoundExpressionEffect.NONE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
            music.play(music.create_sound_effect(WaveShape.TRIANGLE, 180, 70, 160, 0, 150, SoundExpressionEffect.NONE, InterpolationCurve.CURVE), music.PlaybackMode.IN_BACKGROUND)
        else:
            music.play(music.create_sound_effect(WaveShape.SQUARE, 2100, 1800, 88, 0, 40, SoundExpressionEffect.NONE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
            music.play(music.create_sound_effect(WaveShape.NOISE, 4000, 2000, 80, 0, 30, SoundExpressionEffect.NONE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
    elif block_material(item) == 2:
        if broken:
            music.play(music.create_sound_effect(WaveShape.TRIANGLE, 320, 100, 255, 0, 200, SoundExpressionEffect.NONE, InterpolationCurve.CURVE), music.PlaybackMode.IN_BACKGROUND)
            music.play(music.create_sound_effect(WaveShape.NOISE, 900, 200, 144, 0, 150, SoundExpressionEffect.NONE, InterpolationCurve.LOGARITHMIC), music.PlaybackMode.IN_BACKGROUND)
        else:
            music.play(music.create_sound_effect(WaveShape.TRIANGLE, 280, 200, 192, 0, 60, SoundExpressionEffect.NONE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
            music.play(music.create_sound_effect(WaveShape.NOISE, 700, 400, 64, 0, 40, SoundExpressionEffect.NONE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
    elif broken:
        music.play(music.create_sound_effect(WaveShape.NOISE, 700, 90, 224, 0, 180, SoundExpressionEffect.NONE, InterpolationCurve.LOGARITHMIC), music.PlaybackMode.IN_BACKGROUND)
        music.play(music.create_sound_effect(WaveShape.TRIANGLE, 140, 60, 128, 0, 120, SoundExpressionEffect.NONE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
    else:
        music.play(music.create_sound_effect(WaveShape.NOISE, 400, 180, 120, 0, 45, SoundExpressionEffect.NONE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
# Footsteps, by what you're walking on (snow crunches softly).
def sfx_step(step_item: number, on_snow: bool):
    if on_snow:
        music.play(music.create_sound_effect(WaveShape.NOISE, 1400, 700, 48, 0, 60, SoundExpressionEffect.NONE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
    elif block_material(step_item) == 1:
        music.play(music.create_sound_effect(WaveShape.NOISE, 2400, 1600, 35, 0, 30, SoundExpressionEffect.NONE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
    elif block_material(step_item) == 2:
        music.play(music.create_sound_effect(WaveShape.TRIANGLE, 240, 200, 56, 0, 40, SoundExpressionEffect.NONE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
    else:
        music.play(music.create_sound_effect(WaveShape.NOISE, 500, 250, 42, 0, 40, SoundExpressionEffect.NONE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)

# =====================================================================
#  ANIMALS (friendly, out in the daytime)
#  0 cow (plains)  1 pig (plains, jungle)  2 chicken (plains)
#  3 snow rabbit (tundra)  4 parrot (jungle)
# =====================================================================
animal_right1 = [assets.image("""
    animalCow1
    """), assets.image("""
    animalPig1
    """), assets.image("""
    animalHen1
    """), assets.image("""
    animalRabbit1
    """), assets.image("""
    animalParrot1
    """)]
animal_right2 = [assets.image("""
    animalCow2
    """), assets.image("""
    animalPig2
    """), assets.image("""
    animalHen2
    """), assets.image("""
    animalRabbit2
    """), assets.image("""
    animalParrot2
    """)]
animal_left1 = [assets.image("""
    animalCow1L
    """), assets.image("""
    animalPig1L
    """), assets.image("""
    animalHen1L
    """), assets.image("""
    animalRabbit1L
    """), assets.image("""
    animalParrot1L
    """)]
animal_left2 = [assets.image("""
    animalCow2L
    """), assets.image("""
    animalPig2L
    """), assets.image("""
    animalHen2L
    """), assets.image("""
    animalRabbit2L
    """), assets.image("""
    animalParrot2L
    """)]
animal_speed = [18, 24, 28, 45, 35]
animal_hp = [4, 3, 2, 2, 2]
animal: Sprite = None
animal_spot: tiles.Location = None
animal_type = 0
animal_col = 0
def pick_animal_type():
    if bg_biome == 0:
        return [0, 0, 1, 2, 2][randint(0, 4)]
    if bg_biome == 1:
        return [4, 4, 1][randint(0, 2)]
    return 3
# Animals appear on the ground just off screen.
def spawn_animal():
    global animal, animal_spot, animal_type, animal_col
    animal_type = pick_animal_type()
    if Math.percent_chance(50):
        animal_col = player1.tilemap_location().column + randint(11, 17)
    else:
        animal_col = player1.tilemap_location().column - randint(11, 17)
    if animal_col >= 1 and (animal_col <= 253 and sky_row[animal_col] < 250):
        animal_spot = tiles.get_tile_location(animal_col, sky_row[animal_col] - 1)
        if not (tiles.tile_at_location_is_wall(animal_spot)):
            animal = sprites.create(animal_right1[animal_type], SpriteKind.animal)
            tiles.place_on_tile(animal, animal_spot)
            animal.ay = 500
            if animal_type == 4:
                animal.ay = 220
            sprites.set_data_number(animal, "type", animal_type)
            sprites.set_data_number(animal, "hp", animal_hp[animal_type])
            sprites.set_data_number(animal, "dir", 0)
            sprites.set_data_number(animal, "flee", 0)
def on_update_interval_animal_spawn():
    if world_gen_done == 1 and (inmenu == 0 and not (is_night())):
        if player1.tilemap_location().row <= sky_row[player1.tilemap_location().column] + 6:
            if len(sprites.all_of_kind(SpriteKind.animal)) < 5 and Math.percent_chance(45):
                spawn_animal()
game.on_update_interval(4000, on_update_interval_animal_spawn)
def set_animal_walk(critter: Sprite, walk_dir: number):
    global critter_type
    critter_type = sprites.read_data_number(critter, "type")
    sprites.set_data_number(critter, "dir", walk_dir)
    animation.stop_animation(animation.AnimationTypes.ALL, critter)
    if walk_dir > 0:
        animation.run_image_animation(critter, [animal_right1[critter_type], animal_right2[critter_type]], 250, True)
    elif walk_dir < 0:
        animation.run_image_animation(critter, [animal_left1[critter_type], animal_left2[critter_type]], 250, True)
critter_type = 0
# Animals wander about, hop over blocks, and run away after being hit.
def on_update_interval_animal_ai():
    global critter_dir
    for critter in sprites.all_of_kind(SpriteKind.animal):
        if abs(critter.x - player1.x) > 420 or abs(critter.y - player1.y) > 300:
            sprites.destroy(critter)
        elif inmenu == 1:
            critter.vx = 0
        else:
            critter_dir = sprites.read_data_number(critter, "dir")
            if sprites.read_data_number(critter, "flee") > game.runtime():
                if critter.x < player1.x:
                    critter_dir = -1
                else:
                    critter_dir = 1
            elif Math.percent_chance(25):
                critter_dir = randint(-1, 1)
            if critter_dir != sprites.read_data_number(critter, "dir"):
                set_animal_walk(critter, critter_dir)
            critter.vx = critter_dir * animal_speed[sprites.read_data_number(critter, "type")]
            if sprites.read_data_number(critter, "flee") > game.runtime():
                critter.vx = critter.vx * 2.5
            if critter.is_hitting_tile(CollisionDirection.BOTTOM) and (critter.is_hitting_tile(CollisionDirection.LEFT) or critter.is_hitting_tile(CollisionDirection.RIGHT)):
                critter.vy = -190
            elif sprites.read_data_number(critter, "type") == 4 and Math.percent_chance(15):
                critter.vy = -110
game.on_update_interval(400, on_update_interval_animal_ai)
critter_dir = 0
def animal_sound(kind: number):
    if kind == 0:
        music.play(music.create_sound_effect(WaveShape.SAWTOOTH, 190, 120, 110, 0, 650, SoundExpressionEffect.VIBRATO, InterpolationCurve.CURVE), music.PlaybackMode.IN_BACKGROUND)
    elif kind == 1:
        music.play(music.create_sound_effect(WaveShape.SQUARE, 320, 200, 90, 0, 140, SoundExpressionEffect.NONE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
    elif kind == 2:
        music.play(music.create_sound_effect(WaveShape.SQUARE, 900, 1300, 60, 0, 80, SoundExpressionEffect.NONE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
    elif kind == 3:
        music.play(music.create_sound_effect(WaveShape.SINE, 1300, 1700, 50, 0, 60, SoundExpressionEffect.NONE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
    else:
        music.play(music.create_sound_effect(WaveShape.TRIANGLE, 1500, 2300, 80, 0, 140, SoundExpressionEffect.WARBLE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
# Now and then a nearby animal makes a noise.
def on_update_interval_animal_noise():
    global noise_made
    if world_gen_done == 1 and inmenu == 0:
        noise_made = False
        for noisy in sprites.all_of_kind(SpriteKind.animal):
            if not (noise_made) and (abs(noisy.x - player1.x) < 170 and Math.percent_chance(30)):
                animal_sound(sprites.read_data_number(noisy, "type"))
                noise_made = True
game.on_update_interval(5000, on_update_interval_animal_noise)
noise_made = False
def attack_animals():
    for prey in sprites.all_of_kind(SpriteKind.animal):
        if abs(prey.x - player1.x) <= 32 and abs(prey.y - player1.y) <= 32:
            sprites.change_data_number_by(prey, "hp", 0 - (1 + Math.idiv(pick_tier(), 2)))
            sprites.set_data_number(prey, "flee", game.runtime() + 2500)
            prey.vy = -110
            sfx_hit()
            animal_sound(sprites.read_data_number(prey, "type"))
            if sprites.read_data_number(prey, "hp") <= 0:
                animal_drops(sprites.read_data_number(prey, "type"))
                prey.destroy(effects.disintegrate, 200)
def animal_drops(kind2: number):
    if kind2 == 0:
        give(I_MEAT, 2)
        give(I_HIDE, 1)
    elif kind2 == 1:
        give(I_MEAT, 2)
    elif kind2 == 2:
        give(I_MEAT, 1)
    elif kind2 == 3:
        give(I_MEAT, 1)
        if Math.percent_chance(50):
            give(I_HIDE, 1)
    else:
        give(I_MEAT, 1)

# =====================================================================
#  TITLE SCREEN AND WORLD OPTIONS
# =====================================================================
load_settings()
scene.set_background_image(assets.image("""
    bgTitle
    """))
rain_images = [img("""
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
        """),
    img("""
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
        """),
    img("""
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
        """)]
storm_chance = randint(15, 35)
def make_loading_bar():
    global statusbar
    statusbar = statusbars.create(200, 8, StatusBarKind.health)
    statusbar.value = 0
    statusbar.set_color(7, 12)
    statusbar.set_bar_border(1, 13)
    statusbar.set_label("Generating world", 1)
    statusbar.set_position(160, 200)
    statusbar.set_flag(SpriteFlag.RELATIVE_TO_CAMERA, True)
    pause(100)
def open_title_menu():
    global myMenu, title_offset
    title_entries: List[miniMenu.MenuItem] = []
    title_offset = 0
    if settings.exists("tu_save_state"):
        title_offset = 1
        title_entries.append(miniMenu.create_menu_item("Continue your world"))
    title_entries.append(miniMenu.create_menu_item("New normal world"))
    title_entries.append(miniMenu.create_menu_item("New sectional world (bigger)"))
    title_entries.append(miniMenu.create_menu_item("World options"))
    myMenu = miniMenu.create_menu_from_array(title_entries)
    if title_offset == 1:
        style_menu_look(myMenu, "A new world replaces your save", 200, 85)
    else:
        style_menu_look(myMenu, "Choose a world", 200, 70)
    myMenu.y = 150
    def on_title_pick(selection, selectedIndex):
        sprites.destroy_all_sprites_of_kind(SpriteKind.mini_menu)
        if selectedIndex - title_offset == -1:
            continue_world()
        elif selectedIndex - title_offset == 0:
            start_world(1)
        elif selectedIndex - title_offset == 1:
            open_size_menu()
        else:
            open_world_options()
    myMenu.on_button_pressed(controller.A, on_title_pick)
title_offset = 0
def open_world_options():
    global myMenu
    myMenu = miniMenu.create_menu(miniMenu.create_menu_item("Caves: " + amount_names[cave_amount]),
        miniMenu.create_menu_item("Ores: " + amount_names[ore_amount]),
        miniMenu.create_menu_item("Biome size: " + size_names[biome_size]),
        miniMenu.create_menu_item("Difficulty: " + difficulty_names[difficulty]),
        miniMenu.create_menu_item("Back"))
    style_menu_look(myMenu, "World options", 180, 100)
    myMenu.y = 150
    def on_option_pick(selection9, selectedIndex9):
        global cave_amount, ore_amount, biome_size, difficulty
        sprites.destroy_all_sprites_of_kind(SpriteKind.mini_menu)
        if selectedIndex9 == 0:
            cave_amount = (cave_amount + 1) % 3
        elif selectedIndex9 == 1:
            ore_amount = (ore_amount + 1) % 3
        elif selectedIndex9 == 2:
            biome_size = (biome_size + 1) % 3
        elif selectedIndex9 == 3:
            difficulty = (difficulty + 1) % 4
        save_settings()
        if selectedIndex9 == 4:
            open_title_menu()
        else:
            open_world_options()
    myMenu.on_button_pressed(controller.A, on_option_pick)
def open_size_menu():
    global myMenu
    myMenu = miniMenu.create_menu(miniMenu.create_menu_item("4 sections"),
        miniMenu.create_menu_item("6 sections"),
        miniMenu.create_menu_item("8 sections"),
        miniMenu.create_menu_item("Custom size"))
    style_menu_look(myMenu, "How big?", 180, 90)
    myMenu.y = 150
    def on_size_pick(selection6, selectedIndex6):
        sprites.destroy_all_sprites_of_kind(SpriteKind.mini_menu)
        if selectedIndex6 == 0:
            start_world(4)
        elif selectedIndex6 == 1:
            start_world(6)
        elif selectedIndex6 == 2:
            start_world(8)
        else:
            start_world(Math.max(2, Math.min(99, game.ask_for_number("How many sections? (2-99)", 2))))
    myMenu.on_button_pressed(controller.A, on_size_pick)
def start_world(sections: number):
    global secworld, secnum, world, tilemaps, tilemap_1, load_p, DAY_LENGTH, world_seed, spawn_col, jungle_home, tundra_home
    if loading_save == 0:
        play_intro()
    make_loading_bar()
    if loading_save == 0:
        world_seed = randint(1, 2000000000)
    gen_reseed(world_seed)
    spawn_col = 127
    jungle_home = wrand(0, sections - 1)
    tundra_home = wrand(0, sections - 1)
    if sections > 1 and tundra_home == jungle_home:
        tundra_home = (jungle_home + wrand(1, sections - 1)) % sections
    DAY_LENGTH = day_minutes_options[day_option] * 60
    secnum = sections
    sprites.destroy_all_sprites_of_kind(SpriteKind.title_fx)
    init_explored()
    walls.reset(Math.max(1, secnum))
    world = 0
    load_p = 100 / (8 * sections)
    if sections == 1:
        secworld = 0
        tilemap_1 = tilemap("""
    level4
    """)
        tiles.set_current_tilemap(tilemap_1)
        world_gen()
    else:
        secworld = 1
        tilemaps = []
        for index43 in range(sections):
            tilemaps.append(tilemap("""
    level4
    """))
        for index44 in range(sections):
            tiles.set_current_tilemap(tilemaps[world])
            world_gen()
            world += 1
    makeplayer()
    if loading_save == 1:
        apply_save()
    else:
        save_game(False)

# =====================================================================
#  STRUCTURES
#  Warden shrines (jungle and tundra surface), the Gloom vault (deep caves),
#  the Cinder forge (underworld), lost expedition camps and buried ruins.
# =====================================================================
def make_structures():
    reset_used_space()
    # sectional worlds: a temple is sure to be in its home section, elsewhere only sometimes
    if secworld == 0 or world == jungle_home or wchance(20):
        make_dungeon_surface(0)
    if secworld == 0 or world == tundra_home or wchance(20):
        make_dungeon_surface(1)
    make_dungeon_gloom()
    make_dungeon_cinder()
    if world == 0:
        make_watchtower()
    for camp_i in range(wrand(2, 3)):
        make_camp()
    for ruin_i in range(3 + wrand(0, 2)):
        make_themed_ruin()
    for crystal_i in range(3 + ore_amount * 2):
        make_vein(assets.tile("""
    oreCrystal
    """), assets.tile("""
    myTile16
    """), wrand(170, 208))
# A brick room: walls all round, the old back wall inside, and a door on each side.
def build_room(rx: number, ry: number, rw: number, rh: number, wall_tile: Image, door_height: number):
    for room_dy in range(rh):
        for room_dx in range(rw):
            if rx + room_dx >= 1 and (rx + room_dx <= 253 and (ry + room_dy >= 1 and ry + room_dy <= 253)):
                if room_dx == 0 or room_dx == rw - 1 or room_dy == 0 or room_dy == rh - 1:
                    tiles.set_tile_at(tiles.get_tile_location(rx + room_dx, ry + room_dy), wall_tile)
                else:
                    tiles.set_tile_at(tiles.get_tile_location(rx + room_dx, ry + room_dy), assets.tile("""
    ruinBg
    """))
    for door_dy in range(door_height):
        if rx >= 1:
            tiles.set_tile_at(tiles.get_tile_location(rx, ry + rh - 2 - door_dy), assets.tile("""
    ruinBg
    """))
        if rx + rw - 1 <= 253:
            tiles.set_tile_at(tiles.get_tile_location(rx + rw - 1, ry + rh - 2 - door_dy), assets.tile("""
    ruinBg
    """))
# Fills empty space under a building so it never floats.
def fill_under(fcol2: number, frow2: number, fill_tile: Image):
    for under_i in range(10):
        if frow2 + under_i <= 253 and not (tiles.tile_at_location_is_wall(tiles.get_tile_location(fcol2, frow2 + under_i))):
            if tile_is(tiles.get_tile_location(fcol2, frow2 + under_i), assets.tile("""
    transparency16
    """)) or (tile_is(tiles.get_tile_location(fcol2, frow2 + under_i), assets.tile("""
    myTile44
    """)) or tile_is(tiles.get_tile_location(fcol2, frow2 + under_i), assets.tile("""
    myTile50
    """))):
                tiles.set_tile_at(tiles.get_tile_location(fcol2, frow2 + under_i), fill_tile)
shrine_cols: List[number] = []
shrine_col = 0
shrine_floor = 0
# A stepped temple on the surface in the middle of a jungle or tundra strip.
def make_shrine(shrine_biome: number):
    global shrine_cols, shrine_col, shrine_floor, shrine_wall
    shrine_cols = []
    for scan_col in range(200):
        if biome_map[scan_col + 25] == shrine_biome:
            shrine_cols.append(scan_col + 25)
    # the first section always gets both shrines, even if that biome is missing there
    if len(shrine_cols) < 20 and world == 0:
        shrine_cols = []
        for fallback_col in range(40):
            if shrine_biome == 1:
                shrine_cols.append(30 + fallback_col)
            else:
                shrine_cols.append(185 + fallback_col)
    if len(shrine_cols) >= 20:
        shrine_col = shrine_cols[Math.idiv(len(shrine_cols), 2)] - 7
        shrine_floor = heights[shrine_col + 7]
        if shrine_biome == 1:
            shrine_wall = assets.tile("""
    ruinMoss
    """)
        else:
            shrine_wall = assets.tile("""
    ruinIce
    """)
        # cut away any hill above the temple
        for cut_dx in range(15):
            for cut_dy in range(14):
                if shrine_floor - 8 - cut_dy >= 1:
                    tiles.set_tile_at(tiles.get_tile_location(shrine_col + cut_dx, shrine_floor - 8 - cut_dy), assets.tile("""
    transparency16
    """))
        build_room(shrine_col, shrine_floor - 7, 15, 8, shrine_wall, 3)
        for base_dx in range(15):
            fill_under(shrine_col + base_dx, shrine_floor + 1, shrine_wall)
        # stepped roof
        for roof_step in range(3):
            for roof_dx in range(13 - roof_step * 4):
                tiles.set_tile_at(tiles.get_tile_location(shrine_col + 1 + roof_step * 2 + roof_dx, shrine_floor - 8 - roof_step), shrine_wall)
        if shrine_biome == 1:
            tiles.set_tile_at(tiles.get_tile_location(shrine_col + 7, shrine_floor - 1), assets.tile("""
    altarThorn
    """))
        else:
            tiles.set_tile_at(tiles.get_tile_location(shrine_col + 7, shrine_floor - 1), assets.tile("""
    altarFrost
    """))
        tiles.set_tile_at(tiles.get_tile_location(shrine_col + 3, shrine_floor - 1), assets.tile("""
    crate
    """))
        tiles.set_tile_at(tiles.get_tile_location(shrine_col + 11, shrine_floor - 1), assets.tile("""
    torch
    """))
        tiles.set_tile_at(tiles.get_tile_location(shrine_col + 4, shrine_floor - 1), assets.tile("""
    torch
    """))
shrine_wall: Image = None
vault_x = 0
vault_y = 0
vault_found = 0
def is_cave_spot(ccol2: number, crow2: number):
    return terrain.cave_air(ccol2, crow2)
# The Gloom vault: a big sealed hall deep in the caves, inside its own cavern.
def make_vault():
    global vault_x, vault_y, vault_found
    vault_found = 0
    vault_x = wrand(30, 205)
    vault_y = wrand(150, 180)
    for vault_try in range(40):
        try_x = wrand(30, 205)
        try_y = wrand(145, 185)
        if vault_found == 0 and is_cave_spot(try_x, try_y):
            vault_x = try_x - 8
            vault_y = try_y - 4
            vault_found = 1
    carve_blob(vault_x + 8, vault_y + 4, 16, 7, assets.tile("""
    myTile34
    """))
    build_room(vault_x, vault_y, 17, 8, assets.tile("""
    ruinBrick
    """), 3)
    for vault_base in range(17):
        fill_under(vault_x + vault_base, vault_y + 8, assets.tile("""
    ruinBrick
    """))
    tiles.set_tile_at(tiles.get_tile_location(vault_x + 8, vault_y + 6), assets.tile("""
    altarGloom
    """))
    tiles.set_tile_at(tiles.get_tile_location(vault_x + 3, vault_y + 6), assets.tile("""
    crate
    """))
    tiles.set_tile_at(tiles.get_tile_location(vault_x + 13, vault_y + 6), assets.tile("""
    crate
    """))
    tiles.set_tile_at(tiles.get_tile_location(vault_x + 5, vault_y + 6), assets.tile("""
    crystalLamp
    """))
    tiles.set_tile_at(tiles.get_tile_location(vault_x + 11, vault_y + 6), assets.tile("""
    crystalLamp
    """))
    tiles.set_tile_at(tiles.get_tile_location(vault_x + 10, vault_y + 6), assets.tile("""
    skeleton
    """))
try_x = 0
try_y = 0
forge_col = 0
forge_floor = 0
camp_col = 0
camp_done = 0
# A lost expedition camp: tent, campfire, a supply crate and a journal page.
def make_camp():
    global camp_col, camp_done
    camp_done = 0
    for camp_try in range(40):
        camp_col = wrand(20, 225)
        if camp_done == 0 and not (space_taken(camp_col, heights[camp_col] - 3, camp_col + 5, heights[camp_col])) and (heights[camp_col] == heights[camp_col + 5] and (heights[camp_col + 1] == heights[camp_col] and (heights[camp_col + 2] == heights[camp_col] and (heights[camp_col + 3] == heights[camp_col] and heights[camp_col + 4] == heights[camp_col])))):
            camp_done = 1
            tiles.set_tile_at(tiles.get_tile_location(camp_col, heights[camp_col] - 1), assets.tile("""
    lorePost
    """))
            tiles.set_tile_at(tiles.get_tile_location(camp_col + 1, heights[camp_col] - 2), assets.tile("""
    tentTL
    """))
            tiles.set_tile_at(tiles.get_tile_location(camp_col + 2, heights[camp_col] - 2), assets.tile("""
    tentTR
    """))
            tiles.set_tile_at(tiles.get_tile_location(camp_col + 1, heights[camp_col] - 1), assets.tile("""
    tentBL
    """))
            tiles.set_tile_at(tiles.get_tile_location(camp_col + 2, heights[camp_col] - 1), assets.tile("""
    tentBR
    """))
            tiles.set_tile_at(tiles.get_tile_location(camp_col + 4, heights[camp_col] - 1), assets.tile("""
    campfire
    """))
            tiles.set_tile_at(tiles.get_tile_location(camp_col + 5, heights[camp_col] - 1), assets.tile("""
    crate
    """))
ruin_x = 0
ruin_y = 0
# A small buried room somewhere in the stone with a crate (and sometimes a note).
def make_ruin():
    global ruin_x, ruin_y
    ruin_x = wrand(20, 225)
    ruin_y = wrand(95, 195)
    build_room(ruin_x, ruin_y, 9, 5, assets.tile("""
    ruinBrick
    """), 2)
    tiles.set_tile_at(tiles.get_tile_location(ruin_x + 3, ruin_y + 3), assets.tile("""
    crate
    """))
    if wchance(60):
        tiles.set_tile_at(tiles.get_tile_location(ruin_x + 7, ruin_y + 3), assets.tile("""
    skeleton
    """))
    if wchance(40):
        tiles.set_tile_at(tiles.get_tile_location(ruin_x + 5, ruin_y + 3), assets.tile("""
    lorePost
    """))
    else:
        tiles.set_tile_at(tiles.get_tile_location(ruin_x + 5, ruin_y + 3), assets.tile("""
    torch
    """))

# ---------------- Loot crates ----------------
loot_items = [I_TORCH, I_COPPER_BAR, I_IRON_BAR, I_COOKED, I_TONIC, I_CRYSTAL, I_GOLD_BAR, I_BRICK]
loot_counts = [6, 3, 2, 2, 1, 2, 2, 6]
relic_items = [I_SWIFT_BOOTS, I_LUCKY_COIN, I_HEARTH, I_CLAWS]
relic_info = ["Swift boots: you run faster", "Lucky coin: more ore when you mine", "Hearth stone: the cold hurts less", "Climbing claws: tap up on a wall to climb"]
loot_pick = 0
def open_crate(crate_loc: tiles.Location):
    global loot_pick
    if tile_is(crate_loc.get_neighboring_location(CollisionDirection.LEFT), assets.tile("""
    ruinBg
    """)) or tile_is(crate_loc.get_neighboring_location(CollisionDirection.RIGHT), assets.tile("""
    ruinBg
    """)):
        tiles.set_tile_at(crate_loc, assets.tile("""
    ruinBg
    """))
    else:
        tiles.set_tile_at(crate_loc, assets.tile("""
    transparency16
    """))
    record_change(crate_loc)
    music.play(music.create_sound_effect(WaveShape.SQUARE, 300, 700, 60, 0, 250, SoundExpressionEffect.NONE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
    select.start_effect(effects.confetti, 300)
    if crate_theme(crate_loc) >= 0:
        themed_loot(crate_theme(crate_loc))
    for loot_roll in range(2 + Math.min(2, sec_dist())):
        if crate_loc.row > 120:
            loot_pick = randint(2, 7)
        else:
            loot_pick = randint(0, 4)
        give(loot_items[loot_pick], loot_counts[loot_pick])
    if Math.percent_chance(15 + 5 * Math.min(3, sec_dist())) or crate_loc.row > 120 and Math.percent_chance(15):
        give_relic()
    block_changed(crate_loc)
relic_left: List[number] = []
def give_relic():
    global relic_left, loot_pick
    relic_left = []
    for relic_i in range(len(relic_items)):
        if inv[relic_items[relic_i]] == 0:
            relic_left.append(relic_i)
    if len(relic_left) > 0:
        loot_pick = relic_left._pick_random()
        give(relic_items[loot_pick], 1)
        play_jingle(20)
        player1.say_text("Relic! " + relic_info[loot_pick], 3500)
    else:
        give(I_GOLD_BAR, 3)

# ---------------- The lost expedition's journal ----------------
lore_titles = ["The watchtower", "Four giants", "Locked doors", "The Bramble Heart", "The Rime Warden", "The Gloom Lantern", "The forge below", "The last page"]
lore_pages = ["Survey log, day 1. The Northern Pass closed behind us in the night. All eleven of us made it through, but nobody is going home until we find another way out. We built this tower to watch the land. I left supplies in the crate. Don't waste the torches.  - M.",
    "Day 6. Nothing here matches the old stories. There are ruins everywhere, older than any kingdom I know, and every carving shows the same four giants: one of thorns, one of frost, one of shadow and one of fire. We call them the Wardens.",
    "Day 11. Every Warden sleeps at the bottom of a dungeon. The doors are locked, but the builders hid a key in the last room before each one. Some of us think the Wardens guard a treasure. I think they are guarding the land itself.",
    "Day 15. The jungle temple's altar wants a Thorn idol: slime gel pressed into old temple brick. We carved one and the Bramble Heart woke up roaring. We got away with its core. It still glows like a heartbeat.",
    "Day 23. The Bramble core, set in frost shards, makes a Frost idol. The Rime Warden's cold goes straight through any coat, so face it next to a fire. Its core is covered in stars I have never seen.",
    "Day 31. Deep crystal, cut with the Rime core, makes a Gloom idol. Down here the Gloom Lantern carries the only light and uses it as bait. The others went back to camp. I am writing this by its glow.",
    "Day 40. The last Warden sleeps in a forge at the bottom of the world. Embers and the Gloom core make the Cinder idol. With every Warden that falls, the land gets quieter, and the map in my head gets clearer.",
    "Last page. The Uncharted isn't unmapped by accident. The Wardens hid it, and each one we beat gave a piece of it back. When all four fall, the map will be finished and the pass may open again. If you are reading this, finish what I started.  - M."]
lore_scraps = ["A torn note: 'If your HEAT bar drops low, get to a fire. Campfires beat torches.'",
    "A torn note: 'Rations for 4 days. Someone keeps humming the same song all night.'",
    "A torn note: 'Jungle slimes only come out at night. Bring a sword.'",
    "A torn note: 'Crystal grows in the deepest stone. An iron pickaxe will cut it.'",
    "A torn note: 'Sleep in a bed and the night is over. Best thing we ever built.'",
    "A torn note: 'Frost wisps drop shards. The tundra at night is the place to find them.'",
    "A torn note: 'Imps carry embers. The underworld is very hot, so wear the lava charm.'",
    "A torn note: 'The mushroom caves glow on their own. The spores make you sneeze.'"]
found_pages = [0, 0, 0, 0, 0, 0, 0, 0]
sign_keys: List[number] = []
sign_pages: List[number] = []
general_pages = [1, 2]
def pages_found():
    global page_total
    page_total = 0
    for page_flag in found_pages:
        page_total += page_flag
    return page_total
page_total = 0
# Which page belongs to this sign? The watchtower and each dungeon have their own page;
# other signs give the next story page you haven't found, then short scraps.
def sign_page(sign_loc: tiles.Location):
    global next_sign_page
    sign_key = world * 65536 + sign_loc.row * 256 + sign_loc.column
    if sign_keys.index_of(sign_key) >= 0:
        return sign_pages[sign_keys.index_of(sign_key)]
    next_sign_page = -1
    # the watchtower's sign (the tower stands left of where you start, or right if something was in the way)
    if world == 0 and (sign_loc.column == spawn_col - 6 or sign_loc.column == spawn_col + 10) and sign_loc.row < 120:
        next_sign_page = 0
    for dungeon_theme in range(4):
        if tile_is(sign_loc.get_neighboring_location(CollisionDirection.BOTTOM), dungeon_walls[dungeon_theme]):
            next_sign_page = 3 + dungeon_theme
    # the last journal page waits beside the final altar
    for altar_dx in range(17):
        if tile_is(tiles.get_tile_location(Math.constrain(sign_loc.column - 8 + altar_dx, 0, 254), sign_loc.row), assets.tile("""
    altarCinder
    """)):
            next_sign_page = 7
    if next_sign_page < 0:
        for general_page in general_pages:
            if next_sign_page < 0 and found_pages[general_page] == 0 and sign_pages.index_of(general_page) < 0:
                next_sign_page = general_page
    if next_sign_page < 0:
        next_sign_page = 100 + sign_key % len(lore_scraps)
    sign_keys.append(sign_key)
    sign_pages.append(next_sign_page)
    return next_sign_page
next_sign_page = 0
def read_sign(read_loc: tiles.Location):
    page_here = sign_page(read_loc)
    if page_here >= 100:
        show_scrap(page_here - 100)
    else:
        if found_pages[page_here] == 0:
            found_pages[page_here] = 1
            popup("New journal page!")
        show_page(page_here)
def show_scrap(scrap_index: number):
    global inmenu
    inmenu = 1
    sfx_menu_select()
    def on_show_scrap():
        show_text(lore_scraps[scrap_index], DialogLayout.BOTTOM)
        close_menus()
    timer.after(20, on_show_scrap)
def show_page(page_index: number):
    global inmenu
    inmenu = 1
    sfx_menu_select()
    def on_show_page():
        show_text("JOURNAL PAGE " + str(page_index + 1) + " - " + lore_titles[page_index] + "\n" + lore_pages[page_index], DialogLayout.FULL)
        close_menus()
    timer.after(20, on_show_page)
# Expedition log: Wardens and pages found so far.
def open_journal():
    global myMenu
    open_menu_start()
    journal_entries: List[miniMenu.MenuItem] = []
    journal_entries.append(miniMenu.create_menu_item("Wardens defeated " + str(wardens_beaten[0] + wardens_beaten[1] + wardens_beaten[2] + wardens_beaten[3]) + "/4    Pages " + str(pages_found()) + "/" + str(len(lore_pages))))
    for warden_i in range(4):
        if wardens_beaten[warden_i] == 1:
            journal_entries.append(miniMenu.create_menu_item(boss_names[warden_i] + ": defeated", item_icons[I_CORE + warden_i]))
        else:
            journal_entries.append(miniMenu.create_menu_item(boss_names[warden_i] + ": asleep in the " + boss_hint[warden_i], item_icons[I_IDOL + warden_i]))
    journal_pages: List[number] = []
    for page_i in range(len(lore_pages)):
        if found_pages[page_i] == 1:
            journal_pages.append(page_i)
            journal_entries.append(miniMenu.create_menu_item("Page " + str(page_i + 1) + ": " + lore_titles[page_i], assets.image("""
    itemPage
    """)))
    myMenu = miniMenu.create_menu_from_array(journal_entries)
    style_menu(myMenu, "Expedition log   A: read   B: close", 300, 180)
    def on_journal_pick(selection16, selectedIndex16):
        if selectedIndex16 >= 5:
            sprites.destroy_all_sprites_of_kind(SpriteKind.mini_menu)
            show_page(journal_pages[selectedIndex16 - 5])
    myMenu.on_button_pressed(controller.A, on_journal_pick)
def on_j_key_pressed():
    if inmenu == 0 and world_gen_done == 1:
        open_journal()
browserEvents.J.on_event(browserEvents.KeyEvent.PRESSED, on_j_key_pressed)

# =====================================================================
#  WARDENS (bosses)
#  0 Bramble Heart: hops and sprays thorns          (jungle shrine)
#  1 Rime Warden: drops icicles and freezes the air  (tundra shrine)
#  2 Gloom Lantern: puts out your light, blinks and dashes (deep cave vault)
#  3 Cinder Colossus: fire bursts, heat, calls imps  (underworld forge)
# =====================================================================
warden: Sprite = None
boss_type = -1
boss_bar: StatusBarSprite = None
boss_label: TextSprite = None
boss_clock = 0
boss_rage = False
boss_bullet: Sprite = None
wardens_beaten = [0, 0, 0, 0]
boss_names = ["Bramble Heart", "Rime Warden", "Gloom Lantern", "Cinder Colossus"]
boss_hint = ["jungle shrine", "tundra shrine", "deep cave vault", "underworld forge"]
boss_frames1 = [assets.image("""
    bossThorn1
    """), assets.image("""
    bossRime1
    """), assets.image("""
    bossGloom1
    """), assets.image("""
    bossCinder1
    """)]
boss_frames2 = [assets.image("""
    bossThorn2
    """), assets.image("""
    bossRime2
    """), assets.image("""
    bossGloom2
    """), assets.image("""
    bossCinder2
    """)]
boss_shot_images = [assets.image("""
    shotThorn
    """), assets.image("""
    shotIce
    """), assets.image("""
    shotGloom
    """), assets.image("""
    shotFire
    """)]
boss_altars = [assets.tile("""
    altarThorn
    """), assets.tile("""
    altarFrost
    """), assets.tile("""
    altarGloom
    """), assets.tile("""
    altarCinder
    """)]
boss_max_hp = [60, 90, 120, 160]
boss_touch = [10, 12, 12, 16]
boss_power = [0.4, 0.7, 1, 1.4]
reward_info = ["Vine boots: jump again in mid-air", "Rime cloak: the cold can't hurt you", "Gloom lens: your light reaches much further", "Cinder pickaxe: the fastest pickaxe"]
found_altar = 0
def altar_kind(altar_loc: tiles.Location):
    global found_altar
    found_altar = -1
    for altar_i in range(4):
        if tile_is(altar_loc, boss_altars[altar_i]):
            found_altar = altar_i
    return found_altar
def use_altar(altar_type: number, altar_spot: tiles.Location):
    if warden:
        player1.say_text("A Warden is already awake!", 1500)
    elif inv[I_IDOL + altar_type] <= 0:
        sfx_error()
        player1.say_text("The altar hums. It wants a " + item_names[I_IDOL + altar_type] + ".", 2500)
    else:
        inv[I_IDOL + altar_type] = inv[I_IDOL + altar_type] - 1
        mark_hud_dirty()
        wake_boss(altar_type, altar_spot)
def wake_boss(wake_type: number, wake_spot: tiles.Location):
    global warden, boss_type, boss_bar, boss_label, boss_clock
    boss_type = wake_type
    boss_clock = 0
    scene.camera_shake(4, 800)
    music.play(music.create_sound_effect(WaveShape.SAWTOOTH, 60, 300, 200, 0, 900, SoundExpressionEffect.VIBRATO, InterpolationCurve.CURVE), music.PlaybackMode.IN_BACKGROUND)
    warden = sprites.create(boss_frames1[wake_type], SpriteKind.boss)
    warden.set_position(wake_spot.x, wake_spot.y - 40)
    warden.z = 45
    animation.run_image_animation(warden, [boss_frames1[wake_type], boss_frames2[wake_type]], 350, True)
    if wake_type == 0:
        warden.ay = 500
    else:
        warden.set_flag(SpriteFlag.GHOST_THROUGH_WALLS, True)
    warden.start_effect(effects.halo, 1000)
    boss_bar = statusbars.create(120, 6, StatusBarKind.boss_hp)
    boss_bar.max = Math.round(boss_max_hp[wake_type] * (1 + 0.25 * Math.max(0, difficulty - 2)))
    boss_bar.value = boss_bar.max
    boss_bar.set_color(2, 12)
    boss_bar.set_bar_border(1, 15)
    boss_bar.set_position(250, 22)
    boss_label = textsprite.create(boss_names[wake_type], 0, 1)
    boss_label.set_outline(1, 15)
    boss_label.set_flag(SpriteFlag.RELATIVE_TO_CAMERA, True)
    boss_label.set_flag(SpriteFlag.GHOST, True)
    boss_label.set_position(250, 11)
    boss_label.z = 151
    mark_light_dirty()
    player1.say_text(boss_names[wake_type] + " awakens!", 2000)
# Removes the Warden's bar, name and shots (the Warden itself is removed by the caller).
def clear_boss():
    global warden, boss_type
    sprites.destroy(boss_bar)
    sprites.destroy(boss_label)
    sprites.destroy_all_sprites_of_kind(SpriteKind.boss_shot)
    warden = None
    boss_type = -1
    mark_light_dirty()
# The Warden goes back to sleep (you ran away, died or changed section). You get the idol back.
def boss_leave():
    inv[I_IDOL + boss_type] = inv[I_IDOL + boss_type] + 1
    sprites.destroy(warden)
    clear_boss()
    player1.say_text("The Warden went back to sleep. You kept the idol.", 2500)
    mark_hud_dirty()
defeated_kind = 0
first_win = False
def defeat_boss():
    global defeated_kind, first_win
    defeated_kind = boss_type
    first_win = wardens_beaten[defeated_kind] == 0
    wardens_beaten[defeated_kind] = 1
    warden.destroy(effects.disintegrate, 600)
    clear_boss()
    scene.camera_shake(5, 900)
    play_jingle(20)
    give(I_CORE + defeated_kind, 1)
    if inv[I_VINE_BOOTS + defeated_kind] == 0:
        give(I_VINE_BOOTS + defeated_kind, 1)
    def on_after_win():
        global inmenu
        inmenu = 1
        if first_win:
            show_splash(boss_names[defeated_kind] + " is defeated!", reward_info[defeated_kind])
        else:
            show_splash(boss_names[defeated_kind] + " is defeated!", "It left its core behind.")
        if first_win and wardens_beaten[0] + wardens_beaten[1] + wardens_beaten[2] + wardens_beaten[3] == 4:
            show_text("THE MAP IS COMPLETE\nAll four Wardens have fallen, and the last lines of the map draw themselves in your mind. Far to the north, rocks shift: the Northern Pass is open again. But this land is yours now. Keep exploring!", DialogLayout.CENTER)
        close_menus()
    timer.after(700, on_after_win)
def attack_boss():
    if warden and (abs(warden.x - player1.x) <= 40 and abs(warden.y - player1.y) <= 40):
        def on_throttle_boss_hit():
            if warden:
                boss_bar.value += 0 - weapon_damage()
                damage_number(warden.x, warden.y - 12, weapon_damage())
                sfx_hit()
                warden.start_effect(effects.spray, 150)
                if boss_bar.value <= 0:
                    defeat_boss()
        timer.throttle("bosshit", 250, on_throttle_boss_hit)
# Shots: thorns, icicles, gloom orbs and fireballs.
def boss_fire(fire_x: number, fire_y: number, fire_vx: number, fire_vy: number, fire_ay: number):
    global boss_bullet
    boss_bullet = sprites.create(boss_shot_images[boss_type], SpriteKind.boss_shot)
    boss_bullet.set_position(fire_x, fire_y)
    boss_bullet.vx = fire_vx
    boss_bullet.vy = fire_vy
    boss_bullet.ay = fire_ay
    boss_bullet.lifespan = 3500
    boss_bullet.z = 46
    if boss_type == 1 or boss_type == 2:
        boss_bullet.set_flag(SpriteFlag.GHOST_THROUGH_WALLS, True)
        boss_bullet.lifespan = 2200
aim_angle = 0
def boss_fire_at_player(aim_speed: number, aim_offset: number):
    global aim_angle
    aim_angle = Math.atan2(player1.y - warden.y, player1.x - warden.x) + aim_offset
    boss_fire(warden.x, warden.y, Math.cos(aim_angle) * aim_speed, Math.sin(aim_angle) * aim_speed, 0)
def toward_player(chase_speed: number):
    if warden.x < player1.x - 4:
        return chase_speed
    elif warden.x > player1.x + 4:
        return 0 - chase_speed
    return 0
def thorn_ai():
    if warden.is_hitting_tile(CollisionDirection.BOTTOM):
        warden.vx = 0
        if boss_clock % 1500 == 0 or boss_rage and boss_clock % 1500 == 800:
            warden.vy = -300
            warden.vx = toward_player(90)
    if boss_clock % 2500 == 0:
        for thorn_i in range(5):
            boss_fire(warden.x, warden.y - 8, -120 + thorn_i * 60, -220, 350)
        music.play(music.create_sound_effect(WaveShape.NOISE, 900, 300, 120, 0, 200, SoundExpressionEffect.NONE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
def rime_ai():
    warden.vx = Math.constrain((player1.x + Math.sin(boss_clock / 900) * 70 - warden.x) * 1.5, -90, 90)
    warden.vy = Math.constrain((player1.y - 72 - warden.y) * 1.5, -90, 90)
    if boss_clock % 1800 == 0 or boss_rage and boss_clock % 1800 == 900:
        for ice_i in range(3):
            boss_fire(player1.x - 48 + ice_i * 48 + randint(-10, 10), player1.y - 120, 0, 120, 140)
        music.play(music.create_sound_effect(WaveShape.TRIANGLE, 2500, 1800, 90, 0, 250, SoundExpressionEffect.WARBLE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
def gloom_ai():
    global aim_angle
    if boss_clock % 3000 == 0:
        # blink to a new spot next to the player
        if Math.percent_chance(50):
            warden.set_position(player1.x + 90, player1.y - randint(10, 50))
        else:
            warden.set_position(player1.x - 90, player1.y - randint(10, 50))
        warden.vx = 0
        warden.vy = 0
        warden.start_effect(effects.halo, 400)
        music.play(music.create_sound_effect(WaveShape.SINE, 200, 1200, 80, 0, 300, SoundExpressionEffect.NONE, InterpolationCurve.CURVE), music.PlaybackMode.IN_BACKGROUND)
    elif boss_clock % 3000 == 1200:
        aim_angle = Math.atan2(player1.y - warden.y, player1.x - warden.x)
        if boss_rage:
            warden.vx = Math.cos(aim_angle) * 190
            warden.vy = Math.sin(aim_angle) * 190
        else:
            warden.vx = Math.cos(aim_angle) * 150
            warden.vy = Math.sin(aim_angle) * 150
    elif boss_clock % 3000 == 2100 or boss_rage and boss_clock % 3000 == 2600:
        boss_fire_at_player(90, -0.3)
        boss_fire_at_player(90, 0)
        boss_fire_at_player(90, 0.3)
    else:
        warden.vx = warden.vx * 0.92
        warden.vy = warden.vy * 0.92
    if boss_clock % 300 == 0:
        mark_light_dirty()
def cinder_ai():
    if boss_rage:
        warden.vx = toward_player(45)
    else:
        warden.vx = toward_player(30)
    warden.vy = Math.constrain((player1.y - 64 - warden.y) * 0.8, -40, 40)
    if boss_clock % 2000 == 0:
        for fire_i in range(8):
            boss_fire(warden.x, warden.y, Math.cos(fire_i * 0.785) * 70, Math.sin(fire_i * 0.785) * 70, 0)
        music.play(music.create_sound_effect(WaveShape.NOISE, 400, 80, 160, 0, 400, SoundExpressionEffect.NONE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
    elif boss_clock % 2000 == 1000:
        boss_fire_at_player(110, -0.2)
        boss_fire_at_player(110, 0.2)
    if boss_rage and (boss_clock % 4000 == 0 and len(sprites.all_of_kind(SpriteKind.enemy)) < 3):
        spawn_imp_at(warden.x, warden.y + 20)
imp: Sprite = None
def spawn_imp_at(imp_x: number, imp_y: number):
    global imp
    imp = sprites.create(mob_frames1[3], SpriteKind.enemy)
    imp.set_position(imp_x, imp_y)
    sprites.set_data_number(imp, "type", 3)
    sprites.set_data_number(imp, "hp", mob_hp[3])
    animation.run_image_animation(imp, [mob_frames1[3], mob_frames2[3]], 300, True)
    add_eyes(imp, 3)
def on_update_interval_boss():
    global boss_clock, boss_rage
    if warden and world_gen_done == 1:
        if inmenu == 1:
            warden.vx = 0
            if boss_type != 0:
                warden.vy = 0
        elif abs(warden.x - player1.x) > 420 or abs(warden.y - player1.y) > 320:
            boss_leave()
        else:
            boss_clock += 100
            boss_rage = boss_bar.value * 2 < boss_bar.max
            if boss_type == 0:
                thorn_ai()
            elif boss_type == 1:
                rime_ai()
            elif boss_type == 2:
                gloom_ai()
            else:
                cinder_ai()
game.on_update_interval(100, on_update_interval_boss)
def on_boss_touch(sprite9, otherSprite2):
    if inmenu == 0 and warden:
        def on_throttle_boss_touch():
            hurt_player(boss_touch[boss_type] * boss_power[difficulty])
            player1.vy = -170
        timer.throttle("bosstouch", 900, on_throttle_boss_touch)
sprites.on_overlap(SpriteKind.player, SpriteKind.boss, on_boss_touch)
def on_shot_touch(sprite10, otherSprite3):
    sprites.destroy(otherSprite3)
    if inmenu == 0:
        hurt_player(7 * boss_power[difficulty])
sprites.on_overlap(SpriteKind.player, SpriteKind.boss_shot, on_shot_touch)
def on_shot_wall(sprite11, location11):
    sprites.destroy(sprite11)
scene.on_hit_wall(SpriteKind.boss_shot, on_shot_wall)


# =====================================================================
#  ATMOSPHERE
#  Particles, glowing things, flickering lights, swaying plants, footprints,
#  the color of the day, ambient sounds, screen edges and rare sightings.
#  The heavier parts can be turned off in Settings > Effects and performance.
# =====================================================================
glow_spots: List[tiles.Location] = []
altar_spots: List[tiles.Location] = []
print_spots: List[tiles.Location] = []
print_times: List[number] = []
plant_spots: List[tiles.Location] = []
plant_kinds: List[number] = []
sway_base = [assets.tile("""
    myTile26
    """), assets.tile("""
    myTile28
    """), assets.tile("""
    myTile2
    """), assets.tile("""
    myTile66
    """), assets.tile("""
    myTile71
    """), assets.tile("""
    myTile84
    """), assets.tile("""
    myTile46
    """), assets.tile("""
    myTile42
    """), assets.tile("""
    myTile39
    """), assets.tile("""
    myTile52
    """), assets.tile("""
    myTile33
    """)]
sway_moved = [assets.tile("""
    sw_myTile26
    """), assets.tile("""
    sw_myTile28
    """), assets.tile("""
    sw_myTile2
    """), assets.tile("""
    sw_myTile66
    """), assets.tile("""
    sw_myTile71
    """), assets.tile("""
    sw_myTile84
    """), assets.tile("""
    sw_myTile46
    """), assets.tile("""
    sw_myTile42
    """), assets.tile("""
    sw_myTile39
    """), assets.tile("""
    sw_myTile52
    """), assets.tile("""
    sw_myTile33
    """)]
mob_eyes = [assets.image("""
    eyesCrawler
    """), assets.image("""
    eyesSlime
    """), assets.image("""
    eyesWisp
    """), assets.image("""
    eyesImp
    """), assets.image("""
    eyesSpore
    """)]
deco_restore: Image = None
aurora_light = 0
cave_entered = 0
last_zone = -1
# Remembers the glowing things, altars and plants of the section you are in.
def load_atmosphere_state():
    global glow_spots, altar_spots, print_spots, print_times, plant_spots, plant_kinds
    sprites.destroy_all_sprites_of_kind(SpriteKind.fx)
    sprites.destroy_all_sprites_of_kind(SpriteKind.fx_eyes)
    glow_spots = tiles.get_tiles_by_type(assets.tile("""
    glowShroom
    """))
    for crystal_spot in tiles.get_tiles_by_type(assets.tile("""
    caveCrystal
    """)):
        glow_spots.append(crystal_spot)
    altar_spots = []
    for altar_tile in boss_altars:
        for altar_spot2 in tiles.get_tiles_by_type(altar_tile):
            altar_spots.append(altar_spot2)
    print_spots = []
    print_times = []
    plant_spots = []
    plant_kinds = []
    for plant_kind in range(len(sway_base)):
        for plant_spot in tiles.get_tiles_by_type(sway_base[plant_kind]):
            plant_spots.append(plant_spot)
            plant_kinds.append(plant_kind)
# Cave decorations put the cave wall back when mined (ruin bones put the ruin wall back).
def deco_base(deco_loc: tiles.Location):
    if comp_index(deco_loc) >= 0:
        return comp_backs[Math.idiv(comp_index(deco_loc), 15)]
    if tile_is(deco_loc, assets.tile("""
    caveWeb
    """)) or (tile_is(deco_loc, assets.tile("""
    caveVine
    """)) or (tile_is(deco_loc, assets.tile("""
    caveCrystal
    """)) or tile_is(deco_loc, assets.tile("""
    mineCart
    """)))):
        return assets.tile("""
    transparency16
    """)
    if tile_is(deco_loc, assets.tile("""
    skeleton
    """)) or (tile_is(deco_loc, assets.tile("""
    bookshelf
    """)) or (tile_is(deco_loc, assets.tile("""
    weaponRack
    """)) or (tile_is(deco_loc, assets.tile("""
    barrel
    """)) or (tile_is(deco_loc, assets.tile("""
    banner
    """)) or (tile_is(deco_loc, assets.tile("""
    spikes
    """)) or (tile_is(deco_loc, assets.tile("""
    spikesIce
    """)) or tile_is(deco_loc, assets.tile("""
    spawner
    """)))))))):
        return assets.tile("""
    ruinBg
    """)
    if tile_is(deco_loc, assets.tile("""
    rail
    """)):
        return assets.tile("""
    myTile35
    """)
    return None
# Your own light gets weaker the deeper you go (the Gloom lens fixes that).
def lantern_strength():
    if player1.tilemap_location().row < 110:
        return 10
    elif player1.tilemap_location().row < 170:
        return 9
    return 8
flicker_tick = 0
def torch_flick(flick_spot: tiles.Location):
    if fx_flicker == 1 and (flick_spot.column * 3 + flick_spot.row * 5 + flicker_tick) % 4 == 0:
        return 1
    return 0
def on_update_interval_flicker():
    global flicker_tick
    if world_gen_done == 1 and (fx_flicker == 1 and lighting_mode > 0):
        flicker_near = False
        for flicker_spot in torches:
            if abs(flicker_spot.column - player1.tilemap_location().column) <= 14 and abs(flicker_spot.row - player1.tilemap_location().row) <= 11:
                flicker_near = True
        if flicker_near:
            flicker_tick += 1
            mark_light_dirty()
game.on_update_interval(300, on_update_interval_flicker)
def lightning_flash():
    if lighting_mode > 0 and player1.tilemap_location().row <= sky_row[player1.tilemap_location().column] + 4:
        light_overlay.set_flag(SpriteFlag.INVISIBLE, True)
        lightfx.flash(True)
        def on_after_flash():
            lightfx.flash(False)
            set_lighting(lighting_mode)
        timer.after(120, on_after_flash)
# ---------------- cave decorations (world generation) ----------------
deco_x = 0
deco_y = 0
def gen_open(open_loc: tiles.Location):
    return tile_is(open_loc, assets.tile("""
    myTile54
    """)) or tile_is(open_loc, assets.tile("""
    myTile35
    """)) or (tile_is(open_loc, assets.tile("""
    myTile34
    """)) or (tile_is(open_loc, assets.tile("""
    transparency16
    """)) or tile_is(open_loc, assets.tile("""
    mushBg
    """))))
def make_cave_deco():
    global deco_x, deco_y
    for deco_try in range(900 + cave_amount * 400):
        deco_x = wrand(2, 252)
        deco_y = wrand(70, 205)
        if terrain.cave_air(deco_x, deco_y):
            if not (gen_open(tiles.get_tile_location(deco_x, deco_y - 1))):
                if wchance(50):
                    tiles.set_tile_at(tiles.get_tile_location(deco_x, deco_y), assets.tile("""
    caveWeb
    """))
                else:
                    tiles.set_tile_at(tiles.get_tile_location(deco_x, deco_y), assets.tile("""
    caveVine
    """))
            elif not (gen_open(tiles.get_tile_location(deco_x, deco_y + 1))):
                if deco_y > 150 and wchance(55):
                    tiles.set_tile_at(tiles.get_tile_location(deco_x, deco_y), assets.tile("""
    caveCrystal
    """))
                elif wchance(10):
                    tiles.set_tile_at(tiles.get_tile_location(deco_x, deco_y), assets.tile("""
    mineCart
    """))
# ---------------- glowing eyes ----------------
def add_eyes(eye_owner: Sprite, eye_type: number):
    eye_sprite = sprites.create(mob_eyes[eye_type], SpriteKind.fx_eyes)
    eye_sprite.set_flag(SpriteFlag.GHOST, True)
    eye_sprite.z = 55
    eye_sprite.set_position(eye_owner.x, eye_owner.y)
    sprites.set_data_sprite(eye_owner, "eyes", eye_sprite)
def on_update_eyes():
    for eye_mob in sprites.all_of_kind(SpriteKind.enemy):
        if sprites.read_data_sprite(eye_mob, "eyes"):
            sprites.read_data_sprite(eye_mob, "eyes").set_position(eye_mob.x, eye_mob.y)
game.on_update(on_update_eyes)
def on_enemy_destroyed(gone_mob):
    if sprites.read_data_sprite(gone_mob, "eyes"):
        sprites.destroy(sprites.read_data_sprite(gone_mob, "eyes"))
sprites.on_destroyed(SpriteKind.enemy, on_enemy_destroyed)
# ---------------- particles ----------------
fx_caps = [0, 7, 16]
fx_tick = 0
fx_bit: Sprite = None
fx_kind = 0
def spawn_fx(fx_image: Image, fx_x: number, fx_y: number, fx_vx: number, fx_vy: number, fx_life: number, fx_z: number, fx_type: number):
    global fx_bit
    fx_bit = sprites.create(fx_image, SpriteKind.fx)
    fx_bit.set_flag(SpriteFlag.GHOST, True)
    fx_bit.set_position(fx_x, fx_y)
    fx_bit.vx = fx_vx
    fx_bit.vy = fx_vy
    fx_bit.lifespan = fx_life
    fx_bit.z = fx_z
    sprites.set_data_number(fx_bit, "k", fx_type)
# fx types: 0 firefly, 1 leaf, 2 snow, 3 spore, 4 ember, 5 dust, 6 pollen
def spawn_area_particle():
    cam_x = scene.camera_property(CameraProperty.LEFT)
    cam_y = scene.camera_property(CameraProperty.TOP)
    if bg_zone == 0:
        if storm == 1:
            fx_tick_skip = 1
        elif bg_biome == 2:
            if Math.percent_chance(70):
                spawn_fx(assets.image("""
    fxSnow
    """), cam_x + randint(0, 340), cam_y - 4, randint(-12, 4), randint(18, 32), 9000, 40, 2)
            else:
                spawn_fx(assets.image("""
    fxSnow2
    """), cam_x + randint(0, 340), cam_y - 4, randint(-12, 4), randint(12, 22), 9000, 40, 2)
        elif bg_phase == 2:
            spawn_fx(assets.image("""
    fxFirefly
    """), cam_x + randint(0, 320), cam_y + randint(60, 220), randint(-10, 10), randint(-8, 8), 5000, 60, 0)
        elif bg_biome == 1:
            if Math.percent_chance(60):
                spawn_fx(assets.image("""
    fxLeaf
    """), cam_x + randint(0, 340), cam_y - 4, randint(-15, 15), randint(18, 30), 9000, 40, 1)
            else:
                spawn_fx(assets.image("""
    fxLeaf2
    """), cam_x + randint(0, 340), cam_y - 4, randint(-15, 15), randint(18, 30), 9000, 40, 1)
        elif Math.percent_chance(40):
            spawn_fx(assets.image("""
    fxPollen
    """), cam_x + randint(0, 320), cam_y + randint(40, 200), randint(4, 10), randint(-3, 3), 6000, 40, 6)
    elif bg_zone == 1:
        spawn_fx(assets.image("""
    fxDust
    """), cam_x + randint(0, 320), cam_y + randint(0, 240), randint(2, 7), randint(-3, 3), 6000, 55, 5)
    elif bg_zone == 2:
        spawn_fx(assets.image("""
    fxSpore
    """), cam_x + randint(0, 320), cam_y + 244, randint(-6, 6), randint(-16, -8), 9000, 60, 3)
    else:
        spawn_fx(assets.image("""
    fxEmber
    """), cam_x + randint(0, 320), cam_y + 244, randint(-8, 8), randint(-40, -20), 7000, 60, 4)
def on_update_interval_fx():
    global fx_tick
    if world_gen_done == 1 and (inmenu == 0 and fx_particles > 0):
        fx_tick += 1
        if len(sprites.all_of_kind(SpriteKind.fx)) < fx_caps[fx_particles]:
            spawn_area_particle()
        # fireflies wander, leaves and snow drift from side to side
        for fx_one in sprites.all_of_kind(SpriteKind.fx):
            fx_kind = sprites.read_data_number(fx_one, "k")
            if fx_kind == 0 and Math.percent_chance(30):
                fx_one.vx = randint(-12, 12)
                fx_one.vy = randint(-10, 10)
            elif (fx_kind == 1 or fx_kind == 2) and Math.percent_chance(20):
                fx_one.vx = 0 - fx_one.vx
        # ore and crystals glint in the dark
        if fx_tick % 2 == 0:
            for glint_try in range(3):
                glint_loc = tiles.get_tile_location(Math.constrain(player1.tilemap_location().column + randint(-9, 9), 0, 254), Math.constrain(player1.tilemap_location().row + randint(-7, 7), 0, 254))
                if tile_is(glint_loc, assets.tile("""
    oreCopper
    """)) or (tile_is(glint_loc, assets.tile("""
    oreIron
    """)) or (tile_is(glint_loc, assets.tile("""
    oreGold
    """)) or (tile_is(glint_loc, assets.tile("""
    oreCrystal
    """)) or tile_is(glint_loc, assets.tile("""
    caveCrystal
    """))))):
                    spawn_fx(assets.image("""
    fxSparkle1
    """), glint_loc.x + randint(-5, 5), glint_loc.y + randint(-5, 5), 0, 0, 350, 60, 9)
        # your breath shows in the cold
        if fx_tick % 6 == 0 and (temperature_on == 1 and temp_bar.value < 35):
            if player1.vx < 0:
                spawn_fx(assets.image("""
    fxBreath
    """), player1.x - 7, player1.y - 4, -8, -10, 700, 60, 9)
            else:
                spawn_fx(assets.image("""
    fxBreath
    """), player1.x + 7, player1.y - 4, 8, -10, 700, 60, 9)
        # shooting stars
        if bg_zone == 0 and (bg_phase == 2 and (storm == 0 and Math.percent_chance(1))):
            spawn_fx(assets.image("""
    fxStar
    """), scene.camera_property(CameraProperty.LEFT) + randint(80, 340), scene.camera_property(CameraProperty.TOP) + randint(5, 50), -170, 70, 900, 55, 9)
game.on_update_interval(250, on_update_interval_fx)
# ---------------- swaying plants and footprints ----------------
sway_tick = 0
def on_update_interval_sway():
    global sway_tick
    if world_gen_done == 1 and fx_details == 1:
        sway_tick += 1
        for sway_i in range(len(plant_spots)):
            sway_spot = plant_spots[sway_i]
            if abs(sway_spot.column - player1.tilemap_location().column) <= 11 and abs(sway_spot.row - player1.tilemap_location().row) <= 8:
                if (sway_spot.column + sway_tick) % 4 < 2 or sway_spot.column == player1.tilemap_location().column and sway_spot.row == player1.tilemap_location().row:
                    if tile_is(sway_spot, sway_base[plant_kinds[sway_i]]):
                        tiles.set_tile_at(sway_spot, sway_moved[plant_kinds[sway_i]])
                elif tile_is(sway_spot, sway_moved[plant_kinds[sway_i]]):
                    tiles.set_tile_at(sway_spot, sway_base[plant_kinds[sway_i]])
    # footprints fill back in after a while
    while len(print_spots) > 0 and game.runtime() - print_times[0] > 12000:
        if tile_is(print_spots[0], assets.tile("""
    snowPrint
    """)):
            tiles.set_tile_at(print_spots[0], assets.tile("""
    myTile60
    """))
        print_spots.remove_at(0)
        print_times.remove_at(0)
game.on_update_interval(500, on_update_interval_sway)
# ---------------- screen edges ----------------
edge_sprite: Sprite = None
edge_mode = -1
def on_update_interval_overlays():
    global edge_sprite, edge_mode
    if world_gen_done == 1:
        if not (edge_sprite):
            edge_sprite = sprites.create(assets.image("""
    edgeFrost
    """), SpriteKind.hud)
            edge_sprite.set_flag(SpriteFlag.RELATIVE_TO_CAMERA, True)
            edge_sprite.set_flag(SpriteFlag.GHOST, True)
            edge_sprite.set_position(160, 120)
            edge_sprite.z = 140
        # frosty, hot or hurt screen edges
        new_edge = 0
        if fx_screen == 1:
            if player_health.value < 30:
                new_edge = 3
            elif temperature_on == 1 and temp_bar.value <= 25:
                new_edge = 1
            elif temperature_on == 1 and temp_bar.value >= 82:
                new_edge = 2
        if new_edge != edge_mode:
            edge_mode = new_edge
            if edge_mode == 1:
                edge_sprite.set_image(assets.image("""
    edgeFrost
    """))
            elif edge_mode == 2:
                edge_sprite.set_image(assets.image("""
    edgeHeat
    """))
            elif edge_mode == 3:
                edge_sprite.set_image(assets.image("""
    edgeHurt
    """))
            edge_sprite.set_flag(SpriteFlag.INVISIBLE, edge_mode == 0)
game.on_update_interval(250, on_update_interval_overlays)
def on_update_interval_heartbeat():
    if world_gen_done == 1 and (fx_screen == 1 and (player_health.value < 30 and player_health.value > 0)):
        music.play(music.create_sound_effect(WaveShape.SINE, 90, 50, 200, 0, 120, SoundExpressionEffect.NONE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
        def on_after_beat():
            music.play(music.create_sound_effect(WaveShape.SINE, 80, 45, 150, 0, 120, SoundExpressionEffect.NONE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
        timer.after(200, on_after_beat)
game.on_update_interval(1000, on_update_interval_heartbeat)
# ---------------- the color of the day ----------------
base_r = [0, 255, 216, 61, 240, 255, 42, 140, 90, 134, 125, 164, 92, 229, 145, 0]
base_g = [0, 255, 60, 139, 138, 246, 157, 211, 53, 201, 120, 131, 64, 205, 70, 0]
base_b = [0, 255, 60, 55, 58, 9, 159, 90, 40, 240, 137, 159, 108, 196, 61, 0]
grade_r = 1
grade_g = 1
grade_b = 1
grade_count = 0
graded = False
def on_update_interval_grading():
    global grade_r, grade_g, grade_b, grade_count, graded
    if world_gen_done == 1 and (dialog_open == 0 and storm == 0):
        if fx_grade == 1:
            goal_r = 1
            goal_g = 1
            goal_b = 1
            if bg_zone == 0 and bg_phase == 2:
                goal_r = 0.62
                goal_g = 0.7
                goal_b = 1
            elif bg_zone == 0 and (time_of_day >= DAY_LENGTH * 0.5 and time_of_day < DAY_LENGTH * 0.6):
                goal_r = 1.08
                goal_g = 0.86
                goal_b = 0.76
            elif bg_zone == 0 and (time_of_day >= DAY_LENGTH * 0.9 and time_of_day < DAY_LENGTH * 0.97):
                goal_r = 1.06
                goal_g = 0.95
                goal_b = 0.8
            elif bg_zone == 3:
                goal_r = 1.05
                goal_g = 0.92
                goal_b = 0.88
            grade_count += 1
            if abs(goal_r - grade_r) + abs(goal_g - grade_g) + abs(goal_b - grade_b) > 0.02 or grade_count % 5 == 0:
                grade_r += (goal_r - grade_r) * 0.25
                grade_g += (goal_g - grade_g) * 0.25
                grade_b += (goal_b - grade_b) * 0.25
                for grade_i in range(14):
                    color.set_color(grade_i + 1, color.rgb(Math.min(255, Math.round(base_r[grade_i + 1] * grade_r)), Math.min(255, Math.round(base_g[grade_i + 1] * grade_g)), Math.min(255, Math.round(base_b[grade_i + 1] * grade_b))))
                graded = True
        elif graded:
            graded = False
            grade_r = 1
            grade_g = 1
            grade_b = 1
            color.set_palette(color.original_palette)
game.on_update_interval(1000, on_update_interval_grading)
# ---------------- ambient sounds, shrine hum and things in the dark ----------------
def ambient_sound(wave: WaveShape, f1: number, f2: number, vol: number, length: number):
    music.play(music.create_sound_effect(wave, f1, f2, vol, 0, length, SoundExpressionEffect.NONE, InterpolationCurve.CURVE), music.PlaybackMode.IN_BACKGROUND)
shadow: Sprite = None
def on_update_interval_ambient():
    global shadow
    if world_gen_done == 1 and (inmenu == 0 and fx_ambient == 1):
        if bg_zone == 0 and storm == 0:
            if bg_phase == 2 and bg_biome != 2 and Math.percent_chance(55):
                # crickets
                ambient_sound(WaveShape.SQUARE, 4200, 4000, 25, 40)
                def on_after_cricket():
                    ambient_sound(WaveShape.SQUARE, 4200, 4000, 25, 40)
                timer.after(90, on_after_cricket)
            elif bg_phase != 2 and bg_biome != 2 and Math.percent_chance(30):
                # birds
                ambient_sound(WaveShape.SINE, 1700, 2600, 45, 120)
                def on_after_bird():
                    ambient_sound(WaveShape.SINE, 2000, 2900, 40, 100)
                timer.after(160, on_after_bird)
            elif bg_biome == 2 and Math.percent_chance(30):
                # wind
                ambient_sound(WaveShape.NOISE, 300, 120, 35, 1600)
        elif bg_zone == 1 and Math.percent_chance(35):
            # water dripping
            ambient_sound(WaveShape.SINE, 1900, 800, 70, 90)
        elif bg_zone == 2 and Math.percent_chance(25):
            ambient_sound(WaveShape.TRIANGLE, 1300, 1250, 40, 400)
        elif bg_zone == 3 and Math.percent_chance(30):
            ambient_sound(WaveShape.NOISE, 90, 50, 70, 1200)
        # shrines hum when you get close
        if not (warden):
            hum_dist = 99
            for hum_spot in altar_spots:
                hum_dist = Math.min(hum_dist, Math.max(abs(hum_spot.column - player1.tilemap_location().column), abs(hum_spot.row - player1.tilemap_location().row)))
            if hum_dist <= 12:
                music.play(music.create_sound_effect(WaveShape.SINE, 110, 104, 30 + (12 - hum_dist) * 10, 30 + (12 - hum_dist) * 10, 1900, SoundExpressionEffect.VIBRATO, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
        # a Warden stirs somewhere below...
        if bg_zone >= 1 and (wardens_beaten[0] + wardens_beaten[1] + wardens_beaten[2] + wardens_beaten[3] == 0 and Math.percent_chance(1)):
            ambient_sound(WaveShape.SAWTOOTH, 70, 45, 90, 1600)
            scene.camera_shake(1, 600)
        # ...and sometimes something watches you from the dark
        if not (shadow) and ((bg_zone == 1 or bg_zone == 0 and bg_phase == 2) and Math.percent_chance(1)):
            shadow = sprites.create(assets.image("""
    shadowFigure
    """), SpriteKind.fx_eyes)
            shadow.set_flag(SpriteFlag.GHOST, True)
            shadow.z = 55
            if Math.percent_chance(50):
                shadow.set_position(player1.x + 128, player1.y - 5)
            else:
                shadow.set_position(player1.x - 128, player1.y - 5)
            shadow.lifespan = 6000
    if shadow:
        if abs(shadow.x - player1.x) < 80:
            shadow.destroy(effects.disintegrate, 300)
            shadow = None
game.on_update_interval(2000, on_update_interval_ambient)
def on_shadow_gone(gone_shadow):
    global shadow
    if gone_shadow == shadow:
        shadow = None
sprites.on_destroyed(SpriteKind.fx_eyes, on_shadow_gone)

# ---------------- Settings > Effects and performance ----------------
def apply_effects():
    if edge_sprite and fx_screen == 0:
        edge_sprite.set_flag(SpriteFlag.INVISIBLE, True)
    if fx_particles == 0:
        sprites.destroy_all_sprites_of_kind(SpriteKind.fx)
    mark_light_dirty()
def open_effects_settings():
    global myMenu
    open_menu_start()
    myMenu = miniMenu.create_menu_from_array([miniMenu.create_menu_item("Particles: " + ["Off", "Low", "High"][fx_particles]),
        miniMenu.create_menu_item("Flickering lights: " + on_off_names[fx_flicker]),
        miniMenu.create_menu_item("Swaying plants, footprints: " + on_off_names[fx_details]),
        miniMenu.create_menu_item("Cold / heat / hurt screen: " + on_off_names[fx_screen]),
        miniMenu.create_menu_item("Color of the day: " + on_off_names[fx_grade]),
        miniMenu.create_menu_item("Ambient sounds: " + on_off_names[fx_ambient]),
        miniMenu.create_menu_item("Goal hints: " + on_off_names[fx_goals]),
        miniMenu.create_menu_item("Fastest: everything off"),
        miniMenu.create_menu_item("Prettiest: everything on"),
        miniMenu.create_menu_item("Back")])
    style_menu(myMenu, "Effects   A: change   B: close", 260, 190)
    def on_effects_pick(selection17, selectedIndex17):
        global fx_particles, fx_flicker, fx_details, fx_screen, fx_grade, fx_ambient, fx_goals
        close_menus()
        if selectedIndex17 == 0:
            fx_particles = (fx_particles + 1) % 3
        elif selectedIndex17 == 1:
            fx_flicker = 1 - fx_flicker
        elif selectedIndex17 == 2:
            fx_details = 1 - fx_details
        elif selectedIndex17 == 3:
            fx_screen = 1 - fx_screen
        elif selectedIndex17 == 4:
            fx_grade = 1 - fx_grade
        elif selectedIndex17 == 5:
            fx_ambient = 1 - fx_ambient
        elif selectedIndex17 == 6:
            fx_goals = 1 - fx_goals
        elif selectedIndex17 == 7:
            fx_particles = 0
            fx_flicker = 0
            fx_details = 0
            fx_screen = 0
            fx_grade = 0
            fx_ambient = 0
        elif selectedIndex17 == 8:
            fx_particles = 2
            fx_flicker = 1
            fx_details = 1
            fx_screen = 1
            fx_grade = 1
            fx_ambient = 1
        if selectedIndex17 <= 8:
            save_settings()
            apply_effects()
            def on_after_effects():
                if inmenu == 0:
                    open_effects_settings()
            timer.after(200, on_after_effects)
        else:
            timer.after(200, open_settings)
    myMenu.on_button_pressed(controller.A, on_effects_pick)


# =====================================================================
#  SAVING
#  MakeCode only gives a game 16 KB of storage, far too little for a whole
#  world. So the world is rebuilt from its seed (world generation uses wrand
#  and wchance below, which always give the same numbers for the same seed),
#  and only the blocks you changed are saved: 3 bytes each.
#  Saved: blocks you changed, inventory, chest, health, food, heat, time,
#  bed, Wardens, journal pages and where you are.
# =====================================================================
SAVE_VERSION = 6
MAX_CHANGES = 3000
world_seed = 1
gen_state = 1
loading_save = 0
def gen_reseed(new_seed: number):
    global gen_state
    gen_state = new_seed % 2147483646 + 1
# Like randint, but repeatable: the same seed always builds the same world.
def wrand(low: number, high: number):
    global gen_state
    gen_state = gen_state * 16807 % 2147483647
    return low + Math.floor((gen_state - 1) / 2147483646 * (high - low + 1))
def wchance(percent: number):
    return wrand(0, 9999) < percent * 100
# Every block a player can leave behind, with whether it is solid.
# (Only add to the end of this list, or old saves will load the wrong blocks.)
save_tiles = [assets.tile("""
    transparency16
    """), assets.tile("""
    myTile35
    """), assets.tile("""
    ruinBg
    """),
    assets.tile("""
    myTile1
    """), assets.tile("""
    myTile13
    """), assets.tile("""
    myTile14
    """), assets.tile("""
    myTile8
    """),
    assets.tile("""
    myTile7
    """), assets.tile("""
    myTile17
    """), assets.tile("""
    myTile18
    """), assets.tile("""
    myTile23
    """),
    assets.tile("""
    myTile21
    """), assets.tile("""
    torch
    """), assets.tile("""
    carrotSprout
    """), assets.tile("""
    sapling
    """),
    assets.tile("""
    myTile9
    """), assets.tile("""
    furnace
    """), assets.tile("""
    chest
    """), assets.tile("""
    bed
    """),
    assets.tile("""
    woodPlatform
    """), assets.tile("""
    ledgeStone
    """), assets.tile("""
    myTile3
    """), assets.tile("""
    glowShroom
    """),
    assets.tile("""
    ruinBrick
    """), assets.tile("""
    campfire
    """), assets.tile("""
    crystalLamp
    """),
    assets.tile("""
    clayBricks
    """), assets.tile("""
    cobble
    """), assets.tile("""
    mossStone
    """), assets.tile("""
    iceBricks
    """), assets.tile("""
    glass
    """),
    assets.tile("""
    thatch
    """), assets.tile("""
    ironBlock
    """), assets.tile("""
    goldBlock
    """), assets.tile("""
    stoneBacking
    """), assets.tile("""
    brickBacking
    """),
    assets.tile("""
    window
    """), assets.tile("""
    doorClosed
    """), assets.tile("""
    doorOpen
    """), assets.tile("""
    ladder
    """), assets.tile("""
    fence
    """),
    assets.tile("""
    lantern
    """), assets.tile("""
    bookshelfP
    """), assets.tile("""
    barrelP
    """), assets.tile("""
    bannerP
    """),
    assets.tile("""
    sand
    """), assets.tile("""
    clay
    """), assets.tile("""
    iceBlock
    """)]
for save_comp in comp_tiles:
    save_tiles.append(save_comp)
save_solid = [False, False, False, True, True, True, True, True, False, True, True, True, False, False, False,
    False, False, False, False, True, True, True, False, True, False, False,
    True, True, True, True, True, True, True, True, False, False, False, True, False, False, False, False, False, False, False,
    True, True, True]
for save_comp_i in range(len(comp_tiles)):
    save_solid.append(save_comp_i % 15 == 8)
change_keys: List[number] = []
change_codes: List[number] = []
full_warned = False
def save_code(code_tile: Image):
    global found_code
    found_code = -1
    for code_i in range(len(save_tiles)):
        if found_code < 0 and save_tiles[code_i].equals(code_tile):
            found_code = code_i
    return found_code
found_code = 0
# Remembers what is at this spot now (called whenever the player changes a block).
def record_change(rec_loc: tiles.Location):
    global full_warned
    rec_code = save_code(tiles.tile_image_at_location(rec_loc))
    if rec_code >= 0:
        rec_key = world * 65536 + rec_loc.row * 256 + rec_loc.column
        rec_index = change_keys.index_of(rec_key)
        if rec_index >= 0:
            change_codes[rec_index] = rec_code
        elif len(change_keys) < MAX_CHANGES:
            change_keys.append(rec_key)
            change_codes.append(rec_code)
        elif not (full_warned):
            full_warned = True
            player1.say_text("This world has too many changes to save them all!", 3000)
# Roughly how much of the 16 KB storage is used (MakeCode stores it as text).
def storage_used():
    used_size = 0
    for stored_key in settings.list(""):
        used_size += len(stored_key) + 2 + Math.idiv(len(settings.read_buffer(stored_key)) + 2, 3) * 4
    return used_size
save_sections: List[number] = []
def save_game(manual: bool):
    global save_sections
    if world_gen_done == 1 and loading_save == 0:
        # the changed blocks, grouped by section: [section, count high, count low] then [column, row, block] for each
        save_sections = []
        for section_key in change_keys:
            if save_sections.index_of(Math.idiv(section_key, 65536)) < 0:
                save_sections.append(Math.idiv(section_key, 65536))
        map_data = Buffer.create(len(save_sections) * 3 + len(change_keys) * 3)
        map_pos = 0
        for save_section in save_sections:
            section_count = 0
            for count_key in change_keys:
                if Math.idiv(count_key, 65536) == save_section:
                    section_count += 1
            map_data.set_uint8(map_pos, save_section)
            map_data.set_uint8(map_pos + 1, Math.idiv(section_count, 256))
            map_data.set_uint8(map_pos + 2, section_count % 256)
            map_pos += 3
            for change_i in range(len(change_keys)):
                if Math.idiv(change_keys[change_i], 65536) == save_section:
                    map_data.set_uint8(map_pos, change_keys[change_i] % 256)
                    map_data.set_uint8(map_pos + 1, Math.idiv(change_keys[change_i], 256) % 256)
                    map_data.set_uint8(map_pos + 2, change_codes[change_i])
                    map_pos += 3
        # a Warden fight in progress is not saved: you keep its idol
        saved_inv: List[number] = []
        for inv_count in inv:
            saved_inv.append(inv_count)
        if warden:
            saved_inv[I_IDOL + boss_type] = saved_inv[I_IDOL + boss_type] + 1
        save_state = [SAVE_VERSION, world_seed, secnum, cave_amount, ore_amount, biome_size, world,
            Math.round(player1.x), Math.round(player1.y), Math.round(player_health.value), Math.round(hunger_bar.value),
            Math.round(temp_bar.value), Math.round(time_of_day), 0, bed_world, bed_col, bed_row, 0,
            wardens_beaten[0], wardens_beaten[1], wardens_beaten[2], wardens_beaten[3], selected_item, goal_index]
        if has_bed:
            save_state[13] = 1
        # never go over the storage limit (MakeCode wipes everything if a game does)
        old_map_size = 0
        if settings.exists("tu_save_map"):
            old_map_size = 13 + Math.idiv(len(settings.read_buffer("tu_save_map")) + 2, 3) * 4
        explore_data = explored_packed()
        walls_data = walls_packed()
        if settings.exists("tu_save_walls"):
            old_map_size += 15 + Math.idiv(len(settings.read_buffer("tu_save_walls")) + 2, 3) * 4
        if settings.exists("tu_save_explore"):
            old_map_size += 17 + Math.idiv(len(settings.read_buffer("tu_save_explore")) + 2, 3) * 4
        if storage_used() - old_map_size + 13 + Math.idiv(len(map_data) + 2, 3) * 4 + 17 + Math.idiv(len(explore_data) + 2, 3) * 4 + 15 + Math.idiv(len(walls_data) + 2, 3) * 4 + 900 > 16000:
            player1.say_text("Not enough space to save all your building!", 3000)
        else:
            settings.write_buffer("tu_save_map", map_data)
            settings.write_buffer("tu_save_explore", explore_data)
            settings.write_buffer("tu_save_walls", walls_data)
            settings.write_number_array("tu_save_inv", saved_inv)
            settings.write_number_array("tu_save_chest", chest_inv)
            saved_signs: List[number] = []
            for saved_sign_i in range(len(sign_keys)):
                saved_signs.append(sign_keys[saved_sign_i])
                saved_signs.append(sign_pages[saved_sign_i])
            settings.write_number_array("tu_save_signs", saved_signs)
            settings.write_number_array("tu_save_pages", found_pages)
            settings.write_number_array("tu_save_state", save_state)
            if manual:
                player1.say_text("Game saved", 1200)
                sfx_menu_select()
def on_update_interval_autosave():
    if world_gen_done == 1 and inmenu == 0:
        save_game(False)
game.on_update_interval(90000, on_update_interval_autosave)
def continue_world():
    global loading_save, world_seed, cave_amount, ore_amount, biome_size
    title_state = settings.read_number_array("tu_save_state")
    if title_state[0] != SAVE_VERSION:
        show_splash("This save is from an older version", "Starting a new world")
        loading_save = 0
        start_world(1)
    else:
        loading_save = 1
        world_seed = title_state[1]
        cave_amount = title_state[3]
        ore_amount = title_state[4]
        biome_size = title_state[5]
        start_world(title_state[2])
# Puts back everything from the save after the world has been rebuilt.
def apply_save():
    global world, has_bed, bed_world, bed_col, bed_row, selected_item, time_of_day, loading_save, goal_index
    load_state = settings.read_number_array("tu_save_state")
    if settings.exists("tu_save_map"):
        load_map = settings.read_buffer("tu_save_map")
        load_pos = 0
        while load_pos + 2 < len(load_map):
            load_section = load_map.get_uint8(load_pos)
            load_count = load_map.get_uint8(load_pos + 1) * 256 + load_map.get_uint8(load_pos + 2)
            load_pos += 3
            if secworld == 1 and load_section < len(tilemaps):
                tiles.set_current_tilemap(tilemaps[load_section])
            for load_i in range(load_count):
                if load_map.get_uint8(load_pos + 2) < len(save_tiles):
                    load_loc = tiles.get_tile_location(load_map.get_uint8(load_pos), load_map.get_uint8(load_pos + 1))
                    tiles.set_tile_at(load_loc, save_tiles[load_map.get_uint8(load_pos + 2)])
                    tiles.set_wall_at(load_loc, save_solid[load_map.get_uint8(load_pos + 2)])
                    change_keys.append(load_section * 65536 + load_map.get_uint8(load_pos + 1) * 256 + load_map.get_uint8(load_pos))
                    change_codes.append(load_map.get_uint8(load_pos + 2))
                load_pos += 3
    world = load_state[6]
    if secworld == 1:
        tiles.set_current_tilemap(tilemaps[world])
    load_inv = settings.read_number_array("tu_save_inv")
    for inv_i in range(Math.min(len(load_inv), len(inv))):
        inv[inv_i] = load_inv[inv_i]
    load_chest = settings.read_number_array("tu_save_chest")
    for chest_i in range(Math.min(len(load_chest), len(chest_inv))):
        chest_inv[chest_i] = load_chest[chest_i]
    player1.set_position(load_state[7], load_state[8])
    player1.vy = 0
    player_health.value = load_state[9]
    hunger_bar.value = load_state[10]
    temp_bar.value = load_state[11]
    time_of_day = load_state[12]
    has_bed = load_state[13] == 1
    bed_world = load_state[14]
    bed_col = load_state[15]
    bed_row = load_state[16]
    if settings.exists("tu_save_pages"):
        load_pages = settings.read_number_array("tu_save_pages")
        for load_page_i in range(Math.min(len(load_pages), len(found_pages))):
            found_pages[load_page_i] = load_pages[load_page_i]
    if settings.exists("tu_save_signs"):
        load_signs = settings.read_number_array("tu_save_signs")
        for load_sign_i in range(Math.idiv(len(load_signs), 2)):
            sign_keys.append(load_signs[load_sign_i * 2])
            sign_pages.append(load_signs[load_sign_i * 2 + 1])
    for beaten_i in range(4):
        wardens_beaten[beaten_i] = load_state[18 + beaten_i]
    selected_item = load_state[22]
    goal_index = load_state[23]
    if settings.exists("tu_save_explore"):
        unpack_explored(settings.read_buffer("tu_save_explore"))
    if settings.exists("tu_save_walls"):
        unpack_walls(settings.read_buffer("tu_save_walls"))
    load_section_state()
    loading_save = 0
    mark_hud_dirty()
    player1.say_text("Welcome back!", 2000)


# =====================================================================
#  1.0: DUNGEONS
#  Every Warden waits at the end of a dungeon: entrance, trap room, guard room
#  (with a monster spawner), key room, then a locked door and the arena.
#  Themes: 0 thorn (jungle temple), 1 frost (ice temple), 2 gloom (deep vault),
#  3 cinder (underworld forge).
# =====================================================================
dungeon_walls = [assets.tile("""
    dungeonMoss
    """), assets.tile("""
    dungeonIce
    """), assets.tile("""
    dungeonDark
    """), assets.tile("""
    dungeonCinder
    """)]
temple_walls = [assets.tile("""
    ruinMoss
    """), assets.tile("""
    ruinIce
    """)]
dungeon_room_w = [11, 13, 13, 9, 21]
dungeon_room_h = [7, 7, 7, 7, 10]
dg_room_x = 0
# Space already used by dungeons, temples and towers in this section (so nothing overlaps).
used_x0: List[number] = []
used_y0: List[number] = []
used_x1: List[number] = []
used_y1: List[number] = []
def reset_used_space():
    global used_x0, used_y0, used_x1, used_y1
    used_x0 = []
    used_y0 = []
    used_x1 = []
    used_y1 = []
def use_space(ux0: number, uy0: number, ux1: number, uy1: number):
    used_x0.append(ux0)
    used_y0.append(uy0)
    used_x1.append(ux1)
    used_y1.append(uy1)
def space_taken(tx0: number, ty0: number, tx1: number, ty1: number):
    global taken
    taken = False
    for used_i in range(len(used_x0)):
        if tx0 <= used_x1[used_i] + 2 and (tx1 >= used_x0[used_i] - 2 and (ty0 <= used_y1[used_i] + 2 and ty1 >= used_y0[used_i] - 2)):
            taken = True
    return taken
taken = False
def gen_set(gx: number, gy: number, gtile: Image):
    if gx >= 1 and (gx <= 253 and (gy >= 1 and gy <= 253)):
        tiles.set_tile_at(tiles.get_tile_location(gx, gy), gtile)
def build_dungeon(dg_x: number, dg_floor: number, dg_theme: number):
    global dg_room_x
    use_space(dg_x, dg_floor - 10, dg_x + 62, dg_floor + 1)
    dg_room_x = dg_x
    for dg_room in range(5):
        build_room(dg_room_x, dg_floor - dungeon_room_h[dg_room] + 1, dungeon_room_w[dg_room], dungeon_room_h[dg_room], dungeon_walls[dg_theme], 3)
        dg_room_x += dungeon_room_w[dg_room] - 1
    # the arena has no back door, and only the cinder forge is entered from the side
    for seal_dy in range(3):
        gen_set(dg_x + 62, dg_floor - 1 - seal_dy, dungeon_walls[dg_theme])
        if dg_theme != 3:
            gen_set(dg_x, dg_floor - 1 - seal_dy, dungeon_walls[dg_theme])
        # the locked door in front of the arena
        gen_set(dg_x + 42, dg_floor - 1 - seal_dy, assets.tile("""
    dungeonDoor
    """))
    # room 0: entrance
    gen_set(dg_x + 4, dg_floor - 1, assets.tile("""
    lorePost
    """))
    if dg_theme == 3:
        gen_set(dg_x + 56, dg_floor - 1, assets.tile("""
    lorePost
    """))
    if dg_theme == 2:
        gen_set(dg_x + 5, dg_floor - 1, assets.tile("""
    crystalLamp
    """))
        gen_set(dg_x + 7, dg_floor - 1, assets.tile("""
    skeleton
    """))
    else:
        gen_set(dg_x + 2, dg_floor - 1, assets.tile("""
    torch
    """))
        gen_set(dg_x + 8, dg_floor - 1, assets.tile("""
    torch
    """))
    # room 1: traps (spikes on the floor, darts / icicles / gloom from the ceiling, fire from the floor)
    for spike_i in range(5):
        if dg_theme == 1:
            gen_set(dg_x + 14 + spike_i, dg_floor - 1, assets.tile("""
    spikesIce
    """))
        else:
            gen_set(dg_x + 14 + spike_i, dg_floor - 1, assets.tile("""
    spikes
    """))
    for trap_i in range(3):
        if dg_theme == 0:
            gen_set(dg_x + 13 + trap_i * 3, dg_floor - 6, assets.tile("""
    dartTrap
    """))
        elif dg_theme == 1:
            gen_set(dg_x + 13 + trap_i * 3, dg_floor - 6, assets.tile("""
    iceDripper
    """))
        elif dg_theme == 2:
            gen_set(dg_x + 13 + trap_i * 3, dg_floor - 6, assets.tile("""
    gloomTrap
    """))
        else:
            gen_set(dg_x + 13 + trap_i * 3, dg_floor, assets.tile("""
    ventFire
    """))
    # room 2: guard room with a monster spawner
    gen_set(dg_x + 28, dg_floor - 1, assets.tile("""
    spawner
    """))
    gen_set(dg_x + 32, dg_floor - 1, assets.tile("""
    crate
    """))
    if dg_theme != 2:
        gen_set(dg_x + 24, dg_floor - 1, assets.tile("""
    torch
    """))
    # room 3: the key
    gen_set(dg_x + 38, dg_floor - 1, assets.tile("""
    keyChest
    """))
    gen_set(dg_x + 36, dg_floor - 1, assets.tile("""
    skeleton
    """))
    if dg_theme != 2:
        gen_set(dg_x + 40, dg_floor - 1, assets.tile("""
    torch
    """))
    # room 4: the arena
    gen_set(dg_x + 52, dg_floor - 1, boss_altars[dg_theme])
    gen_set(dg_x + 46, dg_floor - 6, assets.tile("""
    banner
    """))
    gen_set(dg_x + 58, dg_floor - 6, assets.tile("""
    banner
    """))
    if dg_theme != 2:
        gen_set(dg_x + 44, dg_floor - 1, assets.tile("""
    torch
    """))
        gen_set(dg_x + 60, dg_floor - 1, assets.tile("""
    torch
    """))
    gen_set(dg_x + 45, dg_floor - 1, assets.tile("""
    crate
    """))
dg_cols: List[number] = []
dg_sc = 0
dg_ground = 0
# Jungle and tundra: a small temple on the surface with a shaft down to the dungeon.
def make_dungeon_surface(dg_theme2: number):
    global dg_cols, dg_sc, dg_ground
    dg_cols = []
    for dscan in range(200):
        if biome_map[dscan + 25] == dg_theme2 + 1:
            dg_cols.append(dscan + 25)
    # only spots where the whole temple stands on this biome
    dg_good: List[number] = []
    for good_col in dg_cols:
        if good_col >= 25 and good_col <= 190 and (biome_map[good_col - 4] == dg_theme2 + 1 and biome_map[good_col + 4] == dg_theme2 + 1):
            dg_good.append(good_col)
    dg_depth = 0
    if len(dg_good) > 0:
        # try the middle of the strip first, then other spots in it, then deeper
        for dg_try in range(35):
            if dg_depth == 0:
                try_sc = dg_good[Math.idiv((len(dg_good) - 1) * [4, 2, 6, 1, 7][dg_try % 5], 8)]
                try_depth = 22 + Math.idiv(dg_try, 5) * 10
                if not (space_taken(try_sc - 5, heights[try_sc] + try_depth - 10, try_sc + 57, heights[try_sc] + try_depth + 1)) and not (space_taken(try_sc - 4, heights[try_sc] - 8, try_sc + 4, heights[try_sc] + try_depth)):
                    dg_sc = try_sc
                    dg_depth = try_depth
    if dg_depth > 0:
        dg_ground = heights[dg_sc]
        build_dungeon(dg_sc - 5, dg_ground + dg_depth, dg_theme2)
        use_space(dg_sc - 4, dg_ground - 8, dg_sc + 4, dg_ground + dg_depth)
        # the temple
        for tcut_dx in range(9):
            for tcut_dy in range(14):
                gen_set(dg_sc - 4 + tcut_dx, dg_ground - 6 - tcut_dy, assets.tile("""
    transparency16
    """))
        build_room(dg_sc - 4, dg_ground - 5, 9, 6, temple_walls[dg_theme2], 2)
        for tbase in range(9):
            fill_under(dg_sc - 4 + tbase, dg_ground + 1, temple_walls[dg_theme2])
        for troof in range(2):
            for troof_dx in range(7 - troof * 4):
                gen_set(dg_sc - 3 + troof * 2 + troof_dx, dg_ground - 6 - troof, temple_walls[dg_theme2])
        gen_set(dg_sc - 3, dg_ground - 1, assets.tile("""
    torch
    """))
        gen_set(dg_sc + 3, dg_ground - 1, assets.tile("""
    torch
    """))
        # the shaft down to the first room, with ledges to climb back up
        for shaft_row in range(dg_depth - 5):
            gen_set(dg_sc - 2, dg_ground + shaft_row, temple_walls[dg_theme2])
            gen_set(dg_sc + 2, dg_ground + shaft_row, temple_walls[dg_theme2])
            for shaft_dx in range(3):
                gen_set(dg_sc - 1 + shaft_dx, dg_ground + shaft_row, assets.tile("""
    ruinBg
    """))
        for ledge_i in range(Math.idiv(dg_depth, 2)):
            if dg_depth - 3 - ledge_i * 2 > 0:
                if ledge_i % 2 == 0:
                    gen_set(dg_sc + 1, dg_ground + dg_depth - 3 - ledge_i * 2, assets.tile("""
    ledgeStone
    """))
                else:
                    gen_set(dg_sc - 1, dg_ground + dg_depth - 3 - ledge_i * 2, assets.tile("""
    ledgeStone
    """))
dg_depth = 0
try_sc = 0
try_depth = 0
dg_found = 0
# The gloom vault: deep in the stone, with a tunnel to the nearest cave.
def make_dungeon_gloom():
    global dg_found
    gloom_x = wrand(30, 165)
    gloom_floor = wrand(160, 185)
    for gloom_try in range(8):
        if space_taken(gloom_x - 20, gloom_floor - 10, gloom_x + 62, gloom_floor + 1):
            gloom_x = wrand(30, 165)
            gloom_floor = wrand(160, 185)
    build_dungeon(gloom_x, gloom_floor, 2)
    dg_found = 0
    for tunnel_i in range(45):
        if dg_found == 0 and gloom_x - 1 - tunnel_i >= 2:
            if is_cave_spot(gloom_x - 1 - tunnel_i, gloom_floor - 1) or is_cave_spot(gloom_x - 1 - tunnel_i, gloom_floor - 2):
                dg_found = 1
            else:
                for tunnel_dy in range(3):
                    gen_set(gloom_x - 1 - tunnel_i, gloom_floor - 1 - tunnel_dy, assets.tile("""
    myTile35
    """))
    for open_dy in range(3):
        gen_set(gloom_x, gloom_floor - 1 - open_dy, assets.tile("""
    ruinBg
    """))
# The cinder forge stands on the underworld floor.
def make_dungeon_cinder():
    cinder_x = wrand(20, 170)
    cinder_floor = uw_floor[cinder_x + 30]
    build_dungeon(cinder_x, cinder_floor, 3)
    for cinder_base in range(63):
        fill_under(cinder_x + cinder_base, cinder_floor + 1, assets.tile("""
    dungeonCinder
    """))
# The old watchtower next to where you start: climb it, open the supply crate, read the note.
def make_watchtower():
    tower_x = spawn_col - 12
    if space_taken(tower_x, heights[tower_x + 2] - 15, tower_x + 9, heights[tower_x + 2]):
        tower_x = spawn_col + 4
    tower_g = heights[tower_x + 2]
    use_space(tower_x, tower_g - 15, tower_x + 9, tower_g)
    for tower_cut in range(5):
        for tower_cut_dy in range(20):
            gen_set(tower_x + tower_cut, tower_g - 14 - tower_cut_dy, assets.tile("""
    transparency16
    """))
    build_room(tower_x, tower_g - 13, 5, 14, assets.tile("""
    ruinBrick
    """), 2)
    for tower_base in range(5):
        fill_under(tower_x + tower_base, tower_g + 1, assets.tile("""
    ruinBrick
    """))
    for tower_ledge in range(5):
        if tower_ledge % 2 == 0:
            gen_set(tower_x + 3, tower_g - 3 - tower_ledge * 2, assets.tile("""
    ledgeStone
    """))
        else:
            gen_set(tower_x + 1, tower_g - 3 - tower_ledge * 2, assets.tile("""
    ledgeStone
    """))
    # a way out onto the roof, with battlements and a torch
    gen_set(tower_x + 2, tower_g - 13, assets.tile("""
    transparency16
    """))
    gen_set(tower_x, tower_g - 14, assets.tile("""
    ruinBrick
    """))
    gen_set(tower_x + 4, tower_g - 14, assets.tile("""
    ruinBrick
    """))
    gen_set(tower_x + 3, tower_g - 14, assets.tile("""
    torch
    """))
    gen_set(tower_x + 2, tower_g - 1, assets.tile("""
    crateStarter
    """))
    gen_set(tower_x + 1, tower_g - 1, assets.tile("""
    torch
    """))
    gen_set(tower_x + 6, heights[tower_x + 6] - 1, assets.tile("""
    lorePost
    """))
    gen_set(tower_x + 8, heights[tower_x + 8] - 1, assets.tile("""
    campfire
    """))

# ---------------- themed ruins ----------------
ruin_kind = 0
def make_themed_ruin():
    global ruin_x, ruin_y, ruin_kind
    ruin_x = wrand(20, 228)
    ruin_y = wrand(95, 195)
    for ruin_try in range(8):
        if space_taken(ruin_x, ruin_y, ruin_x + 12, ruin_y + 4):
            ruin_x = wrand(20, 228)
            ruin_y = wrand(95, 195)
    use_space(ruin_x, ruin_y, ruin_x + 12, ruin_y + 4)
    ruin_kind = wrand(0, 3)
    if ruin_kind == 3:
        # an old mine: wooden walls, support beams, rails, a cart and ore all around
        build_room(ruin_x, ruin_y, 13, 5, assets.tile("""
    myTile18
    """), 2)
        for mine_dx in range(11):
            for mine_dy in range(3):
                gen_set(ruin_x + 1 + mine_dx, ruin_y + 1 + mine_dy, assets.tile("""
    myTile35
    """))
            gen_set(ruin_x + 1 + mine_dx, ruin_y + 3, assets.tile("""
    rail
    """))
        for beam_dy in range(3):
            gen_set(ruin_x + 3, ruin_y + 1 + beam_dy, assets.tile("""
    myTile17
    """))
            gen_set(ruin_x + 9, ruin_y + 1 + beam_dy, assets.tile("""
    myTile17
    """))
        gen_set(ruin_x + 6, ruin_y + 3, assets.tile("""
    mineCart
    """))
        gen_set(ruin_x + 11, ruin_y + 3, assets.tile("""
    crate
    """))
        gen_set(ruin_x + 5, ruin_y + 1, assets.tile("""
    torch
    """))
        for ore_i in range(6):
            ore_x = ruin_x + wrand(-2, 14)
            ore_y = ruin_y + wrand(-2, 6)
            if tile_is(tiles.get_tile_location(ore_x, ore_y), assets.tile("""
    myTile13
    """)) or tile_is(tiles.get_tile_location(ore_x, ore_y), assets.tile("""
    myTile14
    """)):
                if wchance(50):
                    gen_set(ore_x, ore_y, assets.tile("""
    oreIron
    """))
                else:
                    gen_set(ore_x, ore_y, assets.tile("""
    oreCopper
    """))
    else:
        build_room(ruin_x, ruin_y, 11, 5, assets.tile("""
    ruinBrick
    """), 2)
        gen_set(ruin_x + 5, ruin_y + 3, assets.tile("""
    crate
    """))
        if ruin_kind == 0:
            # a lost library
            for shelf_dx in [1, 2, 8, 9]:
                gen_set(ruin_x + shelf_dx, ruin_y + 2, assets.tile("""
    bookshelf
    """))
                gen_set(ruin_x + shelf_dx, ruin_y + 3, assets.tile("""
    bookshelf
    """))
            gen_set(ruin_x + 6, ruin_y + 3, assets.tile("""
    lorePost
    """))
        elif ruin_kind == 1:
            # an armory
            gen_set(ruin_x + 1, ruin_y + 3, assets.tile("""
    weaponRack
    """))
            gen_set(ruin_x + 2, ruin_y + 3, assets.tile("""
    weaponRack
    """))
            gen_set(ruin_x + 9, ruin_y + 3, assets.tile("""
    weaponRack
    """))
            gen_set(ruin_x + 8, ruin_y + 1, assets.tile("""
    banner
    """))
        else:
            # a storehouse
            for barrel_dx in [1, 2, 8, 9]:
                gen_set(ruin_x + barrel_dx, ruin_y + 3, assets.tile("""
    barrel
    """))
            gen_set(ruin_x + 1, ruin_y + 2, assets.tile("""
    barrel
    """))
        if wchance(40):
            gen_set(ruin_x + 7, ruin_y + 3, assets.tile("""
    skeleton
    """))
        gen_set(ruin_x + 4, ruin_y + 1, assets.tile("""
    torch
    """))

# ---------------- keys, doors and special crates ----------------
def open_key_chest(key_loc: tiles.Location):
    tiles.set_tile_at(key_loc, assets.tile("""
    ruinBg
    """))
    record_change(key_loc)
    give(I_KEY, 1)
    give(I_GOLD_BAR, 1)
    play_jingle(20)
    player1.say_text("A dungeon key! It opens the big door.", 2500)
def use_door(door_loc: tiles.Location):
    if inv[I_KEY] > 0:
        inv[I_KEY] = inv[I_KEY] - 1
        for door_dy in range(7):
            door_spot = tiles.get_tile_location(door_loc.column, door_loc.row - 3 + door_dy)
            if tile_is(door_spot, assets.tile("""
    dungeonDoor
    """)):
                tiles.set_tile_at(door_spot, assets.tile("""
    ruinBg
    """))
                tiles.set_wall_at(door_spot, False)
                record_change(door_spot)
        music.play(music.create_sound_effect(WaveShape.SQUARE, 200, 90, 120, 0, 500, SoundExpressionEffect.NONE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
        scene.camera_shake(2, 300)
        player1.say_text("The door creaks open...", 2000)
        block_changed(door_loc)
        mark_hud_dirty()
    else:
        sfx_error()
        player1.say_text("Locked. The key must be somewhere in here.", 2500)
def open_starter_crate(start_loc: tiles.Location):
    tiles.set_tile_at(start_loc, assets.tile("""
    ruinBg
    """))
    record_change(start_loc)
    give(I_WOOD, 12)
    give(I_TORCH, 8)
    give(I_COOKED, 3)
    give(I_STICKS, 4)
    play_jingle(20)
    player1.say_text("Supplies left by the expedition!", 2500)
# What kind of ruin is this crate in? 0 library, 1 armory, 2 storehouse, 3 mine, -1 none.
def crate_theme(theme_loc: tiles.Location):
    global found_theme
    found_theme = -1
    for theme_dy in range(5):
        for theme_dx in range(13):
            theme_spot = tiles.get_tile_location(Math.constrain(theme_loc.column - 6 + theme_dx, 0, 254), Math.constrain(theme_loc.row - 2 + theme_dy, 0, 254))
            if tile_is(theme_spot, assets.tile("""
    bookshelf
    """)):
                found_theme = 0
            elif tile_is(theme_spot, assets.tile("""
    weaponRack
    """)):
                found_theme = 1
            elif tile_is(theme_spot, assets.tile("""
    barrel
    """)):
                found_theme = 2
            elif tile_is(theme_spot, assets.tile("""
    rail
    """)):
                found_theme = 3
    return found_theme
found_theme = 0
armory_items = [47, 48, 51, 52, 49, 53]
def themed_loot(loot_theme: number):
    if loot_theme == 0:
        give(I_TONIC, 2)
        give(I_GOLD_BAR, 2)
        if Math.percent_chance(40):
            give_relic()
    elif loot_theme == 1:
        armory_given = False
        for armory_item in armory_items:
            if not (armory_given) and inv[armory_item] == 0:
                give(armory_item, 1)
                armory_given = True
        give(I_IRON_BAR, 3)
    elif loot_theme == 2:
        give(I_COOKED, 3)
        give(I_STEW, 2)
        give(I_CARROT, 4)
    else:
        give(I_IRON_ORE, 4)
        give(I_GOLD_ORE, 2)
        give(I_TORCH, 6)

# ---------------- traps and spawners ----------------
trap_spots: List[tiles.Location] = []
trap_kinds: List[number] = []
spawner_spots: List[tiles.Location] = []
trap_images = [assets.image("""
    shotThorn
    """), assets.image("""
    shotIce
    """), assets.image("""
    shotGloom
    """), assets.image("""
    shotFire
    """)]
trap_tiles = [assets.tile("""
    dartTrap
    """), assets.tile("""
    iceDripper
    """), assets.tile("""
    gloomTrap
    """), assets.tile("""
    ventFire
    """)]
def load_dungeon_state():
    global trap_spots, trap_kinds, spawner_spots
    trap_spots = []
    trap_kinds = []
    for trap_kind in range(4):
        for trap_spot in tiles.get_tiles_by_type(trap_tiles[trap_kind]):
            trap_spots.append(trap_spot)
            trap_kinds.append(trap_kind)
    spawner_spots = tiles.get_tiles_by_type(assets.tile("""
    spawner
    """))
trap_tick = 0
trap_bolt: Sprite = None
def on_update_interval_traps():
    global trap_tick, trap_bolt
    if world_gen_done == 1 and inmenu == 0:
        trap_tick += 1
        for trap_i2 in range(len(trap_spots)):
            trap_at = trap_spots[trap_i2]
            if abs(trap_at.column - player1.tilemap_location().column) <= 9 and abs(trap_at.row - player1.tilemap_location().row) <= 7 and (trap_tick + trap_at.column) % 3 == 0:
                trap_bolt = sprites.create(trap_images[trap_kinds[trap_i2]], SpriteKind.boss_shot)
                trap_bolt.lifespan = 2000
                trap_bolt.z = 46
                if trap_kinds[trap_i2] == 3:
                    trap_bolt.set_position(trap_at.x, trap_at.y - 12)
                    trap_bolt.vy = -170
                    trap_bolt.ay = 150
                else:
                    trap_bolt.set_position(trap_at.x, trap_at.y + 12)
                    trap_bolt.vy = 40
                    trap_bolt.ay = 320
game.on_update_interval(600, on_update_interval_traps)
spawned_mob: Sprite = None
def on_update_interval_spawners():
    global spawned_mob
    if world_gen_done == 1 and inmenu == 0:
        for spawn_at in spawner_spots:
            if abs(spawn_at.column - player1.tilemap_location().column) <= 10 and abs(spawn_at.row - player1.tilemap_location().row) <= 6 and tile_is(spawn_at, assets.tile("""
    spawner
    """)):
                guard_count = 0
                for guard in sprites.all_of_kind(SpriteKind.enemy):
                    if sprites.read_data_number(guard, "dg") == 1:
                        guard_count += 1
                if guard_count < 3:
                    guard_type = 0
                    for theme_i in range(4):
                        if tile_is(spawn_at.get_neighboring_location(CollisionDirection.BOTTOM), dungeon_walls[theme_i]):
                            guard_type = [1, 2, 0, 3][theme_i]
                    spawned_mob = sprites.create(mob_frames1[guard_type], SpriteKind.enemy)
                    tiles.place_on_tile(spawned_mob, spawn_at)
                    if not (mob_flies[guard_type]):
                        spawned_mob.ay = 500
                    sprites.set_data_number(spawned_mob, "type", guard_type)
                    sprites.set_data_number(spawned_mob, "hp", mob_hp[guard_type])
                    sprites.set_data_number(spawned_mob, "dg", 1)
                    animation.run_image_animation(spawned_mob, [mob_frames1[guard_type], mob_frames2[guard_type]], 300, True)
                    add_eyes(spawned_mob, guard_type)
                    spawned_mob.start_effect(effects.halo, 400)
game.on_update_interval(3000, on_update_interval_spawners)
def on_spikes(sprite12, location12):
    def on_throttle_spikes():
        hurt_player(8 * boss_power[difficulty])
        player1.vy = -170
    timer.throttle("spikes", 700, on_throttle_spikes)
scene.on_overlap_tile(SpriteKind.player, assets.tile("""
    spikes
    """), on_spikes)
scene.on_overlap_tile(SpriteKind.player, assets.tile("""
    spikesIce
    """), on_spikes)

# =====================================================================
#  MAP (V, or Menu > Map). It fills in as you explore.
# =====================================================================
explored: List[Buffer] = []
def init_explored():
    global explored
    explored = []
    for explore_sec in range(Math.max(1, secnum)):
        explored.append(Buffer.create(4096))
def on_update_interval_explore():
    if world_gen_done == 1 and world < len(explored):
        ex_col = Math.idiv(player1.tilemap_location().column, 4)
        ex_row = Math.idiv(player1.tilemap_location().row, 4)
        for ex_dy in range(9):
            for ex_dx in range(9):
                if ex_col - 4 + ex_dx >= 0 and (ex_col - 4 + ex_dx < 64 and (ex_row - 4 + ex_dy >= 0 and ex_row - 4 + ex_dy < 64)):
                    explored[world].set_uint8((ex_row - 4 + ex_dy) * 64 + ex_col - 4 + ex_dx, 1)
game.on_update_interval(500, on_update_interval_explore)
def map_color(map_col: number, map_row: number):
    if tiles.tile_at_location_is_wall(tiles.get_tile_location(map_col, map_row)):
        if map_row <= sky_row[map_col] + 1:
            return [7, 3, 1][Math.max(0, biome_at(map_col))]
        elif map_row < sky_row[map_col] + 8:
            return 14
        elif map_row >= UW_ROW - 2:
            return 8
        elif map_row > 152:
            return 12
        return 10
    if tile_is(tiles.get_tile_location(map_col, map_row), assets.tile("""
    myTile44
    """)) or tile_is(tiles.get_tile_location(map_col, map_row), assets.tile("""
    myTile50
    """)):
        return 4
    if map_row < sky_row[map_col]:
        return 9
    if map_row >= UW_ROW - 6:
        return 2
    if in_mushroom_zone(map_col, map_row):
        return 6
    return 11
map_open = False
map_sprite: Sprite = None
def open_map():
    global map_open, map_sprite, inmenu
    if world < len(explored):
        inmenu = 1
        map_open = True
        sfx_menu()
        map_img = image.create(204, 214)
        map_img.fill(15)
        map_img.draw_rect(0, 0, 204, 214, 13)
        if secworld == 1:
            map_img.print("MAP  section " + str(world + 1) + "/" + str(secnum), 6, 4, 1)
        else:
            map_img.print("MAP", 6, 4, 1)
        for map_by in range(64):
            for map_bx in range(64):
                if explored[world].get_uint8(map_by * 64 + map_bx) == 1:
                    map_img.fill_rect(6 + map_bx * 3, 16 + map_by * 3, 3, 3, map_color(map_bx * 4 + 2, map_by * 4 + 2))
        # Warden altars, your bed and you
        for map_altar in altar_spots:
            if explored[world].get_uint8(Math.idiv(map_altar.row, 4) * 64 + Math.idiv(map_altar.column, 4)) == 1:
                map_img.fill_rect(5 + Math.idiv(map_altar.column, 4) * 3, 15 + Math.idiv(map_altar.row, 4) * 3, 5, 5, 5)
        if has_bed and bed_world == world:
            map_img.fill_rect(5 + Math.idiv(bed_col, 4) * 3, 15 + Math.idiv(bed_row, 4) * 3, 5, 5, 2)
        map_img.fill_rect(4 + Math.idiv(player1.tilemap_location().column, 4) * 3, 14 + Math.idiv(player1.tilemap_location().row, 4) * 3, 7, 7, 15)
        map_img.fill_rect(5 + Math.idiv(player1.tilemap_location().column, 4) * 3, 15 + Math.idiv(player1.tilemap_location().row, 4) * 3, 5, 5, 1)
        map_img.print("you", 150, 4, 1)
        map_img.fill_rect(140, 5, 5, 5, 1)
        map_sprite = sprites.create(map_img, SpriteKind.hud)
        map_sprite.set_flag(SpriteFlag.RELATIVE_TO_CAMERA, True)
        map_sprite.set_flag(SpriteFlag.GHOST, True)
        map_sprite.set_position(160, 116)
        map_sprite.z = 300
def close_map():
    global map_open
    map_open = False
    sprites.destroy(map_sprite)
    sfx_menu_back()
    close_menus()
def on_v_key_pressed():
    if map_open:
        close_map()
    elif inmenu == 0 and world_gen_done == 1:
        open_map()
browserEvents.V.on_event(browserEvents.KeyEvent.PRESSED, on_v_key_pressed)
# Saves which parts of the map you have seen, run-length packed to save space.
def explored_packed():
    packed: List[number] = []
    for pack_sec in range(len(explored)):
        pack_value = 0
        pack_run = 0
        for pack_i in range(4096):
            if explored[pack_sec].get_uint8(pack_i) == pack_value:
                if pack_run == 255:
                    packed.append(255)
                    packed.append(0)
                    pack_run = 0
                pack_run += 1
            else:
                packed.append(pack_run)
                pack_value = 1 - pack_value
                pack_run = 1
        packed.append(pack_run)
    packed_buf = Buffer.create(len(packed))
    for packed_i in range(len(packed)):
        packed_buf.set_uint8(packed_i, packed[packed_i])
    return packed_buf
def unpack_explored(unpack_buf: Buffer):
    unpack_pos = 0
    for unpack_sec in range(len(explored)):
        unpack_cell = 0
        unpack_value = 0
        while unpack_cell < 4096 and unpack_pos < len(unpack_buf):
            unpack_run = unpack_buf.get_uint8(unpack_pos)
            unpack_pos += 1
            for unpack_k in range(unpack_run):
                if unpack_cell + unpack_k < 4096:
                    explored[unpack_sec].set_uint8(unpack_cell + unpack_k, unpack_value)
            unpack_cell += unpack_run
            unpack_value = 1 - unpack_value

# =====================================================================
#  GOALS (a gentle guide through the game, shown above the hotbar)
# =====================================================================
goal_texts = ["Chop trees until you have 5 wood", "Read the note by the old watchtower", "Make a crafting table (C)", "Make a wood pickaxe", "Place a torch",
    "Make a bed and sleep in it", "Smelt a copper bar in a furnace", "Make a copper sword or armor", "Craft a Thorn idol",
    "Beat the Bramble Heart (jungle temple)", "Beat the Rime Warden (ice temple)", "Beat the Gloom Lantern (deep vault)", "Beat the Cinder Colossus (underworld)"]
goal_index = 0
torch_placed = False
crafted: List[number] = []
for crafted_i in range(len(item_names)):
    crafted.append(0)
goal_text: TextSprite = None
def goal_done(goal_i: number):
    if goal_i == 0:
        return inv[I_WOOD] >= 5 or crafted[I_TABLE] == 1
    elif goal_i == 1:
        return found_pages[0] == 1
    elif goal_i == 2:
        return crafted[I_TABLE] == 1
    elif goal_i == 3:
        return pick_tier() >= 1
    elif goal_i == 4:
        return torch_placed
    elif goal_i == 5:
        return has_bed
    elif goal_i == 6:
        return inv[I_COPPER_BAR] > 0 or (pick_tier() >= 2 or crafted[I_COPPER_BAR] == 1)
    elif goal_i == 7:
        return weapon_damage() >= 2 or armor_level() >= 2
    elif goal_i == 8:
        return inv[I_IDOL] > 0 or wardens_beaten[0] == 1
    return wardens_beaten[goal_i - 9] == 1
def on_update_interval_goals():
    global goal_index, goal_text
    if world_gen_done == 1:
        if not (goal_text):
            goal_text = textsprite.create("", 0, 5)
            goal_text.set_outline(1, 15)
            goal_text.set_flag(SpriteFlag.RELATIVE_TO_CAMERA, True)
            goal_text.set_flag(SpriteFlag.GHOST, True)
            goal_text.z = 149
        goal_moved = False
        while goal_index < len(goal_texts) and goal_done(goal_index):
            goal_index += 1
            goal_moved = True
        if goal_moved and loading_save == 0:
            popup("Goal complete!")
            music.play(music.create_sound_effect(WaveShape.SINE, 800, 1600, 120, 0, 250, SoundExpressionEffect.NONE, InterpolationCurve.CURVE), music.PlaybackMode.IN_BACKGROUND)
        if fx_goals == 1 and (goal_index < len(goal_texts) and (not (warden) and inmenu == 0)):
            goal_text.set_text("Goal: " + goal_texts[goal_index])
            goal_text.set_position(160, 204)
            goal_text.set_flag(SpriteFlag.INVISIBLE, False)
        else:
            goal_text.set_flag(SpriteFlag.INVISIBLE, True)
game.on_update_interval(1000, on_update_interval_goals)

# =====================================================================
#  COMBAT FEEL: sword swings, damage numbers, health bars, knockback
# =====================================================================
player_facing = 1
hurt_until = 0
swing_sprite: Sprite = None
def swing():
    global swing_sprite
    def on_throttle_swing():
        global swing_sprite
        if player_facing > 0:
            swing_sprite = sprites.create(assets.image("""
    slashR
    """), SpriteKind.slash)
        else:
            swing_sprite = sprites.create(assets.image("""
    slashL
    """), SpriteKind.slash)
        swing_sprite.set_flag(SpriteFlag.GHOST, True)
        swing_sprite.set_position(player1.x + player_facing * 13, player1.y)
        swing_sprite.vx = player1.vx
        swing_sprite.lifespan = 120
        swing_sprite.z = 61
    timer.throttle("swing", 200, on_throttle_swing)
def damage_number(dmg_x: number, dmg_y: number, dmg_amount: number):
    dmg_text = textsprite.create(str(dmg_amount), 0, 2)
    dmg_text.set_outline(1, 15)
    dmg_text.set_flag(SpriteFlag.GHOST, True)
    dmg_text.set_position(dmg_x + randint(-4, 4), dmg_y - 10)
    dmg_text.vy = -35
    dmg_text.lifespan = 550
    dmg_text.z = 160
def show_mob_health(hit_mob: Sprite):
    mob_bar = statusbars.get_status_bar_attached_to(StatusBarKind.enemy_health, hit_mob)
    if not (mob_bar):
        mob_bar = statusbars.create(14, 2, StatusBarKind.enemy_health)
        mob_bar.attach_to_sprite(hit_mob, 2, 0)
        mob_bar.set_color(2, 15)
        mob_bar.max = mob_hp[sprites.read_data_number(hit_mob, "type")]
    mob_bar.value = Math.max(0, sprites.read_data_number(hit_mob, "hp"))

# =====================================================================
#  TITLE SCREEN
# =====================================================================
title_press: TextSprite = None
title_blink = False
def on_update_interval_title():
    for title_cloud in sprites.all_of_kind(SpriteKind.title_fx):
        if title_cloud.x > 360:
            title_cloud.x = -40
    global title_blink
    if title_press:
        title_blink = not (title_blink)
        title_press.set_flag(SpriteFlag.INVISIBLE, title_blink)
game.on_update_interval(500, on_update_interval_title)
def show_title():
    global title_press
    for cloud_i in range(4):
        title_sky = sprites.create(assets.image("""
    titleCloud
    """), SpriteKind.title_fx)
        title_sky.set_flag(SpriteFlag.GHOST, True)
        title_sky.set_position(randint(0, 320), randint(10, 70))
        title_sky.vx = randint(4, 9)
        title_sky.z = -5
    title_press = textsprite.create("Press A to start", 0, 1)
    title_press.set_outline(1, 15)
    title_press.set_position(160, 190)
    title_version = textsprite.create("v1.0", 0, 1)
    title_version.set_position(18, 232)
    title_credit = textsprite.create("by Wall Games", 0, 1)
    title_credit.set_position(276, 232)
    while not (controller.A.is_pressed() or browserEvents.mouse_left.is_pressed()):
        pause(20)
    sfx_menu_select()
    while controller.A.is_pressed() or browserEvents.mouse_left.is_pressed():
        pause(20)
    sprites.destroy(title_press)
    title_press = None
    sprites.destroy(title_version)
    sprites.destroy(title_credit)
    open_title_menu()


# =====================================================================
#  OPENING CUTSCENE
# =====================================================================
intro_on = False
intro_skip = False
intro_texts = ["For a hundred years nobody crossed the Shattered Peaks. Beyond them lies a land that is on no map: the Uncharted.",
    "Last spring the Cartographers' Guild sent eleven explorers through the Northern Pass to map it. None of them have returned.",
    "Now the Guild has sent you. Halfway through the pass the mountain roared... and the way home vanished under the rocks.",
    "You wake up on the far side, next to an old stone watchtower. Someone was here before you.",
    "Find the expedition's notes. Chart the land. And find out what they woke up."]
intro_skies = [assets.image("""
    bgSkyDay
    """), assets.image("""
    bgSkyNight
    """), assets.image("""
    bgSkyNight
    """), assets.image("""
    bgSkySunset
    """), assets.image("""
    bgSkyAurora
    """)]
intro_mountains = [assets.image("""
    bgMtnTundra
    """), assets.image("""
    bgMtnTundra
    """), assets.image("""
    bgMtnTundra
    """), assets.image("""
    bgMtnPlains
    """), assets.image("""
    bgMtnJungle
    """)]
intro_hills = [assets.image("""
    bgHillTundra
    """), assets.image("""
    bgHillTundra
    """), assets.image("""
    bgHillTundra
    """), assets.image("""
    bgHillPlains
    """), assets.image("""
    bgHillJungle
    """)]
# Splits text into lines that fit the screen.
def wrap_lines(wrap_text: str, wrap_width: number):
    wrapped: List[str] = []
    wrap_line = ""
    for wrap_word in wrap_text.split(" "):
        if len(wrap_line) + len(wrap_word) + 1 > wrap_width and len(wrap_line) > 0:
            wrapped.append(wrap_line)
            wrap_line = wrap_word
        elif len(wrap_line) > 0:
            wrap_line = wrap_line + " " + wrap_word
        else:
            wrap_line = wrap_word
    if len(wrap_line) > 0:
        wrapped.append(wrap_line)
    return wrapped
def intro_button_down():
    return controller.A.is_pressed() or (controller.B.is_pressed() or browserEvents.mouse_left.is_pressed())
cine_skip = False
cine_caption: Sprite = None
cine_props: List[Sprite] = []
def cine_check_skip():
    global cine_skip
    if controller.B.is_pressed():
        cine_skip = True
    return cine_skip
def cine_wait(cine_ms: number):
    cine_start = game.runtime()
    while not (cine_check_skip()) and game.runtime() - cine_start < cine_ms:
        pause(20)
def cine_fade_out(fade_ms: number):
    if not (cine_skip):
        color.start_fade(color.original_palette, color.black, fade_ms)
        cine_wait(fade_ms)
def cine_fade_in(fade_ms2: number):
    if not (cine_skip):
        color.start_fade(color.black, color.original_palette, fade_ms2)
        cine_wait(fade_ms2)
# A scene: a sky, plus mountains and hills that scroll at different speeds (like a camera pan).
def cine_scene(cine_sky: Image, cine_mtn: Image, cine_hill: Image, mtn_speed: number, hill_speed: number):
    global cine_props
    for old_prop in cine_props:
        sprites.destroy(old_prop)
    cine_props = []
    scene.set_background_image(cine_sky)
    scroller.set_layer_image(scroller.BackgroundLayer.LAYER0, cine_mtn)
    scroller.set_layer_image(scroller.BackgroundLayer.LAYER1, cine_hill)
    scroller.scroll_background_with_speed(0 - mtn_speed, 0, scroller.BackgroundLayer.LAYER0)
    scroller.scroll_background_with_speed(0 - hill_speed, 0, scroller.BackgroundLayer.LAYER1)
def cine_prop(prop_image: Image, prop_x: number, prop_y: number, prop_z: number):
    cine_new = sprites.create(prop_image, SpriteKind.title_fx)
    cine_new.set_flag(SpriteFlag.GHOST, True)
    cine_new.set_position(prop_x, prop_y)
    cine_new.z = prop_z
    cine_props.append(cine_new)
    return cine_new
# Types the caption one letter at a time. A shows it all at once, then moves on.
def cine_say(say_text: str):
    say_lines = wrap_lines(say_text, 50)
    say_total = 0
    for say_line in say_lines:
        say_total += len(say_line)
    say_img = image.create(320, 40)
    cine_caption.set_image(say_img)
    say_shown = 0
    a_ready = not (controller.A.is_pressed() or browserEvents.mouse_left.is_pressed())
    while not (cine_check_skip()) and say_shown < say_total:
        if (controller.A.is_pressed() or browserEvents.mouse_left.is_pressed()) and a_ready:
            say_shown = say_total
            a_ready = False
        else:
            say_shown += 1
        if not (controller.A.is_pressed() or browserEvents.mouse_left.is_pressed()):
            a_ready = True
        say_img.fill(0)
        say_left = say_shown
        for say_i in range(len(say_lines)):
            if say_left > 0:
                say_img.print(say_lines[say_i][0:Math.min(say_left, len(say_lines[say_i]))], 10, 4 + say_i * 11, 1)
            say_left += 0 - len(say_lines[say_i])
        if say_shown % 3 == 0:
            music.play(music.create_sound_effect(WaveShape.SQUARE, 1300, 1300, 35, 0, 12, SoundExpressionEffect.NONE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
        pause(28)
    say_img.print("A", 300, 28, 11)
    say_wait = game.runtime()
    while not (cine_check_skip()) and game.runtime() - say_wait < 3000:
        if (controller.A.is_pressed() or browserEvents.mouse_left.is_pressed()) and a_ready:
            say_wait = -10000
        if not (controller.A.is_pressed() or browserEvents.mouse_left.is_pressed()):
            a_ready = True
        pause(20)
def play_intro():
    global intro_on, cine_skip, cine_caption
    intro_on = True
    cine_skip = False
    while intro_button_down():
        pause(20)
    color.start_fade(color.original_palette, color.black, 500)
    pause(520)
    sprites.destroy_all_sprites_of_kind(SpriteKind.title_fx)
    # letterbox bars and the caption
    bar_top = sprites.create(image.create(320, 22), SpriteKind.title_fx)
    bar_top.image.fill(15)
    bar_top.set_position(160, 11)
    bar_top.z = 90
    bar_bottom = sprites.create(image.create(320, 50), SpriteKind.title_fx)
    bar_bottom.image.fill(15)
    bar_bottom.set_position(160, 215)
    bar_bottom.z = 90
    cine_caption = sprites.create(image.create(320, 40), SpriteKind.title_fx)
    cine_caption.set_position(160, 216)
    cine_caption.z = 91
    # 1. the Shattered Peaks
    cine_scene(assets.image("""
    bgSkyDay
    """), assets.image("""
    bgMtnTundra
    """), assets.image("""
    bgHillTundra
    """), 3, 9)
    for cine_cloud in range(3):
        cloud_prop = cine_prop(assets.image("""
    titleCloud
    """), 60 + cine_cloud * 110, 40 + cine_cloud * 12, 2)
        cloud_prop.vx = -6 - cine_cloud * 2
    cine_fade_in(900)
    if not (cine_skip):
        cine_say(intro_texts[0])
    # 2. the expedition walks into the pass at night
    cine_fade_out(500)
    if not (cine_skip):
        cine_scene(assets.image("""
    bgSkyNight
    """), assets.image("""
    bgMtnTundra
    """), assets.image("""
    bgHillTundra
    """), 5, 18)
        for cine_walker in range(3):
            walker = cine_prop(assets.image("""
    cineWalk1
    """), 120 + cine_walker * 24, 186 - cine_walker % 2 * 2, 5)
            animation.run_image_animation(walker, [assets.image("""
    cineWalk1
    """), assets.image("""
    cineWalk2
    """)], 200 + cine_walker * 20, True)
    cine_fade_in(700)
    if not (cine_skip):
        cine_say(intro_texts[1])
    # 3. the rockslide
    if not (cine_skip):
        cine_scene(assets.image("""
    bgSkyNight
    """), assets.image("""
    bgMtnTundra
    """), assets.image("""
    bgHillTundra
    """), 0, 0)
        lone = cine_prop(assets.image("""
    cineWalk1
    """), 150, 186, 5)
        animation.run_image_animation(lone, [assets.image("""
    cineWalk1
    """), assets.image("""
    cineWalk2
    """)], 260, True)
        music.play(music.create_sound_effect(WaveShape.NOISE, 120, 40, 140, 140, 2500, SoundExpressionEffect.NONE, InterpolationCurve.LINEAR), music.PlaybackMode.IN_BACKGROUND)
        scene.camera_shake(2, 3500)
        for rock_i in range(26):
            rock = cine_prop([assets.image("""
    cineRock1
    """), assets.image("""
    cineRock2
    """), assets.image("""
    cineRock3
    """)][rock_i % 3], randint(140, 360), -20 - rock_i * 22, 6)
            rock.vx = randint(-60, -30)
            rock.vy = randint(110, 170)
            rock.ay = 120
            rock.lifespan = 6000
        cine_say(intro_texts[2])
    if not (cine_skip):
        music.play(music.melody_playable(music.big_crash), music.PlaybackMode.IN_BACKGROUND)
        scene.camera_shake(8, 900)
        color.start_fade(color.original_palette, color.gray_scale, 120)
        cine_wait(250)
        color.start_fade(color.gray_scale, color.black, 900)
        cine_wait(1300)
    # 4. sunrise by the watchtower
    if not (cine_skip):
        cine_scene(assets.image("""
    bgSkySunset
    """), assets.image("""
    bgMtnPlains
    """), assets.image("""
    bgHillPlains
    """), 1, 3)
        cine_prop(assets.image("""
    cineTower
    """), 246, 140, 4)
        cine_prop(assets.image("""
    cineWalk1
    """), 170, 186, 5)
    cine_fade_in(1500)
    if not (cine_skip):
        cine_say(intro_texts[3])
    # 5. under the aurora: the title
    cine_fade_out(600)
    if not (cine_skip):
        cine_scene(assets.image("""
    bgSkyAurora
    """), assets.image("""
    bgMtnJungle
    """), assets.image("""
    bgHillJungle
    """), 2, 6)
    cine_fade_in(900)
    if not (cine_skip):
        cine_say(intro_texts[4])
    if not (cine_skip):
        title_card = textsprite.create("TERRA UNCHARTED", 0, 5)
        title_card.set_outline(1, 15)
        title_card.set_max_font_height(16)
        title_card.set_position(160, 90)
        title_card.z = 92
        cine_props.append(title_card)
        music.play(music.create_sound_effect(WaveShape.TRIANGLE, 400, 800, 150, 0, 900, SoundExpressionEffect.NONE, InterpolationCurve.CURVE), music.PlaybackMode.IN_BACKGROUND)
        cine_wait(2600)
    cine_fade_out(900)
    # back to normal (also when skipped)
    for end_prop in cine_props:
        sprites.destroy(end_prop)
    sprites.destroy_all_sprites_of_kind(SpriteKind.title_fx)
    scroller.scroll_background_with_speed(0, 0, scroller.BackgroundLayer.LAYER0)
    scroller.scroll_background_with_speed(0, 0, scroller.BackgroundLayer.LAYER1)
    scroller.set_layer_image(scroller.BackgroundLayer.LAYER0, blank_image)
    scroller.set_layer_image(scroller.BackgroundLayer.LAYER1, blank_image)
    scene.set_background_image(assets.image("""
    bgTitle
    """))
    # fade back in (this also replaces the last fade, which would otherwise finish one frame later and leave the screen black)
    color.start_fade(color.black, color.original_palette, 400)
    pause(450)
    color.set_palette(color.original_palette)
    intro_on = False


# Sand and clay pockets near the surface, ice in the tundra, moss in the stone under the jungle,
# and a few sandy patches on the plains.
def vein_at(vein_tile: Image, vein_host: Image, vein_col: number, vein_row: number):
    for vein_step2 in range(wrand(4, 9)):
        if tile_is(tiles.get_tile_location(vein_col, vein_row), vein_host):
            tiles.set_tile_at(tiles.get_tile_location(vein_col, vein_row), vein_tile)
        vein_col = Math.constrain(vein_col + wrand(-1, 1), 1, 253)
        vein_row = vein_row + wrand(-1, 1)
def make_materials():
    # clay and sand just under the grass, ice under the snow (placed by the real ground height)
    for clay_i in range(30 + ore_amount * 10):
        clay_x = wrand(3, 251)
        if biome_map[clay_x] == 0:
            vein_at(assets.tile("""
    clay
    """), assets.tile("""
    myTile1
    """), clay_x, heights[clay_x] + wrand(2, 7))
        elif biome_map[clay_x] == 1:
            vein_at(assets.tile("""
    clay
    """), assets.tile("""
    myTile64
    """), clay_x, heights[clay_x] + wrand(2, 7))
        else:
            vein_at(assets.tile("""
    iceBlock
    """), assets.tile("""
    myTile61
    """), clay_x, heights[clay_x] + wrand(1, 6))
    for sand_i in range(14 + ore_amount * 5):
        sand_x = wrand(3, 251)
        vein_at(assets.tile("""
    sand
    """), assets.tile("""
    myTile1
    """), sand_x, heights[sand_x] + wrand(2, 6))
        vein_at(assets.tile("""
    sand
    """), assets.tile("""
    myTile13
    """), sand_x, heights[sand_x] + wrand(14, 50))
    for moss_i in range(60):
        moss_x = wrand(5, 249)
        moss_y = heights[moss_x] + wrand(12, 60)
        if biome_map[moss_x] == 1:
            for moss_step in range(wrand(4, 9)):
                if tile_is(tiles.get_tile_location(moss_x, moss_y), assets.tile("""
    myTile13
    """)) or tile_is(tiles.get_tile_location(moss_x, moss_y), assets.tile("""
    myTile14
    """)):
                    tiles.set_tile_at(tiles.get_tile_location(moss_x, moss_y), assets.tile("""
    mossRock
    """))
                moss_x = Math.constrain(moss_x + wrand(-1, 1), 1, 253)
                moss_y = moss_y + wrand(-1, 1)
    for patch_i in range(wrand(1, 3)):
        patch_x = wrand(20, 225)
        if biome_map[patch_x] == 0 and biome_map[patch_x + 6] == 0:
            for patch_dx in range(wrand(3, 6)):
                for patch_dy in range(3):
                    tiles.set_tile_at(tiles.get_tile_location(patch_x + patch_dx, heights[patch_x + patch_dx] + patch_dy), assets.tile("""
    sand
    """))


# =====================================================================
#  BACKGROUND WALLS (their own layer, drawn behind everything: see walls.ts)
# =====================================================================
# wall types 1-4 come from these items
wall_items = [7, 81, 82, 83]
walls.set_images([assets.tile("""
    myTile17
    """), assets.tile("""
    stoneBacking
    """), assets.tile("""
    brickBacking
    """), assets.tile("""
    window
    """)])
wall_keys: List[number] = []
wall_types: List[number] = []
def record_wall(wall_loc: tiles.Location, wall_kind: number):
    wall_key = world * 65536 + wall_loc.row * 256 + wall_loc.column
    if wall_keys.index_of(wall_key) >= 0:
        wall_types[wall_keys.index_of(wall_key)] = wall_kind
    else:
        wall_keys.append(wall_key)
        wall_types.append(wall_kind)
def place_wall(wall_spot: tiles.Location, wall_kind2: number):
    # a cave or ruin wall (or an old-style backing tile) makes way for the new wall
    if comp_index(wall_spot) >= 0:
        tiles.set_tile_at(wall_spot, comp_objs[comp_index(wall_spot) % 15])
        record_change(wall_spot)
    elif tile_is(wall_spot, assets.tile("""
    myTile35
    """)) or (tile_is(wall_spot, assets.tile("""
    myTile34
    """)) or (tile_is(wall_spot, assets.tile("""
    myTile36
    """)) or (tile_is(wall_spot, assets.tile("""
    myTile38
    """)) or (tile_is(wall_spot, assets.tile("""
    myTile54
    """)) or (tile_is(wall_spot, assets.tile("""
    mushBg
    """)) or (tile_is(wall_spot, assets.tile("""
    ruinBg
    """)) or (tile_is(wall_spot, assets.tile("""
    myTile17
    """)) or (tile_is(wall_spot, assets.tile("""
    stoneBacking
    """)) or (tile_is(wall_spot, assets.tile("""
    brickBacking
    """)) or tile_is(wall_spot, assets.tile("""
    window
    """))))))))))):
        tiles.set_tile_at(wall_spot, assets.tile("""
    transparency16
    """))
        tiles.set_wall_at(wall_spot, False)
        record_change(wall_spot)
    walls.set(world, wall_spot.column, wall_spot.row, wall_kind2)
    record_wall(wall_spot, wall_kind2)
    inv[selected_item] = inv[selected_item] - 1
    select.start_effect(effects.ashes, 150)
    sfx_place()
    mark_hud_dirty()
def break_wall(broken_wall: tiles.Location):
    broken_kind = walls.get(world, broken_wall.column, broken_wall.row)
    walls.set(world, broken_wall.column, broken_wall.row, 0)
    record_wall(broken_wall, 0)
    select.start_effect(effects.ashes, 150)
    sfx_block(wall_items[broken_kind - 1], True)
    give(wall_items[broken_kind - 1], 1)
# Saved like the block changes: [section, count high, count low] then [column, row, wall type] for each.
def walls_packed():
    wall_secs: List[number] = []
    for wall_key2 in wall_keys:
        if wall_secs.index_of(Math.idiv(wall_key2, 65536)) < 0:
            wall_secs.append(Math.idiv(wall_key2, 65536))
    wall_count_all = 0
    for wall_kind3 in wall_types:
        if wall_kind3 > 0:
            wall_count_all += 1
    wall_buf = Buffer.create(len(wall_secs) * 3 + wall_count_all * 3)
    wall_pos = 0
    for wall_sec in wall_secs:
        wall_sec_count = 0
        for wall_i in range(len(wall_keys)):
            if Math.idiv(wall_keys[wall_i], 65536) == wall_sec and wall_types[wall_i] > 0:
                wall_sec_count += 1
        wall_buf.set_uint8(wall_pos, wall_sec)
        wall_buf.set_uint8(wall_pos + 1, Math.idiv(wall_sec_count, 256))
        wall_buf.set_uint8(wall_pos + 2, wall_sec_count % 256)
        wall_pos += 3
        for wall_j in range(len(wall_keys)):
            if Math.idiv(wall_keys[wall_j], 65536) == wall_sec and wall_types[wall_j] > 0:
                wall_buf.set_uint8(wall_pos, wall_keys[wall_j] % 256)
                wall_buf.set_uint8(wall_pos + 1, Math.idiv(wall_keys[wall_j], 256) % 256)
                wall_buf.set_uint8(wall_pos + 2, wall_types[wall_j])
                wall_pos += 3
    return wall_buf
def unpack_walls(wall_data: Buffer):
    unpack_wall_pos = 0
    while unpack_wall_pos + 2 < len(wall_data):
        unpack_sec = wall_data.get_uint8(unpack_wall_pos)
        unpack_count = wall_data.get_uint8(unpack_wall_pos + 1) * 256 + wall_data.get_uint8(unpack_wall_pos + 2)
        unpack_wall_pos += 3
        for unpack_wall_i in range(unpack_count):
            walls.set(unpack_sec, wall_data.get_uint8(unpack_wall_pos), wall_data.get_uint8(unpack_wall_pos + 1), wall_data.get_uint8(unpack_wall_pos + 2))
            wall_keys.append(unpack_sec * 65536 + wall_data.get_uint8(unpack_wall_pos + 1) * 256 + wall_data.get_uint8(unpack_wall_pos))
            wall_types.append(wall_data.get_uint8(unpack_wall_pos + 2))
            unpack_wall_pos += 3

play_music(7)
show_title()
