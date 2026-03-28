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
