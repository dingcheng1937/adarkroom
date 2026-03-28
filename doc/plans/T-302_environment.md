# T-302: 环境系统

**阶段**: Phase 3 - 生存机制
**优先级**: P1
**预计时间**: 2小时
**依赖**: T-301

---

## 任务描述

实现环境系统：昼夜循环、天气影响。

---

## 实现步骤

### Step 1: 创建环境模块

创建 `script/environment.js`：

```javascript
var Environment = {
    name: _('环境系统'),

    // 时间常量
    DAY_LENGTH: 600,      // 一天 600 秒 (10 分钟)
    DAWN: 0.2,            // 黎明 20%
    DUSK: 0.8,            // 黄昏 80%

    // 天气类型
    WEATHER: {
        CLEAR: 'clear',
        RAIN: 'rain',
        STORM: 'storm',
        FOG: 'fog'
    },

    // 天气概率
    WEATHER_CHANCE: {
        'clear': 0.6,
        'rain': 0.25,
        'storm': 0.05,
        'fog': 0.1
    },

    init: function() {
        if (!$SM.get('game.time')) {
            $SM.set('game.time', 0);
        }
        if (!$SM.get('game.weather')) {
            $SM.set('game.weather', this.WEATHER.CLEAR);
        }

        Engine.event('gameLoop', this.tick.bind(this));
    },

    tick: function() {
        // 更新时间
        this.updateTime();

        // 随机天气变化
        if (Math.random() < 0.001) {  // 0.1% 每秒概率
            this.changeWeather();
        }

        // 应用天气效果
        this.applyWeatherEffects();
    },

    updateTime: function() {
        var time = $SM.get('game.time');
        time = (time + 1) % this.DAY_LENGTH;
        $SM.set('game.time', time);
    },

    getTimeOfDay: function() {
        var time = $SM.get('game.time');
        var progress = time / this.DAY_LENGTH;

        if (progress < this.DAWN) {
            return 'night';
        } else if (progress < this.DAWN + 0.1) {
            return 'dawn';
        } else if (progress < this.DUSK) {
            return 'day';
        } else if (progress < this.DUSK + 0.1) {
            return 'dusk';
        } else {
            return 'night';
        }
    },

    isDay: function() {
        var tod = this.getTimeOfDay();
        return tod === 'day' || tod === 'dawn' || tod === 'dusk';
    },

    changeWeather: function() {
        var roll = Math.random();
        var cumulative = 0;

        for (var weather in this.WEATHER_CHANCE) {
            cumulative += this.WEATHER_CHANCE[weather];
            if (roll < cumulative) {
                $SM.set('game.weather', weather);
                Notifications.notify(null, this.getWeatherMessage(weather));
                break;
            }
        }
    },

    getWeatherMessage: function(weather) {
        var messages = {
            'clear': _('天空放晴了'),
            'rain': _('开始下雨了'),
            'storm': _('暴风雨来了！'),
            'fog': _('起雾了')
        };
        return messages[weather];
    },

    applyWeatherEffects: function() {
        var weather = $SM.get('game.weather');

        switch (weather) {
            case 'rain':
                // 雨天：口渴消耗减半
                $SM.multiply('character.thirst', 0.999);
                break;

            case 'storm':
                // 暴风雨：无法探索，可能有损失
                if (Engine.activeModule == World) {
                    Notifications.notify(World, _('暴风雨中无法探索'));
                    Engine.returnToRoom();
                }
                break;

            case 'fog':
                // 雾天：视野减少
                // 在 World 模块中处理
                break;
        }
    },

    // 探索视野加成
    getVisionModifier: function() {
        var base = 1;
        var tod = this.getTimeOfDay();
        var weather = $SM.get('game.weather');

        // 夜晚视野减少
        if (tod === 'night') {
            base -= 1;
        } else if (tod === 'dawn' || tod === 'dusk') {
            base -= 0.5;
        }

        // 雾天视野减少
        if (weather === 'fog') {
            base -= 1;
        }

        return Math.max(0, Math.floor(base));
    },

    // 生存消耗修改器
    getConsumptionModifier: function() {
        var modifier = 1.0;
        var weather = $SM.get('game.weather');

        // 雨天口渴消耗减少
        if (weather === 'rain') {
            modifier *= 0.5;
        }

        // 白天温度高，口渴消耗增加
        if (this.getTimeOfDay() === 'day' && weather === 'clear') {
            modifier *= 1.5;
        }

        return modifier;
    }
};
```

### Step 2: 添加环境 UI

```javascript
// 在 header.js 中添加
updateEnvironmentUI: function() {
    var tod = Environment.getTimeOfDay();
    var weather = $SM.get('game.weather');

    // 更新时间显示
    $('#time-display').text(_(tod));

    // 更新天气图标
    $('#weather-icon').removeClass().addClass('weather-' + weather);

    // 更新背景颜色
    $('body').removeClass('night day dawn dusk');
    $('body').addClass(tod);

    if (weather === 'storm') {
        $('body').addClass('storm');
    }
}
```

### Step 3: 添加环境 CSS

```css
/* 环境效果 */
body.night { background: #1a1a2e; }
body.day { background: #f5f5dc; }
body.dawn { background: #ffe4b5; }
body.dusk { background: #ff8c00; }
body.storm { background: #2f4f4f !important; }

/* 天气图标 */
.weather-clear:before { content: "☀️"; }
.weather-rain:before { content: "🌧️"; }
.weather-storm:before { content: "⛈️"; }
.weather-fog:before { content: "🌫️"; }

/* 夜晚效果 */
body.night #world-map {
    filter: brightness(0.5);
}

/* 暴风雨效果 */
body.storm {
    animation: storm-flash 3s infinite;
}

@keyframes storm-flash {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.8; }
}
```

---

## 验证方案

### 单元测试

```javascript
// tests/environment.test.js
describe('Environment System', () => {
  beforeEach(() => {
    localStorage.clear();
    Environment.init();
  });

  test('time advances correctly', () => {
    var initialTime = $SM.get('game.time');

    for (var i = 0; i < 100; i++) {
      Environment.updateTime();
    }

    var finalTime = $SM.get('game.time');
    expect(finalTime).toBe((initialTime + 100) % Environment.DAY_LENGTH);
  });

  test('time of day is determined correctly', () => {
    // 设置为正午
    $SM.set('game.time', Environment.DAY_LENGTH * 0.5);
    expect(Environment.getTimeOfDay()).toBe('day');

    // 设置为深夜
    $SM.set('game.time', 0);
    expect(Environment.getTimeOfDay()).toBe('night');

    // 设置为黎明
    $SM.set('game.time', Environment.DAY_LENGTH * Environment.DAWN);
    expect(Environment.getTimeOfDay()).toBe('dawn');
  });

  test('weather changes have correct probabilities', () => {
    var counts = {};
    var iterations = 10000;

    for (var i = 0; i < iterations; i++) {
      Environment.changeWeather();
      var weather = $SM.get('game.weather');
      counts[weather] = (counts[weather] || 0) + 1;
    }

    // 验证晴天概率约 60%
    var clearRatio = counts['clear'] / iterations;
    expect(clearRatio).toBeGreaterThan(0.55);
    expect(clearRatio).toBeLessThan(0.65);
  });

  test('vision modifier works correctly', () => {
    // 晴天白天
    $SM.set('game.weather', 'clear');
    $SM.set('game.time', Environment.DAY_LENGTH * 0.5);
    expect(Environment.getVisionModifier()).toBe(1);

    // 夜晚
    $SM.set('game.time', 0);
    expect(Environment.getVisionModifier()).toBe(0);
  });

  test('weather affects consumption', () => {
    $SM.set('game.weather', 'clear');
    $SM.set('game.time', Environment.DAY_LENGTH * 0.5);
    var dayModifier = Environment.getConsumptionModifier();

    $SM.set('game.weather', 'rain');
    var rainModifier = Environment.getConsumptionModifier();

    expect(rainModifier).toBeLessThan(dayModifier);
  });
});
```

### 人工验证清单

- [ ] 时间显示在 UI 上
- [ ] 白天和夜晚背景颜色不同
- [ ] 天气变化时有通知
- [ ] 夜晚探索视野减少
- [ ] 雨天口渴消耗减少
- [ ] 暴风雨时无法探索
- [ ] 天气图标正确显示

---

## 完成标准

- `Environment` 模块已创建
- 昼夜循环正常工作
- 天气系统正常工作
- UI 显示正确
- 生存机制受环境影响

---

## 输出产物

- `script/environment.js`
- `script/header.js` (已修改)
- `css/main.css` (已修改)
- `tests/environment.test.js`
