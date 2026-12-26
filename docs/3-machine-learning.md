<img src="../assets/readme/banner-3.webp" width="100%" alt="第 3 章 机器学习：从数据里找规律，积木搭成的房间">

# 3 · 机器学习

**Machine learning** · 学完这一章：从数据里找规律

经典算法、统计学习和实战。大多数表格数据的问题，到这一章就够用了。

[← 编程与数据](2-code-data.md) · [全部章节](../README.md#chapters) · [深度学习 →](4-deep-learning.md)

<details>
<summary>本章目录</summary>

- [从这里开始](#从这里开始)
- [开放资源](#开放资源)
- [书籍](#书籍)
  - [机器学习入门](#机器学习入门)
  - [机器学习进阶](#机器学习进阶)
- [理论与实战](#理论与实战)
  - [综述与算法总结](#综述与算法总结)
  - [经典算法](#经典算法)
  - [实战](#实战)
  - [表格深度学习、AutoML 与基础模型](#表格深度学习automl-与基础模型)
  - [机器学习开源框架与库精选（Python / R）](#机器学习开源框架与库精选python--r)

</details>

## 从这里开始

1. [An Introduction to Statistical Learning](https://www.statlearning.com/)：最友好的统计学习教材，R 与 Python 两版都可免费下载。
2. [scikit-learn 用户指南](https://scikit-learn.org/stable/user_guide.html)：每个算法都有原理、代码和适用条件。
3. [Rules of Machine Learning](https://developers.google.com/machine-learning/guides/rules-of-ml)：Google 总结的 43 条工程经验，动手做项目前读一遍。

## 开放资源

| 资源 | 作者 | 适合什么时候读 |
| --- | --- | --- |
| [The Elements of Statistical Learning](https://hastie.su.domains/ElemStatLearn/) | Hastie, Tibshirani & Friedman | 读完 ISL，想看推导 |
| [Pattern Recognition and Machine Learning](https://www.microsoft.com/en-us/research/publication/pattern-recognition-machine-learning/) | Christopher Bishop | 贝叶斯视角的经典，微软研究院官方页面提供 PDF |
| [Probabilistic Machine Learning](https://probml.github.io/pml-book/) | Kevin Murphy | 需要一套覆盖到近年方法的参考书 |
| [CS229 讲义](https://cs229.stanford.edu/main_notes.pdf) | 斯坦福大学 | 想要一份紧凑、完整的数学推导 |
| [Patterns, Predictions, and Actions](https://mlstory.org/) | Hardt & Recht | 关心数据集、因果与社会影响 |
| [Interpretable Machine Learning](https://christophm.github.io/interpretable-ml-book/) | Christoph Molnar | 需要解释模型为什么这样预测 |
| [南瓜书 PumpkinBook](https://github.com/datawhalechina/pumpkin-book) | Datawhale | 西瓜书公式推不动时 |
| [XGBoost](https://arxiv.org/abs/1603.02754) | Chen & Guestrin | 表格数据的首选方法，读原论文 |
| [Gaussian Processes for Machine Learning](https://gaussianprocess.org/gpml/) | Rasmussen & Williams | 高斯过程与核方法经典，官网免费 PDF |
| [Forecasting: Principles and Practice (3e)](https://otexts.com/fpp3/) | Hyndman & Athanasopoulos | 时间序列预测权威开源教材 |
| [Causal Inference: What If](https://www.hsph.harvard.edu/miguel-hernan/causal-inference-book/) | Hernán & Robins | 因果推断标准教材（官方免费 PDF） |
| [Fairness and Machine Learning](https://fairmlbook.org/) | Barocas, Hardt & Narayanan | 算法公平性与可信机器学习开源书 |
| [Bayesian Methods for Hackers](https://github.com/CamDavidsonPilon/Probabilistic-Programming-and-Bayesian-Methods-for-Hackers) | Cameron Davidson-Pilon | 用 PyMC 概率编程学贝叶斯 |
| [The Effect](https://theeffectbook.net/) | Nick Huntington-Klein | 因果识别与研究设计通俗教材 |
| [Elements of Causal Inference](https://mitpress.mit.edu/9780262037310/elements-of-causal-inference/) | Peters, Janzing & Schölkopf | 因果发现与结构因果模型经典 |
| [CMU 10-701 机器学习](https://www.cs.cmu.edu/~mgormley/courses/10701/) | CMU | 研究生级机器学习理论与作业 |
| [Cornell CS4780 机器学习](https://www.cs.cornell.edu/courses/cs4780/) | Kilian Weinberger | 清晰的推导板书与公开课程 |
| [Approaching (Almost) Any ML Problem](https://github.com/abhishekkrthakur/approachingalmost) | Abhishek Thakur | Kaggle 竞赛工程实践开源书 |

## 书籍

### 机器学习入门

| 封面 | 书名 / 课程 | 资源 | 说明 |
| :---: | --- | --- | --- |
| <img src="https://imagecollection.oss-cn-beijing.aliyuncs.com/legion/20230626212429.png" width="80" alt=""> | **机器学习算法地图**<br>SIGAI | [PDF](../books/SIGAI0704-%E6%9C%BA%E5%99%A8%E5%AD%A6%E4%B9%A0%E7%AE%97%E6%B3%95%E5%9C%B0%E5%9B%BE.pdf) | 一图梳理机器学习算法体系 |
| <img src="https://imagecollection.oss-cn-beijing.aliyuncs.com/legion/20230626212744.png" width="80" alt=""> | **斯坦福 2014 机器学习课程笔记**<br>吴恩达课程 | [PDF](../books/%5B2014%5D%E6%9C%BA%E5%99%A8%E5%AD%A6%E4%B9%A0%E4%B8%AA%E4%BA%BA%E7%AC%94%E8%AE%B0%E5%AE%8C%E6%95%B4%E7%89%88v5.1.pdf) | 吴恩达机器学习课程个人笔记 |
| <img src="https://imagecollection.oss-cn-beijing.aliyuncs.com/legion/20230626212918.png" width="80" alt=""> | **统计学习方法**<br>李航 | [PDF](../books/%E7%BB%9F%E8%AE%A1%E5%AD%A6%E4%B9%A0%E6%96%B9%E6%B3%95.pdf) | 统计机器学习经典教材 |

### 机器学习进阶

| 封面 | 书名 / 课程 | 资源 | 说明 |
| :---: | --- | --- | --- |
| <img src="https://imagecollection.oss-cn-beijing.aliyuncs.com/legion/20230626213514.png" width="80" alt=""> | **Pattern Recognition and Machine Learning**<br>Christopher Bishop | [PDF](../books/%E6%A8%A1%E5%BC%8F%E8%AF%86%E5%88%AB%E4%B8%8E%E6%9C%BA%E5%99%A8%E5%AD%A6%E4%B9%A0PRML_Chinese_vision.pdf) | 《模式识别与机器学习》（PRML）中文版 |
| <img src="https://imagecollection.oss-cn-beijing.aliyuncs.com/legion/20230626213652.png" width="80" alt=""> | **机器学习**<br>周志华 | [PDF](../books/%E6%9C%BA%E5%99%A8%E5%AD%A6%E4%B9%A0%E5%91%A8%E5%BF%97%E5%8D%8E.pdf) | “西瓜书” |
| <img src="https://imagecollection.oss-cn-beijing.aliyuncs.com/legion/20230626213803.png" width="80" alt=""> | **Machine Learning in Action**<br>Peter Harrington | [PDF](../books/%E6%9C%BA%E5%99%A8%E5%AD%A6%E4%B9%A0%E5%AE%9E%E6%88%98_%E4%B8%AD%E6%96%87%E5%8F%8C%E9%A1%B5%E7%89%88.pdf) | 《机器学习实战》中文版 |

## 理论与实战

### 综述与算法总结

- [机器学习原理](https://github.com/shunliz/Machine-Learning):star:
- [ID3、C4.5、CART、随机森林、bagging、boosting、Adaboost、GBDT、xgboost算法总结](https://zhuanlan.zhihu.com/p/34534004)
- [数据挖掘十大算法简要说明](http://www.cnblogs.com/en-heng/p/5013995.html)（原链接已失效），[机器学习十大经典算法入门](https://blog.csdn.net/qq_42379006/article/details/80741808) · [【算法模型】轻松看懂机器学习十大常用算法](https://www.cnblogs.com/ljt1412451704/p/9678248.html)
- AdaBoost到GBDT系列
  - [当我们在谈论GBDT：从 AdaBoost 到 Gradient Boosting](https://zhuanlan.zhihu.com/p/25096501?refer=data-miner)
  - [当我们在谈论GBDT：Gradient Boosting 用于分类与回归](https://zhuanlan.zhihu.com/p/25257856?refer=data-miner)
  - [当我们在谈论GBDT：其他 Ensemble Learning 算法](https://zhuanlan.zhihu.com/p/25443980)

### 经典算法

#### 信息论

- [机器学习中的各种熵](https://zhuanlan.zhihu.com/p/35423404)
- [从香农熵到手推KL散度：纵览机器学习中的信息论](https://zhuanlan.zhihu.com/p/32985487)

#### 多层感知机（MLP）

- [多层感知机（MLP）学习与总结博客](https://blog.csdn.net/baidu_33718858/article/details/84972537)
- [多层感知机：Multi-Layer Perceptron](https://blog.csdn.net/xholes/article/details/78461164)
- [神经网络基础-多层感知器(MLP)](https://blog.csdn.net/weixin_38206214/article/details/81137911)

#### k近邻（KNN）

- [机器学习之KNN（k近邻）算法详解](https://blog.csdn.net/sinat_30353259/article/details/80901746)

#### k均值（K-means）

- [Kmeans聚类算法详解](https://blog.csdn.net/qq_32892383/article/details/80107795)

#### 朴素贝叶斯（Naive Bayesian）

- [一个例子搞清楚（先验分布/后验分布/似然估计）](https://blog.csdn.net/qq_23947237/article/details/78265026)
- [朴素贝叶斯分类器（Naive Bayesian Classifier）](https://blog.csdn.net/qq_32690999/article/details/78737393)
- [朴素贝叶斯分类器 详细解析](https://blog.csdn.net/qq_17073497/article/details/81076250)

#### 决策树（Decision Tree）

- [最常见核心的决策树算法详细介绍，含ID3、C4.5、CART:star:](https://mp.weixin.qq.com/s/lXaPZyNrgG9LBv-JHdGm9A) · [最常用的决策树算法！Random Forest、Adaboost、GBDT 算法:star:](https://mp.weixin.qq.com/s/Nl_-PdF0nHBq8yGp6AdI-Q) · [终于有人把XGBoost 和 LightGBM 讲明白了，项目中最主流的集成算法！:star:](https://mp.weixin.qq.com/s/LoX987dypDg8jbeTJMpEPQ)
- [为什么xgboost要用泰勒展开，优势在哪里](http://blog.itblood.com/4082.html)
- [Python3《机器学习实战》学习笔记（二）：决策树基础篇之让我们从相亲说起](https://blog.csdn.net/c406495762/article/details/75663451)
- [Python3《机器学习实战》学习笔记（三）：决策树实战篇之为自己配个隐形眼镜](https://blog.csdn.net/c406495762/article/details/76262487)
- [机器学习实战教程（十三）：树回归基础篇之CART算法与树剪枝](http://cuijiahua.com/blog/2017/12/ml_13_regtree_1.html)
- [《机器学习实战》基于信息论的三种决策树算法(ID3,C4.5,CART)](https://blog.csdn.net/gamer_gyt/article/details/51242815)
- [说说决策树剪枝算法](https://zhuanlan.zhihu.com/p/31404571)
- [机器学习实战 第九章 树回归](https://blog.csdn.net/namelessml/article/details/52595066)
- [决策树值ID3、C4.5实现](https://blog.csdn.net/u014688145/article/details/53212112)
- [决策树之CART实现](https://blog.csdn.net/u014688145/article/details/53326910)

#### 随机森林（Random Forest）

- [随机森林和GBDT的区别](https://blog.csdn.net/login_sonata/article/details/73929426)
- [随机森林（Random Forest）入门与实战](https://blog.csdn.net/sb19931201/article/details/52601058)
- [随机森林之特征选择](https://www.cnblogs.com/justcxtoworld/p/3447231.html)

#### 线性回归（Linear Regression）

- [线性回归最小二乘法和最大似然估计](https://blog.csdn.net/lt793843439/article/details/91392646)
- [【从入门到放弃】线性回归](https://zhuanlan.zhihu.com/p/147297924)
- [线性回归(频率学派-最大似然估计)与岭回归(贝叶斯角度-最大后验估计)的概率解释](https://blog.csdn.net/z_feng12489/article/details/101388745)
- [机器学习笔记四：线性回归回顾与logistic回归](https://blog.csdn.net/xierhacker/article/details/53316138)

#### 逻辑回归（Logistic Regression）

- [【机器学习面试总结】—— LR（逻辑回归）](https://zhuanlan.zhihu.com/p/100763009)
- [【机器学习面试题】逻辑回归篇](https://zhuanlan.zhihu.com/p/62653034)
- [极大似然概率和最小损失函数，以及正则化简介](https://www.jianshu.com/p/9d2686cd407e)
- [GLM(广义线性模型) 与 LR(逻辑回归) 详解](https://blog.csdn.net/Cdd2xd/article/details/75635688)

#### 支持向量机（SVM）

- [【机器学习面试总结】—— SVM](https://zhuanlan.zhihu.com/p/93715996)
- [SVM系列-从基础到掌握](https://zhuanlan.zhihu.com/p/61123737)
- [SVM通俗导论 July](https://github.com/Mikoto10032/DeepLearning/blob/master/books/%E6%94%AF%E6%8C%81%E5%90%91%E9%87%8F%E6%9C%BA%E9%80%9A%E4%BF%97%E5%AF%BC%E8%AE%BA%EF%BC%88%E7%90%86%E8%A7%A3SVM%E7%9A%84%E4%B8%89%E5%B1%82%E5%A2%83%E7%95%8C%EF%BC%89LaTeX%E6%9C%80%E6%96%B0%E7%89%88_2015.1.9.pdf)
- 核函数 : [机器学习有很多关于核函数的说法，核函数的定义和作用是什么？](https://www.zhihu.com/question/24627666) · [SVM中，高斯核为什么会把原始维度映射到无穷多维？](https://www.zhihu.com/question/35602879) · [svm核函数的理解和选择](https://blog.csdn.net/leonis_v/article/details/50688766) · [核函数和径向基核函数 (Radial Basis Function)--RBF](https://blog.csdn.net/huang1024rui/article/details/51510611) · [SVM核函数](https://blog.csdn.net/xiaowei_cqu/article/details/35993729)

#### 提升方法（Adaboost）

- [当我们在谈论GBDT：从 AdaBoost 到 Gradient Boosting](https://zhuanlan.zhihu.com/p/25096501)

#### 梯度提升决策树（GBDT）

- [LightGBM大战XGBoost](https://zhuanlan.zhihu.com/p/35645973)
- [概述XGBoost、Light GBM和CatBoost的同与不同](https://zhuanlan.zhihu.com/p/34698733) · [XGBoost、LightGBM、Catboost总结](https://www.cnblogs.com/lvdongjie/p/11391245.html) · [XGBoost、Light GBM和CatBoost的参数及性能比较](https://zhuanlan.zhihu.com/p/34698733)
- [梯度提升决策树](https://zhuanlan.zhihu.com/p/36339161)
- [GBDT原理及应用](https://zhuanlan.zhihu.com/p/30339807)
- [XGBOOST原理篇](https://zhuanlan.zhihu.com/p/31654000)
- [xgboost入门与实战（原理篇）](https://blog.csdn.net/sb19931201/article/details/52557382) · [xgboost入门与实战（实战调参篇）](https://blog.csdn.net/sb19931201/article/details/52577592)
- [【干货合集】通俗理解kaggle比赛大杀器xgboost](https://zhuanlan.zhihu.com/p/41417638)
- [GBDT分类的原理及Python实现](https://blog.csdn.net/bf02jgtrs00xktcx/article/details/82719765)
- [GBDT原理及利用GBDT构造新的特征-Python实现](https://blog.csdn.net/shine19930820/article/details/71713680)
- [Python+GBDT算法实战——预测实现100%准确率](https://www.jianshu.com/p/47e73a985ba1)
- [xgboost之近似分位数算法（直方图算法）详解](https://blog.csdn.net/m0_37870649/article/details/104561431)

#### EM（期望最大化）

- [人人都懂的EM算法 ](https://zhuanlan.zhihu.com/p/36331115)
- [EM算法入门文章](https://zhuanlan.zhihu.com/p/61768577)

#### 高斯混合模型（GMM）

- [高斯混合模型与EM算法的数学原理及应用实例](https://zhuanlan.zhihu.com/p/67107370)
- [高斯混合模型（GMM）](https://zhuanlan.zhihu.com/p/30483076)

#### 马尔科夫决策过程（MDP）

- [马尔科夫决策过程之Markov Processes（马尔科夫过程）](https://zhuanlan.zhihu.com/p/35124726)
- [马尔科夫决策过程之Markov Reward Process（马尔科夫奖励过程）](https://zhuanlan.zhihu.com/p/35231424)
- [马尔科夫决策过程之Bellman Equation（贝尔曼方程）](https://zhuanlan.zhihu.com/p/35261164)
- [马尔科夫决策过程之Markov Decision Process(马尔科夫决策过程)](https://zhuanlan.zhihu.com/p/35354956)
- [马尔科夫决策过程之最优价值函数与最优策略](https://zhuanlan.zhihu.com/p/35373905)

#### 条件随机场（CRF, 判别式模型）

- [如何轻松愉快地理解条件随机场](https://zhuanlan.zhihu.com/p/104562658)
- [如何用简单易懂的例子解释条件随机场（CRF）模型？它和HMM有什么区别？](https://www.zhihu.com/question/35866596)
- [HMM ,MHMM,CRF 优缺点与区别](https://blog.csdn.net/u013378306/article/details/55213029)

#### 降维算法

- [数据降维算法-从PCA到LargeVis](https://zhuanlan.zhihu.com/p/62470700)
- [12种降维方法终极指南（含Python代码）](https://zhuanlan.zhihu.com/p/43225794)

#### 主成分分析（PCA）

- [主成分分析（PCA）原理详解](https://blog.csdn.net/program_developer/article/details/80632779)
- [图文并茂的PCA教程](https://blog.csdn.net/hustqb/article/details/78394058)
- [PCA数学原理](http://www.360doc.com/content/13/1124/02/9482_331688889.shtml)

#### 奇异值分解（SVD）

- [强大的矩阵奇异值分解(SVD)及其应用](https://www.cnblogs.com/LeftNotEasy/archive/2011/01/19/svd-and-applications.html)
- [奇异值分解（SVD）](https://zhuanlan.zhihu.com/p/29846048)
- [奇异值分解(SVD)原理详解及推导](https://blog.csdn.net/zhongkejingwang/article/details/43053513)
- [SVD在推荐系统中的应用详解以及算法推导](https://blog.csdn.net/zhongkejingwang/article/details/43083603)

#### 线性判别分析（LDA）

- [教科书上的LDA为什么长这个样子？](https://zhuanlan.zhihu.com/p/42238953)

#### 标签传播算法（Label Propagation Algorithm）

- [标签传播算法（Label Propagation）及Python实现](https://blog.csdn.net/zouxy09/article/details/49105265)
  - [参考资料](https://github.com/Mikoto10032/DeepLearning/blob/master/books/Semi-Supervised%20Learning%20with%20Graphs.pdf)

#### 蒙特卡洛树搜索（MCTS）

- [蒙特卡洛树搜索入门指南](https://zhuanlan.zhihu.com/p/34950988)

#### 集成（Ensemble）

- [集成学习之bagging,stacking,boosting概念理解](https://zhuanlan.zhihu.com/p/41809927) · [Bagging和Boosting的总结](https://www.zhihu.com/follow)
- [集成学习法之bagging方法和boosting方法](https://blog.csdn.net/qq_30189255/article/details/51532442)
- [Bagging,Boosting,Stacking](https://blog.csdn.net/Mr_tyting/article/details/72957853) · [常用的模型集成方法介绍：bagging、boosting 、stacking](https://zhuanlan.zhihu.com/p/65888174)

#### t分布随机邻居嵌入（TSNE）

- [流形学习-高维数据的降维与可视化](https://blog.csdn.net/u012162613/article/details/45920827)
- [tSNE](https://blog.csdn.net/flyingzhan/article/details/79521765)
- [使用t-SNE可视化图像embedding](https://zhuanlan.zhihu.com/p/81400277)

#### 谱聚类（Spectral Clustering）

- [谱聚类（Spectral Clustering）算法介绍](https://blog.csdn.net/qq_24519677/article/details/82291867)
- [聚类5--谱和谱聚类](https://blog.csdn.net/xueyingxue001/article/details/51966980)

#### 异常点检测

- [数据挖掘中常见的「异常检测」算法有哪些？](https://www.zhihu.com/question/280696035/answer/417091151)
- [异常点检测算法综述](https://zhuanlan.zhihu.com/p/30169110)
- [异常检测的N种方法，其中有一个你一定想不到](https://mp.weixin.qq.com/s/RYLlUJiYbWqGIhzflbRGEg)
- [异常检测资源汇总：anomaly-detection-resources](https://zhuanlan.zhihu.com/p/158349346)

### 实战

- [机器学习中，有哪些特征选择的工程方法？](https://www.zhihu.com/question/28641663) · [机器学习（四）：数据预处理--特征工程概述](https://zhuanlan.zhihu.com/p/103070096) · [特征工程完全手册 - 从预处理、构造、选择、降维、不平衡处理，到放弃](https://zhuanlan.zhihu.com/p/94994902) · [特征工程中的「归一化」有什么作用](https://www.zhihu.com/question/20455227)
- [15分钟带你入门sklearn与机器学习——分类算法篇](https://mp.weixin.qq.com/s?__biz=Mzg5NzAxMDgwNg==&mid=2247484110&idx=1&sn=b016e270d7b7707e6ad41a81ca45fc28&chksm=c0791fd7f70e96c103a8a2aebee166ce14f5648b3b889dd85dd9786f48b6b8269f11e5e27e1c&scene=21#wechat_redirect) · [如何为你的回归问题选择最合适的机器学习方法？](https://zhuanlan.zhihu.com/p/62034592)
- [十分钟上手sklearn：安装，获取数据，数据预处理](https://zhuanlan.zhihu.com/p/105039597) · [十分钟上手sklearn：特征提取，常用模型，交叉验证](https://zhuanlan.zhihu.com/p/105041301)
- [MachineLearning_Python](https://github.com/lawlite19/MachineLearning_Python)
- [Machine Learning Course with Python](https://github.com/machinelearningmindset/machine-learning-course)
- [Statistical-Learning-Method_Code](https://github.com/Dod-o/Statistical-Learning-Method_Code)
- [Python3机器学习](https://blog.csdn.net/c406495762/column/info/16415)
- [含大牛总结的分类模型一般需要调节的参数](https://www.jianshu.com/p/9d2452fc93c2)

### 表格深度学习、AutoML 与基础模型
- [LightGBM](https://lightgbm.readthedocs.io/)：微软高效直方图梯度提升框架
- [CatBoost](https://catboost.ai/)：原生支持类别特征的梯度提升树
- [Optuna](https://optuna.org/)：现代超参数自动优化框架
- [AutoGluon](https://auto.gluon.ai/)：表格/多模态高性能 AutoML 工具包
- [FLAML](https://microsoft.github.io/FLAML/)：微软轻量快速 AutoML 库
- [TabNet (arXiv:1908.07442)](https://arxiv.org/abs/1908.07442)：注意力驱动的表格神经网络
- [FT-Transformer (arXiv:2106.11959)](https://arxiv.org/abs/2106.11959)：系统评估深度学习在表格数据上的表现
- [Why Trees Outperform DL on Tabular Data (arXiv:2207.08815)](https://arxiv.org/abs/2207.08815)：树模型与神经网络表格基准对比
- [TabPFN (arXiv:2207.01848)](https://arxiv.org/abs/2207.01848)：基于上下文学习的表格基础模型
- [TabPFN-v2 (Nature 2025)](https://www.nature.com/articles/s41586-024-08328-6)：新一代小样本表格基础模型
- [PyOD 异常检测工具包](https://pyod.readthedocs.io/)：覆盖 50+ 异常检测算法的 Python 库
- [UMAP (arXiv:1802.03426)](https://arxiv.org/abs/1802.03426)：比 t-SNE 更快保持全局结构的降维
- [PaCMAP](https://github.com/YingfanWang/PaCMAP)：兼顾局部与全局拓扑的降维方法
- [SHAP (arXiv:1705.07874)](https://arxiv.org/abs/1705.07874)：Shapley 值可解释性统一框架
- [LIME](https://github.com/marcotcr/lime)：局部代理可解释性库
- [MAPIE 共形预测](https://mapie.readthedocs.io/)：提供分布无关不确定性区间
- [A Gentle Introduction to Conformal Prediction (arXiv:2107.07511)](https://arxiv.org/abs/2107.07511)：共形预测最佳入门综述
- [PyMC 概率编程](https://www.pymc.io/)：Python 贝叶斯建模与 MCMC
- [Stan 统计建模平台](https://mc-stan.org/)：哈密顿蒙特卡洛概率推断
- [GPyTorch](https://gpytorch.ai/)：GPU 加速的可扩展高斯过程
- [DoWhy](https://www.pywhy.org/dowhy/)：因果推断四步法统一库
- [EconML](https://econml.azurewebsites.net/)：异质处理效应估计库
- [DoubleML](https://docs.doubleml.org/)：双重机器学习因果估计
- [Nixtla StatsForecast](https://nixtlaverse.nixtla.io/statsforecast/)：极速统计时间序列预测
- [Darts](https://unit8co.github.io/darts/)：统一时间序列预测与异常检测库
- [sktime](https://www.sktime.net/)：兼容 sklearn 的时序建模框架
- [imbalanced-learn](https://imbalanced-learn.org/)：类别不平衡重采样与评估工具
- [cleanlab](https://docs.cleanlab.ai/)：数据中心 AI：自动发现标签错误
- [fairlearn](https://fairlearn.org/)：微软机器学习公平性评估与缓解
- [category_encoders](https://contrib.scikit-learn.org/category_encoders/)：15+ 类别特征编码器
- [Feature-engine](https://feature-engine.trainindata.com/)：sklearn 兼容的特征工程流水线
- [tsfresh](https://tsfresh.readthedocs.io/)：时间序列自动特征提取库
- [lifelines](https://lifelines.readthedocs.io/)：Python 生存分析标准库
- [Yellowbrick](https://www.scikit-yb.org/)：机器学习模型诊断可视化
- [mlxtend](https://rasbt.github.io/mlxtend/)：Raschka 的集成/关联规则/评估工具
- [River](https://riverml.xyz/)：在线/流式机器学习库
- [Evidently AI](https://www.evidentlyai.com/)：数据漂移检测与 ML 质量监控

### 机器学习开源框架与库精选（Python / R）
- [LightlyTrain](https://github.com/lightly-ai/lightly-train)：Pretrain computer vision models on unlabeled data for indust
- [Scikit-Image](https://github.com/scikit-image/scikit-image)：A collection of algorithms for image processing in Python.
- [Scikit-Opt](https://github.com/guofei9987/scikit-opt)：Swarm Intelligence in Python (Genetic Algorithm, Particle Sw
- [SimpleCV](http://simplecv.org)：An open source computer vision framework that gives access t
- [Vigranumpy](https://github.com/ukoethe/vigra)：Python bindings for the VIGRA C++ computer vision library.
- [OpenFace](https://cmusatyalab.github.io/openface)：Free and open source face recognition with deep neural netwo
- [PCV](https://github.com/jesolem/PCV)：Open source Python module for computer vision. **[Deprecated
- [face_recognition](https://github.com/ageitgey/face_recognition)：Face recognition library that recognizes and manipulates fac
- [deepface](https://github.com/serengil/deepface)：A lightweight face recognition and facial attribute analysis
- [retinaface](https://github.com/serengil/retinaface)：deep learning based cutting-edge facial detector for Python 
- [dockerface](https://github.com/natanielruiz/dockerface)：Easy to install and use deep learning Faster R-CNN face dete
- [Detectron](https://github.com/facebookresearch/Detectron)：FAIR's software system that implements state-of-the-art obje
- [detectron2](https://github.com/facebookresearch/detectron2)：FAIR's next-generation research platform for object detectio
- [albumentations](https://github.com/albu/albumentations)：А fast and framework agnostic image augmentation library tha
- [pytessarct](https://github.com/madmaze/pytesseract)：Python-tesseract is an optical character recognition (OCR) t
- [imutils](https://github.com/jrosebr1/imutils)：A library containing Convenience functions to make basic ima
- [PyTorchCV](https://github.com/donnyyou/PyTorchCV)：A PyTorch-Based Framework for Deep Learning in Computer Visi
- [joliGEN](https://github.com/jolibrain/joliGEN)：Generative AI Image Toolset with GANs and Diffusion for Real
- [Gempix2](https://gempix2.site)：Free production platform for text-to-image generation using 
- [Self-supervised learning](https://pytorch-lightning-bolts.readthedocs.io/en/latest/self_supervised_models.html)
- [neural-style-pt](https://github.com/ProGamerGov/neural-style-pt)：A PyTorch implementation of Justin Johnson's neural-style (n
- [Detecto](https://github.com/alankbi/detecto)：Train and run a computer vision model with 5-10 lines of cod
- [neural-dream](https://github.com/ProGamerGov/neural-dream)：A PyTorch implementation of DeepDream.
- [Openpose](https://github.com/CMU-Perceptual-Computing-Lab/openpose)：A real-time multi-person keypoint detection library for body
- [Deep High-Resolution-Net](https://github.com/leoxiaobin/deep-high-resolution-net.pytorch)：A PyTorch implementation of CVPR2019 paper "Deep High-Resolu
- [TF-GAN](https://github.com/tensorflow/gan)：TF-GAN is a lightweight library for training and evaluating 
- [dream-creator](https://github.com/ProGamerGov/dream-creator)：A PyTorch implementation of DeepDream. Allows individuals to
- [Lucent](https://github.com/greentfrapp/lucent)：Tensorflow and OpenAI Clarity's Lucid adapted for PyTorch.
- [lightly](https://github.com/lightly-ai/lightly)：Lightly is a computer vision framework for self-supervised l
- [Learnergy](https://github.com/gugarosa/learnergy)：Energy-based machine learning models built upon PyTorch.
- [OpenVisionAPI](https://github.com/openvisionapi)：Open source computer vision API based on open source models.
- [IoT Owl](https://github.com/Ret2Me/IoT-Owl)：Light face detection and recognition system with huge possib
- [Exadel CompreFace](https://github.com/exadel-inc/CompreFace)：face recognition system that can be easily integrated into a
- [computer-vision-in-action](https://github.com/Charmve/computer-vision-in-action)：as known as ``L0CV``, is a new generation of computer vision
- [timm](https://github.com/rwightman/pytorch-image-models)：PyTorch image models, scripts, pretrained weights -- ResNet,
- [segmentation_models.pytorch](https://github.com/qubvel/segmentation_models.pytorch)：A PyTorch-based toolkit that offers pre-trained segmentation
- [segmentation_models](https://github.com/qubvel/segmentation_models)：A TensorFlow Keras-based toolkit that offers pre-trained seg
- [MLX](https://github.com/ml-explore/mlx)：MLX is an array framework for machine learning on Apple sili
- [YOLO Annotator](https://github.com/ILYAGRISH/yolo-annotator)：Offline desktop tool (PyQt6) for labeling images: boxes, pol
- [pkuseg-python](https://github.com/lancopku/pkuseg-python)：A better version of Jieba, developed by Peking University.
- [NLTK](https://www.nltk.org)：A leading platform for building Python programs to work with
- [Pattern](https://github.com/clips/pattern)：A web mining module for the Python programming language. It 
- [Quepy](https://github.com/machinalis/quepy)：A python framework to transform natural language questions t
- [TextBlob](http://textblob.readthedocs.io/en/dev)：Providing a consistent API for diving into common natural la
- [YAlign](https://github.com/machinalis/yalign)：A sentence aligner, a friendly tool for extracting parallel 
- [jieba](https://github.com/fxsjy/jieba#jieba-1)：Chinese Words Segmentation Utilities.
- [SnowNLP](https://github.com/isnowfy/snownlp)：A library for processing Chinese text.
- [spammy](https://github.com/tasdikrahman/spammy)：A library for email Spam filtering built on top of NLTK
- [loso](https://github.com/fangpenlin/loso)：Another Chinese segmentation library. **[Deprecated]**
- [genius](https://github.com/duanhongyi/genius)：A Chinese segment based on Conditional Random Field.
- [KoNLPy](http://konlpy.org)：A Python package for Korean natural language processing.
- [nut](https://github.com/pprett/nut)：Natural language Understanding Toolkit. **[Deprecated]**
- [Rosetta](https://github.com/columbia-applied-data-science/rosetta)：Text processing tools and wrappers (e.g. Vowpal Wabbit)
- [BLLIP Parser](https://pypi.org/project/bllipparser)：Python bindings for the BLLIP Natural Language Parser (also 
- [PyNLPl](https://github.com/proycon/pynlpl)：Python Natural Language Processing Library. General purpose 
- [PySS3](https://github.com/sergioburdisso/pyss3)：Python package that implements a novel white-box machine lea
- [python-ucto](https://github.com/proycon/python-ucto)：Python binding to ucto (a unicode-aware rule-based tokenizer
- [python-frog](https://github.com/proycon/python-frog)：Python binding to Frog, an NLP suite for Dutch. (pos tagging
- [python-zpar](https://github.com/EducationalTestingService/python-zpar)：Python bindings for [ZPar](https://github.com/frcchang/zpar)
- [colibri-core](https://github.com/proycon/colibri-core)：Python binding to C++ library for extracting and working wit
- [spaCy](https://github.com/explosion/spaCy)：Industrial strength NLP with Python and Cython.
- [PyStanfordDependencies](https://github.com/dmcc/PyStanfordDependencies)：Python interface for converting Penn Treebank trees to Stanf
- [Distance](https://github.com/doukremt/distance)：Levenshtein and Hamming distance computation. **[Deprecated]
- [Fuzzy Wuzzy](https://github.com/seatgeek/fuzzywuzzy)：Fuzzy String Matching in Python.
- [Neofuzz](https://github.com/x-tabdeveloping/neofuzz)：Blazing fast, lightweight and customizable fuzzy and semanti
- [jellyfish](https://github.com/jamesturk/jellyfish)：a python library for doing approximate and phonetic matching
- [editdistance](https://pypi.org/project/editdistance)：fast implementation of edit distance.
- [textacy](https://github.com/chartbeat-labs/textacy)：higher-level NLP built on Spacy.
- [stanford-corenlp-python](https://github.com/dasmith/stanford-corenlp-python)：Python wrapper for [Stanford CoreNLP](https://github.com/sta
- [CLTK](https://github.com/cltk/cltk)：The Classical Language Toolkit.
- [Rasa](https://github.com/RasaHQ/rasa)：A "machine learning framework to automate text-and voice-bas
- [yase](https://github.com/PPACI/yase)：Transcode sentence (or other sequence) to list of word vecto
- [Polyglot](https://github.com/aboSamoor/polyglot)：Multilingual text (NLP) processing toolkit.
- [DrQA](https://github.com/facebookresearch/DrQA)：Reading Wikipedia to answer open-domain questions.
- [Dedupe](https://github.com/dedupeio/dedupe)：A python library for accurate and scalable fuzzy matching, r
- [Snips NLU](https://github.com/snipsco/snips-nlu)：Natural Language Understanding library for intent classifica
- [NeuroNER](https://github.com/Franck-Dernoncourt/NeuroNER)：Named-entity recognition using neural networks providing sta
- [DeepPavlov](https://github.com/deepmipt/DeepPavlov)：conversational AI library with many pre-trained Russian NLP 
- [BigARTM](https://github.com/bigartm/bigartm)：topic modelling platform.
- [NALP](https://github.com/gugarosa/nalp)：A Natural Adversarial Language Processing framework built ov
- [DL Translate](https://github.com/xhlulu/dl-translate)：A deep learning-based translation library between 50 languag
- [Haystack](https://github.com/deepset-ai/haystack)：A framework for building industrial-strength applications wi
- [CometLLM](https://github.com/comet-ml/comet-llm)：Track, log, visualize and evaluate your LLM prompts and prom
- [NobodyWho](https://github.com/nobodywho-ooo/nobodywho)：The simplest way to run an LLM locally. Supports tool callin
- [Transformers](https://github.com/huggingface/transformers)：A deep learning library containing thousands of pre-trained 
- [TextCL](https://github.com/alinapetukhova/textcl)：Text preprocessing package for use in NLP tasks.
- [VeritasGraph](https://github.com/bibinprathap/VeritasGraph)：Enterprise-Grade Graph RAG for Secure, On-Premise AI with Ve
- [yasbd-lib](https://github.com/speedyk-005/yasbd-lib)：High-accuracy, rule-based sentence boundary detector (SBD) w
- [SlopTotal](https://github.com/pablocaeg/sloptotal)：Self-hosted detector for AI-generated text that combines 23 
- [Lipi](https://github.com/A35-777/lipi)：Offline language identification and word-span code-mixing li
- [autofit2](https://github.com/neospe/autofit2)：Few-shot text classification with sentence-transformers: con
- [ray3.run](https://ray3.run)：AI-powered tools and applications for developers and busines
- [Aim](https://github.com/aimhubio/aim)：> An easy-to-use & supercharged open-source AI metadata trac
- [RexMex](https://github.com/AstraZeneca/rexmex)：> A general purpose recommender metrics library for fair eva
- [ChemicalX](https://github.com/AstraZeneca/chemicalx)：> A PyTorch based deep learning library for drug pair scorin
- [Microsoft ML for Apache Spark](https://github.com/Azure/mmlspark)：> A distributed machine learning framework Apache Spark
- [Shapley](https://github.com/benedekrozemberczki/shapley)：> A data-driven framework to quantify the value of classifie
- [igel](https://github.com/nidhaloff/igel)：> A delightful machine learning tool that allows you to trai
- [ML Model building](https://github.com/Shanky-21/Machine_learning)：> A Repository Containing Classification, Clustering, Regres
- [ML/DL project template](https://github.com/PyTorchLightning/deep-learning-project-template)
- [PyTorch Frame](https://github.com/pyg-team/pytorch-frame)：> A Modular Framework for Multi-Modal Tabular Learning.
- [PyTorch Geometric](https://github.com/pyg-team/pytorch_geometric)：> Graph Neural Network Library for PyTorch.
- [PyTorch Geometric Temporal](https://github.com/benedekrozemberczki/pytorch_geometric_temporal)：> A temporal extension of PyTorch Geometric for dynamic grap
- [Little Ball of Fur](https://github.com/benedekrozemberczki/littleballoffur)：> A graph sampling extension library for NetworkX with a Sci
- [Karate Club](https://github.com/benedekrozemberczki/karateclub)：> An unsupervised machine learning extension library for Net
- [Auto_ViML](https://github.com/AutoViML/Auto_ViML)：> Automatically Build Variant Interpretable ML models fast! 
- [PyOD](https://github.com/yzhao062/pyod)：> Python Outlier Detection, comprehensive and scalable Pytho
- [steppy](https://github.com/neptune-ml/steppy)：> Lightweight, Python library for fast and reproducible mach
- [steppy-toolkit](https://github.com/neptune-ml/steppy-toolkit)：> Curated collection of the neural networks, transformers an
- [mojolearn](https://github.com/mojolearn/mojolearn)：GPU machine learning implemented in Mojo with Python binding
- [CNTK](https://github.com/Microsoft/CNTK)：Microsoft Cognitive Toolkit (CNTK), an open source deep-lear
- [Couler](https://github.com/couler-proj/couler)：Unified interface for constructing and managing machine lear
- [auto_ml](https://github.com/ClimbsRocks/auto_ml)：Automated machine learning for production and analytics. Let
- [dtaidistance](https://github.com/wannesm/dtaidistance)：High performance library for time series distances (DTW) and
- [einops](https://github.com/arogozhnikov/einops)：Deep learning operations reinvented (for pytorch, tensorflow
- [machine learning](https://github.com/jeff1evesque/machine-learning)：automated build consisting of a [web-interface](https://gith
- [XGBoost](https://github.com/dmlc/xgboost)：Python bindings for eXtreme Gradient Boosting (Tree) Library
- [InterpretML](https://github.com/interpretml/interpret)：InterpretML implements the Explainable Boosting Machine (EBM
- [pyinterpret](https://github.com/mowne67/pyinterpret)：Unified API for SHAP, LIME, permutation importance, and part
- [ChefBoost](https://github.com/serengil/chefboost)：a lightweight decision tree framework for Python with catego
- [Apache SINGA](https://singa.apache.org)：An Apache Incubating project for developing an open source m
- [MLlib in Apache Spark](http://spark.apache.org/docs/latest/mllib-guide.html)：Distributed machine learning library in Spark
- [Hydrosphere Mist](https://github.com/Hydrospheredata/mist)：A service for deployment Apache Spark MLLib machine learning
- [Towhee](https://towhee.io)：A Python module that encode unstructured data into embedding
- [scikit-learn](https://scikit-learn.org)：A Python module for machine learning built on top of SciPy.
- [metric-learn](https://github.com/metric-learn/metric-learn)：A Python module for metric learning.
- [MCP Memory Service](https://github.com/doobidoo/mcp-memory-service)：Universal memory service with semantic search, autonomous co
- [OpenMetricLearning](https://github.com/OML-Team/open-metric-learning)：A PyTorch-based framework to train and validate the models p
- [Intel(R) Extension for Scikit-learn](https://github.com/intel/scikit-learn-intelex)：A seamless way to speed up your Scikit-learn applications wi
- [astroML](https://www.astroml.org)：Machine Learning and Data Mining for Astronomy.
- [graphlab-create](https://turi.com/products/create/docs)：A library with various machine learning models (regression, 
- [BigML](https://bigml.com)：A library that contacts external servers.
- [Neurolink](https://github.com/juspay/neurolink)：Enterprise-grade LLM integration framework for building prod
- [NuPIC](https://github.com/numenta/nupic)：Numenta Platform for Intelligent Computing.
- [Pylearn2](https://github.com/lisa-lab/pylearn2)：A Machine Learning library based on [Theano](https://github.
- [keras](https://github.com/keras-team/keras)：High-level neural networks frontend for [TensorFlow](https:/
- [Lasagne](https://github.com/Lasagne/Lasagne)：Lightweight library to build and train neural networks in Th
- [hebel](https://github.com/hannes-brt/hebel)：GPU-Accelerated Deep Learning Library in Python. **[Deprecat
- [Chainer](https://github.com/chainer/chainer)：Flexible neural network framework.
- [prophet](https://facebook.github.io/prophet)：Fast and automated time series forecasting framework by Face
- [skforecast](https://github.com/skforecast/skforecast)：Python library for time series forecasting using machine lea
- [Feature-engine](https://github.com/feature-engine/feature_engine)：Open source library with an exhaustive battery of feature en
- [PhilanthroPy](https://github.com/PhilanthroPy-Project/PhilanthroPy)：A scikit-learn native toolkit for nonprofit and academic-med
- [gensim](https://github.com/RaRe-Technologies/gensim)：Topic Modelling for Humans.
- [Gower Express](https://github.com/momonga-ml/gower-express.git)：The Fastest Gower Distance Implementation for Python. GPU-ac
- [tweetopic](https://centre-for-humanities-computing.github.io/tweetopic)：Blazing fast short-text-topic-modelling for Python.
- [topicwizard](https://github.com/x-tabdeveloping/topic-wizard)：Interactive topic model visualization/interpretation framewo
- [topik](https://github.com/ContinuumIO/topik)：Topic modelling toolkit. **[Deprecated]**
- [PyBrain](https://github.com/pybrain/pybrain)：Another Python Machine Learning Library.
- [Brainstorm](https://github.com/IDSIA/brainstorm)：Fast, flexible and fun neural networks. This is the successo
- [Surprise](https://surpriselib.com)：A scikit for building and analyzing recommender systems.
- [implicit](https://implicit.readthedocs.io/en/latest/quickstart.html)：Fast Python Collaborative Filtering for Implicit Datasets.
- [LightFM](https://making.lyst.com/lightfm/docs/home.html)：A Python implementation of a number of popular recommendatio
- [Crab](https://github.com/muricoca/crab)：A flexible, fast recommender engine. **[Deprecated]**
- [python-recsys](https://github.com/ocelma/python-recsys)：A Python library for implementing a Recommender System.
- [thinking bayes](https://github.com/AllenDowney/ThinkBayes)：Book on Bayesian Analysis.
- [Image-to-Image Translation with Conditional Adversarial Networks](https://github.com/williamFalcon/pix2pix-keras)：Implementation of image to image (pix2pix) translation from 
- [Restricted Boltzmann Machines](https://github.com/echen/restricted-boltzmann-machines)：Restricted Boltzmann Machines in Python. [DEEP LEARNING]
- [Bolt](https://github.com/pprett/bolt)：Bolt Online Learning Toolbox. **[Deprecated]**
- [CoverTree](https://github.com/patvarilly/CoverTree)：Python implementation of cover trees, near-drop-in replaceme
- [nilearn](https://github.com/nilearn/nilearn)：Machine learning for NeuroImaging in Python.
- [neuropredict](https://github.com/raamana/neuropredict)：Aimed at novice machine learners and non-expert programmers,
- [imbalanced-learn](https://imbalanced-learn.org/stable)：Python module to perform under sampling and oversampling wit
- [imbalanced-ensemble](https://github.com/ZhiningLiu1998/imbalanced-ensemble)：Python toolbox for quick implementation, modification, evalu
- [Shogun](https://github.com/shogun-toolbox/shogun)：The Shogun Machine Learning Toolbox.
- [Pyevolve](https://github.com/perone/Pyevolve)：Genetic algorithm framework. **[Deprecated]**
- [Caffe](https://github.com/BVLC/caffe)：A deep learning framework developed with cleanliness, readab
- [breze](https://github.com/breze-no-salt/breze)：Theano based library for deep and recurrent neural networks.
- [Cortex](https://github.com/cortexlabs/cortex)：Open source platform for deploying machine learning models i
- [pyhsmm](https://github.com/mattjj/pyhsmm)：library for approximate unsupervised inference in Bayesian H
- [SKLL](https://github.com/EducationalTestingService/skll)：A wrapper around scikit-learn that makes it simpler to condu
- [neurolab](https://github.com/zueve/neurolab)
- [Spearmint](https://github.com/HIPS/Spearmint)：Spearmint is a package to perform Bayesian optimization acco
- [Pebl](https://github.com/abhik/pebl)：Python Environment for Bayesian Learning. **[Deprecated]**
- [Theano](https://github.com/Theano/Theano)：Optimizing GPU-meta-programming code generating array orient
- [TensorFlow](https://github.com/tensorflow/tensorflow)：Open source software library for numerical computation using
- [pomegranate](https://github.com/jmschrei/pomegranate)：Hidden Markov Models for Python, implemented in Cython for s
- [python-timbl](https://github.com/proycon/python-timbl)：A Python extension module wrapping the full TiMBL C++ progra
- [deap](https://github.com/deap/deap)：Evolutionary algorithm framework.
- [pydeep](https://github.com/andersbll/deeppy)：Deep Learning In Python. **[Deprecated]**
- [mlxtend](https://github.com/rasbt/mlxtend)：A library consisting of useful tools for data science and ma
- [neon](https://github.com/NervanaSystems/neon)：Nervana's [high-performance](https://github.com/soumith/conv
- [Optunity](https://optunity.readthedocs.io/en/latest)：A library dedicated to automated hyperparameter optimization
- [Neural Networks and Deep Learning](https://github.com/mnielsen/neural-networks-and-deep-learning)：Code samples for my book "Neural Networks and Deep Learning"
- [Annoy](https://github.com/spotify/annoy)：Approximate nearest neighbours implementation.

<p align="center"><img src="../assets/readme/stage-3.webp" width="560" alt="积木楼盖到第 3 间房，共 7 间"></p>

[← 编程与数据](2-code-data.md) · [全部章节](../README.md#chapters) · [深度学习 →](4-deep-learning.md)
