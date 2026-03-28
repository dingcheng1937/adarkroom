# T-601: CSS 主题

**阶段**: Phase 6 - UI与优化
**优先级**: P2
**预计时间**: 2小时
**依赖**: T-503

---

## 任务描述

创建荒岛求生主题的 CSS 样式，替换原有的暗室主题。

---

## 实现步骤

### Step 1: 创建主题文件

创建 `css/island.css`：

```css
/* === 荒岛求生主题 === */

/* 基础颜色 */
:root {
    --color-beach: #f4d03f;
    --color-ocean: #3498db;
    --color-jungle: #27ae60;
    --color-rock: #7f8c8d;
    --color-sunset: #e74c3c;
    --color-night: #2c3e50;
    --color-text: #2c3e50;
    --color-text-light: #ecf0f1;
}

/* 全局背景 */
body {
    background: linear-gradient(180deg, #87ceeb 0%, #f4d03f 100%);
    background-attachment: fixed;
    font-family: 'Microsoft YaHei', sans-serif;
    color: var(--color-text);
    transition: background 1s ease;
}

/* 夜间主题 */
body.night {
    background: linear-gradient(180deg, #1a1a2e 0%, #16213e 100%);
    color: var(--color-text-light);
}

body.dawn {
    background: linear-gradient(180deg, #ffe4b5 0%, #ff8c00 100%);
}

body.dusk {
    background: linear-gradient(180deg, #ff8c00 0%, #e74c3c 100%);
}

body.storm {
    background: linear-gradient(180deg, #2f4f4f 0%, #1a1a2e 100%);
}

/* 头部导航 */
#header {
    background: rgba(255, 255, 255, 0.9);
    border-bottom: 2px solid var(--color-ocean);
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

body.night #header {
    background: rgba(44, 62, 80, 0.9);
}

/* 位置标签 */
.location-btn {
    background: var(--color-ocean);
    color: white;
    border: none;
    padding: 10px 20px;
    margin: 0 5px;
    border-radius: 5px;
    cursor: pointer;
    transition: all 0.3s ease;
}

.location-btn:hover {
    background: var(--color-jungle);
    transform: translateY(-2px);
}

.location-btn.active {
    background: var(--color-sunset);
}

/* 主要内容区 */
#content {
    background: rgba(255, 255, 255, 0.8);
    border-radius: 10px;
    margin: 20px;
    padding: 20px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

body.night #content {
    background: rgba(44, 62, 80, 0.8);
}

/* 按钮样式 */
.button {
    background: linear-gradient(135deg, var(--color-ocean), var(--color-jungle));
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 25px;
    cursor: pointer;
    font-size: 14px;
    transition: all 0.3s ease;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
}

.button:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
}

.button:active {
    transform: translateY(0);
}

.button:disabled {
    background: #bdc3c7;
    cursor: not-allowed;
    transform: none;
}

/* 资源显示 */
#stores {
    background: rgba(244, 208, 63, 0.3);
    border-radius: 10px;
    padding: 15px;
    margin: 10px 0;
}

.storeRow {
    display: flex;
    justify-content: space-between;
    padding: 5px 10px;
    border-bottom: 1px solid rgba(0, 0, 0, 0.1);
}

.row_key {
    font-weight: bold;
}

.row_val {
    color: var(--color-ocean);
}

/* 事件弹窗 */
#eventPanel {
    background: rgba(255, 255, 255, 0.95);
    border: 3px solid var(--color-sunset);
    border-radius: 15px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
}

body.night #eventPanel {
    background: rgba(44, 62, 80, 0.95);
}

.eventTitle {
    color: var(--color-sunset);
    font-size: 24px;
    font-weight: bold;
    text-align: center;
    padding: 20px;
    border-bottom: 2px solid var(--color-beach);
}

.eventText {
    padding: 20px;
    line-height: 1.8;
}

/* 生存状态栏 */
#survival-status {
    position: fixed;
    top: 60px;
    right: 20px;
    background: rgba(255, 255, 255, 0.9);
    border-radius: 10px;
    padding: 15px;
    min-width: 150px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

body.night #survival-status {
    background: rgba(44, 62, 80, 0.9);
}

.status-label {
    font-size: 12px;
    margin-bottom: 3px;
    display: flex;
    justify-content: space-between;
}

.status-bar {
    height: 8px;
    background: #ecf0f1;
    border-radius: 4px;
    overflow: hidden;
    margin-bottom: 8px;
}

.status-bar-fill {
    height: 100%;
    border-radius: 4px;
    transition: width 0.5s ease;
}

#hungerBar { background: linear-gradient(90deg, #f39c12, #e67e22); }
#thirstBar { background: linear-gradient(90deg, #3498db, #2980b9); }
#healthBar { background: linear-gradient(90deg, #e74c3c, #c0392b); }

.status-bar-fill.critical {
    animation: pulse-critical 1s infinite;
}

@keyframes pulse-critical {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
}

/* 世界地图 */
#world-map {
    background: #ecf0f1;
    border-radius: 10px;
    overflow: hidden;
}

.tile {
    transition: background 0.3s ease;
}

.tile.beach { background: #f4d03f; }
.tile.jungle { background: #27ae60; }
.tile.rocks { background: #7f8c8d; }
.tile.swamp { background: #5d6d7e; }
.tile.mountain { background: #6c3483; }
.tile.water { background: #5dade2; }
.tile.deep-water { background: #2471a3; }

.tile.landmark {
    border: 2px solid #e74c3c;
    animation: landmark-glow 2s infinite;
}

@keyframes landmark-glow {
    0%, 100% { box-shadow: 0 0 5px #e74c3c; }
    50% { box-shadow: 0 0 15px #e74c3c; }
}

/* 通知消息 */
.notification {
    background: rgba(39, 174, 96, 0.9);
    color: white;
    padding: 10px 20px;
    border-radius: 5px;
    margin: 5px 0;
    animation: slide-in 0.3s ease;
}

@keyframes slide-in {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
}

.notification.warning {
    background: rgba(231, 76, 60, 0.9);
}

/* 响应式设计 */
@media (max-width: 768px) {
    #survival-status {
        position: relative;
        top: 0;
        right: 0;
        margin: 10px 0;
    }

    #content {
        margin: 10px;
        padding: 15px;
    }

    .button {
        padding: 8px 15px;
        font-size: 12px;
    }
}
```

### Step 2: 修改 HTML 引入新样式

修改 `index.html`：

```html
<head>
    <!-- ... 其他样式 ... -->
    <link rel="stylesheet" href="css/main.css">
    <link rel="stylesheet" href="css/island.css">
</head>
```

---

## 验证方案

### 单元测试

不适用（CSS 样式）

### 人工验证清单

- [ ] 背景显示海滩/天空渐变
- [ ] 夜晚背景变暗
- [ ] 按钮样式现代化
- [ ] 资源显示清晰
- [ ] 状态条颜色正确
- [ ] 事件弹窗美观
- [ ] 地图地形颜色正确
- [ ] 响应式设计工作

---

## 完成标准

- 新主题 CSS 已创建
- 样式在所有模块正确应用
- 昼夜变化反映在 UI 上
- 移动端显示正确

---

## 输出产物

- `css/island.css`
- `index.html` (已修改)
