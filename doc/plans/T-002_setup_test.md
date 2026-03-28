# T-002: 建立测试框架

**阶段**: Phase 0 - 项目初始化
**优先级**: P0
**预计时间**: 2小时
**依赖**: T-001

---

## 任务描述

为项目建立基础测试框架，支持后续任务的单元测试验证。

---

## 实现步骤

### Step 1: 添加测试依赖

修改 `package.json`:
```json
{
  "devDependencies": {
    "jest": "^29.0.0",
    "jsdom": "^22.0.0"
  },
  "scripts": {
    "test": "jest",
    "test:watch": "jest --watch"
  }
}
```

### Step 2: 创建测试配置

创建 `jest.config.js`:
```javascript
module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/tests/setup.js'],
  testMatch: ['**/tests/**/*.test.js'],
  moduleDirectories: ['node_modules', 'script', 'lib']
};
```

### Step 3: 创建测试环境设置

创建 `tests/setup.js`:
```javascript
// 模拟全局对象
global.$ = require('jquery');
global._ = (str) => str; // 翻译函数 mock

// 模拟 localStorage
const localStorageMock = {
  store: {},
  getItem: function(key) { return this.store[key]; },
  setItem: function(key, value) { this.store[key] = value; },
  clear: function() { this.store = {}; }
};
global.localStorage = localStorageMock;
```

### Step 4: 创建示例测试

创建 `tests/state_manager.test.js`:
```javascript
describe('StateManager', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('should initialize with empty state', () => {
    // 测试状态管理器初始化
  });

  test('should set and get values correctly', () => {
    // 测试 set/get 操作
  });
});
```

### Step 5: 运行测试
```bash
npm install
npm test
```

---

## 验证方案

### 单元测试

```javascript
// tests/setup.test.js
describe('Test Framework', () => {
  test('Jest is working', () => {
    expect(1 + 1).toBe(2);
  });

  test('localStorage mock is working', () => {
    localStorage.setItem('test', 'value');
    expect(localStorage.getItem('test')).toBe('value');
  });

  test('jQuery mock is working', () => {
    expect(typeof $).toBe('function');
  });
});
```

### 人工验证清单

- [x] 执行 `npm test` 所有测试通过
- [x] 测试框架可以正常 import 项目代码
- [x] localStorage mock 工作正常
- [x] jQuery mock 工作正常

---

## 完成标准

- Jest 测试框架已配置
- 基础测试环境已建立
- 示例测试运行通过
- `npm test` 命令可用

---

## 输出产物

- `package.json` (已更新)
- `jest.config.js`
- `tests/setup.js`
- `tests/setup.test.js`
- `tests/state_manager.test.js`
