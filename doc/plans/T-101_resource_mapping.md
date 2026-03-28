# T-101: 资源映射表

**阶段**: Phase 1 - 核心资源系统
**优先级**: P0
**预计时间**: 1小时
**依赖**: T-002

---

## 任务描述

建立旧资源到新资源的映射表，作为后续所有资源修改的参考。

---

## 实现步骤

### Step 1: 创建映射表文档

创建 `doc/plans/resource_mapping.md`:

```markdown
# 资源映射表

## 基础资源映射

| 旧资源ID | 新资源ID | 旧名称 | 新名称 | 备注 |
|----------|----------|--------|--------|------|
| wood | wood | wood | 木材 | 保留 |
| fur | palm_leaf | fur | 棕榈叶 | 替换 |
| meat | fish | meat | 鱼 | 替换 |
| scales | shell | scales | 贝壳 | 替换 |
| teeth | stone | teeth | 石头 | 替换 |
| cloth | rope | cloth | 绳索 | 替换 |
| iron | iron | iron | 铁矿 | 保留 |
| coal | salvage | coal | 漂流物 | 替换 |
| steel | - | steel | (移除) | - |
| sulphur | - | sulphur | (移除) | - |

## 新增资源

| 资源ID | 名称 | 类型 |
|--------|------|------|
| coconut | 椰子 | 食物 |
| water | 淡水 | 生存 |
| fruit | 水果 | 食物 |
| medicine | 草药 | 医疗 |

## 食物资源

| 旧资源ID | 新资源ID | 说明 |
|----------|----------|------|
| meat | fish | 主食 |
| cured meat | dried_fish | 干鱼 |
| - | coconut | 椰子 |
| - | fruit | 水果 |

## 特殊资源

| 旧资源ID | 新资源ID | 说明 |
|----------|----------|------|
| charm | charm | 护身符(保留) |
| compass | compass | 指南针(保留) |
| alien alloy | gold | 金币 |
| laser pistol | flare_gun | 信号枪 |
| holographic transceiver | radio | 无线电 |
```

### Step 2: 创建资源常量文件

创建 `script/resources.js`:
```javascript
var Resources = {
    // 资源类型分类
    TYPES: {
        BASIC: ['wood', 'stone', 'palm_leaf', 'rope', 'shell'],
        FOOD: ['fish', 'coconut', 'fruit', 'dried_fish'],
        SURVIVAL: ['water'],
        MEDICAL: ['medicine', 'healing_salve'],
        ADVANCED: ['iron', 'salvage', 'gold', 'gem'],
        SPECIAL: ['charm', 'compass', 'radio', 'flare_gun']
    },

    // 资源显示名称
    NAMES: {
        'wood': '木材',
        'stone': '石头',
        'palm_leaf': '棕榈叶',
        'rope': '绳索',
        'shell': '贝壳',
        'fish': '鱼',
        'coconut': '椰子',
        'fruit': '水果',
        'water': '淡水',
        'medicine': '草药',
        'iron': '铁矿',
        'salvage': '漂流物',
        'gold': '金币',
        'gem': '宝石'
    },

    // 资源描述
    DESCRIPTIONS: {
        'wood': '从岛上收集的木材',
        'stone': '海滩和山上的石头',
        // ... 其他描述
    }
};
```

---

## 验证方案

### 单元测试

```javascript
// tests/resources.test.js
describe('Resources', () => {
  test('all TYPES arrays contain valid resource IDs', () => {
    for (const type in Resources.TYPES) {
      Resources.TYPES[type].forEach(id => {
        expect(Resources.NAMES[id]).toBeDefined();
      });
    }
  });

  test('no duplicate resource IDs across types', () => {
    const allIds = [];
    for (const type in Resources.TYPES) {
      allIds.push(...Resources.TYPES[type]);
    }
    const uniqueIds = [...new Set(allIds)];
    expect(allIds.length).toBe(uniqueIds.length);
  });

  test('all names are Chinese strings', () => {
    for (const id in Resources.NAMES) {
      expect(typeof Resources.NAMES[id]).toBe('string');
      // 检查是否包含中文字符
      expect(/[\u4e00-\u9fa5]/.test(Resources.NAMES[id])).toBe(true);
    }
  });
});
```

### 人工验证清单

- [ ] 映射表完整覆盖所有旧资源
- [ ] 新资源命名合理且无冲突
- [ ] 资源分类逻辑清晰
- [ ] 所有名称已翻译为中文

---

## 完成标准

- 资源映射表文档已完成
- `resources.js` 常量文件已创建
- 所有单元测试通过
- 无重复或冲突的资源定义

---

## 输出产物

- `doc/plans/resource_mapping.md`
- `script/resources.js`
- `tests/resources.test.js`
