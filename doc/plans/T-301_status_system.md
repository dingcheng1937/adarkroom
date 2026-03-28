# T-301: 状态系统

**阶段**: Phase 3 - 生存机制
**优先级**: P0
**预计时间**: 3小时
**依赖**: T-203

---

## 任务描述

实现玩家的生存状态系统：饥饿、口渴、生命值。

---

## 实现步骤

### Step 1: 创建生存模块

创建 `script/survival.js`：

```javascript
var Survival = {
    name: _('生存状态'),

    // 状态常量
    MAX_HUNGER: 100,
    MAX_THIRST: 100,
    BASE_HEALTH: 10,

    // 消耗速率（每秒）
    HUNGER_RATE: 0.1,  // 每10秒消耗1点
    THIRST_RATE: 0.2,  // 每5秒消耗1点

    // 食物恢复值
    FOOD_VALUES: {
        'fish': 15,
        'coconut': 10,
        'fruit': 8,
        'dried_fish': 25
    },

    // 饮品恢复值
    DRINK_VALUES: {
        'water': 25,
        'coconut': 10  // 椰子也解渴
    },

    init: function() {
        // 初始化状态
        if (!$SM.get('character.hunger')) {
            $SM.set('character.hunger', this.MAX_HUNGER);
        }
        if (!$SM.get('character.thirst')) {
            $SM.set('character.thirst', this.MAX_THIRST);
        }

        // 订阅游戏循环
        Engine.event('gameLoop', this.tick.bind(this));
    },

    tick: function() {
        // 消耗饥饿和口渴
        this.consumeHunger();
        this.consumeThirst();

        // 检查死亡
        this.checkDeath();
    },

    consumeHunger: function() {
        var hunger = $SM.get('character.hunger');
        hunger = Math.max(0, hunger - this.HUNGER_RATE);
        $SM.set('character.hunger', hunger);

        // 饥饿时损失生命
        if (hunger <= 0) {
            this.takeDamage(0.5, '饥饿');
        }
    },

    consumeThirst: function() {
        var thirst = $SM.get('character.thirst');
        thirst = Math.max(0, thirst - this.THIRST_RATE);
        $SM.set('character.thirst', thirst);

        // 口渴时损失生命
        if (thirst <= 0) {
            this.takeDamage(0.5, '脱水');
        }
    },

    eat: function(foodId) {
        var amount = $SM.get('stores["' + foodId + '"]', true);
        if (amount <= 0) return false;

        var foodValue = this.FOOD_VALUES[foodId];
        if (!foodValue) return false;

        $SM.add('stores["' + foodId + '"]', -1);
        $SM.add('character.hunger', foodValue, this.MAX_HUNGER);

        Notifications.notify(Room, _('吃了 ' + foodId));
        return true;
    },

    drink: function(drinkId) {
        var amount = $SM.get('stores["' + drinkId + '"]', true);
        if (amount <= 0) return false;

        var drinkValue = this.DRINK_VALUES[drinkId];
        if (!drinkValue) return false;

        $SM.add('stores["' + drinkId + '"]', -1);
        $SM.add('character.thirst', drinkValue, this.MAX_THIRST);

        Notifications.notify(Room, _('喝了 ' + drinkId));
        return true;
    },

    takeDamage: function(amount, reason) {
        var health = $SM.get('character.health');
        health = Math.max(0, health - amount);
        $SM.set('character.health', health);

        if (health <= 0) {
            this.die(reason);
        }
    },

    heal: function(amount) {
        var health = $SM.get('character.health');
        health = Math.min(this.getMaxHealth(), health + amount);
        $SM.set('character.health', health);
    },

    getMaxHealth: function() {
        var base = this.BASE_HEALTH;
        // 可以通过升级增加
        return base + ($SM.get('character.healthBonus', true) || 0);
    },

    checkDeath: function() {
        var hunger = $SM.get('character.hunger');
        var thirst = $SM.get('character.thirst');

        if (hunger <= 0 && thirst <= 0) {
            // 双重归零，快速死亡
            this.takeDamage(1, '饥饿和脱水');
        }
    },

    die: function(reason) {
        Notifications.notify(null, _('你死于: ' + reason));
        Engine.gameOver();
    },

    // 状态警告
    getWarnings: function() {
        var warnings = [];
        var hunger = $SM.get('character.hunger');
        var thirst = $SM.get('character.thirst');

        if (hunger < 20) {
            warnings.push({ type: 'hunger', level: 'critical', message: _('非常饥饿') });
        } else if (hunger < 50) {
            warnings.push({ type: 'hunger', level: 'warning', message: _('有点饿了') });
        }

        if (thirst < 20) {
            warnings.push({ type: 'thirst', level: 'critical', message: _('非常口渴') });
        } else if (thirst < 50) {
            warnings.push({ type: 'thirst', level: 'warning', message: _('有点渴了') });
        }

        return warnings;
    }
};
```

### Step 2: 添加 UI 显示

在 `script/header.js` 中添加状态栏：

```javascript
updateSurvivalStatus: function() {
    var hunger = $SM.get('character.hunger');
    var thirst = $SM.get('character.thirst');
    var health = $SM.get('character.health');

    // 更新状态条
    $('#hungerBar').css('width', hunger + '%');
    $('#thirstBar').css('width', thirst + '%');
    $('#healthBar').css('width', (health / Survival.getMaxHealth() * 100) + '%');

    // 状态颜色
    if (hunger < 20) $('#hungerBar').addClass('critical');
    else $('#hungerBar').removeClass('critical');

    if (thirst < 20) $('#thirstBar').addClass('critical');
    else $('#thirstBar').removeClass('critical');
}
```

### Step 3: 添加状态条 CSS

在 `css/main.css` 中添加：

```css
/* 生存状态栏 */
#survival-status {
    position: fixed;
    top: 10px;
    right: 10px;
    width: 150px;
    background: rgba(0,0,0,0.7);
    padding: 10px;
    border-radius: 5px;
}

.status-bar {
    height: 10px;
    background: #333;
    margin: 5px 0;
    border-radius: 5px;
    overflow: hidden;
}

.status-bar-fill {
    height: 100%;
    transition: width 0.5s, background 0.5s;
}

#hungerBar { background: #f39c12; }
#thirstBar { background: #3498db; }
#healthBar { background: #e74c3c; }

.status-bar-fill.critical {
    animation: pulse 1s infinite;
}

@keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
}
```

---

## 验证方案

### 单元测试

```javascript
// tests/survival.test.js
describe('Survival System', () => {
  beforeEach(() => {
    localStorage.clear();
    Survival.init();
  });

  test('initial status is at maximum', () => {
    expect($SM.get('character.hunger')).toBe(Survival.MAX_HUNGER);
    expect($SM.get('character.thirst')).toBe(Survival.MAX_THIRST);
  });

  test('hunger decreases over time', () => {
    var initialHunger = $SM.get('character.hunger');

    // 模拟 100 个 tick (约 100 秒)
    for (var i = 0; i < 100; i++) {
      Survival.consumeHunger();
    }

    var finalHunger = $SM.get('character.hunger');
    expect(finalHunger).toBeLessThan(initialHunger);
  });

  test('eating restores hunger', () => {
    $SM.set('character.hunger', 50);
    $SM.set('stores.fish', 5);

    Survival.eat('fish');

    expect($SM.get('character.hunger')).toBe(50 + Survival.FOOD_VALUES.fish);
    expect($SM.get('stores.fish')).toBe(4);
  });

  test('drinking restores thirst', () => {
    $SM.set('character.thirst', 50);
    $SM.set('stores.water', 5);

    Survival.drink('water');

    expect($SM.get('character.thirst')).toBe(50 + Survival.DRINK_VALUES.water);
    expect($SM.get('stores.water')).toBe(4);
  });

  test('zero hunger causes damage', () => {
    $SM.set('character.hunger', 0);
    $SM.set('character.health', 10);

    Survival.consumeHunger();

    expect($SM.get('character.health')).toBeLessThan(10);
  });

  test('warnings trigger at low values', () => {
    $SM.set('character.hunger', 15);
    $SM.set('character.thirst', 40);

    var warnings = Survival.getWarnings();

    expect(warnings.length).toBeGreaterThan(0);
    expect(warnings.some(w => w.type === 'hunger' && w.level === 'critical')).toBe(true);
  });
});
```

### 人工验证清单

- [x] 游戏开始时饥饿和口渴满值
- [x] 状态条正确显示在 UI 上
- [x] 状态随时间缓慢下降
- [x] 吃食物恢复饥饿值
- [x] 喝水恢复口渴值
- [x] 状态低时显示警告
- [x] 状态归零时损失生命
- [x] 生命归零时游戏结束

---

## 完成标准

- `Survival` 模块已创建
- 状态消耗逻辑正确
- 恢复逻辑正确
- UI 显示正确
- 死亡机制正常

---

## 输出产物

- `script/survival.js`
- `script/header.js` (已修改)
- `script/engine.js` (已修改)
- `css/main.css` (已修改)
- `tests/survival.test.js`
