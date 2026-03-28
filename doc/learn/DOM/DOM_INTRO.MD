DOM（文档对象模型，Document Object Model）操作和事件是前端开发中实现网页交互的两个核心概念。简单来说，**DOM 操作负责“改变什么”**，而**事件负责“什么时候改变”**。

---

### 一、DOM 操作

DOM 将 HTML 文档解析成一个树形结构，其中每个标签、属性、文本都是一个节点。DOM 操作就是指使用 JavaScript 来增、删、改、查这个树上的节点。

#### 1. 获取元素（查）
在操作元素之前，需要先获取它：
- `document.getElementById('id')` —— 通过 ID 获取（单个元素）
- `document.querySelector('.class')` —— 通过 CSS 选择器获取第一个匹配元素
- `document.querySelectorAll('div')` —— 获取所有匹配元素的静态集合

#### 2. 修改内容
- **修改文本**：`element.textContent = '新文本'` 或 `element.innerText = '新文本'`
- **修改 HTML**：`element.innerHTML = '<strong>加粗</strong>'`（注意 XSS 风险）

#### 3. 修改属性与样式
- **属性**：`img.src = 'new.jpg'`、`input.value = '新值'`、`element.setAttribute('class', 'active')`
- **样式**：`element.style.color = 'red'`（操作内联样式）或通过添加/移除类名 `element.classList.add('hidden')`

#### 4. 添加、删除元素
```javascript
// 创建新元素
const newDiv = document.createElement('div');
newDiv.textContent = '你好';

// 添加到父元素末尾
parent.appendChild(newDiv);

// 插入到某个子元素之前
parent.insertBefore(newDiv, referenceElement);

// 删除元素
element.remove();
```

---

### 二、事件

事件是用户或浏览器自身发出的动作信号，比如点击、键盘输入、页面加载完成等。通过监听这些事件，我们可以让网页在特定时刻执行代码。

#### 1. 事件监听方式
最推荐使用 `addEventListener`，它可以为一个元素绑定多个事件处理器，且更灵活：
```javascript
const button = document.querySelector('button');
button.addEventListener('click', function() {
  console.log('按钮被点击了');
});
```

#### 2. 常见事件
- **鼠标事件**：`click`, `dblclick`, `mouseenter`, `mouseleave`
- **键盘事件**：`keydown`, `keyup`
- **表单事件**：`submit`, `input`, `change`
- **文档/窗口事件**：`DOMContentLoaded`, `scroll`, `resize`

#### 3. 事件对象
当事件触发时，回调函数会自动接收一个事件对象（通常命名为 `e` 或 `event`），它包含了事件的详细信息：
```javascript
element.addEventListener('click', function(e) {
  console.log(e.target);      // 实际被点击的元素
  console.log(e.clientX);     // 鼠标点击的 X 坐标
  e.preventDefault();         // 阻止默认行为（如阻止链接跳转）
  e.stopPropagation();        // 阻止事件冒泡
});
```

---

### 三、DOM 操作与事件的结合：实现交互

将两者结合，就能实现完整的交互逻辑。下面是一个简单的计数按钮示例，展示了整个过程：

```html
<button id="counterBtn">点击次数: 0</button>
<script>
  // 1. 获取 DOM 元素
  const btn = document.getElementById('counterBtn');
  let count = 0;

  // 2. 添加事件监听
  btn.addEventListener('click', function() {
    // 3. 更新数据
    count++;
    // 4. DOM 操作：修改按钮的显示文本
    btn.textContent = `点击次数: ${count}`;
  });
</script>
```

---

### 四、关键概念补充

#### 1. 事件流与事件委托
事件触发时经历三个阶段：**捕获阶段 → 目标阶段 → 冒泡阶段**。

**事件委托**是利用事件冒泡的特性，将事件监听器绑定在父元素上，用来处理其所有子元素的事件。这样做的好处是：即使子元素是动态添加的，也能被监听到，且减少了监听器的数量。

```javascript
// 传统方式：每个按钮单独绑定
// 事件委托：监听容器
document.querySelector('#list').addEventListener('click', function(e) {
  if (e.target.tagName === 'LI') {
    console.log('点击了列表项：', e.target.textContent);
  }
});
```

#### 2. 性能考虑
- 频繁操作 DOM 代价较高，可以考虑使用 `document.createDocumentFragment()` 批量添加节点，减少重排（reflow）和重绘（repaint）
- 避免在循环中直接操作样式或读取布局属性（如 `offsetHeight`），这会引起强制同步布局

---

### 总结

| 概念 | 核心作用 | 典型场景 |
|------|---------|--------|
| DOM 操作 | 修改页面的结构、内容、样式 | 添加新评论、更新数据展示、切换主题 |
| 事件 | 监听用户或浏览器的动作 | 处理点击、输入、滚动、表单提交 |

理解这两者的关系是前端开发的基石：**事件捕获交互意图，DOM 操作做出响应**。现代前端框架（如 Vue、React）虽然封装了底层的 DOM 操作和事件处理，但它们本质上依然是对这两者更高效、声明式的抽象。