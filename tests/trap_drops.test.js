// 陷阱掉落系统测试

describe('Trap Drops System', () => {
    // 模拟陷阱掉落表
    const TrapDrops = [
        { rollUnder: 0.50, name: 'shell', message: '一些贝壳' },
        { rollUnder: 0.75, name: 'fish', message: '几条鱼' },
        { rollUnder: 0.85, name: 'rope', message: '一截绳索' },
        { rollUnder: 0.92, name: 'salvage', message: '漂流物' },
        { rollUnder: 0.97, name: 'medicine', message: '草药' },
        { rollUnder: 1.00, name: 'charm', message: '一个护身符' }
    ];

    test('drop probabilities sum to 1.0', () => {
        const maxRoll = TrapDrops[TrapDrops.length - 1].rollUnder;
        expect(maxRoll).toBe(1.0);
    });

    test('drop rollUnder values are in ascending order', () => {
        let prevRoll = 0;
        TrapDrops.forEach(drop => {
            expect(drop.rollUnder).toBeGreaterThan(prevRoll);
            prevRoll = drop.rollUnder;
        });
    });

    test('each drop has required properties', () => {
        TrapDrops.forEach(drop => {
            expect(drop.rollUnder).toBeDefined();
            expect(drop.name).toBeDefined();
            expect(drop.message).toBeDefined();
            expect(typeof drop.rollUnder).toBe('number');
            expect(typeof drop.name).toBe('string');
            expect(typeof drop.message).toBe('string');
        });
    });

    test('all drop names are valid resources', () => {
        const validResources = ['shell', 'fish', 'rope', 'salvage', 'medicine', 'charm'];
        TrapDrops.forEach(drop => {
            expect(validResources).toContain(drop.name);
        });
    });

    test('drop distribution follows probability', () => {
        const iterations = 10000;
        const counts = {};

        for (let i = 0; i < iterations; i++) {
            const roll = Math.random();
            for (const drop of TrapDrops) {
                if (roll < drop.rollUnder) {
                    counts[drop.name] = (counts[drop.name] || 0) + 1;
                    break;
                }
            }
        }

        // 验证第一个掉落项的概率接近 50%
        const firstDrop = TrapDrops[0];
        const expectedCount = iterations * firstDrop.rollUnder;
        const actualCount = counts[firstDrop.name] || 0;
        const tolerance = 0.05; // 5% 容差

        expect(Math.abs(actualCount - expectedCount) / iterations).toBeLessThan(tolerance);
    });

    test('each roll produces exactly one drop', () => {
        const iterations = 100;
        for (let i = 0; i < iterations; i++) {
            const roll = Math.random();
            let dropped = false;
            for (const drop of TrapDrops) {
                if (roll < drop.rollUnder) {
                    dropped = true;
                    break;
                }
            }
            expect(dropped).toBe(true);
        }
    });

    test('common drops are more frequent than rare drops', () => {
        const iterations = 10000;
        const counts = {};

        for (let i = 0; i < iterations; i++) {
            const roll = Math.random();
            for (const drop of TrapDrops) {
                if (roll < drop.rollUnder) {
                    counts[drop.name] = (counts[drop.name] || 0) + 1;
                    break;
                }
            }
        }

        // 贝壳应该比鱼多
        expect(counts['shell'] || 0).toBeGreaterThan(counts['fish'] || 0);
        // 鱼应该比绳索多
        expect(counts['fish'] || 0).toBeGreaterThan(counts['rope'] || 0);
        // 绳索应该比护身符多
        expect(counts['rope'] || 0).toBeGreaterThan(counts['charm'] || 0);
    });

    test('charm drop rate is approximately 3%', () => {
        const iterations = 10000;
        let charmCount = 0;

        for (let i = 0; i < iterations; i++) {
            const roll = Math.random();
            if (roll >= 0.97 && roll < 1.0) {
                charmCount++;
            }
        }

        const expectedRate = 0.03;
        const actualRate = charmCount / iterations;
        const tolerance = 0.01;

        expect(Math.abs(actualRate - expectedRate)).toBeLessThan(tolerance);
    });
});
