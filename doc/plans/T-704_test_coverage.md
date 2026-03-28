# T-704: 提高测试覆盖率

**优先级**: P1
**预计时间**: 1-2周
**依赖**: T-701, T-702, T-703
**状态**: 🔄 进行中（基础测试已完成）

---

## 问题描述

当前测试覆盖率较低，核心模块缺少测试，边界条件和错误场景测试不足，无法保证代码质量和稳定性。

### 当前状态

| 模块 | 测试状态 | 覆盖率 |
|------|---------|--------|
| Resources | ✅ 已测试 | ~80% |
| StateManager | ✅ 已测试 | ~40% |
| Engine | ❌ 未测试 | 0% |
| Events | ❌ 未测试 | 0% |
| Audio | ❌ 未测试 | 0% |
| Room | ❌ 未测试 | 0% |
| Outside | ❌ 未测试 | 0% |
| World | ❌ 未测试 | 0% |

**目标覆盖率**: 60%+

---

## 测试策略

### 1. 单元测试

为每个模块编写单元测试，测试独立的功能单元。

### 2. 集成测试

测试模块间的交互和集成。

### 3. 端到端测试

测试完整的游戏流程。

### 4. 边界条件测试

测试极端情况和边界条件。

### 5. 错误场景测试

测试错误处理和恢复。

---

## 测试计划

### Engine 模块测试

```javascript
describe('Engine', () => {
    beforeEach(() => {
        localStorage.clear();
        Engine.init({ state: null });
    });
    
    describe('初始化', () => {
        test('应该正确初始化引擎', () => {
            expect(Engine.VERSION).toBeDefined();
            expect(Engine.options).toBeDefined();
        });
        
        test('应该加载保存的游戏', () => {
            const savedState = { version: 1.3 };
            localStorage.gameState = JSON.stringify(savedState);
            
            Engine.init({ state: null });
            
            expect(State.version).toBe(1.3);
        });
    });
    
    describe('存档系统', () => {
        test('应该保存游戏状态', () => {
            Engine.saveGame();
            expect(localStorage.gameState).toBeDefined();
        });
        
        test('应该加载游戏状态', () => {
            const testState = { test: 'value' };
            localStorage.gameState = JSON.stringify(testState);
            
            Engine.loadGame();
            
            expect(State.test).toBe('value');
        });
        
        test('应该处理损坏的存档', () => {
            localStorage.gameState = 'invalid json';
            
            expect(() => Engine.loadGame()).not.toThrow();
        });
    });
    
    describe('导出/导入', () => {
        test('应该导出 Base64 编码的存档', () => {
            Engine.saveGame();
            const exported = Engine.export64();
            
            expect(typeof exported).toBe('string');
            expect(exported.length).toBeGreaterThan(0);
        });
        
        test('应该导入 Base64 编码的存档', () => {
            const testState = { test: 'value' };
            localStorage.gameState = JSON.stringify(testState);
            const exported = Engine.export64();
            
            localStorage.clear();
            Engine.import64(exported);
            
            expect(State.test).toBe('value');
        });
    });
});
```

### Events 模块测试

```javascript
describe('Events', () => {
    beforeEach(() => {
        Events.init();
    });
    
    describe('事件调度', () => {
        test('应该调度下一个事件', () => {
            const spy = jest.spyOn(Events, 'scheduleNextEvent');
            
            Events.init();
            
            expect(spy).toHaveBeenCalled();
        });
    });
    
    describe('事件处理', () => {
        test('应该启动事件', () => {
            const eventData = {
                title: 'Test Event',
                scenes: {
                    start: {
                        text: ['Test text'],
                        buttons: {
                            'ok': {
                                text: 'OK',
                                nextScene: 'end'
                            }
                        }
                    }
                }
            }
        };
            
            expect(() => Events.startEvent(eventData)).not.toThrow();
        });
    });
});
```

### Audio 模块测试

```javascript
describe('AudioEngine', () => {
    beforeEach(() => {
        AudioEngine.init();
    });
    
    describe('初始化', () => {
        test('应该创建音频上下文', () => {
            expect(AudioEngine._audioContext).toBeDefined();
        });
        
        test('应该创建主音量控制', () => {
            expect(AudioEngine._master).toBeDefined();
        });
    });
    
    describe('音量控制', () => {
        test('应该设置主音量', () => {
            AudioEngine.setMasterVolume(0.5);
            
            expect(AudioEngine._master.gain.value).toBe(0.5);
        });
        
        test('应该切换静音', () => {
            AudioEngine.setMasterVolume(0.0);
            
            expect(AudioEngine._master.gain.value).toBe(0.0);
        });
    });
});
```

### Room 模块测试

```javascript
describe('Room', () => {
    beforeEach(() => {
        Room.init();
    });
    
    describe('火焰系统', () => {
        test('应该点燃火焰', () => {
            Room.stokeFire();
            
            expect($SM.get('game.room.fire')).toBeGreaterThan(0);
        });
        
        test('火焰应该随时间冷却', () => {
            $SM.set('game.room.fire', 100);
            
            // 模拟时间流逝
            jest.advanceTimersByTime(5 * 60 * 1000);
            
            expect($SM.get('game.room.fire')).toBeLessThan(100);
        });
    });
    
    describe('建造系统', () => {
        test('应该建造陷阱', () => {
            $SM.set('stores.wood', 100);
            
            Room.build('trap');
            
            expect($SM.get('game.buildings.trap')).toBeGreaterThan(0);
        });
        
        test('应该检查资源是否足够', () => {
            $SM.set('stores.wood', 0);
            
            expect(Room.canBuild('trap')).toBe(false);
        });
    });
});
```

### Outside 模块测试

```javascript
describe('Outside', () => {
    beforeEach(() => {
        Outside.init();
    });
    
    describe('资源收集', () => {
        test('应该收集木材', () => {
            Outside.gatherWood();
            
            expect($SM.get('stores.wood')).toBeGreaterThan(0);
        });
    });
    
    describe('工人系统', () => {
        test('应该分配工人', () => {
            $SM.set('game.population', 10);
            
            Outside.assignWorker('woodcutter', 5);
            
            expect($SM.get('game.workers.woodcutter')).toBe(5);
        });
    });
});
```

---

## 边界条件测试

```javascript
describe('Boundary Conditions', () => {
    describe('资源限制', () => {
        test('不应该超过最大存储限制', () => {
            $SM.set('stores.wood', Engine.MAX_STORE);
            $SM.add('stores.wood', 100);
            
            expect($SM.get('stores.wood')).toBe(Engine.MAX_STORE);
        });
        
        test('不应该低于零', () => {
            $SM.set('stores.wood', 10);
            $SM.add('stores.wood', -20);
            
            expect($SM.get('stores.wood')).toBe(0);
        });
    });
    
    describe('数值范围', () => {
        test('应该处理 NaN 值', () => {
            $SM.set('stores.wood', NaN);
            
            expect($SM.get('stores.wood', true)).toBe(0);
        });
        
        test('应该处理 Infinity 值', () => {
            $SM.set('stores.wood', Infinity);
            
            expect($SM.get('stores.wood')).toBe(Engine.MAX_STORE);
        });
    });
});
```

---

## 错误场景测试

```javascript
describe('Error Scenarios', () => {
    describe('存档错误', () => {
        test('应该处理损坏的存档', () => {
            localStorage.gameState = 'corrupted data';
            
            expect(() => Engine.loadGame()).not.toThrow();
            expect(State).toBeDefined();
        });
        
        test('应该处理过大的存档', () => {
            const largeData = { data: 'x'.repeat(10 * 1024 * 1024) };
            localStorage.gameState = JSON.stringify(largeData);
            
            expect(() => Engine.loadGame()).not.toThrow();
        });
    });
    
    describe('资源错误', () => {
        test('应该处理无效的资源 ID', () => {
            expect(() => Resources.getName('invalid')).not.toThrow();
            expect(Resources.getName('invalid')).toBe('invalid');
        });
    });
});
```

---

## 覆盖率目标

| 模块 | 当前覆盖率 | 目标覆盖率 |
|------|-----------|-----------|
| Resources | 80% | 90% |
| StateManager | 40% | 70% |
| Engine | 0% | 60% |
| Events | 0% | 60% |
| Audio | 0% | 50% |
| Room | 0% | 60% |
| Outside | 0% | 60% |
| World | 0% | 50% |
| **总体** | **~20%** | **60%+** |

---

## 实施步骤

### 第一阶段：核心模块（3-4天）
1. 为 Engine 编写测试
2. 为 StateManager 补充测试
3. 为 Events 编写测试

### 第二阶段：游戏模块（3-4天）
1. 为 Room 编写测试
2. 为 Outside 编写测试
3. 为 World 编写测试

### 第三阶段：辅助模块（2-3天）
1. 为 Audio 编写测试
2. 为 Notifications 编写测试
3. 为其他模块编写测试

### 第四阶段：边界和错误（2-3天）
1. 编写边界条件测试
2. 编写错误场景测试
3. 集成测试

---

## 测试工具配置

### Jest 配置

```javascript
// jest.config.js
module.exports = {
    testEnvironment: 'jsdom',
    setupFilesAfterEnv: ['<rootDir>/tests/setup.js'],
    testMatch: ['**/tests/**/*.test.js'],
    collectCoverageFrom: [
        'script/**/*.js',
        '!script/events/**',
        '!**/node_modules/**'
    ],
    coverageThreshold: {
        global: {
            branches: 60,
            functions: 60,
            lines: 60,
            statements: 60
        }
    }
};
```

---

## 预期效果

### 代码质量
- ✅ 更高的代码覆盖率
- ✅ 更少的 bug
- ✅ 更好的代码质量

### 开发效率
- ✅ 更快的回归测试
- ✅ 更安全的重构
- ✅ 更快的开发速度

### 信心提升
- ✅ 对代码更有信心
- ✅ 更容易发现 bug
- ✅ 更好的文档

---

## 注意事项

1. **测试独立性**: 每个测试应该独立运行
2. **测试可读性**: 测试应该清晰易懂
3. **测试维护**: 测试应该易于维护
4. **性能考虑**: 测试应该快速运行

---

## 完成标准

- [ ] 所有核心模块有测试
- [ ] 覆盖率达到 60%+
- [ ] 所有测试通过
- [ ] 边界条件已测试
- [ ] 错误场景已测试
- [ ] 集成测试已编写
- [ ] CI/CD 集成测试
- [ ] 测试文档完善

---

*创建日期: 2026-03-28*
