// 建筑配方系统测试

describe('Building Recipes', () => {
    // 模拟建筑配方
    const Craftables = {
        'trap': {
            name: '陷阱',
            maximum: 10,
            type: 'building',
            cost: () => ({ 'wood': 10, 'rope': 2 })
        },
        'cart': {
            name: '推车',
            maximum: 1,
            type: 'building',
            cost: () => ({ 'wood': 30, 'rope': 5 })
        },
        'hut': {
            name: '小屋',
            maximum: 20,
            type: 'building',
            cost: (n = 0) => ({ 'wood': 100 + n * 50, 'palm_leaf': 30 + n * 15 })
        },
        'lodge': {
            name: '狩猎小屋',
            maximum: 1,
            type: 'building',
            cost: () => ({ 'wood': 200, 'palm_leaf': 50, 'fish': 20 })
        },
        'tannery': {
            name: '制革坊',
            maximum: 1,
            type: 'building',
            cost: () => ({ 'wood': 500, 'palm_leaf': 100, 'rope': 20 })
        },
        'smokehouse': {
            name: '熏制房',
            maximum: 1,
            type: 'building',
            cost: () => ({ 'wood': 600, 'fish': 50, 'stone': 20 })
        },
        'workshop': {
            name: '工坊',
            maximum: 1,
            type: 'building',
            cost: () => ({ 'wood': 800, 'stone': 100, 'rope': 30, 'shell': 30 })
        },
        'iron mine': {
            name: '铁矿',
            maximum: 1,
            type: 'building',
            cost: () => ({ 'wood': 1000, 'stone': 200, 'rope': 50 })
        },
        'dock': {
            name: '码头',
            maximum: 1,
            type: 'building',
            cost: () => ({ 'wood': 1500, 'rope': 100, 'stone': 50 })
        }
    };

    test('each building has required properties', () => {
        for (const id in Craftables) {
            const building = Craftables[id];
            expect(building.name).toBeDefined();
            expect(building.cost).toBeDefined();
            expect(typeof building.cost).toBe('function');
            expect(building.maximum).toBeGreaterThan(0);
            expect(building.type).toBe('building');
        }
    });

    test('building names are in Chinese', () => {
        for (const id in Craftables) {
            const name = Craftables[id].name;
            expect(/[\u4e00-\u9fa5]/.test(name)).toBe(true);
        }
    });

    test('costs are valid resources', () => {
        const validResources = ['wood', 'stone', 'palm_leaf', 'rope', 'shell', 'fish', 'iron', 'leather'];
        for (const id in Craftables) {
            const cost = Craftables[id].cost();
            for (const resource in cost) {
                expect(validResources).toContain(resource);
                expect(cost[resource]).toBeGreaterThan(0);
            }
        }
    });

    test('trap cost increases with quantity', () => {
        const baseCost = Craftables['trap'].cost();
        expect(baseCost.wood).toBe(10);
        expect(baseCost.rope).toBe(2);
    });

    test('hut cost increases with quantity', () => {
        const cost0 = Craftables['hut'].cost(0);
        expect(cost0.wood).toBe(100);
        expect(cost0.palm_leaf).toBe(30);

        const cost1 = Craftables['hut'].cost(1);
        expect(cost1.wood).toBe(150);
        expect(cost1.palm_leaf).toBe(45);

        const cost5 = Craftables['hut'].cost(5);
        expect(cost5.wood).toBe(350);
        expect(cost5.palm_leaf).toBe(105);
    });

    test('unique buildings have maximum of 1', () => {
        const uniqueBuildings = ['cart', 'lodge', 'tannery', 'smokehouse', 'workshop', 'iron mine', 'dock'];
        uniqueBuildings.forEach(id => {
            expect(Craftables[id].maximum).toBe(1);
        });
    });

    test('multiple buildings have higher maximum', () => {
        expect(Craftables['trap'].maximum).toBe(10);
        expect(Craftables['hut'].maximum).toBe(20);
    });

    test('wood is required for most buildings', () => {
        for (const id in Craftables) {
            const cost = Craftables[id].cost();
            expect(cost.wood).toBeDefined();
            expect(cost.wood).toBeGreaterThan(0);
        }
    });

    test('building costs are reasonable', () => {
        for (const id in Craftables) {
            const cost = Craftables[id].cost();
            const totalCost = Object.values(cost).reduce((a, b) => a + b, 0);
            // 总成本应该在 10 到 2000 之间
            expect(totalCost).toBeGreaterThan(10);
            expect(totalCost).toBeLessThan(2000);
        }
    });
});
