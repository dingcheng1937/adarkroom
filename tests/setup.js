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
// 由于项目使用 ES5 风格，我们直接在这里定义对象
// 在实际运行时这些由 script 标签加载

// World 模块定义（地形系统测试所需）
global.World = {
  RADIUS: 30,
  VILLAGE_POS: [30, 30],
  TILE: {
    EMPTY: 0,
    BEACH: 1,
    JUNGLE: 2,
    ROCKS: 3,
    SWAMP: 4,
    MOUNTAIN: 5,
    WATER: 6,
    DEEP_WATER: 7,
    VILLAGE: 'A',
    IRON_MINE: 'I',
    COAL_MINE: 'C',
    SULPHUR_MINE: 'S',
    ROAD: '#',
    HOUSE: 'H',
    CAVE: 'V',
    TOWN: 'O',
    CITY: 'Y',
    OUTPOST: 'P',
    SHIP: 'W',
    BOREHOLE: 'B',
    BATTLEFIELD: 'F',
    CACHE: 'U',
    EXECUTIONER: 'X',
    // 新增岛屿地标
    FRESH_WATER: 'D',
    ABANDONED_CAMP: 'M',
    SHIPWRECK: 'K',
    NATIVE_VILLAGE: 'N',
    RUINS: 'R',
    LIGHTHOUSE: 'L',
    ISLAND: 'J',
    DEEP_WRECK: 'T',
    MYSTERY: '?'
  },

  TerrainProperties: {
    1: { name: '沙滩', color: '#f4d03f', moveCost: 1, resources: ['shell', 'salvage'], danger: 0.1, visionBonus: 1 },
    2: { name: '丛林', color: '#27ae60', moveCost: 2, resources: ['wood', 'fruit', 'medicine'], danger: 0.3, visionBonus: -1 },
    3: { name: '岩石区', color: '#7f8c8d', moveCost: 2, resources: ['stone', 'iron'], danger: 0.2, visionBonus: 0 },
    4: { name: '沼泽', color: '#5d6d7e', moveCost: 3, resources: ['medicine'], danger: 0.5, visionBonus: -1 },
    5: { name: '山地', color: '#6c3483', moveCost: 3, resources: ['stone', 'iron', 'gem'], danger: 0.3, visionBonus: 2 },
    6: { name: '浅水', color: '#5dade2', moveCost: 2, resources: ['fish'], danger: 0.1, visionBonus: 0, requires: 'raft' },
    7: { name: '深海', color: '#2471a3', moveCost: 3, resources: ['fish', 'salvage'], danger: 0.4, visionBonus: 0, requires: 'boat' }
  },

  LANDMARKS: {
    'D': { num: 2, minRadius: 3, maxRadius: 8, scene: 'freshwater', label: '淡水潭' },
    'V': { num: 3, minRadius: 5, maxRadius: 12, scene: 'cave', label: '洞穴' },
    'M': { num: 2, minRadius: 10, maxRadius: 18, scene: 'abandoned_camp', label: '废弃营地' },
    'K': { num: 3, minRadius: 8, maxRadius: 20, scene: 'shipwreck', label: '沉船' },
    'N': { num: 1, minRadius: 15, maxRadius: 25, scene: 'native_village', label: '原住民村落' },
    'R': { num: 2, minRadius: 20, maxRadius: 35, scene: 'ruins', label: '遗迹' },
    'L': { num: 1, minRadius: 30, maxRadius: 40, scene: 'lighthouse', label: '灯塔' },
    'J': { num: 3, minRadius: 15, maxRadius: 30, scene: 'small_island', label: '小岛', water: true },
    'T': { num: 2, minRadius: 25, maxRadius: 45, scene: 'deep_wreck', label: '深海沉船', water: true },
    '?': { num: 1, minRadius: 35, maxRadius: 45, scene: 'mystery', label: '神秘地点' }
  },

  getTerrainProbs: function(distance) {
    if (distance < 5) {
      var probs = {};
      probs[this.TILE.BEACH] = 0.4;
      probs[this.TILE.WATER] = 0.3;
      probs[this.TILE.JUNGLE] = 0.2;
      probs[this.TILE.ROCKS] = 0.1;
      return probs;
    } else if (distance < 15) {
      var probs = {};
      probs[this.TILE.JUNGLE] = 0.35;
      probs[this.TILE.ROCKS] = 0.25;
      probs[this.TILE.SWAMP] = 0.2;
      probs[this.TILE.BEACH] = 0.1;
      probs[this.TILE.WATER] = 0.1;
      return probs;
    } else {
      var probs = {};
      probs[this.TILE.MOUNTAIN] = 0.3;
      probs[this.TILE.JUNGLE] = 0.25;
      probs[this.TILE.SWAMP] = 0.2;
      probs[this.TILE.ROCKS] = 0.15;
      probs[this.TILE.DEEP_WATER] = 0.1;
      return probs;
    }
  },

  generateMap: function() {
    var map = [];
    var radius = this.RADIUS;

    for (var y = -radius; y <= radius; y++) {
      for (var x = -radius; x <= radius; x++) {
        var distance = Math.sqrt(x * x + y * y);

        if (distance > radius) {
          map.push(this.TILE.EMPTY);
          continue;
        }

        if (distance < 2) {
          map.push(this.TILE.BEACH);
          continue;
        }

        var probs = this.getTerrainProbs(distance);
        var roll = Math.random();
        var cumulative = 0;
        var tile = this.TILE.BEACH;

        for (var t in probs) {
          cumulative += probs[t];
          if (roll < cumulative) {
            tile = parseInt(t);
            break;
          }
        }
        map.push(tile);
      }
    }

    var map2D = new Array(radius * 2 + 1);
    for (var i = 0; i <= radius * 2; i++) {
      map2D[i] = new Array(radius * 2 + 1);
      for (var j = 0; j <= radius * 2; j++) {
        map2D[i][j] = map[i * (radius * 2 + 1) + j];
      }
    }

    map2D[radius][radius] = this.TILE.VILLAGE;
    return map2D;
  },

  isTerrain: function(tile) {
    return typeof tile === 'number' && tile >= 0 && tile <= 7;
  }
};

// Enemies 模块定义
global.Enemies = {
  'crab': {
    name: '大螃蟹',
    chara: 'C',
    health: 3,
    damage: 1,
    hit: 0.8,
    attackDelay: 2,
    terrain: [1],  // BEACH
    maxDistance: 10,
    loot: {
      'shell': { min: 1, max: 3, chance: 0.9 },
      'fish': { min: 1, max: 2, chance: 0.4 }
    }
  },
  'wild_boar': {
    name: '野猪',
    chara: 'P',
    health: 5,
    damage: 2,
    hit: 0.8,
    attackDelay: 2,
    terrain: [2],  // JUNGLE
    maxDistance: 15,
    loot: {
      'fish': { min: 2, max: 4, chance: 0.9 },
      'rope': { min: 1, max: 2, chance: 0.4 }
    }
  },
  'snake': {
    name: '毒蛇',
    chara: 'S',
    health: 2,
    damage: 3,
    hit: 0.7,
    attackDelay: 1,
    terrain: [2, 4],  // JUNGLE, SWAMP
    maxDistance: 20,
    special: 'poison',
    loot: {
      'medicine': { min: 1, max: 2, chance: 0.6 }
    }
  },
  'rock_golem': {
    name: '岩石怪',
    chara: 'R',
    health: 8,
    damage: 3,
    hit: 0.7,
    attackDelay: 3,
    terrain: [3],  // ROCKS
    maxDistance: 25,
    loot: {
      'stone': { min: 3, max: 8, chance: 0.9 },
      'iron': { min: 1, max: 3, chance: 0.5 }
    }
  },
  'shark': {
    name: '鲨鱼',
    chara: 'H',
    health: 8,
    damage: 4,
    hit: 0.8,
    attackDelay: 2,
    terrain: [6, 7],  // WATER, DEEP_WATER
    maxDistance: 30,
    loot: {
      'fish': { min: 5, max: 10, chance: 0.9 },
      'gem': { min: 1, max: 1, chance: 0.2 }
    }
  },
  'bear': {
    name: '熊',
    chara: 'B',
    health: 15,
    damage: 6,
    hit: 0.8,
    attackDelay: 3,
    terrain: [5],  // MOUNTAIN
    maxDistance: 30,
    loot: {
      'fish': { min: 10, max: 15, chance: 0.9 },
      'gem': { min: 1, max: 2, chance: 0.3 }
    }
  },
  'pirate_ghost': {
    name: '海盗幽灵',
    chara: 'G',
    health: 10,
    damage: 4,
    hit: 0.8,
    attackDelay: 1,
    terrain: [7],  // DEEP_WATER
    maxDistance: 30,
    special: 'ghost',
    loot: {
      'gold': { min: 10, max: 30, chance: 1.0 },
      'gem': { min: 1, max: 3, chance: 0.5 }
    }
  },

  getByTerrain: function(terrain, distance) {
    var result = [];
    for (var id in this) {
      if (typeof this[id] === 'function') continue;
      var enemy = this[id];
      if (enemy.terrain && enemy.terrain.includes(terrain)) {
        if (!enemy.maxDistance || distance <= enemy.maxDistance) {
          result.push(id);
        }
      }
    }
    return result;
  },

  getRandom: function(terrain, distance) {
    var possible = this.getByTerrain(terrain, distance);
    if (possible.length === 0) return null;
    return possible[Math.floor(Math.random() * possible.length)];
  },

  getEncounterChance: function(terrain, isDay) {
    var baseChance = 0.15;
    var props = global.World.TerrainProperties[terrain];
    if (props) {
      baseChance += props.danger * 0.3;
    }
    if (!isDay) {
      baseChance *= 1.5;
    }
    return Math.min(baseChance, 0.6);
  }
};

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
