# T-701: 移除 eval() 使用

**优先级**: P0 (高危)
**预计时间**: 2-3天
**依赖**: 无
**状态**: ✅ 已完成

---

## 问题描述

StateManager 模块中使用了5次 `eval()` 函数来动态访问和修改 State 对象，存在严重的安全风险和性能问题。

### 受影响的文件

- [script/state_manager.js](../../script/state_manager.js)

### 具体位置

```javascript
// 第83行
eval('('+fullPath+') = value');

// 第91行
eval('('+fullPath+') = 0');

// 第166行
eval('whichState = ('+fullPath+')');

// 第180行
return eval('('+$SM.buildPath(stateName)+')');

// 第186行
eval('(delete '+whichState+')');
```

---

## 风险分析

### 安全风险
- **代码注入**: 恶意用户可能通过存档数据注入恶意代码
- **数据篡改**: eval() 可以执行任意 JavaScript 代码

### 性能问题
- **执行效率低**: eval() 比直接属性访问慢很多
- **无法优化**: JavaScript 引擎无法优化 eval() 中的代码

### 维护问题
- **难以调试**: eval() 中的代码难以追踪和调试
- **代码可读性差**: 动态代码生成降低了代码可读性

---

## 解决方案

### 实现工具函数

创建安全的对象属性访问工具函数：

```javascript
/**
 * 设置嵌套对象属性
 * @param {Object} obj - 目标对象
 * @param {string} path - 属性路径（如 'game.room.temperature'）
 * @param {*} value - 要设置的值
 */
function setNestedProperty(obj, path, value) {
    const keys = path.split(/[.\[\]'"]+/).filter(k => k);
    let current = obj;
    for (let i = 0; i < keys.length - 1; i++) {
        if (!current[keys[i]]) current[keys[i]] = {};
        current = current[keys[i]];
    }
    current[keys[keys.length - 1]] = value;
}

/**
 * 获取嵌套对象属性
 * @param {Object} obj - 目标对象
 * @param {string} path - 属性路径
 * @returns {*} 属性值
 */
function getNestedProperty(obj, path) {
    const keys = path.split(/[.\[\]'"]+/).filter(k => k);
    let current = obj;
    for (const key of keys) {
        if (current == null) return undefined;
        current = current[key];
    }
    return current;
}

/**
 * 删除嵌套对象属性
 * @param {Object} obj - 目标对象
 * @param {string} path - 属性路径
 */
function deleteNestedProperty(obj, path) {
    const keys = path.split(/[.\[\]'"]+/).filter(k => k);
    let current = obj;
    for (let i = 0; i < keys.length - 1; i++) {
        if (current == null) return;
        current = current[keys[i]];
    }
    if (current != null) {
        delete current[keys[keys.length - 1]];
    }
}
```

### 替换 eval() 调用

#### 1. 替换 set() 方法中的 eval()

```javascript
// 原代码 (第83行)
eval('('+fullPath+') = value');

// 新代码
setNestedProperty(State, stateName, value);
```

#### 2. 替换 stores 负值检查中的 eval()

```javascript
// 原代码 (第91行)
eval('('+fullPath+') = 0');

// 新代码
setNestedProperty(State, stateName, 0);
```

#### 3. 替换 get() 方法中的 eval()

```javascript
// 原代码 (第166行)
eval('whichState = ('+fullPath+')');

// 新代码
whichState = getNestedProperty(State, stateName);
```

#### 4. 替换 setget() 方法中的 eval()

```javascript
// 原代码 (第180行)
return eval('('+$SM.buildPath(stateName)+')');

// 新代码
return getNestedProperty(State, stateName);
```

#### 5. 替换 remove() 方法中的 eval()

```javascript
// 原代码 (第186行)
eval('(delete '+whichState+')');

// 新代码
deleteNestedProperty(State, stateName);
```

---

## 实施步骤

### 第一步：添加工具函数
1. 在 state_manager.js 文件顶部添加工具函数
2. 编写单元测试验证工具函数正确性

### 第二步：替换 eval() 调用
1. 按顺序替换5处 eval() 调用
2. 每次替换后运行测试验证

### 第三步：测试验证
1. 运行所有现有测试
2. 手动测试游戏功能
3. 验证存档加载/保存

### 第四步：代码审查
1. 检查是否有遗漏的 eval() 使用
2. 验证性能改进
3. 代码审查

---

## 测试计划

### 单元测试

```javascript
describe('Nested Property Utils', () => {
    test('setNestedProperty should set nested values', () => {
        const obj = {};
        setNestedProperty(obj, 'a.b.c', 123);
        expect(obj.a.b.c).toBe(123);
    });

    test('getNestedProperty should get nested values', () => {
        const obj = { a: { b: { c: 123 } } };
        expect(getNestedProperty(obj, 'a.b.c')).toBe(123);
    });

    test('deleteNestedProperty should delete nested values', () => {
        const obj = { a: { b: { c: 123 } } };
        deleteNestedProperty(obj, 'a.b.c');
        expect(obj.a.b.c).toBeUndefined();
    });
});
```

### 集成测试

1. 测试 StateManager 的所有方法
2. 测试存档保存和加载
3. 测试游戏完整流程

---

## 预期效果

### 安全性
- ✅ 消除代码注入风险
- ✅ 防止恶意代码执行

### 性能
- ✅ 提高属性访问速度
- ✅ 减少 JavaScript 引擎优化障碍

### 可维护性
- ✅ 代码更易调试
- ✅ 提高代码可读性

---

## 注意事项

1. **向后兼容**: 确保新实现与旧存档兼容
2. **错误处理**: 添加适当的错误处理
3. **边界情况**: 处理 null/undefined 路径
4. **性能测试**: 对比替换前后的性能差异

---

## 完成标准

- [x] 所有 eval() 调用已替换
- [x] 所有测试通过
- [x] 手动测试游戏功能正常
- [x] 存档系统工作正常
- [x] 代码审查通过
- [x] 性能测试显示改进

---

*创建日期: 2026-03-28*
