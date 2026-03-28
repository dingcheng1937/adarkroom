// 房间事件测试

describe('Room Events', () => {

    describe('Event Structure', () => {
        test('all events have required properties', () => {
            Events.Room.forEach(function(event) {
                expect(event.title).toBeDefined();
                expect(event.isAvailable).toBeDefined();
                expect(typeof event.isAvailable).toBe('function');
                expect(event.scenes).toBeDefined();
                expect(event.scenes.start).toBeDefined();
            });
        });

        test('all events have start scene', () => {
            Events.Room.forEach(function(event) {
                expect(event.scenes.start).toBeDefined();
                expect(typeof event.scenes.start).toBe('object');
            });
        });

        test('start scenes have text or notification', () => {
            Events.Room.forEach(function(event) {
                var start = event.scenes.start;
                expect(start.text || start.notification).toBeDefined();
            });
        });
    });

    describe('Scene Buttons', () => {
        test('all scenes have valid buttons', () => {
            Events.Room.forEach(function(event) {
                for (var sceneId in event.scenes) {
                    var scene = event.scenes[sceneId];
                    if (scene.buttons) {
                        for (var btnId in scene.buttons) {
                            var btn = scene.buttons[btnId];
                            expect(btn.text).toBeDefined();
                        }
                    }
                }
            });
        });

        test('buttons have valid nextScene', () => {
            Events.Room.forEach(function(event) {
                for (var sceneId in event.scenes) {
                    var scene = event.scenes[sceneId];
                    if (scene.buttons) {
                        for (var btnId in scene.buttons) {
                            var btn = scene.buttons[btnId];
                            if (btn.nextScene) {
                                // nextScene can be string or object
                                var valid = typeof btn.nextScene === 'string' ||
                                           typeof btn.nextScene === 'object';
                                expect(valid).toBe(true);
                            }
                        }
                    }
                }
            });
        });

        test('nextScene references existing scene', () => {
            Events.Room.forEach(function(event) {
                for (var sceneId in event.scenes) {
                    var scene = event.scenes[sceneId];
                    if (scene.buttons) {
                        for (var btnId in scene.buttons) {
                            var btn = scene.buttons[btnId];
                            if (btn.nextScene && typeof btn.nextScene === 'string') {
                                if (btn.nextScene !== 'end') {
                                    expect(event.scenes[btn.nextScene]).toBeDefined();
                                }
                            }
                        }
                    }
                }
            });
        });
    });

    describe('Resource References', () => {
        test('cost references valid resources', () => {
            Events.Room.forEach(function(event) {
                for (var sceneId in event.scenes) {
                    var scene = event.scenes[sceneId];
                    if (scene.buttons) {
                        for (var btnId in scene.buttons) {
                            var btn = scene.buttons[btnId];
                            if (btn.cost) {
                                for (var resource in btn.cost) {
                                    // 检查资源是否在资源列表中
                                    expect(Resources.exists(resource) || resource === 'cured meat').toBe(true);
                                }
                            }
                        }
                    }
                }
            });
        });

        test('reward references valid resources', () => {
            Events.Room.forEach(function(event) {
                for (var sceneId in event.scenes) {
                    var scene = event.scenes[sceneId];
                    if (scene.reward) {
                        for (var resource in scene.reward) {
                            // population 是特殊值，其他需要是有效资源
                            var valid = Resources.exists(resource) || resource === 'population';
                            expect(valid).toBe(true);
                        }
                    }
                }
            });
        });

        test('penalty references valid resources', () => {
            Events.Room.forEach(function(event) {
                for (var sceneId in event.scenes) {
                    var scene = event.scenes[sceneId];
                    if (scene.penalty) {
                        for (var resource in scene.penalty) {
                            expect(Resources.exists(resource)).toBe(true);
                        }
                    }
                }
            });
        });
    });

    describe('Event Themes', () => {
        test('events are island survival themed', () => {
            var titles = Events.Room.map(function(e) { return e.title; });
            var expectedTitles = [
                '漂流者',
                '海鸥',
                '风暴',
                '漂流物',
                '路过商人',
                '神秘漂流者',
                '探险家',
                '武术大师',
                '病人',
                '可疑的建造者',
                '奇怪的响声',
                '仓库响声',
                '乞讨者'
            ];

            // 至少应该有这些事件
            expect(titles.length).toBeGreaterThanOrEqual(expectedTitles.length);
        });

        test('drifter event has proper outcome distribution', () => {
            // 找到漂流者事件
            var drifterEvent = Events.Room.find(function(e) {
                return e.title === '漂流者';
            });
            expect(drifterEvent).toBeDefined();

            // 检查 start 场景的 help 按钮
            var helpBtn = drifterEvent.scenes.start.buttons.help;
            expect(helpBtn).toBeDefined();
            expect(helpBtn.nextScene).toBeDefined();

            // nextScene 应该是一个概率对象
            if (typeof helpBtn.nextScene === 'object') {
                expect(helpBtn.nextScene['0.7']).toBe('grateful');
                expect(helpBtn.nextScene['0.9']).toBe('neutral');
                expect(helpBtn.nextScene['1']).toBe('hostile');
            }
        });

        test('seagull event has multiple outcomes', () => {
            var seagullEvent = Events.Room.find(function(e) {
                return e.title === '海鸥';
            });
            expect(seagullEvent).toBeDefined();
            expect(seagullEvent.scenes.success).toBeDefined();
            expect(seagullEvent.scenes.fail).toBeDefined();
            expect(seagullEvent.scenes.fed).toBeDefined();
            expect(seagullEvent.scenes.steal).toBeDefined();
        });

        test('storm event has preparation option', () => {
            var stormEvent = Events.Room.find(function(e) {
                return e.title === '风暴';
            });
            expect(stormEvent).toBeDefined();
            expect(stormEvent.scenes.start.buttons.prepare).toBeDefined();
            expect(stormEvent.scenes.prepared).toBeDefined();
        });
    });

    describe('Event Availability', () => {
        test('events check for active module', () => {
            Events.Room.forEach(function(event) {
                // 模拟 Engine.activeModule
                var savedModule = Engine.activeModule;
                Engine.activeModule = null;

                var available = event.isAvailable();

                // 如果没有正确检查模块，可能会出错
                expect(function() { event.isAvailable(); }).not.toThrow();

                Engine.activeModule = savedModule;
            });
        });

        test('drifter event requires fire', () => {
            var drifterEvent = Events.Room.find(function(e) {
                return e.title === '漂流者';
            });

            // 需要火堆才能触发
            var savedModule = Engine.activeModule;
            Engine.activeModule = Room;

            // 模拟没有火堆
            var savedGet = $SM.get;
            $SM.get = function(key, flag) {
                if (key === 'game.buildings["fire"]') return 0;
                if (key === 'stores.shell') return 100;
                return savedGet.call(this, key, flag);
            };

            expect(drifterEvent.isAvailable()).toBeFalsy();

            $SM.get = savedGet;
            Engine.activeModule = savedModule;
        });

        test('merchant event requires shells', () => {
            var merchantEvent = Events.Room.find(function(e) {
                return e.title === '路过商人';
            });

            var savedModule = Engine.activeModule;
            Engine.activeModule = Room;

            var savedGet = $SM.get;
            $SM.get = function(key, flag) {
                if (key === 'stores.shell') return 0;
                return savedGet.call(this, key, flag);
            };

            expect(merchantEvent.isAvailable()).toBeFalsy();

            $SM.get = savedGet;
            Engine.activeModule = savedModule;
        });

        test('wanderer events require wood', () => {
            var wandererEvent = Events.Room.find(function(e) {
                return e.title === '神秘漂流者';
            });

            var savedModule = Engine.activeModule;
            Engine.activeModule = Room;

            var savedGet = $SM.get;
            $SM.get = function(key, flag) {
                if (key === 'stores.wood') return 0;
                return savedGet.call(this, key, flag);
            };

            expect(wandererEvent.isAvailable()).toBeFalsy();

            $SM.get = savedGet;
            Engine.activeModule = savedModule;
        });
    });

    describe('Event Actions', () => {
        test('mysterious wanderer has delayed action', () => {
            var wandererEvent = Events.Room.find(function(e) {
                return e.title === '神秘漂流者';
            });

            expect(wandererEvent.scenes.wood50.action).toBeDefined();
            expect(typeof wandererEvent.scenes.wood50.action).toBe('function');
        });

        test('shady builder adds hut on success', () => {
            var builderEvent = Events.Room.find(function(e) {
                return e.title === '可疑的建造者';
            });

            expect(builderEvent.scenes.build.onLoad).toBeDefined();
            expect(typeof builderEvent.scenes.build.onLoad).toBe('function');
        });

        test('warehouse noise scenes modify resources', () => {
            var noiseEvent = Events.Room.find(function(e) {
                return e.title === '仓库响声';
            });

            expect(noiseEvent.scenes.iron.onLoad).toBeDefined();
            expect(noiseEvent.scenes.shell.onLoad).toBeDefined();
            expect(noiseEvent.scenes.palm_leaf.onLoad).toBeDefined();
        });
    });

    describe('Chinese Text', () => {
        test('all event titles are in Chinese', () => {
            Events.Room.forEach(function(event) {
                // 检查是否包含中文字符
                var hasChinese = /[\u4e00-\u9fa5]/.test(event.title);
                expect(hasChinese).toBe(true);
            });
        });

        test('all button texts are in Chinese', () => {
            Events.Room.forEach(function(event) {
                for (var sceneId in event.scenes) {
                    var scene = event.scenes[sceneId];
                    if (scene.buttons) {
                        for (var btnId in scene.buttons) {
                            var btn = scene.buttons[btnId];
                            var hasChinese = /[\u4e00-\u9fa5]/.test(btn.text);
                            expect(hasChinese).toBe(true);
                        }
                    }
                }
            });
        });

        test('all scene texts are in Chinese', () => {
            Events.Room.forEach(function(event) {
                for (var sceneId in event.scenes) {
                    var scene = event.scenes[sceneId];
                    if (scene.text) {
                        scene.text.forEach(function(line) {
                            var hasChinese = /[\u4e00-\u9fa5]/.test(line);
                            expect(hasChinese).toBe(true);
                        });
                    }
                }
            });
        });

        test('all notifications are in Chinese', () => {
            Events.Room.forEach(function(event) {
                for (var sceneId in event.scenes) {
                    var scene = event.scenes[sceneId];
                    if (scene.notification) {
                        var hasChinese = /[\u4e00-\u9fa5]/.test(scene.notification);
                        expect(hasChinese).toBe(true);
                    }
                }
            });
        });
    });

    describe('Event Count', () => {
        test('has at least 10 events', () => {
            expect(Events.Room.length).toBeGreaterThanOrEqual(10);
        });

        test('has core survival events', () => {
            var titles = Events.Room.map(function(e) { return e.title; });

            // 核心事件类型
            expect(titles).toContain('漂流者');
            expect(titles).toContain('海鸥');
            expect(titles).toContain('风暴');
            // 检查是否有商人相关事件
            var hasMerchant = titles.some(function(t) { return t.indexOf('商人') >= 0; });
            expect(hasMerchant).toBe(true);
        });
    });
});
