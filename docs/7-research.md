<img src="../assets/readme/banner-7.webp" width="100%" alt="第 7 章 研究前沿：提出自己的问题，积木搭成的房间">

# 7 · 研究前沿

**Research frontier** · 学完这一章：提出自己的问题

研究方向、AI 用于科学，以及读论文、写论文、投会议的工具。

[← 云与工程化](6-cloud-mlops.md) · [全部章节](../README.md#chapters) · [回到首页 →](../README.md)

<details>
<summary>本章目录</summary>

- [从这里开始](#从这里开始)
- [开放资源](#开放资源)
  - [AI 用于科学与地球系统](#ai-用于科学与地球系统)
- [研究方向](#研究方向)
  - [多任务学习（Multi-Task Learning）](#多任务学习multi-task-learning)
  - [零次学习（Zero Shot Learning）](#零次学习zero-shot-learning)
  - [小样本学习（Few-Shot Learning）](#小样本学习few-shot-learning)
  - [多视角学习（Multi-View Learning）](#多视角学习multi-view-learning)
  - [嵌入（Embedding）](#嵌入embedding)
  - [迁移学习（Transfer Learning）](#迁移学习transfer-learning)
  - [域自适应（Domain Adaptation）](#域自适应domain-adaptation)
  - [元学习（Meta Learning）](#元学习meta-learning)
  - [强化学习（Reinforcement Learning）](#强化学习reinforcement-learning)
  - [对比学习（Contrastive Learning）](#对比学习contrastive-learning)
  - [推荐系统（Recommendation System）](#推荐系统recommendation-system)
  - [强化学习与离线强化学习（前沿工具与论文）](#强化学习与离线强化学习前沿工具与论文)
  - [具身智能、机器人与世界模型（Embodied AI & World Models）](#具身智能机器人与世界模型embodied-ai--world-models)
  - [天气、气候与地球系统基础模型论文](#天气气候与地球系统基础模型论文)
  - [几何深度学习、科学机器学习与模型压缩](#几何深度学习科学机器学习与模型压缩)
- [科研写作工具箱](#科研写作工具箱)
  - [笔记工具](#笔记工具)
  - [会议与期刊](#会议与期刊)
  - [论文写作工具](#论文写作工具)
  - [论文绘图工具](#论文绘图工具)
  - [论文写作教程](#论文写作教程)
  - [ResearchGo 系列](#researchgo-系列)
  - [学位论文排版](#学位论文排版)
  - [现代科研工具与学术出版（2024–2026）](#现代科研工具与学术出版20242026)

</details>

## 从这里开始

1. [How to Read a Paper](http://ccr.sigcomm.org/online/files/p83-keshavA.pdf)（PDF）：三遍读论文法，只有两页。
2. [Reinforcement Learning: An Introduction](http://incompleteideas.net/book/the-book-2nd.html)：Sutton 与 Barto 的经典，官网提供全文。
3. [AI Index](https://hai.stanford.edu/ai-index)：斯坦福的年度报告，看清领域在往哪走。

## 开放资源

| 资源 | 作者 | 适合什么时候读 |
| --- | --- | --- |
| [Spinning Up in Deep RL](https://spinningup.openai.com/) | OpenAI | 动手实现深度强化学习 |
| [A Cookbook of Self-Supervised Learning](https://arxiv.org/abs/2304.12210) | Balestriero 等 | 进入自监督与对比学习 |
| [A Gentle Introduction to Graph Neural Networks](https://distill.pub/2021/gnn-intro/) | Distill | 用交互图理解图神经网络 |
| [Mathematical Foundations of Reinforcement Learning](https://github.com/MathFoundationRL/Book-Mathematical-Foundation-of-RL) | 赵世钰 | 强化学习数学基础中文/英文开源书与视频 |
| [Distributional Reinforcement Learning](https://www.distributional-rl.org/) | Bellemare 等 | 分布式强化学习理论权威开源书 |
| [Geometric Deep Learning](https://geometricdeeplearning.com/) | Bronstein 等 | 统一网格/群/图/流形的几何深度学习蓝图 |
| [Causal Inference for the Brave and True](https://matheusfacure.github.io/python-causality-handbook/) | Matheus Facure | 最接地气的 Python 因果推断入门 |
| [AI Risk Management Framework 1.0](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf) | NIST | 识别、衡量与管理 AI 风险的通用框架（[PDF](../library/nist-ai-100-1-risk-management-framework.pdf)） |

### AI 用于科学与地球系统

| 论文 | 年份 | 带来了什么 |
| --- | :---: | --- |
| [AlphaFold](https://www.nature.com/articles/s41586-021-03819-2) | 2021 | 高精度预测蛋白质结构 |
| [Pangu-Weather](https://www.nature.com/articles/s41586-023-06185-3)（[预印本](https://arxiv.org/abs/2211.02556)） | 2023 | 三维神经网络做中期天气预报 |
| [GraphCast](https://arxiv.org/abs/2212.12794) | 2022 | 用图神经网络做全球预报 |
| [Aurora: A Foundation Model for the Earth System](https://arxiv.org/abs/2405.13063) | 2024 | 天气、海浪与空气质量共用一个基础模型 |
| [AlphaEarth Foundations](https://arxiv.org/abs/2507.22291) | 2025 | 把多源遥感数据压缩成通用嵌入 |
| [AlphaFold 3](https://www.nature.com/articles/s41586-024-07487-w) | 2024 | 预测蛋白质/核酸/配体复合结构 |
| [FourCastNet](https://arxiv.org/abs/2202.11214) | 2022 | 自适应傅里叶神经算子全球气象预报 |
| [ClimaX](https://arxiv.org/abs/2301.10343) | 2023 | 通用天气与气候多任务基础模型 |
| [NeuralGCM](https://www.nature.com/articles/s41586-024-07744-y) | 2024 | 可微大气环流物理+AI 混合模型 |
| [GenCast](https://arxiv.org/abs/2412.15863) | 2024 | 概率集合扩散全球气象预报 |
| [Prithvi WxC](https://arxiv.org/abs/2411.05420) | 2024 | NASA/IBM 23 亿参数气象气候基础模型 |
| [Fourier Neural Operator (FNO)](https://arxiv.org/abs/2010.08895) | 2020 | 学习偏微分方程解算子的神经网络 |
| [DeepONet](https://arxiv.org/abs/1910.03193) | 2019 | 基于通用算子逼近定理的神经算子（[PDF](../library/deeponet-2019.pdf)） |
| [Chronos](https://arxiv.org/abs/2403.07815) | 2024 | 通用时间序列基础模型（[PDF](../library/chronos-2024.pdf)） |

## 研究方向

### 多任务学习（Multi-Task Learning）

- [模型汇总-14 多任务学习-Multitask Learning概述](https://zhuanlan.zhihu.com/p/27421983)
- [(译)深度神经网络的多任务学习概览(An Overview of Multi-task Learning in Deep Neural Networks)](http://www.cnblogs.com/shuzirank/p/7141017.html)
- [Multi-task Learning and Beyond: 过去，现在与未来](https://zhuanlan.zhihu.com/p/138597214)；

### 零次学习（Zero Shot Learning）

- [零次学习（Zero-Shot Learning）入门](https://zhuanlan.zhihu.com/p/34656727)

### 小样本学习（Few-Shot Learning）

- [few-shot learning是什么](https://blog.csdn.net/xhw205/article/details/79491649)
- [零次学习（Zero-Shot Learning）入门](https://zhuanlan.zhihu.com/p/34656727)
- [小样本学习（Few-shot Learning）综述](https://zhuanlan.zhihu.com/p/61215293)
- [Few-Shot Learning in CVPR 2019](https://towardsdatascience.com/few-shot-learning-in-cvpr19-6c6892fc8c5)
- [当小样本遇上机器学习 fewshot learning](https://blog.csdn.net/mao_feng/article/details/78939864)

### 多视角学习（Multi-View Learning）

- [Multi-view Learning 多视角学习入门](https://blog.csdn.net/danliwoo/article/details/79278574)
- [多视角学习 (Multi-View Learning)](https://blog.csdn.net/shine19930820/article/details/77426599)

### 嵌入（Embedding）

- [万物皆Embedding，从经典的word2vec到深度学习基本操作item2vec](https://zhuanlan.zhihu.com/p/53194407)
- [YJango的Word Embedding--介绍](https://zhuanlan.zhihu.com/p/27830489)

### 迁移学习（Transfer Learning）

- [迁移学习：经典算法解析](https://blog.csdn.net/linolzhang/article/details/73358219)
- [什么是迁移学习 (Transfer Learning)？这个领域历史发展前景如何？](https://www.zhihu.com/question/41979241)
- [迁移学习个人笔记](https://github.com/Mikoto10032/DeepLearning/blob/master/notes/日常阅读笔记/2018_4_12_迁移学习.pdf)（原链接已失效）
- [迁移学习总结(One Shot Learning, Zero Shot Learning)](https://blog.csdn.net/XJTU_NOC_Wei/article/details/77850221)

### 域自适应（Domain Adaptation）

- [Domain Adaptation视频教程（附PPT）及经典论文分享](https://zhuanlan.zhihu.com/p/27519182)
- [模型汇总15 领域适应性Domain Adaptation、One-shot/zero-shot Learning概述](https://zhuanlan.zhihu.com/p/27449079)
- [【深度学习】论文导读：无监督域适应（Deep Transfer Network: Unsupervised Domain Adaptation）](https://blog.csdn.net/mao_xiao_feng/article/details/54426101)
- [【论文阅读笔记】基于反向传播的无监督域自适应研究](https://zhuanlan.zhihu.com/p/37298073)
- [【Valse大会首发】领域自适应及其在人脸识别中的应用](https://zhuanlan.zhihu.com/p/21441807)
- [CVPR 2018：基于域适应弱监督学习的目标检测](https://zhuanlan.zhihu.com/p/41126114)

### 元学习（Meta Learning）

- [OpenAI提出新型元学习方法EPG，调整损失函数实现新任务上的快速训练](https://zhuanlan.zhihu.com/p/35869158?group_id=970310501209645056)

### 强化学习（Reinforcement Learning）

- [强化学习（Reinforcement Learning）知识整理](https://zhuanlan.zhihu.com/p/25498081)
- [强化学习从入门到放弃的资料](https://zhuanlan.zhihu.com/p/34918639)
- [强化学习入门](https://zhuanlan.zhihu.com/p/25498081)
  - [强化学习入门 第一讲 MDP](https://zhuanlan.zhihu.com/p/25498081)
- [强化学习——从Q-Learning到DQN到底发生了什么？](https://zhuanlan.zhihu.com/p/35882937)
- [从强化学习到深度强化学习（上）](https://zhuanlan.zhihu.com/p/35688924)
- [从强化学习到深度强化学习（下）](https://zhuanlan.zhihu.com/p/35965070)
- [一文带你理解Q-Learning的搜索策略](https://zhuanlan.zhihu.com/p/37048004)

### 对比学习（Contrastive Learning）

- [论文列表](https://github.com/asheeshcric/awesome-contrastive-self-supervised-learning)
- [对比学习（Contrastive Learning）:研究进展精要](https://zhuanlan.zhihu.com/p/367290573)
- [对比学习（Contrastive Learning）综述](https://zhuanlan.zhihu.com/p/346686467)
- [理解对比损失的性质以及温度系数的作用](https://zhuanlan.zhihu.com/p/357071960)

### 推荐系统（Recommendation System）

#### 论文列表

- [Embedding从入门到专家必读的十篇论文](https://zhuanlan.zhihu.com/p/58805184)
- [Reco-papers](https://github.com/wzhe06/Reco-papers)
- [Ad-papers](https://github.com/wzhe06/Ad-papers)
- [deep-recommender-system](https://github.com/chocoluffy/deep-recommender-system)
- [CTR预估系列入门手册](https://zhuanlan.zhihu.com/p/243243145)

#### 教程

- [推荐系统从入门到接着入门](https://zhuanlan.zhihu.com/p/27502172)
- [深度学习推荐系统笔记](https://zhuanlan.zhihu.com/p/133528693)
- [推荐系统干货总结](https://zhuanlan.zhihu.com/p/34004488)
- [入门推荐系统，你不应该错过的知识清单](https://zhuanlan.zhihu.com/p/54819505)
- [从零开始了解推荐系统全貌](https://zhuanlan.zhihu.com/p/259985388)
- [推荐系统玩家 之 推荐系统入门——推荐系统的发展历程（上）](https://zhuanlan.zhihu.com/p/148207613)
- [推荐系统技术演进趋势：从召回到排序再到重排](https://zhuanlan.zhihu.com/p/100019681)
- [深入理解推荐系统：召回](https://zhuanlan.zhihu.com/p/115690499) · [深入理解推荐系统：排序](https://zhuanlan.zhihu.com/p/138235048)
- [召回算法有哪些](https://www.zhihu.com/question/423384620/answer/1687201890)
- [《深度学习推荐系统》总结系列一](https://zhuanlan.zhihu.com/p/138446984) · [《深度学习推荐系统》总结系列二](https://zhuanlan.zhihu.com/p/140894123)
- [推荐系统--完整的架构设计和算法(协同过滤、隐语义)](https://zhuanlan.zhihu.com/p/81752025) · [从0到1打造推荐系统-架构篇](https://zhuanlan.zhihu.com/p/123951784)
- [协同过滤和基于内容推荐有什么区别？](https://www.zhihu.com/question/19971859)
- [CTR深度交叉特征入门总结](https://zhuanlan.zhihu.com/p/257895631)
- [推荐系统学习笔记](https://blog.csdn.net/wuzhongqiang/category_10128687.html)

#### 代码实践

- [ AI-RecommenderSystem](https://github.com/zhongqiangwu960812/AI-RecommenderSystem)
- [team-learning-rs](https://github.com/datawhalechina/team-learning-rs)
- [RecommendSystemPractice](https://github.com/Magic-Bubble/RecommendSystemPractice)
- [Surprise](http://surpriselib.com/)

### 强化学习与离线强化学习（前沿工具与论文）
- [CleanRL](https://github.com/vwxyzjn/cleanrl)：高可读单文件 PPO/SAC/DQN/TD3 实现
- [Gymnasium](https://gymnasium.farama.org/)：标准强化学习环境接口
- [DreamerV3 (arXiv:2301.04104)](https://arxiv.org/abs/2301.04104)：无需调参的通用世界模型智能体
- [Decision Transformer (arXiv:2106.01345)](https://arxiv.org/abs/2106.01345)：将离线强化学习建模为序列预测
- [Stable-Baselines3](https://stable-baselines3.readthedocs.io/)：可靠的 PyTorch 强化学习算法库
- [Ray RLlib](https://docs.ray.io/en/latest/rllib/)：可扩展分布式强化学习框架
- [Decision Mamba: Reinforcement Learning via Sequence Modeling with Selective State Spaces](https://arxiv.org/abs/2403.19925) · [Code](https://github.com/toshihiro-ota/decision-mamba)
- [Hierarchical Decision Mamba](https://arxiv.org/abs/2405.07943) · [Code](https://github.com/meowatthemoon/HierarchicalDecisionMamba)
- [Is Mamba Compatible with Trajectory Optimization in Offline Reinforcement Learning?](https://arxiv.org/abs/2405.12094)
- [Deciphering Movement: Unified Trajectory Generation Model for Multi-Agent](https://arxiv.org/abs/2405.17680) · [Code](https://github.com/colorfulfuture/UniTraj-pytorch)
- [Decision Mamba: Reinforcement Learning via Hybrid Selective Sequence Modeling](https://arxiv.org/abs/2406.00079)
- [Mamba as Decision Maker: Exploring Multi-scale Sequence Modeling in Offline Reinforcement Learni](https://arxiv.org/abs/2406.02013) · [Code](https://github.com/AndyCao1125/MambaDM)
- [RoboMamba: Multimodal State Space Model for Efficient Robot Reasoning and Manipulation](https://arxiv.org/abs/2406.04339) · [Code](https://github.com/lmzpai/roboMamba)
- [Decision Mamba: A Multi-Grained State Space Model with Self-Evolution Regularization for Offline](https://arxiv.org/abs/2406.05427)
- [MaIL: Improving Imitation Learning with Mamba](https://arxiv.org/abs/2406.08234)
- [KalMamba: Towards Efficient Probabilistic State Space Models for RL under Uncertainty](https://arxiv.org/abs/2406.15131)
- [Context-aware Mamba-based Reinforcement Learning for social robot navigation](https://arxiv.org/abs/2408.02661)
- [PTrajM: Efficient and Semantic-rich Trajectory Learning with Pretrained Trajectory-Mamba](https://arxiv.org/abs/2408.04916)
- [Mamba as a motion encoder for robotic imitation learning](https://arxiv.org/abs/2409.02636)
- [Uncertainty Representations in State-Space Layers for Deep Reinforcement Learning under Partial ](https://arxiv.org/abs/2409.16824)
- [Decision Transformer vs. Decision Mamba: Analysing the Complexity of Sequential Decision Making ](https://arxiv.org/abs/2412.00725)
- [Learning Local Causal World Models with State Space Models and Attention](https://arxiv.org/abs/2505.02074)
- [MTIL: Encoding Full History with Mamba for Temporal Imitation Learning](https://arxiv.org/abs/2505.12410) · [Code](https://github.com/yulinzhouZYL/MTIL)

### 具身智能、机器人与世界模型（Embodied AI & World Models）
- [OpenVLA (arXiv:2406.09246)](https://arxiv.org/abs/2406.09246)：开源 7B 视觉-语言-动作机器人模型
- [LeRobot (Hugging Face)](https://github.com/huggingface/lerobot)：开源真实世界机器人学习工具包
- [Diffusion Policy](https://github.com/real-stanford/diffusion_policy)：将机器人动作策略建模为条件扩散
- [pi0 (arXiv:2410.24164)](https://arxiv.org/abs/2410.24164)：Physical Intelligence 通用机器人流模型
- [MuJoCo](https://mujoco.org/)：高效开源物理仿真引擎
- [NVIDIA Isaac Lab](https://isaac-sim.github.io/IsaacLab/)：GPU 并行机器人强化学习仿真
- [Awesome-LLM-Robotics](https://github.com/GT-RIPL/Awesome-LLM-Robotics)：大模型驱动机器人论文总览
- [Paper List](https://github.com/ZJUSCL/Awesome-Robot-Verifier)
- [Paper List](https://github.com/JeffreyYH/robotics-fm-survey)
- [Paper List](https://github.com/robotics-survey/Awesome-Robotics-Foundation-Models)
- [Pytorch Code](https://github.com/OpenGVLab/Instruct2Act)
- [Pytorch Code](https://github.com/jimmyyhwu/tidybot/tree/main/robot)
- [Webpage](https://palm-e.github.io)
- [Pytorch Code](http://github.com/rowanz/piglet)
- [Pytorch Code](https://socraticmodels.github.io)
- [Pytorch Code](https://github.com/flowersteam/Grounding_LLMs_with_online_RL)
- [Code/Prompts](https://github.com/microsoft/ChatGPT-Robot-Manipulation-Prompts)
- [Pytorch Code](https://github.com/OSU-NLP-Group/LLM-Planner)
- [Pytorch Code](https://github.com/minaek/reward_design_with_llms)
- [Pytorch Code](https://github.com/yding25/GPT-Planner)
- [Pytorch Code](https://github.com/blazejosinski/lm_nav)
- [Pytorch Code](https://github.com/yashkant/housekeep)
- [Pytorch Code](https://github.com/ShuangLI59/Language-Model-Pre-training-Improves-Generalization-in-Policy-Learning)
- [Pytorch Code](https://github.com/huangwl18/language-planner)
- [Pytorch Code](https://github.com/princeton-nlp/calm-textgame)
- [PyTorch Code](https://github.com/changhaonan/A3VLM)
- [PyTorch Code](https://github.com/mihdalal/planseqlearn)
- [PyTorch Code](https://github.com/SiyuanHuang95/ManipVQA)
- [PyTorch Code](https://github.com/dongyh20/Octopus)
- [Pytorch Code](https://github.com/penn-pal-lab/LIV)
- [Pytorch Code](https://github.com/MineDojo/Voyager)
- [Pytorch Code](https://github.com/PKU-RL/Plan4MC)
- [Pytorch Code](https://github.com/CraftJarvis/MC-Planner)
- [Pytorch Code](https://github.com/Stanford-ILIAD/lilac)
- [Pytorch Code](https://github.com/facebookresearch/r3m)
- [PyTorch Code](https://github.com/notmahi/clip-fields)
- [Pytorch Code](https://github.com/vimalabs/VIMA)
- [Pytorch Code](https://github.com/peract/peract)
- [TensorFlow Code](https://github.com/arthurfenderbucker/NL_trajectory_reshaper)
- [Pytorch Code](https://github.com/ahundt/RobotsEnactMalignantStereotypes)
- [Washington Post](https://www.washingtonpost.com/technology/2022/07/16/racist-robots-ai)
- [Pytorch Code](https://github.com/allenai/embodied-clip)

### 天气、气候与地球系统基础模型论文
- [WeatherGFM: Learning A Weather Generalist Foundation Model via In-context Learning (2024)](https://arxiv.org/abs/2409.13598)
- [W-MAE: Pre-Trained Weather Model with Masked Autoencoder for Multi-Variable Weather Forecasting (2023)](https://arxiv.org/abs/2304.08754)
- [FengWu: Pushing the Skillful Global Medium-range Weather Forecast beyond 10 Days Lead (2023)](https://arxiv.org/abs/2304.02948)
- [FuXi: A cascade machine learning forecasting system for 15-day global weather forecast (2023)](https://arxiv.org/abs/2306.12873)
- [OceanGPT: A Large Language Model for Ocean Science Tasks (2023)](https://arxiv.org/abs/2310.02031)
- [MotionRNN: A Flexible Model for Video Prediction with Spacetime-Varying Motions (2021)](https://arxiv.org/abs/2103.02243)
- [Convolutional LSTM Network: A Machine Learning Approach for Precipitation Nowcasting (2015)](https://proceedings.neurips.cc/paper/2015/hash/07563a3fe3bbe7e3ba84431ad9d055af-Abstract.html)
- [Understanding the role of weather data for earth surface forecasting using a convlstm-based mode (2023)](https://openaccess.thecvf.com/content/CVPR2022W/EarthVision/papers/Diaconu_Understanding_the_Role_of_Weather_Data_for_Earth_Surface_Forecasting_CVPRW_2022_paper.pdf)
- [Spatio-temporal weather forecasting and attention mechanism on convolutional lstms (2021)](https://www.academia.edu/download/93935645/2102.00696v1.pdf)
- [Convolutional tensor-train lstm for spatio-temporal learning (2020)](https://proceedings.neurips.cc/paper/2020/hash/9e1a36515d6704d7eb7a30d783400e5d-Abstract.html)
- [Predrnn: A recurrent neural network for spatiotemporal predictive learning (2022)](https://ieeexplore.ieee.org/abstract/document/9749915)
- [Eidetic 3d lstm: A model for video prediction and beyond (2018)](http://faculty.ucmerced.edu/mhyang/papers/iclr2019_eidetic3d.pdf)
- [Swinlstm: Improving spatiotemporal prediction accuracy using swin transformer and lstm (2023)](https://openaccess.thecvf.com/content/ICCV2023/html/Tang_SwinLSTM_Improving_Spatiotemporal_Prediction_Accuracy_using_Swin_Transformer_and_LSTM_ICCV_2023_paper.html)
- [A generative adversarial gated recurrent unit model for precipitation nowcasting (2019)](https://ieeexplore.ieee.org/abstract/document/8777193)
- [Stochastic Super-Resolution for Downscaling Time-Evolving Atmospheric Fields With a Generative A (2020)](https://ieeexplore.ieee.org/abstract/document/9246532)
- [Swin Transformer: Hierarchical Vision Transformer Using Shifted Windows (2021)](https://openaccess.thecvf.com/content/ICCV2021/html/Liu_Swin_Transformer_Hierarchical_Vision_Transformer_Using_Shifted_Windows_ICCV_2021_paper)
- [SEEDS: Emulation of Weather Forecast Ensembles with Diffusion Models (2023)](https://arxiv.org/abs/2306.14066)
- [DiTTO: Diffusion-inspired Temporal Transformer Operator (2023)](https://arxiv.org/abs/2307.09072)
- [PreDiff: Precipitation Nowcasting with Latent Diffusion Models (2023)](https://arxiv.org/abs/2307.10422)
- [Latent diffusion models for generative precipitation nowcasting with accurate uncertainty quanti (2023)](https://arxiv.org/abs/2304.12891)
- [ClimART: A Benchmark Dataset for Emulating Atmospheric Radiative Transfer in Weather and Climate (2021)](https://arxiv.org/abs/2111.14671)
- [PDE-Refiner: Achieving Accurate Long Rollouts with Neural PDE Solvers (2023)](https://arxiv.org/abs/2308.05732)
- [Diffusion Models for High-Resolution Solar Forecasts (2023)](https://arxiv.org/abs/2302.00170)
- [Generative Residual Diffusion Modeling for Km-scale Atmospheric Downscaling (2023)](https://arxiv.org/abs/2309.15214)
- [Unsupervised Representation Learning with Deep Convolutional Generative Adversarial Networks (2015)](https://arxiv.org/abs/1511.06434)
- [Large Scale GAN Training for High Fidelity Natural Image Synthesis (2018)](https://arxiv.org/abs/1809.11096)
- [Progressive Growing of GANs for Improved Quality, Stability, and Variation (2018)](https://arxiv.org/abs/1710.10196)
- [Generative modeling of spatio-temporal weather patterns with extreme event conditioning (2021)](https://arxiv.org/abs/2104.12469)
- [Skilful precipitation nowcasting using deep generative models of radar (2021)](https://www.nature.com/articles/s41586-021-03854-z)
- [SPATE-GAN: Improved Generative Modeling of Dynamic Spatio-Temporal Patterns with an Autoregressi (2022)](https://ojs.aaai.org/index.php/AAAI/article/view/20375)
- [Physically constrained generative adversarial networks for improving precipitation fields from E (2022)](https://www.nature.com/articles/s42256-022-00540-1)
- [Producing realistic climate data with generative adversarial networks (2021)](https://npg.copernicus.org/articles/28/347/2021/npg-28-347-2021-discussion.html)
- [TemperatureGAN: Generative Modeling of Regional Atmospheric Temperatures (2023)](https://arxiv.org/abs/2306.17248)
- [A Generative Adversarial Network for Climate Tipping Point Discovery (TIP-GAN) (2023)](https://arxiv.org/abs/2302.10274)
- [Physically-Consistent Generative Adversarial Networks for Coastal Flood Visualization (2021)](https://arxiv.org/abs/2104.04785)
- [Transformer-based nowcasting of radar composites from satellite images for severe weather (2023)](https://arxiv.org/abs/2310.19515)
- [Towards physically consistent data-driven weather forecasting: Integrating data assimilation wit (2021)](https://arxiv.org/abs/2103.09360)
- [TENT: Tensorized Encoder Transformer for Temperature Forecasting (2021)](https://arxiv.org/abs/2106.14742)
- [Improving medium-range ensemble weather forecasts with hierarchical ensemble transformers (2023)](https://arxiv.org/abs/2303.17195)
- [CliMedBERT: A Pre-trained Language Model for Climate and Health-related Text (2022)](https://arxiv.org/abs/2212.00689)
- [ClimateBERT-NetZero: Detecting and Assessing Net Zero and Reduction Targets (2023)](https://arxiv.org/abs/2310.08096)
- [Fine-tuning ClimateBert transformer with ClimaText for the disclosure analysis of climate-relate (2023)](https://arxiv.org/abs/2303.13373)
- [ClimateNLP: Analyzing Public Sentiment Towards Climate Change Using Natural Language Processing (2023)](https://arxiv.org/abs/2310.08099)
- [Evaluating TCFD Reporting: A New Application of Zero-Shot Analysis to Climate-Related Financial  (2023)](https://arxiv.org/abs/2302.00326)
- [Enhancing Large Language Models with Climate Resources (2023)](https://arxiv.org/abs/2304.00116)
- [ENSO-GTC: ENSO Deep Learning Forecast Model With a Global Spatial-Temporal Teleconnection Couple (2022)](https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2022MS003132)
- [Forecasting Global Weather with Graph Neural Networks (2022)](https://arxiv.org/abs/2202.07575)
- [GE-STDGN: a novel spatio-temporal weather prediction model based on graph evolution (2022)](https://link.springer.com/article/10.1007/s10489-021-02824-2)
- [Convolutional GRU Network for Seasonal Prediction of the El Niño-Southern Oscillation (2023)](https://arxiv.org/abs/2306.10443)
- [A Low Rank Weighted Graph Convolutional Approach to Weather Prediction (2018)](https://ieeexplore.ieee.org/abstract/document/8594887)
- [Graph-based Neural Weather Prediction for Limited Area Modeling (2023)](https://arxiv.org/abs/2309.17370)
- [Prompt Federated Learning for Weather Forecasting: Toward Foundation Models on Meteorological Da (2023)](https://arxiv.org/abs/2301.09152)
- [Spatial-temporal Prompt Learning for Federated Weather Forecasting (2023)](https://arxiv.org/abs/2305.14244)
- [An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale (2020)](https://arxiv.org/abs/2010.11929)
- [TeleViT: Teleconnection-Driven Transformers Improve Subseasonal to Seasonal Wildfire Forecasting (2023)](https://openaccess.thecvf.com/content/ICCV2023W/AIHADR/html/Prapas_TeleViT_Teleconnection-Driven_Transformers_Improve_Subseasonal_to_Seasonal_Wildfire_Forecasting_ICCVW_2023_paper.html)
- [FuXi-Extreme: Improving extreme rainfall and wind forecasts with diffusion model (2023)](https://arxiv.org/abs/2310.19822)
- [Denoising Diffusion Probabilistic Models (2020)](https://proceedings.neurips.cc/paper/2020/hash/4c5bcfec8584af0d967f1ab10179ca4b-Abstract.html)
- [Masked Autoencoders Are Scalable Vision Learners (2022)](https://openaccess.thecvf.com/content/CVPR2022/html/He_Masked_Autoencoders_Are_Scalable_Vision_Learners_CVPR_2022_paper)
- [Masked Autoencoders As Spatiotemporal Learners (2022)](https://proceedings.neurips.cc/paper_files/paper/2022/hash/e97d1081481a4017df96b51be31001d3-Abstract-Conference.html)
- [DYffusion: A Dynamics-informed Diffusion Model for Spatiotemporal Forecasting (2023)](https://arxiv.org/abs/2306.01984)
- [Enhancing Spatial Variability Representation of Radar Nowcasting with Generative Adversarial Net (2023)](https://www.mdpi.com/2072-4292/15/13/3306)
- [NowCasting-Nets: Representation Learning to Mitigate Latency Gap of Satellite Precipitation Prod (2022)](https://ieeexplore.ieee.org/abstract/document/9732949)
- [Broad-UNet: Multi-scale feature learning for nowcasting tasks (2021)](https://www.sciencedirect.com/science/article/pii/S089360802100349X)
- [PFST-LSTM: A SpatioTemporal LSTM Model With Pseudoflow Prediction for Precipitation Nowcasting (2020)](https://github.com/luochuyao/PFST-LSTM)
- [TempEE: Temporal-Spatial Parallel Transformer for Radar Echo Extrapolation Beyond Auto-Regressio (2023)](https://arxiv.org/abs/2304.14131)
- [Rainformer: Features Extraction Balanced Network for Radar-Based Precipitation Nowcasting (2022)](https://ieeexplore.ieee.org/abstract/document/9743916)
- [PTCT: Patches with 3D-Temporal Convolutional Transformer Network for Precipitation Nowcasting (2021)](https://arxiv.org/abs/2112.01085)
- [Metnet: A neural weather model for precipitation forecasting (2020)](https://arxiv.org/abs/2003.12140)
- [BRIGHT: A globally distributed multimodal building damage assessment dataset with very-high-reso (2025)](https://arxiv.org/abs/2501.06019)
- [WEATHER-5K: A Large-scale Global Station Weather Dataset Towards Comprehensive Time-series Forec (2024)](https://arxiv.org/abs/2406.14399)
- [ClimateSet: A Large-Scale Climate Model Dataset for Machine Learning (2023)](https://arxiv.org/abs/2311.03721)
- [Weather2K: A Multivariate Spatio-Temporal Benchmark Dataset for Meteorological Forecasting Based (2023)](https://arxiv.org/abs/2302.10493)
- [ClimateBench v1.0: A Benchmark for Data-Driven Climate Projections (2022)](https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2021MS002954)
- [WeatherBench: A Benchmark Data Set for Data-Driven Weather Forecasting (2020)](https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2020MS002203)
- [WeatherBench 2: A benchmark for the next generation of data-driven global weather models (2023)](https://arxiv.org/abs/2308.15560)
- [ClimateLearn: Benchmarking Machine Learning for Weather and Climate Modeling (2023)](https://arxiv.org/abs/2307.01909)
- [Digital Typhoon: Long-term Satellite Image Dataset for the Spatio-Temporal Modeling of Tropical  (2023)](https://arxiv.org/abs/2311.02665)
- [EarthNet2021: A Large-Scale Dataset and Challenge for Earth Surface Forecasting as a Guided Vide (2021)](https://openaccess.thecvf.com/content/CVPR2021W/EarthVision/html/Requena-Mesa_EarthNet2021_A_Large-Scale_Dataset_and_Challenge_for_Earth_Surface_Forecasting_CVPRW_2021_paper.html)
- [IowaRain: A Statewide Rain Event Dataset Based on Weather Radars and Quantitative Precipitation  (2021)](https://arxiv.org/abs/2107.03432)
- [ExtremeWeather: A large-scale climate dataset for semi-supervised detection, localization, and u (2017)](https://proceedings.neurips.cc/paper_files/paper/2017/hash/519c84155964659375821f7ca576f095-Abstract.html)
- [Benchmark Dataset for Precipitation Forecasting by Post-Processing the Numerical Weather Predict (2022)](https://arxiv.org/abs/2206.15241)
- [PostRainBench: A comprehensive benchmark and a new model for precipitation forecasting (2023)](https://arxiv.org/abs/2310.02676)
- [RAIN-F+: The Data-Driven Precipitation Prediction Model for Integrated Weather Observations (2021)](https://www.mdpi.com/2072-4292/13/18/3627)
- [CLIMATE-FEVER: A Dataset for Verification of Real-World Climate Claims (2021)](https://arxiv.org/abs/2012.00614)
- [ClimaText: A Dataset for Climate Change Topic Detection (2020)](https://arxiv.org/abs/2012.00483)

### 几何深度学习、科学机器学习与模型压缩
- [DeepXDE](https://deepxde.readthedocs.io/)：PINNs 物理信息神经网络库
- [neuraloperator](https://github.com/neuraloperator/neuraloperator)：PyTorch 傅里叶与图神经算子库
- [e3nn](https://e3nn.org/)：E(3) 等变神经网络库
- [Flower 联邦学习框架](https://flower.ai/)：易用可扩展的联邦学习平台
- [ESM (Meta Protein LM)](https://github.com/facebookresearch/esm)：蛋白质语言模型与结构预测
- [RFdiffusion](https://github.com/RosettaCommons/RFdiffusion)：基于扩散的从头蛋白质设计
- [:star: Knowledge Distillation of Large Language Models (https://arxiv.org/abs/2306.08543) Yuxian](https://arxiv.org/abs/2306.08543) · [Code](https://github.com/microsoft/LMOps/tree/main/minillm)
- [() Self-Evolution Knowledge Distillation for LLM-based Machine Translation (https://arxiv.org/ab](https://arxiv.org/abs/2412.15303)
- [Large Language Models Compression via Low-Rank Feature Distillation (https://arxiv.org/abs/2412.](https://arxiv.org/abs/2412.16719)
- [(https://github.com/HITSZ-HLT/FSA-Distillation) Distilling Fine-grained Sentiment Understanding ](https://github.com/HITSZ-HLT/FSA-Distillation)
- [(https://github.com/alonso130r/knowledge-distillation) Enhancing Knowledge Distillation for LLMs](https://github.com/alonso130r/knowledge-distillation)
- [Improving Mathematical Reasoning Capabilities of Small Language Models via Feedback-Driven Disti](https://arxiv.org/abs/2411.14698)
- [(https://github.com/kaistai/GenPI) Generative Prompt Internalization (https://arxiv.org/abs/2411](https://github.com/kaistai/GenPI)
- [SWITCH: Studying with Teacher for Knowledge Distillation of Large Language Models (https://arxiv](https://arxiv.org/abs/2410.19503)
- [(https://github.com/jdeschena/sdtt) Beyond Autoregression: Fast LLMs via Self-Distillation Throu](https://github.com/jdeschena/sdtt)
- [Pre-training Distillation for Large Language Models: A Design Space Exploration (https://arxiv.o](https://arxiv.org/abs/2410.16215)
- [(https://github.com/thu-coai/MiniPLM) MiniPLM: Knowledge Distillation for Pre-Training Language ](https://github.com/thu-coai/MiniPLM)
- [Speculative Knowledge Distillation: Bridging the Teacher-Student Gap Through Interleaved Samplin](https://arxiv.org/abs/2410.11325)
- [Evolutionary Contrastive Distillation for Language Model Alignment (https://arxiv.org/abs/2410.0](https://arxiv.org/abs/2410.07513)
- [2 Minute Papers](https://www.youtube.com/user/keeroyz)
- [alphaXiv](https://www.alphaxiv.org)
- [arXiv Paper Repository](https://arxiv.org)
- [Bell System Technical Journal, 1922-1983](https://archive.org/details/bstj-archives)
- [Best Paper Awards in Computer Science](http://jeffhuang.com/best_paper_awards.html)
- [cat-v.org](http://doc.cat-v.org)
- [eugeneyan/applied-ml GitHub repository](https://github.com/eugeneyan/applied-ml)
- [Facebook](https://research.facebook.com/publications)
- [Functional Programming Books Review](http://alexott.net/en/fp/books)
- [Google Scholar](https://scholar.google.com/citations?view_op=top_venues&hl=en&vq=eng)
- [Gradual Typing Bibliography](https://samth.github.io/gradual-typing-bib)
- [Lobste.rs tagged as PDF](https://lobste.rs/t/pdf)
- [Microsoft Research](https://www.microsoft.com/en-us/research/publications)
- [MIT's Artificial Intelligence Lab Publications](https://dspace.mit.edu/handle/1721.1/39813)
- [MIT's Distributed System's Reading Group](http://dsrg.pdos.csail.mit.edu)
- [netlib](http://www.netlib.org)
- [Readings in Distributed Systems](http://christophermeiklejohn.com/distributed/systems/2013/07/12/readings-in-distributed-systems.html)
- [Research Papers from Robert Harper, Carnegie Mellon University](https://www.cs.cmu.edu/~rwh/papers/index.html)
- [SciRate](https://scirate.com)
- [Security Data Science Papers](http://www.covert.io/the-definitive-security-datascience-and-machinelearning-guide)
- [Services Engineering Reading List](https://github.com/mmcgrana/services-engineering)
- [The Morning Paper](https://blog.acolyer.org)
- [y-archive](http://yarchive.net/comp/index.html)
- [wiki-page](https://github.com/papers-we-love/papers-we-love/wiki/Other-Good-Sources-of-Reading-Material)
- [@loveapaper](https://twitter.com/loveapaper)

## 科研写作工具箱

### 笔记工具

- [Markdown编辑器：Typora介绍](https://zhuanlan.zhihu.com/p/67153848)
- [Markdown语法介绍（常用）](https://zhuanlan.zhihu.com/p/47897214)
- [Markdown 语法手册 （完整整理版）](https://blog.csdn.net/witnessai1/article/details/52551362)
- [Markdown中Latex 数学公式基本语法](https://blog.csdn.net/u014630987/article/details/70156489)

### 会议与期刊

- [国际会议日期表](https://github.com/JackieTseng/conference_call_for_paper)
- [ai-deadlines](https://github.com/abhshkdz/ai-deadlines/)
- [Keep Up With New Trends](https://handong1587.github.io/deep_learning/2017/12/18/keep-up-with-new-trends.html)
- [计算机会议排名等级](https://blog.csdn.net/cserchen/article/details/40508181)
- [中国计算机学会(CCF)推荐国际学术刊物和会议](https://www.ccf.org.cn/Academic_Evaluation/By_category/)

### 论文写作工具

- [Windows: Texlive+Texstudio](https://jingyan.baidu.com/article/b2c186c83c9b40c46ff6ff4f.html)
- [Ubuntu: Texlive+Texmaker](https://jingyan.baidu.com/article/7c6fb4280b024180642c90e4.html)
- [Latex：基本用法、表格、公式、算法](https://blog.csdn.net/quiet_girl/article/details/72847208)
- [LaTeX 各种命令，符号](https://blog.csdn.net/garfielder007/article/details/51646604)

### 论文绘图工具

- [Visio2016](https://msdn.itellyou.cn/)
- [Matplotlib](2-code-data.md#python-可视化)

### 论文写作教程

- [刘知远_如何写一篇合格的NLP论文](https://zhuanlan.zhihu.com/p/58752815)
- [刘洋_如何写论文_V7](http://nlp.csai.tsinghua.edu.cn/~ly/talks/cwmt14_tut.pdf)
- [如何端到端地写科研论文-邱锡鹏](https://xpqiu.github.io/slides/20181019-PaperWriting.pdf)（原链接已失效）
- [论文Introduction写作其一](https://zhuanlan.zhihu.com/p/33876355), [论文Introduction写作其二](https://zhuanlan.zhihu.com/p/52494933), [论文Introduction写作其三](https://zhuanlan.zhihu.com/p/52494879)
- [毕业论文怎么写](https://zhuanlan.zhihu.com/c_179195484)
- [浅谈学术论文rebuttal](https://zhuanlan.zhihu.com/p/104298923) · [学术论文投稿与返修（Rebuttal）分享](https://zhuanlan.zhihu.com/p/344008879)
- [研之成理写作实验室](https://zhuanlan.zhihu.com/rationalscience-writing-lab)
- 智源论坛·论文写作专题报告会：[《论文写作小白的成长之路》](https://zhuanlan.zhihu.com/p/135989892) · [《谈如何写一篇合格的国际学术论文》](https://zhuanlan.zhihu.com/p/136005095) · [《计算机视觉会议论文从投稿到接收》](https://zhuanlan.zhihu.com/p/139571199)

### ResearchGo 系列

- [ResearchGo:研究生活第一帖——文献检索与管理](https://zhuanlan.zhihu.com/p/22323250?refer=wjdml)
- [ResearchGo:研究生活第二贴——文献阅读](https://zhuanlan.zhihu.com/p/22402393?refer=wjdml)
- [ResearchGo:研究生活第三帖——阅读辅助](https://zhuanlan.zhihu.com/p/22622502?refer=wjdml)
- [ResearchGo:研究生活第四帖——文献调研](https://zhuanlan.zhihu.com/p/23178836?refer=wjdml)
- [ResearchGo:研究生活第五帖——文献综述](https://zhuanlan.zhihu.com/p/23356843?refer=wjdml)
- [ResearchGo:研究生活第六帖——如何讲论文](https://zhuanlan.zhihu.com/p/23872063?refer=wjdml)
- [ResearchGo:研究生活第七帖——专利检索与申请](https://zhuanlan.zhihu.com/p/25191025)
- [ResearchGo:研究生活第八帖——写论文、做PPT、写文档必备工具集锦](https://zhuanlan.zhihu.com/p/62100815)

### 学位论文排版

- [吐血推荐收藏的学位论文排版教程（完整版）](https://zhuanlan.zhihu.com/p/52495345)
- [论文怎么写——如何修改毕业论文格式](https://zhuanlan.zhihu.com/p/35951260)

### 现代科研工具与学术出版（2024–2026）
- [OpenAlex](https://openalex.org/)：完全开放的全球学术文献与引文 API
- [Semantic Scholar](https://www.semanticscholar.org/)：AI 驱动的文献检索与引文图谱
- [Connected Papers](https://www.connectedpapers.com/)：可视化文献相似关系图
- [Litmaps](https://www.litmaps.com/)：追踪研究脉络与新论文提醒
- [Zotero](https://www.zotero.org/)：开源文献管理、PDF 批注与引文同步
- [Hugging Face Daily Papers](https://huggingface.co/papers)：每日最受关注 AI 论文与代码速览
- [Typst 官方文档](https://typst.app/docs/)：更快、更现代的 LaTeX 替代排版语言
- [Overleaf Learn LaTeX](https://www.overleaf.com/learn)：最系统的 LaTeX 在线入门教程
- [PlotNeuralNet](https://github.com/HarisIqbal88/PlotNeuralNet)：用 LaTeX/TikZ 绘制论文级网络结构图
- [Scientific Visualization Guide](https://github.com/matplotlib/cheatsheets)：论文配色与布局检查清单
- [ACL PubCheck / Paper Checklist](https://neurips.cc/public/guides/PaperChecklist)：顶会可复现性与投稿检查清单

<p align="center"><img src="../assets/readme/stage-7.webp" width="560" alt="积木楼封顶，七间房都盖好了"></p>

[← 云与工程化](6-cloud-mlops.md) · [全部章节](../README.md#chapters) · [回到首页 →](../README.md)
