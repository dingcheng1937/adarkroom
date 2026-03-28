// 测试框架验证测试

describe('Test Framework', () => {
    beforeEach(() => {
        localStorage.clear();
    });

    test('Jest is working', () => {
        expect(1 + 1).toBe(2);
    });

    test('localStorage mock is working', () => {
        localStorage.setItem('test', 'value');
        expect(localStorage.getItem('test')).toBe('value');
    });

    test('localStorage can store objects as JSON', () => {
        const data = { name: 'test', value: 123 };
        localStorage.setItem('data', JSON.stringify(data));
        const retrieved = JSON.parse(localStorage.getItem('data'));
        expect(retrieved.name).toBe('test');
        expect(retrieved.value).toBe(123);
    });

    test('localStorage clear works', () => {
        localStorage.setItem('test1', 'value1');
        localStorage.setItem('test2', 'value2');
        expect(localStorage.length).toBe(2);
        localStorage.clear();
        expect(localStorage.length).toBe(0);
    });

    test('jQuery mock is working', () => {
        expect(typeof $).toBe('function');
    });

    test('jQuery can create elements', () => {
        const elem = $('<div id="test"></div>');
        expect(elem.attr('id')).toBe('test');
    });

    test('translation function mock is working', () => {
        const result = _('hello world');
        expect(result).toBe('hello world');
    });

    test('Game mock object exists', () => {
        expect(typeof Game).toBe('object');
        expect(typeof Game.addItem).toBe('function');
    });

    test('Engine mock object exists', () => {
        expect(typeof Engine).toBe('object');
        expect(typeof Engine.log).toBe('function');
    });
});
