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

<p align="center"><img src="../assets/readme/stage-6.webp" width="560" alt="积木楼盖到第 6 间房，共 7 间"></p>

[← 大模型与智能体](5-llm-agents.md) · [全部章节](../README.md#chapters) · [研究前沿 →](7-research.md)
