<img src="../assets/readme/banner-5.webp" width="100%" alt="第 5 章 大模型与智能体：让模型读写和行动，积木搭成的房间">

# 5 · 大模型与智能体

**LLMs & agents** · 学完这一章：让模型读写和行动

从 Transformer 到会用工具的智能体：奠基论文、最新技术报告和企业白皮书。

[← 深度学习](4-deep-learning.md) · [全部章节](../README.md#chapters) · [云与工程化 →](6-cloud-mlops.md)

<details>
<summary>本章目录</summary>

- [从这里开始](#从这里开始)
- [教材与课程](#教材与课程)
- [奠基论文](#奠基论文)
- [模型技术报告](#模型技术报告)
- [企业白皮书与官方指南](#企业白皮书与官方指南)
- [智能体](#智能体)
- [对话式 AI](#对话式-ai)
- [安全与治理](#安全与治理)
- [自然语言处理基础](#自然语言处理基础)

</details>

## 从这里开始

1. [Hugging Face LLM 课程](https://huggingface.co/learn/llm-course/zh-CN/chapter1/1)：中文，从分词、微调到部署，边学边跑。
2. [Happy-LLM](https://github.com/datawhalechina/happy-llm)：Datawhale 的开源教程，从原理到亲手搭一个小模型。
3. [A practical guide to building agents](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf)（PDF）：OpenAI 写给第一次做智能体的团队。

## 教材与课程

| 资源 | 作者 | 适合什么时候读 |
| --- | --- | --- |
| [Speech and Language Processing (3e 草稿)](https://web.stanford.edu/~jurafsky/slp3/) | Jurafsky & Martin | NLP 标准教材，持续更新，含对话系统章节 |
| [Foundations of Large Language Models](https://arxiv.org/abs/2501.09223) | 肖桐、朱靖波 | 系统读一本讲预训练、提示与对齐的书（[本仓库 PDF](../library/foundations-of-llms.pdf)） |
| [大语言模型](https://llmbook-zh.github.io/) | 赵鑫等，中国人民大学 | 中文教材，官网提供 PDF |
| [大规模语言模型：从理论到实践](https://intro-llm.github.io/) | 张奇等，复旦大学 | 偏训练与工程实现的中文教材 |
| [CS336: Language Modeling from Scratch](https://cs336.stanford.edu/) | 斯坦福大学 | 想从零写出并训练一个语言模型 |
| [LLMs from Scratch](https://github.com/rasbt/LLMs-from-scratch) | Sebastian Raschka | 用 PyTorch 逐步实现类 GPT 模型 |
| [开源大模型食用指南](https://github.com/datawhalechina/self-llm) | Datawhale | 在自己的机器上部署和微调开源模型 |
| [A Survey of Large Language Models](https://arxiv.org/abs/2303.18223) | 赵鑫等 | 需要一份全景综述 |

## 奠基论文

| 论文 | 年份 | 带来了什么 |
| --- | :---: | --- |
| [Attention Is All You Need](https://arxiv.org/abs/1706.03762) | 2017 | Transformer |
| [BERT](https://arxiv.org/abs/1810.04805) | 2018 | 预训练加微调的范式 |
| [Scaling Laws for Neural Language Models](https://arxiv.org/abs/2001.08361) | 2020 | 规模、数据与算力如何决定损失 |
| [Language Models are Few-Shot Learners (GPT-3)](https://arxiv.org/abs/2005.14165) | 2020 | 上下文学习 |
| [Retrieval-Augmented Generation](https://arxiv.org/abs/2005.11401) | 2020 | 让模型先检索再回答；另见 [RAG 综述](https://arxiv.org/abs/2312.10997) |
| [CLIP](https://arxiv.org/abs/2103.00020) | 2021 | 用文字监督学习图像表示 |
| [LoRA](https://arxiv.org/abs/2106.09685) | 2021 | 低成本微调 |
| [Chain-of-Thought Prompting](https://arxiv.org/abs/2201.11903) | 2022 | 让模型写出推理步骤（[PDF](../library/chain-of-thought-2022.pdf)） |
| [InstructGPT](https://arxiv.org/abs/2203.02155) | 2022 | 用人类反馈对齐模型，ChatGPT 的前身 |
| [Training Compute-Optimal LLMs (Chinchilla)](https://arxiv.org/abs/2203.15556) | 2022 | 重新平衡参数量与数据量 |
| [FlashAttention](https://arxiv.org/abs/2205.14135) | 2022 | 更快、更省显存的精确注意力 |
| [Constitutional AI](https://arxiv.org/abs/2212.08073) | 2022 | 用成文原则和 AI 反馈做对齐 |
| [Direct Preference Optimization](https://arxiv.org/abs/2305.18290) | 2023 | 不训练奖励模型的偏好对齐（[PDF](../library/dpo-2023.pdf)） |
| [vLLM / PagedAttention](https://arxiv.org/abs/2309.06180) | 2023 | 高吞吐的推理服务（[PDF](../library/vllm-pagedattention-2023.pdf)） |

## 模型技术报告

读报告是跟上前沿最快的方式：数据、架构、训练和评测都在里面。

| 报告 | 机构 | 时间 |
| --- | --- | :---: |
| [GPT-4 Technical Report](https://arxiv.org/abs/2303.08774) | OpenAI | 2023-03 |
| [The Llama 3 Herd of Models](https://arxiv.org/abs/2407.21783) | Meta | 2024-07 |
| [DeepSeek-V3 Technical Report](https://arxiv.org/abs/2412.19437) | DeepSeek | 2024-12 |
| [DeepSeek-R1](https://arxiv.org/abs/2501.12948) | DeepSeek | 2025-01 |
| [Qwen3 Technical Report](https://arxiv.org/abs/2505.09388) | 阿里巴巴 | 2025-05 |
| [Gemini 2.5](https://arxiv.org/abs/2507.06261) | Google | 2025-07 |
| [Kimi K2: Open Agentic Intelligence](https://arxiv.org/abs/2507.20534) | 月之暗面 | 2025-07 |
| [gpt-oss-120b & gpt-oss-20b Model Card](https://arxiv.org/abs/2508.10925) | OpenAI | 2025-08 |
| [Kimi K2.5: Visual Agentic Intelligence](https://arxiv.org/abs/2602.02276) | 月之暗面 | 2026-02 |
| [GLM-5: from Vibe Coding to Agentic Engineering](https://arxiv.org/abs/2602.15763)（[PDF](../library/glm-5-2026.pdf)） | 智谱 | 2026-02 |
| [DeepSeek-V4: Towards Highly Efficient Million-Token Context Intelligence](https://arxiv.org/abs/2606.19348) | DeepSeek | 2026 |
| [GPT-5.6 System Card](https://deploymentsafety.openai.com/gpt-5-6) | OpenAI | 2026 |
| [Kimi K3: Open Frontier Intelligence](https://arxiv.org/abs/2607.24653) | 月之暗面 | 2026-07 |
| [GPT-6.3 Astra System Card](https://deploymentsafety.openai.com/gpt-6-3-astra) | OpenAI | 2026 |

更多 OpenAI 系统卡见 [Deployment Safety Hub](https://deploymentsafety.openai.com/)。

## 企业白皮书与官方指南

| 文档 | 机构 | 讲什么 |
| --- | --- | --- |
| [A practical guide to building agents](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf)（PDF） | OpenAI | 何时该用智能体，如何设计工具、编排与护栏 |
| [Identifying and scaling AI use cases](https://cdn.openai.com/business-guides-and-resources/identifying-and-scaling-ai-use-cases.pdf)（PDF） | OpenAI | 怎样在组织里找到值得做的 AI 场景 |
| [AI in the Enterprise](https://cdn.openai.com/business-guides-and-resources/ai-in-the-enterprise.pdf)（PDF） | OpenAI | 企业落地案例与经验 |
| [A business leader's guide to working with agents](https://cdn.openai.com/business-guides-and-resources/a-business-leaders-guide-to-working-with-agents.pdf)（PDF） | OpenAI | 写给管理者的智能体入门 |
| [Model Spec](https://model-spec.openai.com/) | OpenAI | 模型应当如何表现的公开规范 |
| [OpenAI Cookbook](https://developers.openai.com/cookbook) | OpenAI | 可直接运行的示例 |
| [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) | Anthropic | 从简单工作流到智能体的常用模式 |
| [Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) | Anthropic | 上下文有限，该放什么进去 |
| [Demystifying evals for AI agents](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) | Anthropic | 怎样评测智能体 |
| [Claude's constitution](https://www.anthropic.com/constitution) | Anthropic | Claude 的价值观与行为准则 |
| [Prompt Engineering](https://www.kaggle.com/whitepaper-prompt-engineering) | Google | 提示工程白皮书 |
| [Introduction to Agents](https://www.kaggle.com/whitepaper-introduction-to-agents) | Google | 五篇智能体白皮书的第一篇，配套 [5 天课程](https://www.kaggle.com/learn-guide/5-day-agents) |

## 智能体

| 资源 | 作者 | 适合什么时候读 |
| --- | --- | --- |
| [ReAct](https://arxiv.org/abs/2210.03629) | Yao 等 | 推理与行动交替，大多数智能体的原型（[PDF](../library/react-2022.pdf)） |
| [Toolformer](https://arxiv.org/abs/2302.04761) | Meta | 模型怎样学会调用工具 |
| [SWE-bench](https://arxiv.org/abs/2310.06770) | Jimenez 等 | 用真实 GitHub 问题评测编程能力（[PDF](../library/swe-bench-2023.pdf)） |
| [Model Context Protocol](https://modelcontextprotocol.io/) | 开放标准 | 把工具和数据接入模型 |
| [Hello-Agents](https://github.com/datawhalechina/hello-agents) | Datawhale | 中文，从零构建智能体 |
| [Hugging Face AI Agents 课程](https://huggingface.co/learn/agents-course/zh-CN/unit0/introduction) | Hugging Face | 中文，带练习与证书 |
| [AI Agents for Beginners](https://github.com/microsoft/ai-agents-for-beginners) | Microsoft | 按课时组织的入门教程 |
| [Generative AI for Beginners](https://github.com/microsoft/generative-ai-for-beginners) | Microsoft | 生成式 AI 应用开发入门 |
| [提示工程指南](https://www.promptingguide.ai/zh) | DAIR.AI | 中文提示技巧速查 |

## 对话式 AI

| 资源 | 年份 | 适合什么时候读 |
| --- | :---: | --- |
| [Neural Approaches to Conversational AI](https://arxiv.org/abs/1809.08267) | 2018 | 先弄清问答、任务型与闲聊三类对话系统 |
| [Recipes for Building an Open-Domain Chatbot](https://arxiv.org/abs/2004.13637) | 2020 | 开放域聊天需要哪些能力 |
| [LaMDA](https://arxiv.org/abs/2201.08239) | 2022 | 对话模型的质量、安全与事实性 |
| [MT-Bench 与 Chatbot Arena](https://arxiv.org/abs/2306.05685) | 2023 | 用模型和人来评判对话质量 |
| [τ-bench](https://arxiv.org/abs/2406.12045) | 2024 | 评测会调用工具、要遵守规则的客服智能体 |
| [Moshi](https://arxiv.org/abs/2410.00037) | 2024 | 实时、全双工的语音对话 |

## 安全与治理

| 文档 | 机构 | 讲什么 |
| --- | --- | --- |
| [AI Risk Management Framework 1.0](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf)（[PDF](../library/nist-ai-100-1-risk-management-framework.pdf)） | NIST | 识别、衡量和管理 AI 风险的通用框架 |
| [Generative AI Profile](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf)（[PDF](../library/nist-ai-600-1-generative-ai-profile.pdf)） | NIST | 上述框架在生成式 AI 上的具体做法 |
| [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/) | OWASP | 大模型应用最常见的安全漏洞 |
| [International AI Safety Report](https://internationalaisafetyreport.org/) | 国际专家组 | 能力与风险的科学综述 |

## 自然语言处理基础

| 封面 | 书名 / 课程 | 资源 | 说明 |
| :---: | --- | --- | --- |
| <img src="https://imagecollection.oss-cn-beijing.aliyuncs.com/legion/image-20230627170630848.png" width="80" alt=""> | **CS224N: NLP with Deep Learning**<br>Stanford | [课程主页](https://web.stanford.edu/class/cs224n/) | 斯坦福自然语言处理课程 |
| <img src="https://imagecollection.oss-cn-beijing.aliyuncs.com/legion/image-20230627170723922.png" width="80" alt=""> | **NLP-Beginner**<br>FudanNLP | [GitHub](https://github.com/FudanNLP/nlp-beginner) | 自然语言处理入门练习 |

<p align="center"><img src="../assets/readme/stage-5.webp" width="560" alt="积木楼盖到第 5 间房，共 7 间"></p>

[← 深度学习](4-deep-learning.md) · [全部章节](../README.md#chapters) · [云与工程化 →](6-cloud-mlops.md)
