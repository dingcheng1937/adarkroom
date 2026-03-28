// 工人产出系统测试

describe('Worker Income System', () => {
    // 模拟工人配置
    const INCOME = {
        'gatherer': {
            name: '采集者',
            delay: 10,
            stores: {
                'wood': 1,
                'palm_leaf': 0.3
            }
        },
        'fisher': {
            name: '渔民',
            delay: 10,
            stores: {
                'fish': 1,
                'shell': 0.1
            }
        },
        'hunter': {
            name: '猎人',
            delay: 10,
            stores: {
                'fish': 0.5,
                'shell': 0.3,
                'meat': 0.2
            }
        },
        'trapper': {
            name: '捕猎者',
            delay: 10,
            stores: {
                'fish': -1,
                'bait': 1
            }
        },
        'tanner': {
            name: '制革工',
            delay: 10,
            stores: {
                'palm_leaf': -5,
                'leather': 1
            }
        },
        'rope_maker': {
            name: '制绳工',
            delay: 15,
            stores: {
                'palm_leaf': -3,
                'rope': 1
            }
        },
        'charcutier': {
            name: '熏肉师',
            delay: 10,
            stores: {
                'fish': -5,
                'wood': -3,
                'cured meat': 1
            }
        },
        'herbalist': {
            name: '采药人',
            delay: 20,
            stores: {
                'medicine': 0.5
            }
        },
        'iron miner': {
            name: '铁矿工',
            delay: 10,
            stores: {
                'cured meat': -1,
                'iron': 1,
                'stone': 0.5
            }
        },
        'salvager': {
            name: '拾荒者',
            delay: 10,
            stores: {
                'cured meat': -1,
                'salvage': 1,
                'rope': 0.2
            }
        },
        'sailor': {
            name: '水手',
            delay: 12,
            stores: {
                'fish': 1,
                'shell': 0.5,
                'salvage': 0.1
            }
        }
    };

    // 建筑工人映射
    const jobMap = {
        'lodge': ['hunter', 'trapper'],
        'tannery': ['tanner', 'rope_maker'],
        'smokehouse': ['charcutier', 'herbalist'],
        'iron mine': ['iron miner'],
        'salvage site': ['salvager'],
        'dock': ['sailor', 'fisher']
    };

    test('each worker has valid delay and stores', () => {
        for (const job in INCOME) {
            const worker = INCOME[job];
            expect(worker.delay).toBeGreaterThan(0);
            expect(typeof worker.stores).toBe('object');
            expect(Object.keys(worker.stores).length).toBeGreaterThan(0);
        }
    });

    test('worker names are Chinese', () => {
        for (const job in INCOME) {
            const name = INCOME[job].name;
            expect(/[\u4e00-\u9fa5]/.test(name)).toBe(true);
        }
    });

    test('negative stores are consumption', () => {
        for (const job in INCOME) {
            const stores = INCOME[job].stores;
            for (const resource in stores) {
                // 负数应该是合理的消耗
                if (stores[resource] < 0) {
                    expect(stores[resource]).toBeGreaterThanOrEqual(-10);
                }
            }
        }
    });

    test('positive stores are production', () => {
        for (const job in INCOME) {
            const stores = INCOME[job].stores;
            const hasPositive = Object.values(stores).some(v => v > 0);
            expect(hasPositive).toBe(true);
        }
    });

    test('jobMap maps buildings to valid workers', () => {
        const validWorkers = Object.keys(INCOME);
        for (const building in jobMap) {
            jobMap[building].forEach(worker => {
                expect(validWorkers).toContain(worker);
            });
        }
    });

    test('all workers have reasonable delays', () => {
        for (const job in INCOME) {
            const delay = INCOME[job].delay;
            expect(delay).toBeGreaterThanOrEqual(5);
            expect(delay).toBeLessThanOrEqual(30);
        }
    });

    test('gatherer produces wood and palm_leaf', () => {
        const gatherer = INCOME['gatherer'];
        expect(gatherer.stores['wood']).toBe(1);
        expect(gatherer.stores['palm_leaf']).toBe(0.3);
    });

    test('fisher produces fish', () => {
        const fisher = INCOME['fisher'];
        expect(fisher.stores['fish']).toBe(1);
    });

    test('tanner consumes palm_leaf and produces leather', () => {
        const tanner = INCOME['tanner'];
        expect(tanner.stores['palm_leaf']).toBeLessThan(0);
        expect(tanner.stores['leather']).toBeGreaterThan(0);
    });

    test('iron miner consumes food and produces iron', () => {
        const miner = INCOME['iron miner'];
        expect(miner.stores['cured meat']).toBeLessThan(0);
        expect(miner.stores['iron']).toBeGreaterThan(0);
    });
});
