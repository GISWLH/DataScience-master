<img src="../assets/readme/banner-2.webp" width="100%" alt="第 2 章 编程与数据：让数据听话，积木搭成的房间">

# 2 · 编程与数据

**Code & data** · 学完这一章：让数据听话

用 Python 或 R 读数据、清洗、画图，也包括地理与气象数据。

[← 数学与信号](1-math-signals.md) · [全部章节](../README.md#chapters) · [机器学习 →](3-machine-learning.md)

<details>
<summary>本章目录</summary>

- [从这里开始](#从这里开始)
- [开放资源](#开放资源)
  - [地理与气象](#地理与气象)
- [书籍](#书籍)
  - [Python 数据科学](#python-数据科学)
  - [R 数据科学](#r-数据科学)
  - [Python 地理信息与气象](#python-地理信息与气象)
- [工具与数据集](#工具与数据集)
  - [编程语言与框架](#编程语言与框架)
  - [常用命令](#常用命令)
  - [Python 可视化](#python-可视化)
  - [标注工具](#标注工具)
  - [数据集](#数据集)

</details>

## 从这里开始

1. [Python Data Science Handbook](https://jakevdp.github.io/PythonDataScienceHandbook/)：NumPy、pandas、Matplotlib、scikit-learn 一本打通，官网可读全文。
2. [Python for Data Analysis](https://wesmckinney.com/book)：pandas 作者写的第三版，在线免费。
3. [Hello 算法](https://www.hello-algo.com/)：动画图解数据结构与算法，中文，可一键运行。

## 开放资源

| 资源 | 作者 | 适合什么时候读 |
| --- | --- | --- |
| [R for Data Science (2e)](https://r4ds.hadley.nz/) | Wickham 等 | 用 R 做数据分析，从导入到汇报 |
| [Fundamentals of Data Visualization](https://clauswilke.com/dataviz/) | Claus Wilke | 图画出来了但总觉得不好看、不清楚 |
| [Scientific Visualization: Python + Matplotlib](https://github.com/rougier/scientific-visualization-book) | Nicolas Rougier | 要画论文级别的 Matplotlib 图 |

### 地理与气象

| 资源 | 作者 | 适合什么时候读 |
| --- | --- | --- |
| [Introduction to Python for Geographic Data Analysis](https://pythongis.org/) | Tenkanen 等 | 从零开始用 Python 处理空间数据 |
| [Geocomputation with Python](https://py.geocompx.org/) | Dorman 等 | 系统学习矢量、栅格与投影 |
| [Geographic Data Science with Python](https://geographicdata.science/book/) | Rey, Arribas-Bel & Wolf | 空间自相关、空间回归与聚类 |
| [Spatial Data Science](https://r-spatial.org/book/) | Pebesma & Bivand | R 与 Python 对照的空间统计 |
| [Project Pythia](https://projectpythia.org/) | 地球科学社区 | 用 Xarray 处理气象与海洋数据 |

## 书籍

### Python 数据科学

| 封面 | 书名 / 课程 | 资源 | 说明 |
| :---: | --- | --- | --- |
| <img src="https://imagecollection.oss-cn-beijing.aliyuncs.com/legion/image-20230627161451960.png" width="80" alt=""> | **Python Crash Course**<br>Eric Matthes | [PDF](../books/Python%E7%BC%96%E7%A8%8B%EF%BC%9A%E4%BB%8E%E5%85%A5%E9%97%A8%E5%88%B0%E5%AE%9E%E8%B7%B5.pdf) | 《Python 编程：从入门到实践》（蟒蛇书），入门必备 |
| <img src="https://imagecollection.oss-cn-beijing.aliyuncs.com/legion/image-20230627155202946.png" width="80" alt=""> | **Python Data Science Handbook**<br>Jake VanderPlas | [PDF](../books/Python%E6%95%B0%E6%8D%AE%E7%A7%91%E5%AD%A6%E6%89%8B%E5%86%8C.pdf) | 《Python 数据科学手册》，从 NumPy 到 scikit-learn |
| <img src="https://imagecollection.oss-cn-beijing.aliyuncs.com/legion/image-20230627162129784.png" width="80" alt=""> | **Scientific Visualization: Python + Matplotlib**<br>Nicolas P. Rougier | [PDF](../books/matplotlibbook.pdf) | 科学可视化手册 |
| <img src="https://imagecollection.oss-cn-beijing.aliyuncs.com/legion/image-20230627162253328.png" width="80" alt=""> | **Fluent Python**<br>Luciano Ramalho | [中文](../books/%E6%B5%81%E7%95%85%E7%9A%84python.pdf) · [English](../books/Fluent_Python.pdf) | 《流畅的 Python》，进阶必读 |
| <img src="https://imagecollection.oss-cn-beijing.aliyuncs.com/legion/20230627162349.png" width="80" alt=""> | **Python for Data Analysis**<br>Wes McKinney | [在线阅读](https://wesmckinney.com/book) · [代码](https://github.com/wesm/pydata-book) · [中文版](https://pyda.apachecn.org/#/) | 《利用 Python 进行数据分析》 |

### R 数据科学

| 封面 | 书名 / 课程 | 资源 | 说明 |
| :---: | --- | --- | --- |
| <img src="https://imagecollection.oss-cn-beijing.aliyuncs.com/legion/image-20230627170124161.png" width="80" alt=""> | **Advanced R**<br>Hadley Wickham | [中文版 PDF](../books/R%E8%AF%AD%E8%A8%80%E9%AB%98%E7%BA%A7%E7%A8%8B%E5%BA%8F%E8%AE%BE%E8%AE%A1%20-%E3%80%8AAdvanced%20R%E3%80%8B%E4%B8%AD%E6%96%87%E7%89%88%28%E9%A2%84%E8%A7%88%E7%89%88%29.pdf) · [英文在线版](https://adv-r.hadley.nz/) | Base R 进阶经典 |
| <img src="https://imagecollection.oss-cn-beijing.aliyuncs.com/legion/image-20230627170303298.png" width="80" alt=""> | **R for Data Science**<br>Hadley Wickham & Garrett Grolemund | [PDF](../books/R%E6%95%B0%E6%8D%AE%E7%A7%91%E5%AD%A6.pdf) | 《R 数据科学》，Tidyverse 工作流 |
|  | **R Data Import/Export**<br>R Core Team | [PDF](../books/R-data%E6%95%99%E7%A8%8B.pdf) | R 官方手册：数据导入与导出 |

### Python 地理信息与气象

| 封面 | 书名 / 课程 | 资源 | 说明 |
| :---: | --- | --- | --- |
| <img src="https://imagecollection.oss-cn-beijing.aliyuncs.com/legion/image-20230627155448371.png" width="80" alt=""> | **Learning Geospatial Analysis with Python**<br>Joel Lawhead | [PDF](../books/Python%E5%9C%B0%E7%90%86%E7%A9%BA%E9%97%B4%E5%88%86%E6%9E%90%E6%8C%87%E5%8D%97%EF%BC%88%E7%AC%AC2%E7%89%88%EF%BC%89.pdf) | 《Python 地理空间分析指南》，GDAL、Shapely、Fiona 等 |
| <img src="https://imagecollection.oss-cn-beijing.aliyuncs.com/legion/20230627162825.png" width="80" alt=""> | **Use Data for Earth and Environmental Science in Open Source Python**<br>Earth Lab | [在线课程](https://www.earthdatascience.org/courses/use-data-open-source-python/) | 用 Python 处理开放地球与环境数据 |
| <img src="https://imagecollection.oss-cn-beijing.aliyuncs.com/legion/image-20230627163124602.png" width="80" alt=""> | **Python 气象数据处理与可视化**<br>李开元 等 | [PDF](../books/Python%E6%B0%94%E8%B1%A1%E6%95%B0%E6%8D%AE%E5%A4%84%E7%90%86%E4%B8%8E%E5%8F%AF%E8%A7%86%E5%8C%96.pdf) · [代码](https://github.com/edwardlikaiyuan/QiPy) | 气象数据处理与绘图 |

## 工具与数据集

### 编程语言与框架

#### Python 3（先修）

- [The Python Tutorial](https://docs.python.org/3/tutorial/)
- [廖雪峰Python教程](https://www.liaoxuefeng.com/wiki/0014316089557264a6b348958f449949df42a6d3a2e542c000)
- [菜鸟教程](http://www.runoob.com/python3/python3-tutorial.html)
- [给深度学习入门者的Python快速教程 - 基础篇](https://zhuanlan.zhihu.com/p/24162430)
- [Python - 100天从新手到大师](https://github.com/jackfrued/Python-100-Days)
- [Python中读取,显示,保存图片的方法](https://blog.csdn.net/u010472607/article/details/78855816) · [Python的图像打开保存显示的几种方式](https://blog.csdn.net/weixin_37619439/article/details/86559239)

#### NumPy（先修）

- [Quickstart tutorial](https://www.numpy.org/devdocs/user/quickstart.html)
- [Numpy快速入门(Numpy 1.14 官方文档中文翻译)](https://www.jianshu.com/p/3e566f09a0cf)
- [Numpy中文文档](https://www.numpy.org.cn/index.html)
- [给深度学习入门者的Python快速教程 - numpy和Matplotlib篇](https://zhuanlan.zhihu.com/p/24309547)

#### OpenCV-Python

- [OpenCV-Python Tutorials](https://opencv-python-tutroals.readthedocs.io/en/latest/py_tutorials/py_tutorials.html)（原链接已失效）
- [OpenCV官方教程中文版（For Python）](https://www.cnblogs.com/Undo-self-blog/p/8423851.html)
- [数字图像处理系列](https://blog.csdn.net/feilong_csdn/article/category/8037591)
- [python+OpenCV图像处理](https://blog.csdn.net/qq_40962368/article/category/7688903)
- [给深度学习入门者的Python快速教程 - 番外篇之Python-OpenCV](https://zhuanlan.zhihu.com/p/24425116)

#### pandas

- [Python 数据科学入门教程：Pandas](https://www.jianshu.com/p/d9774cf1fea5?utm_campaign=maleskine&utm_content=note&utm_medium=seo_notes&utm_source=recommendation)

#### TensorFlow

- [如何高效地学习 TensorFlow 代码](https://www.zhihu.com/question/41667903)
- [中文教程](http://www.tensorfly.cn/tfdoc/tutorials/overview.html)
- [TensorFlow官方文档](https://www.w3cschool.cn/tensorflow_python/)
- [CS20:Tensorflow for DeepLearning Research](http://web.stanford.edu/class/cs20si/syllabus.html)
- [吴恩达TensorFlow专项课程](https://zhuanlan.zhihu.com/p/62981537)
- [【干货】史上最全的Tensorflow学习资源汇总](https://zhuanlan.zhihu.com/p/35515805?group_id=967136289941897216)
- [《21个项目玩转深度学习———基于TensorFlow的实践详解》](https://github.com/hzy46/Deep-Learning-21-Examples)
- [最全Tensorflow2.0 入门教程持续更新](https://zhuanlan.zhihu.com/p/59507137)
- [Github优秀开源教程](https://github.com/search?o=desc&q=tensorflow+tutorial&s=&type=Repositories)

#### MXNet

- [Gluon](http://zh.gluon.ai/#)
- [GluonCV](https://gluon-cv.mxnet.io/index.html#)
- [GluonNLP](http://gluon-nlp.mxnet.io/)

#### PyTorch

- [Pytorch版动手学深度学习](https://github.com/ShusenTang/Dive-into-DL-PyTorch)
- [PyTorch中文文档](https://pytorch-cn.readthedocs.io/zh/latest/)
- [WELCOME TO PYTORCH TUTORIALS](https://pytorch.org/tutorials/index.html)
- [史上最全的PyTorch学习资源汇总](https://zhuanlan.zhihu.com/p/64895011)
- [【干货】史上最全的PyTorch学习资源汇总](https://github.com/INTERMT/Awesome-PyTorch-Chinese)
- [Hands-on tour to deep learning with PyTorch](https://mlelarge.github.io/dataflowr-web/cea_edf_inria.html)
- [pytorch学习(五)—图像的加载/读取方式](https://www.jianshu.com/p/cfca9c4338e7) · [PyTorch—ImageFolder/自定义类 读取图片数据](https://blog.csdn.net/wsp_1138886114/article/details/83620869)

### 常用命令

- [command_for_deeplearning](https://github.com/Stephenfang51/command_for_deeplearning/blob/master/command%20for%20deeplearning.md)
- [Shell编程](https://zhuanlan.zhihu.com/p/102176365)

### Python 可视化

- [Top 50 matplotlib Visualizations – The Master Plots (with full python code)](https://www.machinelearningplus.com/plots/top-50-matplotlib-visualizations-the-master-plots-python/)
- [Python之MatPlotLib使用教程](https://blog.csdn.net/zhw864680355/article/details/102500263)
- [十分钟上手matplotlib，开启你的python可视化](https://mp.weixin.qq.com/s/UfvEdzr-ZGmyT08yKDOchA)
- [给深度学习入门者的Python快速教程 - numpy和Matplotlib篇](https://zhuanlan.zhihu.com/p/24309547)

### 标注工具

- 目标检测标注工具
  - [labelImg](https://github.com/tzutalin/labelImg)
- 语义分割标注工具
  - [labelme](https://github.com/wkentaro/labelme)

### 数据集

- [25个深度学习相关公开数据集](https://zhuanlan.zhihu.com/p/35449783)
- [自然语言处理（NLP）数据集](https://zhuanlan.zhihu.com/p/35423943)
- [全唐诗(43030首)](https://pan.baidu.com/s/1o7QlUhO)
- [伯克利大学公开数据集](https://people.eecs.berkeley.edu/~taesung_park/)（原链接已失效）
- [ACL 2018资源：100+ 预训练的中文词向量](https://zhuanlan.zhihu.com/p/36835964)
- [预训练中文词向量](https://github.com/Embedding/Chinese-Word-Vectors)
- [公开数据集种子库](http://academictorrents.com)
- [计算机视觉，深度学习，数据挖掘数据集整理](https://blog.csdn.net/c20081052/article/details/79814082)
- [计算机视觉著名数据集CV Datasets](https://blog.csdn.net/accepthjp/article/details/51831026)
- [计算机视觉相关数据集和比赛](https://blog.csdn.net/NNNNNNNNNNNNY/article/details/68485160)
- [这是一份非常全面的开源数据集，你，真的不想要吗？](https://zhuanlan.zhihu.com/p/43846002)
- [人群密度估计现有主要数据集特点及其比较](https://blog.csdn.net/weixin_40516558/article/details/81564464)
- [DANBOORU2017: A LARGE-SCALE CROWDSOURCED AND TAGGED ANIME ILLUSTRATION DATASET](https://www.gwern.net/Danbooru2017)
- [行人重识别数据集](http://robustsystems.coe.neu.edu/sites/robustsystems.coe.neu.edu/files/systems/projectpages/reiddataset.html)
- [自然语言处理常见数据集、论文最全整理分享](https://zhuanlan.zhihu.com/p/56144877)
- [paper, code, sota](https://paperswithcode.com/)
- [旷视RPC大型商品数据集发布！](https://zhuanlan.zhihu.com/p/55627416)
- [CVPR 2019「准满分」论文：英伟达推出首个跨摄像头汽车跟踪数据集(汽车Re-ID)](https://zhuanlan.zhihu.com/p/60617001)
- [【OCR技术】大批量生成文字训练集](https://zhuanlan.zhihu.com/p/59052013)
- [语义分析数据集-MSRA](https://github.com/msra-nlc/MSParS)
- [IEEE DataPort](https://ieee-dataport.org/)
- [数据集市](http://www.shujujishi.com/)
- 医疗/医学图像数据集：[Medical Data for Machine Learning](https://github.com/beamandrew/medical-data) · [医疗领域图像挑战赛数据集](https://grand-challenge.org/challenges/) · [【医学影像系列：一】数据集合集 最新最全](https://blog.csdn.net/qq_31622015/article/details/90573874) · [medical-imaging-datasets](https://github.com/sfikas/medical-imaging-datasets) · [【数据集】一文道尽医学图像数据集与竞赛](https://zhuanlan.zhihu.com/p/50615907) · [医学图像数据集汇总](https://zhuanlan.zhihu.com/p/102855802)

<p align="center"><img src="../assets/readme/stage-2.webp" width="560" alt="积木楼盖到第 2 间房，共 7 间"></p>

[← 数学与信号](1-math-signals.md) · [全部章节](../README.md#chapters) · [机器学习 →](3-machine-learning.md)
