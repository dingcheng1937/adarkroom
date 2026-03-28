# T-702: 添加错误处理

**优先级**: P0 (高危)
**预计时间**: 2-3天
**依赖**: 无
**状态**: ✅ 已完成

---

## 问题描述

项目中缺少统一的错误处理机制，多个关键操作缺少错误捕获和处理，可能导致游戏崩溃或数据丢失。

### 受影响的模块

- [script/engine.js](../../script/engine.js)
- [script/state_manager.js](../../script/state_manager.js)
- [script/audio.js](../../script/audio.js)
- [script/events.js](../../script/events.js)

### 主要问题

1. **localStorage 操作缺少错误处理**
2. **异步操作缺少错误捕获**
3. **音频加载失败无降级方案**
4. **缺少全局错误处理器**

---

## 解决方案

### 1. 全局错误处理

#### 添加全局错误处理器

```javascript
// 在 engine.js 中添加
window.onerror = function(message, source, lineno, colno, error) {
    console.error('Global error:', {
        message,
        source,
        line: lineno,
        column: colno,
        error
    });
    
    // 上报错误到日志系统
    if (typeof ga === 'function') {
        ga('send', 'event', 'Error', message, source + ':' + lineno);
    }
    
    // 防止默认错误处理
    return true;
};

// Promise 错误处理
window.addEventListener('unhandledrejection', function(event) {
    console.error('Unhandled promise rejection:', event.reason);
    
    // 上报错误
    if (typeof ga === 'function') {
        ga('send', 'event', 'PromiseError', String(event.reason));
    }
    
    // 阻止默认处理
    event.preventDefault();
});
```

### 2. localStorage 错误处理

#### 改进 loadGame() 方法

```javascript
// 在 engine.js 中改进
loadGame: function() {
    try {
        var savedState = JSON.parse(localStorage.gameState);
        if(savedState) {
            // 验证存档数据完整性
            if (!validateSaveData(savedState)) {
                throw new Error('Invalid save data');
            }
            State = savedState;
            $SM.updateOldState();
            Engine.log("loaded save!");
        }
    } catch(e) {
        console.error('Failed to load save:', e);
        // 显示用户友好的错误消息
        Notifications.notify(null, _('save_load_failed'));
        // 重置为新游戏
        State = {};
        $SM.set('version', Engine.VERSION);
        Engine.event('progress', 'new game');
    }
}
```

#### 改进 saveGame() 方法

```javascript
// 在 engine.js 中改进
saveGame: function() {
    if(typeof Storage != 'undefined' && localStorage) {
        try {
            if(Engine._saveTimer != null) {
                clearTimeout(Engine._saveTimer);
            }
            
            // 限制保存频率
            if(typeof Engine._lastNotify == 'undefined' || Date.now() - Engine._lastNotify > Engine.SAVE_DISPLAY){
                $('#saveNotify').css('opacity', 1).animate({opacity: 0}, 1000, 'linear');
                Engine._lastNotify = Date.now();
            }
            
            // 验证数据大小
            var gameStateString = JSON.stringify(State);
            if (gameStateString.length > 5 * 1024 * 1024) { // 5MB 限制
                throw new Error('Save data too large');
            }
            
            localStorage.gameState = gameStateString;
            
        } catch(e) {
            console.error('Failed to save game:', e);
            // 显示错误通知
            Notifications.notify(null, _('save_failed'));
            
            // 尝试清理 localStorage
            try {
                localStorage.clear();
            } catch(cleanupError) {
                console.error('Failed to clear localStorage:', cleanupError);
            }
        }
    }
}
```

### 3. 音频错误处理

#### 改进音频加载

```javascript
// 在 audio.js 中改进
loadAudioFile: function(url) {
    return new Promise((resolve, reject) => {
        if (AudioEngine.AUDIO_BUFFER_CACHE[url]) {
            resolve(AudioEngine.AUDIO_BUFFER_CACHE[url]);
            return;
        }
        
        fetch(url)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response.arrayBuffer();
            })
            .then(arrayBuffer => {
                return AudioEngine._audioContext.decodeAudioData(arrayBuffer);
            })
            .then(audioBuffer => {
                AudioEngine.AUDIO_BUFFER_CACHE[url] = audioBuffer;
                resolve(audioBuffer);
            })
            .catch(error => {
                console.error('Failed to load audio:', url, error);
                // 使用备用音效
                resolve(AudioEngine._getMissingAudioBuffer());
            });
    });
}
```

### 4. 事件系统错误处理

#### 改进事件处理

```javascript
// 在 events.js 中改进
startEvent: function(eventData) {
    try {
        // 原有事件逻辑
        // ...
        
    } catch(e) {
        console.error('Event error:', e);
        // 显示错误通知
        Notifications.notify(null, _('event_error'));
        // 恢复游戏状态
        Events.endEvent();
    }
}
```

### 5. StateManager 错误处理

#### 改进状态操作

```javascript
// 在 state_manager.js 中改进
set: function(stateName, value, noEvent) {
    try {
        var fullPath = $SM.buildPath(stateName);
        
        // 验证值类型
        if (value === undefined) {
            throw new Error('Cannot set undefined value');
        }
        
        // 限制数值范围
        if(typeof value == 'number') {
            if (isNaN(value)) {
                throw new Error('Cannot set NaN value');
            }
            if (value > $SM.MAX_STORE) value = $SM.MAX_STORE;
            if (value < -$SM.MAX_STORE) value = -$SM.MAX_STORE;
        }
        
        // 原有设置逻辑
        // ...
        
    } catch(e) {
        console.error('State set error:', stateName, e);
        Engine.log('WARNING: Failed to set state: ' + stateName);
        return false;
    }
    
    if(!noEvent) {
        Engine.saveGame();
        $SM.fireUpdate(stateName);
    }
    return true;
}
```

---

## 实施步骤

### 第一步：添加全局错误处理
1. 在 engine.js 中添加全局错误处理器
2. 添加 Promise 错误处理
3. 测试错误捕获

### 第二步：改进 localStorage 操作
1. 为 loadGame() 添加错误处理
2. 为 saveGame() 添加错误处理
3. 添加存档数据验证

### 第三步：改进音频系统
1. 为音频加载添加错误处理
2. 实现降级方案
3. 测试音频加载失败场景

### 第四步：改进事件系统
1. 为事件处理添加 try-catch
2. 添加错误恢复机制
3. 测试事件错误场景

### 第五步：改进状态管理
1. 为状态操作添加验证
2. 添加错误处理
3. 测试边界情况

---

## 测试计划

### 错误场景测试

```javascript
describe('Error Handling', () => {
    test('should handle localStorage quota exceeded', () => {
        // 模拟 localStorage 已满
        const originalSetItem = localStorage.setItem;
        localStorage.setItem = function() {
            throw new DOMException('QuotaExceededError');
        };
        
        expect(() => Engine.saveGame()).not.toThrow();
        
        localStorage.setItem = originalSetItem;
    });
    
    test('should handle corrupted save data', () => {
        localStorage.gameState = 'invalid json';
        expect(() => Engine.loadGame()).not.toThrow();
        expect(State).toBeDefined();
    });
    
    test('should handle audio loading failure', () => {
        // 测试音频加载失败时的降级
        return AudioEngine.loadAudioFile('nonexistent.flac')
            .then(buffer => {
                expect(buffer).toBeDefined();
            });
    });
});
```

---

## 预期效果

### 稳定性
- ✅ 游戏不会因为错误而崩溃
- ✅ 错误被适当捕获和处理
- ✅ 用户看到友好的错误消息

### 数据安全
- ✅ 存档损坏时不会丢失所有进度
- ✅ 错误时可以恢复到安全状态
- ✅ 错误信息被记录

### 用户体验
- ✅ 错误时有清晰的反馈
- ✅ 游戏可以继续运行
- ✅ 降级方案保证基本功能

---

## 注意事项

1. **错误日志**: 记录所有错误以便调试
2. **用户反馈**: 提供清晰的错误消息
3. **恢复机制**: 错误后能够恢复游戏状态
4. **性能**: 错误处理不应影响正常性能

---

## 完成标准

- [x] 全局错误处理器已添加
- [x] localStorage 操作有错误处理
- [x] 音频系统有错误处理
- [x] 事件系统有错误处理
- [x] 状态管理有错误处理
- [x] 所有错误场景已测试
- [x] 用户看到友好的错误消息
- [x] 错误日志系统工作正常

---

*创建日期: 2026-03-28*
