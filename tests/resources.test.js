// 资源模块测试

describe('Resources', () => {
    beforeEach(() => {
        localStorage.clear();
    });

    describe('资源类型定义', () => {
        test('all TYPES arrays contain valid resource IDs', () => {
            for (const type in Resources.TYPES) {
                Resources.TYPES[type].forEach(id => {
                    expect(Resources.NAMES[id]).toBeDefined();
                });
            }
        });

        test('no duplicate resource IDs across types', () => {
            const allIds = Resources.getAllIds();
            const uniqueIds = [...new Set(allIds)];
            expect(allIds.length).toBe(uniqueIds.length);
        });

        test('all names are Chinese strings', () => {
            for (const id in Resources.NAMES) {
                expect(typeof Resources.NAMES[id]).toBe('string');
                // 检查是否包含中文字符
                expect(/[\u4e00-\u9fa5]/.test(Resources.NAMES[id])).toBe(true);
            }
        });

        test('each type has at least one resource', () => {
            for (const type in Resources.TYPES) {
                expect(Resources.TYPES[type].length).toBeGreaterThan(0);
            }
        });
    });

    describe('资源描述', () => {
        test('all defined resources have descriptions', () => {
            for (const id in Resources.NAMES) {
                expect(Resources.DESCRIPTIONS[id]).toBeDefined();
                expect(typeof Resources.DESCRIPTIONS[id]).toBe('string');
            }
        });

        test('all descriptions are Chinese strings', () => {
            for (const id in Resources.DESCRIPTIONS) {
                expect(/[\u4e00-\u9fa5]/.test(Resources.DESCRIPTIONS[id])).toBe(true);
            }
        });
    });

    describe('资源图标', () => {
        test('all defined resources have icons', () => {
            for (const id in Resources.NAMES) {
                expect(Resources.ICONS[id]).toBeDefined();
            }
        });
    });

    describe('最大堆叠数量', () => {
        test('all defined resources have max stack values', () => {
            for (const id in Resources.NAMES) {
                expect(Resources.MAX_STACK[id]).toBeDefined();
                expect(Resources.MAX_STACK[id]).toBeGreaterThan(0);
            }
        });

        test('unique special items have stack size of 1', () => {
            // compass, radio, flare_gun are unique items
            expect(Resources.MAX_STACK['compass']).toBe(1);
            expect(Resources.MAX_STACK['radio']).toBe(1);
            expect(Resources.MAX_STACK['flare_gun']).toBe(1);
        });
    });

    describe('食物价值', () => {
        test('all food resources have food values', () => {
            Resources.TYPES.FOOD.forEach(id => {
                expect(Resources.FOOD_VALUE[id]).toBeDefined();
                expect(Resources.FOOD_VALUE[id]).toBeGreaterThan(0);
            });
        });

        test('non-food resources do not have food values', () => {
            expect(Resources.FOOD_VALUE['wood']).toBeUndefined();
            expect(Resources.FOOD_VALUE['stone']).toBeUndefined();
        });
    });

    describe('医疗价值', () => {
        test('all medical resources have heal values', () => {
            Resources.TYPES.MEDICAL.forEach(id => {
                expect(Resources.HEAL_VALUE[id]).toBeDefined();
                expect(Resources.HEAL_VALUE[id]).toBeGreaterThan(0);
            });
        });
    });

    describe('遗留资源映射', () => {
        test('legacy mapping exists for key resources', () => {
            expect(Resources.LEGACY_MAPPING['fur']).toBe('palm_leaf');
            expect(Resources.LEGACY_MAPPING['meat']).toBe('fish');
            expect(Resources.LEGACY_MAPPING['scales']).toBe('shell');
            expect(Resources.LEGACY_MAPPING['teeth']).toBe('stone');
            expect(Resources.LEGACY_MAPPING['cloth']).toBe('rope');
            expect(Resources.LEGACY_MAPPING['coal']).toBe('salvage');
        });

        test('removed resources list exists', () => {
            expect(Resources.REMOVED_RESOURCES).toContain('steel');
            expect(Resources.REMOVED_RESOURCES).toContain('sulphur');
            expect(Resources.REMOVED_RESOURCES).toContain('bullets');
        });
    });

    describe('辅助方法', () => {
        test('getName returns correct Chinese name', () => {
            expect(Resources.getName('wood')).toBe('木材');
            expect(Resources.getName('fish')).toBe('鱼');
            expect(Resources.getName('coconut')).toBe('椰子');
        });

        test('getName returns original id for unknown resources', () => {
            expect(Resources.getName('unknown_resource')).toBe('unknown_resource');
        });

        test('getDescription returns correct description', () => {
            expect(Resources.getDescription('wood')).toContain('木材');
        });

        test('getIcon returns emoji for valid resources', () => {
            expect(Resources.getIcon('fish')).toBe('🐟');
            expect(Resources.getIcon('coconut')).toBe('🥥');
        });

        test('getType returns correct type for resources', () => {
            expect(Resources.getType('wood')).toBe('BASIC');
            expect(Resources.getType('fish')).toBe('FOOD');
            expect(Resources.getType('medicine')).toBe('MEDICAL');
        });

        test('isFood returns correct boolean', () => {
            expect(Resources.isFood('fish')).toBe(true);
            expect(Resources.isFood('coconut')).toBe(true);
            expect(Resources.isFood('wood')).toBe(false);
        });

        test('isMedical returns correct boolean', () => {
            expect(Resources.isMedical('medicine')).toBe(true);
            expect(Resources.isMedical('healing_salve')).toBe(true);
            expect(Resources.isMedical('fish')).toBe(false);
        });

        test('getAllIds returns all resource IDs', () => {
            const allIds = Resources.getAllIds();
            expect(allIds).toContain('wood');
            expect(allIds).toContain('fish');
            expect(allIds).toContain('medicine');
            expect(allIds).toContain('charm');
        });

        test('convertLegacy converts old IDs to new IDs', () => {
            expect(Resources.convertLegacy('fur')).toBe('palm_leaf');
            expect(Resources.convertLegacy('meat')).toBe('fish');
        });

        test('convertLegacy returns original ID if no mapping exists', () => {
            expect(Resources.convertLegacy('wood')).toBe('wood');
            expect(Resources.convertLegacy('unknown')).toBe('unknown');
        });

        test('exists returns true for valid resources', () => {
            expect(Resources.exists('wood')).toBe(true);
            expect(Resources.exists('fish')).toBe(true);
        });

        test('exists returns false for invalid resources', () => {
            expect(Resources.exists('steel')).toBe(false);
            expect(Resources.exists('unknown')).toBe(false);
        });
    });
});
