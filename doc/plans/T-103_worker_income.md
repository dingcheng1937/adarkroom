# T-103: 工人产出系统

**阶段**: Phase 1 - 核心资源系统
**优先级**: P0
**预计时间**: 2小时
**依赖**: T-102

---

## 任务描述

修改 `outside.js` 中的 `_INCOME` 对象，实现新的工人产出系统。

---

## 实现步骤

### Step 1: 定义新的工人产出

修改 `script/outside.js`，替换 `_INCOME` 对象：

```javascript
_OUTCOME: {
    // 基础工人
    'gatherer': {
        name: _('采集者'),
        delay: 10,
        stores: {
            'wood': 1,
            'palm_leaf': 0.5
        }
    },
    'fisher': {
        name: _('渔民'),
        delay: 10,
        stores: {
            'fish': 1
        }
    },
    'hunter': {
        name: _('猎人'),
        delay: 10,
        stores: {
            'fish': 0.5,
            'shell': 0.3
        }
    },

    // 中级工人
    'rope_maker': {
        name: _('制绳工'),
        delay: 15,
        stores: {
            'palm_leaf': -2,  // 消耗
            'rope': 1         // 产出
        }
    },
    'herbalist': {
        name: _('采药人'),
        delay: 20,
        stores: {
            'medicine': 0.5
        }
    },

    // 高级工人
    'miner': {
        name: _('矿工'),
        delay: 15,
        stores: {
            'stone': 1,
            'iron': 0.2
        }
    },
    'sailor': {
        name: _('水手'),
        delay: 12,
        stores: {
            'fish': 1,
            'shell': 0.5,
            'salvage': 0.1
        }
    },

    // 特殊工人
    'craftsman': {
        name: _('工匠'),
        delay: 20,
        stores: {
            'wood': -1,
            'stone': -1,
            'tool': 0.1  // 需要后续定义
        }
    }
},
```

### Step 2: 更新建筑-工人映射

修改 `checkWorker` 函数中的映射：

```javascript
// 建筑解锁的工人类型
var jobMap = {
    'hut': ['gatherer', 'fisher'],
    'lodge': ['hunter'],
    'tannery': ['rope_maker'],
    'smokehouse': ['herbalist'],
    'iron mine': ['miner'],
    'dock': ['sailor'],
    'workshop': ['craftsman']
};
```

### Step 3: 添加工人上限逻辑

```javascript
getMaxWorkers: function(job) {
    var limits = {
        'gatherer': $SM.get('game.buildings["hut"]', true) * 2,
        'fisher': $SM.get('game.buildings["dock"]', true) * 2,
        'hunter': $SM.get('game.buildings["lodge"]', true) * 2,
        'miner': $SM.get('game.buildings["iron mine"]', true) * 3,
        'sailor': $SM.get('game.buildings["dock"]', true) * 1,
        // ...
    };
    return limits[job] || 0;
}
```

---

## 验证方案

### 单元测试

```javascript
// tests/worker_income.test.js
describe('Worker Income System', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('each worker has valid delay and stores', () => {
    for (const job in Outside._INCOME) {
      const worker = Outside._INCOME[job];
      expect(worker.delay).toBeGreaterThan(0);
      expect(typeof worker.stores).toBe('object');
      expect(Object.keys(worker.stores).length).toBeGreaterThan(0);
    }
  });

  test('negative stores are consumption', () => {
    for (const job in Outside._INCOME) {
      const stores = Outside._INCOME[job].stores;
      for (const resource in stores) {
        // 负数应该是合理的消耗
        if (stores[resource] < 0) {
          expect(stores[resource]).toBeGreaterThanOrEqual(-10);
        }
      }
    }
  });

  test('jobMap maps buildings to valid workers', () => {
    const validWorkers = Object.keys(Outside._INCOME);
    for (const building in jobMap) {
      jobMap[building].forEach(worker => {
        expect(validWorkers).toContain(worker);
      });
    }
  });

  test('worker income calculation is correct', () => {
    // 模拟状态
    $SM.set('income.gatherer', { delay: 10, timeLeft: 10, stores: { wood: 1 } });

    // 模拟 10 秒后
    for (let i = 0; i < 10; i++) {
      $SM.collectIncome();
    }

    expect($SM.get('stores.wood')).toBe(1);
  });
});
```

### 人工验证清单

- [ ] 在游戏中建造小屋后可分配采集者
- [ ] 采集者正常产出木材和棕榈叶
- [ ] 建造钓鱼棚后可分配渔民
- [ ] 渔民正常产出鱼
- [ ] 工人数量受建筑数量限制
- [ ] 资源显示正确显示收入速率

---

## 完成标准

- 新的 `_INCOME` 对象已定义
- 所有工人产出逻辑正确
- 建筑-工人映射正确
- 工人上限逻辑正确
- 游戏内工人分配正常工作

---

## 输出产物

- `script/outside.js` (已修改)
- `tests/worker_income.test.js`
