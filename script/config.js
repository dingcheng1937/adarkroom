/**
 * 游戏数值配置文件
 * 集中管理所有游戏平衡相关的数值
 */

var GameConfig = {
    // === 生存数值 ===
    SURVIVAL: {
        MAX_HUNGER: 100,
        MAX_THIRST: 100,
        BASE_HEALTH: 10,

        // 消耗速率 (每秒)
        HUNGER_RATE: 0.1,      // 100秒消耗完
        THIRST_RATE: 0.15,     // 67秒消耗完

        // 食物恢复值
        FOOD_VALUES: {
            'fish': 20,
            'coconut': 15,
            'fruit': 12,
            'dried_fish': 30
        },

        // 饮品恢复值
        DRINK_VALUES: {
            'water': 30,
            'coconut': 15
        },

        // 医疗恢复值
        HEAL_VALUES: {
            'medicine': 5,
            'healing_salve': 10
        }
    },

    // === 工人产出 ===
    INCOME: {
        'gatherer': {
            delay: 10,  // 秒
            stores: { 'wood': 1, 'palm_leaf': 0.5 }
        },
        'fisher': {
            delay: 10,
            stores: { 'fish': 1 }
        },
        'hunter': {
            delay: 12,
            stores: { 'fish': 0.5, 'shell': 0.3 }
        },
        'miner': {
            delay: 15,
            stores: { 'stone': 1, 'iron': 0.2 }
        },
        'sailor': {
            delay: 12,
            stores: { 'fish': 1, 'shell': 0.5, 'salvage': 0.05 }
        }
    },

    // === 建筑成本 ===
    BUILDINGS: {
        'fire': { 'wood': 5 },
        'shelter': { 'wood': 20, 'palm_leaf': 10 },
        'trap': { base: { 'wood': 10, 'rope': 2 }, increment: { 'wood': 5 } },
        'hut': { base: { 'wood': 100, 'palm_leaf': 30 }, increment: { 'wood': 50, 'palm_leaf': 15 } },
        'storage': { 'wood': 50, 'stone': 20 },
        'fishing_hut': { 'wood': 50, 'rope': 10 },
        'workshop': { 'wood': 80, 'stone': 40, 'rope': 10 },
        'dock': { 'wood': 150, 'rope': 50, 'stone': 30 },
        'lookout': { 'wood': 80, 'rope': 20, 'stone': 30 },
        'raft': { 'wood': 100, 'rope': 30 }
    },

    // === 探索数值 ===
    WORLD: {
        RADIUS: 30,
        BASE_WATER: 10,
        BASE_FOOD: 5,
        MOVES_PER_FOOD: 3,
        MOVES_PER_WATER: 2,
        FIGHT_CHANCE: 0.15,
        VISION_BASE: 2
    },

    // === 敌人属性 ===
    ENEMIES: {
        'crab': { health: 3, damage: 1, cooldown: 2 },
        'wild_boar': { health: 5, damage: 2, cooldown: 2 },
        'snake': { health: 2, damage: 3, cooldown: 1 },
        'shark': { health: 8, damage: 4, cooldown: 2 },
        'crocodile': { health: 12, damage: 5, cooldown: 3 },
        'bear': { health: 15, damage: 6, cooldown: 3 }
    },

    // === 武器属性 ===
    WEAPONS: {
        'fists': { damage: 1, cooldown: 2 },
        'stone': { damage: 1, cooldown: 2 },
        'spear': { damage: 2, cooldown: 2 },
        'machete': { damage: 3, cooldown: 2 },
        'bow': { damage: 3, cooldown: 1 },
        'crossbow': { damage: 5, cooldown: 1 }
    }
};
