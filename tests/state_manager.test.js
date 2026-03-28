// StateManager 模块测试
// 测试嵌套属性访问工具函数和核心方法

describe('StateManager 工具函数', () => {
    beforeEach(() => {
        $SM.data = {};
    });

    describe('get 和 set 基础功能', () => {
        test('应该设置和获取简单值', () => {
            $SM.set('version', 1.3);
            expect($SM.get('version')).toBe(1.3);
        });

        test('应该设置和获取嵌套值', () => {
            $SM.set('stores.wood', 100);
            expect($SM.get('stores.wood')).toBe(100);
        });

        test('应该自动创建父对象', () => {
            $SM.set('game.room.temperature', 20);
            expect($SM.get('game.room.temperature')).toBe(20);
        });

        test('get 不存在的路径应返回 undefined', () => {
            expect($SM.get('nonexistent')).toBeUndefined();
        });

        test('get 默认值参数应返回默认值', () => {
            expect($SM.get('nonexistent', 0)).toBe(0);
        });

        test('应该支持括号语法', () => {
            $SM.set('stores["fur"]', 50);
            expect($SM.get('stores.fur')).toBe(50);
        });

        test('应该处理混合路径格式', () => {
            $SM.set('game.buildings["cabin"]', 2);
            expect($SM.get('game.buildings.cabin')).toBe(2);
        });
    });

    describe('add 方法', () => {
        test('应该添加数值', () => {
            $SM.set('stores.wood', 100);
            $SM.add('stores.wood', 50);
            expect($SM.get('stores.wood')).toBe(150);
        });

        test('应该处理减法', () => {
            $SM.set('stores.wood', 100);
            $SM.add('stores.wood', -30);
            expect($SM.get('stores.wood')).toBe(70);
        });

        test('未初始化的值应从 0 开始', () => {
            $SM.add('stores.stone', 10);
            expect($SM.get('stores.stone')).toBe(10);
        });
    });

    describe('addM 方法', () => {
        test('应该批量添加数值', () => {
            $SM.set('stores.wood', 100);
            $SM.set('stores.fur', 50);
            $SM.addM('stores', { wood: 20, fur: -10 });
            expect($SM.get('stores.wood')).toBe(120);
            expect($SM.get('stores.fur')).toBe(40);
        });
    });

    describe('嵌套路径处理', () => {
        test('应该处理三层嵌套', () => {
            $SM.set('game.world.map', { width: 10, height: 10 });
            expect($SM.get('game.world.map.width')).toBe(10);
        });

        test('应该正确覆盖已存在的值', () => {
            $SM.set('stores.wood', 100);
            $SM.set('stores.wood', 200);
            expect($SM.get('stores.wood')).toBe(200);
        });

        test('应该处理对象类型的值', () => {
            $SM.set('game.buildings', { cabin: 1, trap: 3 });
            expect($SM.get('game.buildings.cabin')).toBe(1);
            expect($SM.get('game.buildings.trap')).toBe(3);
        });

        test('应该处理布尔值', () => {
            $SM.set('features.location.room', true);
            expect($SM.get('features.location.room')).toBe(true);
        });

        test('应该处理 null 值', () => {
            $SM.set('stores.wood', null);
            expect($SM.get('stores.wood')).toBeNull();
        });
    });

    describe('边界情况', () => {
        test('空路径应返回数据根对象', () => {
            // 空路径返回整个 data 对象
            expect($SM.get('')).toBe($SM.data);
        });

        test('数组索引路径应正确处理', () => {
            $SM.set('items[0]', 'sword');
            expect($SM.get('items[0]')).toBe('sword');
        });

        test('特殊字符键名应正确处理', () => {
            $SM.set('stores["iron sword"]', 1);
            expect($SM.get('stores["iron sword"]')).toBe(1);
        });
    });
});
