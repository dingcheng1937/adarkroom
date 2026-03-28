# 资源映射表

**版本**: 1.0
**更新日期**: 2026-03-28

---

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
| leather | leather | leather | 皮革 | 保留 |
| bait | bait | bait | 诱饵 | 保留 |
| cured meat | dried_fish | cured meat | 干鱼 | 替换 |
| bullets | - | bullets | (移除) | - |
| torch | torch | torch | 火把 | 保留 |
| medicine | medicine | medicine | 草药 | 保留 |

## 新增资源

| 资源ID | 名称 | 类型 | 说明 |
|--------|------|------|------|
| coconut | 椰子 | 食物 | 可从棕榈树获取 |
| water | 淡水 | 生存 | 必需的生存资源 |
| fruit | 水果 | 食物 | 从丛林采集 |
| healing_salve | 治疗药膏 | 医疗 | 由草药制作 |
| gold | 金币 | 稀有 | 交易货币 |
| gem | 宝石 | 稀有 | 稀有发现 |

## 食物资源

| 旧资源ID | 新资源ID | 说明 |
|----------|----------|------|
| meat | fish | 主食 |
| cured meat | dried_fish | 干鱼 |
| - | coconut | 椰子 |
| - | fruit | 水果 |

## 特殊物品

| 旧物品ID | 新物品ID | 说明 |
|----------|----------|------|
| charm | charm | 护身符(保留) |
| compass | compass | 指南针(保留) |
| alien alloy | gold | 金币 |
| laser pistol | flare_gun | 信号枪 |
| holographic transceiver | radio | 无线电 |

## 工人产出映射

| 旧工人ID | 新工人ID | 旧产出 | 新产出 |
|----------|----------|--------|--------|
| gatherer | gatherer | wood | wood |
| hunter | fisher | fur, meat | palm_leaf, fish |
| trapper | trapper | meat→bait | fish→bait |
| tanner | weaver | fur→leather | palm_leaf→rope |
| charcutier | dryer | meat+cured meat | fish→dried_fish |
| iron miner | iron_miner | iron | iron |
| coal miner | salvager | coal | salvage |
| sulphur miner | - | (移除) | - |
| steelworker | - | (移除) | - |
| armourer | - | (移除) | - |

## 陷阱掉落映射

| 旧掉落 | 新掉落 | 概率 |
|--------|--------|------|
| fur | palm_leaf | 50% |
| meat | fish | 25% |
| scales | shell | 10% |
| teeth | stone | 8% |
| cloth | rope | 7% |
| charm | charm | 0.5% |

## 建筑配方映射

| 旧建筑 | 新建筑 | 旧配方 | 新配方 |
|--------|--------|--------|--------|
| hut | hut | wood×4 | wood×4 |
| trap | trap | wood×1 | wood×1 |
| cart | cart | wood×10, iron×1 | wood×10, iron×1 |
| hut | hut | wood×10, fur×5 | wood×10, palm_leaf×5 |
| lodge | lodge | wood×20, fur×10, meat×5 | wood×20, palm_leaf×10, fish×5 |
| tannery | workshop | wood×20, fur×10 | wood×20, palm_leaf×10 |
| smokehouse | drying_rack | wood×20, meat×10 | wood×20, fish×10 |
| iron mine | iron_mine | wood×20, cured meat×5 | wood×20, dried_fish×5 |
| coal mine | salvage_site | wood×20, cured meat×5 | wood×20, dried_fish×5 |
| sulphur mine | - | (移除) | - |
| steelworks | - | (移除) | - |
| armoury | - | (移除) | - |

## 资源分类

```
资源
├── 基础资源 (BASIC)
│   ├── wood (木材)
│   ├── stone (石头)
│   ├── palm_leaf (棕榈叶)
│   ├── rope (绳索)
│   └── shell (贝壳)
├── 食物 (FOOD)
│   ├── fish (鱼)
│   ├── coconut (椰子)
│   ├── fruit (水果)
│   └── dried_fish (干鱼)
├── 生存资源 (SURVIVAL)
│   └── water (淡水)
├── 医疗资源 (MEDICAL)
│   ├── medicine (草药)
│   └── healing_salve (治疗药膏)
├── 高级资源 (ADVANCED)
│   ├── iron (铁矿)
│   ├── salvage (漂流物)
│   ├── leather (皮革)
│   └── bait (诱饵)
└── 特殊物品 (SPECIAL)
    ├── charm (护身符)
    ├── compass (指南针)
    ├── radio (无线电)
    ├── flare_gun (信号枪)
    ├── gold (金币)
    └── gem (宝石)
```

---

*最后更新: 2026-03-28*
