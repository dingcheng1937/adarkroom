/**
 * Events that can occur when wandering around the world
 * 岛屿探索遭遇事件
 **/
Events.Encounters = [
	/* === Tier 1: 近岸区域 (距离 0-10) === */

	{ /* 大螃蟹 - 沙滩 */
		title: _('大螃蟹'),
		isAvailable: function() {
			return World.getDistance() <= 10 && World.getTerrain() == World.TILE.BEACH;
		},
		scenes: {
			'start': {
				combat: true,
				enemy: 'crab',
				enemyName: _('大螃蟹'),
				deathMessage: _('螃蟹被你打败了'),
				chara: 'C',
				damage: 1,
				hit: 0.8,
				attackDelay: 2,
				health: 3,
				loot: {
					'shell': { min: 1, max: 3, chance: 0.9 },
					'fish': { min: 1, max: 2, chance: 0.4 }
				},
				notification: _('一只大螃蟹挥舞着钳子冲过来！')
			}
		}
	},

	{ /* 野猪 - 丛林 */
		title: _('野猪'),
		isAvailable: function() {
			return World.getDistance() <= 10 && World.getTerrain() == World.TILE.JUNGLE;
		},
		scenes: {
			'start': {
				combat: true,
				enemy: 'wild_boar',
				enemyName: _('野猪'),
				deathMessage: _('野猪倒下了'),
				chara: 'P',
				damage: 2,
				hit: 0.8,
				attackDelay: 2,
				health: 5,
				loot: {
					'fish': { min: 2, max: 4, chance: 0.9 },
					'rope': { min: 1, max: 2, chance: 0.4 }
				},
				notification: _('一头野猪从丛林中冲了出来！')
			}
		}
	},

	{ /* 毒蛇 - 丛林/沼泽 */
		title: _('毒蛇'),
		isAvailable: function() {
			var terrain = World.getTerrain();
			return World.getDistance() <= 15 &&
				(terrain == World.TILE.JUNGLE || terrain == World.TILE.SWAMP);
		},
		scenes: {
			'start': {
				combat: true,
				enemy: 'snake',
				enemyName: _('毒蛇'),
				deathMessage: _('毒蛇被斩断了'),
				chara: 'S',
				damage: 3,
				hit: 0.7,
				attackDelay: 1,
				health: 2,
				loot: {
					'medicine': { min: 1, max: 2, chance: 0.6 },
					'fish': { min: 1, max: 1, chance: 0.3 }
				},
				notification: _('一条毒蛇从草丛中窜出！')
			}
		}
	},

	{ /* 岩石怪 - 岩石区 */
		title: _('岩石怪'),
		isAvailable: function() {
			return World.getDistance() > 5 && World.getDistance() <= 25 &&
				World.getTerrain() == World.TILE.ROCKS;
		},
		scenes: {
			'start': {
				combat: true,
				enemy: 'rock_golem',
				enemyName: _('岩石怪'),
				deathMessage: _('岩石怪崩塌了'),
				chara: 'R',
				damage: 3,
				hit: 0.7,
				attackDelay: 3,
				health: 8,
				loot: {
					'stone': { min: 3, max: 8, chance: 0.9 },
					'iron': { min: 1, max: 3, chance: 0.5 }
				},
				notification: _('岩石突然动了起来！')
			}
		}
	},

	/* === Tier 2: 中距离区域 (距离 10-20) === */

	{ /* 野猫 - 丛林/山地 */
		title: _('野猫'),
		isAvailable: function() {
			var terrain = World.getTerrain();
			return World.getDistance() > 10 && World.getDistance() <= 20 &&
				(terrain == World.TILE.JUNGLE || terrain == World.TILE.MOUNTAIN);
		},
		scenes: {
			'start': {
				combat: true,
				enemy: 'wildcat',
				enemyName: _('野猫'),
				deathMessage: _('野猫逃走了'),
				chara: 'F',
				damage: 3,
				hit: 0.85,
				attackDelay: 1,
				health: 6,
				loot: {
					'fish': { min: 2, max: 3, chance: 0.7 },
					'charm': { min: 1, max: 1, chance: 0.2 }
				},
				notification: _('一只野猫盯着你！')
			}
		}
	},

	{ /* 食人鱼群 - 水域 */
		title: _('食人鱼群'),
		isAvailable: function() {
			return World.getDistance() > 5 && World.getDistance() <= 20 &&
				World.getTerrain() == World.TILE.WATER;
		},
		scenes: {
			'start': {
				combat: true,
				enemy: 'piranha',
				enemyName: _('食人鱼群'),
				deathMessage: _('食人鱼散去了'),
				chara: 'F',
				damage: 2,
				hit: 0.9,
				attackDelay: 1,
				health: 4,
				loot: {
					'fish': { min: 3, max: 6, chance: 0.8 }
				},
				notification: _('一群食人鱼围了上来！')
			}
		}
	},

	{ /* 美洲豹 - 丛林深处 */
		title: _('美洲豹'),
		isAvailable: function() {
			return World.getDistance() > 10 && World.getDistance() <= 25 &&
				World.getTerrain() == World.TILE.JUNGLE;
		},
		scenes: {
			'start': {
				combat: true,
				enemy: 'jaguar',
				enemyName: _('美洲豹'),
				deathMessage: _('美洲豹被击败了'),
				chara: 'J',
				damage: 4,
				hit: 0.8,
				attackDelay: 1,
				health: 10,
				loot: {
					'fish': { min: 4, max: 8, chance: 0.9 },
					'leather': { min: 1, max: 3, chance: 0.5 }
				},
				notification: _('一只美洲豹扑向你！')
			}
		}
	},

	{ /* 鳄鱼 - 沼泽 */
		title: _('鳄鱼'),
		isAvailable: function() {
			return World.getDistance() > 10 && World.getDistance() <= 25 &&
				World.getTerrain() == World.TILE.SWAMP;
		},
		scenes: {
			'start': {
				combat: true,
				enemy: 'crocodile',
				enemyName: _('鳄鱼'),
				deathMessage: _('鳄鱼被你杀死了'),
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
				notification: _('一条鳄鱼潜伏在沼泽中！')
			}
		}
	},

	/* === Tier 3: 远距离区域 (距离 > 20) === */

	{ /* 鲨鱼 - 深水 */
		title: _('鲨鱼'),
		isAvailable: function() {
			var terrain = World.getTerrain();
			return World.getDistance() > 15 &&
				(terrain == World.TILE.WATER || terrain == World.TILE.DEEP_WATER);
		},
		scenes: {
			'start': {
				combat: true,
				enemy: 'shark',
				enemyName: _('鲨鱼'),
				deathMessage: _('鲨鱼沉入了水底'),
				chara: 'H',
				damage: 4,
				hit: 0.8,
				attackDelay: 2,
				health: 8,
				loot: {
					'fish': { min: 5, max: 10, chance: 0.9 },
					'gem': { min: 1, max: 1, chance: 0.2 }
				},
				notification: _('一条鲨鱼在水中游弋！')
			}
		}
	},

	{ /* 熊 - 山地 */
		title: _('熊'),
		isAvailable: function() {
			return World.getDistance() > 20 && World.getTerrain() == World.TILE.MOUNTAIN;
		},
		scenes: {
			'start': {
				combat: true,
				enemy: 'bear',
				enemyName: _('熊'),
				deathMessage: _('熊倒下了'),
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
				notification: _('一头巨大的熊挡住了去路！')
			}
		}
	},

	{ /* 海盗幽灵 - 深海 */
		title: _('海盗幽灵'),
		isAvailable: function() {
			return World.getDistance() > 20 && World.getTerrain() == World.TILE.DEEP_WATER;
		},
		scenes: {
			'start': {
				combat: true,
				enemy: 'pirate_ghost',
				enemyName: _('海盗幽灵'),
				deathMessage: _('幽灵消散了'),
				chara: 'G',
				damage: 4,
				hit: 0.8,
				attackDelay: 1,
				health: 10,
				loot: {
					'gold': { min: 10, max: 30, chance: 1.0 },
					'gem': { min: 1, max: 3, chance: 0.5 }
				},
				notification: _('一个幽灵海盗出现了！')
			}
		}
	},

	{ /* 岛屿之灵 - 特殊 */
		title: _('岛屿之灵'),
		isAvailable: function() {
			var terrain = World.getTerrain();
			return World.getDistance() > 25 &&
				(terrain == World.TILE.MOUNTAIN || terrain == World.TILE.SWAMP);
		},
		scenes: {
			'start': {
				combat: true,
				enemy: 'island_spirit',
				enemyName: _('岛屿之灵'),
				deathMessage: _('岛屿之灵化作光芒消散'),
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
				notification: _('一股神秘的力量凝聚成形！')
			}
		}
	}
];
