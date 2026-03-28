/**
 * 资源常量定义模块
 * 定义荒岛求生游戏中所有资源的ID、名称、分类和描述
 */

var Resources = {
    // 资源类型分类
    TYPES: {
        // 基础资源 - 用于建造和制作
        BASIC: ['wood', 'stone', 'palm_leaf', 'rope', 'shell', 'leather', 'bait'],

        // 食物资源 - 维持生存
        FOOD: ['fish', 'coconut', 'fruit', 'dried_fish'],

        // 生存资源 - 必需品
        SURVIVAL: ['water'],

        // 医疗资源 - 治疗用
        MEDICAL: ['medicine', 'healing_salve'],

        // 高级资源 - 稀有材料
        ADVANCED: ['iron', 'salvage', 'torch'],

        // 稀有物品 - 交易和特殊用途
        RARE: ['gold', 'gem'],

        // 特殊物品 - 独特功能
        SPECIAL: ['charm', 'compass', 'radio', 'flare_gun']
    },

    // 资源显示名称 (中文)
    NAMES: {
        // 基础资源
        'wood': '木材',
        'stone': '石头',
        'palm_leaf': '棕榈叶',
        'rope': '绳索',
        'shell': '贝壳',
        'leather': '皮革',
        'bait': '诱饵',

        // 食物
        'fish': '鱼',
        'coconut': '椰子',
        'fruit': '水果',
        'dried_fish': '干鱼',

        // 生存资源
        'water': '淡水',

        // 医疗资源
        'medicine': '草药',
        'healing_salve': '治疗药膏',

        // 高级资源
        'iron': '铁矿',
        'salvage': '漂流物',
        'torch': '火把',

        // 稀有物品
        'gold': '金币',
        'gem': '宝石',

        // 特殊物品
        'charm': '护身符',
        'compass': '指南针',
        'radio': '无线电',
        'flare_gun': '信号枪'
    },

    // 资源描述
    DESCRIPTIONS: {
        // 基础资源
        'wood': '从岛上收集的木材，用于建造和制作',
        'stone': '海滩和山上的石头，用于制作工具',
        'palm_leaf': '从棕榈树收集的叶子，用途广泛',
        'rope': '用棕榈叶编织的绳索',
        'shell': '海滩上拾取的贝壳，可以制作装饰品',
        'leather': '加工后的皮革材料',
        'bait': '用于陷阱的诱饵',

        // 食物
        'fish': '新鲜的鱼，主要食物来源',
        'coconut': '椰子，可以解渴和充饥',
        'fruit': '从丛林采集的水果',
        'dried_fish': '晒干的鱼，可以长期保存',

        // 生存资源
        'water': '淡水，生存必需品',

        // 医疗资源
        'medicine': '岛上的草药，可以治疗伤势',
        'healing_salve': '用草药制作的治疗药膏',

        // 高级资源
        'iron': '岛上发现的铁矿',
        'salvage': '海难漂流来的物品',
        'torch': '火把，照亮黑暗的地方',

        // 稀有物品
        'gold': '金币，可用于交易',
        'gem': '珍贵的宝石',

        // 特殊物品
        'charm': '神秘的护身符，带来好运',
        'compass': '指南针，帮助辨别方向',
        'radio': '无线电设备，可能接收到信号',
        'flare_gun': '信号枪，可以发射求救信号'
    },

    // 资源图标 (emoji 或 CSS 类名)
    ICONS: {
        'wood': '🪵',
        'stone': '🪨',
        'palm_leaf': '🌴',
        'rope': '🪢',
        'shell': '🐚',
        'leather': '🟤',
        'bait': '🪱',
        'fish': '🐟',
        'coconut': '🥥',
        'fruit': '🍎',
        'dried_fish': '🍣',
        'water': '💧',
        'medicine': '🌿',
        'healing_salve': '💊',
        'iron': '⛏️',
        'salvage': '📦',
        'torch': '🔦',
        'gold': '🪙',
        'gem': '💎',
        'charm': '🔮',
        'compass': '🧭',
        'radio': '📻',
        'flare_gun': '🚨'
    },

    // 资源最大堆叠数量
    MAX_STACK: {
        'wood': 500,
        'stone': 200,
        'palm_leaf': 200,
        'rope': 100,
        'shell': 100,
        'leather': 50,
        'bait': 50,
        'fish': 100,
        'coconut': 50,
        'fruit': 50,
        'dried_fish': 100,
        'water': 100,
        'medicine': 50,
        'healing_salve': 20,
        'iron': 100,
        'salvage': 100,
        'torch': 20,
        'gold': 1000,
        'gem': 50,
        'charm': 10,
        'compass': 1,
        'radio': 1,
        'flare_gun': 1
    },

    // 食物饱食度恢复
    FOOD_VALUE: {
        'fish': 15,
        'coconut': 10,
        'fruit': 8,
        'dried_fish': 20
    },

    // 医疗物品治疗效果
    HEAL_VALUE: {
        'medicine': 10,
        'healing_salve': 25
    },

    // 旧资源到新资源的映射 (用于迁移)
    LEGACY_MAPPING: {
        'fur': 'palm_leaf',
        'meat': 'fish',
        'scales': 'shell',
        'teeth': 'stone',
        'cloth': 'rope',
        'coal': 'salvage',
        'cured meat': 'dried_fish',
        'alien alloy': 'gold',
        'laser pistol': 'flare_gun',
        'holographic transceiver': 'radio'
    },

    // 已移除的资源
    REMOVED_RESOURCES: ['steel', 'sulphur', 'bullets'],

    /**
     * 获取资源名称
     * @param {string} id - 资源ID
     * @returns {string} 资源名称
     */
    getName: function(id) {
        return this.NAMES[id] || id;
    },

    /**
     * 获取资源描述
     * @param {string} id - 资源ID
     * @returns {string} 资源描述
     */
    getDescription: function(id) {
        return this.DESCRIPTIONS[id] || '';
    },

    /**
     * 获取资源图标
     * @param {string} id - 资源ID
     * @returns {string} 资源图标
     */
    getIcon: function(id) {
        return this.ICONS[id] || '❓';
    },

    /**
     * 获取资源类型
     * @param {string} id - 资源ID
     * @returns {string} 资源类型
     */
    getType: function(id) {
        for (var type in this.TYPES) {
            if (this.TYPES[type].indexOf(id) !== -1) {
                return type;
            }
        }
        return 'UNKNOWN';
    },

    /**
     * 检查资源是否为食物
     * @param {string} id - 资源ID
     * @returns {boolean}
     */
    isFood: function(id) {
        return this.TYPES.FOOD.indexOf(id) !== -1;
    },

    /**
     * 检查资源是否为医疗物品
     * @param {string} id - 资源ID
     * @returns {boolean}
     */
    isMedical: function(id) {
        return this.TYPES.MEDICAL.indexOf(id) !== -1;
    },

    /**
     * 获取所有资源ID
     * @returns {string[]} 所有资源ID列表
     */
    getAllIds: function() {
        var allIds = [];
        for (var type in this.TYPES) {
            allIds = allIds.concat(this.TYPES[type]);
        }
        return allIds;
    },

    /**
     * 转换旧资源ID为新资源ID
     * @param {string} legacyId - 旧资源ID
     * @returns {string} 新资源ID (如果不存在映射则返回原ID)
     */
    convertLegacy: function(legacyId) {
        return this.LEGACY_MAPPING[legacyId] || legacyId;
    },

    /**
     * 检查资源是否存在
     * @param {string} id - 资源ID
     * @returns {boolean}
     */
    exists: function(id) {
        return this.NAMES.hasOwnProperty(id);
    }
};
