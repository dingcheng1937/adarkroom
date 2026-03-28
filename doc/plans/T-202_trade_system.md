# T-202: 交易系统

**阶段**: Phase 2 - 建筑与制作
**优先级**: P1
**预计时间**: 2小时
**依赖**: T-201

---

## 任务描述

修改 `room.js` 中的 `TradeGoods` 对象，实现新的交易系统。

---

## 实现步骤

### Step 1: 定义交易商

创建新的 NPC 交易系统：

```javascript
// 交易商定义
Traders: {
    'castaway': {
        name: _('漂流者'),
        description: _('一个遭遇海难的人，愿意交换物品'),
        visits: 0,
        goods: ['compass', 'rope', 'cloth']
    },
    'native': {
        name: _('原住民'),
        description: _('岛上的原住民，有稀有的东西'),
        visits: 0,
        goods: ['medicine', 'gem', 'charm']
    },
    'smuggler': {
        name: _('走私者'),
        description: _('神秘的走私者，什么都有'),
        visits: 0,
        goods: ['iron', 'gold', 'flare_gun']
    }
}
```

### Step 2: 定义交易商品

修改 `TradeGoods` 对象：

```javascript
TradeGoods: {
    // === 基础物资 ===
    'rope': {
        name: _('绳索'),
        type: 'good',
        cost: function() {
            return { 'shell': 20 };
        },
        audio: AudioLibrary.TRADE
    },

    'cloth': {
        name: _('布料'),
        type: 'good',
        cost: function() {
            return { 'shell': 30, 'rope': 5 };
        },
        audio: AudioLibrary.TRADE
    },

    // === 工具 ===
    'compass': {
        name: _('指南针'),
        type: 'upgrade',
        maximum: 1,
        cost: function() {
            return { 'shell': 100, 'gold': 10 };
        },
        audio: AudioLibrary.TRADE
    },

    // === 武器 ===
    'machete': {
        name: _('砍刀'),
        type: 'weapon',
        maximum: 1,
        damage: 3,
        cost: function() {
            return { 'shell': 80, 'gold': 5 };
        },
        audio: AudioLibrary.TRADE
    },

    'flare_gun': {
        name: _('信号枪'),
        type: 'weapon',
        maximum: 1,
        damage: 5,
        cost: function() {
            return { 'gold': 50, 'salvage': 20 };
        },
        audio: AudioLibrary.TRADE
    },

    // === 特殊物品 ===
    'medicine': {
        name: _('草药'),
        type: 'good',
        cost: function() {
            return { 'shell': 15, 'fish': 10 };
        },
        audio: AudioLibrary.TRADE
    },

    'charm': {
        name: _('护身符'),
        type: 'special',
        maximum: 1,
        cost: function() {
            return { 'shell': 200, 'gem': 5 };
        },
        audio: AudioLibrary.TRADE
    },

    'radio': {
        name: _('无线电'),
        type: 'special',
        maximum: 1,
        cost: function() {
            return { 'salvage': 50, 'gold': 30 };
        },
        audio: AudioLibrary.TRADE
    }
}
```

### Step 3: 实现交易事件

在 `script/events/room.js` 中添加交易事件：

```javascript
{
    title: _('漂流者'),
    isAvailable: function() {
        return Engine.activeModule == Room &&
               $SM.get('stores.shell', true) >= 10;
    },
    scenes: {
        'start': {
            text: [
                _('一艘小木筏靠近了海岸...'),
                _('一个衣衫褴褛的人走了过来。')
            ],
            notification: _('漂流者到来了'),
            blink: true,
            buttons: {
                'buyRope': {
                    text: _('买绳索 (20 贝壳)'),
                    cost: { 'shell': 20 },
                    reward: { 'rope': 5 },
                    nextScene: 'buy'
                },
                'buyCloth': {
                    text: _('买布料 (30 贝壳)'),
                    cost: { 'shell': 30 },
                    reward: { 'cloth': 3 },
                    nextScene: 'buy'
                },
                'trade': {
                    text: _('用鱼换东西'),
                    available: function() {
                        return $SM.get('stores.fish', true) >= 20;
                    },
                    nextScene: 'trade'
                },
                'goodbye': {
                    text: _('告别'),
                    nextScene: 'end'
                }
            }
        },
        'buy': {
            text: [
                _('交易完成了。'),
                _('漂流者满意地离开了。')
            ],
            buttons: {
                'leave': { text: _('再见'), nextScene: 'end' }
            }
        },
        'trade': {
            text: [
                _('漂流者看了看你的鱼...'),
                _('他拿出了一些有用的东西。')
            ],
            buttons: {
                'fishForRope': {
                    text: _('20鱼 → 5绳索'),
                    cost: { 'fish': 20 },
                    reward: { 'rope': 5 },
                    nextScene: 'buy'
                },
                'fishForMedicine': {
                    text: _('30鱼 → 3草药'),
                    cost: { 'fish': 30 },
                    reward: { 'medicine': 3 },
                    nextScene: 'buy'
                },
                'back': {
                    text: _('返回'),
                    nextScene: 'start'
                }
            }
        }
    }
}
```

---

## 验证方案

### 单元测试

```javascript
// tests/trade_system.test.js
describe('Trade System', () => {
  test('each trade good has valid cost', () => {
    for (const id in Room.TradeGoods) {
      const good = Room.TradeGoods[id];
      const cost = good.cost();
      expect(Object.keys(cost).length).toBeGreaterThan(0);

      for (const resource in cost) {
        expect(Resources.NAMES[resource]).toBeDefined();
        expect(cost[resource]).toBeGreaterThan(0);
      }
    }
  });

  test('unique items have maximum 1', () => {
    const uniqueTypes = ['upgrade', 'special'];
    for (const id in Room.TradeGoods) {
      const good = Room.TradeGoods[id];
      if (uniqueTypes.includes(good.type)) {
        expect(good.maximum).toBe(1);
      }
    }
  });

  test('trader goods exist in TradeGoods', () => {
    for (const traderId in Room.Traders) {
      const trader = Room.Traders[traderId];
      trader.goods.forEach(goodId => {
        expect(Room.TradeGoods[goodId]).toBeDefined();
      });
    }
  });

  test('trade event buttons have valid costs and rewards', () => {
    const tradeEvent = Events.Room.find(e => e.title === '漂流者');
    const checkButtons = (scene) => {
      for (const btnId in scene.buttons) {
        const btn = scene.buttons[btnId];
        if (btn.cost) {
          for (const r in btn.cost) {
            expect(Resources.NAMES[r]).toBeDefined();
          }
        }
        if (btn.reward) {
          for (const r in btn.reward) {
            expect(Resources.NAMES[r]).toBeDefined();
          }
        }
      }
    };

    for (const sceneId in tradeEvent.scenes) {
      checkButtons(tradeEvent.scenes[sceneId]);
    }
  });
});
```

### 人工验证清单

- [ ] 篝火建成后交易事件可能触发
- [ ] 交易界面显示正确的商品和价格
- [ ] 购买后资源正确扣除和增加
- [ ] 独特物品只能购买一次
- [ ] 不同交易商有不同的商品

---

## 完成标准

- `TradeGoods` 对象已更新
- `Traders` 对象已定义
- 交易事件已实现
- 交易逻辑正确工作

---

## 输出产物

- `script/room.js` (已修改)
- `script/events/room.js` (已修改)
- `tests/trade_system.test.js`
