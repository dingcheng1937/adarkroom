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
  },

  getTerrain: function() {
    return this.TILE.BEACH;
  },

  getDistance: function() {
    return 5;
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

// 添加 cloth 资源（原版游戏遗留）
Resources.NAMES['cloth'] = '布料';
Resources.DESCRIPTIONS['cloth'] = '从漂流物中收集的布料';
Resources.ICONS['cloth'] = '🧵';
Resources.MAX_STACK['cloth'] = 100;

// AudioLibrary 模拟
global.AudioLibrary = {
    EVENT_NOMAD: 'event_nomad',
    EVENT_NOISES_OUTSIDE: 'event_noises_outside',
    EVENT_NOISES_INSIDE: 'event_noises_inside',
    EVENT_BEGGAR: 'event_beggar',
    EVENT_SHADY_BUILDER: 'event_shady_builder',
    EVENT_MYSTERIOUS_WANDERER: 'event_mysterious_wanderer',
    EVENT_SCOUT: 'event_scout',
    EVENT_WANDERING_MASTER: 'event_wandering_master',
    EVENT_SICK_MAN: 'event_sick_man'
};

// Events 对象
global.Events = {
    Room: [],
    Encounters: [],
    saveDelay: function() {}
};

// $SM (StateManager) 模拟
global.$SM = {
    data: {},
    get: function(key, defaultValue) {
        var parts = key.split(/[.\[\]"]/).filter(function(p) { return p; });
        var current = this.data;
        for (var i = 0; i < parts.length; i++) {
            if (current === undefined || current === null) return defaultValue;
            current = current[parts[i]];
        }
        return current !== undefined ? current : defaultValue;
    },
    set: function(key, value) {
        var parts = key.split(/[.\[\]"]/).filter(function(p) { return p; });
        var current = this.data;
        for (var i = 0; i < parts.length - 1; i++) {
            if (current[parts[i]] === undefined) {
                current[parts[i]] = {};
            }
            current = current[parts[i]];
        }
        current[parts[parts.length - 1]] = value;
    },
    add: function(key, value) {
        var current = this.get(key, 0);
        this.set(key, current + value);
    },
    addM: function(parent, obj) {
        for (var key in obj) {
            this.add(parent + '["' + key + '"]', obj[key]);
        }
    },
    hasPerk: function(perk) {
        return false;
    },
    addPerk: function(perk) {
        // 模拟添加 perk
    }
};

// Room 模块模拟
global.Room = {
    name: 'Room'
};

// Notifications 模拟
global.Notifications = {
    notify: function() {}
};

// World.applyMap 模拟
global.World.applyMap = function() {};

// Events.Room 数据 - 荒岛求生主题
global.Events.Room = [
    {
        title: '漂流者',
        isAvailable: function() {
            return Engine.activeModule == Room &&
                   $SM.get('game.buildings["fire"]', true) > 0 &&
                   $SM.get('stores.shell', true) >= 10;
        },
        scenes: {
            'start': {
                text: ['远处有个木筏在漂流...', '上面似乎有人！'],
                notification: '有人靠近了',
                blink: true,
                buttons: {
                    'help': { text: '救援', cost: { 'rope': 3 }, nextScene: { 0.7: 'grateful', 0.9: 'neutral', 1: 'hostile' } },
                    'watch': { text: '观察', nextScene: 'watch' },
                    'ignore': { text: '无视', nextScene: 'end' }
                }
            },
            'grateful': { text: ['你把人救上岸', '他非常感激，决定留下来帮忙'], reward: { 'population': 1 }, buttons: { 'welcome': { text: '欢迎', nextScene: 'end' } } },
            'neutral': { text: ['你把人救上岸', '他休息了一下就离开了', '留下了一些东西表示感谢'], reward: { 'shell': 20, 'fish': 10 }, buttons: { 'goodbye': { text: '再见', nextScene: 'end' } } },
            'hostile': { text: ['你试图救人，但对方有敌意！', '不得不自卫...'], combat: 'pirate_ghost', buttons: { 'fight': { text: '战斗', nextScene: 'end' } } },
            'watch': { text: ['你静静地看着...', '木筏慢慢飘走了'], buttons: { 'continue': { text: '继续', nextScene: 'end' } } }
        },
        audio: AudioLibrary.EVENT_NOMAD
    },
    {
        title: '海鸥',
        isAvailable: function() {
            return Engine.activeModule == Room && $SM.get('stores.fish', true) >= 5;
        },
        scenes: {
            'start': {
                text: ['一群海鸥在头顶盘旋', '它们盯着你的鱼...'],
                notification: '海鸥来了',
                blink: true,
                buttons: {
                    'chase': { text: '驱赶', nextScene: { 0.7: 'success', 1: 'fail' } },
                    'feed': { text: '喂食 (损失 2 鱼)', cost: { 'fish': 2 }, nextScene: 'fed' },
                    'ignore': { text: '无视', nextScene: 'steal' }
                }
            },
            'success': { text: ['海鸥被赶走了'], buttons: { 'continue': { text: '继续', nextScene: 'end' } } },
            'fail': { text: ['海鸥俯冲下来', '偷走了一些鱼！'], penalty: { 'fish': -5 }, buttons: { 'continue': { text: '继续', nextScene: 'end' } } },
            'fed': { text: ['海鸥吃饱了', '有一只留下来陪伴你'], reward: { 'charm': 1 }, buttons: { 'continue': { text: '继续', nextScene: 'end' } } },
            'steal': { text: ['海鸥趁机偷走了鱼！', '损失惨重...'], penalty: { 'fish': -10 }, buttons: { 'continue': { text: '继续', nextScene: 'end' } } }
        },
        audio: AudioLibrary.EVENT_NOISES_OUTSIDE
    },
    {
        title: '风暴',
        isAvailable: function() {
            return Engine.activeModule == Room && $SM.get('game.buildings["shelter"]', true) > 0 && Math.random() < 0.05;
        },
        scenes: {
            'start': {
                text: ['天空突然变暗...', '暴风雨来了！'],
                notification: '暴风雨！',
                blink: true,
                buttons: {
                    'hide': { text: '躲进遮蔽所', nextScene: { 0.8: 'safe', 1: 'damaged' } },
                    'prepare': { text: '加固建筑', cost: { 'wood': 10, 'rope': 5 }, nextScene: 'prepared' }
                }
            },
            'safe': { text: ['风暴过去了', '你平安无事'], reward: { 'water': 20 }, buttons: { 'continue': { text: '继续', nextScene: 'end' } } },
            'damaged': { text: ['风暴造成了损失', '一些建筑受损了'], penalty: { 'wood': -20 }, buttons: { 'continue': { text: '继续', nextScene: 'end' } } },
            'prepared': { text: ['多亏了加固', '风暴没有造成任何损失', '还收集了很多雨水！'], reward: { 'water': 50 }, buttons: { 'continue': { text: '继续', nextScene: 'end' } } }
        },
        audio: AudioLibrary.EVENT_NOISES_INSIDE
    },
    {
        title: '漂流物',
        isAvailable: function() {
            return Engine.activeModule == Room && $SM.get('game.buildings["dock"]', true) > 0;
        },
        scenes: {
            'start': {
                text: ['海面上漂来一个箱子', '看起来是从沉船上来的'],
                notification: '发现漂流物',
                blink: true,
                buttons: {
                    'retrieve': { text: '打捞', nextScene: { 0.6: 'good', 0.9: 'okay', 1: 'empty' } },
                    'ignore': { text: '无视', nextScene: 'end' }
                }
            },
            'good': { text: ['箱子里有很多有用的东西！'], reward: { 'salvage': 15, 'gold': 5, 'rope': 5 }, buttons: { 'continue': { text: '继续', nextScene: 'end' } } },
            'okay': { text: ['箱子里有几样东西'], reward: { 'rope': 5, 'palm_leaf': 3 }, buttons: { 'continue': { text: '继续', nextScene: 'end' } } },
            'empty': { text: ['箱子是空的...', '或者已经被人拿走了'], buttons: { 'continue': { text: '继续', nextScene: 'end' } } }
        },
        audio: AudioLibrary.EVENT_BEGGAR
    },
    {
        title: '路过商人',
        isAvailable: function() {
            return Engine.activeModule == Room && $SM.get('stores.shell', true) > 0;
        },
        scenes: {
            'start': {
                text: ['一个商人划着小船靠岸', '他有很多东西可以交易'],
                notification: '商人来了',
                blink: true,
                buttons: {
                    'buyBait': { text: '买诱饵 (10 贝壳)', cost: { 'shell': 10 }, reward: { 'bait': 1 }, notification: '有了诱饵，陷阱更有效了' },
                    'buyCompass': { text: '买指南针 (100 贝壳)', cost: { 'shell': 100 }, available: function() { return $SM.get('stores.compass', true) < 1; }, reward: { 'compass': 1 }, notification: '指南针有些旧了，但还能用' },
                    'buyRope': { text: '买绳索 (20 贝壳)', cost: { 'shell': 20 }, reward: { 'rope': 5 } },
                    'goodbye': { text: '告别', nextScene: 'end' }
                }
            }
        },
        audio: AudioLibrary.EVENT_NOMAD
    },
    {
        title: '神秘漂流者',
        isAvailable: function() {
            return Engine.activeModule == Room && $SM.get('stores.wood');
        },
        scenes: {
            start: {
                text: ['一个漂流者乘着木筏到来', '他说如果能带上木材离开', '回来时会带更多好东西'],
                notification: '神秘漂流者来了',
                blink: true,
                buttons: {
                    'wood50': { text: '给 50 木材', cost: {wood: 50}, nextScene: { 1: 'wood50'} },
                    'wood200': { text: '给 200 木材', cost: {wood: 200}, nextScene: { 1: 'wood200' } },
                    'deny': { text: '拒绝', nextScene: 'end' }
                }
            },
            'wood50': {
                text: ['漂流者载着木材离开了'],
                action: function(inputDelay) {
                    var delay = inputDelay || false;
                    Events.saveDelay(function() {
                        $SM.add('stores.wood', 150);
                        Notifications.notify(Room, '神秘漂流者回来了，带来更多木材！');
                    }, 'Room[5].scenes.wood50.action', delay);
                },
                onLoad: function() {
                    if(Math.random() < 0.5) { this.action(60); }
                },
                buttons: { 'leave': { text: '告别', nextScene: 'end' } }
            },
            'wood200': {
                text: ['漂流者载着木材离开了'],
                action: function(inputDelay) {
                    var delay = inputDelay || false;
                    Events.saveDelay(function() {
                        $SM.add('stores.wood', 800);
                        Notifications.notify(Room, '神秘漂流者回来了，带来大量木材！');
                    }, 'Room[5].scenes.wood200.action', delay);
                },
                onLoad: function() {
                    if(Math.random() < 0.3) { this.action(60); }
                },
                buttons: { 'leave': { text: '告别', nextScene: 'end' } }
            }
        },
        audio: AudioLibrary.EVENT_MYSTERIOUS_WANDERER
    },
    {
        title: '探险家',
        isAvailable: function() {
            return Engine.activeModule == Room && $SM.get('features.location.world');
        },
        scenes: {
            'start': {
                text: ['一个探险家来到营地', '他说可以去探查周围的海域'],
                notification: '探险家来访',
                blink: true,
                buttons: {
                    'buyMap': { text: '买地图', cost: { 'shell': 50, 'fish': 20 }, available: function() { return !World.seenAll; }, notification: '地图揭示了新区域', onChoose: World.applyMap },
                    'learn': { text: '学习探险技巧', cost: { 'shell': 200, 'fish': 50, 'gem': 5 }, available: function() { return !$SM.hasPerk('scout'); }, onChoose: function() { $SM.addPerk('scout'); } },
                    'leave': { text: '告别', nextScene: 'end' }
                }
            }
        },
        audio: AudioLibrary.EVENT_SCOUT
    },
    {
        title: '武术大师',
        isAvailable: function() {
            return Engine.activeModule == Room && $SM.get('features.location.world');
        },
        scenes: {
            'start': {
                text: ['一位老者来到营地', '他微笑着请求借宿一晚'],
                notification: '武术大师来访',
                blink: true,
                buttons: {
                    'agree': { text: '同意', cost: { 'dried_fish': 50, 'shell': 50, 'torch': 1 }, nextScene: {1: 'agree'} },
                    'deny': { text: '拒绝', nextScene: 'end' }
                }
            },
            'agree': {
                text: ['作为回报，大师传授了他的技艺'],
                buttons: {
                    'evasion': { text: '闪避术', available: function() { return !$SM.hasPerk('evasive'); }, onChoose: function() { $SM.addPerk('evasive'); }, nextScene: 'end' },
                    'precision': { text: '精准打击', available: function() { return !$SM.hasPerk('precise'); }, onChoose: function() { $SM.addPerk('precise'); }, nextScene: 'end' },
                    'force': { text: '力量强化', available: function() { return !$SM.hasPerk('barbarian'); }, onChoose: function() { $SM.addPerk('barbarian'); }, nextScene: 'end' },
                    'nothing': { text: '不需要', nextScene: 'end' }
                }
            }
        },
        audio: AudioLibrary.EVENT_WANDERING_MASTER
    },
    {
        title: '病人',
        isAvailable: function() {
            return Engine.activeModule == Room && $SM.get('stores.medicine', true) > 0;
        },
        scenes: {
            'start': {
                text: ['一个虚弱的人踉跄着走来', '他请求给予一些草药'],
                notification: '病人求助',
                blink: true,
                buttons: {
                    'help': { text: '给 1 草药', cost: { 'medicine': 1 }, notification: '病人服下了草药', nextScene: { 0.1: 'gem', 0.3: 'gold', 0.5: 'shell', 1.0: 'nothing' } },
                    'ignore': { text: '让他离开', nextScene: 'end' }
                }
            },
            'gem': { text: ['病人非常感激', '他留下了一颗闪亮的宝石'], reward: { 'gem': 2 }, buttons: { 'bye': { text: '告别', nextScene: 'end' } } },
            'gold': { text: ['病人非常感激', '他留下了一些金币'], reward: { 'gold': 10 }, buttons: { 'bye': { text: '告别', nextScene: 'end' } } },
            'shell': { text: ['病人非常感激', '他只有一些贝壳可以给你'], reward: { 'shell': 10 }, buttons: { 'bye': { text: '告别', nextScene: 'end' } } },
            'nothing': { text: ['病人表示感谢后离开了'], buttons: { 'bye': { text: '告别', nextScene: 'end' } } }
        },
        audio: AudioLibrary.EVENT_SICK_MAN
    },
    {
        title: '可疑的建造者',
        isAvailable: function() {
            return Engine.activeModule == Room && $SM.get('game.buildings["hut"]', true) >= 5 && $SM.get('game.buildings["hut"]', true) < 20;
        },
        scenes: {
            'start': {
                text: ['一个可疑的建造者路过', '他说可以便宜帮你建一个小屋'],
                notification: '可疑的建造者路过',
                buttons: {
                    'build': { text: '200 木材', cost: { 'wood' : 200 }, nextScene: {0.6: 'steal', 1: 'build'} },
                    'deny': { text: '拒绝', nextScene: 'end' }
                }
            },
            'steal': { text: ['可疑的建造者带着你的木材消失了！'], notification: '建造者偷走了木材', buttons: { 'end': { text: '回去', nextScene: 'end' } } },
            'build': {
                text: ['建造者建好了一个小屋'],
                notification: '小屋建成',
                onLoad: function() {
                    var n = $SM.get('game.buildings["hut"]', true);
                    if(n < 20){ $SM.set('game.buildings["hut"]', n + 1); }
                },
                buttons: { 'end': { text: '回去', nextScene: 'end' } }
            }
        },
        audio: AudioLibrary.EVENT_SHADY_BUILDER
    },
    {
        title: '奇怪的响声',
        isAvailable: function() {
            return Engine.activeModule == Room && $SM.get('stores.wood');
        },
        scenes: {
            'start': {
                text: ['墙外传来沙沙声', '不知道是什么...'],
                notification: '外面有奇怪的声音',
                blink: true,
                buttons: {
                    'investigate': { text: '查看', nextScene: { 0.3: 'stuff', 1: 'nothing' } },
                    'ignore': { text: '无视', nextScene: 'end' }
                }
            },
            'nothing': { text: ['模糊的黑影一闪而过', '声音消失了'], buttons: { 'backinside': { text: '回去', nextScene: 'end' } } },
            'stuff': { reward: { wood: 80, shell: 5 }, text: ['门口放着一捆木柴', '上面绑着几枚贝壳', '夜很静'], buttons: { 'backinside': { text: '回去', nextScene: 'end' } } }
        },
        audio: AudioLibrary.EVENT_NOISES_OUTSIDE
    },
    {
        title: '仓库响声',
        isAvailable: function() {
            return Engine.activeModule == Room && $SM.get('stores.wood');
        },
        scenes: {
            start: {
                text: ['仓库里传来抓挠声', '里面有什么东西'],
                notification: '仓库里有动静',
                blink: true,
                buttons: {
                    'investigate': { text: '查看', nextScene: { 0.4: 'iron', 0.7: 'shell', 1: 'palm_leaf' } },
                    'ignore': { text: '无视', nextScene: 'end' }
                }
            },
            iron: {
                text: ['少了一些木材', '地上散落着铁矿石'],
                onLoad: function() {
                    var numWood = $SM.get('stores.wood', true);
                    numWood = Math.floor(numWood * 0.1);
                    if(numWood === 0) numWood = 1;
                    var numIron = Math.floor(numWood / 5);
                    if(numIron === 0) numIron = 1;
                    $SM.addM('stores', {'wood': -numWood, 'iron': numIron});
                },
                buttons: { 'leave': { text: '离开', nextScene: 'end' } }
            },
            shell: {
                text: ['少了一些木材', '地上散落着贝壳'],
                onLoad: function() {
                    var numWood = $SM.get('stores.wood', true);
                    numWood = Math.floor(numWood * 0.1);
                    if(numWood === 0) numWood = 1;
                    var numShell = Math.floor(numWood / 3);
                    if(numShell === 0) numShell = 1;
                    $SM.addM('stores', {'wood': -numWood, 'shell': numShell});
                },
                buttons: { 'leave': { text: '离开', nextScene: 'end' } }
            },
            palm_leaf: {
                text: ['少了一些木材', '地上散落着棕榈叶'],
                onLoad: function() {
                    var numWood = $SM.get('stores.wood', true);
                    numWood = Math.floor(numWood * 0.1);
                    if(numWood === 0) numWood = 1;
                    var numLeaf = Math.floor(numWood / 4);
                    if(numLeaf === 0) numLeaf = 1;
                    $SM.addM('stores', {'wood': -numWood, 'palm_leaf': numLeaf});
                },
                buttons: { 'leave': { text: '离开', nextScene: 'end' } }
            }
        },
        audio: AudioLibrary.EVENT_NOISES_INSIDE
    },
    {
        title: '乞讨者',
        isAvailable: function() {
            return Engine.activeModule == Room && $SM.get('stores.shell');
        },
        scenes: {
            start: {
                text: ['一个衣衫褴褛的人来到营地', '他请求一些贝壳换取食物'],
                notification: '乞讨者来了',
                blink: true,
                buttons: {
                    '30shell': { text: '给 30 贝壳', cost: {shell: 30}, nextScene: { 0.5: 'iron', 0.8: 'rope', 1: 'palm_leaf' } },
                    '60shell': { text: '给 60 贝壳', cost: {shell: 60}, nextScene: { 0.5: 'rope', 0.8: 'iron', 1: 'gem' } },
                    'deny': { text: '拒绝', nextScene: 'end' }
                }
            },
            iron: { reward: { iron: 10 }, text: ['乞讨者表示感谢', '留下了一些铁矿石'], buttons: { 'leave': { text: '告别', nextScene: 'end' } } },
            rope: { reward: { rope: 10 }, text: ['乞讨者表示感谢', '留下了一些绳索'], buttons: { 'leave': { text: '告别', nextScene: 'end' } } },
            palm_leaf: { reward: { palm_leaf: 15 }, text: ['乞讨者表示感谢', '留下了一些棕榈叶'], buttons: { 'leave': { text: '告别', nextScene: 'end' } } },
            gem: { reward: { gem: 2 }, text: ['乞讨者非常感激', '他拿出了一颗宝石'], buttons: { 'leave': { text: '告别', nextScene: 'end' } } }
        },
        audio: AudioLibrary.EVENT_BEGGAR
    }
];

// Events.Encounters 数据 - 荒岛探索遭遇
global.Events.Encounters = [
    /* 大螃蟹 - 沙滩 */
    {
        title: '大螃蟹',
        isAvailable: function() {
            return World.getDistance() <= 10 && World.getTerrain() == World.TILE.BEACH;
        },
        scenes: {
            'start': {
                combat: true,
                enemy: 'crab',
                enemyName: '大螃蟹',
                deathMessage: '螃蟹被你打败了',
                chara: 'C',
                damage: 1,
                hit: 0.8,
                attackDelay: 2,
                health: 3,
                loot: {
                    'shell': { min: 1, max: 3, chance: 0.9 },
                    'fish': { min: 1, max: 2, chance: 0.4 }
                },
                notification: '一只大螃蟹挥舞着钳子冲过来！'
            }
        }
    },

    /* 野猪 - 丛林 */
    {
        title: '野猪',
        isAvailable: function() {
            return World.getDistance() <= 10 && World.getTerrain() == World.TILE.JUNGLE;
        },
        scenes: {
            'start': {
                combat: true,
                enemy: 'wild_boar',
                enemyName: '野猪',
                deathMessage: '野猪倒下了',
                chara: 'P',
                damage: 2,
                hit: 0.8,
                attackDelay: 2,
                health: 5,
                loot: {
                    'fish': { min: 2, max: 4, chance: 0.9 },
                    'rope': { min: 1, max: 2, chance: 0.4 }
                },
                notification: '一头野猪从丛林中冲了出来！'
            }
        }
    },

    /* 毒蛇 - 丛林/沼泽 */
    {
        title: '毒蛇',
        isAvailable: function() {
            var terrain = World.getTerrain();
            return World.getDistance() <= 15 &&
                (terrain == World.TILE.JUNGLE || terrain == World.TILE.SWAMP);
        },
        scenes: {
            'start': {
                combat: true,
                enemy: 'snake',
                enemyName: '毒蛇',
                deathMessage: '毒蛇被斩断了',
                chara: 'S',
                damage: 3,
                hit: 0.7,
                attackDelay: 1,
                health: 2,
                loot: {
                    'medicine': { min: 1, max: 2, chance: 0.6 },
                    'fish': { min: 1, max: 1, chance: 0.3 }
                },
                notification: '一条毒蛇从草丛中窜出！'
            }
        }
    },

    /* 岩石怪 - 岩石区 */
    {
        title: '岩石怪',
        isAvailable: function() {
            return World.getDistance() > 5 && World.getDistance() <= 25 &&
                World.getTerrain() == World.TILE.ROCKS;
        },
        scenes: {
            'start': {
                combat: true,
                enemy: 'rock_golem',
                enemyName: '岩石怪',
                deathMessage: '岩石怪崩塌了',
                chara: 'R',
                damage: 3,
                hit: 0.7,
                attackDelay: 3,
                health: 8,
                loot: {
                    'stone': { min: 3, max: 8, chance: 0.9 },
                    'iron': { min: 1, max: 3, chance: 0.5 }
                },
                notification: '岩石突然动了起来！'
            }
        }
    },

    /* 鲨鱼 - 深水 */
    {
        title: '鲨鱼',
        isAvailable: function() {
            var terrain = World.getTerrain();
            return World.getDistance() > 15 &&
                (terrain == World.TILE.WATER || terrain == World.TILE.DEEP_WATER);
        },
        scenes: {
            'start': {
                combat: true,
                enemy: 'shark',
                enemyName: '鲨鱼',
                deathMessage: '鲨鱼沉入了水底',
                chara: 'H',
                damage: 4,
                hit: 0.8,
                attackDelay: 2,
                health: 8,
                loot: {
                    'fish': { min: 5, max: 10, chance: 0.9 },
                    'gem': { min: 1, max: 1, chance: 0.2 }
                },
                notification: '一条鲨鱼在水中游弋！'
            }
        }
    },

    /* 熊 - 山地 */
    {
        title: '熊',
        isAvailable: function() {
            return World.getDistance() > 20 && World.getTerrain() == World.TILE.MOUNTAIN;
        },
        scenes: {
            'start': {
                combat: true,
                enemy: 'bear',
                enemyName: '熊',
                deathMessage: '熊倒下了',
                chara: 'B',
                damage: 6,
                hit: 0.8,
                attackDelay: 3,
                health: 15,
                loot: {
                    'fish': { min: 10, max: 15, chance: 0.9 },
                    'gem': { min: 1, max: 2, chance: 0.3 },
                    'leather': { min: 3, max: 5, chance: 0.7 }
                },
                notification: '一头巨大的熊挡住了去路！'
            }
        }
    },

    /* 鳄鱼 - 沼泽 */
    {
        title: '鳄鱼',
        isAvailable: function() {
            return World.getDistance() > 10 && World.getDistance() <= 25 &&
                World.getTerrain() == World.TILE.SWAMP;
        },
        scenes: {
            'start': {
                combat: true,
                enemy: 'crocodile',
                enemyName: '鳄鱼',
                deathMessage: '鳄鱼被你杀死了',
                chara: 'R',
                damage: 5,
                hit: 0.75,
                attackDelay: 3,
                health: 12,
                loot: {
                    'shell': { min: 5, max: 10, chance: 0.9 },
                    'iron': { min: 1, max: 3, chance: 0.5 },
                    'leather': { min: 2, max: 4, chance: 0.6 }
                },
                notification: '一条鳄鱼潜伏在沼泽中！'
            }
        }
    },

    /* 海盗幽灵 - 深海 */
    {
        title: '海盗幽灵',
        isAvailable: function() {
            return World.getDistance() > 20 && World.getTerrain() == World.TILE.DEEP_WATER;
        },
        scenes: {
            'start': {
                combat: true,
                enemy: 'pirate_ghost',
                enemyName: '海盗幽灵',
                deathMessage: '幽灵消散了',
                chara: 'G',
                damage: 4,
                hit: 0.8,
                attackDelay: 1,
                health: 10,
                loot: {
                    'gold': { min: 10, max: 30, chance: 1.0 },
                    'gem': { min: 1, max: 3, chance: 0.5 }
                },
                notification: '一个幽灵海盗出现了！'
            }
        }
    },

    /* 野猫 - 丛林/山地 */
    {
        title: '野猫',
        isAvailable: function() {
            var terrain = World.getTerrain();
            return World.getDistance() > 10 && World.getDistance() <= 20 &&
                (terrain == World.TILE.JUNGLE || terrain == World.TILE.MOUNTAIN);
        },
        scenes: {
            'start': {
                combat: true,
                enemy: 'wildcat',
                enemyName: '野猫',
                deathMessage: '野猫逃走了',
                chara: 'F',
                damage: 3,
                hit: 0.85,
                attackDelay: 1,
                health: 6,
                loot: {
                    'fish': { min: 2, max: 3, chance: 0.7 },
                    'charm': { min: 1, max: 1, chance: 0.2 }
                },
                notification: '一只野猫盯着你！'
            }
        }
    },

    /* 美洲豹 - 丛林深处 */
    {
        title: '美洲豹',
        isAvailable: function() {
            return World.getDistance() > 10 && World.getDistance() <= 25 &&
                World.getTerrain() == World.TILE.JUNGLE;
        },
        scenes: {
            'start': {
                combat: true,
                enemy: 'jaguar',
                enemyName: '美洲豹',
                deathMessage: '美洲豹被击败了',
                chara: 'J',
                damage: 4,
                hit: 0.8,
                attackDelay: 1,
                health: 10,
                loot: {
                    'fish': { min: 4, max: 8, chance: 0.9 },
                    'leather': { min: 1, max: 3, chance: 0.5 }
                },
                notification: '一只美洲豹扑向你！'
            }
        }
    },

    /* 食人鱼群 - 水域 */
    {
        title: '食人鱼群',
        isAvailable: function() {
            return World.getDistance() > 5 && World.getDistance() <= 20 &&
                World.getTerrain() == World.TILE.WATER;
        },
        scenes: {
            'start': {
                combat: true,
                enemy: 'piranha',
                enemyName: '食人鱼群',
                deathMessage: '食人鱼散去了',
                chara: 'F',
                damage: 2,
                hit: 0.9,
                attackDelay: 1,
                health: 4,
                loot: {
                    'fish': { min: 3, max: 6, chance: 0.8 }
                },
                notification: '一群食人鱼围了上来！'
            }
        }
    },

    /* 岛屿之灵 - 特殊 */
    {
        title: '岛屿之灵',
        isAvailable: function() {
            var terrain = World.getTerrain();
            return World.getDistance() > 25 &&
                (terrain == World.TILE.MOUNTAIN || terrain == World.TILE.SWAMP);
        },
        scenes: {
            'start': {
                combat: true,
                enemy: 'island_spirit',
                enemyName: '岛屿之灵',
                deathMessage: '岛屿之灵化作光芒消散',
                chara: 'I',
                damage: 5,
                hit: 0.7,
                attackDelay: 2,
                health: 20,
                loot: {
                    'charm': { min: 2, max: 4, chance: 1.0 },
                    'gem': { min: 2, max: 5, chance: 0.8 },
                    'gold': { min: 5, max: 15, chance: 0.6 }
                },
                notification: '一股神秘的力量凝聚成形！'
            }
        }
    }
];

// Events.Setpieces 数据 - 地标场景
global.Events.Setpieces = {
    // === 原版地标场景 ===
    "outpost": {
        title: 'An Outpost',
        scenes: {
            'start': {
                text: ['a safe place in the wilds.'],
                notification: 'a safe place in the wilds.',
                loot: { 'cured meat': { min: 5, max: 10, chance: 1 } },
                buttons: { 'leave': { text: 'leave', nextScene: 'end' } }
            }
        }
    },
    "swamp": {
        title: 'A Murky Swamp',
        scenes: {
            'start': {
                text: ['rotting reeds rise out of the swampy earth.', 'a lone frog sits in the muck, silently.'],
                notification: 'a swamp festers in the stagnant air.',
                buttons: {
                    'enter': { text: 'enter', nextScene: { 1: 'cabin' } },
                    'leave': { text: 'leave', nextScene: 'end' }
                }
            },
            'cabin': {
                text: ['deep in the swamp is a moss-covered cabin.', 'an old wanderer sits inside, in a seeming trance.'],
                buttons: {
                    'talk': { cost: { 'charm': 1 }, text: 'talk', nextScene: { 1: 'talk' } },
                    'leave': { text: 'leave', nextScene: 'end' }
                }
            },
            'talk': {
                text: ['the wanderer takes the charm and nods slowly.'],
                buttons: { 'leave': { text: 'leave', nextScene: 'end' } }
            }
        }
    },
    "cave": {
        title: 'A Damp Cave',
        scenes: {
            'start': {
                text: ['the mouth of the cave is wide and dark.', "can't see what's inside."],
                notification: 'the earth here is split, as if bearing an ancient wound',
                buttons: {
                    'enter': { text: 'go inside', cost: { torch: 1 }, nextScene: { 0.3: 'a1', 0.6: 'a2', 1: 'a3' } },
                    'leave': { text: 'leave', nextScene: 'end' }
                }
            },
            'a1': {
                combat: true,
                enemy: 'beast',
                chara: 'R',
                damage: 1,
                hit: 0.8,
                attackDelay: 1,
                health: 5,
                notification: 'a startled beast defends its home',
                loot: { 'fur': { min: 1, max: 10, chance: 1 } },
                buttons: {
                    'continue': { text: 'continue', nextScene: { 0.5: 'b1', 1: 'b2' } },
                    'leave': { text: 'leave cave', nextScene: 'end' }
                }
            },
            'a2': {
                text: ['the cave narrows a few feet in.', "the walls are moist and moss-covered"],
                buttons: {
                    'continue': { text: 'squeeze', nextScene: { 0.5: 'b2', 1: 'b3' } },
                    'leave': { text: 'leave cave', nextScene: 'end' }
                }
            },
            'a3': {
                text: ['the remains of an old camp sits just inside the cave.'],
                loot: { 'cured meat': { min: 1, max: 5, chance: 1 }, 'torch': { min: 1, max: 5, chance: 0.5 } },
                buttons: {
                    'continue': { text: 'continue', nextScene: { 0.5: 'b3', 1: 'b4' } },
                    'leave': { text: 'leave cave', nextScene: 'end' }
                }
            },
            'b1': {
                text: ['the body of a wanderer lies in a small cavern.'],
                loot: { 'iron sword': { min: 1, max: 1, chance: 1 } },
                buttons: {
                    'continue': { text: 'continue', nextScene: { 1: 'c1' } },
                    'leave': { text: 'leave cave', nextScene: 'end' }
                }
            },
            'b2': {
                text: ['the torch sputters and dies in the damp air', 'the darkness is absolute'],
                notification: 'the torch goes out',
                buttons: {
                    'continue': { text: 'continue', cost: { 'torch': 1 }, nextScene: { 1: 'c1' } },
                    'leave': { text: 'leave cave', nextScene: 'end' }
                }
            },
            'b3': {
                combat: true,
                enemy: 'beast',
                chara: 'R',
                damage: 1,
                hit: 0.8,
                attackDelay: 1,
                health: 5,
                notification: 'a startled beast defends its home',
                loot: { 'fur': { min: 1, max: 3, chance: 1 } },
                buttons: {
                    'continue': { text: 'continue', nextScene: { 1: 'c2' } },
                    'leave': { text: 'leave cave', nextScene: 'end' }
                }
            },
            'b4': {
                combat: true,
                enemy: 'cave lizard',
                chara: 'R',
                damage: 3,
                hit: 0.8,
                attackDelay: 2,
                health: 6,
                notification: 'a cave lizard attacks',
                loot: { 'scales': { min: 1, max: 3, chance: 1 } },
                buttons: {
                    'continue': { text: 'continue', nextScene: { 1: 'c2' } },
                    'leave': { text: 'leave cave', nextScene: 'end' }
                }
            },
            'c1': {
                combat: true,
                enemy: 'beast',
                chara: 'R',
                damage: 3,
                hit: 0.8,
                attackDelay: 2,
                health: 10,
                notification: 'a large beast charges out of the dark',
                loot: { 'fur': { min: 1, max: 3, chance: 1 } },
                buttons: {
                    'continue': { text: 'continue', nextScene: { 0.5: 'end1', 1: 'end2' } },
                    'leave': { text: 'leave cave', nextScene: 'end' }
                }
            },
            'c2': {
                combat: true,
                enemy: 'lizard',
                chara: 'T',
                damage: 4,
                hit: 0.8,
                attackDelay: 2,
                health: 10,
                notification: 'a giant lizard shambles forward',
                loot: { 'scales': { min: 1, max: 3, chance: 1 } },
                buttons: {
                    'continue': { text: 'continue', nextScene: { 0.7: 'end2', 1: 'end3' } },
                    'leave': { text: 'leave cave', nextScene: 'end' }
                }
            },
            'end1': {
                text: ['the nest of a large animal lies at the back of the cave.'],
                loot: { 'meat': { min: 5, max: 10, chance: 1 }, 'fur': { min: 5, max: 10, chance: 1 } },
                buttons: { 'leave': { text: 'leave cave', nextScene: 'end' } }
            },
            'end2': {
                text: ['a small supply cache is hidden at the back of the cave.'],
                loot: { 'cloth': { min: 5, max: 10, chance: 1 }, 'leather': { min: 5, max: 10, chance: 1 } },
                buttons: { 'leave': { text: 'leave cave', nextScene: 'end' } }
            },
            'end3': {
                text: ['an old case is wedged behind a rock, covered in a thick layer of dust.'],
                loot: { 'steel sword': { min: 1, max: 1, chance: 1 } },
                buttons: { 'leave': { text: 'leave cave', nextScene: 'end' } }
            }
        }
    },
    "town": {
        title: 'A Deserted Town',
        scenes: {
            'start': {
                text: ['a small suburb lays ahead, empty houses scorched and peeling.'],
                notification: "the town lies abandoned, its citizens long dead",
                buttons: {
                    'enter': { text: 'explore', nextScene: { 0.3: 'a1', 0.7: 'a3', 1: 'a2' } },
                    'leave': { text: 'leave', nextScene: 'end' }
                }
            },
            'a1': {
                text: ["where the windows of the schoolhouse aren't shattered, they're blackened with soot."],
                buttons: {
                    'enter': { text: 'enter', nextScene: { 0.5: 'b1', 1: 'b2' }, cost: { torch: 1 } },
                    'leave': { text: 'leave town', nextScene: 'end' }
                }
            },
            'a2': {
                combat: true,
                enemy: 'thug',
                chara: 'E',
                damage: 4,
                hit: 0.8,
                attackDelay: 2,
                health: 30,
                loot: { 'cloth': { min: 5, max: 10, chance: 0.8 } },
                notification: 'ambushed on the street.',
                buttons: {
                    'continue': { text: 'continue', nextScene: { 0.5: 'b3', 1: 'b4' } },
                    'leave': { text: 'leave town', nextScene: 'end' }
                }
            },
            'a3': {
                text: ["a squat building up ahead.", 'a green cross barely visible behind grimy windows.'],
                buttons: {
                    'enter': { text: 'enter', nextScene: { 0.5: 'b5', 1: 'end5' }, cost: { torch: 1 } },
                    'leave': { text: 'leave town', nextScene: 'end' }
                }
            },
            'b1': {
                text: ['a small cache of supplies is tucked inside a rusting locker.'],
                loot: { 'cured meat': { min: 1, max: 5, chance: 1 }, 'torch': { min: 1, max: 3, chance: 0.8 } },
                buttons: {
                    'continue': { text: 'continue', nextScene: { 0.5: 'c1', 1: 'c2' } },
                    'leave': { text: 'leave town', nextScene: 'end' }
                }
            },
            'b2': {
                combat: true,
                enemy: 'scavenger',
                chara: 'E',
                damage: 4,
                hit: 0.8,
                attackDelay: 2,
                health: 30,
                loot: { 'cloth': { min: 5, max: 10, chance: 0.8 } },
                notification: 'a scavenger waits just inside the door.',
                buttons: {
                    'continue': { text: 'continue', nextScene: { 0.5: 'c2', 1: 'c3' } },
                    'leave': { text: 'leave town', nextScene: 'end' }
                }
            },
            'b3': {
                combat: true,
                enemy: 'beast',
                chara: 'R',
                damage: 3,
                hit: 0.8,
                attackDelay: 1,
                health: 25,
                loot: { 'teeth': { min: 1, max: 5, chance: 1 } },
                notification: 'a beast stands alone in an overgrown park.',
                buttons: {
                    'continue': { text: 'continue', nextScene: { 0.5: 'c4', 1: 'c5' } },
                    'leave': { text: 'leave town', nextScene: 'end' }
                }
            },
            'b4': {
                text: ['an overturned caravan is spread across the pockmarked street.'],
                loot: { 'cured meat': { min: 1, max: 5, chance: 0.8 } },
                buttons: {
                    'continue': { text: 'continue', nextScene: { 0.5: 'c5', 1: 'c6' } },
                    'leave': { text: 'leave town', nextScene: 'end' }
                }
            },
            'b5': {
                combat: true,
                enemy: 'madman',
                chara: 'E',
                damage: 6,
                hit: 0.3,
                attackDelay: 1,
                health: 10,
                loot: { 'cured meat': { min: 1, max: 5, chance: 0.9 } },
                notification: 'a madman attacks, screeching.',
                buttons: {
                    'continue': { text: 'continue', nextScene: { 0.3: 'end5', 1: 'end6' } },
                    'leave': { text: 'leave town', nextScene: 'end' }
                }
            },
            'c1': {
                combat: true,
                enemy: 'thug',
                chara: 'E',
                damage: 4,
                hit: 0.8,
                attackDelay: 2,
                health: 30,
                loot: { 'cloth': { min: 5, max: 10, chance: 0.8 } },
                notification: 'a thug moves out of the shadows.',
                buttons: {
                    'continue': { text: 'continue', nextScene: { 1: 'd1' } },
                    'leave': { text: 'leave town', nextScene: 'end' }
                }
            },
            'c2': {
                combat: true,
                enemy: 'beast',
                chara: 'R',
                damage: 3,
                hit: 0.8,
                attackDelay: 1,
                health: 25,
                loot: { 'teeth': { min: 1, max: 5, chance: 1 } },
                notification: 'a beast charges out of a ransacked classroom.',
                buttons: {
                    'continue': { text: 'continue', nextScene: { 1: 'd1' } },
                    'leave': { text: 'leave town', nextScene: 'end' }
                }
            },
            'c3': {
                text: ['through the large gymnasium doors, footsteps can be heard.'],
                buttons: {
                    'continue': { text: 'enter', nextScene: { 1: 'd1' } },
                    'leave': { text: 'leave town', nextScene: 'end' }
                }
            },
            'c4': {
                combat: true,
                enemy: 'beast',
                chara: 'R',
                damage: 4,
                hit: 0.8,
                attackDelay: 1,
                health: 25,
                loot: { 'teeth': { min: 1, max: 5, chance: 1 } },
                notification: 'another beast, draw by the noise, leaps out of a copse of trees.',
                buttons: {
                    'continue': { text: 'continue', nextScene: { 1: 'd2' } },
                    'leave': { text: 'leave town', nextScene: 'end' }
                }
            },
            'c5': {
                text: ["something's causing a commotion a ways down the road."],
                buttons: {
                    'continue': { text: 'continue', nextScene: { 1: 'd2' } },
                    'leave': { text: 'leave town', nextScene: 'end' }
                }
            },
            'c6': {
                text: ['a small basket of food is hidden under a park bench, with a note attached.'],
                loot: { 'cured meat': { min: 1, max: 5, chance: 1 } },
                buttons: {
                    'continue': { text: 'continue', nextScene: { 1: 'd2' } },
                    'leave': { text: 'leave town', nextScene: 'end' }
                }
            },
            'd1': {
                combat: true,
                enemy: 'scavenger',
                chara: 'E',
                damage: 5,
                hit: 0.8,
                attackDelay: 2,
                health: 30,
                loot: { 'cured meat': { min: 1, max: 5, chance: 1 }, 'steel sword': { min: 1, max: 1, chance: 0.5 } },
                notification: 'a panicked scavenger bursts through the door, screaming.',
                buttons: {
                    'continue': { text: 'continue', nextScene: { 0.5: 'end1', 1: 'end2' } },
                    'leave': { text: 'leave town', nextScene: 'end' }
                }
            },
            'd2': {
                combat: true,
                enemy: 'vigilante',
                chara: 'D',
                damage: 6,
                hit: 0.8,
                attackDelay: 2,
                health: 30,
                loot: { 'cured meat': { min: 1, max: 5, chance: 1 } },
                notification: "a man stands over a dead wanderer. notices he's not alone.",
                buttons: {
                    'continue': { text: 'continue', nextScene: { 0.5: 'end3', 1: 'end4' } },
                    'leave': { text: 'leave town', nextScene: 'end' }
                }
            },
            'end1': {
                text: ['scavenger had a small camp in the school.'],
                loot: { 'steel sword': { min: 1, max: 1, chance: 1 }, 'steel': { min: 5, max: 10, chance: 1 } },
                buttons: { 'leave': { text: 'leave town', nextScene: 'end' } }
            },
            'end2': {
                text: ["scavenger'd been looking for supplies in here, it seems."],
                loot: { 'coal': { min: 5, max: 10, chance: 1 }, 'cured meat': { min: 5, max: 10, chance: 1 } },
                buttons: { 'leave': { text: 'leave town', nextScene: 'end' } }
            },
            'end3': {
                text: ["beneath the wanderer's rags, clutched in one of its many hands, a glint of steel."],
                loot: { 'rifle': { min: 1, max: 1, chance: 1 }, 'bullets': { min: 1, max: 5, chance: 1 } },
                buttons: { 'leave': { text: 'leave town', nextScene: 'end' } }
            },
            'end4': {
                text: ['eye for an eye seems fair.', 'always worked before, at least.'],
                loot: { 'cured meat': { min: 5, max: 10, chance: 1 }, 'iron': { min: 5, max: 10, chance: 1 } },
                buttons: { 'leave': { text: 'leave town', nextScene: 'end' } }
            },
            'end5': {
                text: ['some medicine abandoned in the drawers.'],
                loot: { 'medicine': { min: 2, max: 5, chance: 1 } },
                buttons: { 'leave': { text: 'leave town', nextScene: 'end' } }
            },
            'end6': {
                text: ['the clinic has been ransacked.', 'only dust and stains remain.'],
                buttons: { 'leave': { text: 'leave town', nextScene: 'end' } }
            }
        }
    },
    "city": {
        title: 'A Ruined City',
        scenes: {
            'start': {
                text: ['a battered highway sign stands guard at the entrance to this once-great city.'],
                notification: "the towers of a decaying city dominate the skyline",
                buttons: {
                    'enter': { text: 'explore', nextScene: { 0.2: 'a1', 0.5: 'a2', 0.8: 'a3', 1: 'a4' } },
                    'leave': { text: 'leave', nextScene: 'end' }
                }
            },
            'a1': {
                text: ['the streets are empty.', 'the air is filled with dust, driven relentlessly by the hard winds.'],
                buttons: {
                    'continue': { text: 'continue', nextScene: { 0.5: 'b1', 1: 'b2' } },
                    'leave': { text: 'leave city', nextScene: 'end' }
                }
            },
            'a2': {
                text: ['orange traffic cones are set across the street, faded and cracked.', 'lights flash through the alleys between buildings.'],
                buttons: {
                    'continue': { text: 'continue', nextScene: { 0.5: 'b3', 1: 'b4' } },
                    'leave': { text: 'leave city', nextScene: 'end' }
                }
            },
            'a3': {
                text: ['a large shanty town sprawls across the streets.'],
                buttons: {
                    'continue': { text: 'continue', nextScene: { 0.5: 'b5', 1: 'b6' } },
                    'leave': { text: 'leave city', nextScene: 'end' }
                }
            },
            'a4': {
                text: ['the shell of an abandoned hospital looms ahead.'],
                buttons: {
                    'enter': { text: 'enter', cost: { 'torch': 1 }, nextScene: { 0.5: 'b7', 1: 'b8' } },
                    'leave': { text: 'leave city', nextScene: 'end' }
                }
            },
            'b1': {
                text: ['the old tower seems mostly intact.', 'the shell of a burned out car blocks the entrance.'],
                buttons: {
                    'enter': { text: 'enter', nextScene: { 0.5: 'c1', 1: 'c2' } },
                    'leave': { text: 'leave city', nextScene: 'end' }
                }
            },
            'b2': {
                combat: true,
                notification: 'a huge lizard scrambles up out of the darkness of an old metro station.',
                enemy: 'lizard',
                chara: 'R',
                damage: 5,
                hit: 0.8,
                attackDelay: 2,
                health: 20,
                loot: { 'scales': { min: 5, max: 10, chance: 0.8 } },
                buttons: {
                    'descend': { text: 'descend', nextScene: { 0.5: 'c2', 1: 'c3' } },
                    'leave': { text: 'leave city', nextScene: 'end' }
                }
            },
            'b3': {
                notification: 'the shot echoes in the empty street.',
                combat: true,
                enemy: 'sniper',
                chara: 'D',
                damage: 15,
                hit: 0.8,
                attackDelay: 4,
                health: 30,
                ranged: true,
                loot: { 'cured meat': { min: 1, max: 5, chance: 0.8 } },
                buttons: {
                    'continue': { text: 'continue', nextScene: { 0.5: 'c4', 1: 'c5' } },
                    'leave': { text: 'leave city', nextScene: 'end' }
                }
            },
            'b4': {
                notification: 'the soldier steps out from between the buildings, rifle raised.',
                combat: true,
                enemy: 'soldier',
                ranged: true,
                chara: 'D',
                damage: 8,
                hit: 0.8,
                attackDelay: 2,
                health: 50,
                loot: { 'cured meat': { min: 1, max: 5, chance: 0.8 } },
                buttons: {
                    'continue': { text: 'continue', nextScene: { 0.5: 'c5', 1: 'c6' } },
                    'leave': { text: 'leave city', nextScene: 'end' }
                }
            },
            'b5': {
                notification: 'a frail man stands defiantly, blocking the path.',
                combat: true,
                enemy: 'frail man',
                chara: 'E',
                damage: 1,
                hit: 0.8,
                attackDelay: 2,
                health: 10,
                loot: { 'cured meat': { min: 1, max: 5, chance: 0.8 } },
                buttons: {
                    'continue': { text: 'continue', nextScene: { 0.5: 'c7', 1: 'c8' } },
                    'leave': { text: 'leave city', nextScene: 'end' }
                }
            },
            'b6': {
                text: ['nothing but downcast eyes.', 'the people here were broken a long time ago.'],
                buttons: {
                    'continue': { text: 'continue', nextScene: { 0.5: 'c8', 1: 'c9' } },
                    'leave': { text: 'leave city', nextScene: 'end' }
                }
            },
            'b7': {
                text: ['empty corridors.', 'the place has been swept clean by scavengers.'],
                buttons: {
                    'continue': { text: 'continue', nextScene: { 0.3: 'c12', 0.7: 'c10', 1: 'c11' } },
                    'leave': { text: 'leave city', nextScene: 'end' }
                }
            },
            'b8': {
                notification: 'an old man bursts through a door, wielding a scalpel.',
                combat: true,
                enemy: 'old man',
                chara: 'E',
                damage: 3,
                hit: 0.5,
                attackDelay: 2,
                health: 10,
                loot: { 'cured meat': { min: 1, max: 3, chance: 0.5 } },
                buttons: {
                    'continue': { text: 'continue', nextScene: { 0.3: 'c13', 0.7: 'c11', 1: 'end15' } },
                    'leave': { text: 'leave city', nextScene: 'end' }
                }
            },
            'c1': {
                notification: 'a thug is waiting on the other side of the wall.',
                combat: true,
                enemy: 'thug',
                chara: 'E',
                damage: 3,
                hit: 0.8,
                attackDelay: 2,
                health: 30,
                loot: { 'steel sword': { min: 1, max: 1, chance: 0.5 } },
                buttons: {
                    'continue': { text: 'continue', nextScene: { 0.5: 'd1', 1: 'd2' } },
                    'leave': { text: 'leave city', nextScene: 'end' }
                }
            },
            'c2': {
                notification: 'a snarling beast jumps out from behind a car.',
                combat: true,
                enemy: 'beast',
                chara: 'R',
                damage: 2,
                hit: 0.8,
                attackDelay: 1,
                health: 30,
                loot: { 'meat': { min: 1, max: 5, chance: 0.8 } },
                buttons: {
                    'continue': { text: 'continue', nextScene: { 1: 'd2' } },
                    'leave': { text: 'leave city', nextScene: 'end' }
                }
            },
            'c3': {
                text: ['street above the subway platform is blown away.', 'lets some light down into the dusty haze.'],
                buttons: {
                    'enter': { text: 'investigate', cost: { 'torch': 1 }, nextScene: { 0.5: 'd2', 1: 'd3' } },
                    'leave': { text: 'leave city', nextScene: 'end' }
                }
            },
            'c4': {
                text: ['looks like a camp of sorts up ahead.', 'rusted chainlink is pulled across an alleyway.'],
                buttons: {
                    'enter': { text: 'continue', nextScene: { 0.5: 'd4', 1: 'd5' } },
                    'leave': { text: 'leave city', nextScene: 'end' }
                }
            },
            'c5': {
                text: ['more voices can be heard ahead.', 'they must be here for a reason.'],
                buttons: {
                    'enter': { text: 'continue', nextScene: { 1: 'd5' } },
                    'leave': { text: 'leave city', nextScene: 'end' }
                }
            },
            'c6': {
                text: ['the sound of gunfire carries on the wind.', 'the street ahead glows with firelight.'],
                buttons: {
                    'enter': { text: 'continue', nextScene: { 0.5: 'd5', 1: 'd6' } },
                    'leave': { text: 'leave city', nextScene: 'end' }
                }
            },
            'c7': {
                text: ['more squatters are crowding around now.', 'someone throws a stone.'],
                buttons: {
                    'enter': { text: 'continue', nextScene: { 0.5: 'd7', 1: 'd8' } },
                    'leave': { text: 'leave city', nextScene: 'end' }
                }
            },
            'c8': {
                text: ['an improvised shop is set up on the sidewalk.', 'the owner stands by, stoic.'],
                loot: { 'steel sword': { min: 1, max: 1, chance: 0.8 } },
                buttons: {
                    'enter': { text: 'continue', nextScene: { 1: 'd8' } },
                    'leave': { text: 'leave city', nextScene: 'end' }
                }
            },
            'c9': {
                text: ['strips of meat hang drying by the side of the street.', 'the people back away, avoiding eye contact.'],
                loot: { 'cured meat': { min: 5, max: 10, chance: 1 } },
                buttons: {
                    'enter': { text: 'continue', nextScene: { 0.5: 'd8', 1: 'd9' } },
                    'leave': { text: 'leave city', nextScene: 'end' }
                }
            },
            'c10': {
                text: ['someone has locked and barricaded the door to this operating theatre.'],
                buttons: {
                    'enter': { text: 'continue', nextScene: { 0.2: 'end12', 0.6: 'd10', 1: 'd11' } },
                    'leave': { text: 'leave city', nextScene: 'end' }
                }
            },
            'c11': {
                notification: 'a tribe of elderly squatters is camped out in this ward.',
                combat: true,
                enemy: 'squatters',
                plural: true,
                chara: 'EEE',
                damage: 2,
                hit: 0.7,
                attackDelay: 0.5,
                health: 40,
                loot: { 'cured meat': { min: 1, max: 3, chance: 0.5 } },
                buttons: {
                    'continue': { text: 'continue', nextScene: { 1: 'end10' } },
                    'leave': { text: 'leave city', nextScene: 'end' }
                }
            },
            'c12': {
                notification: 'a pack of lizards rounds the corner.',
                combat: true,
                enemy: 'lizards',
                plural: true,
                chara: 'RRR',
                damage: 4,
                hit: 0.7,
                attackDelay: 0.7,
                health: 30,
                loot: { 'meat': { min: 3, max: 8, chance: 1 } },
                buttons: {
                    'continue': { text: 'continue', nextScene: { 1: 'end10' } },
                    'leave': { text: 'leave city', nextScene: 'end' }
                }
            },
            'c13': {
                text: ['strips of meat are hung up to dry in this ward.'],
                loot: { 'cured meat': { min: 3, max: 10, chance: 1 } },
                buttons: {
                    'continue': { text: 'continue', nextScene: { 0.5: 'end10', 1: 'end11' } },
                    'leave': { text: 'leave city', nextScene: 'end' }
                }
            },
            'd1': {
                notification: 'a large bird nests at the top of the stairs.',
                combat: true,
                enemy: 'bird',
                chara: 'R',
                damage: 5,
                hit: 0.7,
                attackDelay: 1,
                health: 45,
                loot: { 'meat': { min: 5, max: 10, chance: 0.8 } },
                buttons: {
                    'continue': { text: 'continue', nextScene: { 0.5: 'end1', 1: 'end2' } },
                    'leave': { text: 'leave city', nextScene: 'end' }
                }
            },
            'd2': {
                text: ["the debris is denser here.", "maybe some useful stuff in the rubble."],
                loot: { 'bullets': { min: 1, max: 5, chance: 0.5 }, 'steel': { min: 1, max: 10, chance: 0.8 } },
                buttons: {
                    'continue': { text: 'continue', nextScene: { 1: 'end2' } },
                    'leave': { text: 'leave city', nextScene: 'end' }
                }
            },
            'd3': {
                notification: 'a swarm of rats rushes up the tunnel.',
                combat: true,
                enemy: 'rats',
                plural: true,
                chara: 'RRR',
                damage: 1,
                hit: 0.8,
                attackDelay: 0.25,
                health: 60,
                loot: { 'fur': { min: 5, max: 10, chance: 0.8 } },
                buttons: {
                    'continue': { text: 'continue', nextScene: { 0.5: 'end2', 1: 'end3' } },
                    'leave': { text: 'leave city', nextScene: 'end' }
                }
            },
            'd4': {
                notification: 'a large man attacks, waving a bayonet.',
                combat: true,
                enemy: 'veteran',
                chara: 'D',
                damage: 6,
                hit: 0.8,
                attackDelay: 2,
                health: 45,
                loot: { 'bayonet': { min: 1, max: 1, chance: 0.5 } },
                buttons: {
                    'continue': { text: 'continue', nextScene: { 0.5: 'end4', 1: 'end5' } },
                    'leave': { text: 'leave city', nextScene: 'end' }
                }
            },
            'd5': {
                notification: 'a second soldier opens fire.',
                combat: true,
                enemy: 'soldier',
                ranged: true,
                chara: 'D',
                damage: 8,
                hit: 0.8,
                attackDelay: 2,
                health: 50,
                loot: { 'cured meat': { min: 1, max: 5, chance: 0.8 } },
                buttons: {
                    'continue': { text: 'continue', nextScene: { 1: 'end5' } },
                    'leave': { text: 'leave city', nextScene: 'end' }
                }
            },
            'd6': {
                notification: 'a masked soldier rounds the corner, gun drawn',
                combat: true,
                enemy: 'commando',
                chara: 'D',
                ranged: true,
                damage: 3,
                hit: 0.9,
                attackDelay: 2,
                health: 55,
                loot: { 'rifle': { min: 1, max: 1, chance: 0.5 } },
                buttons: {
                    'continue': { text: 'continue', nextScene: { 0.5: 'end5', 1: 'end6' } },
                    'leave': { text: 'leave city', nextScene: 'end' }
                }
            },
            'd7': {
                notification: 'the crowd surges forward.',
                combat: true,
                enemy: 'squatters',
                plural: true,
                chara: 'EEE',
                damage: 2,
                hit: 0.7,
                attackDelay: 0.5,
                health: 40,
                loot: { 'cloth': { min: 1, max: 5, chance: 0.8 } },
                buttons: {
                    'continue': { text: 'continue', nextScene: { 0.5: 'end7', 1: 'end8' } },
                    'leave': { text: 'leave city', nextScene: 'end' }
                }
            },
            'd8': {
                notification: 'a youth lashes out with a tree branch.',
                combat: true,
                enemy: 'youth',
                chara: 'E',
                damage: 2,
                hit: 0.7,
                attackDelay: 1,
                health: 45,
                loot: { 'cloth': { min: 1, max: 5, chance: 0.8 } },
                buttons: {
                    'continue': { text: 'continue', nextScene: { 1: 'end8' } },
                    'leave': { text: 'leave city', nextScene: 'end' }
                }
            },
            'd9': {
                notification: 'a squatter stands firmly in the doorway of a small hut.',
                combat: true,
                enemy: 'squatter',
                chara: 'E',
                damage: 3,
                hit: 0.8,
                attackDelay: 2,
                health: 20,
                loot: { 'cloth': { min: 1, max: 5, chance: 0.8 } },
                buttons: {
                    'continue': { text: 'continue', nextScene: { 0.5: 'end8', 1: 'end9' } },
                    'leave': { text: 'leave city', nextScene: 'end' }
                }
            },
            'd10': {
                notification: 'behind the door, a deformed figure awakes and attacks.',
                combat: true,
                enemy: 'deformed',
                chara: 'T',
                damage: 8,
                hit: 0.6,
                attackDelay: 2,
                health: 40,
                loot: { 'cloth': { min: 1, max: 5, chance: 0.8 } },
                buttons: { 'continue': { text: 'continue', nextScene: { 1: 'end14' } } }
            },
            'd11': {
                notification: 'as soon as the door is open a little bit, hundreds of tentacles erupt.',
                combat: true,
                enemy: 'tentacles',
                plural: true,
                chara: 'TTT',
                damage: 2,
                hit: 0.6,
                attackDelay: 0.5,
                health: 60,
                loot: { 'meat': { min: 10, max: 20, chance: 1 } },
                buttons: { 'continue': { text: 'continue', nextScene: { 1: 'end13' } } }
            },
            'end1': {
                text: ['bird must have liked shiney things.', 'some good stuff woven into its nest.'],
                loot: { bullets: { min: 5, max: 10, chance: 0.8 }, bolas: { min: 1, max: 5, chance: 0.5 } },
                buttons: { 'leave': { text: 'leave city', nextScene: 'end' } }
            },
            'end2': {
                text: ['not much here.', 'scavengers must have gotten to this place already.'],
                loot: { torch: { min: 1, max: 5, chance: 0.8 }, 'cured meat': { min: 1, max: 5, chance: 0.5 } },
                buttons: { 'leave': { text: 'leave city', nextScene: 'end' } }
            },
            'end3': {
                text: ['the tunnel opens up at another platform.', 'the walls are scorched from an old battle.'],
                loot: { rifle: { min: 1, max: 1, chance: 0.8 }, bullets: { min: 1, max: 5, chance: 0.8 } },
                buttons: { 'leave': { text: 'leave city', nextScene: 'end' } }
            },
            'end4': {
                text: ['the small military outpost is well supplied.'],
                loot: { rifle: { min: 1, max: 1, chance: 1 }, bullets: { min: 1, max: 10, chance: 1 } },
                buttons: { 'leave': { text: 'leave city', nextScene: 'end' } }
            },
            'end5': {
                text: ['searching the bodies yields a few supplies.', 'more soldiers will be on their way.'],
                loot: { rifle: { min: 1, max: 1, chance: 1 }, bullets: { min: 1, max: 10, chance: 1 } },
                buttons: { 'leave': { text: 'leave city', nextScene: 'end' } }
            },
            'end6': {
                text: ['the small settlement has clearly been burning a while.'],
                loot: { 'laser rifle': { min: 1, max: 1, chance: 0.5 }, 'cured meat': { min: 1, max: 10, chance: 1 } },
                buttons: { 'leave': { text: 'leave city', nextScene: 'end' } }
            },
            'end7': {
                text: ['the remaining settlers flee from the violence, their belongings forgotten.'],
                loot: { 'steel sword': { min: 1, max: 1, chance: 0.8 }, 'cured meat': { min: 1, max: 10, chance: 1 } },
                buttons: { 'leave': { text: 'leave city', nextScene: 'end' } }
            },
            'end8': {
                text: ['the young settler was carrying a canvas sack.', "it contains travelling gear, and a few trinkets."],
                loot: { 'steel sword': { min: 1, max: 1, chance: 0.8 }, 'bolas': { min: 1, max: 5, chance: 0.5 } },
                buttons: { 'leave': { text: 'leave city', nextScene: 'end' } }
            },
            'end9': {
                text: ['inside the hut, a child cries.', "a few belongings rest against the walls."],
                loot: { 'rifle': { min: 1, max: 1, chance: 0.8 }, bullets: { min: 1, max: 5, chance: 0.8 } },
                buttons: { 'leave': { text: 'leave city', nextScene: 'end' } }
            },
            'end10': {
                text: ['the stench of rot and death fills the operating theatres.', "a few items are scattered on the ground."],
                loot: { 'energy cell': { min: 1, max: 1, chance: 0.3 }, 'medicine': { min: 1, max: 5, chance: 0.3 } },
                buttons: { 'leave': { text: 'leave city', nextScene: 'end' } }
            },
            'end11': {
                text: ['a pristine medicine cabinet at the end of a hallway.', "the rest of the hospital is empty."],
                loot: { 'energy cell': { min: 1, max: 1, chance: 0.2 }, 'medicine': { min: 3, max: 10, chance: 1 } },
                buttons: { 'leave': { text: 'leave city', nextScene: 'end' } }
            },
            'end12': {
                text: ['someone had been stockpiling loot here.'],
                loot: { 'energy cell': { min: 1, max: 3, chance: 0.2 }, 'medicine': { min: 3, max: 10, chance: 0.5 } },
                buttons: { 'leave': { text: 'leave city', nextScene: 'end' } }
            },
            'end13': {
                text: ['the tentacular horror is defeated.', 'inside, the remains of its victims are everywhere.'],
                loot: { 'steel sword': { min: 1, max: 3, chance: 0.5 }, rifle: { min: 1, max: 2, chance: 0.3 } },
                buttons: { 'leave': { text: 'leave city', nextScene: 'end' } }
            },
            'end14': {
                text: ['the warped man lies dead.', 'the operating theatre has a lot of curious equipment.'],
                loot: { 'energy cell': { min: 2, max: 5, chance: 0.8 }, 'medicine': { min: 3, max: 12, chance: 1 } },
                buttons: { 'leave': { text: 'leave city', nextScene: 'end' } }
            },
            'end15': {
                text: ['the old man had a small cache of interesting items.'],
                loot: { 'alien alloy': { min: 1, max: 1, chance: 0.8 }, 'medicine': { min: 1, max: 4, chance: 1 } },
                buttons: { 'leave': { text: 'leave city', nextScene: 'end' } }
            }
        }
    },
    "house": {
        title: 'An Old House',
        scenes: {
            'start': {
                text: ['an old house remains here, once white siding yellowed and peeling.', 'the door hangs open.'],
                notification: 'the remains of an old house stand as a monument to simpler times',
                buttons: {
                    'enter': { text: 'go inside', nextScene: { 0.25: 'medicine', 0.5: 'supplies', 1: 'occupied' } },
                    'leave': { text: 'leave', nextScene: 'end' }
                }
            },
            'supplies': {
                text: ['the house is abandoned, but not yet picked over.', 'still a few drops of water in the old well.'],
                loot: { 'cured meat': { min: 1, max: 10, chance: 0.8 }, 'leather': { min: 1, max: 10, chance: 0.2 } },
                buttons: { 'leave': { text: 'leave', nextScene: 'end' } }
            },
            'medicine': {
                text: ['the house has been ransacked.', 'but there is a cache of medicine under the floorboards.'],
                loot: { 'medicine': { min: 2, max: 5, chance: 1 } },
                buttons: { 'leave': { text: 'leave', nextScene: 'end' } }
            },
            'occupied': {
                combat: true,
                enemy: 'squatter',
                chara: 'E',
                damage: 3,
                hit: 0.8,
                attackDelay: 2,
                health: 10,
                notification: 'a man charges down the hall, a rusty blade in his hand',
                loot: { 'cured meat': { min: 1, max: 10, chance: 0.8 } },
                buttons: { 'leave': { text: 'leave', nextScene: 'end' } }
            }
        }
    },
    "battlefield": {
        title: 'A Forgotten Battlefield',
        scenes: {
            'start': {
                text: ['a battle was fought here, long ago.', 'battered technology from both sides lays dormant on the blasted landscape.'],
                loot: { 'rifle': { min: 1, max: 3, chance: 0.5 }, 'bullets': { min: 5, max: 20, chance: 0.8 } },
                buttons: { 'leave': { text: 'leave', nextScene: 'end' } }
            }
        }
    },
    "borehole": {
        title: 'A Huge Borehole',
        scenes: {
            'start': {
                text: ['a huge hole is cut deep into the earth, evidence of the past harvest.'],
                loot: { 'alien alloy': { min: 1, max: 3, chance: 1 } },
                buttons: { 'leave': { text: 'leave', nextScene: 'end' } }
            }
        }
    },
    "ship": {
        title: 'A Crashed Ship',
        scenes: {
            'start': {
                text: ['the familiar curves of a wanderer vessel rise up out of the dust and ash. '],
                buttons: { 'leavel': { text: 'salvage', nextScene: 'end' } }
            }
        }
    },
    "sulphurmine": {
        title: 'The Sulphur Mine',
        scenes: {
            'start': {
                text: ["the military is already set up at the mine's entrance.", 'soldiers patrol the perimeter, rifles slung over their shoulders.'],
                notification: 'a military perimeter is set up around the mine.',
                buttons: {
                    'attack': { text: 'attack', nextScene: { 1: 'a1' } },
                    'leave': { text: 'leave', nextScene: 'end' }
                }
            },
            'a1': {
                combat: true,
                enemy: 'soldier',
                ranged: true,
                chara: 'D',
                damage: 8,
                hit: 0.8,
                attackDelay: 2,
                health: 50,
                loot: { 'cured meat': { min: 1, max: 5, chance: 0.8 } },
                notification: 'a soldier, alerted, opens fire.',
                buttons: {
                    'continue': { text: 'continue', nextScene: { 1: 'a2' } },
                    'run': { text: 'run', nextScene: 'end' }
                }
            },
            'a2': {
                combat: true,
                enemy: 'soldier',
                ranged: true,
                chara: 'D',
                damage: 8,
                hit: 0.8,
                attackDelay: 2,
                health: 50,
                loot: { 'cured meat': { min: 1, max: 5, chance: 0.8 } },
                notification: 'a second soldier joins the fight.',
                buttons: {
                    'continue': { text: 'continue', nextScene: { 1: 'a3' } },
                    'run': { text: 'run', nextScene: 'end' }
                }
            },
            'a3': {
                combat: true,
                enemy: 'veteran',
                chara: 'D',
                damage: 10,
                hit: 0.8,
                attackDelay: 2,
                health: 65,
                loot: { 'bayonet': { min: 1, max: 1, chance: 0.5 } },
                notification: 'a grizzled soldier attacks, waving a bayonet.',
                buttons: { 'continue': { text: 'continue', nextScene: { 1: 'cleared' } } }
            },
            'cleared': {
                text: ['the military presence has been cleared.', 'the mine is now safe for workers.'],
                notification: 'the sulphur mine is clear of dangers',
                buttons: { 'leave': { text: 'leave', nextScene: 'end' } }
            }
        }
    },
    "coalmine": {
        title: 'The Coal Mine',
        scenes: {
            'start': {
                text: ['camp fires burn by the entrance to the mine.', 'men mill about, weapons at the ready.'],
                notification: 'this old mine is not abandoned',
                buttons: {
                    'attack': { text: 'attack', nextScene: { 1: 'a1' } },
                    'leave': { text: 'leave', nextScene: 'end' }
                }
            },
            'a1': {
                combat: true,
                enemy: 'man',
                chara: 'E',
                damage: 3,
                hit: 0.8,
                attackDelay: 2,
                health: 10,
                loot: { 'cured meat': { min: 1, max: 5, chance: 0.8 } },
                notification: 'a man joins the fight',
                buttons: {
                    'continue': { text: 'continue', nextScene: { 1: 'a2' } },
                    'run': { text: 'run', nextScene: 'end' }
                }
            },
            'a2': {
                combat: true,
                enemy: 'man',
                chara: 'E',
                damage: 3,
                hit: 0.8,
                attackDelay: 2,
                health: 10,
                loot: { 'cured meat': { min: 1, max: 5, chance: 0.8 } },
                notification: 'a man joins the fight',
                buttons: {
                    'continue': { text: 'continue', nextScene: { 1: 'a3' } },
                    'run': { text: 'run', nextScene: 'end' }
                }
            },
            'a3': {
                combat: true,
                enemy: 'chief',
                chara: 'D',
                damage: 5,
                hit: 0.8,
                attackDelay: 2,
                health: 20,
                loot: { 'cured meat': { min: 5, max: 10, chance: 1 } },
                notification: 'only the chief remains.',
                buttons: { 'continue': { text: 'continue', nextScene: { 1: 'cleared' } } }
            },
            'cleared': {
                text: ['the camp is still, save for the crackling of the fires.', 'the mine is now safe for workers.'],
                notification: 'the coal mine is clear of dangers',
                buttons: { 'leave': { text: 'leave', nextScene: 'end' } }
            }
        }
    },
    "ironmine": {
        title: 'The Iron Mine',
        scenes: {
            'start': {
                text: ['an old iron mine sits here, tools abandoned and left to rust.', 'feral howls echo out of the darkness.'],
                notification: 'the path leads to an abandoned mine',
                buttons: {
                    'enter': { text: 'go inside', nextScene: { 1: 'enter' }, cost: { 'torch': 1 } },
                    'leave': { text: 'leave', nextScene: 'end' }
                }
            },
            'enter': {
                combat: true,
                enemy: 'beastly matriarch',
                chara: 'T',
                damage: 4,
                hit: 0.8,
                attackDelay: 2,
                health: 10,
                loot: { 'teeth': { min: 5, max: 10, chance: 1 } },
                notification: 'a large creature lunges, muscles rippling in the torchlight',
                buttons: { 'leave': { text: 'leave', nextScene: { 1: 'cleared' } } }
            },
            'cleared': {
                text: ['the beast is dead.', 'the mine is now safe for workers.'],
                notification: 'the iron mine is clear of dangers',
                buttons: { 'leave': { text: 'leave', nextScene: 'end' } }
            }
        }
    },
    "cache": {
        title: 'A Destroyed Village',
        scenes: {
            'start': {
                text: ['a destroyed village lies in the dust.', 'charred bodies litter the ground.'],
                notification: 'the metallic tang of wanderer afterburner hangs in the air.',
                buttons: {
                    'enter': { text: 'enter', nextScene: { 1: 'underground' } },
                    'leave': { text: 'leave', nextScene: 'end' }
                }
            },
            'underground': {
                text: ['a shack stands at the center of the village.', 'there are still supplies inside.'],
                buttons: { 'take': { text: 'take', nextScene: { 1: 'exit' } } }
            },
            'exit': {
                text: ['all the work of a previous generation is here.', 'ripe for the picking.'],
                buttons: { 'leave': { text: 'leave', nextScene: 'end' } }
            }
        }
    },

    // === 岛屿地标场景 ===
    "freshwater": {
        title: '淡水潭',
        scenes: {
            'start': {
                text: ['你发现了一个清澈的淡水潭', '水很干净，可以饮用'],
                notification: '清澈的淡水潭',
                buttons: {
                    'drink': { text: '喝水', onLoad: function() {}, nextScene: 'end' },
                    'fill': { text: '装满水袋', available: function() { return false; }, onLoad: function() {}, nextScene: 'end' },
                    'leave': { text: '离开', nextScene: 'end' }
                }
            }
        }
    },

    "abandoned_camp": {
        title: '废弃营地',
        scenes: {
            'start': {
                text: ['一个废弃的营地', '看起来有人在这里待过'],
                notification: '废弃的营地',
                buttons: {
                    'search': { text: '搜索', nextScene: { 0.4: 'good', 0.7: 'okay', 1: 'empty' } },
                    'leave': { text: '离开', nextScene: 'end' }
                }
            },
            'good': {
                text: ['你找到了有用的物资！'],
                loot: { 'rope': { min: 3, max: 8, chance: 0.8 }, 'palm_leaf': { min: 5, max: 10, chance: 0.6 } },
                buttons: { 'leave': { text: '离开', nextScene: 'end' } }
            },
            'okay': {
                text: ['你找到了一些东西'],
                loot: { 'rope': { min: 1, max: 3, chance: 0.6 }, 'wood': { min: 3, max: 6, chance: 0.5 } },
                buttons: { 'leave': { text: '离开', nextScene: 'end' } }
            },
            'empty': {
                text: ['什么也没找到'],
                buttons: { 'leave': { text: '离开', nextScene: 'end' } }
            }
        }
    },

    "shipwreck": {
        title: '沉船',
        scenes: {
            'start': {
                text: ['一艘大船搁浅在礁石上', '看起来可以找到一些有用的东西'],
                notification: '搁浅的沉船',
                buttons: {
                    'search': { text: '搜索', nextScene: { 0.3: 'good', 0.7: 'okay', 1: 'empty' } },
                    'leave': { text: '离开', nextScene: 'end' }
                }
            },
            'good': {
                text: ['你找到了宝藏！'],
                loot: { 'salvage': { min: 10, max: 25, chance: 1 }, 'gold': { min: 5, max: 15, chance: 0.8 } },
                buttons: { 'leave': { text: '离开', nextScene: 'end' } }
            },
            'okay': {
                text: ['你找到了一些物资'],
                loot: { 'rope': { min: 3, max: 8, chance: 0.8 }, 'salvage': { min: 5, max: 10, chance: 0.6 } },
                buttons: { 'leave': { text: '离开', nextScene: 'end' } }
            },
            'empty': {
                text: ['什么也没找到'],
                buttons: { 'leave': { text: '离开', nextScene: 'end' } }
            }
        }
    },

    "native_village": {
        title: '原住民村落',
        scenes: {
            'start': {
                text: ['一个小型的原住民村落', '村民们警惕地看着你'],
                notification: '原住民村落',
                buttons: {
                    'trade': { text: '交易', nextScene: 'trade' },
                    'talk': { text: '交谈', nextScene: 'talk' },
                    'leave': { text: '离开', nextScene: 'end' }
                }
            },
            'trade': {
                text: ['村民愿意和你交易'],
                buttons: {
                    'buyMedicine': { text: '买草药 (10 贝壳)', cost: { 'shell': 10 }, reward: { 'medicine': 5 }, nextScene: 'trade' },
                    'buyGem': { text: '买宝石 (30 贝壳)', cost: { 'shell': 30 }, reward: { 'gem': 1 }, nextScene: 'trade' },
                    'back': { text: '返回', nextScene: 'start' }
                }
            },
            'talk': {
                text: ['村民告诉你一些关于这座岛的事', '据说深处有古老的神庙...'],
                buttons: { 'leave': { text: '告辞', nextScene: 'end' } }
            }
        }
    },

    "ruins": {
        title: '古老遗迹',
        scenes: {
            'start': {
                text: ['古老的建筑遗迹', '充满了神秘的气息'],
                notification: '古老的遗迹',
                buttons: {
                    'explore': { text: '探索', nextScene: { 0.3: 'treasure', 0.6: 'danger', 1: 'empty' } },
                    'leave': { text: '离开', nextScene: 'end' }
                }
            },
            'treasure': {
                text: ['你发现了古代宝藏！'],
                loot: { 'gem': { min: 2, max: 5, chance: 1 }, 'gold': { min: 10, max: 30, chance: 0.8 } },
                buttons: { 'leave': { text: '离开', nextScene: 'end' } }
            },
            'danger': {
                text: ['陷阱！你受了伤'],
                damage: 5,
                buttons: { 'leave': { text: '离开', nextScene: 'end' } }
            },
            'empty': {
                text: ['什么也没找到'],
                buttons: { 'leave': { text: '离开', nextScene: 'end' } }
            }
        }
    },

    "lighthouse": {
        title: '灯塔',
        scenes: {
            'start': {
                text: ['一座废弃的灯塔', '顶部似乎还有信号设备'],
                notification: '废弃的灯塔',
                buttons: {
                    'climb': { text: '爬上去', nextScene: 'top' },
                    'leave': { text: '离开', nextScene: 'end' }
                }
            },
            'top': {
                text: ['灯塔顶部有一台无线电', '也许可以用来求救...'],
                buttons: {
                    'repair': { text: '修理无线电', available: function() { return false; }, cost: { 'salvage': 20 }, nextScene: 'fixed' },
                    'signal': { text: '使用信号枪', available: function() { return false; }, cost: { 'flare_gun': 1 }, nextScene: 'signal' },
                    'leave': { text: '离开', nextScene: 'end' }
                }
            },
            'fixed': {
                text: ['无线电修好了！', '你发出了求救信号...', '等待救援...'],
                onLoad: function() { $SM.add('game.rescue_progress', 1); },
                buttons: { 'leave': { text: '离开', nextScene: 'end' } }
            },
            'signal': {
                text: ['信号弹升空！', '希望有人能看到...'],
                onLoad: function() { $SM.add('game.rescue_progress', 0.5); },
                buttons: { 'leave': { text: '离开', nextScene: 'end' } }
            }
        }
    },

    "small_island": {
        title: '小岛',
        scenes: {
            'start': {
                text: ['一个小岛出现在眼前', '可以登陆探索'],
                notification: '小岛',
                buttons: {
                    'land': { text: '登陆', nextScene: { 0.5: 'good', 1: 'empty' } },
                    'leave': { text: '离开', nextScene: 'end' }
                }
            },
            'good': {
                text: ['岛上有些东西'],
                loot: { 'shell': { min: 5, max: 15, chance: 0.8 }, 'fish': { min: 3, max: 8, chance: 0.6 } },
                buttons: { 'leave': { text: '离开', nextScene: 'end' } }
            },
            'empty': {
                text: ['岛上什么也没有'],
                buttons: { 'leave': { text: '离开', nextScene: 'end' } }
            }
        }
    },

    "deep_wreck": {
        title: '深海沉船',
        scenes: {
            'start': {
                text: ['海底有沉船的影子', '可以潜下去看看'],
                notification: '深海沉船',
                buttons: {
                    'dive': { text: '潜水', nextScene: { 0.4: 'good', 0.8: 'okay', 1: 'danger' } },
                    'leave': { text: '离开', nextScene: 'end' }
                }
            },
            'good': {
                text: ['你找到了珍贵的货物！'],
                loot: { 'gold': { min: 10, max: 25, chance: 1 }, 'gem': { min: 1, max: 3, chance: 0.6 } },
                buttons: { 'leave': { text: '离开', nextScene: 'end' } }
            },
            'okay': {
                text: ['你找到了一些东西'],
                loot: { 'salvage': { min: 5, max: 12, chance: 1 }, 'rope': { min: 2, max: 5, chance: 0.5 } },
                buttons: { 'leave': { text: '离开', nextScene: 'end' } }
            },
            'danger': {
                text: ['氧气不足！你勉强浮出水面'],
                damage: 3,
                buttons: { 'leave': { text: '离开', nextScene: 'end' } }
            }
        }
    },

    "mystery": {
        title: '神秘地点',
        scenes: {
            'start': {
                text: ['奇怪的能量波动', '空气中弥漫着神秘的气息'],
                notification: '神秘的能量波动',
                buttons: {
                    'investigate': { text: '调查', nextScene: 'investigate' },
                    'leave': { text: '离开', nextScene: 'end' }
                }
            },
            'investigate': {
                text: ['你发现了一个古老的传送装置', '它似乎还能运作...'],
                buttons: {
                    'activate': { text: '激活', nextScene: 'activate' },
                    'leave': { text: '离开', nextScene: 'end' }
                }
            },
            'activate': {
                text: ['传送装置发出刺眼的光芒！', '你获得了神秘的力量'],
                onLoad: function() {
                    $SM.addPerk('mysterious_power');
                    $SM.add('game.rescue_progress', 2);
                },
                loot: { 'charm': { min: 1, max: 2, chance: 1 } },
                buttons: { 'leave': { text: '离开', nextScene: 'end' } }
            }
        }
    }
};
