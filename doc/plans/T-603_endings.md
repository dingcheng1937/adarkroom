# T-603: 结局系统

**阶段**: Phase 6 - UI与优化
**优先级**: P1
**预计时间**: 2小时
**依赖**: T-602

---

## 任务描述

实现多结局系统，让玩家可以选择不同的方式完成游戏。

---

## 实现步骤

### Step 1: 创建结局模块

创建 `script/endings.js`：

```javascript
var Endings = {
    // 结局类型
    TYPES: {
        RESCUE: 'rescue',           // 被救援
        ESCAPE_PORTAL: 'portal',    // 传送门逃离
        ESCAPE_FLIGHT: 'flight',    // 飞行逃离
        SETTLE: 'settle',           // 定居
        DEATH: 'death'              // 死亡
    },

    // 结局条件
    CONDITIONS: {
        'rescue': {
            name: _('救援'),
            description: _('修复无线电并等待救援'),
            requirements: {
                'rescue_progress': 3,
                'buildings.dock': 1
            }
        },
        'portal': {
            name: _('传送门'),
            description: _('通过遗迹传送门离开'),
            requirements: {
                'stores.gem': 3,
                'knowledge.ruins': 1
            }
        },
        'flight': {
            name: _('飞行'),
            description: _('获得神秘力量飞离岛屿'),
            requirements: {
                'ending_power': 1
            }
        },
        'settle': {
            name: _('定居'),
            description: _('在岛上建立繁荣的社区'),
            requirements: {
                'buildings.hut': 10,
                'population': 20,
                'days': 30
            }
        }
    },

    // 检查结局条件
    checkEndings: function() {
        var available = [];

        for (var ending in this.CONDITIONS) {
            if (this.checkCondition(ending)) {
                available.push(ending);
            }
        }

        return available;
    },

    checkCondition: function(ending) {
        var cond = this.CONDITIONS[ending].requirements;

        for (var req in cond) {
            var value = this.getRequirementValue(req);
            if (value < cond[req]) {
                return false;
            }
        }

        return true;
    },

    getRequirementValue: function(req) {
        if (req.startsWith('stores.')) {
            return $SM.get(req, true);
        } else if (req.startsWith('buildings.')) {
            return $SM.get('game.' + req, true);
        } else if (req.startsWith('knowledge.')) {
            return $SM.get('character.' + req, true);
        } else {
            return $SM.get(req, true) || $SM.get('game.' + req, true) || $SM.get('stores.' + req, true);
        }
    },

    // 触发结局
    triggerEnding: function(ending) {
        var endingData = this.CONDITIONS[ending];

        // 记录结局
        $SM.set('game.ending', ending);

        // 显示结局界面
        this.showEndingScreen(ending);
    },

    // 显示结局界面
    showEndingScreen: function(ending) {
        var endings = {
            'rescue': {
                title: _('获救'),
                text: [
                    _('你修复了无线电并发出求救信号'),
                    _('几天后，一艘船出现在地平线上'),
                    _('你终于要离开这座岛了...'),
                    _('但也许有一天，你会回来')
                ],
                stats: {
                    'days_survived': $SM.get('playStats.days'),
                    'population': $SM.get('game.population'),
                    'buildings': this.countBuildings()
                }
            },
            'portal': {
                title: _('传送门'),
                text: [
                    _('你激活了遗迹的传送门'),
                    _('光芒笼罩了你的身体'),
                    _('当你再次睁开眼睛...'),
                    _('你回到了文明世界'),
                    _('但那座岛的记忆将永远伴随着你')
                ],
                stats: {
                    'days_survived': $SM.get('playStats.days'),
                    'secrets_found': $SM.get('playStats.secrets'),
                    'mysteries_solved': $SM.get('playStats.mysteries')
                }
            },
            'flight': {
                title: _('飞翔'),
                text: [
                    _('神秘的力量充满了你的身体'),
                    _('你感觉自己变得轻盈'),
                    _('你飞向天空...'),
                    _('俯瞰着你曾经挣扎求生的小岛'),
                    _('然后消失在云层之上')
                ],
                stats: {
                    'days_survived': $SM.get('playStats.days'),
                    'power_gained': true
                }
            },
            'settle': {
                title: _('定居'),
                text: [
                    _('你决定不再离开这座岛'),
                    _('你建立了繁荣的社区'),
                    _('越来越多的人来到这里'),
                    _('这座岛成为了新的家园'),
                    _('也许这就是最好的结局')
                ],
                stats: {
                    'days_survived': $SM.get('playStats.days'),
                    'population': $SM.get('game.population'),
                    'buildings': this.countBuildings()
                }
            },
            'death': {
                title: _('死亡'),
                text: [
                    _('你倒在了沙滩上...'),
                    _('海浪轻轻拍打着你的身体'),
                    _('也许这就是命运'),
                    _('但你的故事将被记住')
                ],
                stats: {
                    'days_survived': $SM.get('playStats.days')
                }
            }
        };

        var data = endings[ending];

        // 创建结局界面
        var panel = $('<div>').attr('id', 'endingPanel').addClass('ending-panel');
        $('<h1>').text(data.title).appendTo(panel);

        data.text.forEach(function(line) {
            $('<p>').text(line).appendTo(panel);
        });

        // 显示统计
        var stats = $('<div>').addClass('ending-stats');
        $('<h2>').text(_('统计数据')).appendTo(stats);

        for (var stat in data.stats) {
            $('<div>').text(_(stat) + ': ' + data.stats[stat]).appendTo(stats);
        }
        stats.appendTo(panel);

        // 重新开始按钮
        $('<button>').addClass('button').text(_('重新开始')).click(function() {
            Engine.resetGame();
        }).appendTo(panel);

        panel.appendTo('body');
    },

    countBuildings: function() {
        var total = 0;
        var buildings = $SM.get('game.buildings', true);
        for (var b in buildings) {
            total += buildings[b];
        }
        return total;
    }
};
```

### Step 2: 添加结局触发点

在相关事件中添加结局触发：

```javascript
// 在遗迹传送门场景中
'ending': {
    text: [...],
    ending: 'portal',
    onLeave: function() {
        Endings.triggerEnding('portal');
    }
}

// 在神秘地点场景中
'flying_ending': {
    text: [...],
    ending: 'flight',
    onLeave: function() {
        Endings.triggerEnding('flight');
    }
}
```

### Step 3: 添加结局检查

修改 `script/engine.js`：

```javascript
// 在游戏循环中检查结局
checkEndings: function() {
    var available = Endings.checkEndings();

    if (available.length > 0) {
        // 显示可用结局选项
        this.showEndingOptions(available);
    }
},

showEndingOptions: function(endings) {
    var panel = $('<div>').attr('id', 'endingOptions').addClass('ending-options');
    $('<h2>').text(_('你可以选择结局')).appendTo(panel);

    endings.forEach(function(ending) {
        var cond = Endings.CONDITIONS[ending];
        var btn = $('<button>').addClass('button').text(cond.name);
        btn.click(function() {
            Endings.triggerEnding(ending);
        });
        btn.appendTo(panel);
    });

    $('<button>').addClass('button').text(_('继续游戏')).click(function() {
        panel.remove();
    }).appendTo(panel);

    panel.appendTo('body');
}
```

### Step 4: 添加结局 CSS

在 `css/island.css` 中添加：

```css
/* 结局界面 */
.ending-panel {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.9);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    color: white;
    text-align: center;
    padding: 20px;
}

.ending-panel h1 {
    font-size: 48px;
    margin-bottom: 30px;
    color: #f4d03f;
}

.ending-panel p {
    font-size: 18px;
    margin: 10px 0;
    max-width: 600px;
    line-height: 1.8;
}

.ending-stats {
    margin-top: 30px;
    padding: 20px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 10px;
}

.ending-stats h2 {
    margin-bottom: 15px;
}

.ending-stats div {
    margin: 5px 0;
}

.ending-options {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: rgba(255, 255, 255, 0.95);
    padding: 30px;
    border-radius: 15px;
    text-align: center;
    z-index: 900;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
}

.ending-options h2 {
    margin-bottom: 20px;
    color: #2c3e50;
}

.ending-options .button {
    display: block;
    width: 100%;
    margin: 10px 0;
}
```

---

## 验证方案

### 单元测试

```javascript
// tests/endings.test.js
describe('Endings System', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('all endings have conditions', () => {
    for (var ending in Endings.TYPES) {
      var type = Endings.TYPES[ending];
      expect(Endings.CONDITIONS[type]).toBeDefined();
    }
  });

  test('condition checking works', () => {
    // 设置满足传送门结局的条件
    $SM.set('stores.gem', 5);
    $SM.set('knowledge.ruins', 1);

    var available = Endings.checkEndings();
    expect(available).toContain('portal');
  });

  test('multiple endings can be available', () => {
    // 设置多个结局的条件
    $SM.set('stores.gem', 5);
    $SM.set('knowledge.ruins', 1);
    $SM.set('buildings.hut', 15);
    $SM.set('population', 25);
    $SM.set('days', 35);

    var available = Endings.checkEndings();
    expect(available.length).toBeGreaterThan(1);
  });

  test('ending requirements are reasonable', () => {
    for (var ending in Endings.CONDITIONS) {
      var cond = Endings.CONDITIONS[ending].requirements;
      expect(Object.keys(cond).length).toBeGreaterThan(0);

      for (var req in cond) {
        expect(cond[req]).toBeGreaterThan(0);
      }
    }
  });

  test('trigger ending sets state', () => {
    Endings.triggerEnding('rescue');

    expect($SM.get('game.ending')).toBe('rescue');
  });
});
```

### 人工验证清单

- [ ] 满足条件后可触发结局
- [ ] 多结局可选择
- [ ] 结局界面正确显示
- [ ] 结局文本为中文
- [ ] 统计数据正确
- [ ] 重新开始功能正常

---

## 完成标准

- 结局模块已创建
- 多结局系统工作正常
- 结局触发条件正确
- 结局界面美观

---

## 输出产物

- `script/endings.js`
- `script/engine.js` (已修改)
- `css/island.css` (已更新)
- `tests/endings.test.js`
