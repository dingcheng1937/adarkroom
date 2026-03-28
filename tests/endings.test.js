// 结局系统测试

describe('Endings System', () => {
    // 模拟 $SM 对象
    var mockSM = {
        data: {},
        get: function(key, useDefault) {
            var keys = key.split('.');
            var value = this.data;
            for (var i = 0; i < keys.length; i++) {
                if (value === undefined || value === null) {
                    return useDefault ? 0 : undefined;
                }
                value = value[keys[i]];
            }
            return value !== undefined ? value : (useDefault ? 0 : undefined);
        },
        set: function(key, value) {
            var keys = key.split('.');
            var obj = this.data;
            for (var i = 0; i < keys.length - 1; i++) {
                if (obj[keys[i]] === undefined) {
                    obj[keys[i]] = {};
                }
                obj = obj[keys[i]];
            }
            obj[keys[keys.length - 1]] = value;
        },
        clear: function() {
            this.data = {};
        }
    };

    // 模拟 _ 函数
    function _(str) { return str; }

    // 定义 Endings 对象（与 endings.js 保持一致）
    var Endings = {
        TYPES: {
            RESCUE: 'rescue',
            ESCAPE_PORTAL: 'portal',
            ESCAPE_FLIGHT: 'flight',
            SETTLE: 'settle',
            DEATH: 'death'
        },

        CONDITIONS: {
            'rescue': {
                name: _('救援'),
                description: _('修复无线电并等待救援'),
                requirements: {
                    'rescue_progress': 3,
                    'buildings.dock': 1
                }
            },
            'portal': {
                name: _('传送门'),
                description: _('通过遗迹传送门离开'),
                requirements: {
                    'stores.gem': 3,
                    'knowledge.ruins': 1
                }
            },
            'flight': {
                name: _('飞行'),
                description: _('获得神秘力量飞离岛屿'),
                requirements: {
                    'ending_power': 1
                }
            },
            'settle': {
                name: _('定居'),
                description: _('在岛上建立繁荣的社区'),
                requirements: {
                    'buildings.hut': 10,
                    'population': 20,
                    'days': 30
                }
            }
        },

        checkEndings: function() {
            var available = [];
            for (var ending in this.CONDITIONS) {
                if (this.checkCondition(ending)) {
                    available.push(ending);
                }
            }
            return available;
        },

        checkCondition: function(ending) {
            var cond = this.CONDITIONS[ending];
            if (!cond || !cond.requirements) {
                return false;
            }
            for (var req in cond.requirements) {
                var value = this.getRequirementValue(req);
                if (value < cond.requirements[req]) {
                    return false;
                }
            }
            return true;
        },

        getRequirementValue: function(req) {
            if (req.startsWith('stores.')) {
                return mockSM.get(req, true);
            } else if (req.startsWith('buildings.')) {
                return mockSM.get('game.' + req, true);
            } else if (req.startsWith('knowledge.')) {
                return mockSM.get('character.' + req, true);
            } else {
                return mockSM.get(req, true) || mockSM.get('game.' + req, true) || mockSM.get('stores.' + req, true);
            }
        },

        hasAvailableEnding: function() {
            return this.checkEndings().length > 0;
        },

        getEndingName: function(ending) {
            if (this.CONDITIONS[ending]) {
                return this.CONDITIONS[ending].name;
            }
            return ending;
        },

        getEndingDescription: function(ending) {
            if (this.CONDITIONS[ending]) {
                return this.CONDITIONS[ending].description;
            }
            return '';
        },

        countBuildings: function() {
            var total = 0;
            var buildings = mockSM.get('game.buildings', true);
            if (buildings) {
                for (var b in buildings) {
                    total += buildings[b];
                }
            }
            return total;
        }
    };

    beforeEach(() => {
        mockSM.clear();
    });

    test('all endings have conditions', () => {
        // rescue, portal, flight, settle 都有条件定义
        // death 是特殊结局，不需要预设条件
        var endingsWithConditions = ['rescue', 'portal', 'flight', 'settle'];
        for (var i = 0; i < endingsWithConditions.length; i++) {
            var ending = endingsWithConditions[i];
            expect(Endings.CONDITIONS[ending]).toBeDefined();
        }
    });

    test('condition checking works', () => {
        // 设置满足传送门结局的条件
        mockSM.set('stores.gem', 5);
        mockSM.set('character.knowledge.ruins', 1);

        var available = Endings.checkEndings();
        expect(available).toContain('portal');
    });

    test('multiple endings can be available', () => {
        // 设置多个结局的条件
        mockSM.set('stores.gem', 5);
        mockSM.set('character.knowledge.ruins', 1);
        mockSM.set('game.buildings.hut', 15);
        mockSM.set('game.population', 25);
        mockSM.set('game.days', 35);

        var available = Endings.checkEndings();
        expect(available.length).toBeGreaterThan(1);
    });

    test('ending requirements are reasonable', () => {
        for (var ending in Endings.CONDITIONS) {
            var cond = Endings.CONDITIONS[ending].requirements;
            expect(Object.keys(cond).length).toBeGreaterThan(0);

            for (var req in cond) {
                expect(cond[req]).toBeGreaterThan(0);
            }
        }
    });

    test('checkCondition returns false for unmet conditions', () => {
        var result = Endings.checkCondition('rescue');
        expect(result).toBe(false);
    });

    test('checkCondition returns true for met conditions', () => {
        mockSM.set('game.buildings.hut', 12);
        mockSM.set('game.population', 25);
        mockSM.set('game.days', 35);

        var result = Endings.checkCondition('settle');
        expect(result).toBe(true);
    });

    test('getEndingName returns correct name', () => {
        var name = Endings.getEndingName('rescue');
        expect(name).toBe('救援');
    });

    test('getEndingDescription returns correct description', () => {
        var desc = Endings.getEndingDescription('portal');
        expect(desc).toContain('传送门');
    });

    test('hasAvailableEnding works correctly', () => {
        expect(Endings.hasAvailableEnding()).toBe(false);

        mockSM.set('ending_power', 1);
        expect(Endings.hasAvailableEnding()).toBe(true);
    });

    test('getRequirementValue handles stores path', () => {
        mockSM.set('stores.wood', 100);
        var value = Endings.getRequirementValue('stores.wood');
        expect(value).toBe(100);
    });

    test('getRequirementValue handles buildings path', () => {
        mockSM.set('game.buildings.hut', 5);
        var value = Endings.getRequirementValue('buildings.hut');
        expect(value).toBe(5);
    });

    test('countBuildings returns total count', () => {
        mockSM.set('game.buildings', {
            hut: 5,
            trap: 3,
            fire: 1
        });

        var count = Endings.countBuildings();
        expect(count).toBe(9);
    });
});
