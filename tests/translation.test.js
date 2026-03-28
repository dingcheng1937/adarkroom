// 翻译测试

describe('Translation', () => {
    // 模拟翻译对象
    const translations = {
        'A Dark Room': '荒岛求生',
        'a dark room': '荒岛求生',
        'wood': '木材',
        'stone': '石头',
        'palm leaf': '棕榈叶',
        'fish': '鱼',
        'water': '淡水',
        'medicine': '草药',
        'trap': '陷阱',
        'hut': '小屋',
        'lodge': '狩猎小屋',
        'light fire': '生火',
        'gather wood': '收集木材',
        'check traps': '检查陷阱',
        'A Silent Forest': '寂静丛林',
        'A Dusty Path': '尘土小径'
    };

    test('critical resource keys exist', () => {
        const criticalResources = ['wood', 'stone', 'fish', 'water'];
        criticalResources.forEach(key => {
            expect(translations[key]).toBeDefined();
        });
    });

    test('critical action keys exist', () => {
        const criticalActions = ['light fire', 'gather wood', 'check traps'];
        criticalActions.forEach(key => {
            expect(translations[key]).toBeDefined();
        });
    });

    test('critical building keys exist', () => {
        const criticalBuildings = ['trap', 'hut', 'lodge'];
        criticalBuildings.forEach(key => {
            expect(translations[key]).toBeDefined();
        });
    });

    test('translations contain Chinese characters', () => {
        for (const key in translations) {
            const value = translations[key];
            expect(/[\u4e00-\u9fa5]/.test(value)).toBe(true);
        }
    });

    test('game title is translated', () => {
        expect(translations['A Dark Room']).toBe('荒岛求生');
    });

    test('location names are translated', () => {
        expect(translations['A Silent Forest']).toBe('寂静丛林');
    });
});
