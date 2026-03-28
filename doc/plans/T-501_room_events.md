# T-501: 房间事件

**阶段**: Phase 5 - 事件系统
**优先级**: P1
**预计时间**: 2小时
**依赖**: T-403

---

## 任务描述

重写 `script/events/room.js`，实现荒岛求生主题的房间事件。

---

## 实现步骤

### Step 1: 定义核心事件

修改 `script/events/room.js`：

```javascript
Events.Room = [
    // === 漂流者事件 ===
    {
        title: _('漂流者'),
        isAvailable: function() {
            return Engine.activeModule == Room &&
                   $SM.get('game.buildings["fire"]', true) > 0 &&
                   $SM.get('stores.shell', true) >= 10;
        },
        scenes: {
            'start': {
                text: [
                    _('远处有个木筏在漂流...'),
                    _('上面似乎有人！')
                ],
                notification: _('有人靠近了'),
                blink: true,
                buttons: {
                    'help': {
                        text: _('救援'),
                        cost: { 'rope': 3 },
                        nextScene: { 0.7: 'grateful', 0.9: 'neutral', 1: 'hostile' }
                    },
                    'watch': {
                        text: _('观察'),
                        nextScene: 'watch'
                    },
                    'ignore': {
                        text: _('无视'),
                        nextScene: 'end'
                    }
                }
            },
            'grateful': {
                text: [
                    _('你把人救上岸'),
                    _('他非常感激，决定留下来帮忙')
                ],
                reward: { 'population': 1 },
                buttons: {
                    'welcome': { text: _('欢迎'), nextScene: 'end' }
                }
            },
            'neutral': {
                text: [
                    _('你把人救上岸'),
                    _('他休息了一下就离开了'),
                    _('留下了一些东西表示感谢')
                ],
                reward: { 'shell': 20, 'fish': 10 },
                buttons: {
                    'goodbye': { text: _('再见'), nextScene: 'end' }
                }
            },
            'hostile': {
                text: [
                    _('你试图救人，但对方有敌意！'),
                    _('不得不自卫...')
                ],
                combat: 'pirate_ghost',
                buttons: {
                    'fight': { text: _('战斗'), nextScene: 'end' }
                }
            },
            'watch': {
                text: [
                    _('你静静地看着...'),
                    _('木筏慢慢飘走了')
                ],
                buttons: {
                    'continue': { text: _('继续'), nextScene: 'end' }
                }
            }
        }
    },

    // === 海鸥事件 ===
    {
        title: _('海鸥'),
        isAvailable: function() {
            return Engine.activeModule == Room &&
                   $SM.get('stores.fish', true) >= 5;
        },
        scenes: {
            'start': {
                text: [
                    _('一群海鸥在头顶盘旋'),
                    _('它们盯着你的鱼...')
                ],
                notification: _('海鸥来了'),
                blink: true,
                buttons: {
                    'chase': {
                        text: _('驱赶'),
                        nextScene: { 0.7: 'success', 1: 'fail' }
                    },
                    'feed': {
                        text: _('喂食 (损失 2 鱼)'),
                        cost: { 'fish': 2 },
                        nextScene: 'fed'
                    },
                    'ignore': {
                        text: _('无视'),
                        nextScene: 'steal'
                    }
                }
            },
            'success': {
                text: [_('海鸥被赶走了')],
                buttons: {
                    'continue': { text: _('继续'), nextScene: 'end' }
                }
            },
            'fail': {
                text: [
                    _('海鸥俯冲下来'),
                    _('偷走了一些鱼！')
                ],
                penalty: { 'fish': -5 },
                buttons: {
                    'continue': { text: _('继续'), nextScene: 'end' }
                }
            },
            'fed': {
                text: [
                    _('海鸥吃饱了'),
                    _('有一只留下来陪伴你')
                ],
                reward: { 'charm': 1 },
                buttons: {
                    'continue': { text: _('继续'), nextScene: 'end' }
                }
            },
            'steal': {
                text: [
                    _('海鸥趁机偷走了鱼！'),
                    _('损失惨重...')
                ],
                penalty: { 'fish': -10 },
                buttons: {
                    'continue': { text: _('继续'), nextScene: 'end' }
                }
            }
        }
    },

    // === 风暴事件 ===
    {
        title: _('风暴'),
        isAvailable: function() {
            return Engine.activeModule == Room &&
                   $SM.get('game.buildings["shelter"]', true) > 0 &&
                   Math.random() < 0.05;
        },
        scenes: {
            'start': {
                text: [
                    _('天空突然变暗...'),
                    _('暴风雨来了！')
                ],
                notification: _('暴风雨！'),
                blink: true,
                buttons: {
                    'hide': {
                        text: _('躲进遮蔽所'),
                        nextScene: { 0.8: 'safe', 1: 'damaged' }
                    },
                    'prepare': {
                        text: _('加固建筑'),
                        cost: { 'wood': 10, 'rope': 5 },
                        nextScene: 'prepared'
                    }
                }
            },
            'safe': {
                text: [
                    _('风暴过去了'),
                    _('你平安无事')
                ],
                reward: { 'water': 20 },
                buttons: {
                    'continue': { text: _('继续'), nextScene: 'end' }
                }
            },
            'damaged': {
                text: [
                    _('风暴造成了损失'),
                    _('一些建筑受损了')
                ],
                penalty: { 'wood': -20 },
                buttons: {
                    'continue': { text: _('继续'), nextScene: 'end' }
                }
            },
            'prepared': {
                text: [
                    _('多亏了加固'),
                    _('风暴没有造成任何损失'),
                    _('还收集了很多雨水！')
                ],
                reward: { 'water': 50 },
                buttons: {
                    'continue': { text: _('继续'), nextScene: 'end' }
                }
            }
        }
    },

    // === 漂流物事件 ===
    {
        title: _('漂流物'),
        isAvailable: function() {
            return Engine.activeModule == Room &&
                   $SM.get('game.buildings["dock"]', true) > 0;
        },
        scenes: {
            'start': {
                text: [
                    _('海面上漂来一个箱子'),
                    _('看起来是从沉船上来的')
                ],
                notification: _('发现漂流物'),
                blink: true,
                buttons: {
                    'retrieve': {
                        text: _('打捞'),
                        nextScene: { 0.6: 'good', 0.9: 'okay', 1: 'empty' }
                    },
                    'ignore': {
                        text: _('无视'),
                        nextScene: 'end'
                    }
                }
            },
            'good': {
                text: [
                    _('箱子里有很多有用的东西！')
                ],
                reward: { 'salvage': 15, 'gold': 5, 'cloth': 5 },
                buttons: {
                    'continue': { text: _('继续'), nextScene: 'end' }
                }
            },
            'okay': {
                text: [
                    _('箱子里有几样东西')
                ],
                reward: { 'rope': 5, 'cloth': 3 },
                buttons: {
                    'continue': { text: _('继续'), nextScene: 'end' }
                }
            },
            'empty': {
                text: [
                    _('箱子是空的...'),
                    _('或者已经被人拿走了')
                ],
                buttons: {
                    'continue': { text: _('继续'), nextScene: 'end' }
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
// tests/room_events.test.js
describe('Room Events', () => {
  test('all events have required properties', () => {
    Events.Room.forEach(function(event) {
      expect(event.title).toBeDefined();
      expect(event.isAvailable).toBeDefined();
      expect(event.scenes).toBeDefined();
      expect(event.scenes.start).toBeDefined();
    });
  });

  test('all scenes have valid buttons', () => {
    Events.Room.forEach(function(event) {
      for (var sceneId in event.scenes) {
        var scene = event.scenes[sceneId];
        if (scene.buttons) {
          for (var btnId in scene.buttons) {
            var btn = scene.buttons[btnId];
            expect(btn.text).toBeDefined();
          }
        }
      }
    });
  });

  test('cost references valid resources', () => {
    Events.Room.forEach(function(event) {
      for (var sceneId in event.scenes) {
        var scene = event.scenes[sceneId];
        if (scene.buttons) {
          for (var btnId in scene.buttons) {
            var btn = scene.buttons[btnId];
            if (btn.cost) {
              for (var resource in btn.cost) {
                expect(Resources.NAMES[resource]).toBeDefined();
              }
            }
          }
        }
      }
    });
  });

  test('reward references valid resources', () => {
    Events.Room.forEach(function(event) {
      for (var sceneId in event.scenes) {
        var scene = event.scenes[sceneId];
        if (scene.reward) {
          for (var resource in scene.reward) {
            expect(Resources.NAMES[resource] || resource === 'population').toBe(true);
          }
        }
      }
    });
  });
});
```

### 人工验证清单

- [ ] 漂流者事件正确触发
- [ ] 救援选项消耗绳索
- [ ] 海鸥事件可选择驱赶或喂食
- [ ] 风暴事件造成损失或收获
- [ ] 漂流物事件提供随机奖励
- [ ] 所有选项文本为中文
- [ ] 事件通知正确显示

---

## 完成标准

- 房间事件已重写
- 所有事件逻辑正确
- 文本为中文
- 奖励/惩罚正确执行

---

## 输出产物

- `script/events/room.js` (已重写)
- `tests/room_events.test.js`
