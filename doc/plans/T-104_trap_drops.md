# T-104: 陷阱掉落系统

**阶段**: Phase 1 - 核心资源系统
**优先级**: P0
**预计时间**: 1小时
**依赖**: T-103

---

## 任务描述

修改 `outside.js` 中的 `TrapDrops` 数组，定义陷阱可能获得的资源。

---

## 实现步骤

### Step 1: 定义新的掉落表

修改 `script/outside.js`，替换 `TrapDrops`：

```javascript
TrapDrops: [
    // 常见掉落 (50%)
    { rollUnder: 0.50, name: 'shell', message: _('一些贝壳') },

    // 较常见掉落 (25%)
    { rollUnder: 0.75, name: 'fish', message: _('几条鱼') },

    // 少见掉落 (10%)
    { rollUnder: 0.85, name: 'rope', message: _('一截绳索') },

    // 稀有掉落 (5%)
    { rollUnder: 0.90, name: 'salvage', message: _('漂流物') },

    // 很稀有掉落 (5%)
    { rollUnder: 0.95, name: 'medicine', message: _('草药') },

    // 极稀有掉落 (5%)
    { rollUnder: 1.00, name: 'gold', message: _('金币') }
]
```

### Step 2: 添加陷阱类型系统

```javascript
// 不同陷阱类型的掉落表
TrapTypes: {
    'basic': {
        name: _('简易陷阱'),
        drops: [
            { rollUnder: 0.60, name: 'shell', message: _('一些贝壳') },
            { rollUnder: 0.85, name: 'fish', message: _('几条鱼') },
            { rollUnder: 0.95, name: 'rope', message: _('一截绳索') },
            { rollUnder: 1.00, name: 'salvage', message: _('漂流物') }
        ]
    },
    'advanced': {
        name: _('高级陷阱'),
        drops: [
            { rollUnder: 0.40, name: 'fish', message: _('很多鱼') },
            { rollUnder: 0.70, name: 'shell', message: _('大量贝壳') },
            { rollUnder: 0.85, name: 'salvage', message: _('漂流物') },
            { rollUnder: 0.95, name: 'gold', message: _('金币') },
            { rollUnder: 1.00, name: 'gem', message: _('宝石') }
        ]
    }
}
```

### Step 3: 修改陷阱检查逻辑

```javascript
checkTraps: function() {
    var drops = {};
    var numTraps = $SM.get('game.buildings["trap"]', true);
    var trapType = $SM.get('features.traps.type', true) || 'basic';

    var dropTable = Outside.TrapTypes[trapType].drops;

    for (var i = 0; i < numTraps; i++) {
        var roll = Math.random();
        for (var j = 0; j < dropTable.length; j++) {
            if (roll < dropTable[j].rollUnder) {
                var drop = dropTable[j];
                $SM.add('stores["' + drop.name + '"]', 1);
                drops[drop.name] = (drops[drop.name] || 0) + 1;
                Notifications.notify(Outside, _(drop.message));
                break;
            }
        }
    }

    return drops;
}
```

---

## 验证方案

### 单元测试

```javascript
// tests/trap_drops.test.js
describe('Trap Drops System', () => {
  test('drop probabilities sum to 1.0', () => {
    var maxRoll = 0;
    Outside.TrapDrops.forEach(drop => {
      expect(drop.rollUnder).toBeGreaterThan(maxRoll);
      maxRoll = drop.rollUnder;
    });
    expect(maxRoll).toBe(1.0);
  });

  test('all drop names are valid resources', () => {
    Outside.TrapDrops.forEach(drop => {
      expect(Resources.NAMES[drop.name]).toBeDefined();
    });
  });

  test('drop distribution follows probability', () => {
    const iterations = 10000;
    const counts = {};

    for (let i = 0; i < iterations; i++) {
      const roll = Math.random();
      for (const drop of Outside.TrapDrops) {
        if (roll < drop.rollUnder) {
          counts[drop.name] = (counts[drop.name] || 0) + 1;
          break;
        }
      }
    }

    // 验证第一个掉落项的概率接近 50%
    const firstDrop = Outside.TrapDrops[0];
    const expectedCount = iterations * firstDrop.rollUnder;
    const actualCount = counts[firstDrop.name];
    const tolerance = 0.05; // 5% 容差

    expect(Math.abs(actualCount - expectedCount) / iterations).toBeLessThan(tolerance);
  });

  test('each trap produces exactly one drop', () => {
    localStorage.clear();
    $SM.set('game.buildings["trap"]', 5);

    const drops = Outside.checkTraps();
    const totalDrops = Object.values(drops).reduce((a, b) => a + b, 0);
    expect(totalDrops).toBe(5);
  });
});
```

### 人工验证清单

- [ ] 建造陷阱后可检查陷阱
- [ ] 检查陷阱获得随机资源
- [ ] 掉落消息正确显示
- [ ] 多个陷阱时每个都有掉落
- [ ] 掉落概率感觉合理

---

## 完成标准

- `TrapDrops` 数组已更新
- 掉落概率总和为 1.0
- 所有掉落资源有效
- 游戏内陷阱系统正常工作

---

## 输出产物

- `script/outside.js` (已修改)
- `tests/trap_drops.test.js`
