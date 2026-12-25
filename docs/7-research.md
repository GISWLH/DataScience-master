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
- [科研写作工具箱](#科研写作工具箱)
  - [笔记工具](#笔记工具)
  - [会议与期刊](#会议与期刊)
  - [论文写作工具](#论文写作工具)
  - [论文绘图工具](#论文绘图工具)
  - [论文写作教程](#论文写作教程)
  - [ResearchGo 系列](#researchgo-系列)
  - [学位论文排版](#学位论文排版)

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

### AI 用于科学与地球系统

| 论文 | 年份 | 带来了什么 |
| --- | :---: | --- |
| [AlphaFold](https://www.nature.com/articles/s41586-021-03819-2) | 2021 | 高精度预测蛋白质结构 |
| [Pangu-Weather](https://www.nature.com/articles/s41586-023-06185-3)（[预印本](https://arxiv.org/abs/2211.02556)） | 2023 | 三维神经网络做中期天气预报 |
| [GraphCast](https://arxiv.org/abs/2212.12794) | 2022 | 用图神经网络做全球预报 |
| [Aurora: A Foundation Model for the Earth System](https://arxiv.org/abs/2405.13063) | 2024 | 天气、海浪与空气质量共用一个基础模型 |
| [AlphaEarth Foundations](https://arxiv.org/abs/2507.22291) | 2025 | 把多源遥感数据压缩成通用嵌入 |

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

<p align="center"><img src="../assets/readme/stage-7.webp" width="560" alt="积木楼封顶，七间房都盖好了"></p>

[← 云与工程化](6-cloud-mlops.md) · [全部章节](../README.md#chapters) · [回到首页 →](../README.md)
