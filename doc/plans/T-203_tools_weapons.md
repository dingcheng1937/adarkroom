# T-203: 工具与武器

**阶段**: Phase 2 - 建筑与制作
**优先级**: P1
**预计时间**: 2小时
**依赖**: T-202

---

## 任务描述

修改 `world.js` 中的 `Weapons` 对象，并添加工具系统。

---

## 实现步骤

### Step 1: 定义武器系统

修改 `script/world.js` 中的 `Weapons` 对象：

```javascript
Weapons: {
    // === 基础武器 ===
    'fists': {
        name: _('拳头'),
        damage: 1,
        cooldown: 2,
        cost: null
    },

    'stone': {
        name: _('石块'),
        damage: 1,
        cooldown: 2,
        cost: null,
        useCost: null
    },

    'spear': {
        name: _('石矛'),
        damage: 2,
        cooldown: 2,
        cost: { 'wood': 3, 'stone': 1 }
    },

    // === 中级武器 ===
    'machete': {
        name: _('砍刀'),
        damage: 3,
        cooldown: 2,
        cost: { 'iron': 3, 'wood': 1 }
    },

    'bow': {
        name: _('弓箭'),
        damage: 3,
        cooldown: 1,
        cost: { 'wood': 4, 'rope': 2 },
        useCost: null
    },

    // === 高级武器 ===
    'crossbow': {
        name: _('弩'),
        damage: 5,
        cooldown: 1,
        cost: { 'wood': 6, 'iron': 3, 'rope': 3 }
    },

    'flare_gun': {
        name: _('信号枪'),
        damage: 6,
        cooldown: 1,
        cost: { 'salvage': 10, 'gold': 20 },
        useCost: { 'flare': 1 }  // 需要弹药
    }
}
```

### Step 2: 定义工具系统

在 `script/room.js` 中添加 `Tools` 对象：

```javascript
Tools: {
    // === 采集工具 ===
    'stone_axe': {
        name: _('石斧'),
        type: 'gathering',
        bonus: { 'wood': 0.5 },  // +50% 木材采集
        durability: 50,
        cost: { 'stone': 2, 'wood': 1, 'rope': 1 }
    },

    'stone_pick': {
        name: _('石镐'),
        type: 'mining',
        bonus: { 'stone': 0.5, 'iron': 0.3 },
        durability: 40,
        cost: { 'stone': 3, 'wood': 2, 'rope': 1 }
    },

    'fishing_spear': {
        name: _('鱼叉'),
        type: 'fishing',
        bonus: { 'fish': 1.0 },  // +100% 捕鱼
        durability: 30,
        cost: { 'wood': 3, 'stone': 1, 'rope': 1 }
    },

    // === 探索工具 ===
    'compass': {
        name: _('指南针'),
        type: 'navigation',
        bonus: { 'vision': 1 },  // +1 视野
        durability: null,  // 永久
        cost: { 'iron': 2, 'gold': 5 }
    },

    'torch': {
        name: _('火把'),
        type: 'light',
        bonus: { 'vision': 1, 'warmth': 1 },
        durability: 20,
        cost: { 'wood': 2, 'cloth': 1 }
    },

    // === 生存工具 ===
    'water_skin': {
        name: _('水袋'),
        type: 'survival',
        bonus: { 'water': 10 },  // +10 携带水量
        durability: 30,
        cost: { 'cloth': 3, 'rope': 1 }
    },

    'backpack': {
        name: _('背包'),
        type: 'storage',
        bonus: { 'capacity': 5 },  // +5 物品栏
        durability: null,
        cost: { 'cloth': 5, 'rope': 3 }
    }
}
```

### Step 3: 实现工具效果

```javascript
// 在 state_manager.js 中添加工具效果计算
applyToolBonuses: function() {
    var bonuses = {};
    var equipped = $SM.get('equipped.tools', true);

    for (var toolId in equipped) {
        if (equipped[toolId] > 0) {
            var tool = Room.Tools[toolId];
            for (var resource in tool.bonus) {
                bonuses[resource] = (bonuses[resource] || 0) + tool.bonus[resource];
            }
        }
    }

    return bonuses;
}

// 在采集时应用加成
gatherResource: function(resource, baseAmount) {
    var bonuses = $SM.applyToolBonuses();
    var bonus = bonuses[resource] || 0;
    var finalAmount = baseAmount * (1 + bonus);

    // 消耗工具耐久
    $SM.durabilityLoss('tools', resource);

    return finalAmount;
}
```

### Step 4: 添加武器制作

在 `Room.Craftables` 中添加可制作的武器：

```javascript
'spear': {
    name: _('石矛'),
    type: 'weapon',
    maximum: 1,
    cost: function() {
        return { 'wood': 3, 'stone': 1 };
    },
    damage: 2,
    buildMsg: _('石矛制作完成'),
    audio: AudioLibrary.CRAFT_WEAPON
},

'bow': {
    name: _('弓箭'),
    type: 'weapon',
    maximum: 1,
    cost: function() {
        return { 'wood': 4, 'rope': 2 };
    },
    damage: 3,
    buildMsg: _('弓箭制作完成'),
    audio: AudioLibrary.CRAFT_WEAPON
}
```

---

## 验证方案

### 单元测试

```javascript
// tests/tools_weapons.test.js
describe('Tools and Weapons', () => {
  test('weapons have valid damage values', () => {
    for (const id in World.Weapons) {
      const weapon = World.Weapons[id];
      expect(weapon.damage).toBeGreaterThan(0);
      expect(weapon.cooldown).toBeGreaterThan(0);
    }
  });

  test('tools have valid bonus values', () => {
    for (const id in Room.Tools) {
      const tool = Room.Tools[id];
      expect(Object.keys(tool.bonus).length).toBeGreaterThan(0);

      for (const resource in tool.bonus) {
        expect(tool.bonus[resource]).toBeGreaterThan(0);
      }
    }
  });

  test('weapon costs use valid resources', () => {
    for (const id in World.Weapons) {
      const weapon = World.Weapons[id];
      if (weapon.cost) {
        for (const resource in weapon.cost) {
          expect(Resources.NAMES[resource]).toBeDefined();
        }
      }
    }
  });

  test('tool bonuses apply correctly', () => {
    localStorage.clear();
    $SM.set('equipped.tools.stone_axe', 1);

    const baseAmount = 10;
    const finalAmount = $SM.gatherResource('wood', baseAmount);

    // 石斧给 +50% 木材
    expect(finalAmount).toBeCloseTo(15, 0);
  });

  test('weapon cooldown affects attack speed', () => {
    // 模拟战斗
    const weapon = World.Weapons.bow;
    expect(weapon.cooldown).toBe(1); // 弓箭冷却短

    const fists = World.Weapons.fists;
    expect(fists.cooldown).toBe(2); // 拳头冷却长
  });
});
```

### 人工验证清单

- [ ] 制作石矛后可在探索中装备
- [ ] 武器伤害正确影响战斗
- [ ] 武器冷却正确影响攻击速度
- [ ] 装备石斧后木材采集增加
- [ ] 工具耐久消耗正常
- [ ] 耐久耗尽后工具效果消失

---

## 完成标准

- `Weapons` 对象已更新
- `Tools` 对象已定义
- 工具效果系统实现
- 武器制作配方添加
- 所有功能正常工作

---

## 输出产物

- `script/world.js` (已修改)
- `script/room.js` (已修改)
- `script/state_manager.js` (已修改)
- `tests/tools_weapons.test.js`
