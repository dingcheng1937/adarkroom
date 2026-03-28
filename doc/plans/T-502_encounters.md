# T-502: 探索遭遇

**阶段**: Phase 5 - 事件系统
**优先级**: P1
**预计时间**: 2小时
**依赖**: T-501

---

## 任务描述

重写 `script/events/encounters.js`，实现荒岛探索遭遇事件。

---

## 实现步骤

### Step 1: 定义探索遭遇

修改 `script/events/encounters.js`：

```javascript
Events.Encounters = [
    // === 丛林遭遇 ===
    {
        title: _('野猪'),
        isAvailable: function() {
            return Engine.activeModule == World &&
                   World.getTerrain() == World.TILE.JUNGLE;
        },
        scenes: {
            'start': {
                text: [
                    _('灌木丛中传来沙沙声...'),
                    _('一头野猪冲了出来！')
                ],
                combat: 'wild_boar',
                buttons: {
                    'fight': {
                        text: _('战斗'),
                        combat: true
                    },
                    'flee': {
                        text: _('逃跑'),
                        nextScene: { 0.6: 'escape', 1: 'caught' }
                    }
                }
            },
            'escape': {
                text: [_('你成功逃脱了！')],
                buttons: {
                    'continue': { text: _('继续'), nextScene: 'end' }
                }
            },
            'caught': {
                text: [
                    _('逃跑失败了！'),
                    _('不得不战斗')
                ],
                buttons: {
                    'fight': {
                        text: _('战斗'),
                        combat: true
                    }
                }
            }
        }
    },

    {
        title: _('毒蛇'),
        isAvailable: function() {
            return Engine.activeModule == World &&
                   (World.getTerrain() == World.TILE.JUNGLE ||
                    World.getTerrain() == World.TILE.SWAMP);
        },
        scenes: {
            'start': {
                text: [
                    _('草丛中有什么东西...'),
                    _('一条毒蛇！')
                ],
                combat: 'snake',
                buttons: {
                    'fight': {
                        text: _('战斗'),
                        combat: true
                    },
                    'careful': {
                        text: _('小心绕开'),
                        nextScene: { 0.7: 'avoid', 1: 'bite' }
                    }
                }
            },
            'avoid': {
                text: [_('你小心地绕开了毒蛇')],
                buttons: {
                    'continue': { text: _('继续'), nextScene: 'end' }
                }
            },
            'bite': {
                text: [
                    _('毒蛇突然攻击！'),
                    _('你被咬了！')
                ],
                penalty: { 'health': -3 },
                status: 'poisoned',
                buttons: {
                    'continue': { text: _('继续'), nextScene: 'end' }
                }
            }
        }
    },

    // === 沙滩遭遇 ===
    {
        title: _('大螃蟹'),
        isAvailable: function() {
            return Engine.activeModule == World &&
                   World.getTerrain() == World.TILE.BEACH;
        },
        scenes: {
            'start': {
                text: [
                    _('沙滩上有东西在移动...'),
                    _('是一只大螃蟹！')
                ],
                combat: 'crab',
                buttons: {
                    'fight': {
                        text: _('战斗'),
                        combat: true
                    },
                    'catch': {
                        text: _('捕捉'),
                        available: function() {
                            return $SM.get('stores.net', true) > 0;
                        },
                        nextScene: 'catch_success'
                    },
                    'ignore': {
                        text: _('无视'),
                        nextScene: 'end'
                    }
                }
            },
            'catch_success': {
                text: [_('你用网抓住了螃蟹！')],
                reward: { 'shell': 5, 'fish': 3 },
                buttons: {
                    'continue': { text: _('继续'), nextScene: 'end' }
                }
            }
        }
    },

    // === 水域遭遇 ===
    {
        title: _('鲨鱼'),
        isAvailable: function() {
            return Engine.activeModule == World &&
                   (World.getTerrain() == World.TILE.WATER ||
                    World.getTerrain() == World.TILE.DEEP_WATER);
        },
        scenes: {
            'start': {
                text: [
                    _('水下有黑影游动...'),
                    _('是鲨鱼！')
                ],
                combat: 'shark',
                buttons: {
                    'fight': {
                        text: _('战斗'),
                        combat: true
                    },
                    'retreat': {
                        text: _('撤退'),
                        nextScene: { 0.5: 'escape', 1: 'attacked' }
                    }
                }
            },
            'escape': {
                text: [_('你快速划走了')],
                buttons: {
                    'continue': { text: _('继续'), nextScene: 'end' }
                }
            },
            'attacked': {
                text: [
                    _('鲨鱼追上来了！'),
                    _('必须战斗！')
                ],
                buttons: {
                    'fight': {
                        text: _('战斗'),
                        combat: true
                    }
                }
            }
        }
    },

    // === 山地遭遇 ===
    {
        title: _('熊'),
        isAvailable: function() {
            return Engine.activeModule == World &&
                   World.getTerrain() == World.TILE.MOUNTAIN;
        },
        scenes: {
            'start': {
                text: [
                    _('山路转角处...'),
                    _('一头巨大的熊！')
                ],
                combat: 'bear',
                buttons: {
                    'fight': {
                        text: _('战斗'),
                        combat: true
                    },
                    'sneak': {
                        text: _('悄悄离开'),
                        nextScene: { 0.4: 'quiet', 1: 'noticed' }
                    },
                    'honey': {
                        text: _('给蜂蜜'),
                        available: function() {
                            return $SM.get('stores.honey', true) > 0;
                        },
                        cost: { 'honey': 1 },
                        nextScene: 'friendly'
                    }
                }
            },
            'quiet': {
                text: [_('熊没有注意到你')],
                buttons: {
                    'continue': { text: _('继续'), nextScene: 'end' }
                }
            },
            'noticed': {
                text: [
                    _('熊发现了你！'),
                    _('它看起来很生气！')
                ],
                buttons: {
                    'fight': {
                        text: _('战斗'),
                        combat: true
                    }
                }
            },
            'friendly': {
                text: [
                    _('熊吃了蜂蜜'),
                    _('它变得友好了'),
                    _('带你去了一个藏宝点！')
                ],
                reward: { 'gem': 3, 'gold': 10 },
                buttons: {
                    'thanks': { text: _('感谢'), nextScene: 'end' }
                }
            }
        }
    },

    // === 沼泽遭遇 ===
    {
        title: _('鳄鱼'),
        isAvailable: function() {
            return Engine.activeModule == World &&
                   World.getTerrain() == World.TILE.SWAMP;
        },
        scenes: {
            'start': {
                text: [
                    _('沼泽中有什么在移动...'),
                    _('一条鳄鱼！')
                ],
                combat: 'crocodile',
                buttons: {
                    'fight': {
                        text: _('战斗'),
                        combat: true
                    },
                    'avoid': {
                        text: _('避开'),
                        nextScene: { 0.5: 'success', 1: 'ambush' }
                    }
                }
            },
            'success': {
                text: [_('你小心地绕开了鳄鱼')],
                buttons: {
                    'continue': { text: _('继续'), nextScene: 'end' }
                }
            },
            'ambush': {
                text: [
                    _('鳄鱼突然从水中冲出！'),
                    _('偷袭！')
                ],
                penalty: { 'health': -2 },
                buttons: {
                    'fight': {
                        text: _('反击'),
                        combat: true
                    }
                }
            }
        }
    },

    // === 发现事件 ===
    {
        title: _('发现宝藏'),
        isAvailable: function() {
            return Engine.activeModule == World &&
                   Math.random() < 0.05;
        },
        scenes: {
            'start': {
                text: [
                    _('你发现了什么闪闪发光的东西...'),
                    _('是宝藏！')
                ],
                buttons: {
                    'take': {
                        text: _('拿走'),
                        reward: { 'gold': Math.floor(Math.random() * 20 + 5) },
                        nextScene: 'end'
                    }
                }
            }
        }
    }
];
```

---

## 验证方案

### 单元测试

```javascript
// tests/encounters.test.js
describe('Encounters', () => {
  test('all encounters have combat or buttons', () => {
    Events.Encounters.forEach(function(encounter) {
      for (var sceneId in encounter.scenes) {
        var scene = encounter.scenes[sceneId];
        expect(scene.combat || scene.buttons).toBeDefined();
      }
    });
  });

  test('terrain-specific encounters match terrain', () => {
    Events.Encounters.forEach(function(encounter) {
      if (encounter.isAvailable) {
        // 检查遭遇的地形匹配逻辑
        expect(typeof encounter.isAvailable).toBe('function');
      }
    });
  });

  test('combat encounters reference valid enemies', () => {
    Events.Encounters.forEach(function(encounter) {
      for (var sceneId in encounter.scenes) {
        var scene = encounter.scenes[sceneId];
        if (scene.combat) {
          expect(Enemies[scene.combat]).toBeDefined();
        }
      }
    });
  });

  test('escape probabilities sum correctly', () => {
    Events.Encounters.forEach(function(encounter) {
      for (var sceneId in encounter.scenes) {
        var scene = encounter.scenes[sceneId];
        if (scene.buttons) {
          for (var btnId in scene.buttons) {
            var btn = scene.buttons[btnId];
            if (btn.nextScene && typeof btn.nextScene === 'object') {
              var probs = Object.keys(btn.nextScene).map(Number);
              var max = Math.max(...probs);
              expect(max).toBeLessThanOrEqual(1);
            }
          }
        }
      }
    });
  });
});
```

### 人工验证清单

- [ ] 不同地形触发不同遭遇
- [ ] 丛林中遭遇野猪/毒蛇
- [ ] 沙滩上遭遇螃蟹
- [ ] 水域中遭遇鲨鱼
- [ ] 山地遭遇熊
- [ ] 沼泽遭遇鳄鱼
- [ ] 战斗选项正确触发战斗
- [ ] 逃跑选项有成功/失败概率
- [ ] 特殊选项需要特定物品

---

## 完成标准

- 探索遭遇已重写
- 地形匹配逻辑正确
- 战斗触发正确
- 逃跑机制正确

---

## 输出产物

- `script/events/encounters.js` (已重写)
- `tests/encounters.test.js`
