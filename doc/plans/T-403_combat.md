# T-403: 战斗系统调整

**阶段**: Phase 4 - 探索系统
**优先级**: P1
**预计时间**: 2小时
**依赖**: T-402

---

## 任务描述

调整战斗系统，适配荒岛求生主题的敌人。

---

## 实现步骤

### Step 1: 定义敌人类型

修改 `script/world.js` 或创建 `script/enemies.js`：

```javascript
var Enemies = {
    // === 基础敌人 ===
    'crab': {
        name: _('大螃蟹'),
        health: 3,
        damage: 1,
        cooldown: 2,
        loot: [
            { chance: 0.8, item: 'shell', amount: [1, 3] },
            { chance: 0.3, item: 'fish', amount: [1, 2] }
        ],
        terrain: [World.TILE.BEACH],
        message: _('一只大螃蟹挥舞着钳子')
    },

    'wild_boar': {
        name: _('野猪'),
        health: 5,
        damage: 2,
        cooldown: 2,
        loot: [
            { chance: 0.9, item: 'fish', amount: [2, 4] },
            { chance: 0.4, item: 'rope', amount: [1, 2] }
        ],
        terrain: [World.TILE.JUNGLE],
        message: _('一头野猪冲了出来！')
    },

    'snake': {
        name: _('毒蛇'),
        health: 2,
        damage: 3,
        cooldown: 1,
        loot: [
            { chance: 0.6, item: 'medicine', amount: [1, 2] }
        ],
        terrain: [World.TILE.JUNGLE, World.TILE.SWAMP],
        message: _('一条毒蛇从草丛中窜出！'),
        special: 'poison'
    },

    // === 中级敌人 ===
    'shark': {
        name: _('鲨鱼'),
        health: 8,
        damage: 4,
        cooldown: 2,
        loot: [
            { chance: 0.8, item: 'fish', amount: [5, 10] },
            { chance: 0.2, item: 'gem', amount: [1, 1] }
        ],
        terrain: [World.TILE.WATER, World.TILE.DEEP_WATER],
        message: _('一条鲨鱼在水中游弋！')
    },

    'wildcat': {
        name: _('野猫'),
        health: 6,
        damage: 3,
        cooldown: 1,
        loot: [
            { chance: 0.7, item: 'fish', amount: [2, 3] },
            { chance: 0.3, item: 'charm', amount: [1, 1] }
        ],
        terrain: [World.TILE.JUNGLE, World.TILE.MOUNTAIN],
        message: _('一只野猫盯着你！')
    },

    // === 高级敌人 ===
    'crocodile': {
        name: _('鳄鱼'),
        health: 12,
        damage: 5,
        cooldown: 3,
        loot: [
            { chance: 0.9, item: 'shell', amount: [5, 10] },
            { chance: 0.5, item: 'iron', amount: [1, 3] }
        ],
        terrain: [World.TILE.SWAMP],
        message: _('一条鳄鱼潜伏在水中！')
    },

    'bear': {
        name: _('熊'),
        health: 15,
        damage: 6,
        cooldown: 3,
        loot: [
            { chance: 0.9, item: 'fish', amount: [10, 15] },
            { chance: 0.3, item: 'gem', amount: [1, 2] }
        ],
        terrain: [World.TILE.MOUNTAIN],
        message: _('一头巨大的熊挡住了去路！')
    },

    // === 特殊敌人 ===
    'pirate_ghost': {
        name: _('海盗幽灵'),
        health: 10,
        damage: 4,
        cooldown: 1,
        loot: [
            { chance: 1.0, item: 'gold', amount: [10, 30] },
            { chance: 0.5, item: 'gem', amount: [1, 3] }
        ],
        terrain: [World.TILE.DEEP_WATER],
        message: _('一个幽灵海盗出现了！'),
        special: 'ghost'  // 需要特殊武器
    }
};
```

### Step 2: 调整战斗逻辑

修改 `script/events.js` 中的战斗系统：

```javascript
startFight: function(enemyId) {
    var enemy = Enemies[enemyId];
    if (!enemy) return;

    Events.fightData = {
        enemy: enemy,
        enemyHealth: enemy.health,
        enemyCooldown: enemy.cooldown,
        playerCooldown: 0
    };

    Events.showFightScene();
},

processFightRound: function() {
    var data = Events.fightData;
    var weapon = World.Weapons[$SM.get('equipped.weapon') || 'fists'];

    // 玩家攻击
    if (data.playerCooldown <= 0) {
        var damage = weapon.damage;
        data.enemyHealth -= damage;

        // 检查敌人死亡
        if (data.enemyHealth <= 0) {
            Events.endFight(true);
            return;
        }

        data.playerCooldown = weapon.cooldown;
    } else {
        data.playerCooldown--;
    }

    // 敌人攻击
    if (data.enemyCooldown <= 0) {
        var enemyDamage = data.enemy.damage;

        // 特殊效果
        if (data.enemy.special === 'poison') {
            // 中毒效果
            $SM.set('character.poisoned', true);
            Notifications.notify(World, _('你中毒了！'));
        }

        Survival.takeDamage(enemyDamage, data.enemy.name);
        data.enemyCooldown = data.enemy.cooldown;
    } else {
        data.enemyCooldown--;
    }

    Events.updateFightUI();
},

endFight: function(victory) {
    var data = Events.fightData;

    if (victory) {
        // 分配战利品
        data.enemy.loot.forEach(function(loot) {
            if (Math.random() < loot.chance) {
                var amount = Math.floor(
                    Math.random() * (loot.amount[1] - loot.amount[0] + 1)
                ) + loot.amount[0];
                $SM.add('stores["' + loot.item + '"]', amount);
                Notifications.notify(World, _('获得 ' + amount + ' ' + loot.item));
            }
        });

        Notifications.notify(World, _('战斗胜利！'));
    } else {
        Notifications.notify(World, _('你被打败了...'));
    }

    Events.fightData = null;
}
```

### Step 3: 调整遭遇概率

```javascript
getEncounterChance: function(terrain) {
    var baseChance = 0.2;  // 基础 20%
    var props = World.TerrainProperties[terrain];

    if (props) {
        baseChance += props.danger * 0.5;  // 危险区域增加概率
    }

    // 夜晚增加危险
    if (!Environment.isDay()) {
        baseChance *= 1.5;
    }

    return Math.min(baseChance, 0.8);  // 最高 80%
},

getRandomEnemy: function(terrain) {
    var possibleEnemies = [];

    for (var id in Enemies) {
        var enemy = Enemies[id];
        if (enemy.terrain.includes(terrain)) {
            possibleEnemies.push(id);
        }
    }

    if (possibleEnemies.length === 0) return null;

    return possibleEnemies[Math.floor(Math.random() * possibleEnemies.length)];
}
```

---

## 验证方案

### 单元测试

```javascript
// tests/combat.test.js
describe('Combat System', () => {
  test('all enemies have required properties', () => {
    for (var id in Enemies) {
      var enemy = Enemies[id];
      expect(enemy.name).toBeDefined();
      expect(enemy.health).toBeGreaterThan(0);
      expect(enemy.damage).toBeGreaterThan(0);
      expect(enemy.loot.length).toBeGreaterThan(0);
      expect(enemy.terrain.length).toBeGreaterThan(0);
    }
  });

  test('enemy loot items exist', () => {
    for (var id in Enemies) {
      var enemy = Enemies[id];
      enemy.loot.forEach(function(loot) {
        expect(Resources.NAMES[loot.item]).toBeDefined();
        expect(loot.amount[0]).toBeLessThanOrEqual(loot.amount[1]);
      });
    }
  });

  test('encounter chance is valid', () => {
    for (var tile in World.TILE) {
      var chance = Events.getEncounterChance(World.TILE[tile]);
      expect(chance).toBeGreaterThanOrEqual(0);
      expect(chance).toBeLessThanOrEqual(1);
    }
  });

  test('random enemy matches terrain', () => {
    for (var tile in World.TILE) {
      var terrain = World.TILE[tile];
      var enemyId = Events.getRandomEnemy(terrain);

      if (enemyId) {
        var enemy = Enemies[enemyId];
        expect(enemy.terrain).toContain(terrain);
      }
    }
  });

  test('fight damage is calculated correctly', () => {
    localStorage.clear();
    Survival.init();

    Events.startFight('crab');

    // 玩家攻击
    var initialHealth = Events.fightData.enemyHealth;
    Events.processFightRound();
    var finalHealth = Events.fightData.enemyHealth;

    expect(finalHealth).toBeLessThan(initialHealth);
  });
});
```

### 人工验证清单

- [ ] 沙滩上遭遇螃蟹
- [ ] 丛林中遭遇野猪或毒蛇
- [ ] 水域中遭遇鲨鱼
- [ ] 战斗界面正确显示
- [ ] 攻击造成正确伤害
- [ ] 敌人攻击造成伤害
- [ ] 胜利后获得战利品
- [ ] 失败后正确处理
- [ ] 夜晚遭遇概率更高

---

## 完成标准

- 所有敌人已定义
- 战斗逻辑正确
- 战利品系统正确
- 遭遇概率合理

---

## 输出产物

- `script/enemies.js`
- `script/events.js` (已修改)
- `tests/combat.test.js`
