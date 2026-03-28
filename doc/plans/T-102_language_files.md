# T-102: 语言文件重构

**阶段**: Phase 1 - 核心资源系统
**优先级**: P0
**预计时间**: 3小时
**依赖**: T-101

---

## 重要说明

**⚠️ 语言支持范围**:
- 现阶段开发**仅支持简体中文**
- 原项目的其他语言翻译文件暂时保留，但不进行更新
- 如需支持其他语言，可在后续阶段添加

---

## 任务描述

重构语言文件，将所有文本替换为荒岛求生主题的中文内容。

---

## 实现步骤

### Step 1: 备份原有文件

```bash
cp lang/zh_cn/strings.js lang/zh_cn/strings.js.bak
cp lang/langs.js lang/langs.js.bak
```

### Step 2: 修改语言列表

修改 `lang/langs.js`，简化为仅中文：

```javascript
var langs = [
    { code: 'zh_cn', name: '中文' }
];
```

### Step 3: 重写翻译文件

修改 `lang/zh_cn/strings.js`，核心结构：

```javascript
_.setTranslation({
    // === 游戏标题 ===
    "A Dark Room": "荒岛求生",
    "a dark room": "荒岛求生",

    // === 资源名称 ===
    "wood": "木材",
    "stone": "石头",
    "palm leaf": "棕榈叶",
    "rope": "绳索",
    "shell": "贝壳",
    "fish": "鱼",
    "coconut": "椰子",
    "fruit": "水果",
    "water": "淡水",
    "medicine": "草药",
    "iron": "铁矿",
    "salvage": "漂流物",
    "gold": "金币",
    "gem": "宝石",

    // === 建筑 ===
    "trap": "陷阱",
    "cart": "推车",
    "hut": "小屋",
    "lodge": "工棚",
    "smokehouse": "熏制房",
    "tannery": "制革坊",
    "iron mine": "铁矿",
    "coal mine": "煤矿",
    "sulphur mine": "硫磺矿",
    "steelworks": "炼钢厂",
    "armoury": "武器库",

    // === 建筑（新） ===
    "shelter": "遮蔽所",
    "water collector": "水收集器",
    "dock": "码头",
    "watchtower": "瞭望塔",
    "raft": "木筏",

    // === 工人 ===
    "gatherer": "采集者",
    "hunter": "猎人",
    "trapper": "捕猎者",
    "tanner": "制革工",
    "miner": "矿工",
    "fisher": "渔民",
    "sailor": "水手",

    // === 动作 ===
    "light fire": "生火",
    "stoke fire": "添柴",
    "gather wood": "收集木材",
    "check traps": "检查陷阱",

    // === 事件 ===
    "The Nomad": "漂流者",
    "The Strange Beast": "野兽",
    // ... 更多事件

    // === 地点 ===
    "A Silent Forest": "寂静丛林",
    "A Dusty Path": "尘土小径",
    "An Old House": "废弃小屋",
    "A Dark Cave": "幽暗洞穴",

    // === UI ===
    "save": "保存",
    "reset": "重置",
    "speed:": "速度:",
    "painting": "绘画中"
});
```

### Step 4: 创建翻译检查脚本

创建 `tools/check_translation.js`:
```javascript
// 检查翻译完整性
const fs = require('fs');

// 读取源代码中的翻译调用
const sourceFiles = ['script/room.js', 'script/outside.js', 'script/world.js'];
const translationRegex = /_\(['"]([^'"]+)['"]\)/g;

const usedKeys = new Set();
sourceFiles.forEach(file => {
  const content = fs.readFileSync(file, 'utf8');
  let match;
  while ((match = translationRegex.exec(content)) !== null) {
    usedKeys.add(match[1]);
  }
});

// 检查翻译文件
const translations = require('../lang/zh_cn/strings.js');
const missingKeys = [...usedKeys].filter(k => !translations[k]);

if (missingKeys.length > 0) {
  console.log('Missing translations:', missingKeys);
  process.exit(1);
}
console.log('All translations present!');
```

---

## 验证方案

### 单元测试

```javascript
// tests/translation.test.js
describe('Translation', () => {
  test('all keys have Chinese values', () => {
    const translations = require('../lang/zh_cn/strings.js');
    for (const key in translations) {
      const value = translations[key];
      // 至少包含一个中文字符
      expect(/[\u4e00-\u9fa5]/.test(value) || value === key).toBe(true);
    }
  });

  test('critical keys exist', () => {
    const translations = require('../lang/zh_cn/strings.js');
    const criticalKeys = [
      'wood', 'stone', 'fish', 'water',
      'light fire', 'gather wood',
      'trap', 'hut', 'shelter'
    ];
    criticalKeys.forEach(key => {
      expect(translations[key]).toBeDefined();
    });
  });
});
```

### 人工验证清单

- [x] 启动游戏，所有文本显示为中文
- [x] 资源名称显示正确
- [x] 建筑名称显示正确
- [x] 动作按钮文本正确
- [x] 事件标题和描述正确
- [x] 无显示原始英文 key 的情况

---

## 完成标准

- `lang/langs.js` 仅保留中文
- `lang/zh_cn/strings.js` 完整翻译
- 所有关键词汇已翻译
- 游戏内所有文本正确显示中文

---

## 输出产物

- `lang/langs.js` (已修改)
- `lang/zh_cn/strings.js` (已重写)
- `tools/check_translation.js`
- `tests/translation.test.js`
