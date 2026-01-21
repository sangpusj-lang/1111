# Idol Dialogue - 与偶像对话的 AI 网页

一个本地可运行的示例项目：在网页上选择不同的“偶像”（例如乔布斯、毛泽东、黄家驹、张国荣），通过大模型进行拟人格聊天。  
所有内容均为 **AI 虚构模拟**，仅供娱乐与启发思考，不代表真实人物观点或经历。

## 一、环境准备

- 已安装 **Node.js 18+**（在终端中运行 `node -v` 查看）
- 一个可用的 **Kimi / Moonshot API Key**

## 二、安装依赖

在项目根目录（`ouxiangduihua`）打开终端，依次执行：

```bash
npm install
```

## 三、配置环境变量

在项目根目录新建 `.env` 文件：

```bash
KIMI_API_KEY=你在 Moonshot / Kimi 控制台申请的 API Key
# 可选：自定义模型和 Base URL
KIMI_MODEL=moonshot-v1-8k
KIMI_BASE_URL=https://api.moonshot.cn/v1/chat/completions
PORT=3000
```

> API Key 只会保存在服务器环境变量中，前端网页不会看到 Key，从而避免在浏览器端完全暴露。

## 四、本地运行

```bash
npm start
```

启动成功后，在浏览器访问：

```text
http://localhost:3000
```

你可以：

- 在左侧选择不同的“偶像”人设
- 在右侧输入框中与 AI 对话
- 使用 Enter 发送消息，Shift+Enter 换行

## 五、代码结构说明

- `server.js`：Node.js + Express 后端，提供 `/api/chat` 接口，负责：
  - 根据前端传入的 `idolKey` 选择不同人物预设（系统提示词）
  - 把用户消息转发给大模型 API
  - 将回复返回给前端
- `public/index.html`：单页前端应用，包含：
  - 偶像选择区（乔布斯、毛泽东、黄家驹、张国荣）
  - 聊天窗口 & 输入框
  - 与后端 `/api/chat` 的调用逻辑

## 六、如何增加/修改“偶像”

1. 在 `server.js` 里找到 `IDOL_PRESETS`，按已有格式新增一个条目：

   - `key`：如 `jackma`
   - `name`：展示中文名
   - `systemPrompt`：详细描述说话风格、边界与安全说明

2. 在 `public/index.html` 中：

   - 在 `idolMeta` 中增加对应 `key` 的 `name` 和 `alias`
   - 在左侧 `idol-list` 区域添加一张新卡片，`data-key` 对应你的 `key`

## 七、上线部署（思路简述）

- 可以把整个项目部署到：
  - Render / Railway / Zeabur 等一键 Node.js 部署平台
  - 或者自己的服务器（`pm2 + nginx`）
- 注意在服务器环境中同样配置 `.env` 环境变量，并保证外网可访问大模型服务。

## 八、重要声明

- 本项目仅为技术示例与娱乐用途，**不构成任何法律、医疗、投资等专业建议**。
- 所有对话内容均由 AI 模型生成，可能不准确或存在偏差，请勿过度依赖。
- 对现实人物的模拟仅基于公众形象与公开信息的风格化重构，**不代表真实本人立场、观点或隐私信息**。

