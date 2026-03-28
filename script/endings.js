/**
 * 结局系统模块
 * 管理多结局的触发条件和显示
 */

var Endings = {
    // 结局类型
    TYPES: {
        RESCUE: 'rescue',           // 被救援
        ESCAPE_PORTAL: 'portal',    // 传送门逃离
        ESCAPE_FLIGHT: 'flight',    // 飞行逃离
        SETTLE: 'settle',           // 定居
        DEATH: 'death'              // 死亡
    },

    // 结局条件
    CONDITIONS: {
        'rescue': {
            name: _('救援'),
            description: _('修复无线电并等待救援'),
            requirements: {
                'rescue_progress': 3,
                'buildings.dock': 1
            }
        },
        'portal': {
            name: _('传送门'),
            description: _('通过遗迹传送门离开'),
            requirements: {
                'stores.gem': 3,
                'knowledge.ruins': 1
            }
        },
        'flight': {
            name: _('飞行'),
            description: _('获得神秘力量飞离岛屿'),
            requirements: {
                'ending_power': 1
            }
        },
        'settle': {
            name: _('定居'),
            description: _('在岛上建立繁荣的社区'),
            requirements: {
                'buildings.hut': 10,
                'population': 20,
                'days': 30
            }
        }
    },

    // 检查结局条件
    checkEndings: function() {
        var available = [];

        for (var ending in this.CONDITIONS) {
            if (this.checkCondition(ending)) {
                available.push(ending);
            }
        }

        return available;
    },

    // 检查单个结局条件
    checkCondition: function(ending) {
        var cond = this.CONDITIONS[ending];
        if (!cond || !cond.requirements) {
            return false;
        }

        for (var req in cond.requirements) {
            var value = this.getRequirementValue(req);
            if (value < cond.requirements[req]) {
                return false;
            }
        }

        return true;
    },

    // 获取需求值
    getRequirementValue: function(req) {
        if (typeof $SM === 'undefined') {
            return 0;
        }

        if (req.startsWith('stores.')) {
            return $SM.get(req, true) || 0;
        } else if (req.startsWith('buildings.')) {
            return $SM.get('game.' + req, true) || 0;
        } else if (req.startsWith('knowledge.')) {
            return $SM.get('character.' + req, true) || 0;
        } else {
            return $SM.get(req, true) || $SM.get('game.' + req, true) || $SM.get('stores.' + req, true) || 0;
        }
    },

    // 触发结局
    triggerEnding: function(ending) {
        if (!this.CONDITIONS[ending] && ending !== 'death') {
            console.log('未知结局: ' + ending);
            return;
        }

        // 记录结局
        if (typeof $SM !== 'undefined') {
            $SM.set('game.ending', ending);
        }

        // 显示结局界面
        this.showEndingScreen(ending);
    },

    // 显示结局界面
    showEndingScreen: function(ending) {
        var endings = {
            'rescue': {
                title: _('获救'),
                text: [
                    _('你修复了无线电并发出求救信号'),
                    _('几天后，一艘船出现在地平线上'),
                    _('你终于要离开这座岛了...'),
                    _('但也许有一天，你会回来')
                ],
                stats: {
                    'days_survived': this.getStat('playStats.days'),
                    'population': this.getStat('game.population'),
                    'buildings': this.countBuildings()
                }
            },
            'portal': {
                title: _('传送门'),
                text: [
                    _('你激活了遗迹的传送门'),
                    _('光芒笼罩了你的身体'),
                    _('当你再次睁开眼睛...'),
                    _('你回到了文明世界'),
                    _('但那座岛的记忆将永远伴随着你')
                ],
                stats: {
                    'days_survived': this.getStat('playStats.days'),
                    'secrets_found': this.getStat('playStats.secrets'),
                    'mysteries_solved': this.getStat('playStats.mysteries')
                }
            },
            'flight': {
                title: _('飞翔'),
                text: [
                    _('神秘的力量充满了你的身体'),
                    _('你感觉自己变得轻盈'),
                    _('你飞向天空...'),
                    _('俯瞰着你曾经挣扎求生的小岛'),
                    _('然后消失在云层之上')
                ],
                stats: {
                    'days_survived': this.getStat('playStats.days'),
                    'power_gained': true
                }
            },
            'settle': {
                title: _('定居'),
                text: [
                    _('你决定不再离开这座岛'),
                    _('你建立了繁荣的社区'),
                    _('越来越多的人来到这里'),
                    _('这座岛成为了新的家园'),
                    _('也许这就是最好的结局')
                ],
                stats: {
                    'days_survived': this.getStat('playStats.days'),
                    'population': this.getStat('game.population'),
                    'buildings': this.countBuildings()
                }
            },
            'death': {
                title: _('死亡'),
                text: [
                    _('你倒在了沙滩上...'),
                    _('海浪轻轻拍打着你的身体'),
                    _('也许这就是命运'),
                    _('但你的故事将被记住')
                ],
                stats: {
                    'days_survived': this.getStat('playStats.days')
                }
            }
        };

        var data = endings[ending];
        if (!data) {
            data = endings['death'];
        }

        // 创建结局界面
        var panel = $('<div>').attr('id', 'endingPanel').addClass('ending-panel');
        $('<h1>').text(data.title).appendTo(panel);

        data.text.forEach(function(line) {
            $('<p>').text(line).appendTo(panel);
        });

        // 显示统计
        var stats = $('<div>').addClass('ending-stats');
        $('<h2>').text(_('统计数据')).appendTo(stats);

        for (var stat in data.stats) {
            var value = data.stats[stat];
            if (value === true) {
                value = _('是');
            }
            $('<div>').addClass('stat-row').text(_(stat) + ': ' + value).appendTo(stats);
        }
        stats.appendTo(panel);

        // 重新开始按钮
        $('<button>').addClass('button').text(_('重新开始')).click(function() {
            if (typeof Engine !== 'undefined') {
                Engine.resetGame();
            } else {
                location.reload();
            }
        }).appendTo(panel);

        panel.appendTo('body');
    },

    // 获取统计数据
    getStat: function(path) {
        if (typeof $SM === 'undefined') {
            return 0;
        }
        return $SM.get(path, true) || 0;
    },

    // 计算建筑总数
    countBuildings: function() {
        if (typeof $SM === 'undefined') {
            return 0;
        }

        var total = 0;
        var buildings = $SM.get('game.buildings', true);
        if (buildings) {
            for (var b in buildings) {
                total += buildings[b];
            }
        }
        return total;
    },

    // 检查是否有可用结局
    hasAvailableEnding: function() {
        return this.checkEndings().length > 0;
    },

    // 获取结局名称
    getEndingName: function(ending) {
        if (this.CONDITIONS[ending]) {
            return this.CONDITIONS[ending].name;
        }
        return ending;
    },

    // 获取结局描述
    getEndingDescription: function(ending) {
        if (this.CONDITIONS[ending]) {
            return this.CONDITIONS[ending].description;
        }
        return '';
    }
};

// 导出模块
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Endings;
}
