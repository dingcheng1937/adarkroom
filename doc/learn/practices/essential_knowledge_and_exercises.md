# 荒岛求生项目 - 必备知识与学习指南

**项目**: 荒岛求生游戏 (基于 A Dark Room)
**创建日期**: 2026-03-28
**目标**: 提供实现游戏设计所需的最小知识集合、学习方法和实践练习

---

## 核心理念

### AI协作 ≠ 完全不学代码
AI可以帮你写代码，但你必须：
- **理解代码的作用** - 知道代码在做什么
- **能够验证功能** - 判断代码是否正确实现了需求
- **能够修改和调整** - 根据设计要求微调代码
- **能够定位问题** - 当出现问题时知道从哪里开始排查

### 学习策略：最小必要知识
只学习实现游戏设计所必需的知识，避免过度学习。

---

## 第一部分：必备知识清单

### 模块1: JavaScript 基础 (必需)

#### 1.1 变量与数据类型
**为什么需要**: 游戏需要存储各种数据（资源、状态、配置）

**必须掌握**:
- 变量声明: `var`, `let`, `const` 的区别
- 基本数据类型: `string`, `number`, `boolean`, `object`, `array`
- 对象字面量: `{ key: value }`
- 数组操作: `push`, `pop`, `length`, `forEach`

**学习时间**: 2小时

#### 1.2 函数
**为什么需要**: 游戏逻辑通过函数组织

**必须掌握**:
- 函数声明: `function name() {}`
- 函数调用
- 参数和返回值
- 匿名函数和回调函数

**学习时间**: 2小时

#### 1.3 条件与循环
**为什么需要**: 游戏需要根据条件执行不同逻辑

**必须掌握**:
- `if/else` 条件判断
- `for` 循环
- `while` 循环
- `break` 和 `continue`

**学习时间**: 1.5小时

#### 1.4 对象操作
**为什么需要**: 游戏状态、配置都存储在对象中

**必须掌握**:
- 访问对象属性: `obj.key` 和 `obj['key']`
- 修改对象属性
- 遍历对象: `for...in`
- 检查属性是否存在: `'key' in obj`

**学习时间**: 1.5小时

---

### 模块2: jQuery 基础 (必需)

#### 2.1 选择器
**为什么需要**: 需要找到页面上的元素来修改UI

**必须掌握**:
- ID选择器: `$('#id')`
- 类选择器: `$('.class')`
- 标签选择器: `$('tag')`
- 属性选择器: `$('[data-type="wood"]')`

**学习时间**: 1小时

#### 2.2 DOM 操作
**为什么需要**: 需要动态更新游戏界面

**必须掌握**:
- 获取/设置文本: `.text()`, `.html()`
- 获取/设置值: `.val()`
- 显示/隐藏: `.show()`, `.hide()`
- 添加/移除元素: `.append()`, `.remove()`

**学习时间**: 1.5小时

#### 2.3 事件处理
**为什么需要**: 需要响应玩家操作

**必须掌握**:
- 绑定事件: `.on('click', function() {})`
- 触发事件: `.trigger('click')`
- 事件对象: `event.preventDefault()`

**学习时间**: 1小时

---

### 模块3: 项目特定概念 (必需)

#### 3.1 状态管理 ($SM)
**为什么需要**: 游戏的核心数据存储机制

**必须掌握**:
- 读取状态: `$SM.get('path.to.value')`
- 设置状态: `$SM.set('path.to.value', newValue)`
- 检查状态: `$SM.has('path.to.value')`
- 状态路径的概念

**学习时间**: 2小时

#### 3.2 事件系统
**为什么需要**: 模块间通信的核心机制

**必须掌握**:
- 订阅事件: `$.subscribe('event_name', handler)`
- 发布事件: `$.publish('event_name', data)`
- 自定义事件的命名规范

**学习时间**: 1.5小时

#### 3.3 localStorage
**为什么需要**: 游戏存档功能

**必须掌握**:
- 保存数据: `localStorage.setItem('key', 'value')`
- 读取数据: `localStorage.getItem('key')`
- 删除数据: `localStorage.removeItem('key')`
- JSON序列化: `JSON.stringify()`, `JSON.parse()`

**学习时间**: 1小时

---

### 模块4: 调试技能 (必需)

#### 4.1 浏览器开发者工具
**为什么需要**: 快速定位问题

**必须掌握**:
- Console: `console.log()`, `console.error()`
- Elements: 查看和修改DOM
- Sources: 设置断点调试
- Application: 查看localStorage

**学习时间**: 2小时

#### 4.2 常见错误处理
**为什么需要**: 能够理解和修复错误

**必须掌握**:
- 识别错误类型: `TypeError`, `ReferenceError`, `SyntaxError`
- 阅读错误堆栈
- 使用 try/catch

**学习时间**: 1小时

---

## 第二部分：学习方法

### 学习路径总览

```
第1周: JavaScript基础 + jQuery基础
第2周: 项目特定概念 + 调试技能
第3周: 实战练习 (完成T-101, T-102)
```

### 每个知识点的学习步骤

#### 步骤1: 概念理解 (15分钟)
- 阅读概念说明
- 理解"为什么需要"
- 记录关键术语

#### 步骤2: 代码示例 (15分钟)
- 阅读示例代码
- 理解每一行的作用
- 预测代码的执行结果

#### 步骤3: 实践练习 (30分钟)
- 完成对应的习题
- 不看答案，自己写代码
- 运行并验证结果

#### 步骤4: 项目应用 (30分钟)
- 在项目中找到相关代码
- 理解项目如何使用这个概念
- 尝试修改相关代码

#### 步骤5: AI提问 (15分钟)
- 向AI提问不理解的部分
- 让AI解释项目中的实际应用
- 让AI提供更多示例

---

## 第三部分：习题与答案

### 习题1: 变量与数据类型

#### 题目1.1: 创建游戏状态对象
创建一个对象来存储玩家的基本状态，包括：
- 名字 (字符串)
- 生命值 (数字)
- 是否存活 (布尔值)
- 拥有的资源 (数组)

**答案**:
```javascript
var player = {
    name: '冒险者',
    health: 100,
    alive: true,
    resources: ['wood', 'stone', 'food']
};
```

#### 题目1.2: 访问和修改对象
基于上面的对象，编写代码：
1. 获取玩家的生命值
2. 将生命值减少20
3. 添加一个新资源 'water'
4. 检查玩家是否存活

**答案**:
```javascript
// 1. 获取生命值
var currentHealth = player.health;
console.log('当前生命值:', currentHealth);

// 2. 减少生命值
player.health = player.health - 20;
console.log('减少后生命值:', player.health);

// 3. 添加新资源
player.resources.push('water');
console.log('资源列表:', player.resources);

// 4. 检查是否存活
if (player.alive) {
    console.log('玩家存活');
} else {
    console.log('玩家死亡');
}
```

#### 题目1.3: 遍历数组
遍历玩家的资源数组，打印每个资源的名称。

**答案**:
```javascript
for (var i = 0; i < player.resources.length; i++) {
    console.log('资源:', player.resources[i]);
}

// 或者使用 forEach
player.resources.forEach(function(resource) {
    console.log('资源:', resource);
});
```

---

### 习题2: 函数

#### 题目2.1: 创建伤害函数
创建一个函数 `takeDamage(amount)`，接收伤害值作为参数，减少玩家的生命值。

**答案**:
```javascript
function takeDamage(amount) {
    player.health = player.health - amount;
    console.log('受到', amount, '点伤害，剩余生命值:', player.health);
}

// 使用
takeDamage(30);
```

#### 题目2.2: 创建治疗函数
创建一个函数 `heal(amount)`，增加玩家的生命值，但不超过最大生命值100。

**答案**:
```javascript
function heal(amount) {
    var maxHealth = 100;
    player.health = player.health + amount;
    if (player.health > maxHealth) {
        player.health = maxHealth;
    }
    console.log('恢复', amount, '点生命值，当前生命值:', player.health);
}

// 使用
heal(50);
```

#### 题目2.3: 创建检查存活函数
创建一个函数 `checkAlive()`，检查玩家是否存活，如果生命值 <= 0，将 alive 设置为 false。

**答案**:
```javascript
function checkAlive() {
    if (player.health <= 0) {
        player.alive = false;
        player.health = 0;
        console.log('玩家已死亡');
    } else {
        console.log('玩家存活');
    }
}

// 使用
takeDamage(120);
checkAlive();
```

---

### 习题3: 条件与循环

#### 题目3.1: 资源检查
创建一个函数 `hasResource(resourceName)`，检查玩家是否拥有某个资源。

**答案**:
```javascript
function hasResource(resourceName) {
    for (var i = 0; i < player.resources.length; i++) {
        if (player.resources[i] === resourceName) {
            return true;
        }
    }
    return false;
}

// 使用
console.log('是否有木材:', hasResource('wood'));
console.log('是否有黄金:', hasResource('gold'));
```

#### 题目3.2: 资源消耗
创建一个函数 `consumeResource(resourceName)`，消耗一个资源（从数组中移除）。

**答案**:
```javascript
function consumeResource(resourceName) {
    var index = -1;
    for (var i = 0; i < player.resources.length; i++) {
        if (player.resources[i] === resourceName) {
            index = i;
            break;
        }
    }
    if (index !== -1) {
        player.resources.splice(index, 1);
        console.log('消耗了', resourceName);
    } else {
        console.log('没有', resourceName, '可以消耗');
    }
}

// 使用
consumeResource('wood');
consumeResource('gold');
```

#### 题目3.3: 生命值警告
创建一个函数 `checkHealthStatus()`，根据生命值显示不同消息：
- 生命值 > 70: "状态良好"
- 生命值 > 30: "状态一般"
- 生命值 > 0: "状态危险"
- 生命值 <= 0: "已死亡"

**答案**:
```javascript
function checkHealthStatus() {
    if (player.health > 70) {
        console.log('状态良好');
    } else if (player.health > 30) {
        console.log('状态一般');
    } else if (player.health > 0) {
        console.log('状态危险');
    } else {
        console.log('已死亡');
    }
}

// 使用
player.health = 80;
checkHealthStatus();
player.health = 50;
checkHealthStatus();
player.health = 20;
checkHealthStatus();
player.health = 0;
checkHealthStatus();
```

---

### 习题4: jQuery

#### 题目4.1: 创建按钮
在页面上创建一个按钮，点击后显示当前时间。

**答案**:
```javascript
// HTML (假设页面中有一个 id 为 game 的容器)
// <div id="game"></div>

// JavaScript
$('#game').append('<button id="timeButton">显示时间</button>');

$('#timeButton').on('click', function() {
    var now = new Date();
    alert('当前时间: ' + now.toLocaleTimeString());
});
```

#### 题目4.2: 显示资源列表
创建一个列表来显示玩家的资源。

**答案**:
```javascript
// HTML
// <div id="resourceList"></div>

// JavaScript
function displayResources() {
    $('#resourceList').empty(); // 清空列表
    player.resources.forEach(function(resource) {
        $('#resourceList').append('<div>' + resource + '</div>');
    });
}

// 使用
displayResources();
```

#### 题目4.3: 更新生命值显示
创建一个显示生命值的元素，并创建按钮来增加和减少生命值。

**答案**:
```javascript
// HTML
// <div id="healthDisplay">生命值: 100</div>
// <button id="damageButton">受到伤害</button>
// <button id="healButton">恢复生命</button>

// JavaScript
function updateHealthDisplay() {
    $('#healthDisplay').text('生命值: ' + player.health);
}

$('#damageButton').on('click', function() {
    takeDamage(10);
    updateHealthDisplay();
});

$('#healButton').on('click', function() {
    heal(10);
    updateHealthDisplay();
});

// 初始化显示
updateHealthDisplay();
```

---

### 习题5: 状态管理 ($SM)

#### 题目5.1: 保存游戏状态
使用 $SM 保存玩家的名字和生命值。

**答案**:
```javascript
// 保存状态
$SM.set('player.name', '冒险者');
$SM.set('player.health', 100);

// 读取状态
var playerName = $SM.get('player.name');
var playerHealth = $SM.get('player.health');

console.log('玩家:', playerName, '生命值:', playerHealth);
```

#### 题目5.2: 保存资源列表
使用 $SM 保存玩家的资源数组。

**答案**:
```javascript
// 保存资源列表
$SM.set('player.resources', ['wood', 'stone', 'food']);

// 读取资源列表
var resources = $SM.get('player.resources');
console.log('资源:', resources);

// 添加新资源
var currentResources = $SM.get('player.resources');
currentResources.push('water');
$SM.set('player.resources', currentResources);
```

#### 题目5.3: 检查状态是否存在
检查某个状态路径是否存在。

**答案**:
```javascript
// 检查状态是否存在
if ($SM.has('player.name')) {
    console.log('玩家名字已设置');
} else {
    console.log('玩家名字未设置');
}

if ($SM.has('player.inventory')) {
    console.log('背包已设置');
} else {
    console.log('背包未设置');
}
```

---

### 习题6: 事件系统

#### 题目6.1: 订阅和发布事件
创建一个自定义事件 'playerDamaged'，当玩家受伤时触发。

**答案**:
```javascript
// 订阅事件
$.subscribe('playerDamaged', function(e, damageAmount) {
    console.log('事件触发: 玩家受到', damageAmount, '点伤害');
    updateHealthDisplay();
});

// 发布事件
function takeDamageWithEvent(amount) {
    player.health = player.health - amount;
    $.publish('playerDamaged', amount);
    checkAlive();
}

// 使用
takeDamageWithEvent(25);
```

#### 题目6.2: 多个订阅者
创建多个订阅者监听同一个事件。

**答案**:
```javascript
// 订阅者1: 更新UI
$.subscribe('playerDamaged', function(e, damageAmount) {
    console.log('[UI] 更新生命值显示');
    updateHealthDisplay();
});

// 订阅者2: 播放音效
$.subscribe('playerDamaged', function(e, damageAmount) {
    console.log('[音效] 播放受伤音效');
    // audio.play('hurt');
});

// 订阅者3: 记录日志
$.subscribe('playerDamaged', function(e, damageAmount) {
    console.log('[日志] 玩家受到', damageAmount, '点伤害');
});

// 发布事件
takeDamageWithEvent(15);
```

#### 题目6.3: 资源收集事件
创建一个 'resourceCollected' 事件，当收集资源时触发。

**答案**:
```javascript
// 订阅事件
$.subscribe('resourceCollected', function(e, resourceName, amount) {
    console.log('收集了', amount, '个', resourceName);
    // 更新UI
    // 播放音效
});

// 发布事件
function collectResource(resourceName, amount) {
    var currentResources = $SM.get('player.resources') || [];
    for (var i = 0; i < amount; i++) {
        currentResources.push(resourceName);
    }
    $SM.set('player.resources', currentResources);
    $.publish('resourceCollected', resourceName, amount);
}

// 使用
collectResource('wood', 3);
collectResource('stone', 2);
```

---

### 习题7: localStorage

#### 题目7.1: 保存和读取游戏数据
使用 localStorage 保存和读取游戏数据。

**答案**:
```javascript
// 保存游戏数据
function saveGame() {
    var gameData = {
        player: player,
        timestamp: new Date().toISOString()
    };
    localStorage.setItem('adarkroom_save', JSON.stringify(gameData));
    console.log('游戏已保存');
}

// 读取游戏数据
function loadGame() {
    var saveData = localStorage.getItem('adarkroom_save');
    if (saveData) {
        var gameData = JSON.parse(saveData);
        player = gameData.player;
        console.log('游戏已加载');
        console.log('玩家:', player.name, '生命值:', player.health);
    } else {
        console.log('没有找到存档');
    }
}

// 使用
saveGame();
loadGame();
```

#### 题目7.2: 删除存档
创建一个函数来删除存档。

**答案**:
```javascript
function deleteSave() {
    localStorage.removeItem('adarkroom_save');
    console.log('存档已删除');
}

// 使用
deleteSave();
```

#### 题目7.3: 检查存档是否存在
检查是否有存档可以加载。

**答案**:
```javascript
function hasSave() {
    return localStorage.getItem('adarkroom_save') !== null;
}

// 使用
if (hasSave()) {
    console.log('有存档可以加载');
    loadGame();
} else {
    console.log('没有存档，开始新游戏');
}
```

---

### 习题8: 综合练习

#### 题目8.1: 完整的资源收集系统
创建一个完整的资源收集系统，包括：
- 显示当前资源
- 收集资源的按钮
- 消耗资源的按钮
- 使用 $SM 保存状态
- 使用事件系统通知

**答案**:
```javascript
// HTML
// <div id="game">
//     <h2>资源收集</h2>
//     <div id="resourceDisplay"></div>
//     <button id="collectWood">收集木材</button>
//     <button id="collectStone">收集石头</button>
//     <button id="useWood">使用木材</button>
//     <button id="useStone">使用石头</button>
//     <button id="saveButton">保存游戏</button>
//     <button id="loadButton">加载游戏</button>
// </div>

// JavaScript
// 初始化资源
$SM.set('resources.wood', 0);
$SM.set('resources.stone', 0);

// 订阅资源变化事件
$.subscribe('resourceChanged', function(e, resourceName, amount) {
    console.log(resourceName, '变化为:', amount);
    updateResourceDisplay();
});

// 更新资源显示
function updateResourceDisplay() {
    var wood = $SM.get('resources.wood');
    var stone = $SM.get('resources.stone');
    $('#resourceDisplay').html(
        '<p>木材: ' + wood + '</p>' +
        '<p>石头: ' + stone + '</p>'
    );
}

// 收集木材
$('#collectWood').on('click', function() {
    var current = $SM.get('resources.wood');
    var newAmount = current + 1;
    $SM.set('resources.wood', newAmount);
    $.publish('resourceChanged', '木材', newAmount);
});

// 收集石头
$('#collectStone').on('click', function() {
    var current = $SM.get('resources.stone');
    var newAmount = current + 1;
    $SM.set('resources.stone', newAmount);
    $.publish('resourceChanged', '石头', newAmount);
});

// 使用木材
$('#useWood').on('click', function() {
    var current = $SM.get('resources.wood');
    if (current > 0) {
        var newAmount = current - 1;
        $SM.set('resources.wood', newAmount);
        $.publish('resourceChanged', '木材', newAmount);
        console.log('使用了1个木材');
    } else {
        console.log('木材不足');
    }
});

// 使用石头
$('#useStone').on('click', function() {
    var current = $SM.get('resources.stone');
    if (current > 0) {
        var newAmount = current - 1;
        $SM.set('resources.stone', newAmount);
        $.publish('resourceChanged', '石头', newAmount);
        console.log('使用了1个石头');
    } else {
        console.log('石头不足');
    }
});

// 保存游戏
$('#saveButton').on('click', function() {
    var saveData = {
        resources: {
            wood: $SM.get('resources.wood'),
            stone: $SM.get('resources.stone')
        },
        timestamp: new Date().toISOString()
    };
    localStorage.setItem('island_survival_save', JSON.stringify(saveData));
    console.log('游戏已保存');
});

// 加载游戏
$('#loadButton').on('click', function() {
    var saveData = localStorage.getItem('island_survival_save');
    if (saveData) {
        var data = JSON.parse(saveData);
        $SM.set('resources.wood', data.resources.wood);
        $SM.set('resources.stone', data.resources.stone);
        console.log('游戏已加载');
        updateResourceDisplay();
    } else {
        console.log('没有存档');
    }
});

// 初始化显示
updateResourceDisplay();
```

---

## 第四部分：学习检查清单

### 第1周检查清单

**JavaScript基础**
- [ ] 理解 var/let/const 的区别
- [ ] 能够创建和使用对象
- [ ] 能够创建和调用函数
- [ ] 能够使用 if/else 和循环
- [ ] 完成习题1-3

**jQuery基础**
- [ ] 能够使用选择器找到元素
- [ ] 能够修改元素的文本和HTML
- [ ] 能够绑定和触发事件
- [ ] 完成习题4

### 第2周检查清单

**项目特定概念**
- [ ] 理解 $SM 的工作原理
- [ ] 能够使用 $SM 读取和设置状态
- [ ] 理解事件系统的工作原理
- [ ] 能够订阅和发布事件
- [ ] 理解 localStorage 的作用
- [ ] 能够保存和读取数据
- [ ] 完成习题5-7

**调试技能**
- [ ] 能够使用 console.log 调试
- [ ] 能够设置断点调试
- [ ] 能够查看和修改 localStorage
- [ ] 能够理解错误信息

### 第3周检查清单

**实战应用**
- [ ] 能够阅读项目代码
- [ ] 能够修改现有功能
- [ ] 能够添加新功能
- [ ] 完成综合练习8
- [ ] 开始 T-101 任务

---

## 第五部分：AI协作提示

### 向AI提问的最佳实践

#### 1. 理解概念时
```
我正在学习 [概念名称]，请帮我：
1. 用简单的语言解释这个概念
2. 给出2-3个实际应用的例子
3. 在这个项目中哪里用到了这个概念
```

#### 2. 遇到错误时
```
我遇到了这个错误：
[错误信息]

相关代码：
[代码片段]

请帮我：
1. 解释这个错误的原因
2. 提供修复方案
3. 解释如何避免类似错误
```

#### 3. 实现功能时
```
我需要实现 [功能描述]，具体要求：
- 要求1
- 要求2

请帮我：
1. 设计实现方案
2. 逐步提供代码
3. 解释每一步的思路
4. 说明需要修改哪些文件
```

#### 4. 验证代码时
```
这是我写的代码：
[代码]

请帮我检查：
1. 是否实现了需求
2. 是否有逻辑错误
3. 是否有性能问题
4. 是否遵循了项目规范
```

---

## 第六部分：学习资源

### 在线资源
- JavaScript: https://developer.mozilla.org/zh-CN/docs/Web/JavaScript
- jQuery: https://jquery.com/
- 浏览器开发者工具: https://developers.google.com/web/tools/chrome-devtools

### 项目内部资源
- [项目概览](../01_project_overview.md)
- [开发计划](../../plans/README.md)
- [项目规则](../../../CLAUDE.md)

---

## 第七部分：常见问题

### Q1: 我需要学习所有JavaScript吗？
**A**: 不需要。只需要学习本指南列出的必需知识点。其他高级特性可以在需要时再学。

### Q2: 习题答案看不懂怎么办？
**A**:
1. 先看答案，理解每一行的作用
2. 让AI解释不理解的部分
3. 自己重新写一遍，不看答案
4. 运行并验证结果

### Q3: 如何知道我掌握了某个知识点？
**A**:
1. 能够用自己的话解释这个概念
2. 能够不看答案完成习题
3. 能够在项目中找到相关应用
4. 能够自己写一个类似的例子

### Q4: 学习进度慢怎么办？
**A**:
- 不要着急，理解比速度更重要
- 每天坚持学习，即使只有30分钟
- 遇到困难时及时向AI求助
- 记录学习笔记，定期回顾

### Q5: 可以跳过某些知识点吗？
**A**: 不建议。本指南列出的都是必需的知识点，跳过可能会导致后续学习困难。

---

## 附录：快速参考

### JavaScript 速查表
```javascript
// 变量
var name = 'value';
let name = 'value';
const name = 'value';

// 对象
var obj = { key: 'value' };
obj.key = 'new value';
obj['key'] = 'new value';

// 数组
var arr = [1, 2, 3];
arr.push(4);
arr.pop();
arr.length;

// 函数
function name() {}
name();

// 条件
if (condition) {} else {}

// 循环
for (var i = 0; i < 10; i++) {}
while (condition) {}
```

### jQuery 速查表
```javascript
// 选择器
$('#id')
$('.class')
$('tag')

// DOM操作
.text('内容')
.html('<span>内容</span>')
.val('值')
.show()
.hide()
.append('<div>内容</div>')
.remove()

// 事件
.on('click', function() {})
.trigger('click')
```

### $SM 速查表
```javascript
$SM.get('path.to.value')
$SM.set('path.to.value', newValue)
$SM.has('path.to.value')
```

### 事件系统速查表
```javascript
$.subscribe('event_name', handler)
$.publish('event_name', data)
```

### localStorage 速查表
```javascript
localStorage.setItem('key', 'value')
localStorage.getItem('key')
localStorage.removeItem('key')
JSON.stringify(obj)
JSON.parse(str)
```

---

*文档创建: 2026-03-28*
*最后更新: 2026-03-28*
