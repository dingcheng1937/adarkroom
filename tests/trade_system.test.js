// 交易系统测试

describe('Trade System', () => {
    // 模拟交易商
    const Traders = {
        'castaway': {
            name: '漂流者',
            description: '一个遭遇海难的人，愿意交换物品',
            goods: ['compass', 'rope', 'medicine']
        },
        'native': {
            name: '原住民',
            description: '岛上的原住民，有稀有的东西',
            goods: ['medicine', 'gem', 'charm']
        },
        'smuggler': {
            name: '走私者',
            description: '神秘的走私者，什么都有',
            goods: ['iron', 'gold', 'flare_gun']
        }
    };

    // 模拟交易商品
    const TradeGoods = {
        'rope': {
            name: '绳索',
            type: 'good',
            cost: () => ({ 'shell': 20 })
        },
        'medicine': {
            name: '草药',
            type: 'good',
            cost: () => ({ 'shell': 15, 'fish': 10 })
        },
        'compass': {
            name: '指南针',
            type: 'upgrade',
            maximum: 1,
            cost: () => ({ 'shell': 100, 'gold': 10 })
        },
        'charm': {
            name: '护身符',
            type: 'special',
            maximum: 1,
            cost: () => ({ 'shell': 200, 'gem': 5 })
        },
        'radio': {
            name: '无线电',
            type: 'special',
            maximum: 1,
            cost: () => ({ 'salvage': 50, 'gold': 30 })
        },
        'flare_gun': {
            name: '信号枪',
            type: 'weapon',
            maximum: 1,
            damage: 5,
            cost: () => ({ 'gold': 50, 'salvage': 20 })
        },
        'iron': {
            name: '铁矿',
            type: 'good',
            cost: () => ({ 'shell': 30, 'gold': 5 })
        },
        'gold': {
            name: '金币',
            type: 'good',
            cost: () => ({ 'shell': 50, 'gem': 1 })
        },
        'gem': {
            name: '宝石',
            type: 'good',
            cost: () => ({ 'gold': 20, 'salvage': 30 })
        }
    };

    test('each trader has required properties', () => {
        for (const id in Traders) {
            const trader = Traders[id];
            expect(trader.name).toBeDefined();
            expect(trader.description).toBeDefined();
            expect(Array.isArray(trader.goods)).toBe(true);
            expect(trader.goods.length).toBeGreaterThan(0);
        }
    });

    test('trader names are in Chinese', () => {
        for (const id in Traders) {
            expect(/[\u4e00-\u9fa5]/.test(Traders[id].name)).toBe(true);
        }
    });

    test('each trade good has valid cost', () => {
        const validResources = ['shell', 'fish', 'gold', 'gem', 'salvage', 'rope'];
        for (const id in TradeGoods) {
            const good = TradeGoods[id];
            const cost = good.cost();
            expect(Object.keys(cost).length).toBeGreaterThan(0);

            for (const resource in cost) {
                expect(validResources).toContain(resource);
                expect(cost[resource]).toBeGreaterThan(0);
            }
        }
    });

    test('unique items have maximum 1', () => {
        const uniqueTypes = ['upgrade', 'special', 'weapon'];
        for (const id in TradeGoods) {
            const good = TradeGoods[id];
            if (uniqueTypes.includes(good.type)) {
                expect(good.maximum).toBe(1);
            }
        }
    });

    test('trader goods exist in TradeGoods', () => {
        for (const traderId in Traders) {
            const trader = Traders[traderId];
            trader.goods.forEach(goodId => {
                expect(TradeGoods[goodId]).toBeDefined();
            });
        }
    });

    test('trade good names are in Chinese', () => {
        for (const id in TradeGoods) {
            expect(/[\u4e00-\u9fa5]/.test(TradeGoods[id].name)).toBe(true);
        }
    });

    test('compass is a unique upgrade', () => {
        expect(TradeGoods['compass'].type).toBe('upgrade');
        expect(TradeGoods['compass'].maximum).toBe(1);
    });

    test('weapons have damage property', () => {
        for (const id in TradeGoods) {
            const good = TradeGoods[id];
            if (good.type === 'weapon') {
                expect(good.damage).toBeDefined();
                expect(good.damage).toBeGreaterThan(0);
            }
        }
    });

    test('castaway sells basic goods', () => {
        const castawayGoods = Traders['castaway'].goods;
        expect(castawayGoods).toContain('compass');
        expect(castawayGoods).toContain('rope');
        expect(castawayGoods).toContain('medicine');
    });

    test('smuggler sells rare goods', () => {
        const smugglerGoods = Traders['smuggler'].goods;
        expect(smugglerGoods).toContain('iron');
        expect(smugglerGoods).toContain('gold');
        expect(smugglerGoods).toContain('flare_gun');
    });

    test('shell is used as primary currency', () => {
        const shellBasedGoods = ['rope', 'medicine', 'compass', 'charm', 'iron', 'gold'];
        shellBasedGoods.forEach(id => {
            const cost = TradeGoods[id].cost();
            expect(cost['shell'] || cost['gold']).toBeDefined();
        });
    });
});
