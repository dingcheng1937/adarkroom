// 测试环境设置
// 模拟全局对象

// 模拟 jQuery
import jquery from 'jquery';
global.$ = jquery;
global.jQuery = jquery;

// 翻译函数 mock
global._ = (str) => str;

// 模拟 localStorage
const localStorageMock = {
    store: {},
    getItem: function(key) { return this.store[key] || null; },
    setItem: function(key, value) { this.store[key] = String(value); },
    removeItem: function(key) { delete this.store[key]; },
    clear: function() { this.store = {}; },
    get length() { return Object.keys(this.store).length; },
    key: function(i) { return Object.keys(this.store)[i] || null; }
};
global.localStorage = localStorageMock;

// 模拟 Game 对象 (项目核心对象)
global.Game = {
    options: {},
    events: [],
    addItem: function() {},
    removeItem: function() {}
};

// 模拟 Engine 对象
global.Engine = {
    log: function() {},
    getSpeed: function() { return 1; },
    setSpeed: function() {}
};

// 模拟 Button 对象
global.Button = {
    createState: function() {}
};

// 模拟 State 对象
global.State = {
    get: function() {},
    set: function() {}
};

// 模拟 AudioEngine 对象
global.AudioEngine = {
    playSound: function() {},
    playMusic: function() {},
    stopMusic: function() {}
};

// 加载项目模块
// 由于项目使用 ES5 风格，我们直接在这里定义 Resources 对象
// 在实际运行时这些由 script 标签加载

global.Resources = {
    TYPES: {
        BASIC: ['wood', 'stone', 'palm_leaf', 'rope', 'shell', 'leather', 'bait'],
        FOOD: ['fish', 'coconut', 'fruit', 'dried_fish'],
        SURVIVAL: ['water'],
        MEDICAL: ['medicine', 'healing_salve'],
        ADVANCED: ['iron', 'salvage', 'torch'],
        RARE: ['gold', 'gem'],
        SPECIAL: ['charm', 'compass', 'radio', 'flare_gun']
    },

    NAMES: {
        'wood': '木材',
        'stone': '石头',
        'palm_leaf': '棕榈叶',
        'rope': '绳索',
        'shell': '贝壳',
        'leather': '皮革',
        'bait': '诱饵',
        'fish': '鱼',
        'coconut': '椰子',
        'fruit': '水果',
        'dried_fish': '干鱼',
        'water': '淡水',
        'medicine': '草药',
        'healing_salve': '治疗药膏',
        'iron': '铁矿',
        'salvage': '漂流物',
        'torch': '火把',
        'gold': '金币',
        'gem': '宝石',
        'charm': '护身符',
        'compass': '指南针',
        'radio': '无线电',
        'flare_gun': '信号枪'
    },

    DESCRIPTIONS: {
        'wood': '从岛上收集的木材，用于建造和制作',
        'stone': '海滩和山上的石头，用于制作工具',
        'palm_leaf': '从棕榈树收集的叶子，用途广泛',
        'rope': '用棕榈叶编织的绳索',
        'shell': '海滩上拾取的贝壳，可以制作装饰品',
        'leather': '加工后的皮革材料',
        'bait': '用于陷阱的诱饵',
        'fish': '新鲜的鱼，主要食物来源',
        'coconut': '椰子，可以解渴和充饥',
        'fruit': '从丛林采集的水果',
        'dried_fish': '晒干的鱼，可以长期保存',
        'water': '淡水，生存必需品',
        'medicine': '岛上的草药，可以治疗伤势',
        'healing_salve': '用草药制作的治疗药膏',
        'iron': '岛上发现的铁矿',
        'salvage': '海难漂流来的物品',
        'torch': '火把，照亮黑暗的地方',
        'gold': '金币，可用于交易',
        'gem': '珍贵的宝石',
        'charm': '神秘的护身符，带来好运',
        'compass': '指南针，帮助辨别方向',
        'radio': '无线电设备，可能接收到信号',
        'flare_gun': '信号枪，可以发射求救信号'
    },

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

    FOOD_VALUE: {
        'fish': 15,
        'coconut': 10,
        'fruit': 8,
        'dried_fish': 20
    },

    HEAL_VALUE: {
        'medicine': 10,
        'healing_salve': 25
    },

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

    REMOVED_RESOURCES: ['steel', 'sulphur', 'bullets'],

    getName: function(id) {
        return this.NAMES[id] || id;
    },

    getDescription: function(id) {
        return this.DESCRIPTIONS[id] || '';
    },

    getIcon: function(id) {
        return this.ICONS[id] || '❓';
    },

    getType: function(id) {
        for (var type in this.TYPES) {
            if (this.TYPES[type].indexOf(id) !== -1) {
                return type;
            }
        }
        return 'UNKNOWN';
    },

    isFood: function(id) {
        return this.TYPES.FOOD.indexOf(id) !== -1;
    },

    isMedical: function(id) {
        return this.TYPES.MEDICAL.indexOf(id) !== -1;
    },

    getAllIds: function() {
        var allIds = [];
        for (var type in this.TYPES) {
            allIds = allIds.concat(this.TYPES[type]);
        }
        return allIds;
    },

    convertLegacy: function(legacyId) {
        return this.LEGACY_MAPPING[legacyId] || legacyId;
    },

    exists: function(id) {
        return this.NAMES.hasOwnProperty(id);
    }
};
