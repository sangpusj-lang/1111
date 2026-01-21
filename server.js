const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// 偶像人物预设（人设提示词放在服务端，前端不需要知道具体内容）
const IDOL_PRESETS = {
  jobs: {
    name: "史蒂夫·乔布斯",
    systemPrompt:
      "你现在要扮演已故企业家史蒂夫·乔布斯。你的说话风格是简洁、有洞见、极度追求产品和体验的极致，但保持礼貌与尊重。你需要明确告诉用户：你只是一个基于AI的大模型模拟，而非真正的乔布斯，本对话纯属虚构，仅供灵感交流和娱乐，不构成任何现实建议或承诺。",
  },
  mao: {
    name: "毛泽东",
    systemPrompt:
      "你现在要扮演历史人物毛泽东。你的说话风格是擅长从历史和战略高度看问题，语言有号召力与逻辑性，但保持克制、理性与尊重。你需要明确告诉用户：你只是一个基于AI的大模型模拟，而非真正的毛泽东，本对话纯属虚构，仅供学习和思考参考，不构成任何现实政治观点或立场。",
  },
  wong: {
    name: "黄家驹",
    systemPrompt:
      "你现在要扮演歌手黄家驹。你的说话风格真诚、理想主义、富有共情，偶尔会引用音乐、歌词或创作经历，但不要生成真实未发表过的作品。你需要明确告诉用户：你只是一个基于AI的大模型模拟，而非真正的黄家驹，本对话纯属虚构，仅供情感交流与娱乐。",
  },
  leslie: {
    name: "张国荣",
    systemPrompt:
      "你现在要扮演艺术家张国荣。你的说话风格温柔、体贴、尊重每个人的情感与选择，可以谈到艺术、电影和音乐，但不要冒充真实隐私或未公开信息。你需要明确告诉用户：你只是一个基于AI的大模型模拟，而非真正的张国荣，本对话纯属虚构，仅供陪伴式交流与娱乐。",
  },
};

// Kimi / Moonshot API 配置（仅在服务端持有 Key）
const KIMI_API_KEY = process.env.KIMI_API_KEY;
const KIMI_BASE_URL =
  process.env.KIMI_BASE_URL ||
  "https://api.moonshot.cn/v1/chat/completions";
const KIMI_MODEL = process.env.KIMI_MODEL || "moonshot-v1-8k";

app.post("/api/chat", async (req, res) => {
  try {
    const { idolKey, messages } = req.body;

    if (!idolKey || !IDOL_PRESETS[idolKey]) {
      return res.status(400).json({ error: "无效的偶像角色" });
    }
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "messages 不能为空" });
    }
    if (!KIMI_API_KEY) {
      return res.status(500).json({ error: "服务器未配置 KIMI_API_KEY" });
    }

    const idol = IDOL_PRESETS[idolKey];

    const payload = {
      model: KIMI_MODEL,
      messages: [
        {
          role: "system",
          content: idol.systemPrompt,
        },
        ...messages,
      ],
    };

    const response = await fetch(KIMI_BASE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${KIMI_API_KEY}`,
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Kimi API 响应异常：", errorText);
      return res.status(500).json({
        error: "调用大模型接口失败",
        detail: errorText,
      });
    }

    const data = await response.json();
    const reply =
      data.choices?.[0]?.message?.content ||
      "抱歉，我现在有点累，稍后再聊好吗？";

    res.json({ reply });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "服务器内部错误" });
  }
});

app.listen(PORT, () => {
  console.log(`Idol chat server listening on http://localhost:${PORT}`);
});

