# 开放文献库

这里的 PDF 都带有允许转载的许可，原样收录，未作修改。其他可以免费阅读的资料，用脚本从官方地址下载到本地。

## 已收录

| 文件 | 作者 / 机构 | 许可 | 来源 |
| --- | --- | --- | --- |
| [Foundations of Large Language Models](foundations-of-llms.pdf) | 肖桐、朱靖波 | CC BY-NC 4.0 | [arXiv:2501.09223](https://arxiv.org/abs/2501.09223) |
| [Chain-of-Thought Prompting](chain-of-thought-2022.pdf) | Wei 等 | CC BY 4.0 | [arXiv:2201.11903](https://arxiv.org/abs/2201.11903) |
| [ReAct](react-2022.pdf) | Yao 等 | CC BY 4.0 | [arXiv:2210.03629](https://arxiv.org/abs/2210.03629) |
| [Direct Preference Optimization](dpo-2023.pdf) | Rafailov 等 | CC BY 4.0 | [arXiv:2305.18290](https://arxiv.org/abs/2305.18290) |
| [vLLM / PagedAttention](vllm-pagedattention-2023.pdf) | Kwon 等 | CC BY 4.0 | [arXiv:2309.06180](https://arxiv.org/abs/2309.06180) |
| [SWE-bench](swe-bench-2023.pdf) | Jimenez 等 | CC BY 4.0 | [arXiv:2310.06770](https://arxiv.org/abs/2310.06770) |
| [GLM-5](glm-5-2026.pdf) | GLM-5 Team | CC BY 4.0 | [arXiv:2602.15763](https://arxiv.org/abs/2602.15763) |
| [The NIST Definition of Cloud Computing](nist-sp-800-145-cloud-definition.pdf) | NIST | 美国政府作品 | [SP 800-145](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf) |
| [AI Risk Management Framework 1.0](nist-ai-100-1-risk-management-framework.pdf) | NIST | 美国政府作品 | [AI 100-1](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf) |
| [Generative AI Profile](nist-ai-600-1-generative-ai-profile.pdf) | NIST | 美国政府作品 | [AI 600-1](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf) |

## 一键下载其余资料

OpenAI 白皮书、Transformer 与 GPT 系列论文、DeepSeek 与 Qwen 报告、经典教材等 33 份 PDF 可以免费阅读，但大多不允许在这里转载。脚本会直接从官方地址下载，只需要 Python 3：

```bash
python library/fetch.py              # 全部下载
python library/fetch.py llm agents   # 只下载这些主题
python library/fetch.py --list       # 查看清单
```

主题有 `math`、`ml`、`dl`、`llm`、`agents`、`cloud`、`research`。文件保存在 `library/downloads/`，不会被 Git 提交。

## 想补充一份？

- 许可允许转载（CC BY、CC BY-SA、公有领域等）：把 PDF 放进本目录，并在上表写明许可和来源。
- 只允许免费阅读：在 [`sources.json`](sources.json) 里加一条官方地址。
