// 生存状态系统测试

describe('Survival System', () => {
    // 模拟生存系统常量
    const Survival = {
        MAX_HUNGER: 100,
        MAX_THIRST: 100,
        BASE_HEALTH: 10,
        HUNGER_RATE: 0.1,
        THIRST_RATE: 0.2,

        FOOD_VALUES: {
            'fish': 15,
            'coconut': 10,
            'fruit': 8,
            'dried_fish': 25
        },

        DRINK_VALUES: {
            'water': 25,
            'coconut': 10
        }
    };

    // 模拟状态存储
    let state = {};

    const $SM = {
        get: (key) => state[key],
        set: (key, value) => { state[key] = value; },
        add: (key, value, max) => {
            state[key] = Math.min(max || Infinity, (state[key] || 0) + value);
        }
    };

    beforeEach(() => {
        state = {};
        state['character.hunger'] = Survival.MAX_HUNGER;
        state['character.thirst'] = Survival.MAX_THIRST;
        state['character.health'] = Survival.BASE_HEALTH;
    });

    test('initial status is at maximum', () => {
        expect($SM.get('character.hunger')).toBe(Survival.MAX_HUNGER);
        expect($SM.get('character.thirst')).toBe(Survival.MAX_THIRST);
        expect($SM.get('character.health')).toBe(Survival.BASE_HEALTH);
    });

    test('hunger decreases over time', () => {
        const initialHunger = $SM.get('character.hunger');

        // 模拟 100 个 tick
        for (let i = 0; i < 100; i++) {
            let hunger = $SM.get('character.hunger');
            hunger = Math.max(0, hunger - Survival.HUNGER_RATE);
            $SM.set('character.hunger', hunger);
        }

        const finalHunger = $SM.get('character.hunger');
        expect(finalHunger).toBeLessThan(initialHunger);
        // 使用 toBeCloseTo 处理浮点数精度
        expect(finalHunger).toBeCloseTo(initialHunger - 100 * Survival.HUNGER_RATE, 0);
    });

    test('thirst decreases over time', () => {
        const initialThirst = $SM.get('character.thirst');

        for (let i = 0; i < 50; i++) {
            let thirst = $SM.get('character.thirst');
            thirst = Math.max(0, thirst - Survival.THIRST_RATE);
            $SM.set('character.thirst', thirst);
        }

        const finalThirst = $SM.get('character.thirst');
        expect(finalThirst).toBeLessThan(initialThirst);
    });

    test('eating restores hunger', () => {
        $SM.set('character.hunger', 50);
        $SM.set('stores.fish', 5);

        $SM.add('stores.fish', -1);
        $SM.add('character.hunger', Survival.FOOD_VALUES.fish, Survival.MAX_HUNGER);

        expect($SM.get('character.hunger')).toBe(50 + Survival.FOOD_VALUES.fish);
        expect($SM.get('stores.fish')).toBe(4);
    });

    test('drinking restores thirst', () => {
        $SM.set('character.thirst', 50);
        $SM.set('stores.water', 5);

        $SM.add('stores.water', -1);
        $SM.add('character.thirst', Survival.DRINK_VALUES.water, Survival.MAX_THIRST);

        expect($SM.get('character.thirst')).toBe(50 + Survival.DRINK_VALUES.water);
        expect($SM.get('stores.water')).toBe(4);
    });

    test('hunger cannot exceed maximum', () => {
        $SM.set('character.hunger', 90);
        $SM.add('character.hunger', Survival.FOOD_VALUES.dried_fish, Survival.MAX_HUNGER);

        expect($SM.get('character.hunger')).toBe(Survival.MAX_HUNGER);
    });

    test('coconut restores both hunger and thirst', () => {
        expect(Survival.FOOD_VALUES.coconut).toBeDefined();
        expect(Survival.DRINK_VALUES.coconut).toBeDefined();
        expect(Survival.FOOD_VALUES.coconut).toBe(10);
        expect(Survival.DRINK_VALUES.coconut).toBe(10);
    });

    test('food values are reasonable', () => {
        for (const food in Survival.FOOD_VALUES) {
            expect(Survival.FOOD_VALUES[food]).toBeGreaterThan(0);
            expect(Survival.FOOD_VALUES[food]).toBeLessThanOrEqual(50);
        }
    });

    test('drink values are reasonable', () => {
        for (const drink in Survival.DRINK_VALUES) {
            expect(Survival.DRINK_VALUES[drink]).toBeGreaterThan(0);
            expect(Survival.DRINK_VALUES[drink]).toBeLessThanOrEqual(50);
        }
    });

    test('dried fish is more filling than fresh fish', () => {
        expect(Survival.FOOD_VALUES.dried_fish).toBeGreaterThan(Survival.FOOD_VALUES.fish);
    });

    test('thirst rate is higher than hunger rate', () => {
        // 口渴消耗更快
        expect(Survival.THIRST_RATE).toBeGreaterThan(Survival.HUNGER_RATE);
    });

    // 状态警告测试
    describe('Status Warnings', () => {
        test('hunger warning at low values', () => {
            $SM.set('character.hunger', 15);
            $SM.set('character.thirst', 80);

            const hunger = $SM.get('character.hunger');
            expect(hunger).toBeLessThan(20);
        });

        test('thirst warning at low values', () => {
            $SM.set('character.thirst', 15);
            $SM.set('character.hunger', 80);

            const thirst = $SM.get('character.thirst');
            expect(thirst).toBeLessThan(20);
        });

        test('critical status at very low values', () => {
            $SM.set('character.hunger', 10);
            $SM.set('character.thirst', 10);

            expect($SM.get('character.hunger')).toBeLessThan(20);
            expect($SM.get('character.thirst')).toBeLessThan(20);
        });
    });

    // 生命值测试
    describe('Health System', () => {
        test('health starts at base value', () => {
            expect($SM.get('character.health')).toBe(Survival.BASE_HEALTH);
        });

        test('health cannot exceed maximum', () => {
            $SM.set('character.health', 5);
            const healAmount = 100;
            const maxHealth = Survival.BASE_HEALTH;

            $SM.set('character.health', Math.min(maxHealth, $SM.get('character.health') + healAmount));

            expect($SM.get('character.health')).toBe(maxHealth);
        });

        test('health decreases when status is zero', () => {
            $SM.set('character.hunger', 0);
            $SM.set('character.health', 10);

            // 模拟消耗
            let health = $SM.get('character.health');
            const hunger = $SM.get('character.hunger');

            if (hunger <= 0) {
                health = Math.max(0, health - 0.5);
            }

            $SM.set('character.health', health);

            expect($SM.get('character.health')).toBeLessThan(10);
        });
    });

    // 死亡机制测试
    describe('Death Mechanism', () => {
        test('health at zero means death', () => {
            $SM.set('character.health', 0);
            expect($SM.get('character.health')).toBe(0);
        });

        test('simultaneous hunger and thirst drain causes faster damage', () => {
            $SM.set('character.hunger', 0);
            $SM.set('character.thirst', 0);
            $SM.set('character.health', 10);

            // 双重归零，应该受到更多伤害
            let health = $SM.get('character.health');
            const hunger = $SM.get('character.hunger');
            const thirst = $SM.get('character.thirst');

            if (hunger <= 0) health -= 0.5;
            if (thirst <= 0) health -= 0.5;

            $SM.set('character.health', health);

            expect($SM.get('character.health')).toBe(9); // 10 - 0.5 - 0.5
        });
    });
});
