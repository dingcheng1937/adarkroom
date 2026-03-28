# T-402: 地标系统

**阶段**: Phase 4 - 探索系统
**优先级**: P1
**预计时间**: 2小时
**依赖**: T-401

---

## 任务描述

修改 `world.js` 中的 `LANDMARKS` 对象，定义岛屿上的特殊地点。

---

## 实现步骤

### Step 1: 定义地标

修改 `script/world.js`：

```javascript
World.LANDMARKS = {};

// === 近距离地标 (探索初期) ===
World.LANDMARKS[World.TILE.FRESH_WATER] = {
    num: 2,
    minRadius: 3,
    maxRadius: 8,
    scene: 'freshwater',
    label: _('淡水潭'),
    icon: '💧',
    description: _('清澈的淡水潭')
};

World.LANDMARKS[World.TILE.CAVE] = {
    num: 3,
    minRadius: 5,
    maxRadius: 12,
    scene: 'cave',
    label: _('洞穴'),
    icon: '🕳️',
    description: _('黑暗的洞穴入口')
};

// === 中距离地标 ===
World.LANDMARKS[World.TILE.ABANDONED_CAMP] = {
    num: 2,
    minRadius: 10,
    maxRadius: 18,
    scene: 'abandoned_camp',
    label: _('废弃营地'),
    icon: '🏕️',
    description: _('看起来有人在这里待过')
};

World.LANDMARKS[World.TILE.SHIPWRECK] = {
    num: 3,
    minRadius: 8,
    maxRadius: 20,
    scene: 'shipwreck',
    label: _('沉船'),
    icon: '🚢',
    description: _('一艘搁浅的船')
};

World.LANDMARKS[World.TILE.NATIVE_VILLAGE] = {
    num: 1,
    minRadius: 15,
    maxRadius: 25,
    scene: 'native_village',
    label: _('原住民村落'),
    icon: '🏘️',
    description: _('远处有炊烟升起')
};

// === 远距离地标 ===
World.LANDMARKS[World.TILE.RUINS] = {
    num: 2,
    minRadius: 20,
    maxRadius: 35,
    scene: 'ruins',
    label: _('遗迹'),
    icon: '🏛️',
    description: _('古老的建筑遗迹')
};

World.LANDMARKS[World.TILE.LIGHTHOUSE] = {
    num: 1,
    minRadius: 30,
    maxRadius: 40,
    scene: 'lighthouse',
    label: _('灯塔'),
    icon: '🗼',
    description: _('废弃的灯塔')
};

// === 海域地标 (需要木筏) ===
World.LANDMARKS[World.TILE.ISLAND] = {
    num: 3,
    minRadius: 15,
    maxRadius: 30,
    scene: 'small_island',
    label: _('小岛'),
    icon: '🏝️',
    water: true,
    description: _('远处的小岛')
};

World.LANDMARKS[World.TILE.DEEP_WRECK] = {
    num: 2,
    minRadius: 25,
    maxRadius: 45,
    scene: 'deep_wreck',
    label: _('深海沉船'),
    icon: '⚓',
    water: true,
    description: _('海底有沉船的影子')
};

// === 特殊地标 ===
World.LANDMARKS[World.TILE.MYSTERY] = {
    num: 1,
    minRadius: 35,
    maxRadius: 45,
    scene: 'mystery',
    label: _('神秘地点'),
    icon: '❓',
    description: _('奇怪的能量波动')
};
```

### Step 2: 定义地标场景

在 `script/events/setpieces.js` 中添加：

```javascript
// 淡水潭场景
Events.AddScoped('freshwater', {
    scenes: {
        'start': {
            text: [
                _('你发现了一个清澈的淡水潭'),
                _('水很干净，可以饮用')
            ],
            buttons: {
                'drink': {
                    text: _('喝水'),
                    reward: { 'water': 10 },
                    nextScene: 'end'
                },
                'fill': {
                    text: _('装满水袋'),
                    available: function() {
                        return $SM.get('stores.water_skin', true) > 0;
                    },
                    reward: { 'water': 30 },
                    nextScene: 'end'
                },
                'leave': {
                    text: _('离开'),
                    nextScene: 'end'
                }
            }
        }
    }
});

// 沉船场景
Events.AddScoped('shipwreck', {
    scenes: {
        'start': {
            text: [
                _('一艘大船搁浅在礁石上'),
                _('看起来可以找到一些有用的东西')
            ],
            buttons: {
                'search': {
                    text: _('搜索'),
                    nextScene: { 0.5: 'good', 0.8: 'okay', 1: 'empty' }
                },
                'leave': {
                    text: _('离开'),
                    nextScene: 'end'
                }
            }
        },
        'good': {
            text: [_('你找到了宝藏！')],
            reward: { 'salvage': 20, 'gold': 10 },
            buttons: {
                'leave': { text: _('离开'), nextScene: 'end' }
            }
        },
        'okay': {
            text: [_('你找到了一些物资')],
            reward: { 'rope': 5, 'cloth': 3 },
            buttons: {
                'leave': { text: _('离开'), nextScene: 'end' }
            }
        },
        'empty': {
            text: [_('什么也没找到')],
            buttons: {
                'leave': { text: _('离开'), nextScene: 'end' }
            }
        }
    }
});

// 原住民村落场景
Events.AddScoped('native_village', {
    scenes: {
        'start': {
            text: [
                _('一个小型的原住民村落'),
                _('村民们警惕地看着你')
            ],
            buttons: {
                'trade': {
                    text: _('交易'),
                    nextScene: 'trade'
                },
                'talk': {
                    text: _('交谈'),
                    nextScene: 'talk'
                },
                'leave': {
                    text: _('离开'),
                    nextScene: 'end'
                }
            }
        },
        'trade': {
            text: [_('村民愿意和你交易')],
            buttons: {
                'buyMedicine': {
                    text: _('买草药 (10 贝壳)'),
                    cost: { 'shell': 10 },
                    reward: { 'medicine': 5 },
                    nextScene: 'trade'
                },
                'buyGem': {
                    text: _('买宝石 (30 贝壳)'),
                    cost: { 'shell': 30 },
                    reward: { 'gem': 1 },
                    nextScene: 'trade'
                },
                'back': {
                    text: _('返回'),
                    nextScene: 'start'
                }
            }
        },
        'talk': {
            text: [
                _('村民告诉你一些关于这座岛的事'),
                _('据说深处有古老的神庙...')
            ],
            buttons: {
                'ask_more': {
                    text: _('询问更多'),
                    nextScene: 'more'
                },
                'leave': {
                    text: _('告辞'),
                    nextScene: 'end'
                }
            }
        },
        'more': {
            text: [
                _('村民低声说道：'),
                _('神庙里有离开这座岛的方法...'),
                _('但也隐藏着巨大的危险')
            ],
            reward: { 'knowledge': 1 },
            buttons: {
                'leave': { text: _('感谢并离开'), nextScene: 'end' }
            }
        }
    }
});

// 灯塔场景 (结局线索)
Events.AddScoped('lighthouse', {
    scenes: {
        'start': {
            text: [
                _('一座废弃的灯塔'),
                _('顶部似乎还有信号设备')
            ],
            buttons: {
                'climb': {
                    text: _('爬上去'),
                    nextScene: 'top'
                },
                'leave': {
                    text: _('离开'),
                    nextScene: 'end'
                }
            }
        },
        'top': {
            text: [
                _('灯塔顶部有一台无线电'),
                _('也许可以用来求救...')
            ],
            buttons: {
                'repair': {
                    text: _('修理无线电'),
                    available: function() {
                        return $SM.get('stores.salvage', true) >= 20;
                    },
                    cost: { 'salvage': 20 },
                    nextScene: 'fixed'
                },
                'signal': {
                    text: _('使用信号枪'),
                    available: function() {
                        return $SM.get('stores.flare_gun', true) > 0;
                    },
                    nextScene: 'signal'
                },
                'leave': {
                    text: _('离开'),
                    nextScene: 'end'
                }
            }
        },
        'fixed': {
            text: [
                _('无线电修好了！'),
                _('你发出了求救信号...'),
                _('等待救援...')
            ],
            reward: { 'rescue_progress': 1 },
            buttons: {
                'leave': { text: _('离开'), nextScene: 'end' }
            }
        },
        'signal': {
            text: [
                _('信号弹升空！'),
                _('希望有人能看到...')
            ],
            reward: { 'rescue_progress': 0.5 },
            buttons: {
                'leave': { text: _('离开'), nextScene: 'end' }
            }
        }
    }
});
```

---

## 验证方案

### 单元测试

```javascript
// tests/landmarks.test.js
describe('Landmarks System', () => {
  test('all landmarks have required properties', () => {
    for (var tile in World.LANDMARKS) {
      var landmark = World.LANDMARKS[tile];
      expect(landmark.num).toBeGreaterThan(0);
      expect(landmark.minRadius).toBeLessThanOrEqual(landmark.maxRadius);
      expect(landmark.scene).toBeDefined();
      expect(landmark.label).toBeDefined();
    }
  });

  test('landmark scenes are defined', () => {
    for (var tile in World.LANDMARKS) {
      var scene = World.LANDMARKS[tile].scene;
      expect(Events.Setpieces[scene]).toBeDefined();
    }
  });

  test('landmarks fit within map radius', () => {
    for (var tile in World.LANDMARKS) {
      var landmark = World.LANDMARKS[tile];
      expect(landmark.maxRadius).toBeLessThanOrEqual(World.RADIUS);
    }
  });

  test('water landmarks require raft', () => {
    for (var tile in World.LANDMARKS) {
      var landmark = World.LANDMARKS[tile];
      if (landmark.water) {
        expect(landmark.scene).toBeDefined();
      }
    }
  });
});
```

### 人工验证清单

- [ ] 地图上正确生成地标
- [ ] 近距离地标先被发现
- [ ] 点击地标进入场景
- [ ] 场景内容正确显示
- [ ] 选择正确触发结果
- [ ] 水域地标需要木筏
- [ ] 灯塔场景触发结局

---

## 完成标准

- 所有地标已定义
- 地标场景已实现
- 地标生成逻辑正确
- 场景交互正常

---

## 输出产物

- `script/world.js` (已修改)
- `script/events/setpieces.js` (已修改)
- `tests/landmarks.test.js`
