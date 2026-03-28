// 游戏平衡测试

describe('Game Balance', () => {
    // 模拟游戏配置
    const GameConfig = {
        SURVIVAL: {
            MAX_HUNGER: 100,
            MAX_THIRST: 100,
            BASE_HEALTH: 10,
            HUNGER_RATE: 0.1,
            THIRST_RATE: 0.15,
            FOOD_VALUES: {
                'fish': 20,
                'coconut': 15,
                'fruit': 12,
                'dried_fish': 30
            },
            DRINK_VALUES: {
                'water': 30,
                'coconut': 15
            },
            HEAL_VALUES: {
                'medicine': 5,
                'healing_salve': 10
            }
        },

        INCOME: {
            'gatherer': {
                delay: 10,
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

        BUILDINGS: {
            'fire': { 'wood': 5 },
            'shelter': { 'wood': 20, 'palm_leaf': 10 },
            'trap': { base: { 'wood': 10, 'rope': 2 }, increment: { 'wood': 5 } },
            'hut': { base: { 'wood': 100, 'palm_leaf': 30 }, increment: { 'wood': 50, 'palm_leaf': 15 } }
        },

        ENEMIES: {
            'crab': { health: 3, damage: 1, cooldown: 2 },
            'wild_boar': { health: 5, damage: 2, cooldown: 2 },
            'snake': { health: 2, damage: 3, cooldown: 1 },
            'shark': { health: 8, damage: 4, cooldown: 2 },
            'crocodile': { health: 12, damage: 5, cooldown: 3 },
            'bear': { health: 15, damage: 6, cooldown: 3 }
        },

        WEAPONS: {
            'fists': { damage: 1, cooldown: 2 },
            'stone': { damage: 1, cooldown: 2 },
            'spear': { damage: 2, cooldown: 2 },
            'machete': { damage: 3, cooldown: 2 },
            'bow': { damage: 3, cooldown: 1 },
            'crossbow': { damage: 5, cooldown: 1 }
        }
    };

    // 计算建筑成本辅助函数
    function calculateCost(config, level) {
        var cost = {};

        if (config.base) {
            for (var r in config.base) {
                cost[r] = config.base[r];
            }
            if (config.increment) {
                for (var r in config.increment) {
                    cost[r] = (cost[r] || 0) + config.increment[r] * level;
                }
            }
        } else {
            for (var key in config) {
                cost[key] = config[key];
            }
        }

        return cost;
    }

    test('survival times are reasonable', () => {
        var hungerTime = GameConfig.SURVIVAL.MAX_HUNGER / GameConfig.SURVIVAL.HUNGER_RATE;
        var thirstTime = GameConfig.SURVIVAL.MAX_THIRST / GameConfig.SURVIVAL.THIRST_RATE;

        // 饥饿应该 10-30 分钟消耗完
        expect(hungerTime).toBeGreaterThan(600);
        expect(hungerTime).toBeLessThan(1800);

        // 口渴应该 5-20 分钟消耗完
        expect(thirstTime).toBeGreaterThan(300);
        expect(thirstTime).toBeLessThan(1200);
    });

    test('food restores reasonable amount', () => {
        for (var food in GameConfig.SURVIVAL.FOOD_VALUES) {
            var value = GameConfig.SURVIVAL.FOOD_VALUES[food];
            // 食物应该恢复 10-50% 的饥饿值
            expect(value).toBeGreaterThan(10);
            expect(value).toBeLessThan(50);
        }
    });

    test('drinks restore reasonable amount', () => {
        for (var drink in GameConfig.SURVIVAL.DRINK_VALUES) {
            var value = GameConfig.SURVIVAL.DRINK_VALUES[drink];
            // 饮品应该恢复 10-50% 的口渴值
            expect(value).toBeGreaterThan(10);
            expect(value).toBeLessThan(50);
        }
    });

    test('building costs increase appropriately', () => {
        for (var building in GameConfig.BUILDINGS) {
            var config = GameConfig.BUILDINGS[building];
            if (config.increment) {
                var cost0 = calculateCost(config, 0);
                var cost5 = calculateCost(config, 5);

                // 只检查有递增的资源，5级成本应该是初始成本的 1.5x-5x
                for (var r in config.increment) {
                    var ratio = cost5[r] / cost0[r];
                    expect(ratio).toBeGreaterThan(1.5);
                    expect(ratio).toBeLessThan(5);
                }
            }
        }
    });

    test('early enemies are beatable', () => {
        var fists = GameConfig.WEAPONS.fists;

        for (var enemy in GameConfig.ENEMIES) {
            var e = GameConfig.ENEMIES[enemy];
            var turnsToKill = Math.ceil(e.health / fists.damage);

            // 用拳头应该能在 20 回合内击败任何敌人
            expect(turnsToKill).toBeLessThan(20);
        }
    });

    test('income rates are balanced', () => {
        for (var worker in GameConfig.INCOME) {
            var config = GameConfig.INCOME[worker];

            // 产出间隔应该在 5-30 秒
            expect(config.delay).toBeGreaterThanOrEqual(5);
            expect(config.delay).toBeLessThanOrEqual(30);
        }
    });

    test('weapons are progressively stronger', () => {
        var weapons = Object.keys(GameConfig.WEAPONS);
        var damages = weapons.map(w => GameConfig.WEAPONS[w].damage);

        // 后期武器应该比初始武器强
        expect(damages[damages.length - 1]).toBeGreaterThan(damages[0]);
    });

    test('enemy difficulty scales', () => {
        var enemies = Object.keys(GameConfig.ENEMIES);
        var firstEnemy = GameConfig.ENEMIES[enemies[0]];
        var lastEnemy = GameConfig.ENEMIES[enemies[enemies.length - 1]];

        // 后期敌人应该比初期敌人更强
        expect(lastEnemy.health).toBeGreaterThan(firstEnemy.health);
        expect(lastEnemy.damage).toBeGreaterThanOrEqual(firstEnemy.damage);
    });

    test('thirst depletes faster than hunger', () => {
        // 口渴消耗速率应该快于饥饿
        expect(GameConfig.SURVIVAL.THIRST_RATE).toBeGreaterThan(GameConfig.SURVIVAL.HUNGER_RATE);
    });

    test('healing values are reasonable', () => {
        for (var item in GameConfig.SURVIVAL.HEAL_VALUES) {
            var value = GameConfig.SURVIVAL.HEAL_VALUES[item];
            // 医疗物品应该恢复 20-100% 的基础生命值
            expect(value).toBeGreaterThan(2);
            expect(value).toBeLessThanOrEqual(GameConfig.SURVIVAL.BASE_HEALTH);
        }
    });
});
