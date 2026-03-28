# 学习文档索引

本目录包含对 A Dark Room 项目的学习记录。

---

## 文档列表

| 文件 | 内容 | 更新日期 |
|------|------|----------|
| [01_project_overview.md](01_project_overview.md) | 项目概览、技术栈分析、核心模块架构、代码审核结果 | 2026-03-28 |
| [02_conversation_log.md](02_conversation_log.md) | 对话记录 | 2026-03-28 |
| [03_thoughts.md](03_thoughts.md) | 开发思考记录 | 2026-03-28 |
| [04_mvp_plan.md](04_mvp_plan.md) | MVP 开发计划和策略 | 2026-03-28 |
| [05_island_survival_design.md](05_island_survival_design.md) | 荒岛求生设计文档 | 2026-03-28 |

---

## 实践练习

| 文件 | 内容 | 更新日期 |
|------|------|----------|
| [practices/essential_knowledge_and_exercises.md](practices/essential_knowledge_and_exercises.md) | 必备知识与习题练习 | 2026-03-28 |

---

## 开发计划

详细的任务分解和开发计划请查看 [../plans/README.md](../plans/README.md)

---

## 快速参考

### 项目结构
```
script/
├── engine.js         # 游戏引擎
├── state_manager.js  # 状态管理 ($SM)
├── room.js           # 房间模块
├── outside.js        # 村庄模块
├── world.js          # 世界探索
├── path.js           # 路径/准备
├── ship.js           # 飞船
└── space.js          # 太空
```

### 核心概念
- **$SM**: State Manager，全局状态管理
- **$.subscribe/publish**: 事件通信系统
- **localStorage**: 存档持久化

### 代码审核
详细的代码审核报告请查看 [../code_review_report.md](../code_review_report.md)

**审核要点**:
- 🔴 高危: eval() 使用风险（需立即修复）
- 🟡 中危: 代码现代化程度低、错误处理不足
- ✅ 优点: 模块化设计良好、状态管理统一、国际化完善

**综合评分**: ⭐⭐⭐☆☆ (3/5)

---

*由 Claude Code 维护*
