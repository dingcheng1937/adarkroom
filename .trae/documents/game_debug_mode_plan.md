# 游戏快速测试功能实现计划

## 目标

实现游戏快速测试功能，包括：

1. 调快资源获取速度
2. 快速获得各种装备和物品
3. 方便测试游戏各个阶段

## 实现方案

### 方案概述

创建一个开发者调试控制台（Debug Console），提供以下功能：

* 一键添加大量资源

* 调整游戏速度（时间加速）

* 快速解锁建筑和功能

* 快速获得装备和物品

* 重置游戏状态

### 具体实现步骤

#### 步骤1：创建调试控制台模块

* **文件位置**: `script/debug.js`

* **功能**:

  * 创建调试面板UI

  * 提供调试按钮和输入框

  * 集成到游戏界面中

#### 步骤2：实现资源快速获取功能

* **功能**:

  * 添加"添加资源"按钮组，每个资源类型一个按钮

  * 提供"添加所有资源"按钮

  * 支持自定义数量输入

* **实现方式**:

  * 使用 `$SM.add('stores["resource"]', amount)` 来添加资源

  * 遍历 `Resources.TYPES` 中的所有资源类型

#### 步骤3：实现游戏速度调整功能

* **功能**:

  * 提供速度倍率选择（1x, 2x, 5x, 10x）

  * 调整收入收集频率

  * 调整冷却时间

* **实现方式**:

  * 修改 `Engine.setTimeout` 的行为

  * 调整 `$SM.collectIncome` 的调用间隔

  * 修改按钮的冷却时间

#### 步骤4：实现快速解锁功能

* **功能**:

  * 一键解锁所有建筑

  * 一键解锁所有功能

  * 快速升级建筑到最高级

* **实现方式**:

  * 使用 `$SM.set('game.buildings["building"]', max)` 来设置建筑数量

  * 使用 `$SM.set('features.location.room', true)` 等来解锁功能

#### 步骤5：实现装备快速获取功能

* **功能**:

  * 一键添加所有武器和护甲

  * 一键添加所有特殊物品

  * 快速填充外出装备（outfit）

* **实现方式**:

  * 使用 `$SM.add('stores["item"]', amount)` 来添加物品

  * 直接设置 `Path.outfit` 来配置外出装备

#### 步骤6：实现工人快速配置功能

* **功能**:

  * 一键添加所有工人

  * 调整工人数量

  * 调整工人产出倍率

* **实现方式**:

  * 使用 `$SM.set('game.workers["worker"]', num)` 来设置工人数量

  * 修改 `Outside._INCOME` 中的产出值

#### 步骤7：实现游戏状态重置功能

* **功能**:

  * 重置所有资源

  * 重置所有建筑

  * 重置所有工人

  * 完全重置游戏（重新开始）

* **实现方式**:

  * 使用 `$SM.remove()` 来删除状态

  * 使用 `Engine.resetGame()` 来完全重置

#### 步骤8：集成到游戏界面

* **功能**:

  * 在界面右上角添加调试按钮

  * 点击后显示/隐藏调试面板

  * 调试面板可拖动

* **实现方式**:

  * 在 `index.html` 中添加调试控制台脚本引用

  * 在 `Header` 模块中添加调试按钮

### 文件结构

```
script/
  debug.js          # 调试控制台主模块
css/
  debug.css         # 调试面板样式
```

### 技术细节

#### 资源快速获取

```javascript
function addResource(resourceId, amount) {
    $SM.add('stores["' + resourceId + '"]', amount);
}

function addAllResources(amount) {
    var allResources = Resources.getAllIds();
    for (var i = 0; i < allResources.length; i++) {
        addResource(allResources[i], amount);
    }
}
```

#### 游戏速度调整

```javascript
var timeMultiplier = 1;

function setTimeMultiplier(multiplier) {
    timeMultiplier = multiplier;
    // 修改收入收集间隔
    Engine._incomeTimeout = Engine.setTimeout($SM.collectIncome, 1000 / multiplier);
}
```

#### 快速解锁建筑

```javascript
function unlockAllBuildings() {
    for (var building in Room.Craftables) {
        if (Room.Craftables[building].type === 'building') {
            var max = Room.Craftables[building].maximum;
            $SM.set('game.buildings["' + building + '"]', max);
        }
    }
}
```

#### 快速获得装备

```javascript
function addAllEquipment() {
    var equipment = [
        'bone spear', 'iron sword', 'steel sword', 'rifle',
        'laser rifle', 'plasma rifle', 'bolas',
        'leather armour', 'iron armour', 'steel armour', 'kinetic armour',
        'rucksack', 'wagon', 'convoy', 'cargo drone'
    ];
    for (var i = 0; i < equipment.length; i++) {
        $SM.add('stores["' + equipment[i] + '"]', 1);
    }
}
```

### 使用方式

1. 在游戏界面右上角点击"调试"按钮
2. 调试面板会显示在屏幕上
3. 点击相应的按钮来执行调试操作
4. 可以拖动调试面板到任意位置

### 安全性考虑

* 调试功能仅在开发模式下启用

* 通过 `Engine.options.debug` 来控制是否显示调试按钮

* 正式版本中不包含调试功能

### 测试计划

1. 测试资源添加功能是否正常工作
2. 测试游戏速度调整是否影响所有计时器
3. 测试快速解锁是否正确解锁所有功能
4. 测试装备获取是否正确添加到背包
5. 测试重置功能是否正确重置游戏状态

### 注意事项

1. 调试功能会破坏游戏平衡，仅供测试使用
2. 使用调试功能后可能需要重新开始游戏才能获得正常体验
3. 某些功能可能需要特定的前置条件才能正常工作
4. 建议在测试前保存游戏进度

## 实现优先级

1. **高优先级**:

   * 资源快速获取

   * 装备快速获取

   * 快速解锁建筑

2. **中优先级**:

   * 游戏速度调整

   * 工人快速配置

3. **低优先级**:

   * 游戏状态重置

   * UI优化

## 后续扩展

1. 添加预设场景（如：早期游戏、中期游戏、晚期游戏）
2. 添加自动化测试脚本
3. 添加性能监控工具
4. 添加日志查看器

