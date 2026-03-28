// 地标系统测试

describe('Landmark System', () => {

    describe('Landmark Constants', () => {
        test('new landmark types are defined in TILE', () => {
            expect(World.TILE.FRESH_WATER).toBe('D');
            expect(World.TILE.ABANDONED_CAMP).toBe('M');
            expect(World.TILE.SHIPWRECK).toBe('K');
            expect(World.TILE.NATIVE_VILLAGE).toBe('N');
            expect(World.TILE.RUINS).toBe('R');
            expect(World.TILE.LIGHTHOUSE).toBe('L');
            expect(World.TILE.ISLAND).toBe('J');
            expect(World.TILE.DEEP_WRECK).toBe('T');
            expect(World.TILE.MYSTERY).toBe('?');
        });

        test('landmark types are single characters', () => {
            const landmarks = ['FRESH_WATER', 'ABANDONED_CAMP', 'SHIPWRECK',
                             'NATIVE_VILLAGE', 'RUINS', 'LIGHTHOUSE',
                             'ISLAND', 'DEEP_WRECK', 'MYSTERY'];
            landmarks.forEach(key => {
                expect(typeof World.TILE[key]).toBe('string');
                expect(World.TILE[key].length).toBe(1);
            });
        });

        test('landmark characters are unique', () => {
            const chars = [];
            const landmarks = ['VILLAGE', 'IRON_MINE', 'COAL_MINE', 'SULPHUR_MINE',
                             'ROAD', 'HOUSE', 'CAVE', 'TOWN', 'CITY', 'OUTPOST',
                             'SHIP', 'BOREHOLE', 'BATTLEFIELD', 'CACHE', 'EXECUTIONER',
                             'FRESH_WATER', 'ABANDONED_CAMP', 'SHIPWRECK',
                             'NATIVE_VILLAGE', 'RUINS', 'LIGHTHOUSE',
                             'ISLAND', 'DEEP_WRECK', 'MYSTERY'];
            landmarks.forEach(key => {
                const char = World.TILE[key];
                expect(chars).not.toContain(char);
                chars.push(char);
            });
        });
    });

    describe('Landmark Definitions', () => {
        test('all landmarks have required properties', () => {
            for (var key in World.LANDMARKS) {
                var landmark = World.LANDMARKS[key];
                expect(landmark.num).toBeDefined();
                expect(landmark.minRadius).toBeDefined();
                expect(landmark.maxRadius).toBeDefined();
                expect(landmark.scene).toBeDefined();
                expect(landmark.label).toBeDefined();
            }
        });

        test('landmark count is positive', () => {
            for (var key in World.LANDMARKS) {
                var landmark = World.LANDMARKS[key];
                expect(landmark.num).toBeGreaterThan(0);
            }
        });

        test('radius ranges are valid', () => {
            for (var key in World.LANDMARKS) {
                var landmark = World.LANDMARKS[key];
                expect(landmark.minRadius).toBeGreaterThan(0);
                expect(landmark.maxRadius).toBeGreaterThan(landmark.minRadius);
                expect(landmark.maxRadius).toBeLessThanOrEqual(World.RADIUS * 1.5);
            }
        });

        test('landmark keys match TILE values', () => {
            // 每个 LANDMARKS 的 key 应该是 TILE 中的某个值
            for (var key in World.LANDMARKS) {
                var found = false;
                for (var tileKey in World.TILE) {
                    if (World.TILE[tileKey] === key) {
                        found = true;
                        break;
                    }
                }
                expect(found).toBe(true);
            }
        });

        test('water landmarks have water property', () => {
            // 水域地标应该标记为 water
            expect(World.LANDMARKS['J'].water).toBe(true);
            expect(World.LANDMARKS['T'].water).toBe(true);
        });

        test('land landmarks do not have water property', () => {
            // 陆地地标不应有 water 属性
            expect(World.LANDMARKS['D'].water).toBeFalsy();
            expect(World.LANDMARKS['K'].water).toBeFalsy();
            expect(World.LANDMARKS['L'].water).toBeFalsy();
        });
    });

    describe('Landmark Distribution', () => {
        test('near landmarks have small radius', () => {
            // 近距离地标
            expect(World.LANDMARKS['D'].maxRadius).toBeLessThan(10);
            expect(World.LANDMARKS['V'].maxRadius).toBeLessThan(15);
        });

        test('mid landmarks have medium radius', () => {
            // 中距离地标
            expect(World.LANDMARKS['M'].minRadius).toBeGreaterThanOrEqual(10);
            expect(World.LANDMARKS['K'].minRadius).toBeGreaterThanOrEqual(8);
            expect(World.LANDMARKS['N'].minRadius).toBeGreaterThanOrEqual(15);
        });

        test('far landmarks have large radius', () => {
            // 远距离地标
            expect(World.LANDMARKS['L'].minRadius).toBeGreaterThanOrEqual(25);
            expect(World.LANDMARKS['?'].minRadius).toBeGreaterThanOrEqual(30);
        });

        test('total landmark count is reasonable', () => {
            var total = 0;
            for (var key in World.LANDMARKS) {
                total += World.LANDMARKS[key].num;
            }
            // 总地标数量应该在合理范围内
            expect(total).toBeGreaterThan(10);
            expect(total).toBeLessThan(50);
        });
    });

    describe('Scene Names', () => {
        test('all scenes have valid names', () => {
            const validScenes = [
                'freshwater', 'cave', 'abandoned_camp', 'shipwreck',
                'native_village', 'ruins', 'lighthouse', 'small_island',
                'deep_wreck', 'mystery'
            ];

            for (var key in World.LANDMARKS) {
                var scene = World.LANDMARKS[key].scene;
                expect(validScenes).toContain(scene);
            }
        });

        test('scene names use snake_case', () => {
            for (var key in World.LANDMARKS) {
                var scene = World.LANDMARKS[key].scene;
                // snake_case: 小写字母、数字、下划线
                expect(scene).toMatch(/^[a-z][a-z0-9_]*$/);
            }
        });
    });

    describe('Label Format', () => {
        test('labels are strings', () => {
            for (var key in World.LANDMARKS) {
                expect(typeof World.LANDMARKS[key].label).toBe('string');
            }
        });

        test('labels are non-empty', () => {
            for (var key in World.LANDMARKS) {
                expect(World.LANDMARKS[key].label.length).toBeGreaterThan(0);
            }
        });
    });
});
