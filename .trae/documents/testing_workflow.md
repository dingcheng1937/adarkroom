# 快速高效测试工作流程设计文档

## 文档信息

**项目**: 荒岛求生游戏
**版本**: 1.0.0
**创建日期**: 2026-03-28
**最后更新**: 2026-03-28
**维护者**: 开发团队

---

## 目录

1. [概述](#概述)
2. [测试环境设置](#测试环境设置)
3. [测试类型与策略](#测试类型与策略)
4. [单元测试工作流程](#单元测试工作流程)
5. [集成测试工作流程](#集成测试工作流程)
6. [手动测试工作流程](#手动测试工作流程)
7. [调试工具使用](#调试工具使用)
8. [测试最佳实践](#测试最佳实践)
9. [持续集成流程](#持续集成流程)
10. [测试报告与问题追踪](#测试报告与问题追踪)

---

## 概述

### 测试目标

1. **快速反馈**: 在开发过程中快速发现和修复问题
2. **高质量保证**: 确保游戏功能和机制的稳定性
3. **可维护性**: 保持测试代码的可读性和可维护性
4. **自动化**: 尽可能自动化重复性测试任务

### 测试原则

- **测试先行**: 在实现功能之前编写测试
- **快速执行**: 单个测试套件应在30秒内完成
- **独立性**: 每个测试应该独立运行，不依赖其他测试
- **可重复性**: 测试结果应该可重复，不受外部因素影响

---

## 测试环境设置

### 环境要求

```bash
# Node.js 版本
Node.js >= 16.x

# 依赖包
npm install
```

### 测试框架配置

项目使用 **Jest** 作为测试框架，配置文件：`jest.config.js`

```javascript
export default {
    testEnvironment: 'jsdom',
    setupFilesAfterEnv: ['<rootDir>/tests/setup.js'],
    testMatch: ['**/tests/**/*.test.js'],
    moduleDirectories: ['node_modules', 'script', 'lib'],
    transform: {}
};
```

### 测试环境初始化

测试环境在 `tests/setup.js` 中初始化，包括：

- jQuery 全局对象
- 翻译函数 mock
- localStorage 模拟
- 游戏核心对象模拟
- World 模块定义
- Enemies 模块定义
- Resources 模块定义

### 快速启动命令

```bash
# 运行所有测试
npm test

# 监听模式运行测试（开发时使用）
npm run test:watch

# 运行特定测试文件
npm test -- resources.test.js

# 运行特定测试用例
npm test -- -t "资源类型定义"
```

---

## 测试类型与策略

### 1. 单元测试 (Unit Tests)

**目标**: 测试单个函数或模块的功能

**覆盖范围**:
- 资源系统 (Resources)
- 状态管理 (StateManager)
- 地形系统 (World)
- 敌人系统 (Enemies)
- 工人收入系统

**示例**: `tests/resources.test.js`

### 2. 集成测试 (Integration Tests)

**目标**: 测试多个模块之间的交互

**覆盖范围**:
- 资源获取与消耗流程
- 建筑建造与解锁流程
- 工人工作与收入收集
- 探索与战斗流程

**示例**: `tests/worker_income.test.js`

### 3. 手动测试 (Manual Tests)

**目标**: 测试需要人工验证的功能

**覆盖范围**:
- UI 交互
- 游戏流程完整性
- 用户体验
- 视觉效果

**工具**: 开发者调试控制台

---

## 单元测试工作流程

### 工作流程图

```
开发新功能
    ↓
编写测试用例
    ↓
实现功能代码
    ↓
运行单元测试
    ↓
测试通过？
    ├─ 是 → 提交代码
    └─ 否 → 修复问题 → 重新测试
```

### 详细步骤

#### 步骤1: 编写测试用例

在实现功能之前，先编写测试用例：

```javascript
// 示例：测试资源添加功能
describe('资源添加', () => {
    test('应该能够添加指定数量的资源', () => {
        const initialAmount = 10;
        const addAmount = 5;
        const expected = 15;

        // 调用添加资源函数
        addResource('wood', addAmount);

        // 验证结果
        expect(getResourceAmount('wood')).toBe(expected);
    });
});
```

#### 步骤2: 实现功能代码

根据测试用例实现功能：

```javascript
function addResource(resourceId, amount) {
    const currentAmount = getResourceAmount(resourceId);
    const newAmount = currentAmount + amount;
    setResourceAmount(resourceId, newAmount);
}
```

#### 步骤3: 运行测试

```bash
# 运行所有测试
npm test

# 或使用监听模式
npm run test:watch
```

#### 步骤4: 分析测试结果

**测试通过**:
- ✅ 所有测试用例通过
- ✅ 代码覆盖率达标
- ✅ 无警告或错误

**测试失败**:
- ❌ 查看失败原因
- ❌ 检查代码逻辑
- ❌ 修复问题
- ❌ 重新运行测试

#### 步骤5: 代码覆盖率检查

```bash
# 生成覆盖率报告
npm test -- --coverage

# 查看覆盖率报告
open coverage/lcov-report/index.html
```

**覆盖率目标**:
- 语句覆盖率: ≥ 80%
- 分支覆盖率: ≥ 75%
- 函数覆盖率: ≥ 80%
- 行覆盖率: ≥ 80%

### 单元测试最佳实践

1. **命名规范**
   - 测试文件: `*.test.js`
   - 测试描述: 使用中文，清晰描述测试内容
   - 测试用例: `应该[期望行为]当[条件]`

2. **测试结构**
   ```javascript
   describe('模块名称', () => {
       beforeEach(() => {
           // 每个测试前的准备工作
       });

       describe('功能描述', () => {
           test('应该[期望行为]', () => {
               // 准备 (Arrange)
               const input = ...;

               // 执行 (Act)
               const result = functionUnderTest(input);

               // 验证 (Assert)
               expect(result).toBe(expected);
           });
       });
   });
   ```

3. **避免测试依赖**
   - 每个测试应该独立运行
   - 使用 `beforeEach` 和 `afterEach` 清理状态
   - 避免全局状态污染

4. **使用有意义的断言**
   ```javascript
   // 好的断言
   expect(result).toBeGreaterThan(0);
   expect(result).toContain('expected');

   // 避免过于通用的断言
   expect(result).toBeTruthy();
   ```

---

## 集成测试工作流程

### 工作流程图

```
多个功能模块完成
    ↓
设计集成测试场景
    ↓
编写集成测试用例
    ↓
运行集成测试
    ↓
测试通过？
    ├─ 是 → 端到端验证
    └─ 否 → 分析问题 → 修复 → 重新测试
```

### 详细步骤

#### 步骤1: 设计集成测试场景

识别需要测试的集成场景：

**示例场景1: 工人收入收集流程**
1. 设置工人数量
2. 等待收入收集周期
3. 验证资源增加
4. 验证工人状态更新

**示例场景2: 建筑建造流程**
1. 检查资源是否足够
2. 执行建造操作
3. 验证资源减少
4. 验证建筑数量增加
5. 验证功能解锁

#### 步骤2: 编写集成测试用例

```javascript
describe('工人收入集成测试', () => {
    beforeEach(() => {
        // 重置游戏状态
        resetGameState();

        // 初始化基础资源
        addResource('wood', 100);
        addResource('food', 50);
    });

    test('采集工人应该定期收集资源', () => {
        // 设置工人
        setWorker('gatherer', 5);

        // 模拟时间流逝
        simulateTime(10); // 10秒

        // 验证资源增加
        expect(getResourceAmount('wood')).toBeGreaterThan(100);
    });

    test('工人数量应该影响收入', () => {
        // 测试不同工人数量
        [1, 5, 10].forEach(numWorkers => {
            resetGameState();
            setWorker('gatherer', numWorkers);
            simulateTime(10);

            const expectedIncome = numWorkers * 1; // 每个工人每秒1个木材
            const actualIncome = getResourceAmount('wood') - 100;

            expect(actualIncome).toBeCloseTo(expectedIncome);
        });
    });
});
```

#### 步骤3: 运行集成测试

```bash
# 运行所有集成测试
npm test

# 运行特定集成测试
npm test -- worker_income.test.js
```

#### 步骤4: 分析集成问题

**常见问题**:
- 模块间接口不匹配
- 状态管理不一致
- 异步操作时序问题
- 资源竞争条件

**解决方法**:
- 检查模块接口定义
- 统一状态管理方式
- 使用 Promise 或 async/await 处理异步
- 添加适当的锁机制

### 集成测试场景清单

#### 核心流程测试

- [ ] 资源获取与消耗
- [ ] 建筑建造与升级
- [ ] 工人分配与收入
- [ ] 物品制作与使用
- [ ] 交易系统

#### 探索流程测试

- [ ] 地图生成
- [ ] 地形移动
- [ ] 敌人遭遇
- [ ] 战斗系统
- [ ] 战利品收集

#### 事件流程测试

- [ ] 随机事件触发
- [ ] 事件选择
- [ ] 事件结果
- [ ] 状态更新

---

## 手动测试工作流程

### 工作流程图

```
功能开发完成
    ↓
准备测试环境
    ↓
使用调试工具设置状态
    ↓
执行手动测试
    ↓
记录测试结果
    ↓
发现问题？
    ├─ 是 → 提交Bug → 修复 → 重新测试
    └─ 否 → 测试通过
```

### 详细步骤

#### 步骤1: 准备测试环境

```bash
# 启动开发服务器
npm start

# 在浏览器中打开
http://localhost:8080
```

#### 步骤2: 使用调试工具设置状态

**启用调试模式**:
1. 在浏览器控制台中执行：
   ```javascript
   Engine.options.debug = true;
   Debug.init();
   ```

**快速设置游戏状态**:

```javascript
// 添加大量资源
Debug.addAllResources(1000);

// 解锁所有建筑
Debug.unlockAllBuildings();

// 添加所有工人
Debug.addAllWorkers(10);

// 添加所有装备
Debug.addAllEquipment();

// 设置游戏速度
Debug.setGameSpeed(5); // 5倍速
```

#### 步骤3: 执行手动测试

**测试检查清单**:

**基础功能测试**
- [ ] 资源显示正确
- [ ] 资源添加/减少正确
- [ ] 资源上限限制正确
- [ ] 建筑按钮显示正确
- [ ] 建造功能正常

**UI 交互测试**
- [ ] 按钮点击响应
- [ ] 悬停提示显示
- [ ] 动画效果流畅
- [ ] 响应式布局
- [ ] 文本显示正确

**游戏流程测试**
- [ ] 新游戏开始流程
- [ ] 存档/读档功能
- [ ] 游戏进度保存
- [ ] 游戏状态重置
- [ ] 游戏结束流程

**性能测试**
- [ ] 页面加载时间 < 3秒
- [ ] 操作响应时间 < 100ms
- [ ] 内存使用稳定
- [ ] 无内存泄漏

#### 步骤4: 记录测试结果

使用测试记录模板：

```
测试日期: 2026-03-28
测试人员: [姓名]
测试版本: 1.0.0
测试环境: Chrome 120.0, Windows 11

测试结果:
✅ 通过: [数量]
❌ 失败: [数量]
⚠️  警告: [数量]

发现的问题:
1. [问题描述]
   - 重现步骤: [步骤]
   - 期望结果: [结果]
   - 实际结果: [结果]
   - 严重程度: [高/中/低]

建议改进:
1. [改进建议]
```

---

## 调试工具使用

### 开发者调试控制台

调试控制台提供以下功能：

#### 1. 资源管理

```javascript
// 添加指定数量的资源
Debug.addResource('wood', 100);

// 添加所有资源
Debug.addAllResources(100);

// 重置所有资源
Debug.resetResources();
```

#### 2. 建筑管理

```javascript
// 解锁所有建筑
Debug.unlockAllBuildings();

// 建造指定数量的建筑
Debug.build('hut', 10);

// 重置所有建筑
Debug.resetBuildings();
```

#### 3. 工人管理

```javascript
// 添加所有工人
Debug.addAllWorkers(10);

// 设置特定工人数量
Debug.setWorker('gatherer', 5);

// 重置所有工人
Debug.resetWorkers();
```

#### 4. 装备管理

```javascript
// 添加所有装备
Debug.addAllEquipment();

// 添加特定装备
Debug.addEquipment('iron sword', 1);

// 配置外出装备
Debug.setOutfit({
    'iron sword': 1,
    'leather armour': 1,
    'rucksack': 1
});
```

#### 5. 游戏速度控制

```javascript
// 设置游戏速度倍率
Debug.setGameSpeed(1);  // 正常速度
Debug.setGameSpeed(5);  // 5倍速
Debug.setGameSpeed(10); // 10倍速

// 暂停/恢复游戏
Debug.pauseGame();
Debug.resumeGame();
```

#### 6. 状态管理

```javascript
// 保存当前状态
Debug.saveState('test_state');

// 加载保存的状态
Debug.loadState('test_state');

// 重置游戏
Debug.resetGame();

// 导出游戏状态
Debug.exportState();

// 导入游戏状态
Debug.importState(stateData);
```

### 浏览器开发者工具

#### 控制台命令

```javascript
// 查看当前游戏状态
console.log(State);

// 查看资源数量
console.log($SM.get('stores'));

// 查看建筑数量
console.log($SM.get('game.buildings'));

// 查看工人数量
console.log($SM.get('game.workers'));

// 查看收入配置
console.log($SM.get('income'));
```

#### 性能分析

```javascript
// 开始性能记录
console.profile('game_update');

// 执行游戏逻辑
// ...

// 结束性能记录
console.profileEnd('game_update');
```

#### 网络请求监控

1. 打开开发者工具 (F12)
2. 切换到 Network 标签
3. 监控所有网络请求
4. 检查请求/响应数据

### 日志系统

```javascript
// 启用详细日志
Engine.options.log = true;

// 查看日志
Engine.log('测试消息');

// 自定义日志
console.log('[DEBUG]', '调试信息');
console.warn('[WARN]', '警告信息');
console.error('[ERROR]', '错误信息');
```

---

## 测试最佳实践

### 1. 测试金字塔

```
        /\
       /  \      E2E Tests (10%)
      /____\     - 少量端到端测试
     /      \    - 关键用户流程
    /________\   - 手动测试
   /          \
  /            \  Integration Tests (20%)
 /              \ - 模块集成测试
/________________\ - API 测试
/                  \
/                    \ Unit Tests (70%)
/                      \ - 单元测试
/                        \ - 函数/模块测试
```

### 2. 测试命名规范

**测试文件命名**:
- `module_name.test.js` - 单元测试
- `module_name.integration.test.js` - 集成测试

**测试描述命名**:
- 使用中文，清晰描述测试内容
- 格式: `应该[期望行为]当[条件]`

**示例**:
```javascript
test('应该能够添加指定数量的资源', () => {});
test('应该在资源不足时阻止建造', () => {});
test('应该在工人数量为0时不产生收入', () => {});
```

### 3. 测试数据管理

**使用测试数据工厂**:
```javascript
const TestDataFactory = {
    createResource: (id, amount = 10) => ({
        id: id,
        amount: amount,
        maxStack: Resources.MAX_STACK[id]
    }),

    createWorker: (type, num = 1) => ({
        type: type,
        num: num,
        income: Outside._INCOME[type]
    }),

    createBuilding: (type, num = 1) => ({
        type: type,
        num: num,
        max: Room.Craftables[type].maximum
    })
};
```

### 4. 测试隔离

**每个测试独立运行**:
```javascript
describe('资源管理', () => {
    beforeEach(() => {
        // 重置游戏状态
        resetGameState();
        // 清空 localStorage
        localStorage.clear();
    });

    test('测试用例1', () => {
        // 独立的测试逻辑
    });

    test('测试用例2', () => {
        // 不受测试用例1影响
    });
});
```

### 5. 异步测试处理

**使用 async/await**:
```javascript
test('异步操作测试', async () => {
    // 等待异步操作完成
    await asyncFunction();

    // 验证结果
    expect(result).toBe(expected);
});
```

**使用 Promise**:
```javascript
test('Promise 测试', () => {
    return promiseFunction().then(result => {
        expect(result).toBe(expected);
    });
});
```

### 6. 测试覆盖率

**目标覆盖率**:
- 语句覆盖率: ≥ 80%
- 分支覆盖率: ≥ 75%
- 函数覆盖率: ≥ 80%
- 行覆盖率: ≥ 80%

**生成覆盖率报告**:
```bash
npm test -- --coverage
```

**查看覆盖率报告**:
```bash
open coverage/lcov-report/index.html
```

### 7. 持续测试

**Git Hooks**:
```json
// package.json
{
  "husky": {
    "hooks": {
      "pre-commit": "npm test",
      "pre-push": "npm test -- --coverage"
    }
  }
}
```

**CI/CD 集成**:
```yaml
# .github/workflows/test.yml
name: Test
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm install
      - run: npm test
      - run: npm test -- --coverage
```

---

## 持续集成流程

### CI/CD 流程图

```
代码提交
    ↓
触发 CI 流程
    ↓
安装依赖
    ↓
运行单元测试
    ↓
运行集成测试
    ↓
生成覆盖率报告
    ↓
测试通过？
    ├─ 是 → 代码审查 → 合并
    └─ 否 → 通知开发者 → 修复 → 重新提交
```

### GitHub Actions 配置

创建 `.github/workflows/test.yml`:

```yaml
name: Test Suite

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main, develop ]

jobs:
  test:
    runs-on: ubuntu-latest

    strategy:
      matrix:
        node-version: [16.x, 18.x]

    steps:
    - name: Checkout code
      uses: actions/checkout@v3

    - name: Setup Node.js ${{ matrix.node-version }}
      uses: actions/setup-node@v3
      with:
        node-version: ${{ matrix.node-version }}

    - name: Install dependencies
      run: npm ci

    - name: Run tests
      run: npm test

    - name: Generate coverage report
      run: npm test -- --coverage

    - name: Upload coverage to Codecov
      uses: codecov/codecov-action@v3
      with:
        files: ./coverage/lcov.info
        flags: unittests
        name: codecov-umbrella
```

### 本地预提交检查

使用 Husky 和 lint-staged:

```bash
# 安装依赖
npm install --save-dev husky lint-staged

# 初始化 Husky
npx husky install

# 添加 pre-commit hook
npx husky add .husky/pre-commit "npx lint-staged"
```

配置 `package.json`:

```json
{
  "lint-staged": {
    "*.js": [
      "npm test -- --findRelatedTests",
      "eslint --fix"
    ]
  }
}
```

---

## 测试报告与问题追踪

### 测试报告模板

```markdown
# 测试报告

## 基本信息
- 测试日期: 2026-03-28
- 测试人员: [姓名]
- 测试版本: 1.0.0
- 测试环境: [环境描述]

## 测试摘要
- 总测试用例: 150
- 通过: 145 (96.7%)
- 失败: 3 (2.0%)
- 跳过: 2 (1.3%)

## 代码覆盖率
- 语句覆盖率: 85%
- 分支覆盖率: 78%
- 函数覆盖率: 82%
- 行覆盖率: 86%

## 失败测试用例
1. `test_case_1`
   - 错误信息: [错误详情]
   - 重现步骤: [步骤]
   - 严重程度: 高

2. `test_case_2`
   - 错误信息: [错误详情]
   - 重现步骤: [步骤]
   - 严重程度: 中

## 发现的问题
1. [问题描述]
   - 严重程度: [高/中/低]
   - 状态: [待修复/修复中/已修复]

## 建议改进
1. [改进建议]
2. [改进建议]

## 下一步行动
- [ ] 修复失败测试用例
- [ ] 提高代码覆盖率
- [ ] 优化测试性能
```

### 问题追踪流程

```
发现问题
    ↓
创建问题报告
    ↓
分配给开发者
    ↓
开发者修复
    ↓
验证修复
    ↓
问题解决
```

### 问题报告模板

```markdown
# 问题报告

## 基本信息
- 问题ID: BUG-001
- 标题: [简短描述]
- 严重程度: [严重/主要/次要/轻微]
- 优先级: [P0/P1/P2/P3]
- 状态: [新建/已分配/已修复/已验证/已关闭]

## 描述
[详细描述问题]

## 重现步骤
1. [步骤1]
2. [步骤2]
3. [步骤3]

## 期望结果
[期望发生什么]

## 实际结果
[实际发生了什么]

## 环境信息
- 操作系统: [OS]
- 浏览器: [浏览器及版本]
- 游戏版本: [版本号]

## 附件
- [截图/日志/其他文件]

## 相关链接
- 相关任务: [链接]
- 相关代码: [链接]
```

---

## 快速参考

### 常用命令

```bash
# 运行所有测试
npm test

# 监听模式
npm run test:watch

# 运行特定测试
npm test -- resources.test.js

# 生成覆盖率报告
npm test -- --coverage

# 更新快照
npm test -- -u

# 调试模式
npm test -- --no-coverage --verbose
```

### 测试文件结构

```
tests/
├── setup.js                    # 测试环境设置
├── resources.test.js           # 资源系统测试
├── state_manager.test.js       # 状态管理测试
├── worker_income.test.js       # 工人收入测试
├── building_recipes.test.js    # 建筑配方测试
├── trade_system.test.js        # 交易系统测试
├── tools_weapons.test.js       # 工具武器测试
├── environment.test.js         # 环境系统测试
├── landmarks.test.js           # 地标系统测试
├── terrain.test.js             # 地形系统测试
├── combat.test.js             # 战斗系统测试
└── survival.test.js           # 生存机制测试
```

### 调试命令

```javascript
// 启用调试模式
Engine.options.debug = true;

// 添加资源
Debug.addResource('wood', 100);

// 解锁建筑
Debug.unlockAllBuildings();

// 设置游戏速度
Debug.setGameSpeed(5);

// 重置游戏
Debug.resetGame();
```

---

## 附录

### A. 测试资源

- [Jest 官方文档](https://jestjs.io/)
- [JavaScript 测试最佳实践](https://github.com/goldbergyoni/javascript-testing-best-practices)
- [测试驱动开发 (TDD)](https://en.wikipedia.org/wiki/Test-driven_development)

### B. 常见问题

**Q: 测试运行很慢怎么办？**
A: 使用 `--testPathPattern` 只运行相关测试，或使用监听模式只运行修改过的测试。

**Q: 如何测试异步代码？**
A: 使用 `async/await` 或返回 Promise。

**Q: 如何模拟外部依赖？**
A: 使用 Jest 的 `jest.fn()` 和 `jest.mock()`。

**Q: 测试覆盖率不达标怎么办？**
A: 添加更多测试用例，特别是边界条件和错误处理。

### C. 更新日志

| 日期 | 版本 | 更新内容 |
|------|------|----------|
| 2026-03-28 | 1.0.0 | 初始版本 |

---

*文档结束*
