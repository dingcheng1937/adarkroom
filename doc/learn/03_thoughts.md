# 开发思考记录

**项目**: A Dark Room
**日期**: 2026-03-28

---

## 思考 1: 模块通信机制

### 问题
各游戏模块 (room, outside, world 等) 如何通信？

### 分析
查看 `engine.js` 中的事件系统:

```javascript
// 事件订阅
$.subscribe('state.change', handler);

// 事件发布
$.publish('state.change', data);
```

### 结论
使用 jQuery Callbacks 实现的发布/订阅模式:
- 解耦模块间依赖
- 支持一对多通知
- 状态变更自动广播

---

## 思考 2: 存档系统设计

### 问题
如何实现跨会话的游戏进度保存？

### 分析
`state_manager.js` 实现了:
1. 所有状态变更自动写入 localStorage
2. 支持嵌套路径访问
3. 版本迁移机制处理存档兼容

### 结论
存档系统设计精巧:
- 透明持久化，开发者无需手动保存
- 路径系统方便组织复杂状态
- 版本迁移保证存档兼容性

---

## 思考 3: 游戏进度控制

### 问题
如何控制玩家的进度和解锁？

### 分析
通过 `$SM` 状态标记:
- `game.room.fire` - 是否有火
- `features.location.outside` - 是否解锁室外
- `features.location.world` - 是否解锁世界地图

### 结论
使用布尔标记控制游戏进度:
- 简单直观
- 易于扩展
- 支持非线性解锁

---

*持续记录中*
