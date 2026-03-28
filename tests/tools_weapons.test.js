// 工具与武器测试

describe('Tools and Weapons', () => {
    // 模拟武器系统
    const Weapons = {
        'fists': {
            name: '拳头',
            damage: 1,
            cooldown: 2,
            cost: null
        },
        'stone': {
            name: '石块',
            damage: 1,
            cooldown: 2,
            cost: null
        },
        'spear': {
            name: '石矛',
            damage: 2,
            cooldown: 2,
            cost: { 'wood': 3, 'stone': 1 }
        },
        'machete': {
            name: '砍刀',
            damage: 3,
            cooldown: 2,
            cost: { 'iron': 3, 'wood': 1 }
        },
        'bow': {
            name: '弓箭',
            damage: 3,
            cooldown: 1,
            cost: { 'wood': 4, 'rope': 2 }
        },
        'crossbow': {
            name: '弩',
            damage: 5,
            cooldown: 1,
            cost: { 'wood': 6, 'iron': 3, 'rope': 3 }
        },
        'flare_gun': {
            name: '信号枪',
            damage: 6,
            cooldown: 1,
            cost: { 'salvage': 10, 'gold': 20 }
        }
    };

    // 模拟工具系统
    const Tools = {
        'stone_axe': {
            name: '石斧',
            type: 'gathering',
            bonus: { 'wood': 0.5 },
            durability: 50,
            cost: { 'stone': 2, 'wood': 1, 'rope': 1 }
        },
        'stone_pick': {
            name: '石镐',
            type: 'mining',
            bonus: { 'stone': 0.5, 'iron': 0.3 },
            durability: 40,
            cost: { 'stone': 3, 'wood': 2, 'rope': 1 }
        },
        'fishing_spear': {
            name: '鱼叉',
            type: 'fishing',
            bonus: { 'fish': 1.0 },
            durability: 30,
            cost: { 'wood': 3, 'stone': 1, 'rope': 1 }
        },
        'compass': {
            name: '指南针',
            type: 'navigation',
            bonus: { 'vision': 1 },
            durability: null,
            cost: { 'iron': 2, 'gold': 5 }
        },
        'torch': {
            name: '火把',
            type: 'light',
            bonus: { 'vision': 1, 'warmth': 1 },
            durability: 20,
            cost: { 'wood': 2, 'rope': 1 }
        },
        'water_skin': {
            name: '水袋',
            type: 'survival',
            bonus: { 'water': 10 },
            durability: 30,
            cost: { 'leather': 3, 'rope': 1 }
        },
        'backpack': {
            name: '背包',
            type: 'storage',
            bonus: { 'capacity': 5 },
            durability: null,
            cost: { 'leather': 5, 'rope': 3 }
        }
    };

    // 武器测试
    describe('Weapons', () => {
        test('weapons have valid damage values', () => {
            for (const id in Weapons) {
                const weapon = Weapons[id];
                expect(weapon.damage).toBeGreaterThan(0);
                expect(weapon.cooldown).toBeGreaterThan(0);
            }
        });

        test('weapons have names in Chinese', () => {
            for (const id in Weapons) {
                expect(/[\u4e00-\u9fa5]/.test(Weapons[id].name)).toBe(true);
            }
        });

        test('weapon cooldown is reasonable', () => {
            for (const id in Weapons) {
                const weapon = Weapons[id];
                expect(weapon.cooldown).toBeGreaterThanOrEqual(1);
                expect(weapon.cooldown).toBeLessThanOrEqual(3);
            }
        });

        test('basic weapons have no cost', () => {
            expect(Weapons['fists'].cost).toBeNull();
            expect(Weapons['stone'].cost).toBeNull();
        });

        test('advanced weapons have higher damage', () => {
            expect(Weapons['flare_gun'].damage).toBeGreaterThan(Weapons['spear'].damage);
            expect(Weapons['crossbow'].damage).toBeGreaterThan(Weapons['bow'].damage);
        });

        test('ranged weapons have shorter cooldown', () => {
            expect(Weapons['bow'].cooldown).toBeLessThanOrEqual(Weapons['fists'].cooldown);
        });

        test('weapon costs use valid resources', () => {
            const validResources = ['wood', 'stone', 'iron', 'rope', 'salvage', 'gold'];
            for (const id in Weapons) {
                const weapon = Weapons[id];
                if (weapon.cost) {
                    for (const resource in weapon.cost) {
                        expect(validResources).toContain(resource);
                        expect(weapon.cost[resource]).toBeGreaterThan(0);
                    }
                }
            }
        });
    });

    // 工具测试
    describe('Tools', () => {
        test('tools have valid bonus values', () => {
            for (const id in Tools) {
                const tool = Tools[id];
                expect(Object.keys(tool.bonus).length).toBeGreaterThan(0);

                for (const resource in tool.bonus) {
                    expect(tool.bonus[resource]).toBeGreaterThan(0);
                }
            }
        });

        test('tools have names in Chinese', () => {
            for (const id in Tools) {
                expect(/[\u4e00-\u9fa5]/.test(Tools[id].name)).toBe(true);
            }
        });

        test('tools have valid types', () => {
            const validTypes = ['gathering', 'mining', 'fishing', 'navigation', 'light', 'survival', 'storage'];
            for (const id in Tools) {
                expect(validTypes).toContain(Tools[id].type);
            }
        });

        test('gathering tools boost resource collection', () => {
            const gatheringTools = Object.values(Tools).filter(t => t.type === 'gathering');
            expect(gatheringTools.length).toBeGreaterThan(0);

            gatheringTools.forEach(tool => {
                expect(tool.bonus).toBeDefined();
            });
        });

        test('permanent tools have null durability', () => {
            expect(Tools['compass'].durability).toBeNull();
            expect(Tools['backpack'].durability).toBeNull();
        });

        test('consumable tools have finite durability', () => {
            expect(Tools['torch'].durability).toBeGreaterThan(0);
            expect(Tools['stone_axe'].durability).toBeGreaterThan(0);
        });

        test('tool costs use valid resources', () => {
            const validResources = ['wood', 'stone', 'iron', 'rope', 'leather', 'gold'];
            for (const id in Tools) {
                const tool = Tools[id];
                for (const resource in tool.cost) {
                    expect(validResources).toContain(resource);
                    expect(tool.cost[resource]).toBeGreaterThan(0);
                }
            }
        });
    });

    // 工具效果测试
    describe('Tool Effects', () => {
        test('stone_axe provides 50% wood bonus', () => {
            const bonus = Tools['stone_axe'].bonus['wood'];
            expect(bonus).toBe(0.5);

            // 模拟采集
            const baseAmount = 10;
            const finalAmount = baseAmount * (1 + bonus);
            expect(finalAmount).toBe(15);
        });

        test('fishing_spear provides 100% fish bonus', () => {
            const bonus = Tools['fishing_spear'].bonus['fish'];
            expect(bonus).toBe(1.0);

            const baseAmount = 5;
            const finalAmount = baseAmount * (1 + bonus);
            expect(finalAmount).toBe(10);
        });

        test('compass provides vision bonus', () => {
            expect(Tools['compass'].bonus['vision']).toBe(1);
        });

        test('backpack provides capacity bonus', () => {
            expect(Tools['backpack'].bonus['capacity']).toBe(5);
        });
    });

    // 伤害比较测试
    describe('Damage Scaling', () => {
        test('damage progression is reasonable', () => {
            const damages = Object.values(Weapons).map(w => w.damage);
            const maxDamage = Math.max(...damages);
            const minDamage = Math.min(...damages);

            // 最高伤害不应超过最低伤害的10倍
            expect(maxDamage / minDamage).toBeLessThanOrEqual(10);
        });

        test('fists are the weakest weapon', () => {
            expect(Weapons['fists'].damage).toBe(1);
        });
    });
});
