<img src="../assets/readme/banner-1.webp" width="100%" alt="第 1 章 数学与信号：看懂公式，积木搭成的房间">

# 1 · 数学与信号

**Maths & signals** · 学完这一章：看懂公式

线性代数、微积分、概率，加上傅里叶与小波。后面每一章都建在它上面。

[← 首页](../README.md) · [全部章节](../README.md#chapters) · [编程与数据 →](2-code-data.md)

<details>
<summary>本章目录</summary>

- [从这里开始](#从这里开始)
- [开放资源](#开放资源)
- [书籍](#书籍)
- [信号处理](#信号处理)
  - [傅里叶变换](#傅里叶变换)
  - [小波变换](#小波变换)
  - [线性代数、微积分与优化](#线性代数微积分与优化)
  - [开源数学书单与进阶专题](#开源数学书单与进阶专题)

</details>

## 从这里开始

1. [线性代数的本质](https://www.3blue1brown.com/topics/linear-algebra)：先用动画建立几何直觉，再碰公式。
2. [Mathematics for Machine Learning](https://mml-book.github.io/)：只讲机器学习用得到的数学，前半本就够进入第 3 章。
3. [MIT 18.06 线性代数](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/)：Gilbert Strang 的完整课程，视频、习题和考卷都公开。

## 开放资源

| 资源 | 作者 | 适合什么时候读 |
| --- | --- | --- |
| [Introduction to Applied Linear Algebra](https://web.stanford.edu/~boyd/vmls/) | Boyd & Vandenberghe | 想要面向应用、少证明的线性代数，官网提供全书 PDF |
| [Immersive Linear Algebra](https://immersivemath.com/ila/index.html) | Ström 等 | 每张图都能拖动的线性代数教材 |
| [Introduction to Probability for Data Science](https://probability4datascience.com/) | Stanley Chan | 概率论与数据科学例子一起讲，附代码 |
| [Seeing Theory](https://seeing-theory.brown.edu/) | 布朗大学 | 用交互图形理解概率与统计 |
| [The Matrix Calculus You Need For Deep Learning](https://arxiv.org/abs/1802.01528) | Parr & Howard | 看不懂反向传播里的矩阵求导时 |
| [Convex Optimization](https://web.stanford.edu/~boyd/cvxbook/) | Boyd & Vandenberghe | 想弄清优化算法为什么收敛 |
| [Think DSP](https://greenteapress.com/wp/think-dsp/) | Allen Downey | 会写 Python，想从代码入手学信号处理 |
| [Linear Algebra Done Right](https://linear.axler.net/) | Sheldon Axler | 第 4 版全书免费 PDF，强调线性算子与不变子空间 |
| [MIT 18.065 矩阵方法](https://ocw.mit.edu/courses/18-065-matrix-methods-in-data-analysis-signal-processing-and-machine-learning-spring-2018/) | Gilbert Strang | 数据分析、信号处理与机器学习中的矩阵方法 |
| [The Matrix Cookbook](https://www.math.uwaterloo.ca/~hwolkowi/matrixcookbook.pdf) | Petersen & Pedersen | 矩阵求导、分解与恒等式速查手册（PDF） |
| [鸢尾花书 Visualize-ML](https://github.com/Visualize-ML) | 姜伟生 | 全彩图解数学、统计与机器学习的开源书系 |
| [Stat 110 概率论](https://projects.iq.harvard.edu/stat110) | Joe Blitzstein (Harvard) | 经典概率论公开课，附完整视频与习题 |
| [High-Dimensional Probability](https://www.math.uci.edu/~rvershyn/papers/HDP-book/HDP-book.html) | Roman Vershynin | 高维概率与随机矩阵理论（官方免费 PDF） |
| [Information Theory, Inference, and Learning Algorithms](https://www.inference.org.uk/itprnn/book.pdf) | David MacKay | 信息论、贝叶斯推断与机器学习经典（PDF） |
| [Computational Optimal Transport](https://arxiv.org/abs/1803.00567) | Peyré & Cuturi | 现代机器学习中传输距离与 Sinkhorn 方法 |
| [Data-Driven Science and Engineering](https://databookuw.com/) | Brunton & Kutz | SVD、傅里叶、小波与动力学系统建模 |
| [Think Bayes (2e)](https://allendowney.github.io/ThinkBayes2/) | Allen Downey | 用 Python 代码直觉化理解贝叶斯统计 |
| [Think Stats (3e)](https://allendowney.github.io/ThinkStats/) | Allen Downey | 面向程序员的探索性统计与假设检验 |
| [Foundations of Signal Processing](https://www.fourierandwavelets.org/) | Vetterli 等 | EPFL 信号处理、采样与小波变换权威教材 |
| [Algorithms for Optimization](https://algorithmsbook.com/optimization/) | Kochenderfer & Wheeler | 梯度法、拟牛顿、随机与无导数优化（官方 PDF） |
| [Mathematics of Deep Learning](https://arxiv.org/abs/2112.14364) | Berner 等 | 深度学习理论中的逼近、优化与泛化 |

## 书籍

| 封面 | 书名 / 课程 | 资源 | 说明 |
| :---: | --- | --- | --- |
| <img src="https://imagecollection.oss-cn-beijing.aliyuncs.com/legion/image-20230626210758913.png" width="80" alt=""> | **Introduction to Linear Algebra**<br>Gilbert Strang | 因版权原因已移除 | MIT 经典教材《线性代数导论》 |
| <img src="https://imagecollection.oss-cn-beijing.aliyuncs.com/legion/20230626211214.png" width="80" alt=""> | **Mathematics for Machine Learning**<br>Deisenroth, Faisal & Ong | [PDF](../books/MATHEMATICS_FOR_MACHINE_LEARNING.pdf) · [官网](https://mml-book.github.io/) | 《机器学习中的数学》 |
| <img src="https://imagecollection.oss-cn-beijing.aliyuncs.com/legion/20230626211702.png" width="80" alt=""> | **The Calculus Lifesaver**<br>Adrian Banner | [PDF](../books/%E6%99%AE%E6%9E%97%E6%96%AF%E9%A1%BF%E5%BE%AE%E7%A7%AF%E5%88%86%E8%AF%BB%E6%9C%AC%28%E8%8B%B1%E6%96%87%E7%89%88%29.pdf) | 《普林斯顿微积分读本》英文版，另有中译本 |

## 信号处理

### 傅里叶变换

- [傅里叶分析之掐死教程（完整版）更新于2014.06.06](https://zhuanlan.zhihu.com/p/19763358)
- [如何简明的总结傅里叶变换？](https://www.zhihu.com/question/34899574/answer/612923473)
- [从连续时间傅里叶级数到快速傅里叶变换](https://blog.csdn.net/clover13/article/details/79469851)
- [十分简明易懂的FFT（快速傅里叶变换）](https://blog.csdn.net/enjoy_pascal/article/details/81478582)
- [傅里叶级数推导过程](https://blog.csdn.net/hanxiaohu88/article/details/8245687)

### 小波变换

- [形象易懂讲解算法I——小波变换](https://zhuanlan.zhihu.com/p/22450818)
- [小波变换完美通俗讲解系列之 （一）](https://zhuanlan.zhihu.com/p/44215123) · [小波变换完美通俗讲解系列之 （二）](https://zhuanlan.zhihu.com/p/44217268)

#### 代码实践

- [MWCNN中使用的haar小波变换 pytorch](https://www.cnblogs.com/wanghui-garcia/p/12524515.html)
- [【小波变换】小波变换入门----haar小波](https://blog.csdn.net/baidu_27643275/article/details/84826773)
- [（3）小波变换原理及应用](https://blog.csdn.net/hhaowang/article/details/82909332)
- [图像处理-小波变换](https://blog.csdn.net/qq_30815237/article/details/89704855)

### 线性代数、微积分与优化
- [Essence of Calculus (3Blue1Brown)](https://www.3blue1brown.com/topics/calculus)：几何直觉理解微积分
- [Essence of Probability (3Blue1Brown)](https://www.3blue1brown.com/topics/probability)：概率与贝叶斯直觉
- [Stanford EE364a 凸优化](https://web.stanford.edu/class/ee364a/)：Boyd 官方讲义与视频
- [Datawhale joyful-stats](https://github.com/datawhalechina/joyful-stats)：中文统计入门与代码
- [Datawhale math-for-ai](https://github.com/datawhalechina/math-for-ai)：面向 AI 的数学基础
- [Numerical Linear Algebra (fast.ai)](https://github.com/fastai/numerical-linear-algebra)：面向实践的数值线性代数
- [Paul's Online Math Notes](https://tutorial.math.lamar.edu/)：微积分与微分方程清晰笔记
- [Khan Academy Linear Algebra](https://www.khanacademy.org/math/linear-algebra)：互动练习线性代数
- [Better Explained](https://betterexplained.com/)：直觉化理解 e、傅里叶与向量
- [Interactive Linear Algebra (Georgia Tech)](https://textbooks.math.gatech.edu/ila/)：带可交互 3D 图的教材
- [All of Statistics 课程主页](https://www.stat.cmu.edu/~larry/all-of-statistics/)：CMU 统计学精华
- [Probability Cheatsheet (Harvard)](https://static1.squarespace.com/static/54bf3241e4b0f0d81bf7ff36/t/55e9494fe4b011aed10e48e5/1441352015658/probability_cheatsheet.pdf)：概率论 10 页速查 PDF
- [SciPy Signal 官方教程](https://docs.scipy.org/doc/scipy/tutorial/signal.html)：滤波、频谱与重采样
- [PyWavelets 官方文档](https://pywavelets.readthedocs.io/en/latest/)：Python 离散/连续小波变换
- [Wavelet Tutorial (Torrence & Compo)](https://paos.colorado.edu/research/wavelets/)：气象与地球科学小波经典指南
- [Visualizing Information Theory (colah)](https://colah.github.io/posts/2015-09-Visual-Information/)：信息论可视化经典
- [Distill: Why Momentum Really Works](https://distill.pub/2017/momentum/)：交互图解动量优化
- [Stanford CS224n Math Review](https://web.stanford.edu/class/cs224n/readings/cs224n-2019-notes01-wordvecs1.pdf)：矩阵与概率快速复习
- [Introduction to Probability (Grinstead & Snell)](https://math.dartmouth.edu/~prob/prob/prob.pdf)：开源概率教材 PDF
- [Optimal Transport in ML (MIT)](https://github.com/PythonOT/POT)：Python 最优传输库 POT
- [CVXPY 官方文档](https://www.cvxpy.org/)：Python 凸优化建模工具
- [SymPy 官方文档](https://docs.sympy.org/latest/index.html)：Python 符号微积分与代数
- [Stanford EE263 线性动力系统](https://ee263.stanford.edu/)：Boyd 教授 SVD/最小二乘/系统辨识讲义
- [CMU 10-725 凸优化](https://www.stat.cmu.edu/~ryantibs/convexopt/)：Ryan Tibshirani 机器学习凸优化
- [MIT 18.S191 计算思维导论](https://computationalthinking.mit.edu/)：结合 Julia 与可视化的数学建模
- [Kalman and Bayesian Filters in Python](https://github.com/rlabbe/Kalman-and-Bayesian-Filters-in-Python)：卡尔曼与贝叶斯滤波交互教程
- [Visualize-ML 编程不难 (Book 1)](https://github.com/Visualize-ML/Book1_Python-For-Beginners)：鸢尾花书 Python 基础
- [Visualize-ML 数学要素 (Book 3)](https://github.com/Visualize-ML/Book3_Elements-of-Mathematics)：鸢尾花书全彩数学要素
- [Visualize-ML 矩阵力量 (Book 4)](https://github.com/Visualize-ML/Book4_Power-of-Matrix)：鸢尾花书线性代数与矩阵几何
- [Visualize-ML 统计至简 (Book 5)](https://github.com/Visualize-ML/Book5_Essentials-of-Probability-and-Statistics)：鸢尾花书概率与统计
- [Visualize-ML 数据有术 (Book 6)](https://github.com/Visualize-ML/Book6_First-Course-in-Data-Science)：鸢尾花书数据科学基础
- [Visualize-ML 可视化之美 (Book 7)](https://github.com/Visualize-ML/Book7_Visualizations-for-Machine-Learning)：鸢尾花书 ML 可视化
- [MatrixCalculus.org](https://www.matrixcalculus.org/)：在线矩阵求导计算器
- [SciPy FFT 官方教程](https://docs.scipy.org/doc/scipy/tutorial/fft.html)：快速傅里叶变换实战
- [librosa 音频与频谱分析](https://librosa.org/doc/latest/index.html)：STFT/Mel 频谱与信号特征提取
- [StatQuest 视频系列](https://statquest.org/)：直观动画讲解统计与 ML 数学
- [3Blue1Brown 傅里叶变换](https://www.3blue1brown.com/lessons/fourier-transforms)：可视化理解频域分解
- [3Blue1Brown 贝叶斯定理](https://www.3blue1brown.com/lessons/bayes-theorem)：几何面积法理解条件概率
- [3Blue1Brown 中心极限定理](https://www.3blue1brown.com/lessons/clt)：为什么正态分布无处不在
- [3Blue1Brown 卷积](https://www.3blue1brown.com/lessons/convolutions)：信号与概率中的卷积直觉
- [Seeing Theory 基础概率](https://seeing-theory.brown.edu/basic-probability/index.html)：交互式概率入门实验
- [Seeing Theory 复合概率](https://seeing-theory.brown.edu/compound-probability/index.html)：交互式贝叶斯与条件概率
- [Seeing Theory 概率分布](https://seeing-theory.brown.edu/probability-distributions/index.html)：交互式常见分布探索
- [Seeing Theory 统计推断](https://seeing-theory.brown.edu/frequentist-inference/index.html)：交互式置信区间与假设检验
- [Seeing Theory 贝叶斯推断](https://seeing-theory.brown.edu/bayesian-inference/index.html)：交互式先验到后验更新
- [Distill: Deconvolution & Checkerboard](https://distill.pub/2016/deconv-checkerboard/)：反卷积棋盘效应频域分析
- [Distill: Feature Visualization](https://distill.pub/2017/feature-visualization/)：神经元激活优化可视化
- [Probability Distribution Explorer](https://distribution-explorer.github.io/)：交互探索 30+ 常见概率分布
- [Setosa: Explained Visually](https://setosa.io/ev/)：PCA/马尔可夫链/向量交互图解
- [Linear Algebra with Python & SciPy](https://scipy-lectures.org/)：SciPy 数值计算与信号处理讲义
- [Probabilistic Programming Wiki](https://www.probabilitycourse.com/)：免费完整在线概率与随机过程教材
- [OpenIntro Statistics](https://www.openintro.org/book/os/)：开源免费统计入门教科书
- [Dive into Linear Algebra (NumPy)](https://numpy.org/doc/stable/reference/routines.linalg.html)：NumPy 线性代数官方参考
- [Stanford CS229 概率论速查](https://cs229.stanford.edu/section/cs229-prob.pdf)：机器学习必备概率复习 PDF
- [Stanford CS229 线性代数速查](https://cs229.stanford.edu/section/cs229-linalg.pdf)：机器学习必备线性代数复习 PDF

### 开源数学书单与进阶专题
- [Essence of linear algebra - 3blue1brown](https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab)
- [MIT OCW 18.06 - Gilbert Strang](https://www.youtube.com/playlist?list=PL221E2BBF13BECF6C)
- [Linear Algebra Done Right - Sheldon Axler](https://www.youtube.com/playlist?list=PLGAnmvB9m7zOBVCZBUUmSinFV0wEir2Vw)
- [The Essence of Calculus - 3blue1brown](https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr)
- [Real Analysis - Francis Su](https://www.youtube.com/playlist?list=PL0E754696F72137EC)
- [Lean Companion to Tao's Analysis I](https://github.com/teorth/analysis)
- [The Mechanics of Proof - Heather Macbeth](https://hrmacbeth.github.io/math2001)
- [Theorem Proving in Lean 4](https://leanprover.github.io/theorem_proving_in_lean4)
- [Socratica](https://www.youtube.com/playlist?list=PLi01XoE8jYoi3SgnnGorR_XOW3IcK-TP6)
- [Artin lectures](https://www.youtube.com/playlist?list=PLelIK3uylPMGzHBuR3hLMHrYfMqWWsmx5)
- [Tokieda lectures](https://www.youtube.com/playlist?list=PLTBqohhFNBE_09L0i-lf3fYXF5woAbrzJ)
- [Borcherds lectures](https://www.youtube.com/playlist?list=PL8yHsr3EFj537_iYA5QrvwhvMlpkJ1yGN)
- [Elementary Number Theory - William Stein](https://wstein.org/ent/ent.pdf)
- [Borcherds lectures](https://www.youtube.com/playlist?list=PL8yHsr3EFj53L8sMbzIhhXSAOpuZ1Fov8)
- [ICTP lectures](https://www.youtube.com/playlist?list=PLp0hSY2uBeP-MGleT2B1vWjXEa_APRc2z)
- [MIT 18.152](https://ocw.mit.edu/courses/18-152-introduction-to-partial-differential-equations-fall-2011)
- [Needham](https://www.vdgf.space)
- [Borcherds lectures](https://www.youtube.com/playlist?list=PL8yHsr3EFj51F9XZ_Ka4bLnQoxTdMx0AL)
- [Trefethen & Bau](https://epubs.siam.org/doi/10.1137/1.9781611977165)
- [Boyd Convex Optimization](https://stanford.edu/~boyd/cvxbook)
- [Milne](https://www.jmilne.org/math/CourseNotes/ANT.pdf)
- [Borcherds](https://www.youtube.com/playlist?list=PL8yHsr3EFj52Qf7lc3HHvHRdIysxEcj1H)
- [ISL - Hastie & Tibshirani](https://www.youtube.com/watch?v=5N9V07EIfIg&list=PLOg0ngHtcqbPTlZzRHA2ocQZqB1D_qZ5V)
- [SFI Introduction](https://www.complexityexplorer.org/courses/105-introduction-to-dynamical-systems-and-chaos)
- [Brunton Data-Driven](https://www.youtube.com/playlist?list=PLMrJAkhIeNNR6DzT17-MM1GHLkuYVjhyt)
- [MIT Computational Thinking (Julia)](https://computationalthinking.mit.edu/Spring21)
- [Matrix Methods in Data Analysis, Signal Processing, and Machine Learning](https://ocw.mit.edu/courses/mathematics/18-065-matrix-methods-in-data-analysis-signal-processing-and-machine-learning-spring-2018)
- [Book of Proof - Richard Hammack](https://richardhammack.github.io/BookOfProof)
- [Linear Algebra Done Right - Sheldon Axler (4th ed., free)](https://linear.axler.net/LADR4e.pdf)
- [Fourier Analysis - Steve Brunton](https://www.youtube.com/playlist?list=PLMrJAkhIeNNT_Xh3Oy0Y4LTj0Oxo8GqsC)
- [Complex Analysis - Steven Miller (Williams College)](https://www.youtube.com/playlist?list=PL71JUoXcec_mmLm9psjMKo1FYBXS9WHb7)
- [Crash Course in Complex Analysis - Steve Brunton](https://www.youtube.com/playlist?list=PLMrJAkhIeNNQBRslPb7I0yTnES981R8Cg)
- [MIT RES.6-012: Introduction to Probability](https://www.youtube.com/playlist?list=PLUl4u3cNGP60hI9ATjSFgLZpbNJ7myAg6)
- [Random Walks - Santa Fe Institute](https://www.complexityexplorer.org/courses/46-random-walks)
- [The Logic of Science by E.T. Jaynes](https://www.youtube.com/watch?v=rfKS69cIwHc&list=PL9v9IXDsJkktefQzX39wC2YG07vw7DsQ_)
- [Abstract (Modern) Algebra - Bill Kinney](https://www.youtube.com/playlist?list=PLmU0FIlJY-Mn3Pt-r5zQ_-Ar8mAnBZTf2)
- [Rings and modules - Richard E. Borcherds](https://www.youtube.com/playlist?list=PL8yHsr3EFj52XDLrmvrFDgwcf6XOm2TEE)
- [Visual Group Theory - Matthew Macauley](https://www.youtube.com/playlist?list=PLwV-9DG53NDxU337smpTwm6sef4x-SCLv)
- [Numerical Evidence That the Motion of Pluto Is Chaotic - Gerald Jay Sussman, Jack Wisdom](https://web.mit.edu/wisdom/www/pluto-chaos.pdf)
- [Mathlib4 Documentation](https://leanprover-community.github.io/mathlib4_docs)
- [100 Theorems in Lean](https://leanprover-community.github.io/100.html)
- [Functional Programming in Lean - David Thrane Christiansen](https://lean-lang.org/functional_programming_in_lean)

<p align="center"><img src="../assets/readme/stage-1.webp" width="560" alt="积木楼盖到第 1 间房，共 7 间"></p>

[← 首页](../README.md) · [全部章节](../README.md#chapters) · [编程与数据 →](2-code-data.md)
