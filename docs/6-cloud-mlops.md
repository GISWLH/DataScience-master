<img src="../assets/readme/banner-6.webp" width="100%" alt="第 6 章 云与工程化：把模型送上线，积木搭成的房间">

# 6 · 云与工程化

**Cloud & MLOps** · 学完这一章：把模型送上线

云计算、分布式系统、MLOps，以及训练和部署大模型的工程知识。

[← 大模型与智能体](5-llm-agents.md) · [全部章节](../README.md#chapters) · [研究前沿 →](7-research.md)

<details>
<summary>本章目录</summary>

- [从这里开始](#从这里开始)
- [云计算](#云计算)
  - [分布式系统经典论文](#分布式系统经典论文)
- [云原生与运维](#云原生与运维)
- [机器学习工程](#机器学习工程)
- [训练与推理大模型](#训练与推理大模型)
- [地理空间云平台](#地理空间云平台)
- [工程架构与推理加速专题](#工程架构与推理加速专题)
  - [分布式训练与并行架构](#分布式训练与并行架构)
  - [大模型推理引擎与服务化](#大模型推理引擎与服务化)
  - [模型量化、压缩与端侧部署](#模型量化压缩与端侧部署)
  - [GPU 算子编程与硬件系统（CUDA / Triton）](#gpu-算子编程与硬件系统cuda--triton)
  - [MLOps、数据湖仓与向量数据库](#mlops数据湖仓与向量数据库)

</details>

## 从这里开始

1. [The NIST Definition of Cloud Computing](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf)（[PDF](../library/nist-sp-800-145-cloud-definition.pdf)）：几页纸讲清 IaaS、PaaS、SaaS，几乎所有云计算教材都引用它。
2. [Hidden Technical Debt in Machine Learning Systems](https://papers.nips.cc/paper/5656-hidden-technical-debt-in-machine-learning-systems)：为什么模型代码只占机器学习系统的一小块。
3. [Made With ML](https://madewithml.com/)：把一个模型从 Notebook 带到生产环境的完整过程。

## 云计算

| 资源 | 机构 / 作者 | 适合什么时候读 |
| --- | --- | --- |
| [Above the Clouds: A Berkeley View of Cloud Computing](https://www2.eecs.berkeley.edu/Pubs/TechRpts/2009/EECS-2009-28.html) | 加州大学伯克利分校，2009 | 了解云计算为什么会出现 |
| [Cloud Programming Simplified](https://arxiv.org/abs/1902.03383) | 加州大学伯克利分校，2019 | 上一篇的续作，讲 Serverless |
| [From Cloud Computing to Sky Computing](https://sigops.org/s/conferences/hotos/2021/papers/hotos21-s02-stoica.pdf)（PDF） | Stoica & Shenker，2021 | 多云之后会是什么 |
| [The Datacenter as a Computer](https://doi.org/10.1007/978-3-031-01761-2) | Barroso, Hölzle & Ranganathan | 把整座数据中心当成一台计算机来设计 |
| [Overview of Amazon Web Services](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/introduction.html) | AWS | 快速认识各类云服务 |
| [Google Cloud Well-Architected Framework](https://docs.cloud.google.com/architecture/framework) | Google Cloud | 设计可靠、安全、省钱的系统 |
| [Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/) | Microsoft | 查参考架构 |
| [Synopsis and Recommendations (SP 800-146)](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-146.pdf)（PDF） | NIST | 各种云模式的取舍 |

### 分布式系统经典论文

| 论文 | 机构 | 带来了什么 |
| --- | --- | --- |
| [MapReduce](https://research.google/pubs/mapreduce-simplified-data-processing-on-large-clusters/) | Google | 大规模数据处理的编程模型 |
| [Dynamo](https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf)（PDF） | Amazon | 高可用键值存储 |
| [Borg](https://research.google/pubs/large-scale-cluster-management-at-google-with-borg/) | Google | 集群调度，Kubernetes 的前身 |

## 云原生与运维

| 资源 | 机构 | 适合什么时候读 |
| --- | --- | --- |
| [Docker 入门](https://docs.docker.com/get-started/) | Docker | 第一次把环境打包 |
| [Kubernetes 中文文档](https://kubernetes.io/zh-cn/docs/home/) | CNCF | 需要管理很多容器 |
| [Google SRE 系列图书](https://sre.google/books/) | Google | 三本书都可在线免费读 |
| [Cloud Native AI Whitepaper](https://www.cncf.io/reports/cloud-native-artificial-intelligence-whitepaper/) | CNCF | 云原生技术怎样支撑 AI |

## 机器学习工程

| 资源 | 机构 / 作者 | 适合什么时候读 |
| --- | --- | --- |
| [Practitioners Guide to MLOps](https://services.google.com/fh/files/misc/practitioners_guide_to_mlops_whitepaper.pdf)（PDF） | Google Cloud | MLOps 白皮书，梳理完整流程 |
| [MLOps: Continuous delivery and automation pipelines](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning) | Google Cloud | 判断团队处在哪个成熟度 |
| [Machine Learning Lens](https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/machine-learning-lens.html) | AWS | 对照检查机器学习架构 |
| [Machine Learning Systems](https://mlsysbook.ai/) | 哈佛大学 | 从算法到硬件的开源教材 |
| [MLOps Zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp) | DataTalksClub | 跟着免费课程做一个项目 |

## 训练与推理大模型

| 资源 | 作者 | 适合什么时候读 |
| --- | --- | --- |
| [Machine Learning Engineering Open Book](https://github.com/stas00/ml-engineering) | Stas Bekman | 训练大模型踩坑时查 |
| [How to Scale Your Model](https://jax-ml.github.io/scaling-book/) | Google DeepMind | 估算显存、通信与吞吐 |
| [The Ultra-Scale Playbook](https://huggingface.co/spaces/nanotron/ultrascale-playbook) | Hugging Face | 在 GPU 集群上训练模型 |

## 地理空间云平台

| 资源 | 机构 | 适合什么时候读 |
| --- | --- | --- |
| [Google Earth Engine 论文](https://doi.org/10.1016/j.rse.2017.06.031) | Google，2017 | 了解行星尺度遥感分析的设计 |
| [Planetary Computer](https://planetarycomputer.microsoft.com/) | Microsoft | 按需读取开放的对地观测数据 |
| [Pangeo](https://pangeo.io/) | 社区 | 用开源工具在云上分析大规模地学数据 |

## 工程架构与推理加速专题

### 分布式训练与并行架构
- [DeepSpeed](https://github.com/microsoft/DeepSpeed)：ZeRO-1/2/3 与大规模分布式训练引擎
- [Megatron-LM](https://github.com/NVIDIA/Megatron-LM)：NVIDIA 张量/流水线/上下文并行参考实现
- [TorchTitan](https://github.com/pytorch/torchtitan)：PyTorch 原生大规模预训练与 FSDP2 参考
- [Ray](https://www.ray.io/)：分布式计算、数据与 RL 调度底座
- [Hugging Face Accelerate](https://huggingface.co/docs/accelerate/)：一行代码切换单卡/多卡/FSDP/DeepSpeed
- [NCCL 官方文档](https://docs.nvidia.com/deeplearning/nccl/)：GPU 集合通信原语与调优
- [ZeRO (arXiv:1910.02054)](https://arxiv.org/abs/1910.02054)：内存优化的数据并行基石
- [Meta Lingua](https://github.com/facebookresearch/lingua)
- [Litgpt](https://github.com/Lightning-AI/litgpt)
- [nanotron](https://github.com/huggingface/nanotron)
- [Megatron-DeepSpeed](https://github.com/microsoft/Megatron-DeepSpeed)
- [torchtune](https://github.com/pytorch/torchtune)
- [ROLL](https://github.com/alibaba/ROLL)
- [veRL](https://github.com/volcengine/verl)
- [NeMo Framework](https://github.com/NVIDIA/NeMo)
- [Colossal-AI](https://github.com/hpcaitech/ColossalAI)
- [BMTrain](https://github.com/OpenBMB/BMTrain)
- [Mesh Tensorflow](https://github.com/tensorflow/mesh)
- [maxtext](https://github.com/AI-Hypercomputer/maxtext)
- [GPT-NeoX](https://github.com/EleutherAI/gpt-neox)
- [Transformer Engine](https://github.com/NVIDIA/TransformerEngine)
- [OpenRLHF](https://github.com/OpenRLHF/OpenRLHF)
- [TRL](https://huggingface.co/docs/trl/en/index)
- [unslothai](https://github.com/unslothai/unsloth)
- [Axolotl](https://github.com/axolotl-ai-cloud/axolotl)

### 大模型推理引擎与服务化
- [vLLM](https://docs.vllm.ai/)：PagedAttention 高吞吐标准推理引擎
- [SGLang (arXiv:2312.07104)](https://arxiv.org/abs/2312.07104)：RadixAttention 前缀复用与结构化输出加速
- [TensorRT-LLM](https://github.com/NVIDIA/TensorRT-LLM)：NVIDIA 极致优化 GPU 推理库
- [LMDeploy](https://github.com/InternLM/lmdeploy)：TurboMind 高效部署与量化套件
- [llama.cpp](https://github.com/ggerganov/llama.cpp)：GGUF 本地跨平台 C/C++ 推理
- [Ollama](https://ollama.com/)：一键拉取运行本地开源大模型
- [Apple MLX](https://github.com/ml-explore/mlx)：Apple Silicon 统一内存机器学习框架
- [DistServe (arXiv:2406.03838)](https://arxiv.org/abs/2406.03838)：Prefill 与 Decode 分离调度
- [Mooncake (arXiv:2407.00079)](https://arxiv.org/abs/2407.00079)：以 KV Cache 为中心的分离式架构
- [Medusa (arXiv:2401.10774)](https://arxiv.org/abs/2401.10774)：多解码头投机解码加速
- [EAGLE (arXiv:2401.15077)](https://arxiv.org/abs/2401.15077)：特征级自回归投机采样
- [llm-inference-solutions](https://github.com/mani-kantap/llm-inference-solutions)
- [SGLang](https://github.com/sgl-project/sglang)
- [vLLM](https://github.com/vllm-project/vllm)
- [ollama](https://github.com/ollama/ollama)
- [TGI](https://huggingface.co/docs/text-generation-inference/en/index)
- [FasterTransformer](https://github.com/NVIDIA/FasterTransformer)
- [MInference](https://github.com/microsoft/MInference)
- [exllama](https://github.com/turboderp/exllama)
- [FastChat](https://github.com/lm-sys/FastChat)
- [mistral.rs](https://github.com/EricLBuehler/mistral.rs)
- [SkyPilot](https://github.com/skypilot-org/skypilot)
- [Haystack](https://haystack.deepset.ai)
- [OpenLLM](https://github.com/bentoml/OpenLLM)
- [BentoML](https://bentoml.com)
- [DeepSpeed-Mii](https://github.com/microsoft/DeepSpeed-MII)
- [Text-Embeddings-Inference](https://github.com/huggingface/text-embeddings-inference)
- [Infinity](https://github.com/michaelfeil/infinity)
- [Liger-Kernel](https://github.com/linkedin/Liger-Kernel)
- [prima.cpp](https://github.com/Lizonghang/prima.cpp)
- [deploy-llms-with-ansible](https://github.com/xamey/deploy-llms-with-ansible)
- [(https://github.com/FMInference/DejaVu) () :star: Deja Vu: Contextual Sparsity for Efficient LLM](https://github.com/FMInference/DejaVu)
- [(https://github.com/flexflow/FlexFlow/tree/inference) :star: SpecInfer: Accelerating Generative ](https://github.com/flexflow/FlexFlow/tree/inference)
- [(https://github.com/mit-han-lab/streaming-llm) :star: Efficient Streaming Language Models with A](https://github.com/mit-han-lab/streaming-llm)
- [(https://github.com/SafeAILab/EAGLE):star: EAGLE: Lossless Acceleration of LLM Decoding by Featu](https://github.com/SafeAILab/EAGLE)
- [(https://github.com/FasterDecoding/Medusa) :star: Medusa: Simple LLM Inference Acceleration Fram](https://github.com/FasterDecoding/Medusa)
- [Speculative Decoding with CTC-based Draft Model for LLM Inference Acceleration (https://arxiv.or](https://arxiv.org/abs/2412.00061)
- [PLD+: Accelerating LLM inference by leveraging Language Model Artifacts (https://arxiv.org/abs/2](https://arxiv.org/abs/2412.01447)
- [() FastDraft: How to Train Your Draft (https://arxiv.org/abs/2411.11055) Ofir Zafrir, Igor Margu](https://arxiv.org/abs/2411.11055)
- [(https://github.com/David-Li0406/SMoA) SMoA: Improving Multi-agent Large Language Models with Sp](https://github.com/David-Li0406/SMoA)
- [The N-Grammys: Accelerating Autoregressive Inference with Learning-Free Batched Speculation (htt](https://arxiv.org/abs/2411.03786)
- [Accelerated AI Inference via Dynamic Execution Methods (https://arxiv.org/abs/2411.00853) Haim B](https://arxiv.org/abs/2411.00853)
- [SuffixDecoding: A Model-Free Approach to Speeding Up Large Language Model Inference (https://arx](https://arxiv.org/abs/2411.04975)
- [Dynamic Strategy Planning for Efficient Question Answering with Large Language Models (https://a](https://arxiv.org/abs/2410.23511)
- [(https://github.com/Infini-AI-Lab/MagicPIG) MagicPIG: LSH Sampling for Efficient LLM Generation ](https://github.com/Infini-AI-Lab/MagicPIG)
- [Faster Language Models with Better Multi-Token Prediction Using Tensor Decomposition (https://ar](https://arxiv.org/abs/2410.17765)
- [Efficient Inference for Augmented Large Language Models (https://arxiv.org/abs/2410.18248) Rana ](https://arxiv.org/abs/2410.18248)
- [(https://github.com/MatteoNulli/Vocabulary_pruning) Dynamic Vocabulary Pruning in Early-Exit LLM](https://github.com/MatteoNulli/Vocabulary_pruning)
- [(https://github.com/wangqinsi1/CoreInfer) CoreInfer: Accelerating Large Language Model Inference](https://github.com/wangqinsi1/CoreInfer)
- [(https://github.com/mit-han-lab/duo-attention) DuoAttention: Efficient Long-Context LLM Inferenc](https://github.com/mit-han-lab/duo-attention)
- [DySpec: Faster Speculative Decoding with Dynamic Token Tree Structure (https://arxiv.org/abs/241](https://arxiv.org/abs/2410.11744)
- [QSpec: Speculative Decoding with Complementary Quantization Schemes (https://arxiv.org/abs/2410.](https://arxiv.org/abs/2410.11305)
- [TidalDecode: Fast and Accurate LLM Decoding with Position Persistent Sparse Attention (https://a](https://arxiv.org/abs/2410.05076)
- [ParallelSpec: Parallel Drafter for Efficient Speculative Decoding (https://arxiv.org/abs/2410.05](https://arxiv.org/abs/2410.05589)
- [(https://github.com/hemingkx/SWIFT) SWIFT: On-the-Fly Self-Speculative Decoding for LLM Inferenc](https://github.com/hemingkx/SWIFT)
- [(https://github.com/MooreThreads/TurboRAG) TurboRAG: Accelerating Retrieval-Augmented Generation](https://github.com/MooreThreads/TurboRAG)
- [A Little Goes a Long Way: Efficient Long Context Training and Inference with Partial Contexts (h](https://arxiv.org/abs/2410.01485)
- [() Cache-Craft: Managing Chunk-Caches for Efficient Retrieval-Augmented Generation (https://www.](https://www.arxiv.org/pdf/2502.15734)
- [Mamba Drafters for Speculative Decoding (https://arxiv.org/abs/2506.01206) Daewon Choi, Seunghyu](https://arxiv.org/abs/2506.01206)
- [Accelerated Test-Time Scaling with Model-Free Speculative Sampling (https://arxiv.org/abs/2506.0](https://arxiv.org/abs/2506.04708)
- [:star: Model Tells You What to Discard: Adaptive KV Cache Compression for LLMs (https://arxiv.or](https://arxiv.org/abs/2310.01801)
- [ClusterKV: Manipulating LLM KV Cache in Semantic Space for Recallable Compression (https://arxiv](https://arxiv.org/abs/2412.03213)
- [Unifying KV Cache Compression for Large Language Models with LeanKV (https://arxiv.org/abs/2412.](https://arxiv.org/abs/2412.03131)
- [Compressing KV Cache for Long-Context LLM Inference with Inter-Layer Attention Similarity (https](https://arxiv.org/abs/2412.02252)
- [MiniKV: Pushing the Limits of LLM Inference via 2-Bit Layer-Discriminative KV Cache (https://arx](https://arxiv.org/abs/2411.18077)
- [TokenSelect: Efficient Long-Context Inference and Length Extrapolation for LLMs via Dynamic Toke](https://arxiv.org/abs/2411.02886)
- [(https://github.com/FYYFU/HeadKV) Not All Heads Matter: A Head-Level KV Cache Compression Method](https://github.com/FYYFU/HeadKV)
- [(https://github.com/JunqiZhao888/buzz-llm) BUZZ: Beehive-structured Sparse KV Cache with Segment](https://github.com/JunqiZhao888/buzz-llm)
- [(https://github.com/whyNLP/LCKV) A Systematic Study of Cross-Layer KV Sharing for Efficient LLM ](https://github.com/whyNLP/LCKV)
- [Lossless KV Cache Compression to 2% (https://arxiv.org/abs/2410.15252) Zhen Yang, J.N.Han, Kan W](https://arxiv.org/abs/2410.15252)
- [MatryoshkaKV: Adaptive KV Compression via Trainable Orthogonal Projection (https://arxiv.org/abs](https://arxiv.org/abs/2410.14731)

### 模型量化、压缩与端侧部署
- [GPTQ (arXiv:2210.17323)](https://arxiv.org/abs/2210.17323)：二阶近似的 4-bit 训练后量化
- [AWQ (arXiv:2306.00978)](https://arxiv.org/abs/2306.00978)：激活感知的显著权重量化
- [BitNet b1.58 (arXiv:2402.17764)](https://arxiv.org/abs/2402.17764)：原生 1.58-bit 三值大模型
- [QuaRot (arXiv:2404.00456)](https://arxiv.org/abs/2404.00456)：旋转消除离群值的全 INT4 量化
- [SpinQuant (arXiv:2406.07592)](https://arxiv.org/abs/2406.07592)：可学习旋转矩阵提升低比特量化
- [ONNX Runtime](https://onnxruntime.ai/)：跨硬件统一推理运行时
- [ExecuTorch](https://pytorch.org/executorch/)：PyTorch 官方移动端与边缘部署方案
- [MLC-LLM](https://llm.mlc.ai/)：通用编译器驱动的端侧 LLM 部署
- [(https://github.com/IST-DASLab/sparsegpt) () () :star: SparseGPT: Massive Language Models Can Be](https://github.com/IST-DASLab/sparsegpt)
- [(https://github.com/horseee/LLM-Pruner) () () :star: LLM-Pruner: On the Structural Pruning of La](https://github.com/horseee/LLM-Pruner)
- [(https://github.com/locuslab/wanda) () () :star: A Simple and Effective Pruning Approach for Lar](https://github.com/locuslab/wanda)
- [(https://github.com/princeton-nlp/LLM-Shearing) () () :star: Sheared LLaMA: Accelerating Languag](https://github.com/princeton-nlp/LLM-Shearing)
- [(https://github.com/NVlabs/MaskLLM) () () :star: MaskLLM: Learnable Semi-Structured Sparsity for](https://github.com/NVlabs/MaskLLM)
- [(https://github.com/IntelLabs/Hardware-Aware-Automated-Machine-Learning/tree/main/Mamba-Shedder)](https://github.com/IntelLabs/Hardware-Aware-Automated-Machine-Learning/tree/main/Mamba-Shedder)
- [(https://github.com/IntelLabs/Hardware-Aware-Automated-Machine-Learning/tree/main/MultiPruner) (](https://github.com/IntelLabs/Hardware-Aware-Automated-Machine-Learning/tree/main/MultiPruner)
- [HashAttention: Semantic Sparsity for Faster Inference (https://arxiv.org/abs/2412.14468) Aditya ](https://arxiv.org/abs/2412.14468)
- [Adaptive Pruning for Large Language Models with Structural Importance Awareness (https://arxiv.o](https://arxiv.org/abs/2412.15127)
- [SlimGPT: Layer-wise Structured Pruning for Large Language Models (https://arxiv.org/abs/2412.181](https://arxiv.org/abs/2412.18110)
- [Less is More: Towards Green Code Large Language Models via Unified Structural Pruning (https://a](https://arxiv.org/abs/2412.15921)
- [Efficient LLM Inference using Dynamic Input Pruning and Cache-Aware Masking (https://arxiv.org/a](https://arxiv.org/abs/2412.01380)
- [Puzzle: Distillation-Based NAS for Inference-Optimized LLMs (https://arxiv.org/abs/2411.19146) A](https://arxiv.org/abs/2411.19146)
- [(https://github.com/yaolu-zjut/Navigation-LLM-layer-pruning) Reassessing Layer Pruning in LLMs: ](https://github.com/yaolu-zjut/Navigation-LLM-layer-pruning)
- [Layer Importance and Hallucination Analysis in Large Language Models via Enhanced Activation Var](https://arxiv.org/abs/2411.10069)
- [(https://github.com/GATECH-EIC/AmoebaLLM) () AmoebaLLM: Constructing Any-Shape Large Language Mo](https://github.com/GATECH-EIC/AmoebaLLM)
- [Scaling Law for Post-training after Model Pruning (https://arxiv.org/abs/2411.10272) Xiaodong Ch](https://arxiv.org/abs/2411.10272)
- [(https://github.com/hexuandeng/DRPruning) DRPruning: Efficient Large Language Model Pruning thro](https://github.com/hexuandeng/DRPruning)
- [(https://github.com/thunlp/SparsingLaw) Sparsing Law: Towards Large Language Models with Greater](https://github.com/thunlp/SparsingLaw)
- [AVSS: Layer Importance Evaluation in Large Language Models via Activation Variance-Sparsity Anal](https://arxiv.org/abs/2411.02117)
- [Tailored-LLaMA: Optimizing Few-Shot Learning in Pruned LLaMA Models with Task-Specific Prompts (](https://arxiv.org/abs/2410.19185)
- [(https://github.com/AboveParadise/LLMCBench) LLMCBench: Benchmarking Large Language Model Compre](https://github.com/AboveParadise/LLMCBench)
- [Beyond 2:4: exploring V:N:M sparsity for efficient transformer inference on GPUs (https://arxiv.](https://arxiv.org/abs/2410.16135)
- [(https://github.com/IST-DASLab/EvoPress) EvoPress: Towards Optimal Dynamic Model Compression via](https://github.com/IST-DASLab/EvoPress)
- [FedSpaLLM: Federated Pruning of Large Language Models (https://arxiv.org/abs/2410.14852) Guangji](https://arxiv.org/abs/2410.14852)
- [(https://github.com/piuzha/APT) Pruning Foundation Models for High Accuracy without Retraining (](https://github.com/piuzha/APT)
- [Self-calibration for Language Model Quantization and Pruning (https://arxiv.org/abs/2410.17170) ](https://arxiv.org/abs/2410.17170)
- [Beware of Calibration Data for Pruning Large Language Models (https://arxiv.org/abs/2410.17711) ](https://arxiv.org/abs/2410.17711)
- [(https://github.com/haiquanlu/AlphaPruning) () AlphaPruning: Using Heavy-Tailed Self Regularizat](https://github.com/haiquanlu/AlphaPruning)
- [Beyond Linear Approximations: A Novel Pruning Approach for Attention Matrix (https://arxiv.org/a](https://arxiv.org/abs/2410.11261)
- [(https://github.com/ZhengaoLi/DISP-LLM-Dimension-Independent-Structural-Pruning) () DISP-LLM: Di](https://github.com/ZhengaoLi/DISP-LLM-Dimension-Independent-Structural-Pruning)
- [() Self-Data Distillation for Recovering Quality in Pruned Large Language Models (https://arxiv.](https://arxiv.org/abs/2410.09982)
- [LLM-Rank: A Graph Theoretical Approach to Pruning Large Language Models (https://arxiv.org/abs/2](https://arxiv.org/abs/2410.13299)
- [(https://github.com/abx393/llm-pruning-calibration-data) () Is C4 Dataset Optimal for Pruning? A](https://github.com/abx393/llm-pruning-calibration-data)
- [Mitigating Copy Bias in In-Context Learning through Neuron Pruning (https://arxiv.org/abs/2410.0](https://arxiv.org/abs/2410.01288)
- [(https://github.com/IntelLabs/Hardware-Aware-Automated-Machine-Learning/tree/main/SQFT) () () ()](https://github.com/IntelLabs/Hardware-Aware-Automated-Machine-Learning/tree/main/SQFT)
- [(https://github.com/PiotrNawrot/sparse-frontier) The Sparse Frontier: Sparse Attention Trade-off](https://github.com/PiotrNawrot/sparse-frontier)
- [(https://github.com/woominsong/Simba) () Sparsified State-Space Models are Efficient Highway Net](https://github.com/woominsong/Simba)
- [(https://github.com/IST-DASLab/gptq) () :star: GPTQ: Accurate Post-Training Quantization for Gen](https://github.com/IST-DASLab/gptq)
- [(https://github.com/mit-han-lab/smoothquant) () :star: SmoothQuant: Accurate and Efficient Post-](https://github.com/mit-han-lab/smoothquant)

### GPU 算子编程与硬件系统（CUDA / Triton）
- [OpenAI Triton 官方教程](https://triton-lang.org/main/getting-started/tutorials/)：用 Python 写出接近手写 CUDA 性能的算子
- [GPU-Puzzles (Sasha Rush)](https://github.com/srush/GPU-Puzzles)：互动解题学透 GPU 并行编程
- [CUDA MODE Lectures](https://github.com/cuda-mode/lectures)：顶级社区 GPU/CUDA/算子工程公开课
- [FlashInfer](https://github.com/flashinfer-ai/flashinfer)：面向 LLM 服务的可定制注意力内核库
- [CUTLASS](https://github.com/NVIDIA/cutlass)：NVIDIA 高性能矩阵乘模板库
- [PyTorch Profiler 教程](https://pytorch.org/tutorials/recipes/recipes/profiler_recipe.html)：定位 GPU/CPU 瓶颈
- [Programming Massively Parallel Processors: A Hands-on Approach](https://a.co/d/2S2fVzt)
- [Mark Saroufim](https://twitter.com/marksaroufim)
- [Andreas Koepf](https://twitter.com/neurosp1ke)
- [Jeremy Howard](https://twitter.com/jeremyphoward)
- [Colab version](https://colab.research.google.com/drive/180uk6frvMBeT4tywhhYXmz3PJaCIA_uk?usp=sharing)
- [Thomas Viehmann](https://lernapparat.de)
- [Jane Xu](https://github.com/janeyx99)
- [Charles Hernandez](https://github.com/HDCharles)
- [Mark Saroufim](https://github.com/msaroufim)
- [Oscar Amoros Huguet](https://github.com/morousg)
- [Jesse Cai](https://github.com/jcaip)
- [Umer Adil](https://twitter.com/UmerHAdil)
- [Eric Auld](https://github.com/ericauld)
- [Dan Johnson](https://physbam.stanford.edu/~dansj)
- [Kapil Sharma](https://www.kapilsharma.dev)
- [Devavret Makkar](https://github.com/devavret)
- [Izzat El Haj](https://ielhajj.github.io)
- [Cade Daniel](https://x.com/cdnamz)
- [Austin Huang](https://x.com/austinvhuang)
- [Byron Hsu](https://x.com/hsu_byron)
- [RMSNorm: Verifying Correctness and Performance](https://colab.research.google.com/drive/1CQYhul7MVG5F0gmqTBbx1O1HgolPgF0M?usp=sharing)
- [FusedLinearCrossEntropy: Verifying Memory Reduction](https://colab.research.google.com/drive/1Z2QtvaIiLm5MWOs7X6ZPS1MN3hcIJFbj?usp=sharing)
- [Convergence Comparison: Triton Kernel Patched vs. Original Model Layer-by-Layer](https://colab.research.google.com/drive/1e52FH0BcE739GZaVp-3_Dv7mc4jF1aif?usp=sharing)
- [Contiguity is the hidden killer](https://colab.research.google.com/drive/1llnAdo0hc9FpxYRRnjih0l066NCp7Ylu?usp=sharing)
- [Address int32 overflow](https://colab.research.google.com/drive/1WgaU_cmaxVzx8PcdKB5P9yHB6_WyGd4T?usp=sharing)
- [Thien Tran](https://github.com/gau-nernst)
- [Daniel Han](https://x.com/danielhanchen)
- [Wang Lei](https://github.com/LeiWang1999)

### MLOps、数据湖仓与向量数据库
- [MLflow](https://mlflow.org/)：开源实验追踪、模型注册与评估
- [Weights & Biases](https://wandb.ai/)：训练监控、超参搜索与协作平台
- [DVC](https://dvc.org/)：像 Git 一样管理数据与模型版本
- [BentoML](https://www.bentoml.com/)：Python AI 模型打包与服务编排
- [Feast](https://feast.dev/)：开源机器学习特征存储
- [Apache Iceberg](https://iceberg.apache.org/)：开放表格式数据湖仓
- [LanceDB](https://lancedb.com/)：多模态嵌入式列式向量数据库
- [FAISS](https://github.com/facebookresearch/faiss)：Meta 高性能近似最近邻向量检索库
- [Qdrant](https://qdrant.tech/)：Rust 编写的高性能向量搜索引擎
- [Milvus](https://milvus.io/)：云原生分布式向量数据库
- [pgvector](https://github.com/pgvector/pgvector)：PostgreSQL 原生向量检索扩展
- [Langfuse](https://langfuse.com/)：开源 LLM 可观测性、追踪与 Prompt 管理
- [Arize Phoenix](https://phoenix.arize.com/)：基于 OpenTelemetry 的 AI 追踪与评估
- [Promptfoo](https://www.promptfoo.dev/)：CI/CD 中的 Prompt 与 Agent 红队测试
- [Designing Machine Learning Systems (Chip Huyen)](https://github.com/chiphuyen/dmls-book)：生产级 ML 系统设计配套资源
- [“Machine Learning Engineering” by Andriy Burkov, 2020](http://www.mlebook.com/wiki/doku.php?id=start)
- ["ML Ops: Operationalizing Data Science" by David Sweenor, Steven Hillion, Dan Rope, Dev Kannabir](https://learning.oreilly.com/library/view/ml-ops-operationalizing/9781492074663)
- ["Building Machine Learning Powered Applications" by Emmanuel Ameisen](https://learning.oreilly.com/library/view/building-machine-learning/9781492045106)
- ["Building Machine Learning Pipelines" by Hannes Hapke, Catherine Nelson, 2020, O’Reilly](https://learning.oreilly.com/library/view/building-machine-learning/9781492053187)
- ["Managing Data Science" by Kirill Dubovikov](https://www.packtpub.com/eu/data/managing-data-science)
- ["Evaluating Machine Learning Models" by Alice Zheng](https://learning.oreilly.com/library/view/evaluating-machine-learning/9781492048756)
- [Agile AI. 2020. By Carlo Appugliese, Paco Nathan, William S. Roberts. O'Reilly Media, Inc.](https://learning.oreilly.com/library/view/agile-ai/9781492074984)
- ["Machine Learning Logistics". 2017. By T. Dunning et al. O'Reilly Media Inc.](https://mapr.com/ebook/machine-learning-logistics)
- ["Machine Learning Design Patterns" by Valliappa Lakshmanan, Sara Robinson, Michael Munn. O'Reill](https://learning.oreilly.com/library/view/machine-learning-design/9781098115777)
- ["Serving Machine Learning Models: A Guide to Architecture, Stream Processing Engines, and Framew](https://www.lightbend.com/ebooks/machine-learning-guide-architecture-stream-processing-frameworks-oreilly)
- ["Kubeflow for Machine Learning" by Holden Karau, Trevor Grant, Ilan Filonenko, Richard Liu, Bori](https://learning.oreilly.com/library/view/kubeflow-for-machine/9781492050117)
- ["Clean Machine Learning Code" by Moussa Taifi. Leanpub. 2020](https://leanpub.com/cleanmachinelearningcode)
- [E-Book "Practical MLOps. How to Get Ready for Production Models"](https://valohai.com/mlops-ebook)
- ["Introducing MLOps" by Mark Treveil, et al. O'Reilly Media, Inc. 2020](https://learning.oreilly.com/library/view/introducing-mlops/9781492083283)
- ["Machine Learning for Data Streams with Practical Examples in MOA", Bifet, Albert and Gavalda, R](https://moa.cms.waikato.ac.nz/book)
- ["Machine Learning Product Manual" by Laszlo Sragner, Chris Kelly](https://machinelearningproductmanual.com)
- ["Data Science Bootstrap Notes" by Eric J. Ma](https://ericmjl.github.io/data-science-bootstrap-notes)
- ["Data Teams" by Jesse Anderson, 2020](https://www.datateams.io)
- ["Data Science on AWS" by Chris Fregly, Antje Barth, 2021](https://learning.oreilly.com/library/view/data-science-on/9781492079385)
- [“Engineering MLOps” by Emmanuel Raj, 2021](https://www.packtpub.com/product/engineering-mlops/9781800562882)
- [Machine Learning Engineering in Action](https://www.manning.com/books/machine-learning-engineering-in-action)
- [Practical MLOps](https://learning.oreilly.com/library/view/practical-mlops/9781098103002)
- ["Effective Data Science Infrastructure" by Ville Tuulos, 2021](https://www.manning.com/books/effective-data-science-infrastructure)
- [AI and Machine Learning for On-Device Development, 2021, By Laurence Moroney. O'Reilly](https://learning.oreilly.com/library/view/ai-and-machine/9781098101732)
- [Designing Machine Learning Systems ,2022 by Chip Huyen , O'Reilly](https://www.oreilly.com/library/view/designing-machine-learning/9781098107956)
- [Reliable Machine Learning. 2022. By Cathy Chen, Niall Richard Murphy, Kranti Parisa, D. Sculley,](https://learning.oreilly.com/library/view/reliable-machine-learning/9781098106218)
- [Implementing MLOps in the Enterprise. 2023. By Yaron Haviv, Noah Gift. O'Reilly](https://www.oreilly.com/library/view/implementing-mlops-in/9781098136574)
- [Feature Stores for Machine Learning Medium Blog](https://medium.com/data-for-ai)
- [MLOps with a Feature Store](https://www.logicalclocks.com/blog/mlops-with-a-feature-store)
- [Feature Stores for ML](http://featurestore.org)
- [Hopsworks: Data-Intensive AI with a Feature Store](https://github.com/logicalclocks/hopsworks)
- [Feast: An open-source Feature Store for Machine Learning](https://github.com/feast-dev/feast)
- [What is a Feature Store?](https://www.tecton.ai/blog/what-is-a-feature-store)
- [ML Feature Stores: A Casual Tour](https://medium.com/@farmi/ml-feature-stores-a-casual-tour-fc45a25b446a)
- [Comprehensive List of Feature Store Architectures for Data Scientists and Big Data Professionals](https://hackernoon.com/the-essential-architectures-for-every-data-scientist-and-big-data-engineer-f21u3e5c)
- [ML Engineer Guide: Feature Store vs Data Warehouse (vendor blog)](https://www.logicalclocks.com/blog/feature-store-vs-data-warehouse)
- [Building a Gigascale ML Feature Store with Redis, Binary Serialization, String Hashing, and Comp](https://doordash.engineering/2020/11/19/building-a-gigascale-ml-feature-store-with-redis)
- [Feature Stores: Variety of benefits for Enterprise AI.](https://insidebigdata.com/2020/12/29/how-feature-stores-will-revolutionize-enterprise-ai)
- [Feature Store as a Foundation for Machine Learning](https://towardsdatascience.com/feature-store-as-a-foundation-for-machine-learning-d010fc6eb2f3)
- [ML Feature Serving Infrastructure at Lyft](https://eng.lyft.com/ml-feature-serving-infrastructure-at-lyft-d30bf2d3c32a)
- [Feature Stores for Self-Service Machine Learning](https://www.ethanrosenthal.com/2021/02/03/feature-stores-self-service)
- [The Architecture Used at LinkedIn to Improve Feature Management in Machine Learning Models.](https://jrodthoughts.medium.com/the-architecture-used-at-linkedin-to-improve-feature-management-in-machine-learning-models-c7bd6ae54db)
- [Is There a Feature Store Over the Rainbow? How to select the right feature store for your use ca](https://towardsdatascience.com/is-there-a-feature-store-over-the-rainbow-291cab94e8a5)
- [The state of data quality in 2020 – O’Reilly](https://www.oreilly.com/radar/the-state-of-data-quality-in-2020)
- [Why We Need DevOps for ML Data](https://tecton.ai/blog/devops-ml-data)
- [Data Preparation for Machine Learning (7-Day Mini-Course)](https://machinelearningmastery.com/data-preparation-for-machine-learning-7-day-mini-course)
- [Best practices in data cleaning: A Complete Guide to Everything You Need to Do Before and After ](https://www.researchgate.net/publication/266714997_Best_practices_in_data_cleaning_A_Complete_Guide_to_Everything_You_Need_to_Do_Before_and_After_Collecting_Your_Data)
- [17 Strategies for Dealing with Data, Big Data, and Even Bigger Data](https://towardsdatascience.com/17-strategies-for-dealing-with-data-big-data-and-even-bigger-data-283426c7d260)
- [DataOps Data Architecture](https://blog.datakitchen.io/blog/dataops-data-architecture)
- [Data Orchestration — A Primer](https://medium.com/memory-leak/data-orchestration-a-primer-56f3ddbb1700)
- [4 Data Trends to Watch in 2020](https://medium.com/memory-leak/4-data-trends-to-watch-in-2020-491707902c09)
- [CSE 291D / 234: Data Systems for Machine Learning](http://cseweb.ucsd.edu/classes/fa20/cse291-d/index.html)
- [A complete picture of the modern data engineering landscape](https://github.com/datastacktv/data-engineer-roadmap)
- [Continuous Integration for your data with GitHub Actions and Great Expectations. One step closer](https://greatexpectations.io/blog/github-actions)
- [Emerging Architectures for Modern Data Infrastructure](https://a16z.com/2020/10/15/the-emerging-architectures-for-modern-data-infrastructure)
- [Awesome Data Engineering. Learning path and resources to become a data engineer](https://awesomedataengineering.com)
- [Part 1](https://medium.com/airbnb-engineering/data-quality-at-airbnb-e582465f3ef7)
- [Part 2](https://medium.com/airbnb-engineering/data-quality-at-airbnb-870d03080469)
- [DataHub: Popular metadata architectures explained](https://engineering.linkedin.com/blog/2020/datahub-popular-metadata-architectures-explained)
- [Financial Times Data Platform: From zero to hero. An in-depth walkthrough of the evolution of ou](https://medium.com/ft-product-technology/financial-times-data-platform-from-zero-to-hero-143156bffb1d)
- [Alki, or how we learned to stop worrying and love cold metadata (Dropbox)](https://dropbox.tech/infrastructure/alki--or-how-we-learned-to-stop-worrying-and-love-cold-metadata)
- [A Beginner's Guide to Clean Data. Practical advice to spot and avoid data quality problems (by B](https://b-greve.gitbook.io/beginners-guide-to-clean-data)
- [ML Lake: Building Salesforce’s Data Platform for Machine Learning](https://engineering.salesforce.com/ml-lake-building-salesforces-data-platform-for-machine-learning-228c30e21f16)
- [Data Catalog 3.0: Modern Metadata for the Modern Data Stack](https://towardsdatascience.com/data-catalog-3-0-modern-metadata-for-the-modern-data-stack-ec621f593dcf)
- [Metadata Management Systems](https://gradientflow.com/the-growing-importance-of-metadata-management-systems)
- [Apache Cassandra 5.0 – Vector search (cep-30), Strict Serialisable ACID (cep-15), horizontally s](https://cassandra.apache.org)
- [Qdrant - Vector Similarity Search Engine with extended filtering support](https://github.com/qdrant/qdrant)
- [Vald - A Highly Scalable Distributed Vector Search Engine](https://github.com/vdaas/vald)
- [Milvus - A cloud-native vector database with high-performance and high scalability.](https://github.com/milvus-io/milvus)
- [Weaviate - A cloud-native, real-time vector search engine](https://github.com/semi-technologies/weaviate)
- [Omnigraph - Typed graph database where agents branch and merge like Git. S3-native, Rust, traver](https://github.com/ModernRelay/omnigraph)
- [OpenDistro Elasticsearch KNN - A machine learning plugin which supports an approximate k-NN sear](https://github.com/opendistro-for-elasticsearch/k-NN)
- [Elastiknn - Elasticsearch plugin for nearest neighbor search](https://github.com/alexklibisz/elastiknn)
- [Epsilla - A High Performance Vector Database Management System, Hippocampus For AI](https://github.com/epsilla-cloud/vectordb)
- [Vearch - A scalable distributed system for efficient similarity search of deep learning vectors](https://github.com/vearch/vearch)
- [pgANN - Fast Approximate Nearest Neighbor (ANN) searches with a PostgreSQL database](https://github.com/netrasys/pgANN)
- [Jina - Jina allows you to build deep learning-powered search-as-a-service.](https://github.com/jina-ai/jina)
- [Infinity - The AI-native database built for LLM applications, providing incredibly fast vector a](https://github.com/infiniflow/infinity)
- [Aquila DB - Distribution focused k-NN search algorithm](https://github.com/Aquila-Network/AquilaDB)
- [Redis HNSW - A redis module for similarity search based on HNSW](https://github.com/zhao-lang/redis_hnsw)
- [Solr - Apache Solr](https://github.com/apache/solr)
- [has a Dense Vector Search feature as of Solr 9.0](https://solr.apache.org/guide/solr/latest/query-guide/dense-vector-search.html)
- [Marqo - A semantic search engine which supports tensor search (sequence of vectors)](https://github.com/marqo-ai/marqo)
- [txtai - Build semantic search applications and workflows](https://github.com/neuml/txtai)
- [Semantra - A multipurpose tool for semantically searching documents.](https://github.com/freedmand/semantra)
- [SuperDuperDB - Bring AI to your favorite database](https://github.com/SuperDuperDB/superduperdb)
- [TensorDB - High Performance Vector Database Supporting Heterogeneous Computing](https://www.actionsky.com/tensorDB)
- [JVector - a pure Java, zero dependency, embedded vector search engine, used by DataStax Astra DB](https://github.com/jbellis/jvector)
- [VQLite - Simple and Lightweight Vector Search Engine](https://github.com/VQLite/VQLite)

<p align="center"><img src="../assets/readme/stage-6.webp" width="560" alt="积木楼盖到第 6 间房，共 7 间"></p>

[← 大模型与智能体](5-llm-agents.md) · [全部章节](../README.md#chapters) · [研究前沿 →](7-research.md)
