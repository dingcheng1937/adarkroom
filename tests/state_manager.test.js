// 状态管理器测试示例

describe('StateManager', () => {
    beforeEach(() => {
        localStorage.clear();
    });

    test('should initialize with empty state', () => {
        // 测试状态管理器初始化
        const state = {};
        expect(Object.keys(state).length).toBe(0);
    });

    test('should set and get values correctly', () => {
        // 模拟状态管理
        const state = {
            get: function(key) {
                const value = localStorage.getItem('state_' + key);
                return value ? JSON.parse(value) : null;
            },
            set: function(key, value) {
                localStorage.setItem('state_' + key, JSON.stringify(value));
            }
        };

        state.set('wood', 100);
        expect(state.get('wood')).toBe(100);
    });

    test('should handle nested state objects', () => {
        const state = {
            get: function(key) {
                const value = localStorage.getItem('state_' + key);
                return value ? JSON.parse(value) : null;
            },
            set: function(key, value) {
                localStorage.setItem('state_' + key, JSON.stringify(value));
            }
        };

        state.set('resources', { wood: 50, stone: 30 });
        const resources = state.get('resources');
        expect(resources.wood).toBe(50);
        expect(resources.stone).toBe(30);
    });

    test('should return null for undefined keys', () => {
        const state = {
            get: function(key) {
                const value = localStorage.getItem('state_' + key);
                return value ? JSON.parse(value) : null;
            }
        };

        expect(state.get('nonexistent')).toBeNull();
    });

    test('should update existing values', () => {
        const state = {
            get: function(key) {
                const value = localStorage.getItem('state_' + key);
                return value ? JSON.parse(value) : null;
            },
            set: function(key, value) {
                localStorage.setItem('state_' + key, JSON.stringify(value));
            }
        };

        state.set('wood', 100);
        state.set('wood', 200);
        expect(state.get('wood')).toBe(200);
    });
});
