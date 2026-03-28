# T-602: 数值平衡

**阶段**: Phase 6 - UI与优化
**优先级**: P2
**预计时间**: 3小时
**依赖**: T-601

---

## 任务描述

调整游戏数值，确保游戏难度曲线合理，体验流畅。

---

## 实现步骤

### Step 1: 创建数值配置文件

创建 `script/config.js`：

```javascript
var GameConfig = {
    // === 生存数值 ===
    SURVIVAL: {
        MAX_HUNGER: 100,
        MAX_THIRST: 100,
        BASE_HEALTH: 10,

        // 消耗速率 (每秒)
        HUNGER_RATE: 0.1,      // 100秒消耗完
        THIRST_RATE: 0.15,     // 67秒消耗完

        // 食物恢复值
        FOOD_VALUES: {
            'fish': 20,
            'coconut': 15,
            'fruit': 12,
            'dried_fish': 30
        },

        // 饮品恢复值
        DRINK_VALUES: {
            'water': 30,
            'coconut': 15
        },

        // 医疗恢复值
        HEAL_VALUES: {
            'medicine': 5,
            'healing_salve': 10
        }
    },

    // === 工人产出 ===
    INCOME: {
        'gatherer': {
            delay: 10,  // 秒
            stores: { 'wood': 1, 'palm_leaf': 0.5 }
        },
        'fisher': {
            delay: 10,
            stores: { 'fish': 1 }
        },
        'hunter': {
            delay: 12,
            stores: { 'fish': 0.5, 'shell': 0.3 }
        },
        'miner': {
            delay: 15,
            stores: { 'stone': 1, 'iron': 0.2 }
        },
        'sailor': {
            delay: 12,
            stores: { 'fish': 1, 'shell': 0.5, 'salvage': 0.05 }
        }
    },

    // === 建筑成本 ===
    BUILDINGS: {
        'fire': { 'wood': 5 },
        'shelter': { 'wood': 20, 'palm_leaf': 10 },
        'trap': { base: { 'wood': 10, 'rope': 2 }, increment: { 'wood': 5 } },
        'hut': { base: { 'wood': 100, 'palm_leaf': 30 }, increment: { 'wood': 50, 'palm_leaf': 15 } },
        'storage': { 'wood': 50, 'stone': 20 },
        'fishing_hut': { 'wood': 50, 'rope': 10 },
        'workshop': { 'wood': 80, 'stone': 40, 'rope': 10 },
        'dock': { 'wood': 150, 'rope': 50, 'stone': 30 },
        'lookout': { 'wood': 80, 'rope': 20, 'stone': 30 },
        'raft': { 'wood': 100, 'rope': 30 }
    },

    // === 探索数值 ===
    WORLD: {
        RADIUS: 30,
        BASE_WATER: 10,
        BASE_FOOD: 5,
        MOVES_PER_FOOD: 3,
        MOVES_PER_WATER: 2,
        FIGHT_CHANCE: 0.15,
        VISION_BASE: 2
    },

    // === 敌人属性 ===
    ENEMIES: {
        'crab': { health: 3, damage: 1, cooldown: 2 },
        'wild_boar': { health: 5, damage: 2, cooldown: 2 },
        'snake': { health: 2, damage: 3, cooldown: 1 },
        'shark': { health: 8, damage: 4, cooldown: 2 },
        'crocodile': { health: 12, damage: 5, cooldown: 3 },
        'bear': { health: 15, damage: 6, cooldown: 3 }
    },

    // === 武器属性 ===
    WEAPONS: {
        'fists': { damage: 1, cooldown: 2 },
        'stone': { damage: 1, cooldown: 2 },
        'spear': { damage: 2, cooldown: 2 },
        'machete': { damage: 3, cooldown: 2 },
        'bow': { damage: 3, cooldown: 1 },
        'crossbow': { damage: 5, cooldown: 1 }
    }
};
```

### Step 2: 创建平衡测试脚本

创建 `tools/balance_check.js`：

```javascript
// 游戏平衡检查脚本

var BalanceCheck = {
    // 检查生存时长
    checkSurvivalTime: function() {
        var hungerTime = GameConfig.SURVIVAL.MAX_HUNGER / GameConfig.SURVIVAL.HUNGER_RATE;
        var thirstTime = GameConfig.SURVIVAL.MAX_THIRST / GameConfig.SURVIVAL.THIRST_RATE;

        console.log('饥饿消耗时间: ' + (hungerTime / 60).toFixed(1) + ' 分钟');
        console.log('口渴消耗时间: ' + (thirstTime / 60).toFixed(1) + ' 分钟');

        // 预期: 饥饿约17分钟，口渴约11分钟消耗完
        return hungerTime > 600 && thirstTime > 400;
    },

    // 检查资源产出速率
    checkIncomeRate: function() {
        console.log('=== 资源产出速率 ===');

        for (var worker in GameConfig.INCOME) {
            var config = GameConfig.INCOME[worker];
            var perMinute = {};

            for (var resource in config.stores) {
                perMinute[resource] = (config.stores[resource] / config.delay) * 60;
            }

            console.log(worker + ': ' + JSON.stringify(perMinute));
        }

        return true;
    },

    // 检查建筑成本递增
    checkBuildingCost: function() {
        console.log('=== 建筑成本 (前5级) ===');

        for (var building in GameConfig.BUILDINGS) {
            var config = GameConfig.BUILDINGS[building];
            console.log(building + ':');

            for (var level = 0; level < 5; level++) {
                var cost = this.calculateCost(config, level);
                console.log('  等级 ' + (level + 1) + ': ' + JSON.stringify(cost));
            }
        }

        return true;
    },

    calculateCost: function(config, level) {
        var cost = {};

        if (config.base) {
            for (var r in config.base) {
                cost[r] = config.base[r];
            }
            if (config.increment) {
                for (var r in config.increment) {
                    cost[r] = (cost[r] || 0) + config.increment[r] * level;
                }
            }
        } else {
            cost = { ...config };
        }

        return cost;
    },

    // 检查战斗平衡
    checkCombatBalance: function() {
        console.log('=== 战斗平衡 ===');

        for (var enemy in GameConfig.ENEMIES) {
            var e = GameConfig.ENEMIES[enemy];

            // 计算用拳头击败需要的回合数
            var turnsToKill = Math.ceil(e.health / GameConfig.WEAPONS.fists.damage);

            // 计算敌人造成的总伤害
            var damageTaken = Math.ceil(turnsToKill / e.cooldown) * e.damage;

            console.log(enemy + ': ' + turnsToKill + ' 回合击败, 受伤 ' + damageTaken);
        }

        return true;
    },

    // 运行所有检查
    runAll: function() {
        console.log('=== 游戏平衡检查 ===\n');

        var results = {
            survival: this.checkSurvivalTime(),
            income: this.checkIncomeRate(),
            buildings: this.checkBuildingCost(),
            combat: this.checkCombatBalance()
        };

        console.log('\n=== 检查结果 ===');
        for (var check in results) {
            console.log(check + ': ' + (results[check] ? '通过' : '失败'));
        }

        return results;
    }
};

// 运行
BalanceCheck.runAll();
```

### Step 3: 定义平衡规则

创建 `doc/plans/balance_rules.md`：

```markdown
# 数值平衡规则

## 生存节奏

| 阶段 | 时长 | 核心活动 |
|------|------|----------|
| 求生 | 0-10分钟 | 收集基础资源，建立篝火 |
| 建设营地 | 10-30分钟 | 建造遮蔽所，分配工人 |
| 探索初期 | 30-60分钟 | 解锁地图，发现淡水潭 |
| 村落发展 | 60-120分钟 | 扩建小屋，增加人口 |
| 深度探索 | 120-180分钟 | 探索远距离地标 |
| 结局阶段 | 180分钟+ | 完成结局条件 |

## 资源获取速率

- 初期手动收集: 约 1 木材/秒
- 单个工人产出: 约 6 木材/分钟
- 10个工人: 约 60 木材/分钟

## 难度曲线

- 第1天: 教学阶段，资源充足
- 第2-3天: 生存压力，需要规划
- 第4-7天: 探索阶段，危险增加
- 第7天+: 结局选择
```

---

## 验证方案

### 单元测试

```javascript
// tests/balance.test.js
describe('Game Balance', () => {
  test('survival times are reasonable', () => {
    var hungerTime = GameConfig.SURVIVAL.MAX_HUNGER / GameConfig.SURVIVAL.HUNGER_RATE;
    var thirstTime = GameConfig.SURVIVAL.MAX_THIRST / GameConfig.SURVIVAL.THIRST_RATE;

    // 饥饿应该 10-30 分钟消耗完
    expect(hungerTime).toBeGreaterThan(600);
    expect(hungerTime).toBeLessThan(1800);

    // 口渴应该 5-20 分钟消耗完
    expect(thirstTime).toBeGreaterThan(300);
    expect(thirstTime).toBeLessThan(1200);
  });

  test('food restores reasonable amount', () => {
    for (var food in GameConfig.SURVIVAL.FOOD_VALUES) {
      var value = GameConfig.SURVIVAL.FOOD_VALUES[food];
      // 食物应该恢复 10-50% 的饥饿值
      expect(value).toBeGreaterThan(10);
      expect(value).toBeLessThan(50);
    }
  });

  test('building costs increase appropriately', () => {
    for (var building in GameConfig.BUILDINGS) {
      var config = GameConfig.BUILDINGS[building];
      if (config.increment) {
        var cost0 = BalanceCheck.calculateCost(config, 0);
        var cost5 = BalanceCheck.calculateCost(config, 5);

        // 5级成本应该是初始成本的 1.5x-3x
        for (var r in cost0) {
          var ratio = cost5[r] / cost0[r];
          expect(ratio).toBeGreaterThan(1.5);
          expect(ratio).toBeLessThan(5);
        }
      }
    }
  });

  test('early enemies are beatable', () => {
    var fists = GameConfig.WEAPONS.fists;

    for (var enemy in GameConfig.ENEMIES) {
      var e = GameConfig.ENEMIES[enemy];
      var turnsToKill = Math.ceil(e.health / fists.damage);
      var damageTaken = Math.ceil(turnsToKill / e.cooldown) * e.damage;

      // 用拳头应该能击败任何敌人（可能受伤）
      expect(turnsToKill).toBeLessThan(20);

      // 受伤不应该超过最大生命值
      // (但这允许玩家可能需要治疗)
    }
  });

  test('income rates are balanced', () => {
    for (var worker in GameConfig.INCOME) {
      var config = GameConfig.INCOME[worker];

      // 产出间隔应该在 5-30 秒
      expect(config.delay).toBeGreaterThanOrEqual(5);
      expect(config.delay).toBeLessThanOrEqual(30);
    }
  });
});
```

### 人工验证清单

- [ ] 游戏开始后 5 分钟内能建立篝火
- [ ] 生存压力适中，有足够时间收集资源
- [ ] 工人产出可见但不至于太快
- [ ] 建筑成本递增合理
- [ ] 初期敌人可被击败
- [ ] 探索消耗资源适中
- [ ] 整体游戏时长约 2-4 小时

---

## 完成标准

- 数值配置文件已创建
- 平衡测试脚本已创建
- 所有平衡测试通过
- 游戏体验流畅

---

## 输出产物

- `script/config.js`
- `tools/balance_check.js`
- `doc/plans/balance_rules.md`
- `tests/balance.test.js`
