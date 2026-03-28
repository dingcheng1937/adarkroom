# T-201: 建筑配方系统

**阶段**: Phase 2 - 建筑与制作
**优先级**: P0
**预计时间**: 3小时
**依赖**: T-104

---

## 任务描述

修改 `room.js` 中的 `Craftables` 对象，实现新的建筑配方系统。

---

## 实现步骤

### Step 1: 定义新的建筑配方

修改 `script/room.js`，替换 `Craftables` 对象：

```javascript
Craftables: {
    // === 基础设施 ===
    'fire': {
        name: _('篝火'),
        button: null,
        maximum: 1,
        type: 'building',
        cost: function() {
            return { 'wood': 5 };
        },
        availableMsg: _('海滩上有一些干燥的木头'),
        buildMsg: _('火焰升起来了，温暖了你的身体'),
        audio: AudioLibrary.BUILD_FIRE
    },

    'shelter': {
        name: _('遮蔽所'),
        button: null,
        maximum: 1,
        type: 'building',
        cost: function() {
            return { 'wood': 20, 'palm_leaf': 10 };
        },
        availableMsg: _('需要找个地方避风'),
        buildMsg: _('遮蔽所建好了，可以休息了'),
        audio: AudioLibrary.BUILD_HUT
    },

    'trap': {
        name: _('陷阱'),
        button: null,
        maximum: 10,
        type: 'building',
        cost: function() {
            var n = $SM.get('game.buildings["trap"]', true);
            return { 'wood': 10 + n * 5, 'rope': 2 };
        },
        availableMsg: _('可以设陷阱捕获小动物'),
        buildMsg: _('陷阱设好了'),
        audio: AudioLibrary.BUILD_TRAP
    },

    // === 资源建筑 ===
    'water_collector': {
        name: _('水收集器'),
        button: null,
        maximum: 5,
        type: 'building',
        cost: function() {
            var n = $SM.get('game.buildings["water_collector"]', true);
            return { 'palm_leaf': 15 + n * 5, 'rope': 3 };
        },
        availableMsg: _('需要收集雨水'),
        buildMsg: _('水收集器开始工作了'),
        audio: AudioLibrary.BUILD_WORKSHOP
    },

    'storage': {
        name: _('储藏室'),
        button: null,
        maximum: 1,
        type: 'building',
        cost: function() {
            return { 'wood': 50, 'stone': 20 };
        },
        availableMsg: _('需要更多存储空间'),
        buildMsg: _('储藏室建好了'),
        audio: AudioLibrary.BUILD_HUT
    },

    // === 村落建筑 ===
    'hut': {
        name: _('小屋'),
        button: null,
        maximum: 20,
        type: 'building',
        cost: function() {
            var n = $SM.get('game.buildings["hut"]', true);
            return { 'wood': 100 + n * 50, 'palm_leaf': 30 + n * 15 };
        },
        availableMsg: _('需要更多住所'),
        buildMsg: _('一间新的小屋建好了'),
        audio: AudioLibrary.BUILD_HUT
    },

    'fishing_hut': {
        name: _('钓鱼棚'),
        button: null,
        maximum: 1,
        type: 'building',
        cost: function() {
            return { 'wood': 50, 'rope': 10 };
        },
        availableMsg: _('可以建个钓鱼的地方'),
        buildMsg: _('钓鱼棚建好了'),
        audio: AudioLibrary.BUILD_WORKSHOP
    },

    'dock': {
        name: _('码头'),
        button: null,
        maximum: 1,
        type: 'building',
        cost: function() {
            return { 'wood': 150, 'rope': 50, 'stone': 30 };
        },
        availableMsg: _('需要深入探索海域'),
        buildMsg: _('码头建好了，可以建造木筏了'),
        audio: AudioLibrary.BUILD_WORKSHOP
    },

    // === 高级建筑 ===
    'workshop': {
        name: _('工坊'),
        button: null,
        maximum: 1,
        type: 'building',
        cost: function() {
            return { 'wood': 80, 'stone': 40, 'rope': 10 };
        },
        availableMsg: _('需要更好的工具'),
        buildMsg: _('工坊开始运作了'),
        audio: AudioLibrary.BUILD_WORKSHOP
    },

    'lookout': {
        name: _('瞭望塔'),
        button: null,
        maximum: 1,
        type: 'building',
        cost: function() {
            return { 'wood': 80, 'rope': 20, 'stone': 30 };
        },
        availableMsg: _('需要观察更远的地方'),
        buildMsg: _('瞭望塔建好了，视野更广了'),
        audio: AudioLibrary.BUILD_WORKSHOP
    },

    'raft': {
        name: _('木筏'),
        button: null,
        maximum: 1,
        type: 'building',
        cost: function() {
            return { 'wood': 100, 'rope': 30 };
        },
        availableMsg: _('可以尝试造个木筏'),
        buildMsg: _('木筏造好了，可以探索近海'),
        audio: AudioLibrary.BUILD_SHIP
    }
}
```

### Step 2: 添加建筑解锁条件

```javascript
// 建筑依赖关系
BuildingDependencies: {
    'shelter': { requires: ['fire'], minState: { 'stores.wood': 20 } },
    'storage': { requires: ['shelter'], minState: { 'stores.wood': 50 } },
    'hut': { requires: ['storage'] },
    'fishing_hut': { requires: ['shelter'] },
    'workshop': { requires: ['storage'] },
    'dock': { requires: ['fishing_hut', 'lookout'] },
    'raft': { requires: ['dock'] }
}
```

### Step 3: 添加递增成本验证

```javascript
validateCost: function(building) {
    var craftable = Room.Craftables[building];
    var currentCount = $SM.get('game.buildings["' + building + '"]', true);
    var cost = craftable.cost();

    // 确保成本随数量递增
    if (craftable.maximum > 1) {
        var prevCost = craftable.cost.call({ count: currentCount - 1 });
        for (var resource in cost) {
            expect(cost[resource]).toBeGreaterThanOrEqual(prevCost[resource]);
        }
    }

    return true;
}
```

---

## 验证方案

### 单元测试

```javascript
// tests/building_recipes.test.js
describe('Building Recipes', () => {
  test('each building has required properties', () => {
    for (const id in Room.Craftables) {
      const building = Room.Craftables[id];
      expect(building.name).toBeDefined();
      expect(building.cost).toBeDefined();
      expect(typeof building.cost).toBe('function');
      expect(building.maximum).toBeGreaterThan(0);
    }
  });

  test('costs are valid resources', () => {
    for (const id in Room.Craftables) {
      const cost = Room.Craftables[id].cost();
      for (const resource in cost) {
        expect(Resources.NAMES[resource]).toBeDefined();
        expect(cost[resource]).toBeGreaterThan(0);
      }
    }
  });

  test('incremental costs work correctly', () => {
    localStorage.clear();

    // 测试小屋的递增成本
    $SM.set('game.buildings["hut"]', 0);
    var cost0 = Room.Craftables.hut.cost();
    expect(cost0.wood).toBe(100);

    $SM.set('game.buildings["hut"]', 1);
    var cost1 = Room.Craftables.hut.cost();
    expect(cost1.wood).toBe(150); // 100 + 50

    $SM.set('game.buildings["hut"]', 2);
    var cost2 = Room.Craftables.hut.cost();
    expect(cost2.wood).toBe(200); // 100 + 100
  });

  test('maximum limits work', () => {
    localStorage.clear();

    // 测试唯一建筑
    $SM.set('game.buildings["shelter"]', 1);
    expect(Room.Craftables.shelter.maximum).toBe(1);

    // 测试有限建筑
    expect(Room.Craftables.trap.maximum).toBe(10);
  });
});
```

### 人工验证清单

- [ ] 初始可建造篝火（成本5木材）
- [ ] 建造篝火后解锁遮蔽所
- [ ] 建筑成本正确显示
- [ ] 建造后资源正确扣除
- [ ] 递增成本正常工作
- [ ] 建筑上限正常限制

---

## 完成标准

- `Craftables` 对象已完全重写
- 所有建筑配方正确
- 成本递增逻辑正确
- 建筑依赖关系正确
- 游戏内建造系统正常工作

---

## 输出产物

- `script/room.js` (已修改)
- `tests/building_recipes.test.js`
