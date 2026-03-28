/**
 * Debug 调试工具模块
 * 提供游戏测试和调试功能，帮助 QA 进行快速测试
 */
var Debug = {
    // 是否已初始化
    initialized: false,

    // 游戏速度倍率
    timeMultiplier: 1,

    // 原始计时器函数
    _originalSetTimeout: null,
    _originalClearTimeout: null,

    // 保存的状态
    savedStates: {},

    // 装备列表
    EQUIPMENT_LIST: [
        // 武器
        'bone spear', 'iron sword', 'steel sword', 'rifle',
        'laser rifle', 'plasma rifle', 'bolas',
        // 护甲
        'leather armour', 'iron armour', 'steel armour', 'kinetic armour',
        // 容器
        'rucksack', 'wagon', 'convoy', 'cargo drone'
    ],

    /**
     * 初始化调试工具
     */
    init: function() {
        if (this.initialized) {
            return;
        }

        // 检查是否启用调试模式
        if (!Engine._debug) {
            console.log('[Debug] 调试模式未启用。设置 Engine.options.debug = true 来启用。');
            return;
        }

        this.initialized = true;
        this._originalSetTimeout = window.setTimeout;
        this._originalClearTimeout = window.clearTimeout;

        // 创建 UI
        this.createUI();

        console.log('[Debug] 调试工具已初始化');
    },

    // ==================== 资源管理 ====================

    /**
     * 添加指定数量的资源
     * @param {string} resourceId - 资源ID
     * @param {number} amount - 数量
     */
    addResource: function(resourceId, amount) {
        if (typeof $SM !== 'undefined') {
            $SM.add('stores["' + resourceId + '"]', amount);
            this.log('添加资源: ' + resourceId + ' x' + amount);
        } else {
            console.error('[Debug] $SM 未定义');
        }
    },

    /**
     * 添加所有资源
     * @param {number} amount - 每种资源的数量
     */
    addAllResources: function(amount) {
        if (typeof Resources !== 'undefined') {
            var allResources = Resources.getAllIds();
            for (var i = 0; i < allResources.length; i++) {
                this.addResource(allResources[i], amount);
            }
            this.log('已添加所有资源 x' + amount);
        } else {
            // 使用预定义的资源列表
            var defaultResources = [
                'wood', 'stone', 'palm_leaf', 'rope', 'shell', 'leather', 'bait',
                'fish', 'coconut', 'fruit', 'dried_fish', 'water',
                'medicine', 'healing_salve', 'iron', 'salvage', 'torch',
                'gold', 'gem', 'charm', 'compass', 'radio', 'flare_gun'
            ];
            for (var j = 0; j < defaultResources.length; j++) {
                this.addResource(defaultResources[j], amount);
            }
            this.log('已添加所有资源 x' + amount);
        }
    },

    /**
     * 重置所有资源
     */
    resetResources: function() {
        if (typeof $SM !== 'undefined') {
            $SM.set('stores', {});
            this.log('已重置所有资源');
        }
    },

    // ==================== 建筑管理 ====================

    /**
     * 解锁所有建筑
     * @param {number} num - 每种建筑的数量 (默认最大值)
     */
    unlockAllBuildings: function(num) {
        if (typeof Room === 'undefined') {
            console.error('[Debug] Room 未定义');
            return;
        }

        for (var building in Room.Craftables) {
            if (Room.Craftables[building].type === 'building') {
                var max = num || Room.Craftables[building].maximum || 10;
                $SM.set('game.buildings["' + building + '"]', max);
            }
        }
        this.log('已解锁所有建筑');
    },

    /**
     * 建造指定建筑
     * @param {string} type - 建筑类型
     * @param {number} num - 数量
     */
    build: function(type, num) {
        if (typeof Room !== 'undefined' && Room.Craftables[type]) {
            var max = Room.Craftables[type].maximum || 10;
            var current = $SM.get('game.buildings["' + type + '"]', true);
            $SM.set('game.buildings["' + type + '"]', Math.min(current + num, max));
            this.log('建造: ' + type + ' x' + num);
        }
    },

    /**
     * 重置所有建筑
     */
    resetBuildings: function() {
        if (typeof $SM !== 'undefined') {
            $SM.set('game.buildings', {});
            this.log('已重置所有建筑');
        }
    },

    // ==================== 工人管理 ====================

    /**
     * 添加所有工人
     * @param {number} num - 每种工人的数量
     */
    addAllWorkers: function(num) {
        if (typeof Outside === 'undefined') {
            console.error('[Debug] Outside 未定义');
            return;
        }

        // 设置人口
        var totalWorkers = Object.keys(Outside._INCOME).length * num;
        $SM.set('game.population', totalWorkers);

        for (var worker in Outside._INCOME) {
            $SM.set('game.workers["' + worker + '"]', num);
        }
        this.log('已添加所有工人 x' + num);
    },

    /**
     * 设置指定工人数量
     * @param {string} type - 工人类型
     * @param {number} num - 数量
     */
    setWorker: function(type, num) {
        if (typeof $SM !== 'undefined') {
            $SM.set('game.workers["' + type + '"]', num);
            this.log('设置工人: ' + type + ' x' + num);
        }
    },

    /**
     * 重置所有工人
     */
    resetWorkers: function() {
        if (typeof $SM !== 'undefined') {
            $SM.set('game.workers', {});
            $SM.set('game.population', 0);
            this.log('已重置所有工人');
        }
    },

    // ==================== 装备管理 ====================

    /**
     * 添加所有装备
     */
    addAllEquipment: function() {
        for (var i = 0; i < this.EQUIPMENT_LIST.length; i++) {
            $SM.add('stores["' + this.EQUIPMENT_LIST[i] + '"]', 1);
        }
        this.log('已添加所有装备');
    },

    /**
     * 添加指定装备
     * @param {string} itemId - 装备ID
     * @param {number} amount - 数量
     */
    addEquipment: function(itemId, amount) {
        $SM.add('stores["' + itemId + '"]', amount);
        this.log('添加装备: ' + itemId + ' x' + amount);
    },

    /**
     * 配置外出装备
     * @param {Object} outfitConfig - 装备配置
     */
    setOutfit: function(outfitConfig) {
        if (typeof Path !== 'undefined') {
            Path.outfit = outfitConfig;
            $SM.set('outfit', outfitConfig);
            this.log('已配置外出装备');
        }
    },

    // ==================== 游戏速度控制 ====================

    /**
     * 设置游戏速度
     * @param {number} multiplier - 速度倍率 (1, 2, 5, 10)
     */
    setGameSpeed: function(multiplier) {
        this.timeMultiplier = multiplier;
        Engine._timeMultiplier = multiplier;
        this.log('游戏速度设置为: ' + multiplier + 'x');

        // 更新 UI
        this.updateSpeedButtons(multiplier);
    },

    /**
     * 暂停游戏
     */
    pauseGame: function() {
        Engine._paused = true;
        this.log('游戏已暂停');
    },

    /**
     * 恢复游戏
     */
    resumeGame: function() {
        Engine._paused = false;
        this.log('游戏已恢复');
    },

    // ==================== 状态管理 ====================

    /**
     * 保存当前状态
     * @param {string} name - 状态名称
     */
    saveState: function(name) {
        if (typeof State !== 'undefined') {
            this.savedStates[name] = JSON.parse(JSON.stringify(State));
            this.log('状态已保存: ' + name);
        }
    },

    /**
     * 加载保存的状态
     * @param {string} name - 状态名称
     */
    loadState: function(name) {
        if (this.savedStates[name]) {
            window.State = JSON.parse(JSON.stringify(this.savedStates[name]));
            this.log('状态已加载: ' + name);
        } else {
            console.warn('[Debug] 未找到保存的状态: ' + name);
        }
    },

    /**
     * 重置游戏
     */
    resetGame: function() {
        if (typeof Engine !== 'undefined' && Engine.deleteSave) {
            Engine.deleteSave();
            this.log('游戏已重置');
        } else {
            localStorage.clear();
            location.reload();
        }
    },

    /**
     * 导出游戏状态
     * @returns {string} Base64 编码的状态
     */
    exportState: function() {
        if (typeof Engine !== 'undefined' && Engine.export64) {
            var exported = Engine.export64();
            this.log('状态已导出');
            return exported;
        }
        return null;
    },

    /**
     * 导入游戏状态
     * @param {string} stateData - Base64 编码的状态
     */
    importState: function(stateData) {
        if (typeof Engine !== 'undefined' && Engine.import64) {
            Engine.import64(stateData);
            this.log('状态已导入');
        }
    },

    // ==================== UI 创建 ====================

    /**
     * 创建调试面板 UI
     */
    createUI: function() {
        var self = this;

        // 创建调试按钮 (右上角)
        var debugBtn = $('<button>')
            .attr('id', 'debugToggleBtn')
            .text('🔧')
            .css({
                position: 'fixed',
                top: '10px',
                right: '10px',
                zIndex: 99999,
                padding: '8px 12px',
                fontSize: '16px',
                cursor: 'pointer',
                backgroundColor: '#333',
                color: '#fff',
                border: '1px solid #666',
                borderRadius: '4px'
            })
            .on('click', function() {
                self.togglePanel();
            })
            .appendTo('body');

        // 创建调试面板
        var panel = $('<div>')
            .attr('id', 'debugPanel')
            .css({
                display: 'none',
                position: 'fixed',
                top: '50px',
                right: '10px',
                width: '320px',
                maxHeight: '80vh',
                overflowY: 'auto',
                zIndex: 99998,
                backgroundColor: '#222',
                color: '#fff',
                border: '1px solid #444',
                borderRadius: '8px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
                fontFamily: 'monospace'
            })
            .appendTo('body');

        // 使面板可拖动
        this.makeDraggable(panel);

        // 面板标题
        var header = $('<div>')
            .css({
                padding: '10px 15px',
                backgroundColor: '#333',
                borderBottom: '1px solid #444',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                cursor: 'move'
            })
            .appendTo(panel);

        $('<span>')
            .text('🔧 调试工具')
            .css({ fontWeight: 'bold', fontSize: '14px' })
            .appendTo(header);

        $('<button>')
            .text('×')
            .css({
                background: 'none',
                border: 'none',
                color: '#fff',
                fontSize: '18px',
                cursor: 'pointer'
            })
            .on('click', function() {
                self.togglePanel();
            })
            .appendTo(header);

        // 创建功能按钮组
        this.createSection(panel, '资源管理', [
            { text: '添加所有资源 x100', action: function() { self.addAllResources(100); } },
            { text: '添加所有资源 x1000', action: function() { self.addAllResources(1000); } },
            { text: '重置所有资源', action: function() { self.resetResources(); } }
        ]);

        this.createSection(panel, '建筑管理', [
            { text: '解锁所有建筑', action: function() { self.unlockAllBuildings(); } },
            { text: '重置所有建筑', action: function() { self.resetBuildings(); } }
        ]);

        this.createSection(panel, '工人管理', [
            { text: '添加所有工人 x10', action: function() { self.addAllWorkers(10); } },
            { text: '重置所有工人', action: function() { self.resetWorkers(); } }
        ]);

        this.createSection(panel, '装备管理', [
            { text: '添加所有装备', action: function() { self.addAllEquipment(); } }
        ]);

        // 游戏速度按钮
        var speedSection = this.createSectionContainer(panel, '游戏速度');
        var speedBtns = $('<div>').css({ display: 'flex', gap: '5px', flexWrap: 'wrap' }).appendTo(speedSection);

        var speeds = [1, 2, 5, 10];
        for (var i = 0; i < speeds.length; i++) {
            (function(speed) {
                $('<button>')
                    .attr('data-speed', speed)
                    .text(speed + 'x')
                    .css(self.getButtonStyle(speed === 1))
                    .on('click', function() {
                        self.setGameSpeed(speed);
                    })
                    .appendTo(speedBtns);
            })(speeds[i]);
        }

        $('<button>')
            .text('暂停')
            .css(this.getButtonStyle(false))
            .on('click', function() { self.pauseGame(); })
            .appendTo(speedBtns);

        $('<button>')
            .text('恢复')
            .css(this.getButtonStyle(false))
            .on('click', function() { self.resumeGame(); })
            .appendTo(speedBtns);

        this.createSection(panel, '状态管理', [
            { text: '保存状态', action: function() {
                var name = prompt('输入状态名称:', 'state_' + Date.now());
                if (name) self.saveState(name);
            }},
            { text: '加载状态', action: function() {
                var states = Object.keys(self.savedStates);
                if (states.length === 0) {
                    alert('没有保存的状态');
                    return;
                }
                var name = prompt('输入状态名称:\n可用状态: ' + states.join(', '));
                if (name) self.loadState(name);
            }},
            { text: '重置游戏', action: function() {
                if (confirm('确定要重置游戏吗？所有进度将丢失！')) {
                    self.resetGame();
                }
            }},
            { text: '导出存档', action: function() {
                var data = self.exportState();
                if (data) {
                    prompt('复制以下存档数据:', data);
                }
            }},
            { text: '导入存档', action: function() {
                var data = prompt('粘贴存档数据:');
                if (data) self.importState(data);
            }}
        ]);

        // 日志区域
        var logContainer = $('<div>')
            .css({
                padding: '10px',
                borderTop: '1px solid #444'
            })
            .appendTo(panel);

        $('<div>')
            .text('操作日志:')
            .css({ fontSize: '12px', marginBottom: '5px', color: '#888' })
            .appendTo(logContainer);

        this.logArea = $('<div>')
            .attr('id', 'debugLog')
            .css({
                fontSize: '11px',
                maxHeight: '100px',
                overflowY: 'auto',
                backgroundColor: '#111',
                padding: '5px',
                borderRadius: '4px'
            })
            .appendTo(logContainer);

        // 显示面板
        this.panel = panel;
    },

    /**
     * 创建功能分区
     */
    createSection: function(panel, title, buttons) {
        var section = this.createSectionContainer(panel, title);

        for (var i = 0; i < buttons.length; i++) {
            (function(btn) {
                $('<button>')
                    .text(btn.text)
                    .css(Debug.getButtonStyle(false))
                    .on('click', btn.action)
                    .appendTo(section);
            })(buttons[i]);
        }
    },

    /**
     * 创建分区容器
     */
    createSectionContainer: function(panel, title) {
        var container = $('<div>')
            .css({
                padding: '10px 15px',
                borderBottom: '1px solid #444'
            })
            .appendTo(panel);

        $('<div>')
            .text('【' + title + '】')
            .css({
                fontSize: '12px',
                marginBottom: '8px',
                color: '#888'
            })
            .appendTo(container);

        var btnContainer = $('<div>')
            .css({ display: 'flex', gap: '5px', flexWrap: 'wrap' })
            .appendTo(container);

        return btnContainer;
    },

    /**
     * 获取按钮样式
     */
    getButtonStyle: function(active) {
        return {
            padding: '6px 10px',
            fontSize: '11px',
            cursor: 'pointer',
            backgroundColor: active ? '#4a9' : '#444',
            color: '#fff',
            border: '1px solid #666',
            borderRadius: '4px',
            transition: 'background-color 0.2s'
        };
    },

    /**
     * 更新速度按钮状态
     */
    updateSpeedButtons: function(currentSpeed) {
        var self = this;
        this.panel.find('[data-speed]').each(function() {
            var speed = parseInt($(this).attr('data-speed'));
            $(this).css('backgroundColor', speed === currentSpeed ? '#4a9' : '#444');
        });
    },

    /**
     * 切换面板显示
     */
    togglePanel: function() {
        if (this.panel) {
            this.panel.toggle();
        }
    },

    /**
     * 使面板可拖动
     */
    makeDraggable: function(element) {
        var isDragging = false;
        var offsetX, offsetY;

        element.on('mousedown', function(e) {
            if (e.target.tagName === 'BUTTON') return;
            isDragging = true;
            offsetX = e.clientX - element.offset().left;
            offsetY = e.clientY - element.offset().top;
            element.css('cursor', 'move');
        });

        $(document).on('mousemove', function(e) {
            if (isDragging) {
                element.css({
                    left: e.clientX - offsetX + 'px',
                    top: e.clientY - offsetY + 'px',
                    right: 'auto'
                });
            }
        });

        $(document).on('mouseup', function() {
            isDragging = false;
            element.css('cursor', 'default');
        });
    },

    /**
     * 记录日志
     */
    log: function(message) {
        console.log('[Debug] ' + message);
        if (this.logArea) {
            var time = new Date().toLocaleTimeString();
            this.logArea.append($('<div>').text('[' + time + '] ' + message));
            this.logArea.scrollTop(this.logArea[0].scrollHeight);
        }
    }
};
