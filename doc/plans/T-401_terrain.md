# T-401: 地形系统

**阶段**: Phase 4 - 探索系统
**优先级**: P1
**预计时间**: 2小时
**依赖**: T-302

---

## 任务描述

修改 `world.js` 中的地形系统，实现岛屿探索地图。

---

## 实现步骤

### Step 1: 定义地形类型

修改 `script/world.js`：

```javascript
World.TILE = {
    EMPTY: 0,
    BEACH: 1,       // 沙滩
    JUNGLE: 2,      // 丛林
    ROCKS: 3,       // 岩石区
    SWAMP: 4,       // 沼泽
    MOUNTAIN: 5,    // 山地
    WATER: 6,       // 水域
    DEEP_WATER: 7   // 深水
};

// 地形属性
TerrainProperties: {
    [World.TILE.BEACH]: {
        name: _('沙滩'),
        color: '#f4d03f',
        moveCost: 1,
        resources: ['shell', 'salvage'],
        danger: 0.1,
        visionBonus: 1
    },
    [World.TILE.JUNGLE]: {
        name: _('丛林'),
        color: '#27ae60',
        moveCost: 2,
        resources: ['wood', 'fruit', 'medicine'],
        danger: 0.3,
        visionBonus: -1
    },
    [World.TILE.ROCKS]: {
        name: _('岩石区'),
        color: '#7f8c8d',
        moveCost: 2,
        resources: ['stone', 'iron'],
        danger: 0.2,
        visionBonus: 0
    },
    [World.TILE.SWAMP]: {
        name: _('沼泽'),
        color: '#5d6d7e',
        moveCost: 3,
        resources: ['medicine'],
        danger: 0.5,
        visionBonus: -1
    },
    [World.TILE.MOUNTAIN]: {
        name: _('山地'),
        color: '#6c3483',
        moveCost: 3,
        resources: ['stone', 'iron', 'gem'],
        danger: 0.3,
        visionBonus: 2
    },
    [World.TILE.WATER]: {
        name: _('浅水'),
        color: '#5dade2',
        moveCost: 2,
        resources: ['fish'],
        danger: 0.1,
        visionBonus: 0,
        requires: 'raft'  // 需要木筏
    },
    [World.TILE.DEEP_WATER]: {
        name: _('深海'),
        color: '#2471a3',
        moveCost: 3,
        resources: ['fish', 'salvage'],
        danger: 0.4,
        visionBonus: 0,
        requires: 'boat'  // 需要船
    }
}
```

### Step 2: 定义地形概率

```javascript
// 基于距离的地形概率
getTerrainProbs: function(distance) {
    if (distance < 5) {
        // 近岸区域
        return {
            [World.TILE.BEACH]: 0.4,
            [World.TILE.WATER]: 0.3,
            [World.TILE.JUNGLE]: 0.2,
            [World.TILE.ROCKS]: 0.1
        };
    } else if (distance < 15) {
        // 中距离
        return {
            [World.TILE.JUNGLE]: 0.35,
            [World.TILE.ROCKS]: 0.25,
            [World.TILE.SWAMP]: 0.2,
            [World.TILE.BEACH]: 0.1,
            [World.TILE.WATER]: 0.1
        };
    } else {
        // 远距离
        return {
            [World.TILE.MOUNTAIN]: 0.3,
            [World.TILE.JUNGLE]: 0.25,
            [World.TILE.SWAMP]: 0.2,
            [World.TILE.ROCKS]: 0.15,
            [World.TILE.DEEP_WATER]: 0.1
        };
    }
}
```

### Step 3: 修改地图生成

```javascript
generateMap: function() {
    var map = [];
    var radius = this.RADIUS;

    for (var y = -radius; y <= radius; y++) {
        for (var x = -radius; x <= radius; x++) {
            var distance = Math.sqrt(x*x + y*y);

            if (distance > radius) {
                map.push(World.TILE.EMPTY);
                continue;
            }

            // 起点为沙滩
            if (distance < 2) {
                map.push(World.TILE.BEACH);
                continue;
            }

            // 根据距离选择地形
            var probs = this.getTerrainProbs(distance);
            var roll = Math.random();
            var cumulative = 0;

            for (var tile in probs) {
                cumulative += probs[tile];
                if (roll < cumulative) {
                    map.push(parseInt(tile));
                    break;
                }
            }
        }
    }

    return map;
}
```

---

## 验证方案

### 单元测试

```javascript
// tests/terrain.test.js
describe('Terrain System', () => {
  test('all terrain types have properties', () => {
    for (var tile in World.TILE) {
      var type = World.TILE[tile];
      var props = World.TerrainProperties[type];
      expect(props).toBeDefined();
      expect(props.name).toBeDefined();
      expect(props.color).toBeDefined();
    }
  });

  test('move costs are positive', () => {
    for (var type in World.TerrainProperties) {
      var props = World.TerrainProperties[type];
      expect(props.moveCost).toBeGreaterThan(0);
    }
  });

  test('danger values are between 0 and 1', () => {
    for (var type in World.TerrainProperties) {
      var props = World.TerrainProperties[type];
      expect(props.danger).toBeGreaterThanOrEqual(0);
      expect(props.danger).toBeLessThanOrEqual(1);
    }
  });

  test('terrain probabilities sum to 1', () => {
    var probs = World.getTerrainProbs(5);
    var sum = Object.values(probs).reduce((a, b) => a + b, 0);
    expect(sum).toBeCloseTo(1, 2);
  });

  test('map generation creates valid terrain', () => {
    var map = World.generateMap();
    var radius = World.RADIUS;
    var size = (radius * 2 + 1) * (radius * 2 + 1);

    expect(map.length).toBe(size);

    map.forEach(tile => {
      expect(tile).toBeGreaterThanOrEqual(0);
      expect(tile).toBeLessThanOrEqual(7);
    });
  });

  test('starting area is beach', () => {
    var radius = World.RADIUS;
    var map = World.generateMap();
    var center = radius * (radius * 2 + 1) + radius;

    // 中心区域应该是沙滩
    expect(map[center]).toBe(World.TILE.BEACH);
  });
});
```

### 人工验证清单

- [ ] 地图生成正确显示
- [ ] 不同地形颜色不同
- [ ] 起点附近是沙滩
- [ ] 远处有山地和深海
- [ ] 移动消耗正确
- [ ] 不同地形资源不同
- [ ] 危险区域标识明显

---

## 完成标准

- 地形类型已定义
- 地形属性已定义
- 地图生成逻辑正确
- 不同地形显示正确

---

## 输出产物

- `script/world.js` (已修改)
- `tests/terrain.test.js`
