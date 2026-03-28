// 地形系统测试

describe('Terrain System', () => {

    describe('Terrain Types', () => {
        test('all terrain types are defined', () => {
            expect(World.TILE.EMPTY).toBe(0);
            expect(World.TILE.BEACH).toBe(1);
            expect(World.TILE.JUNGLE).toBe(2);
            expect(World.TILE.ROCKS).toBe(3);
            expect(World.TILE.SWAMP).toBe(4);
            expect(World.TILE.MOUNTAIN).toBe(5);
            expect(World.TILE.WATER).toBe(6);
            expect(World.TILE.DEEP_WATER).toBe(7);
        });

        test('terrain types are numeric', () => {
            for (var key in World.TILE) {
                if (key === 'EMPTY' || key === 'BEACH' || key === 'JUNGLE' ||
                    key === 'ROCKS' || key === 'SWAMP' || key === 'MOUNTAIN' ||
                    key === 'WATER' || key === 'DEEP_WATER') {
                    expect(typeof World.TILE[key]).toBe('number');
                }
            }
        });

        test('landmark types are strings', () => {
            const landmarks = ['VILLAGE', 'IRON_MINE', 'COAL_MINE', 'SULPHUR_MINE',
                             'ROAD', 'HOUSE', 'CAVE', 'TOWN', 'CITY', 'OUTPOST',
                             'SHIP', 'BOREHOLE', 'BATTLEFIELD', 'CACHE', 'EXECUTIONER'];
            landmarks.forEach(key => {
                expect(typeof World.TILE[key]).toBe('string');
            });
        });
    });

    describe('Terrain Properties', () => {
        test('all terrain types have properties', () => {
            const terrainTypes = [0, 1, 2, 3, 4, 5, 6, 7];
            terrainTypes.forEach(type => {
                if (type === 0) return; // EMPTY 没有属性
                var props = World.TerrainProperties[type];
                expect(props).toBeDefined();
                expect(props.name).toBeDefined();
                expect(props.color).toBeDefined();
            });
        });

        test('move costs are positive', () => {
            for (var type in World.TerrainProperties) {
                var props = World.TerrainProperties[type];
                expect(props.moveCost).toBeGreaterThan(0);
            }
        });

        test('danger values are between 0 and 1', () => {
            for (var type in World.TerrainProperties) {
                var props = World.TerrainProperties[type];
                expect(props.danger).toBeGreaterThanOrEqual(0);
                expect(props.danger).toBeLessThanOrEqual(1);
            }
        });

        test('colors are valid hex format', () => {
            for (var type in World.TerrainProperties) {
                var props = World.TerrainProperties[type];
                expect(props.color).toMatch(/^#[0-9a-f]{6}$/i);
            }
        });

        test('beach has lowest move cost', () => {
            var beachProps = World.TerrainProperties[World.TILE.BEACH];
            expect(beachProps.moveCost).toBe(1);
        });

        test('water terrains require equipment', () => {
            var waterProps = World.TerrainProperties[World.TILE.WATER];
            var deepWaterProps = World.TerrainProperties[World.TILE.DEEP_WATER];
            expect(waterProps.requires).toBe('raft');
            expect(deepWaterProps.requires).toBe('boat');
        });

        test('resources are arrays', () => {
            for (var type in World.TerrainProperties) {
                var props = World.TerrainProperties[type];
                expect(Array.isArray(props.resources)).toBe(true);
            }
        });

        test('vision bonus is numeric', () => {
            for (var type in World.TerrainProperties) {
                var props = World.TerrainProperties[type];
                expect(typeof props.visionBonus).toBe('number');
            }
        });
    });

    describe('Terrain Probabilities', () => {
        test('near terrain probabilities sum to 1', () => {
            var probs = World.getTerrainProbs(3);
            var sum = Object.values(probs).reduce((a, b) => a + b, 0);
            expect(sum).toBeCloseTo(1, 2);
        });

        test('mid terrain probabilities sum to 1', () => {
            var probs = World.getTerrainProbs(10);
            var sum = Object.values(probs).reduce((a, b) => a + b, 0);
            expect(sum).toBeCloseTo(1, 2);
        });

        test('far terrain probabilities sum to 1', () => {
            var probs = World.getTerrainProbs(20);
            var sum = Object.values(probs).reduce((a, b) => a + b, 0);
            expect(sum).toBeCloseTo(1, 2);
        });

        test('near terrain has beach', () => {
            var probs = World.getTerrainProbs(3);
            expect(probs[World.TILE.BEACH]).toBeDefined();
            expect(probs[World.TILE.BEACH]).toBeGreaterThan(0);
        });

        test('far terrain has mountain', () => {
            var probs = World.getTerrainProbs(20);
            expect(probs[World.TILE.MOUNTAIN]).toBeDefined();
            expect(probs[World.TILE.MOUNTAIN]).toBeGreaterThan(0);
        });

        test('far terrain has deep water', () => {
            var probs = World.getTerrainProbs(20);
            expect(probs[World.TILE.DEEP_WATER]).toBeDefined();
            expect(probs[World.TILE.DEEP_WATER]).toBeGreaterThan(0);
        });
    });

    describe('Map Generation', () => {
        test('map has correct size', () => {
            var map = World.generateMap();
            var radius = World.RADIUS;
            expect(map.length).toBe(radius * 2 + 1);
        });

        test('map rows have correct size', () => {
            var map = World.generateMap();
            var radius = World.RADIUS;
            map.forEach(row => {
                expect(row.length).toBe(radius * 2 + 1);
            });
        });

        test('map center is village', () => {
            var map = World.generateMap();
            var radius = World.RADIUS;
            expect(map[radius][radius]).toBe(World.TILE.VILLAGE);
        });

        test('all tiles are valid', () => {
            var map = World.generateMap();
            map.forEach(row => {
                row.forEach(tile => {
                    // 有效地形或地标
                    var isValidTerrain = World.isTerrain(tile);
                    var isValidLandmark = typeof tile === 'string';
                    expect(isValidTerrain || isValidLandmark).toBe(true);
                });
            });
        });

        test('near center tiles are mostly beach', () => {
            var map = World.generateMap();
            var radius = World.RADIUS;
            var beachCount = 0;
            var totalChecked = 0;

            // 检查中心周围 3x3 区域（排除中心）
            for (var dy = -1; dy <= 1; dy++) {
                for (var dx = -1; dx <= 1; dx++) {
                    if (dx === 0 && dy === 0) continue;
                    var tile = map[radius + dy][radius + dx];
                    if (tile === World.TILE.BEACH) beachCount++;
                    totalChecked++;
                }
            }

            // 由于随机性，至少应该有 50% 是沙滩
            expect(beachCount / totalChecked).toBeGreaterThanOrEqual(0.5);
        });
    });

    describe('isTerrain function', () => {
        test('numeric terrain types return true', () => {
            expect(World.isTerrain(World.TILE.EMPTY)).toBe(true);
            expect(World.isTerrain(World.TILE.BEACH)).toBe(true);
            expect(World.isTerrain(World.TILE.JUNGLE)).toBe(true);
            expect(World.isTerrain(World.TILE.DEEP_WATER)).toBe(true);
        });

        test('landmark strings return false', () => {
            expect(World.isTerrain(World.TILE.VILLAGE)).toBe(false);
            expect(World.isTerrain(World.TILE.IRON_MINE)).toBe(false);
        });

        test('invalid values return false', () => {
            expect(World.isTerrain(8)).toBe(false);
            expect(World.isTerrain(-1)).toBe(false);
            expect(World.isTerrain('x')).toBe(false);
            expect(World.isTerrain(null)).toBe(false);
        });
    });

    describe('World Constants', () => {
        test('RADIUS is positive', () => {
            expect(World.RADIUS).toBeGreaterThan(0);
        });

        test('VILLAGE_POS is at center', () => {
            expect(World.VILLAGE_POS[0]).toBe(World.RADIUS);
            expect(World.VILLAGE_POS[1]).toBe(World.RADIUS);
        });
    });
});
