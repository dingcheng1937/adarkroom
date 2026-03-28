/**
 * 房间事件 - 荒岛求生主题
 * Events that can occur when the Room module is active
 **/

Events.Room = [
	/* === 漂流者事件 === */
	{
		title: _('漂流者'),
		isAvailable: function() {
			return Engine.activeModule == Room &&
				   $SM.get('game.buildings["fire"]', true) > 0 &&
				   $SM.get('stores.shell', true) >= 10;
		},
		scenes: {
			'start': {
				text: [
					_('远处有个木筏在漂流...'),
					_('上面似乎有人！')
				],
				notification: _('有人靠近了'),
				blink: true,
				buttons: {
					'help': {
						text: _('救援'),
						cost: { 'rope': 3 },
						nextScene: { 0.7: 'grateful', 0.9: 'neutral', 1: 'hostile' }
					},
					'watch': {
						text: _('观察'),
						nextScene: 'watch'
					},
					'ignore': {
						text: _('无视'),
						nextScene: 'end'
					}
				}
			},
			'grateful': {
				text: [
					_('你把人救上岸'),
					_('他非常感激，决定留下来帮忙')
				],
				reward: { 'population': 1 },
				buttons: {
					'welcome': { text: _('欢迎'), nextScene: 'end' }
				}
			},
			'neutral': {
				text: [
					_('你把人救上岸'),
					_('他休息了一下就离开了'),
					_('留下了一些东西表示感谢')
				],
				reward: { 'shell': 20, 'fish': 10 },
				buttons: {
					'goodbye': { text: _('再见'), nextScene: 'end' }
				}
			},
			'hostile': {
				text: [
					_('你试图救人，但对方有敌意！'),
					_('不得不自卫...')
				],
				combat: 'pirate_ghost',
				buttons: {
					'fight': { text: _('战斗'), nextScene: 'end' }
				}
			},
			'watch': {
				text: [
					_('你静静地看着...'),
					_('木筏慢慢飘走了')
				],
				buttons: {
					'continue': { text: _('继续'), nextScene: 'end' }
				}
			}
		},
		audio: AudioLibrary.EVENT_NOMAD
	},

	/* === 海鸥事件 === */
	{
		title: _('海鸥'),
		isAvailable: function() {
			return Engine.activeModule == Room &&
				   $SM.get('stores.fish', true) >= 5;
		},
		scenes: {
			'start': {
				text: [
					_('一群海鸥在头顶盘旋'),
					_('它们盯着你的鱼...')
				],
				notification: _('海鸥来了'),
				blink: true,
				buttons: {
					'chase': {
						text: _('驱赶'),
						nextScene: { 0.7: 'success', 1: 'fail' }
					},
					'feed': {
						text: _('喂食 (损失 2 鱼)'),
						cost: { 'fish': 2 },
						nextScene: 'fed'
					},
					'ignore': {
						text: _('无视'),
						nextScene: 'steal'
					}
				}
			},
			'success': {
				text: [_('海鸥被赶走了')],
				buttons: {
					'continue': { text: _('继续'), nextScene: 'end' }
				}
			},
			'fail': {
				text: [
					_('海鸥俯冲下来'),
					_('偷走了一些鱼！')
				],
				penalty: { 'fish': -5 },
				buttons: {
					'continue': { text: _('继续'), nextScene: 'end' }
				}
			},
			'fed': {
				text: [
					_('海鸥吃饱了'),
					_('有一只留下来陪伴你')
				],
				reward: { 'charm': 1 },
				buttons: {
					'continue': { text: _('继续'), nextScene: 'end' }
				}
			},
			'steal': {
				text: [
					_('海鸥趁机偷走了鱼！'),
					_('损失惨重...')
				],
				penalty: { 'fish': -10 },
				buttons: {
					'continue': { text: _('继续'), nextScene: 'end' }
				}
			}
		},
		audio: AudioLibrary.EVENT_NOISES_OUTSIDE
	},

	/* === 风暴事件 === */
	{
		title: _('风暴'),
		isAvailable: function() {
			return Engine.activeModule == Room &&
				   $SM.get('game.buildings["shelter"]', true) > 0 &&
				   Math.random() < 0.05;
		},
		scenes: {
			'start': {
				text: [
					_('天空突然变暗...'),
					_('暴风雨来了！')
				],
				notification: _('暴风雨！'),
				blink: true,
				buttons: {
					'hide': {
						text: _('躲进遮蔽所'),
						nextScene: { 0.8: 'safe', 1: 'damaged' }
					},
					'prepare': {
						text: _('加固建筑'),
						cost: { 'wood': 10, 'rope': 5 },
						nextScene: 'prepared'
					}
				}
			},
			'safe': {
				text: [
					_('风暴过去了'),
					_('你平安无事')
				],
				reward: { 'water': 20 },
				buttons: {
					'continue': { text: _('继续'), nextScene: 'end' }
				}
			},
			'damaged': {
				text: [
					_('风暴造成了损失'),
					_('一些建筑受损了')
				],
				penalty: { 'wood': -20 },
				buttons: {
					'continue': { text: _('继续'), nextScene: 'end' }
				}
			},
			'prepared': {
				text: [
					_('多亏了加固'),
					_('风暴没有造成任何损失'),
					_('还收集了很多雨水！')
				],
				reward: { 'water': 50 },
				buttons: {
					'continue': { text: _('继续'), nextScene: 'end' }
				}
			}
		},
		audio: AudioLibrary.EVENT_NOISES_INSIDE
	},

	/* === 漂流物事件 === */
	{
		title: _('漂流物'),
		isAvailable: function() {
			return Engine.activeModule == Room &&
				   $SM.get('game.buildings["dock"]', true) > 0;
		},
		scenes: {
			'start': {
				text: [
					_('海面上漂来一个箱子'),
					_('看起来是从沉船上来的')
				],
				notification: _('发现漂流物'),
				blink: true,
				buttons: {
					'retrieve': {
						text: _('打捞'),
						nextScene: { 0.6: 'good', 0.9: 'okay', 1: 'empty' }
					},
					'ignore': {
						text: _('无视'),
						nextScene: 'end'
					}
				}
			},
			'good': {
				text: [
					_('箱子里有很多有用的东西！')
				],
				reward: { 'salvage': 15, 'gold': 5, 'rope': 5 },
				buttons: {
					'continue': { text: _('继续'), nextScene: 'end' }
				}
			},
			'okay': {
				text: [
					_('箱子里有几样东西')
				],
				reward: { 'rope': 5, 'palm_leaf': 3 },
				buttons: {
					'continue': { text: _('继续'), nextScene: 'end' }
				}
			},
			'empty': {
				text: [
					_('箱子是空的...'),
					_('或者已经被人拿走了')
				],
				buttons: {
					'continue': { text: _('继续'), nextScene: 'end' }
				}
			}
		},
		audio: AudioLibrary.EVENT_BEGGAR
	},

	/* === 商人事件 === */
	{
		title: _('路过商人'),
		isAvailable: function() {
			return Engine.activeModule == Room &&
				   $SM.get('stores.shell', true) > 0;
		},
		scenes: {
			'start': {
				text: [
					_('一个商人划着小船靠岸'),
					_('他有很多东西可以交易')
				],
				notification: _('商人来了'),
				blink: true,
				buttons: {
					'buyBait': {
						text: _('买诱饵 (10 贝壳)'),
						cost: { 'shell': 10 },
						reward: { 'bait': 1 },
						notification: _('有了诱饵，陷阱更有效了')
					},
					'buyCompass': {
						text: _('买指南针 (100 贝壳)'),
						cost: { 'shell': 100 },
						available: function() {
							return $SM.get('stores.compass', true) < 1;
						},
						reward: { 'compass': 1 },
						notification: _('指南针有些旧了，但还能用')
					},
					'buyRope': {
						text: _('买绳索 (20 贝壳)'),
						cost: { 'shell': 20 },
						reward: { 'rope': 5 }
					},
					'goodbye': {
						text: _('告别'),
						nextScene: 'end'
					}
				}
			}
		},
		audio: AudioLibrary.EVENT_NOMAD
	},

	/* === 神秘漂流者事件 === */
	{
		title: _('神秘漂流者'),
		isAvailable: function() {
			return Engine.activeModule == Room &&
				   $SM.get('stores.wood');
		},
		scenes: {
			start: {
				text: [
					_('一个漂流者乘着木筏到来'),
					_('他说如果能带上木材离开'),
					_('回来时会带更多好东西')
				],
				notification: _('神秘漂流者来了'),
				blink: true,
				buttons: {
					'wood50': {
						text: _('给 50 木材'),
						cost: {wood: 50},
						nextScene: { 1: 'wood50'}
					},
					'wood200': {
						text: _('给 200 木材'),
						cost: {wood: 200},
						nextScene: { 1: 'wood200' }
					},
					'deny': {
						text: _('拒绝'),
						nextScene: 'end'
					}
				}
			},
			'wood50': {
				text: [
					_('漂流者载着木材离开了')
				],
				action: function(inputDelay) {
					var delay = inputDelay || false;
					Events.saveDelay(function() {
						$SM.add('stores.wood', 150);
						Notifications.notify(Room, _('神秘漂流者回来了，带来更多木材！'));
					}, 'Room[5].scenes.wood50.action', delay);
				},
				onLoad: function() {
					if(Math.random() < 0.5) {
						this.action(60);
					}
				},
				buttons: {
					'leave': {
						text: _('告别'),
						nextScene: 'end'
					}
				}
			},
			'wood200': {
				text: [
					_('漂流者载着木材离开了')
				],
				action: function(inputDelay) {
					var delay = inputDelay || false;
					Events.saveDelay(function() {
						$SM.add('stores.wood', 800);
						Notifications.notify(Room, _('神秘漂流者回来了，带来大量木材！'));
					}, 'Room[5].scenes.wood200.action', delay);
				},
				onLoad: function() {
					if(Math.random() < 0.3) {
						this.action(60);
					}
				},
				buttons: {
					'leave': {
						text: _('告别'),
						nextScene: 'end'
					}
				}
			}
		},
		audio: AudioLibrary.EVENT_MYSTERIOUS_WANDERER
	},

	/* === 探险家事件 === */
	{
		title: _('探险家'),
		isAvailable: function() {
			return Engine.activeModule == Room &&
				   $SM.get('features.location.world');
		},
		scenes: {
			'start': {
				text: [
					_('一个探险家来到营地'),
					_('他说可以去探查周围的海域')
				],
				notification: _('探险家来访'),
				blink: true,
				buttons: {
					'buyMap': {
						text: _('买地图'),
						cost: { 'shell': 50, 'fish': 20 },
						available: function() {
							return !World.seenAll;
						},
						notification: _('地图揭示了新区域'),
						onChoose: World.applyMap
					},
					'learn': {
						text: _('学习探险技巧'),
						cost: { 'shell': 200, 'fish': 50, 'gem': 5 },
						available: function() {
							return !$SM.hasPerk('scout');
						},
						onChoose: function() {
							$SM.addPerk('scout');
						}
					},
					'leave': {
						text: _('告别'),
						nextScene: 'end'
					}
				}
			}
		},
		audio: AudioLibrary.EVENT_SCOUT
	},

	/* === 武术大师事件 === */
	{
		title: _('武术大师'),
		isAvailable: function() {
			return Engine.activeModule == Room &&
				   $SM.get('features.location.world');
		},
		scenes: {
			'start': {
				text: [
					_('一位老者来到营地'),
					_('他微笑着请求借宿一晚')
				],
				notification: _('武术大师来访'),
				blink: true,
				buttons: {
					'agree': {
						text: _('同意'),
						cost: {
							'dried_fish': 50,
							'shell': 50,
							'torch': 1
						},
						nextScene: {1: 'agree'}
					},
					'deny': {
						text: _('拒绝'),
						nextScene: 'end'
					}
				}
			},
			'agree': {
				text: [
					_('作为回报，大师传授了他的技艺')
				],
				buttons: {
					'evasion': {
						text: _('闪避术'),
						available: function() {
							return !$SM.hasPerk('evasive');
						},
						onChoose: function() {
							$SM.addPerk('evasive');
						},
						nextScene: 'end'
					},
					'precision': {
						text: _('精准打击'),
						available: function() {
							return !$SM.hasPerk('precise');
						},
						onChoose: function() {
							$SM.addPerk('precise');
						},
						nextScene: 'end'
					},
					'force': {
						text: _('力量强化'),
						available: function() {
							return !$SM.hasPerk('barbarian');
						},
						onChoose: function() {
							$SM.addPerk('barbarian');
						},
						nextScene: 'end'
					},
					'nothing': {
						text: _('不需要'),
						nextScene: 'end'
					}
				}
			}
		},
		audio: AudioLibrary.EVENT_WANDERING_MASTER
	},

	/* === 病人事件 === */
	{
		title: _('病人'),
		isAvailable: function() {
			return Engine.activeModule == Room &&
				   $SM.get('stores.medicine', true) > 0;
		},
		scenes: {
			'start': {
				text: [
					_('一个虚弱的人踉跄着走来'),
					_('他请求给予一些草药')
				],
				notification: _('病人求助'),
				blink: true,
				buttons: {
					'help': {
						text: _('给 1 草药'),
						cost: { 'medicine': 1 },
						notification: _('病人服下了草药'),
						nextScene: { 0.1: 'gem', 0.3: 'gold', 0.5: 'shell', 1.0: 'nothing' }
					},
					'ignore': {
						text: _('让他离开'),
						nextScene: 'end'
					}
				}
			},
			'gem': {
				text: [
					_('病人非常感激'),
					_('他留下了一颗闪亮的宝石')
				],
				reward: { 'gem': 2 },
				buttons: {
					'bye': {
						text: _('告别'),
						nextScene: 'end'
					}
				}
			},
			'gold': {
				text: [
					_('病人非常感激'),
					_('他留下了一些金币')
				],
				reward: { 'gold': 10 },
				buttons: {
					'bye': {
						text: _('告别'),
						nextScene: 'end'
					}
				}
			},
			'shell': {
				text: [
					_('病人非常感激'),
					_('他只有一些贝壳可以给你')
				],
				reward: { 'shell': 10 },
				buttons: {
					'bye': {
						text: _('告别'),
						nextScene: 'end'
					}
				}
			},
			'nothing': {
				text: [
					_('病人表示感谢后离开了')
				],
				buttons: {
					'bye': {
						text: _('告别'),
						nextScene: 'end'
					}
				}
			}
		},
		audio: AudioLibrary.EVENT_SICK_MAN
	},

	/* === 阴暗建造者事件 === */
	{
		title: _('可疑的建造者'),
		isAvailable: function() {
			return Engine.activeModule == Room &&
				   $SM.get('game.buildings["hut"]', true) >= 5 &&
				   $SM.get('game.buildings["hut"]', true) < 20;
		},
		scenes: {
			'start': {
				text: [
					_('一个可疑的建造者路过'),
					_('他说可以便宜帮你建一个小屋')
				],
				notification: _('可疑的建造者路过'),
				buttons: {
					'build': {
						text: _('200 木材'),
						cost: { 'wood' : 200 },
						nextScene: {0.6: 'steal', 1: 'build'}
					},
					'deny': {
						text: _('拒绝'),
						nextScene: 'end'
					}
				}
			},
			'steal': {
				text: [
					_('可疑的建造者带着你的木材消失了！')
				],
				notification: _('建造者偷走了木材'),
				buttons: {
					'end': {
						text: _('回去'),
						nextScene: 'end'
					}
				}
			},
			'build': {
				text: [
					_('建造者建好了一个小屋')
				],
				notification: _('小屋建成'),
				onLoad: function() {
					var n = $SM.get('game.buildings["hut"]', true);
					if(n < 20){
						$SM.set('game.buildings["hut"]', n + 1);
					}
				},
				buttons: {
					'end': {
						text: _('回去'),
						nextScene: 'end'
					}
				}
			}
		},
		audio: AudioLibrary.EVENT_SHADY_BUILDER
	},

	/* === 夜晚响声事件 === */
	{
		title: _('奇怪的响声'),
		isAvailable: function() {
			return Engine.activeModule == Room &&
				   $SM.get('stores.wood');
		},
		scenes: {
			'start': {
				text: [
					_('墙外传来沙沙声'),
					_('不知道是什么...')
				],
				notification: _('外面有奇怪的声音'),
				blink: true,
				buttons: {
					'investigate': {
						text: _('查看'),
						nextScene: { 0.3: 'stuff', 1: 'nothing' }
					},
					'ignore': {
						text: _('无视'),
						nextScene: 'end'
					}
				}
			},
			'nothing': {
				text: [
					_('模糊的黑影一闪而过'),
					_('声音消失了')
				],
				buttons: {
					'backinside': {
						text: _('回去'),
						nextScene: 'end'
					}
				}
			},
			'stuff': {
				reward: { wood: 80, shell: 5 },
				text: [
					_('门口放着一捆木柴'),
					_('上面绑着几枚贝壳'),
					_('夜很静')
				],
				buttons: {
					'backinside': {
						text: _('回去'),
						nextScene: 'end'
					}
				}
			}
		},
		audio: AudioLibrary.EVENT_NOISES_OUTSIDE
	},

	/* === 仓库响声事件 === */
	{
		title: _('仓库响声'),
		isAvailable: function() {
			return Engine.activeModule == Room &&
				   $SM.get('stores.wood');
		},
		scenes: {
			start: {
				text: [
					_('仓库里传来抓挠声'),
					_('里面有什么东西')
				],
				notification: _('仓库里有动静'),
				blink: true,
				buttons: {
					'investigate': {
						text: _('查看'),
						nextScene: { 0.4: 'iron', 0.7: 'shell', 1: 'palm_leaf' }
					},
					'ignore': {
						text: _('无视'),
						nextScene: 'end'
					}
				}
			},
			iron: {
				text: [
					_('少了一些木材'),
					_('地上散落着铁矿石')
				],
				onLoad: function() {
					var numWood = $SM.get('stores.wood', true);
					numWood = Math.floor(numWood * 0.1);
					if(numWood === 0) numWood = 1;
					var numIron = Math.floor(numWood / 5);
					if(numIron === 0) numIron = 1;
					$SM.addM('stores', {'wood': -numWood, 'iron': numIron});
				},
				buttons: {
					'leave': {
						text: _('离开'),
						nextScene: 'end'
					}
				}
			},
			shell: {
				text: [
					_('少了一些木材'),
					_('地上散落着贝壳')
				],
				onLoad: function() {
					var numWood = $SM.get('stores.wood', true);
					numWood = Math.floor(numWood * 0.1);
					if(numWood === 0) numWood = 1;
					var numShell = Math.floor(numWood / 3);
					if(numShell === 0) numShell = 1;
					$SM.addM('stores', {'wood': -numWood, 'shell': numShell});
				},
				buttons: {
					'leave': {
						text: _('离开'),
						nextScene: 'end'
					}
				}
			},
			palm_leaf: {
				text: [
					_('少了一些木材'),
					_('地上散落着棕榈叶')
				],
				onLoad: function() {
					var numWood = $SM.get('stores.wood', true);
					numWood = Math.floor(numWood * 0.1);
					if(numWood === 0) numWood = 1;
					var numLeaf = Math.floor(numWood / 4);
					if(numLeaf === 0) numLeaf = 1;
					$SM.addM('stores', {'wood': -numWood, 'palm_leaf': numLeaf});
				},
				buttons: {
					'leave': {
						text: _('离开'),
						nextScene: 'end'
					}
				}
			}
		},
		audio: AudioLibrary.EVENT_NOISES_INSIDE
	},

	/* === 乞讨者事件 === */
	{
		title: _('乞讨者'),
		isAvailable: function() {
			return Engine.activeModule == Room &&
				   $SM.get('stores.shell');
		},
		scenes: {
			start: {
				text: [
					_('一个衣衫褴褛的人来到营地'),
					_('他请求一些贝壳换取食物')
				],
				notification: _('乞讨者来了'),
				blink: true,
				buttons: {
					'30shell': {
						text: _('给 30 贝壳'),
						cost: {shell: 30},
						nextScene: { 0.5: 'iron', 0.8: 'rope', 1: 'palm_leaf' }
					},
					'60shell': {
						text: _('给 60 贝壳'),
						cost: {shell: 60},
						nextScene: { 0.5: 'rope', 0.8: 'iron', 1: 'gem' }
					},
					'deny': {
						text: _('拒绝'),
						nextScene: 'end'
					}
				}
			},
			iron: {
				reward: { iron: 10 },
				text: [
					_('乞讨者表示感谢'),
					_('留下了一些铁矿石')
				],
				buttons: {
					'leave': {
						text: _('告别'),
						nextScene: 'end'
					}
				}
			},
			rope: {
				reward: { rope: 10 },
				text: [
					_('乞讨者表示感谢'),
					_('留下了一些绳索')
				],
				buttons: {
					'leave': {
						text: _('告别'),
						nextScene: 'end'
					}
				}
			},
			palm_leaf: {
				reward: { palm_leaf: 15 },
				text: [
					_('乞讨者表示感谢'),
					_('留下了一些棕榈叶')
				],
				buttons: {
					'leave': {
						text: _('告别'),
						nextScene: 'end'
					}
				}
			},
			gem: {
				reward: { gem: 2 },
				text: [
					_('乞讨者非常感激'),
					_('他拿出了一颗宝石')
				],
				buttons: {
					'leave': {
						text: _('告别'),
						nextScene: 'end'
					}
				}
			}
		},
		audio: AudioLibrary.EVENT_BEGGAR
	}
];
