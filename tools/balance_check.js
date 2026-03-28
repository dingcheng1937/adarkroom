/**
 * 游戏平衡检查脚本
 * 用于验证游戏数值配置的合理性
 *
 * 使用方法: node tools/balance_check.js
 */

// 加载游戏配置
var GameConfig = require('../script/config.js').GameConfig || GameConfig;

var BalanceCheck = {
    // 检查生存时长
    checkSurvivalTime: function() {
        var hungerTime = GameConfig.SURVIVAL.MAX_HUNGER / GameConfig.SURVIVAL.HUNGER_RATE;
        var thirstTime = GameConfig.SURVIVAL.MAX_THIRST / GameConfig.SURVIVAL.THIRST_RATE;

        console.log('饥饿消耗时间: ' + (hungerTime / 60).toFixed(1) + ' 分钟');
        console.log('口渴消耗时间: ' + (thirstTime / 60).toFixed(1) + ' 分钟');

        // 预期: 饥饿约17分钟，口渴约11分钟消耗完
        return hungerTime > 600 && thirstTime > 400;
    },

    // 检查资源产出速率
    checkIncomeRate: function() {
        console.log('=== 资源产出速率 ===');

        for (var worker in GameConfig.INCOME) {
            var config = GameConfig.INCOME[worker];
            var perMinute = {};

            for (var resource in config.stores) {
                perMinute[resource] = (config.stores[resource] / config.delay) * 60;
            }

            console.log(worker + ': ' + JSON.stringify(perMinute));
        }

        return true;
    },

    // 检查建筑成本递增
    checkBuildingCost: function() {
        console.log('=== 建筑成本 (前5级) ===');

        for (var building in GameConfig.BUILDINGS) {
            var config = GameConfig.BUILDINGS[building];
            console.log(building + ':');

            for (var level = 0; level < 5; level++) {
                var cost = this.calculateCost(config, level);
                console.log('  等级 ' + (level + 1) + ': ' + JSON.stringify(cost));
            }
        }

        return true;
    },

    calculateCost: function(config, level) {
        var cost = {};

        if (config.base) {
            for (var r in config.base) {
                cost[r] = config.base[r];
            }
            if (config.increment) {
                for (var r in config.increment) {
                    cost[r] = (cost[r] || 0) + config.increment[r] * level;
                }
            }
        } else {
            // 复制配置对象
            for (var key in config) {
                cost[key] = config[key];
            }
        }

        return cost;
    },

    // 检查战斗平衡
    checkCombatBalance: function() {
        console.log('=== 战斗平衡 ===');

        for (var enemy in GameConfig.ENEMIES) {
            var e = GameConfig.ENEMIES[enemy];

            // 计算用拳头击败需要的回合数
            var turnsToKill = Math.ceil(e.health / GameConfig.WEAPONS.fists.damage);

            // 计算敌人造成的总伤害
            var damageTaken = Math.ceil(turnsToKill / e.cooldown) * e.damage;

            console.log(enemy + ': ' + turnsToKill + ' 回合击败, 受伤 ' + damageTaken);
        }

        return true;
    },

    // 运行所有检查
    runAll: function() {
        console.log('=== 游戏平衡检查 ===\n');

        var results = {
            survival: this.checkSurvivalTime(),
            income: this.checkIncomeRate(),
            buildings: this.checkBuildingCost(),
            combat: this.checkCombatBalance()
        };

        console.log('\n=== 检查结果 ===');
        for (var check in results) {
            console.log(check + ': ' + (results[check] ? '通过' : '失败'));
        }

        return results;
    }
};

// 运行检查
BalanceCheck.runAll();

// 导出供其他模块使用
if (typeof module !== 'undefined' && module.exports) {
    module.exports = BalanceCheck;
}
