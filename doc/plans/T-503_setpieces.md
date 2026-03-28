# T-503: 地点场景

**阶段**: Phase 5 - 事件系统
**优先级**: P1
**预计时间**: 2小时
**依赖**: T-502

---

## 任务描述

完善 `script/events/setpieces.js`，实现地标地点的完整场景。

---

## 实现步骤

### Step 1: 添加更多地点场景

在 T-402 的基础上，补充以下场景：

```javascript
// === 洞穴场景 ===
Events.AddScoped('cave', {
    scenes: {
        'start': {
            text: [
                _('一个黑暗的洞穴入口'),
                _('里面有冷风吹出来...')
            ],
            buttons: {
                'enter': {
                    text: _('进入'),
                    nextScene: { 0.6: 'safe', 0.9: 'trap', 1: 'monster' }
                },
                'light': {
                    text: _('点燃火把'),
                    available: function() {
                        return $SM.get('stores.torch', true) > 0;
                    },
                    cost: { 'torch': 1 },
                    nextScene: 'lit'
                },
                'leave': {
                    text: _('离开'),
                    nextScene: 'end'
                }
            }
        },
        'safe': {
            text: [
                _('洞穴深处...'),
                _('你发现了矿石！')
            ],
            reward: { 'iron': 5, 'stone': 10 },
            buttons: {
                'continue': { text: _('继续探索'), nextScene: 'deep' },
                'leave': { text: _('离开'), nextScene: 'end' }
            }
        },
        'trap': {
            text: [
                _('你踩到了陷阱！'),
                _('这是一个废弃的捕兽陷阱')
            ],
            penalty: { 'health': -3 },
            buttons: {
                'leave': { text: _('离开'), nextScene: 'end' }
            }
        },
        'monster': {
            text: [
                _('洞穴深处传来咆哮声...'),
                _('一只野兽出现了！')
            ],
            combat: 'bear',
            buttons: {
                'fight': { text: _('战斗'), combat: true }
            }
        },
        'lit': {
            text: [
                _('火把照亮了洞穴'),
                _('墙壁上有古老的壁画'),
                _('还有宝箱！')
            ],
            reward: { 'gold': 20, 'gem': 1 },
            buttons: {
                'continue': { text: _('继续探索'), nextScene: 'deep_lit' },
                'leave': { text: _('离开'), nextScene: 'end' }
            }
        },
        'deep': {
            text: [
                _('越往深处越暗...'),
                _('你听到了奇怪的声音')
            ],
            buttons: {
                'retreat': { text: _('撤退'), nextScene: 'end' },
                'proceed': { text: _('继续'), nextScene: { 0.5: 'treasure', 1: 'death' } }
            }
        },
        'deep_lit': {
            text: [
                _('火光照亮了一条密道'),
                _('尽头是...宝藏！')
            ],
            reward: { 'gold': 50, 'gem': 3, 'salvage': 10 },
            buttons: {
                'leave': { text: _('离开'), nextScene: 'end' }
            }
        },
        'treasure': {
            text: [
                _('你找到了隐藏的宝库！')
            ],
            reward: { 'gold': 30, 'gem': 2 },
            buttons: {
                'leave': { text: _('离开'), nextScene: 'end' }
            }
        },
        'death': {
            text: [
                _('黑暗中...'),
                _('你迷路了...')
            ],
            penalty: { 'health': -5 },
            buttons: {
                'escape': { text: _('艰难逃脱'), nextScene: 'end' }
            }
        }
    }
});

// === 废弃营地场景 ===
Events.AddScoped('abandoned_camp', {
    scenes: {
        'start': {
            text: [
                _('一个废弃的营地'),
                _('看起来有人在这里生活过'),
                _('现在已经空无一人')
            ],
            buttons: {
                'search': {
                    text: _('搜索'),
                    nextScene: { 0.5: 'loot', 0.8: 'clues', 1: 'nothing' }
                },
                'diary': {
                    text: _('阅读日记'),
                    nextScene: 'diary'
                },
                'leave': {
                    text: _('离开'),
                    nextScene: 'end'
                }
            }
        },
        'loot': {
            text: [
                _('你找到了一些物资')
            ],
            reward: { 'rope': 5, 'cloth': 3, 'fish': 10 },
            buttons: {
                'leave': { text: _('离开'), nextScene: 'end' }
            }
        },
        'clues': {
            text: [
                _('你发现了一张地图残片'),
                _('上面标记了一个地点')
            ],
            reward: { 'map_fragment': 1 },
            buttons: {
                'leave': { text: _('离开'), nextScene: 'end' }
            }
        },
        'nothing': {
            text: [
                _('什么都没找到'),
                _('营地已经被搜刮过了')
            ],
            buttons: {
                'leave': { text: _('离开'), nextScene: 'end' }
            }
        },
        'diary': {
            text: [
                _('日记中写道：'),
                _('"我们来到这座岛已经三个月了..."'),
                _('"发现了奇怪的遗迹..."'),
                _('"明天我们决定去探索..."'),
                _('后面几页被撕掉了')
            ],
            buttons: {
                'leave': { text: _('离开'), nextScene: 'end' }
            }
        }
    }
});

// === 遗迹场景 ===
Events.AddScoped('ruins', {
    scenes: {
        'start': {
            text: [
                _('古老的建筑遗迹'),
                _('石头上刻着神秘的符文'),
                _('中央有一个祭坛')
            ],
            buttons: {
                'examine': {
                    text: _('检查祭坛'),
                    nextScene: 'altar'
                },
                'translate': {
                    text: _('翻译符文'),
                    available: function() {
                        return $SM.get('knowledge.ruins', true) > 0;
                    },
                    nextScene: 'translated'
                },
                'leave': {
                    text: _('离开'),
                    nextScene: 'end'
                }
            }
        },
        'altar': {
            text: [
                _('祭坛上有一个凹槽'),
                _('似乎需要放入什么东西')
            ],
            buttons: {
                'gem': {
                    text: _('放入宝石'),
                    available: function() {
                        return $SM.get('stores.gem', true) >= 1;
                    },
                    cost: { 'gem': 1 },
                    nextScene: 'activate'
                },
                'gold': {
                    text: _('放入金币'),
                    available: function() {
                        return $SM.get('stores.gold', true) >= 10;
                    },
                    cost: { 'gold': 10 },
                    nextScene: 'activate'
                },
                'back': {
                    text: _('返回'),
                    nextScene: 'start'
                }
            }
        },
        'activate': {
            text: [
                _('祭坛发出耀眼的光芒！'),
                _('一个传送门出现了！'),
                _('这可能是离开的方法...')
            ],
            reward: { 'ending_portal': 1 },
            buttons: {
                'enter': {
                    text: _('进入传送门'),
                    nextScene: 'ending'
                },
                'leave': {
                    text: _('先不进入'),
                    nextScene: 'end'
                }
            }
        },
        'translated': {
            text: [
                _('符文讲述了这座岛的历史...'),
                _('曾经有一个文明在这里繁荣'),
                _('他们发现了通往其他世界的门...'),
                _('祭坛是打开门的钥匙')
            ],
            reward: { 'knowledge.ruins': 1 },
            buttons: {
                'continue': { text: _('继续'), nextScene: 'altar' }
            }
        },
        'ending': {
            text: [
                _('你踏入了传送门...'),
                _('光芒包围了你...'),
                _('...'),
                _('你发现自己回到了文明世界'),
                _('终于获救了！')
            ],
            ending: 'escape_portal',
            buttons: {
                'finish': { text: _('结束游戏'), nextScene: 'end_game' }
            }
        }
    }
});

// === 神秘地点场景 ===
Events.AddScoped('mystery', {
    scenes: {
        'start': {
            text: [
                _('你感到一股奇怪的能量...'),
                _('空气中充满了静电'),
                _('前方有一个发光的物体')
            ],
            buttons: {
                'approach': {
                    text: _('靠近'),
                    nextScene: 'object'
                },
                'leave': {
                    text: _('离开'),
                    nextScene: 'end'
                }
            }
        },
        'object': {
            text: [
                _('是一个神秘的立方体！'),
                _('它悬浮在空中'),
                _('发出柔和的光芒')
            ],
            buttons: {
                'touch': {
                    text: _('触摸'),
                    nextScene: 'touch'
                },
                'examine': {
                    text: _('观察'),
                    nextScene: 'examine'
                },
                'leave': {
                    text: _('离开'),
                    nextScene: 'end'
                }
            }
        },
        'touch': {
            text: [
                _('你的手指触碰立方体...'),
                _('巨大的能量涌入你的身体！'),
                _('你获得了神秘的力量！')
            ],
            reward: { 'charm': 1, 'max_health': 5 },
            buttons: {
                'continue': { text: _('继续'), nextScene: 'power' }
            }
        },
        'examine': {
            text: [
                _('你仔细观察立方体...'),
                _('它的表面有复杂的纹路'),
                _('似乎是一个古老的科技产物')
            ],
            reward: { 'knowledge.mystery': 1 },
            buttons: {
                'take': {
                    text: _('尝试带走'),
                    nextScene: { 0.3: 'take_success', 1: 'take_fail' }
                },
                'leave': {
                    text: _('离开'),
                    nextScene: 'end'
                }
            }
        },
        'take_success': {
            text: [
                _('你成功将立方体收入背包！')
            ],
            reward: { 'mystery_cube': 1 },
            buttons: {
                'leave': { text: _('离开'), nextScene: 'end' }
            }
        },
        'take_fail': {
            text: [
                _('立方体太重了，无法移动'),
                _('但你的尝试引发了反应...')
            ],
            penalty: { 'health': -3 },
            buttons: {
                'leave': { text: _('离开'), nextScene: 'end' }
            }
        },
        'power': {
            text: [
                _('你感到前所未有的力量'),
                _('也许这就是这座岛的秘密...'),
                _('你获得了离开的能力！')
            ],
            reward: { 'ending_power': 1 },
            buttons: {
                'fly': {
                    text: _('飞向天空'),
                    nextScene: 'flying_ending'
                },
                'stay': {
                    text: _('留在岛上'),
                    nextScene: 'end'
                }
            }
        },
        'flying_ending': {
            text: [
                _('你飞向天空...'),
                _('俯瞰整座岛屿'),
                _('然后消失在云端...'),
                _('你获得了自由！')
            ],
            ending: 'escape_flight',
            buttons: {
                'finish': { text: _('结束游戏'), nextScene: 'end_game' }
            }
        }
    }
});
```

---

## 验证方案

### 单元测试

```javascript
// tests/setpieces.test.js
describe('Setpieces', () => {
  test('all setpieces have start scene', () => {
    for (var sceneId in Events.Setpieces) {
      var scene = Events.Setpieces[sceneId];
      expect(scene.scenes.start).toBeDefined();
    }
  });

  test('ending scenes are marked', () => {
    var endingScenes = ['ending', 'flying_ending'];
    endingScenes.forEach(function(sceneId) {
      // 检查结局场景的存在
      expect(Events.Setpieces.ruins.scenes.ending).toBeDefined();
      expect(Events.Setpieces.mystery.scenes.flying_ending).toBeDefined();
    });
  });

  test('landmark scenes match landmarks', () => {
    for (var tile in World.LANDMARKS) {
      var landmark = World.LANDMARKS[tile];
      expect(Events.Setpieces[landmark.scene]).toBeDefined();
    }
  });

  test('all rewards are valid', () => {
    for (var sceneId in Events.Setpieces) {
      var setpiece = Events.Setpieces[sceneId];
      for (var sid in setpiece.scenes) {
        var scene = setpiece.scenes[sid];
        if (scene.reward) {
          for (var resource in scene.reward) {
            // 允许特殊奖励如 ending_*, knowledge.*, max_health 等
            var valid = Resources.NAMES[resource] ||
                        resource.startsWith('ending_') ||
                        resource.startsWith('knowledge.') ||
                        resource === 'max_health' ||
                        resource === 'map_fragment';
            expect(valid).toBeTruthy();
          }
        }
      }
    }
  });
});
```

### 人工验证清单

- [ ] 洞穴可探索，有宝藏和危险
- [ ] 废弃营地可搜索和阅读日记
- [ ] 遗迹可激活祭坛开启结局
- [ ] 神秘地点提供特殊奖励
- [ ] 所有场景选项正确工作
- [ ] 结局场景正确触发
- [ ] 翻译文本为中文

---

## 完成标准

- 所有地标场景已实现
- 场景分支逻辑正确
- 奖励/惩罚正确执行
- 结局触发正确

---

## 输出产物

- `script/events/setpieces.js` (已完善)
- `tests/setpieces.test.js`
