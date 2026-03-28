/**
 * 敌人定义 - 荒岛求生主题
 * 为岛屿探索系统定义敌人类型
 **/

var Enemies = {
    // === 基础敌人 (近岸区域) ===

    'crab': {
        name: _('大螃蟹'),
        chara: 'C',
        health: 3,
        damage: 1,
        hit: 0.8,
        attackDelay: 2,
        terrain: [World.TILE.BEACH],
        maxDistance: 10,
        loot: {
            'shell': { min: 1, max: 3, chance: 0.9 },
            'fish': { min: 1, max: 2, chance: 0.4 }
        },
        notification: _('一只大螃蟹挥舞着钳子冲过来！'),
        deathMessage: _('螃蟹被你打败了')
    },

    'wild_boar': {
        name: _('野猪'),
        chara: 'P',
        health: 5,
        damage: 2,
        hit: 0.8,
        attackDelay: 2,
        terrain: [World.TILE.JUNGLE],
        maxDistance: 15,
        loot: {
            'fish': { min: 2, max: 4, chance: 0.9 },
            'rope': { min: 1, max: 2, chance: 0.4 }
        },
        notification: _('一头野猪从丛林中冲了出来！'),
        deathMessage: _('野猪倒下了')
    },

    'snake': {
        name: _('毒蛇'),
        chara: 'S',
        health: 2,
        damage: 3,
        hit: 0.7,
        attackDelay: 1,
        terrain: [World.TILE.JUNGLE, World.TILE.SWAMP],
        maxDistance: 20,
        special: 'poison',
        loot: {
            'medicine': { min: 1, max: 2, chance: 0.6 },
            'fish': { min: 1, max: 1, chance: 0.3 }
        },
        notification: _('一条毒蛇从草丛中窜出！'),
        deathMessage: _('毒蛇被斩断了')
    },

    'rock_golem': {
        name: _('岩石怪'),
        chara: 'R',
        health: 8,
        damage: 3,
        hit: 0.7,
        attackDelay: 3,
        terrain: [World.TILE.ROCKS],
        maxDistance: 25,
        loot: {
            'stone': { min: 3, max: 8, chance: 0.9 },
            'iron': { min: 1, max: 3, chance: 0.5 }
        },
        notification: _('岩石突然动了起来！'),
        deathMessage: _('岩石怪崩塌了')
    },

    // === 中级敌人 ===

    'shark': {
        name: _('鲨鱼'),
        chara: 'H',
        health: 8,
        damage: 4,
        hit: 0.8,
        attackDelay: 2,
        terrain: [World.TILE.WATER, World.TILE.DEEP_WATER],
        maxDistance: 30,
        loot: {
            'fish': { min: 5, max: 10, chance: 0.9 },
            'gem': { min: 1, max: 1, chance: 0.2 }
        },
        notification: _('一条鲨鱼在水中游弋！'),
        deathMessage: _('鲨鱼沉入了水底')
    },

    'wildcat': {
        name: _('野猫'),
        chara: 'F',
        health: 6,
        damage: 3,
        hit: 0.85,
        attackDelay: 1,
        terrain: [World.TILE.JUNGLE, World.TILE.MOUNTAIN],
        maxDistance: 25,
        loot: {
            'fish': { min: 2, max: 3, chance: 0.7 },
            'charm': { min: 1, max: 1, chance: 0.2 }
        },
        notification: _('一只野猫盯着你！'),
        deathMessage: _('野猫逃走了')
    },

    'jaguar': {
        name: _('美洲豹'),
        chara: 'J',
        health: 10,
        damage: 4,
        hit: 0.8,
        attackDelay: 1,
        terrain: [World.TILE.JUNGLE],
        maxDistance: 30,
        loot: {
            'fish': { min: 4, max: 8, chance: 0.9 },
            'leather': { min: 1, max: 3, chance: 0.5 }
        },
        notification: _('一只美洲豹扑向你！'),
        deathMessage: _('美洲豹被击败了')
    },

    // === 高级敌人 ===

    'crocodile': {
        name: _('鳄鱼'),
        chara: 'R',
        health: 12,
        damage: 5,
        hit: 0.75,
        attackDelay: 3,
        terrain: [World.TILE.SWAMP],
        maxDistance: 30,
        loot: {
            'shell': { min: 5, max: 10, chance: 0.9 },
            'iron': { min: 1, max: 3, chance: 0.5 },
            'leather': { min: 2, max: 4, chance: 0.6 }
        },
        notification: _('一条鳄鱼潜伏在沼泽中！'),
        deathMessage: _('鳄鱼被你杀死了')
    },

    'bear': {
        name: _('熊'),
        chara: 'B',
        health: 15,
        damage: 6,
        hit: 0.8,
        attackDelay: 3,
        terrain: [World.TILE.MOUNTAIN],
        maxDistance: 30,
        loot: {
            'fish': { min: 10, max: 15, chance: 0.9 },
            'gem': { min: 1, max: 2, chance: 0.3 },
            'leather': { min: 3, max: 5, chance: 0.7 }
        },
        notification: _('一头巨大的熊挡住了去路！'),
        deathMessage: _('熊倒下了')
    },

    // === 水域敌人 ===

    'piranha': {
        name: _('食人鱼群'),
        chara: 'F',
        health: 4,
        damage: 2,
        hit: 0.9,
        attackDelay: 1,
        terrain: [World.TILE.WATER],
        maxDistance: 25,
        loot: {
            'fish': { min: 3, max: 6, chance: 0.8 }
        },
        notification: _('一群食人鱼围了上来！'),
        deathMessage: _('食人鱼散去了')
    },

    // === 特殊敌人 ===

    'pirate_ghost': {
        name: _('海盗幽灵'),
        chara: 'G',
        health: 10,
        damage: 4,
        hit: 0.8,
        attackDelay: 1,
        terrain: [World.TILE.DEEP_WATER],
        maxDistance: 30,
        special: 'ghost',
        loot: {
            'gold': { min: 10, max: 30, chance: 1.0 },
            'gem': { min: 1, max: 3, chance: 0.5 }
        },
        notification: _('一个幽灵海盗出现了！'),
        deathMessage: _('幽灵消散了')
    },

    'island_spirit': {
        name: _('岛屿之灵'),
        chara: 'I',
        health: 20,
        damage: 5,
        hit: 0.7,
        attackDelay: 2,
        terrain: [World.TILE.MOUNTAIN, World.TILE.SWAMP],
        maxDistance: 30,
        special: 'magic',
        loot: {
            'charm': { min: 2, max: 4, chance: 1.0 },
            'gem': { min: 2, max: 5, chance: 0.8 },
            'gold': { min: 5, max: 15, chance: 0.6 }
        },
        notification: _('一股神秘的力量凝聚成形！'),
        deathMessage: _('岛屿之灵化作光芒消散')
    }
};

/**
 * 根据地形获取可能的敌人列表
 */
Enemies.getByTerrain = function(terrain, distance) {
    var result = [];

    for (var id in this) {
        if (typeof this[id] === 'function') continue;

        var enemy = this[id];
        if (enemy.terrain && enemy.terrain.includes(terrain)) {
            if (!enemy.maxDistance || distance <= enemy.maxDistance) {
                result.push(id);
            }
        }
    }

    return result;
};

/**
 * 获取随机敌人
 */
Enemies.getRandom = function(terrain, distance) {
    var possible = this.getByTerrain(terrain, distance);

    if (possible.length === 0) return null;

    return possible[Math.floor(Math.random() * possible.length)];
};

/**
 * 获取遭遇概率
 */
Enemies.getEncounterChance = function(terrain, isDay) {
    var props = World.TerrainProperties[terrain];
    var baseChance = 0.15;  // 基础 15%

    if (props) {
        // 危险区域增加遭遇概率
        baseChance += props.danger * 0.3;
    }

    // 夜晚增加危险
    if (!isDay) {
        baseChance *= 1.5;
    }

    return Math.min(baseChance, 0.6);  // 最高 60%
};
