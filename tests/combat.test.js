// 战斗系统测试

describe('Combat System', () => {

    describe('Enemy Definitions', () => {
        test('all enemies have required properties', () => {
            for (var id in Enemies) {
                if (typeof Enemies[id] === 'function') continue;

                var enemy = Enemies[id];
                expect(enemy.name).toBeDefined();
                expect(enemy.health).toBeGreaterThan(0);
                expect(enemy.damage).toBeGreaterThan(0);
                expect(enemy.hit).toBeGreaterThan(0);
                expect(enemy.hit).toBeLessThanOrEqual(1);
                expect(enemy.attackDelay).toBeGreaterThan(0);
                expect(enemy.terrain).toBeDefined();
                expect(enemy.loot).toBeDefined();
            }
        });

        test('enemy health is reasonable', () => {
            for (var id in Enemies) {
                if (typeof Enemies[id] === 'function') continue;

                var enemy = Enemies[id];
                expect(enemy.health).toBeLessThanOrEqual(50);
            }
        });

        test('enemy damage is reasonable', () => {
            for (var id in Enemies) {
                if (typeof Enemies[id] === 'function') continue;

                var enemy = Enemies[id];
                expect(enemy.damage).toBeLessThanOrEqual(10);
            }
        });

        test('enemy char is single character', () => {
            for (var id in Enemies) {
                if (typeof Enemies[id] === 'function') continue;

                var enemy = Enemies[id];
                expect(typeof enemy.chara).toBe('string');
                expect(enemy.chara.length).toBe(1);
            }
        });

        test('enemy terrain is array', () => {
            for (var id in Enemies) {
                if (typeof Enemies[id] === 'function') continue;

                var enemy = Enemies[id];
                expect(Array.isArray(enemy.terrain)).toBe(true);
                expect(enemy.terrain.length).toBeGreaterThan(0);
            }
        });

        test('enemy terrain values are valid', () => {
            var validTerrains = [1, 2, 3, 4, 5, 6, 7];  // BEACH to DEEP_WATER

            for (var id in Enemies) {
                if (typeof Enemies[id] === 'function') continue;

                var enemy = Enemies[id];
                enemy.terrain.forEach(function(t) {
                    expect(validTerrains).toContain(t);
                });
            }
        });
    });

    describe('Enemy Loot', () => {
        test('all enemies have loot', () => {
            for (var id in Enemies) {
                if (typeof Enemies[id] === 'function') continue;

                var enemy = Enemies[id];
                expect(Object.keys(enemy.loot).length).toBeGreaterThan(0);
            }
        });

        test('loot items are valid resources', () => {
            for (var id in Enemies) {
                if (typeof Enemies[id] === 'function') continue;

                var enemy = Enemies[id];
                for (var item in enemy.loot) {
                    expect(Resources.exists(item)).toBe(true);
                }
            }
        });

        test('loot min is less than or equal to max', () => {
            for (var id in Enemies) {
                if (typeof Enemies[id] === 'function') continue;

                var enemy = Enemies[id];
                for (var item in enemy.loot) {
                    var loot = enemy.loot[item];
                    expect(loot.min).toBeLessThanOrEqual(loot.max);
                }
            }
        });

        test('loot chance is between 0 and 1', () => {
            for (var id in Enemies) {
                if (typeof Enemies[id] === 'function') continue;

                var enemy = Enemies[id];
                for (var item in enemy.loot) {
                    var loot = enemy.loot[item];
                    expect(loot.chance).toBeGreaterThanOrEqual(0);
                    expect(loot.chance).toBeLessThanOrEqual(1);
                }
            }
        });
    });

    describe('getByTerrain Function', () => {
        test('returns array for valid terrain', () => {
            var result = Enemies.getByTerrain(World.TILE.BEACH, 5);
            expect(Array.isArray(result)).toBe(true);
        });

        test('returns empty array for empty terrain', () => {
            var result = Enemies.getByTerrain(World.TILE.EMPTY, 5);
            expect(result.length).toBe(0);
        });

        test('beach enemies include crab', () => {
            var result = Enemies.getByTerrain(World.TILE.BEACH, 5);
            expect(result).toContain('crab');
        });

        test('jungle enemies include wild_boar', () => {
            var result = Enemies.getByTerrain(World.TILE.JUNGLE, 5);
            expect(result).toContain('wild_boar');
        });

        test('water enemies include shark', () => {
            var result = Enemies.getByTerrain(World.TILE.WATER, 15);
            expect(result).toContain('shark');
        });

        test('respects maxDistance', () => {
            // 鲨鱼 maxDistance 是 30，在距离 5 时应该能遇到
            var result = Enemies.getByTerrain(World.TILE.DEEP_WATER, 5);
            expect(result).toContain('shark');

            // 在距离 50 时不应该能遇到
            var result2 = Enemies.getByTerrain(World.TILE.DEEP_WATER, 50);
            expect(result2).not.toContain('shark');
        });
    });

    describe('getRandom Function', () => {
        test('returns null for empty terrain', () => {
            var result = Enemies.getRandom(World.TILE.EMPTY, 5);
            expect(result).toBeNull();
        });

        test('returns valid enemy id for beach', () => {
            var result = Enemies.getRandom(World.TILE.BEACH, 5);
            expect(result).toBe('crab');  // 沙滩只有螃蟹
        });

        test('returned enemy matches terrain', () => {
            var result = Enemies.getRandom(World.TILE.JUNGLE, 10);
            if (result) {
                var enemy = Enemies[result];
                expect(enemy.terrain).toContain(World.TILE.JUNGLE);
            }
        });
    });

    describe('getEncounterChance Function', () => {
        test('returns value between 0 and 1', () => {
            for (var terrain = 1; terrain <= 7; terrain++) {
                var chance = Enemies.getEncounterChance(terrain, true);
                expect(chance).toBeGreaterThanOrEqual(0);
                expect(chance).toBeLessThanOrEqual(1);
            }
        });

        test('day chance is lower than night', () => {
            var dayChance = Enemies.getEncounterChance(World.TILE.JUNGLE, true);
            var nightChance = Enemies.getEncounterChance(World.TILE.JUNGLE, false);
            expect(nightChance).toBeGreaterThan(dayChance);
        });

        test('dangerous terrain has higher chance', () => {
            var beachChance = Enemies.getEncounterChance(World.TILE.BEACH, true);  // danger 0.1
            var swampChance = Enemies.getEncounterChance(World.TILE.SWAMP, true);  // danger 0.5
            expect(swampChance).toBeGreaterThan(beachChance);
        });

        test('night chance is 1.5x day chance', () => {
            var dayChance = Enemies.getEncounterChance(World.TILE.BEACH, true);
            var nightChance = Enemies.getEncounterChance(World.TILE.BEACH, false);
            expect(nightChance).toBeCloseTo(dayChance * 1.5, 2);
        });
    });

    describe('Enemy Difficulty', () => {
        test('tier 1 enemies are weaker', () => {
            // 近岸敌人应该较弱
            var crab = Enemies.crab;
            expect(crab.health).toBeLessThan(10);
            expect(crab.damage).toBeLessThan(5);
        });

        test('tier 3 enemies are stronger', () => {
            // 远距离敌人应该更强
            var bear = Enemies.bear;
            expect(bear.health).toBeGreaterThan(10);
            expect(bear.damage).toBeGreaterThan(3);
        });

        test('special enemies have special property', () => {
            var ghost = Enemies.pirate_ghost;
            expect(ghost.special).toBe('ghost');

            var snake = Enemies.snake;
            expect(snake.special).toBe('poison');
        });
    });

    describe('Enemy Distribution', () => {
        test('each terrain has at least one enemy at appropriate distance', () => {
            // 不同地形在不同距离有敌人
            var terrainDistances = [
                { terrain: World.TILE.BEACH, distance: 5 },
                { terrain: World.TILE.JUNGLE, distance: 10 },
                { terrain: World.TILE.ROCKS, distance: 15 },
                { terrain: World.TILE.SWAMP, distance: 15 },
                { terrain: World.TILE.MOUNTAIN, distance: 25 },
                { terrain: World.TILE.WATER, distance: 20 },
                { terrain: World.TILE.DEEP_WATER, distance: 25 }
            ];

            terrainDistances.forEach(function(item) {
                var enemies = Enemies.getByTerrain(item.terrain, item.distance);
                expect(enemies.length).toBeGreaterThan(0);
            });
        });

        test('beach only has early enemies', () => {
            var enemies = Enemies.getByTerrain(World.TILE.BEACH, 30);
            enemies.forEach(function(id) {
                var enemy = Enemies[id];
                // 沙滩敌人的 maxDistance 应该较小
                expect(enemy.maxDistance).toBeLessThanOrEqual(15);
            });
        });

        test('deep water has late enemies', () => {
            var enemies = Enemies.getByTerrain(World.TILE.DEEP_WATER, 30);
            // 深水应该有鲨鱼和海盗幽灵
            expect(enemies.length).toBeGreaterThan(0);
        });
    });
});
