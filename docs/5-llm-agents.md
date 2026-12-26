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
- [大模型专题与实战](#大模型专题与实战)
  - [分词、预训练与合成数据](#分词预训练与合成数据)
  - [微调、偏好对齐与强化学习后训练（SFT / LoRA / RLHF / DPO）](#微调偏好对齐与强化学习后训练sft--lora--rlhf--dpo)
  - [推理大模型与测试时计算扩展（Reasoning / CoT / RLVR）](#推理大模型与测试时计算扩展reasoning--cot--rlvr)
  - [检索增强生成与知识系统（RAG / GraphRAG）](#检索增强生成与知识系统rag--graphrag)
  - [智能体架构、协议与编程/GUI 智能体（Agents / MCP）](#智能体架构协议与编程gui-智能体agents--mcp)
  - [开源大模型与前沿里程碑索引](#开源大模型与前沿里程碑索引)
  - [评测基准与机制可解释性](#评测基准与机制可解释性)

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
| [LLaMA](https://arxiv.org/abs/2302.13971)（[PDF](../library/llama-2023.pdf)） | Meta | 2023-02 |
| [Qwen Technical Report](https://arxiv.org/abs/2309.16609) | 阿里巴巴 | 2023-09 |
| [Gemini 1.5](https://arxiv.org/abs/2403.05530) | Google | 2024-03 |
| [Phi-3 Technical Report](https://arxiv.org/abs/2404.14219)（[PDF](../library/phi-3-2024.pdf)） | Microsoft | 2024-04 |
| [DeepSeek-V2](https://arxiv.org/abs/2405.04434) | DeepSeek | 2024-05 |
| [Tulu 3](https://arxiv.org/abs/2411.15124)（[PDF](../library/tulu3-2024.pdf)） | AI2 | 2024-11 |
| [Phi-4 Technical Report](https://arxiv.org/abs/2412.08905)（[PDF](../library/phi-4-2024.pdf)） | Microsoft | 2024-12 |
| [2 OLMo 2 Furious](https://arxiv.org/abs/2501.00656)（[PDF](../library/olmo-2-2025.pdf)） | AI2 | 2025-01 |
| [Gemma 3 Technical Report](https://arxiv.org/abs/2503.19786) | Google | 2025-03 |
| [Qwen2.5-VL](https://arxiv.org/abs/2502.13923) | 阿里巴巴 | 2025-02 |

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
| [NIST SP 800-218A: SSDF for Generative AI](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218A.pdf)（[PDF](../library/nist-sp-800-218a-genai-ssdf.pdf)） | NIST | 生成式 AI 安全软件开发框架指南 |
| [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/) | OWASP | 大模型应用最常见的安全漏洞 |
| [International AI Safety Report](https://internationalaisafetyreport.org/) | 国际专家组 | 能力与风险的科学综述 |

## 自然语言处理基础

| 封面 | 书名 / 课程 | 资源 | 说明 |
| :---: | --- | --- | --- |
| <img src="https://imagecollection.oss-cn-beijing.aliyuncs.com/legion/image-20230627170630848.png" width="80" alt=""> | **CS224N: NLP with Deep Learning**<br>Stanford | [课程主页](https://web.stanford.edu/class/cs224n/) | 斯坦福自然语言处理课程 |
| <img src="https://imagecollection.oss-cn-beijing.aliyuncs.com/legion/image-20230627170723922.png" width="80" alt=""> | **NLP-Beginner**<br>FudanNLP | [GitHub](https://github.com/FudanNLP/nlp-beginner) | 自然语言处理入门练习 |

## 大模型专题与实战

### 分词、预训练与合成数据
- [tiktoken](https://github.com/openai/tiktoken)：OpenAI 快速 BPE 分词器
- [SentencePiece](https://github.com/google/sentencepiece)：语言无关无监督分词器
- [minbpe (Karpathy)](https://github.com/karpathy/minbpe)：极简从零实现 GPT-4 BPE 分词
- [nanoGPT (Karpathy)](https://github.com/karpathy/nanoGPT)：最简洁的 GPT 训练与微调实现
- [llm-course (mlabonne)](https://github.com/mlabonne/llm-course)：高星 LLM 完整路线图与 Colab 实践
- [Awesome-LLM (Hannibal046)](https://github.com/Hannibal046/Awesome-LLM)：大模型论文、工具与开源模型总览
- [Llama 3.1](https://arxiv.org/abs/2307.09288)
- [FineWeb](https://huggingface.co/spaces/HuggingFaceFW/blogpost-fineweb-v1)
- [RedPajama v2](https://www.together.ai/blog/redpajama-data-v2)
- [nanotron](https://github.com/huggingface/nanotron)
- [SmolLM2](https://github.com/huggingface/smollm)
- [Parallel training](https://www.andrew.cmu.edu/course/11-667/lectures/W10L2%20Scaling%20Up%20Parallel%20Training.pdf)
- [Distributed training](https://arxiv.org/abs/2407.20018)
- [OLMo 2](https://allenai.org/olmo)
- [LLM360](https://www.llm360.ai)
- [💾 LLM Datasets](https://github.com/mlabonne/llm-datasets)
- [Auto-Evol](https://arxiv.org/abs/2406.00770)
- [Synthetic Data Generator](https://huggingface.co/spaces/argilla/synthetic-data-generator)
- [NeMo-Curator](https://github.com/NVIDIA/NeMo-Curator)
- [Distilabel](https://distilabel.argilla.io/dev/sections/pipeline_samples)
- [Semhash](https://github.com/MinishLab/semhash)
- [Chat Template](https://huggingface.co/docs/transformers/main/en/chat_templating)
- [OpenAI](https://platform.openai.com)
- [Google](https://cloud.google.com/vertex-ai/docs/generative-ai/learn/overview)
- [Anthropic](https://docs.anthropic.com/claude/reference/getting-started-with-the-api)
- [OpenRouter](https://openrouter.ai)
- [Hugging Face](https://huggingface.co/inference-api)
- [Together AI](https://www.together.ai)
- [Hugging Face Hub](https://huggingface.co/models)
- [Hugging Face Spaces](https://huggingface.co/spaces)
- [LM Studio](https://lmstudio.ai)
- [ollama](https://ollama.ai)
- [Outlines](https://github.com/outlines-dev/outlines)
- [Run an LLM locally with LM Studio](https://www.kdnuggets.com/run-an-llm-locally-with-lm-studio)
- [Prompt engineering guide](https://www.promptingguide.ai)
- [Outlines - Quickstart](https://dottxt-ai.github.io/outlines/latest/quickstart)
- [LMQL - Overview](https://lmql.ai/docs/language/overview.html)

### 微调、偏好对齐与强化学习后训练（SFT / LoRA / RLHF / DPO）
- [DoRA (arXiv:2402.09353)](https://arxiv.org/abs/2402.09353)：权重分解低秩自适应微调（[PDF](../library/dora-2024.pdf)）
- [GaLore (arXiv:2403.03507)](https://arxiv.org/abs/2403.03507)：梯度低秩投影大幅省显存
- [NEFTune (arXiv:2310.05914)](https://arxiv.org/abs/2310.05914)：嵌入加噪提升指令微调质量
- [KTO (arXiv:2402.01306)](https://arxiv.org/abs/2402.01306)：无需成对数据的前景理论对齐
- [ORPO (arXiv:2403.07691)](https://arxiv.org/abs/2403.07691)：无参考模型的单阶段偏好优化
- [SimPO (arXiv:2405.14831)](https://arxiv.org/abs/2405.14831)：平均对数概率无参考偏好对齐
- [LLaMA-Factory](https://github.com/hiyouga/LLaMA-Factory)：一站式开源大模型微调与对齐平台
- [Unsloth](https://github.com/unslothai/unsloth)：极速低显存单卡微调与 GRPO 训练
- [Axolotl](https://github.com/axolotl-ai-cloud/axolotl)：配置驱动的 LLM 后训练框架
- [Hugging Face TRL](https://github.com/huggingface/trl)：SFT/DPO/GRPO/PPO 官方强化学习库
- [OpenRLHF](https://github.com/OpenRLHF/OpenRLHF)：基于 Ray 的可扩展 RLHF 框架
- [verl (Volcano Engine RL)](https://github.com/volcengine/verl)：大规模强化学习与 GRPO 生产框架
- [torchtune](https://github.com/pytorch/torchtune)：PyTorch 原生简洁微调配方库
- [Fine-tune Llama 3.1 with Unsloth](https://mlabonne.github.io/blog/posts/2024-07-29_Finetune_Llama31.html)
- [Fine-tune Llama 3 with ORPO](https://mlabonne.github.io/blog/posts/2024-04-19_Fine_tune_Llama_3_with_ORPO.html)
- [Fine-tune Mistral-7b with DPO](https://mlabonne.github.io/blog/posts/Fine_tune_Mistral_7b_with_DPO.html)
- [Fine-tune CodeLlama using Axolotl](https://mlabonne.github.io/blog/posts/A_Beginners_Guide_to_LLM_Finetuning.html)
- [Fine-tune Llama 2 with QLoRA](https://mlabonne.github.io/blog/posts/Fine_Tune_Your_Own_Llama_2_Model_in_a_Colab_Notebook.html)
- [Introduction to Quantization](https://mlabonne.github.io/blog/posts/Introduction_to_Weight_Quantization.html)
- [4-bit Quantization using GPTQ](https://mlabonne.github.io/blog/4bit_quantization)
- [Quantization with GGUF and llama.cpp](https://mlabonne.github.io/blog/posts/Quantize_Llama_2_models_using_ggml.html)
- [ExLlamaV2: The Fastest Library to Run LLMs](https://mlabonne.github.io/blog/posts/ExLlamaV2_The_Fastest_Library_to_Run%C2%A0LLMs.html)
- [TRL](https://huggingface.co/docs/trl/en/index)
- [Unsloth](https://docs.unsloth.ai)
- [Axolotl](https://axolotl.ai)
- [Fine-tune Llama 3.1 Ultra-Efficiently with Unsloth](https://huggingface.co/blog/mlabonne/sft-llama3)
- [Axolotl - Documentation](https://axolotl-ai-cloud.github.io/axolotl)
- [Mastering LLMs](https://parlance-labs.com/education)
- [LoRA insights](https://lightning.ai/pages/community/lora-insights)
- [GRPO](https://arxiv.org/abs/2402.03300)
- [PPO](https://arxiv.org/abs/1707.06347)
- [Illustrating RLHF](https://huggingface.co/blog/rlhf)
- [LLM Training: RLHF and Its Alternatives](https://magazine.sebastianraschka.com/p/llm-training-rlhf-and-its-alternatives)
- [Preference Tuning LLMs](https://huggingface.co/blog/pref-tuning)
- [NeuralHermes-2.5](https://huggingface.co/mlabonne/NeuralHermes-2.5-Mistral-7B)
- [Fine-tune with GRPO](https://huggingface.co/learn/llm-course/en/chapter12/5)
- [DPO Wandb logs](https://wandb.ai/alexander-vishnevskiy/dpo/reports/TRL-Original-DPO--Vmlldzo1NjI4MTc4)
- [llama.cpp](https://github.com/ggerganov/llama.cpp)
- [GPTQ](https://arxiv.org/abs/2210.17323)
- [EXL2](https://github.com/turboderp/exllamav2)
- [AWQ](https://arxiv.org/abs/2306.00978)
- [4-bit LLM Quantization with GPTQ](https://mlabonne.github.io/blog/posts/4_bit_Quantization_with_GPTQ.html)
- [Understanding Activation-Aware Weight Quantization](https://medium.com/friendliai/understanding-activation-aware-weight-quantization-awq-boosting-inference-serving-efficiency-in-10bb0faf63a8)
- [SmoothQuant on Llama 2 7B](https://github.com/mit-han-lab/smoothquant/blob/main/examples/smoothquant_llama_demo.ipynb)
- [DeepSpeed Model Compression](https://www.deepspeed.ai/tutorials/model-compression)

### 推理大模型与测试时计算扩展（Reasoning / CoT / RLVR）
- [s1: Simple test-time scaling (arXiv:2501.19393)](https://arxiv.org/abs/2501.19393)：极简预算强制测试时扩展推理
- [Self-Rewarding Language Models (arXiv:2401.10020)](https://arxiv.org/abs/2401.10020)：模型自我迭代生成偏好数据
- [Open-R1 (Hugging Face)](https://github.com/huggingface/open-r1)：完全开源复现 DeepSeek-R1 流水线
- [LLaDA (arXiv:2502.09992)](https://arxiv.org/abs/2502.09992)：掩码扩散大语言模型探索

### 检索增强生成与知识系统（RAG / GraphRAG）
- [GraphRAG (arXiv:2404.16130)](https://arxiv.org/abs/2404.16130)：基于知识图谱社区摘要的全局 RAG（[PDF](../library/graphrag-2024.pdf)）
- [CRAG (arXiv:2401.15884)](https://arxiv.org/abs/2401.15884)：带检索评估纠错的自适应 RAG
- [LlamaIndex](https://www.llamaindex.ai/)：数据连接与 Agentic RAG 核心框架
- [Haystack](https://haystack.deepset.ai/)：模块化企业级 RAG 与流水线引擎
- [RAGAS](https://docs.ragas.io/)：无标注自动化 RAG 评测框架
- [Anthropic Contextual Retrieval](https://www.anthropic.com/news/contextual-retrieval)：上下文增强切块显著降低检索失败率
- [LangChain (https://github.com/langchain-ai/langchain)](https://github.com/langchain-ai/langchain)
- [LlamaIndex (https://github.com/run-llama/llama_index)](https://github.com/run-llama/llama_index)
- [Dify (https://github.com/langgenius/dify)](https://github.com/langgenius/dify)
- [Flowise (https://github.com/FlowiseAI/Flowise)](https://github.com/FlowiseAI/Flowise)
- [Haystack (https://github.com/deepset-ai/haystack)](https://github.com/deepset-ai/haystack)
- [RAGFlow (https://github.com/infiniflow/ragflow)](https://github.com/infiniflow/ragflow)
- [letta (https://github.com/letta-ai/letta)](https://github.com/letta-ai/letta)
- [Cognita (https://github.com/truefoundry/cognita)](https://github.com/truefoundry/cognita)
- [fastRAG (https://github.com/IntelLabs/fastRAG)](https://github.com/IntelLabs/fastRAG)
- [AutoRAG (https://github.com/Marker-Inc-Korea/AutoRAG)](https://github.com/Marker-Inc-Korea/AutoRAG)
- [FlashRAG (https://github.com/RUC-NLPIR/FlashRAG)](https://github.com/RUC-NLPIR/FlashRAG)
- [LangChain: Chat with Your Data](https://www.deeplearning.ai/short-courses/langchain-chat-with-your-data)
- [LangChain for LLM Application Development](https://www.deeplearning.ai/short-courses/langchain-for-llm-application-development)
- [Functions, Tools and Agents with LangChain](https://www.deeplearning.ai/short-courses/functions-tools-agents-langchain)
- [Building and Evaluating Advanced RAG Applications](https://www.deeplearning.ai/short-courses/building-evaluating-advanced-rag)
- [Building Agentic RAG with LlamaIndex](https://www.deeplearning.ai/short-courses/building-agentic-rag-with-llamaindex)
- [Building AI Applications with Haystack](https://www.deeplearning.ai/short-courses/building-ai-applications-with-haystack)
- [GraphRAG (https://github.com/microsoft/graphrag)](https://github.com/microsoft/graphrag)
- [GraphRAG-Visualizer](https://github.com/noworneverev/graphrag-visualizer)
- [nano-GraphRAG](https://github.com/gusye1234/nano-graphrag)
- [Knowledge Graphs for RAG](https://www.deeplearning.ai/short-courses/knowledge-graphs-rag)
- [Mem0 (https://github.com/mem0ai/mem0)](https://github.com/mem0ai/mem0)
- [RAGAS (https://github.com/explodinggradients/ragas)](https://github.com/explodinggradients/ragas)
- [DeepEval (https://github.com/confident-ai/deepeval)](https://github.com/confident-ai/deepeval)
- [TruLens (https://github.com/truera/trulens)](https://github.com/truera/trulens)
- [ARES (https://github.com/ares-emulator/ares)](https://github.com/ares-emulator/ares)
- [RGB (https://github.com/chen700564/RGB)](https://github.com/chen700564/RGB)
- [Unstructured (https://github.com/Unstructured-IO/unstructured)](https://github.com/Unstructured-IO/unstructured)
- [Nougat (https://github.com/facebookresearch/nougat)](https://github.com/facebookresearch/nougat)
- [PDFPlumber (https://github.com/jsvine/pdfplumber)](https://github.com/jsvine/pdfplumber)
- [MinerU (https://github.com/opendatalab/MinerU)](https://github.com/opendatalab/MinerU)
- [PDF-Extract-Kit (https://github.com/opendatalab/PDF-Extract-Kit)](https://github.com/opendatalab/PDF-Extract-Kit)
- [grobid (https://github.com/kermitt2/grobid)](https://github.com/kermitt2/grobid)
- [GOT-OCR2.0 (https://github.com/Ucas-HaoranWei/GOT-OCR2.0)](https://github.com/Ucas-HaoranWei/GOT-OCR2.0)
- [marker (https://github.com/VikParuchuri/marker)](https://github.com/VikParuchuri/marker)
- [markitdown (https://github.com/microsoft/markitdown)](https://github.com/microsoft/markitdown)
- [Awesome-RAG-Evaluation](https://github.com/YHPeter/Awesome-RAG-Evaluation)
- [DeepLearning.AI](https://www.deeplearning.ai)
- [Chroma](https://www.trychroma.com)
- [Pinecone](https://www.pinecone.io)
- [Milvus](https://milvus.io)
- [FAISS](https://faiss.ai)
- [Annoy](https://github.com/spotify/annoy)
- [LangChain - Text splitters](https://python.langchain.com/docs/how_to)
- [Sentence Transformers library](https://www.sbert.net)
- [MTEB Leaderboard](https://huggingface.co/spaces/mteb/leaderboard)
- [The Top 7 Vector Databases](https://www.datacamp.com/blog/the-top-5-vector-databases)
- [LangChain](https://python.langchain.com/docs/get_started/introduction)
- [LlamaIndex](https://docs.llamaindex.ai/en/stable)
- [Ragas](https://github.com/explodinggradients/ragas/tree/main)
- [Llamaindex - High-level concepts](https://docs.llamaindex.ai/en/stable/getting_started/concepts.html)
- [Model Context Protocol](https://modelcontextprotocol.io/introduction)
- [Pinecone - Retrieval Augmentation](https://www.pinecone.io/learn/series/langchain/langchain-retrieval-augmentation)
- [LangChain - Q&A with RAG](https://python.langchain.com/docs/tutorials/rag)
- [LangChain - Memory types](https://python.langchain.com/docs/how_to/chatbots_memory)
- [RAG pipeline - Metrics](https://docs.ragas.io/en/stable/concepts/metrics/index.html)
- [RAG-fusion](https://github.com/Raudaschl/rag-fusion)
- [DSPy](https://github.com/stanfordnlp/dspy)
- [LangChain - Query Construction](https://blog.langchain.dev/query-construction)
- [LangChain - SQL](https://python.langchain.com/docs/tutorials/sql_qa)
- [Pinecone - LLM agents](https://www.pinecone.io/learn/series/langchain/langchain-agents)
- [LLM Powered Autonomous Agents](https://lilianweng.github.io/posts/2023-06-23-agent)
- [LangChain - OpenAI's RAG](https://blog.langchain.dev/applying-openai-rag)
- [DSPy in 8 Steps](https://dspy-docs.vercel.app/docs/building-blocks/solving_your_task)

### 智能体架构、协议与编程/GUI 智能体（Agents / MCP）
- [Voyager (arXiv:2305.16291)](https://arxiv.org/abs/2305.16291)：持续学习技能库的开放世界智能体（[PDF](../library/voyager-2023.pdf)）
- [Reflexion (arXiv:2304.05128)](https://arxiv.org/abs/2304.05128)：语言自我反思强化学习智能体
- [Generative Agents (arXiv:2304.03442)](https://arxiv.org/abs/2304.03442)：斯坦福 AI 小镇记忆与规划架构
- [SWE-agent (arXiv:2405.15793)](https://arxiv.org/abs/2405.15793)：面向代码仓的智能体-计算机接口
- [OpenHands (arXiv:2407.16741)](https://arxiv.org/abs/2407.16741)：开源通用软件开发智能体平台
- [MetaGPT (arXiv:2308.00352)](https://arxiv.org/abs/2308.00352)：SOP 驱动的多智能体协作框架
- [OSWorld (arXiv:2404.07972)](https://arxiv.org/abs/2404.07972)：真实桌面操作系统多模态评测
- [WebArena (arXiv:2307.13854)](https://arxiv.org/abs/2307.13854)：可复现真实网页任务评测环境
- [GAIA (arXiv:2311.12983)](https://arxiv.org/abs/2311.12983)：通用 AI 助手真实世界基准
- [MCP Official Python SDK](https://github.com/modelcontextprotocol/python-sdk)：模型上下文协议官方 Python SDK
- [LangGraph](https://langchain-ai.github.io/langgraph/)：有状态图编排的可靠智能体框架
- [PydanticAI](https://ai.pydantic.dev/)：类型安全的生产级 Python Agent 框架
- [Hugging Face smolagents](https://github.com/huggingface/smolagents)：极简代码执行型智能体库
- [Browser Use](https://github.com/browser-use/browser-use)：让大模型可靠操作真实浏览器
- [OpenClaw (https://github.com/openclaw/openclaw)](https://github.com/openclaw/openclaw)
- [Mastra (https://github.com/mastra-ai/mastra)](https://github.com/mastra-ai/mastra)
- [Semantic Kernel (https://github.com/microsoft/semantic-kernel)](https://github.com/microsoft/semantic-kernel)
- [Google ADK (https://github.com/google/adk-python)](https://github.com/google/adk-python)
- [Pydantic AI (https://github.com/pydantic/pydantic-ai)](https://github.com/pydantic/pydantic-ai)
- [Hive (https://github.com/aden-hive/hive)](https://github.com/aden-hive/hive)
- [Tambo (https://github.com/tambo-ai/tambo)](https://github.com/tambo-ai/tambo)
- [Openwork (https://github.com/accomplish-ai/coworker)](https://github.com/accomplish-ai/coworker)
- [Upsonic (https://github.com/upsonic/upsonic)](https://github.com/upsonic/upsonic)
- [Oh My Hermes (https://github.com/rlaope/oh-my-hermes)](https://github.com/rlaope/oh-my-hermes)
- [Atomic Agents (https://github.com/Eigenwise/atomic-agents)](https://github.com/Eigenwise/atomic-agents)
- [OpenAgent (https://github.com/the-open-agent/openagent)](https://github.com/the-open-agent/openagent)
- [AG2 (https://github.com/ag2ai/ag2)](https://github.com/ag2ai/ag2)
- [AGiXT (https://github.com/Josh-XT/AGiXT)](https://github.com/Josh-XT/AGiXT)
- [trpc-agent-go (https://github.com/trpc-group/trpc-agent-go)](https://github.com/trpc-group/trpc-agent-go)
- [Ouroboros (https://github.com/razzant/ouroboros)](https://github.com/razzant/ouroboros)
- [ConnectOnion (https://github.com/openonion/connectonion)](https://github.com/openonion/connectonion)
- [Agentlas OS (https://github.com/agentlas-ai/Agentlas-OS)](https://github.com/agentlas-ai/Agentlas-OS)
- [LightAgent (https://github.com/wanxingai/LightAgent)](https://github.com/wanxingai/LightAgent)
- [ix (https://github.com/kreneskyp/ix)](https://github.com/kreneskyp/ix)
- [Promptise Foundry (https://github.com/promptise-com/Foundry)](https://github.com/promptise-com/Foundry)
- [Aeon (https://github.com/aeonfun/aeon)](https://github.com/aeonfun/aeon)
- [Octomind (https://github.com/Muvon/octomind)](https://github.com/Muvon/octomind)
- [OpenProgram (https://github.com/Fzkuji/OpenProgram)](https://github.com/Fzkuji/OpenProgram)
- [Octochains (https://github.com/ahmadvh/octochains)](https://github.com/ahmadvh/octochains)
- [Neurolink (https://github.com/juspay/neurolink)](https://github.com/juspay/neurolink)
- [Axar (https://github.com/axar-ai/axar)](https://github.com/axar-ai/axar)
- [NarraNexus (https://github.com/NetMindAI-Open/NarraNexus)](https://github.com/NetMindAI-Open/NarraNexus)
- [ProtoLink (https://github.com/nMaroulis/protolink)](https://github.com/nMaroulis/protolink)
- [ShaprAI (https://github.com/Scottcjn/shaprai)](https://github.com/Scottcjn/shaprai)
- [TrashClaw (https://github.com/Scottcjn/trashclaw)](https://github.com/Scottcjn/trashclaw)
- [KodeAgent (https://github.com/barun-saha/kodeagent)](https://github.com/barun-saha/kodeagent)
- [MetaGPT (https://github.com/FoundationAgents/MetaGPT)](https://github.com/FoundationAgents/MetaGPT)
- [CrewAI (https://github.com/crewAIInc/crewAI)](https://github.com/crewAIInc/crewAI)
- [AutoGen (https://github.com/microsoft/autogen)](https://github.com/microsoft/autogen)
- [CAMEL (https://github.com/camel-ai/camel)](https://github.com/camel-ai/camel)
- [PraisonAI (https://github.com/MervinPraison/PraisonAI)](https://github.com/MervinPraison/PraisonAI)
- [OpenAgents (https://github.com/openagents-org/openagents)](https://github.com/openagents-org/openagents)
- [hcom (https://github.com/aannoo/hcom)](https://github.com/aannoo/hcom)
- [Markus (https://github.com/markus-global/markus)](https://github.com/markus-global/markus)
- [CommonGround Kernel (https://github.com/Intelligent-Internet/CommonGround)](https://github.com/Intelligent-Internet/CommonGround)
- [Quorum (https://github.com/Detrol/quorum-cli)](https://github.com/Detrol/quorum-cli)
- [Flock (https://github.com/whiteducksoftware/flock)](https://github.com/whiteducksoftware/flock)
- [Hivekeep (https://github.com/MarlBurroW/hivekeep)](https://github.com/MarlBurroW/hivekeep)
- [OpenAcme (https://github.com/sandydasari/openacme)](https://github.com/sandydasari/openacme)
- [auto-co (https://github.com/NikitaDmitrieff/auto-co-meta)](https://github.com/NikitaDmitrieff/auto-co-meta)
- [Atomic Agent (https://github.com/AtomicBot-ai/atomic-agent)](https://github.com/AtomicBot-ai/atomic-agent)
- [Agent Teams (https://github.com/777genius/agent-teams-ai)](https://github.com/777genius/agent-teams-ai)
- [Bernstein (https://github.com/sipyourdrink-ltd/bernstein)](https://github.com/sipyourdrink-ltd/bernstein)
- [h5i (https://github.com/h5i-dev/h5i)](https://github.com/h5i-dev/h5i)
- [SwarmClaw (https://github.com/swarmclawai/swarmclaw)](https://github.com/swarmclawai/swarmclaw)
- [Dorothy (https://github.com/Charlie85270/Dorothy)](https://github.com/Charlie85270/Dorothy)
- [OpenPaw (https://github.com/daxaur/openpaw)](https://github.com/daxaur/openpaw)
- [ORCH (https://github.com/oxgeneral/ORCH)](https://github.com/oxgeneral/ORCH)
- [ClawFleet (https://github.com/clawfleet/ClawFleet)](https://github.com/clawfleet/ClawFleet)
- [5dive (https://github.com/5dive-ai/5dive)](https://github.com/5dive-ai/5dive)
- [OpenHermit (https://github.com/HCF-STUDIOS/openhermit)](https://github.com/HCF-STUDIOS/openhermit)
- [Agon (https://github.com/AutoResearch-Factory/Agon)](https://github.com/AutoResearch-Factory/Agon)
- [TeamHero (https://github.com/sagiyaacoby/TeamHero)](https://github.com/sagiyaacoby/TeamHero)
- [OpenSepia (https://github.com/CelaenoIndustry/OpenSepia)](https://github.com/CelaenoIndustry/OpenSepia)
- [Hindsight (https://github.com/vectorize-io/hindsight)](https://github.com/vectorize-io/hindsight)
- [Caura (https://github.com/caura-ai/caura)](https://github.com/caura-ai/caura)
- [AnimaWorks (https://github.com/xuiltul/animaworks)](https://github.com/xuiltul/animaworks)
- [OMEGA (https://github.com/omega-memory/omega-memory)](https://github.com/omega-memory/omega-memory)
- [Inite Brain (https://github.com/inite-ai/inite-brain-service)](https://github.com/inite-ai/inite-brain-service)
- [Perseus (https://github.com/Perseus-Computing-LLC/perseus)](https://github.com/Perseus-Computing-LLC/perseus)
- [AgentField (https://github.com/Agent-Field/agentfield)](https://github.com/Agent-Field/agentfield)
- [openma (https://github.com/openma-ai/open-managed-agents)](https://github.com/openma-ai/open-managed-agents)
- [Agentic Radar (https://github.com/splx-ai/agentic-radar)](https://github.com/splx-ai/agentic-radar)
- [Cordum (https://github.com/cordum-io/cordum)](https://github.com/cordum-io/cordum)
- [Kitaru (https://github.com/zenml-io/kitaru)](https://github.com/zenml-io/kitaru)
- [Greywall (https://github.com/GreyhavenHQ/greywall)](https://github.com/GreyhavenHQ/greywall)
- [RapidFire AI (https://github.com/RapidFireAI/rapidfireai)](https://github.com/RapidFireAI/rapidfireai)
- [APort Guardrails (https://github.com/aporthq/aport-agent-guardrails)](https://github.com/aporthq/aport-agent-guardrails)
- [DeepAnalyze (https://github.com/ruc-datalab/DeepAnalyze)](https://github.com/ruc-datalab/DeepAnalyze)
- [Darkmoon (https://github.com/ASCIT31/Dark-Moon)](https://github.com/ASCIT31/Dark-Moon)
- [RAI (https://github.com/RobotecAI/rai)](https://github.com/RobotecAI/rai)
- [CleverBee (https://github.com/SureScaleAI/cleverbee)](https://github.com/SureScaleAI/cleverbee)
- [wechat-mac-rpa (https://github.com/wq19901103wq/wechat-mac-rpa)](https://github.com/wq19901103wq/wechat-mac-rpa)
- [text2sql-framework (https://github.com/Text2SqlAgent/text2sql-framework)](https://github.com/Text2SqlAgent/text2sql-framework)
- [GenoMAS (https://github.com/Liu-Hy/GenoMAS)](https://github.com/Liu-Hy/GenoMAS)
- [Omni-Rewriter (https://github.com/WayneJin0918/Omni-Rewriter)](https://github.com/WayneJin0918/Omni-Rewriter)
- [DNA Claude Analysis (https://github.com/shmlkv/dna-claude-analysis)](https://github.com/shmlkv/dna-claude-analysis)
- [everyrow (https://github.com/futuresearch/futuresearch-python)](https://github.com/futuresearch/futuresearch-python)
- [Inalpha (https://github.com/mirror29/inalpha)](https://github.com/mirror29/inalpha)

### 开源大模型与前沿里程碑索引
- [2017-06](https://arxiv.org/pdf/1706.03762.pdf)
- [2018-06](https://www.cs.ubc.ca/~amuham01/LING530/papers/radford2018improving.pdf)
- [2018-10](https://aclanthology.org/N19-1423.pdf)
- [2019-02](https://d4mucfpksywv.cloudfront.net/better-language-models/language_models_are_unsupervised_multitask_learners.pdf)
- [2019-09](https://arxiv.org/pdf/1909.08053.pdf)
- [2019-10](https://jmlr.org/papers/v21/20-074.html)
- [2019-10](https://arxiv.org/pdf/1910.02054.pdf)
- [2020-01](https://arxiv.org/pdf/2001.08361.pdf)
- [2020-05](https://papers.nips.cc/paper/2020/file/1457c0d6bfcb4967418bfb8ac142f64a-Paper.pdf)
- [2021-01](https://arxiv.org/pdf/2101.03961.pdf)
- [2021-08](https://arxiv.org/pdf/2107.03374.pdf)
- [2021-08](https://arxiv.org/pdf/2108.07258.pdf)
- [2021-09](https://openreview.net/forum?id=gEZrGCozdqR)
- [2021-10](https://arxiv.org/abs/2110.08207)
- [2021-12](https://arxiv.org/pdf/2112.06905.pdf)
- [2021-12](https://www.semanticscholar.org/paper/WebGPT%3A-Browser-assisted-question-answering-with-Nakano-Hilton/2f3efe44083af91cef562c1a3451eee2f8601d22)
- [2021-12](https://www.deepmind.com/publications/improving-language-models-by-retrieving-from-trillions-of-tokens)
- [2021-12](https://arxiv.org/pdf/2112.11446.pdf)
- [2022-01](https://arxiv.org/pdf/2201.11903.pdf)
- [2022-01](https://arxiv.org/pdf/2201.08239.pdf)
- [2022-01](https://arxiv.org/abs/2206.14858)
- [2022-01](https://arxiv.org/pdf/2201.11990.pdf)
- [2022-03](https://arxiv.org/pdf/2203.02155.pdf)
- [2022-04](https://arxiv.org/pdf/2204.02311.pdf)
- [2022-04](https://arxiv.org/pdf/2203.15556)
- [2022-05](https://arxiv.org/pdf/2205.01068.pdf)
- [2022-05](https://arxiv.org/abs/2205.05131v1)
- [2022-06](https://openreview.net/pdf?id=yzkSU5zdwD)
- [2022-06](https://github.com/google/BIG-bench)
- [2022-06](https://arxiv.org/pdf/2206.06336.pdf)
- [2022-09](https://arxiv.org/pdf/2209.14375.pdf)
- [2022-10](https://arxiv.org/pdf/2210.11416.pdf)
- [2022-10](https://arxiv.org/pdf/2210.02414.pdf)
- [2022-11](https://arxiv.org/pdf/2211.09110.pdf)
- [2022-11](https://arxiv.org/pdf/2211.05100.pdf)
- [2022-11](https://arxiv.org/pdf/2211.09085.pdf)
- [2022-12](https://arxiv.org/pdf/2212.12017)
- [2023-01](https://arxiv.org/pdf/2301.13688.pdf)
- [2023-02](https://research.facebook.com/publications/llama-open-and-efficient-foundation-language-models)
- [2023-02](https://arxiv.org/abs/2302.14045)
- [2023-03](https://arxiv.org/abs/2303.06349)
- [2023-03](https://palm-e.github.io)
- [2023-03](https://openai.com/research/gpt-4)
- [2023-04](https://arxiv.org/abs/2304.08485)
- [2023-04](https://arxiv.org/abs/2304.01373)
- [2023-05](https://arxiv.org/abs/2305.03047)
- [2023-05](https://ai.google/static/documents/palm2techreport.pdf)
- [2023-05](https://arxiv.org/abs/2305.13048)
- [2023-05](https://arxiv.org/pdf/2305.18290.pdf)
- [2023-05](https://arxiv.org/pdf/2305.10601.pdf)
- [2023-07](https://arxiv.org/pdf/2307.09288.pdf)
- [2023-10](https://arxiv.org/pdf/2310.06825.pdf)
- [2023-12](https://arxiv.org/pdf/2312.00752)
- [2024-02](https://arxiv.org/abs/2402.00838)
- [2024-05](https://arxiv.org/abs/2405.21060)
- [2024-06](https://arxiv.org/abs/2406.17557)
- [2024-09](https://arxiv.org/abs/2409.02060)
- [2024-12](https://arxiv.org/abs/2412.15115)
- [2024-12](https://arxiv.org/abs/2412.19437v1)
- [Chatbot Arena Leaderboard](https://huggingface.co/spaces/lmsys/chatbot-arena-leaderboard)
- [LiveBench](https://livebench.ai)
- [Open LLM Leaderboard](https://huggingface.co/spaces/open-llm-leaderboard/open_llm_leaderboard)
- [AlpacaEval](https://tatsu-lab.github.io/alpaca_eval)
- [ACLUE](https://github.com/isen-zhang/ACLUE)
- [BeHonest](https://gair-nlp.github.io/BeHonest)
- [Berkeley Function-Calling Leaderboard](https://gorilla.cs.berkeley.edu/leaderboard.html)
- [Chinese Large Model Leaderboard](https://github.com/jeinlee1991/chinese-llm-benchmark)
- [CompassRank](https://rank.opencompass.org.cn)
- [CompMix](https://qa.mpi-inf.mpg.de/compmix)
- [DreamBench++](https://dreambenchplus.github.io)
- [FELM](https://hkust-nlp.github.io/felm)
- [InfiBench](https://infi-coder.github.io/infibench)
- [LawBench](https://lawbench.opencompass.org.cn/leaderboard)
- [LLMEval](http://llmeval.com)
- [M3CoT](https://lightchen233.github.io/m3cot.github.io/leaderboard.html)
- [MathEval](https://matheval.ai)
- [MixEval](https://mixeval.github.io)
- [MMedBench](https://henrychur.github.io/MultilingualMedQA)
- [MMToM-QA](https://chuanyangjin.com/mmtom-qa-leaderboard)
- [OlympicArena](https://gair-nlp.github.io/OlympicArena)
- [PubMedQA](https://pubmedqa.github.io)
- [SciBench](https://scibench-ucla.github.io)
- [SuperBench](https://fm.ai.tsinghua.edu.cn/superbench)
- [SuperLim](https://lab.kb.se/leaderboard/results)
- [TAT-DQA](https://nextplusplus.github.io/TAT-DQA)
- [TAT-QA](https://nextplusplus.github.io/TAT-QA)
- [VisualWebArena](https://jykoh.com/vwa)
- [We-Math](https://we-math.github.io)
- [WHOOPS!](https://whoops-benchmark.github.io)
- [DeepSeek-Math-7B](https://huggingface.co/collections/deepseek-ai/deepseek-math-65f2962739da11599e441681)

### 评测基准与机制可解释性
- [GPQA (arXiv:2311.12022)](https://arxiv.org/abs/2311.12022)：博士级防搜索科学推理基准（[PDF](../library/gpqa-2023.pdf)）
- [MMLU-Pro (arXiv:2405.18392)](https://arxiv.org/abs/2405.18392)：更难更稳健的多学科推理基准
- [LiveCodeBench (arXiv:2403.07974)](https://arxiv.org/abs/2403.07974)：持续更新防污染代码评测基准
- [lm-evaluation-harness](https://github.com/EleutherAI/lm-evaluation-harness)：EleutherAI 标准大模型评测框架
- [OpenCompass](https://github.com/open-compass/opencompass)：司南：开源全面中文/多模态评测平台
- [Transformer Circuits (Anthropic)](https://transformer-circuits.pub/)：机制可解释性电路与稀疏自编码器论文集
- [ARENA Mechanistic Interpretability](https://www.arena.education/)：最受欢迎的实战机制可解释性课程
- [Concrete Steps to Get Started in Transformer Mechanistic Interpretability](https://www.neelnanda.io/mechanistic-interpretability/getting-started)
- [ARENA Mechanistic Interpretability Tutorials by Callum McDougall](https://arena-ch1-transformers.streamlit.app)
- [200 Concrete Open Problems in Mechanistic Interpretability: Introduction by Neel Nanda](https://www.alignmentforum.org/s/yivyHaCAmMJ3CqSyj)
- [Transformer-specific Interpretability](https://projects.illc.uva.nl/indeep/tutorial)
- [TransformerLens](https://github.com/neelnanda-io/TransformerLens)
- [SAELens](https://github.com/jbloomAus/SAELens)
- [NNSight](https://github.com/ndif-team/nnsight)
- [CircuitsVis](https://github.com/alan-cooney/CircuitsVis)
- [baukit](https://github.com/davidbau/baukit)
- [transformer-debugger](https://github.com/openai/transformer-debugger)
- [pyvene](https://github.com/stanfordnlp/pyvene)
- [ViT-Prisma](https://github.com/soniajoseph/ViT-Prisma)
- [pyreft](https://github.com/stanfordnlp/pyreft)
- [🌟Locate, Steer, and Improve: A Practical Survey of Actionable Mechanistic Interpretability in La](https://arxiv.org/abs/2601.14004)
- [A Survey on Sparse Autoencoders: Interpreting the Internal Mechanisms of Large Language Models](https://arxiv.org/abs/2503.05613)
- [Representation Engineering for Large-Language Models: Survey and Research Challenges](http://arxiv.org/abs/2502.17601)
- [Toward Transparent AI: A Survey on Interpreting the Inner Structures of Deep Neural Networks](https://ieeexplore.ieee.org/abstract/document/10136140)
- [Neuron-level Interpretation of Deep NLP Models: A Survey](https://aclanthology.org/2022.tacl-1.74)
- [Explainability for Large Language Models: A Survey](https://dl.acm.org/doi/10.1145/3639372)
- [Opening the Black Box of Large Language Models: Two Views on Holistic Interpretability](http://arxiv.org/abs/2402.10688)
- [Usable XAI: 10 Strategies Towards Exploiting Explainability in the LLM Era](http://arxiv.org/abs/2403.08946)
- [Mechanistic Interpretability for AI Safety -- A Review](http://arxiv.org/abs/2404.14082)
- [A Primer on the Inner Workings of Transformer-based Language Models](https://arxiv.org/abs/2405.00208)
- [🌟A Practical Review of Mechanistic Interpretability for Transformer-Based Language Models](http://arxiv.org/abs/2407.02646)
- [Internal Consistency and Self-Feedback in Large Language Models: A Survey](https://arxiv.org/abs/2407.14507)
- [The Quest for the Right Mediator: A History, Survey, and Theoretical Grounding of Causal Interpr](https://arxiv.org/abs/2408.01416)
- [Attention Heads of Large Language Models: A Survey](https://arxiv.org/abs/2409.03752) · [Code](https://github.com/IAAR-Shanghai/Awesome-Attention-Heads)
- [Large Language Model Alignment: A Survey](https://arxiv.org/abs//2309.15025)
- [AI Alignment: A Comprehensive Survey](https://arxiv.org/abs/2310.19852) · [Code](https://github.com/PKU-Alignment/AlignmentSurvey)
- [Patchscopes: A Unifying Framework for Inspecting Hidden Representations of Language Models](http://arxiv.org/abs/2401.06102)
- [LatentQA: Teaching LLMs to Decode Activations Into Natural Language](https://arxiv.org/abs/2412.08686)
- [Activation Oracles: Training and Evaluating LLMs as General-Purpose Activation Explainers](https://arxiv.org/abs/2512.15674)
- [Predictive Concept Decoders: Training Scalable End-to-End Interpretability Assistants](https://arxiv.org/abs/2512.15712)
- [🌟interpreting GPT: the logit lens](https://www.lesswrong.com/posts/AcKRB8wDpdaN6v6ru/interpreting-gpt-the-logit-lens)
- [🌟Analyzing Transformers in Embedding Space](https://aclanthology.org/2023.acl-long.893)
- [Eliciting Latent Predictions from Transformers with the Tuned Lens](https://arxiv.org/abs/2303.08112)
- [arxiv 2310](http://arxiv.org/abs/2310.07325)
- [Future Lens: Anticipating Subsequent Tokens from a Single Hidden State](https://aclanthology.org/2023.conll-1.37)
- [SelfIE: Self-Interpretation of Large Language Model Embeddings](https://arxiv.org/abs/2403.10949)
- [InversionView: A General-Purpose Method for Reading Information from Neural Activations](https://openreview.net/forum?id=P7MW0FahEq)
- [Enhancing Neural Network Transparency through Representation Analysis](https://arxiv.org/abs/2310.01405)
- [Analyzing And Editing Inner Mechanisms of Backdoored Language Models](http://arxiv.org/abs/2302.12461)
- [Finding Alignments Between Interpretable Causal Variables and Distributed Neural Representations](https://arxiv.org/abs/2303.02536)
- [Localizing Model Behavior with Path Patching](https://arxiv.org/abs/2304.05969)
- [Interpretability at Scale: Identifying Causal Mechanisms in Alpaca](https://proceedings.neurips.cc/paper_files/paper/2023/hash/f6a8b109d4d4fd64c75e94aaf85d9697-Abstract-Conference.html)
- [Towards Best Practices of Activation Patching in Language Models: Metrics and Methods](https://openreview.net/forum?id=Hf17y6u9BC)
- [Is This the Subspace You Are Looking for? An Interpretability Illusion for Subspace Activation P](https://openreview.net/forum?id=Ebt7JgMHv1)
- [CausalGym: Benchmarking causal interpretability methods on linguistic tasks](http://arxiv.org/abs/2402.12560)
- [🌟How to use and interpret activation patching](http://arxiv.org/abs/2404.15255)
- [Towards Automated Circuit Discovery for Mechanistic Interpretability](https://proceedings.neurips.cc/paper_files/paper/2023/hash/34e1dbe95d34d7ebaf99b9bcaeb5b2be-Abstract-Conference.html)
- [Neuron to Graph: Interpreting Language Model Neurons at Scale](https://arxiv.org/abs/2305.19911)
- [Discovering Variable Binding Circuitry with Desiderata](http://arxiv.org/abs/2307.03637)
- [Discovering Knowledge-Critical Subnetworks in Pretrained Language Models](https://openreview.net/forum?id=Mkdwvl3Y8L)
- [Attribution Patching Outperforms Automated Circuit Discovery](https://arxiv.org/abs/2310.10348)
- [Have Faith in Faithfulness: Going Beyond Circuit Overlap When Finding Model Mechanisms](http://arxiv.org/abs/2403.17806)
- [Sparse Feature Circuits: Discovering and Editing Interpretable Causal Graphs in Language Models](https://arxiv.org/abs/2403.19647)
- [Automatically Identifying Local and Global Circuits with Linear Computation Graphs](https://arxiv.org/abs/2405.13868)
- [Sparse Autoencoders Enable Scalable and Reliable Circuit Identification in Language Models](http://arxiv.org/abs/2405.12522)
- [Hypothesis Testing the Circuit Hypothesis in LLMs](https://openreview.net/forum?id=ibSNv9cldu)
- [Sparse Autoencoders Find Highly Interpretable Features in Language Models](https://openreview.net/forum?id=F76bwRSLeK)
- [Open Source Sparse Autoencoders for all Residual Stream Layers of GPT2-Small](https://www.alignmentforum.org/posts/f9EgfLSurAiqRJySD/open-source-sparse-autoencoders-for-all-residual-stream)
- [Attention SAEs Scale to GPT-2 Small](https://www.alignmentforum.org/posts/FSTRedtjuHa4Gfdbr/attention-saes-scale-to-gpt-2-small)
- [We Inspected Every Head In GPT-2 Small using SAEs So You Don’t Have To](https://www.alignmentforum.org/posts/xmegeW5mqiBsvoaim/we-inspected-every-head-in-gpt-2-small-using-saes-so-you-don)
- [Understanding SAE Features with the Logit Lens](https://www.alignmentforum.org/posts/qykrYY6rXXM7EEs8Q/understanding-sae-features-with-the-logit-lens)
- [Scaling Monosemanticity: Extracting Interpretable Features from Claude 3 Sonnet](https://transformer-circuits.pub/2024/scaling-monosemanticity/index.html)

<p align="center"><img src="../assets/readme/stage-5.webp" width="560" alt="积木楼盖到第 5 间房，共 7 间"></p>

[← 深度学习](4-deep-learning.md) · [全部章节](../README.md#chapters) · [云与工程化 →](6-cloud-mlops.md)
