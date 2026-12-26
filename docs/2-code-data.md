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
  - [现代 Python 数据栈与科学工具](#现代-python-数据栈与科学工具)
  - [后 AI 时代开放数据集](#后-ai-时代开放数据集)
  - [地球科学 Python 生态与工具库](#地球科学-python-生态与工具库)
  - [遥感与对地观测代码生态（EO / STAC / SAR / GEE）](#遥感与对地观测代码生态eo--stac--sar--gee)

</details>

## 从这里开始

1. [Python Data Science Handbook](https://jakevdp.github.io/PythonDataScienceHandbook/)：NumPy、pandas、Matplotlib、scikit-learn 一本打通，官网可读全文。
2. [Python for Data Analysis](https://wesmckinney.com/book)：pandas 作者写的第三版，在线免费。
3. [Hello 算法](../library/hello-algo-zh-python.pdf)：动画图解数据结构与算法，中文，可一键运行。

## 开放资源

| 资源 | 作者 | 适合什么时候读 |
| --- | --- | --- |
| [R for Data Science (2e)](https://r4ds.hadley.nz/) | Wickham 等 | 用 R 做数据分析，从导入到汇报 |
| [Fundamentals of Data Visualization](https://clauswilke.com/dataviz/) | Claus Wilke | 图画出来了但总觉得不好看、不清楚 |
| [Scientific Visualization: Python + Matplotlib](https://github.com/rougier/scientific-visualization-book) | Nicolas Rougier | 要画论文级别的 Matplotlib 图 |
| [Data Visualization: A Practical Introduction](https://socviz.co/) | Kieran Healy | 用 R 与 ggplot2 学统计绘图美学 |
| [From Data to Viz](https://www.data-to-viz.com/) | Holtz & Healy | 按数据结构选图表的决策树与避坑指南 |
| [Python Graph Gallery](https://python-graph-gallery.com/) | Yan Holtz | 数百个 Matplotlib/Seaborn/Plotly 图例源码 |
| [R Packages (2e)](https://r-pkgs.org/) | Wickham & Bryan | R 包开发、测试与发布的权威指南 |
| [ggplot2: Elegant Graphics for Data Analysis](https://ggplot2-book.org/) | Hadley Wickham | 第 3 版图形语法经典教材 |
| [Tidy Modeling with R](https://www.tmwr.org/) | Kuhn & Silge | tidymodels 统一建模工作流 |
| [Geocomputation with R](https://r.geocompx.org/) | Lovelace 等 | R 语言空间分析与制图权威开源书 |
| [Think Python (3e)](https://allendowney.github.io/ThinkPython/) | Allen Downey | 面向现代 Python 的零基础入门开源书 |
| [Datawhale joyful-pandas](https://github.com/datawhalechina/joyful-pandas) | Datawhale | 中文 pandas 系统练习教程 |
| [Polars User Guide](https://docs.pola.rs/) | Polars | Rust 驱动的高性能新一代 DataFrame |
| [DuckDB 官方文档](https://duckdb.org/docs/) | DuckDB | 单机列式分析型 SQL 引擎，直读 Parquet/S3 |
| [Apache Arrow](https://arrow.apache.org/docs/) | Apache | 跨语言零拷贝列式内存格式 |
| [Scientific Colour Maps](https://www.fabiocrameri.ch/colourmaps/) | Fabio Crameri | 色盲友好的学术级渐变色板 |

### 地理与气象

| 资源 | 作者 | 适合什么时候读 |
| --- | --- | --- |
| [Introduction to Python for Geographic Data Analysis](https://pythongis.org/) | Tenkanen 等 | 从零开始用 Python 处理空间数据 |
| [Geocomputation with Python](https://py.geocompx.org/) | Dorman 等 | 系统学习矢量、栅格与投影 |
| [Geographic Data Science with Python](https://geographicdata.science/book/) | Rey, Arribas-Bel & Wolf | 空间自相关、空间回归与聚类 |
| [Spatial Data Science](https://r-spatial.org/book/) | Pebesma & Bivand | R 与 Python 对照的空间统计 |
| [Project Pythia](https://projectpythia.org/) | 地球科学社区 | 用 Xarray 处理气象与海洋数据 |
| [Cloud-Based Remote Sensing with Google Earth Engine](https://www.eefabook.org/) | GEE Book Team | GEE 遥感云计算实战开源教材 |
| [geemap](https://geemap.org/) | Qiusheng Wu | 在 Python/Jupyter 中交互式使用 GEE |
| [leafmap](https://leafmap.org/) | Qiusheng Wu | 开源地理空间可视化与云原生遥感 |
| [TorchGeo](https://torchgeo.readthedocs.io/) | Microsoft | 遥感影像深度学习的数据集与训练库 |
| [Advanced Geospatial Analytics with Python](https://github.com/HamedAlemo/advanced-geo-python) | Hamed Alemo | 现代空间数据分析与工作流课程 |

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

### 现代 Python 数据栈与科学工具
- [uv 官方文档](https://docs.astral.sh/uv/)：极速 Python 包与环境管理工具
- [Ruff 官方文档](https://docs.astral.sh/ruff/)：超快代码格式化与检查工具
- [Pydantic 官方文档](https://docs.pydantic.dev/)：类型安全的数据校验与配置
- [FastAPI 官方文档](https://fastapi.tiangolo.com/)：现代高性能 Python API 框架
- [Marimo](https://marimo.io/)：可复现、响应式的下一代 Python Notebook
- [Quarto](https://quarto.org/)：统一支持 Python/R/Julia 的科技排版系统
- [Einops](https://einops.rocks/)：优雅可读的张量维度变换教程
- [JAX 官方文档](https://docs.jax.dev/)：自动微分与 XLA 加速的科学计算框架
- [safetensors](https://github.com/huggingface/safetensors)：安全、零拷贝的模型权重格式
- [Dask 官方文档](https://docs.dask.org/)：Python 并行与核外计算
- [Numba 官方文档](https://numba.pydata.org/)：Python 数值函数 JIT 加速
- [GeoPandas](https://geopandas.org/)：Python 矢量地理数据分析
- [Rasterio](https://rasterio.readthedocs.io/)：Python 栅格地理数据读写
- [Xarray](https://docs.xarray.dev/)：带坐标标签的多维科学数组
- [rioxarray](https://corteva.github.io/rioxarray/)：Xarray 与 Rasterio 的桥接库
- [earthaccess](https://earthaccess.readthedocs.io/)：一键搜索与流式读取 NASA 地球数据
- [Segment Geospatial (samgeo)](https://samgeo.gishub.org/)：用 SAM 系列模型分割遥感影像
- [GeoAI (opengeos)](https://github.com/opengeos/geoai)：地理空间与遥感基础模型工具包
- [Matplotlib Cheatsheets](../library/matplotlib-cheatsheet-1.pdf)：官方速查表 PDF
- [Seaborn 官方教程](https://seaborn.pydata.org/tutorial.html)：统计可视化指南
- [Altair 声明式可视化](https://altair-viz.github.io/)：Vega-Lite 驱动的统计图表
- [Plotly Python](https://plotly.com/python/)：交互式图表与 3D 可视化
- [Label Studio](https://labelstud.io/)：开源多模态数据标注平台
- [CVAT](https://www.cvat.ai/)：计算机视觉视频与图像标注工具
- [X-AnyLabeling](https://github.com/CVHub520/X-AnyLabeling)：集成 AI 自动预标注的桌面工具

### 后 AI 时代开放数据集
- [Hugging Face Datasets](https://huggingface.co/datasets)：开源模型与多模态数据集中心
- [OpenDataLab](https://opendatalab.com/)：开放高质量 AI 数据集平台
- [FineWeb / FineWeb-Edu](https://huggingface.co/datasets/HuggingFaceFW/fineweb-edu)：15T/1.3T token 高质量预训练语料
- [Dolma (AI2)](https://huggingface.co/datasets/allenai/dolma)：OLMo 开源 3T token 预训练数据集
- [The Stack v2](https://huggingface.co/datasets/bigcode/the-stack-v2)：多语言开源代码预训练语料
- [RedPajama-Data-v2](https://github.com/togethercomputer/RedPajama-Data)：开源可复现预训练语料配方
- [DataComp](https://www.datacomp.ai/)：图文多模态数据集筛选基准
- [SA-1B (Segment Anything)](https://ai.meta.com/datasets/segment-anything/)：11 亿掩码的通用分割数据集
- [Objaverse-XL](https://objaverse.allenai.org/)：千万级开源 3D 物体数据集
- [WeatherBench 2](https://sites.research.google/weatherbench/)：AI 天气预报统一评测基准与数据
- [BigEarthNet](https://bigearth.net/)：大规模多模态遥感影像数据集
- [MedMNIST](https://medmnist.com/)：轻量标准化医学影像基准集合
- [Awesome Public Datasets](https://github.com/awesomedata/awesome-public-datasets)：按领域整理的公开数据集大全
- [UCI ML Repository](https://archive.ics.uci.edu/)：经典机器学习表格数据集库
- [Kaggle Datasets](https://www.kaggle.com/datasets)：竞赛与社区开放数据集

### 地球科学 Python 生态与工具库
- [aospy (https://aospy.readthedocs.io/en/stable/)](https://aospy.readthedocs.io/en/stable)
- [CINEI (https://github.com/Luyikeka/cinei)](https://github.com/Luyikeka/cinei)
- [climada-python (https://github.com/CLIMADA-project/climada_python)](https://github.com/CLIMADA-project/climada_python)
- [climate-indices (https://climate-indices.readthedocs.io/en/latest/)](https://climate-indices.readthedocs.io/en/latest)
- [climlab (https://climlab.readthedocs.io/en/latest/)](https://climlab.readthedocs.io/en/latest)
- [climmetlab (https://climetlab.readthedocs.io/en/latest/)](https://climetlab.readthedocs.io/en/latest)
- [climpred (https://climpred.readthedocs.io/)](https://climpred.readthedocs.io)
- [climt (https://climt.readthedocs.io/en/latest/)](https://climt.readthedocs.io/en/latest)
- [climtas (https://climtas.readthedocs.io/en/latest/)](https://climtas.readthedocs.io/en/latest)
- [ESMvaltool (https://www.esmvaltool.org)](https://www.esmvaltool.org)
- [nctoolkit (https://nctoolkit.readthedocs.io/en/latest/)](https://nctoolkit.readthedocs.io/en/latest)
- [Oocgcm (https://oocgcm.readthedocs.io/en/latest/)](https://oocgcm.readthedocs.io/en/latest)
- [OpenClimateGIS (https://www.earthsystemcog.org/projects/openclimategis/)](https://www.earthsystemcog.org/projects/openclimategis)
- [Pangaea (https://pangaea.readthedocs.io/en/latest/)](https://pangaea.readthedocs.io/en/latest)
- [PyCLES (https://github.com/pressel/pycles)](https://github.com/pressel/pycles)
- [pycpt (https://bitbucket.org/py-iri/iri-pycpt/src/master/)](https://bitbucket.org/py-iri/iri-pycpt/src/master)
- [pyOWM (https://github.com/csparpa/pyowm)](https://github.com/csparpa/pyowm)
- [pyrcel (https://github.com/darothen/pyrcel)](https://github.com/darothen/pyrcel)
- [ROCK-PCA (https://github.com/DiegoBueso/ROCK-PCA)](https://github.com/DiegoBueso/ROCK-PCA)
- [wrf-python (https://wrf-python.readthedocs.io/en/latest/)](https://wrf-python.readthedocs.io/en/latest)
- [xeof (https://github.com/nicrie/xeofs)](https://github.com/nicrie/xeofs)
- [xgcm (https://xgcm.readthedocs.io/en/latest/)](https://xgcm.readthedocs.io/en/latest)
- [xMCA (https://pyxmca.readthedocs.io/en/latest/index.html)](https://pyxmca.readthedocs.io/en/latest/index.html)
- [Awesome Earth Engine (https://github.com/giswqs/Awesome-GEE)](https://github.com/giswqs/Awesome-GEE)
- [Cartopy (https://scitools.org.uk/cartopy/docs/latest/)](https://scitools.org.uk/cartopy/docs/latest)
- [Collocate (https://github.com/cistools/collocate)](https://github.com/cistools/collocate)
- [Datashader (https://github.com/pyviz/datashader)](https://github.com/pyviz/datashader)
- [earthengine-py-notebooks (https://github.com/giswqs/earthengine-py-notebooks)](https://github.com/giswqs/earthengine-py-notebooks)
- [EarthSim (https://earthsim.pyviz.org/)](https://earthsim.pyviz.org)
- [eo-learn (https://github.com/sentinel-hub/eo-learn)](https://github.com/sentinel-hub/eo-learn)
- [ESMPy (https://earthsystemcog.org/projects/esmpy/)](https://earthsystemcog.org/projects/esmpy)
- [Fiona (https://github.com/Toblerity/Fiona)](https://github.com/Toblerity/Fiona)
- [geehydro (https://github.com/giswqs/geehydro)](https://github.com/giswqs/geehydro)
- [GeoDjango (https://docs.djangoproject.com/en/3.2/ref/contrib/gis/tutorial/)](https://docs.djangoproject.com/en/3.2/ref/contrib/gis/tutorial)
- [geonotebook (https://github.com/OpenGeoscience/geonotebook)](https://github.com/OpenGeoscience/geonotebook)
- [Geopandas (https://geopandas.org/index.html)](https://geopandas.org/index.html)
- [Georasters (https://pypi.org/project/georasters/)](https://pypi.org/project/georasters)
- [geospatial-machine-learning (https://github.com/deepVector/geospatial-machine-learning)](https://github.com/deepVector/geospatial-machine-learning)
- [GeoViews (http://geoviews.org/)](http://geoviews.org)
- [GeoWombat (https://github.com/jgrss/geowombat)](https://github.com/jgrss/geowombat)
- [gridded (https://noaa-orr-erd.github.io/gridded/)](https://noaa-orr-erd.github.io/gridded)
- [HoloViews (http://holoviews.org/)](http://holoviews.org)
- [hvPlot (https://hvplot.pyviz.org/)](https://hvplot.pyviz.org)
- [hydro-osm (https://github.com/openearth/hydro-osm)](https://github.com/openearth/hydro-osm)
- [Lidar (https://github.com/giswqs/lidar)](https://github.com/giswqs/lidar)
- [MovingPandas (https://anitagraser.github.io/movingpandas/)](https://anitagraser.github.io/movingpandas)
- [Panel (https://panel.pyviz.org/)](https://panel.pyviz.org)
- [ParTerra-Python (https://gitlab.com/deltares/parterra/parterra-python)](https://gitlab.com/deltares/parterra/parterra-python)
- [PcRaster (http://pcraster.geo.uu.nl/)](http://pcraster.geo.uu.nl)
- [PyGeoprocessing (https://pypi.org/project/pygeoprocessing/)](https://pypi.org/project/pygeoprocessing)
- [pygis (https://github.com/giswqs/pygis)](https://github.com/giswqs/pygis)
- [pyGIS (https://pygis.io/docs/a_intro.html)](https://pygis.io/docs/a_intro.html)
- [PyGMT (https://www.pygmt.org/latest/index.html)](https://www.pygmt.org/latest/index.html)
- [pyproj (https://pyproj4.github.io/pyproj/stable/)](https://pyproj4.github.io/pyproj/stable)
- [pyResample (https://pyresample.readthedocs.io/en/latest/)](https://pyresample.readthedocs.io/en/latest)
- [PySal (https://pysal.org/)](https://pysal.org)
- [Pysheds (https://github.com/mdbartos/pysheds)](https://github.com/mdbartos/pysheds)
- [python-geospatial (https://github.com/giswqs/python-geospatial)](https://github.com/giswqs/python-geospatial)
- [PYWR (https://github.com/pywr/pywr)](https://github.com/pywr/pywr)
- [Rasterio (https://rasterio.readthedocs.io/en/latest/)](https://rasterio.readthedocs.io/en/latest)
- [Regionmask (https://regionmask.readthedocs.io/en/stable/)](https://regionmask.readthedocs.io/en/stable)
- [salem (https://salem.readthedocs.io/en/latest/)](https://salem.readthedocs.io/en/latest)
- [SciKit-GStat (https://github.com/mmaelicke/scikit-gstat)](https://github.com/mmaelicke/scikit-gstat)
- [Shapely (https://shapely.readthedocs.io/en/latest/)](https://shapely.readthedocs.io/en/latest)
- [Verde (https://github.com/fatiando/verde)](https://github.com/fatiando/verde)
- [whitebox (https://github.com/giswqs/whitebox-python)](https://github.com/giswqs/whitebox-python)
- [xESMF (https://xesmf.readthedocs.io/en/latest/)](https://xesmf.readthedocs.io/en/latest)
- [xshape (https://xshape.readthedocs.io/en/latest/)](https://xshape.readthedocs.io/en/latest)
- [AquaScope (https://github.com/Rekin226/aquascope)](https://github.com/Rekin226/aquascope)
- [BoM Water (https://github.com/csiro-hydroinformatics/pybomwater)](https://github.com/csiro-hydroinformatics/pybomwater)
- [CAMELS-AUS (https://github.com/csiro-hydroinformatics/camels-aus-py)](https://github.com/csiro-hydroinformatics/camels-aus-py)
- [Eco-Data Manage Toolkit (https://github.com/cayolopesbc/eco-data-toolkit)](https://github.com/cayolopesbc/eco-data-toolkit)
- [Ecohydrolib (https://github.com/selimnairb/EcohydroLib)](https://github.com/selimnairb/EcohydroLib)
- [ERA5-tools (https://github.com/loicduffar/ERA5-tools)](https://github.com/loicduffar/ERA5-tools)
- [HKVFEWSPY (https://github.com/HKV-products-services/hkvfewspy)](https://github.com/HKV-products-services/hkvfewspy)
- [HyRiver (https://github.com/cheginit/HyRiver)](https://github.com/cheginit/HyRiver)
- [Openradar (https://github.com/nens/openradar)](https://github.com/nens/openradar)
- [PyHIS (https://pypi.org/project/pyhis/)](https://pypi.org/project/pyhis)
- [Ulmo (https://github.com/ulmo-dev/ulmo/)](https://github.com/ulmo-dev/ulmo)
- [Wetterdienst (https://github.com/earthobservations/wetterdienst)](https://github.com/earthobservations/wetterdienst)
- [Anaflow (https://github.com/GeoStat-Framework/AnaFlow)](https://github.com/GeoStat-Framework/AnaFlow)
- [HydroGeoSines (https://github.com/HydroGeoSines/HydroGeoSines)](https://github.com/HydroGeoSines/HydroGeoSines)
- [Idfpy (https://github.com/tomvansteijn/idfpy)](https://github.com/tomvansteijn/idfpy)
- [imod-python (https://deltares.gitlab.io/imod/imod-python/)](https://deltares.gitlab.io/imod/imod-python)
- [Phydrus (https://github.com/phydrus/phydrus)](https://github.com/phydrus/phydrus)
- [PyHELP (https://github.com/cgq-qgc/pyhelp)](https://github.com/cgq-qgc/pyhelp)
- [PyRecharge (https://github.com/abdikaiym/pyrecharge)](https://github.com/abdikaiym/pyrecharge)
- [Pytesmo (https://github.com/TUW-GEO/pytesmo)](https://github.com/TUW-GEO/pytesmo)
- [TIMML (https://github.com/mbakker7/timml)](https://github.com/mbakker7/timml)
- [TTim (https://github.com/mbakker7/ttim)](https://github.com/mbakker7/ttim)
- [WellApplication (https://github.com/utah-geological-survey/WellApplication)](https://github.com/utah-geological-survey/WellApplication)
- [WellTestPy (https://github.com/GeoStat-Framework/welltestpy)](https://github.com/GeoStat-Framework/welltestpy)
- [Catchmod (https://pypi.org/project/pycatchmod/)](https://pypi.org/project/pycatchmod)
- [CMF (https://github.com/philippkraft/cmf)](https://github.com/philippkraft/cmf)
- [EXP-HYDRO (https://github.com/sopanpatil/exp-hydro)](https://github.com/sopanpatil/exp-hydro)
- [Hapi (https://github.com/MAfarrag/Hapi)](https://github.com/MAfarrag/Hapi)
- [hidrocomp (https://github.com/clebsonpy/HidroComp)](https://github.com/clebsonpy/HidroComp)
- [HydroFunctions (https://github.com/mroberge/hydrofunctions)](https://github.com/mroberge/hydrofunctions)
- [HydrPy (https://github.com/hydpy-dev/hydpy)](https://github.com/hydpy-dev/hydpy)
- [LHMP (https://github.com/hydrogo/LHMP)](https://github.com/hydrogo/LHMP)
- [mhmpy (https://github.com/MuellerSeb/mhmpy)](https://github.com/MuellerSeb/mhmpy)
- [NeuralHydrology (https://github.com/neuralhydrology/neuralhydrology)](https://github.com/neuralhydrology/neuralhydrology)
- [pyDEM (https://github.com/creare-com/pydem)](https://github.com/creare-com/pydem)
- [PyFlo (https://github.com/benjiyamin/pyflo)](https://github.com/benjiyamin/pyflo)
- [pySTEPS (https://github.com/pySTEPS/pysteps)](https://github.com/pySTEPS/pysteps)
- [PyStream (https://github.com/martibosch/pystream)](https://github.com/martibosch/pystream)
- [PyTOPKAPI (https://github.com/sahg/PyTOPKAPI)](https://github.com/sahg/PyTOPKAPI)
- [rabpro (https://github.com/VeinsOfTheEarth/rabpro)](https://github.com/VeinsOfTheEarth/rabpro)
- [RRMPG (https://github.com/kratzert/RRMPG)](https://github.com/kratzert/RRMPG)
- [SMARTPy (https://github.com/ThibHlln/smartpy)](https://github.com/ThibHlln/smartpy)

### 遥感与对地观测代码生态（EO / STAC / SAR / GEE）
- [EODAG](https://eodag.readthedocs.io/en/latest)
- [Sedas API](https://github.com/SatelliteApplicationsCatapult/sedas_pyapi)
- [esa_sentinel](https://github.com/jonas-eberle/esa_sentinel)
- [get_modis](https://github.com/jgomezdans/get_modis)
- [landsatexplore](https://github.com/yannforget/landsatxplore)
- [pylandsat](https://github.com/yannforget/pylandsat)
- [Sentinel-download](https://github.com/olivierhagolle/Sentinel-download)
- [sentinelsat](https://github.com/sentinelsat/sentinelsat)
- [sentinelsat docs](https://sentinelsat.readthedocs.io/en/stable)
- [LANDSAT-Download](https://github.com/olivierhagolle/LANDSAT-Download)
- [Landsat-Util](https://github.com/developmentseed/landsat-util)
- [data-prep-scripts](https://lpdaac.usgs.gov/tools/data-prep-scripts)
- [BitBucket Code Repository](https://git.earthdata.nasa.gov/projects/LPDUR)
- [Stream NASA data directly into Python objects](https://nbviewer.jupyter.org/gist/scottyhq/a1ddbb12f97764860160370229b19261)
- [blog post](https://medium.com/pangeo/intake-stac-nasa-4cd78d6246b7)
- [sat-extractor](https://github.com/FrontierDevelopmentLab/sat-extractor)
- [phidown](https://github.com/ESA-PhiLab/phidown/tree/main)
- [StarFM for Python](https://github.com/nmileva/starfm4py)
- [Remote Sensing indicies calc](https://github.com/rander38/Remote-Sensing-Indices-Derivation-Tool)
- [EarthPy](https://github.com/earthlab/earthpy)
- [RasterFrames / pyrasterframes](https://github.com/locationtech/rasterframes)
- [SIF tools](https://github.com/cfranken/SIF_tools)
- [SIAC](https://github.com/MarcYin/SIAC)
- [alg doc](http://www2.geog.ucl.ac.uk/~ucfafyi/Atmo_Cor)
- [S2_TOA_TO_LAI](https://github.com/MarcYin/S2_TOA_TO_LAI)
- [cresi](https://github.com/avanetten/cresi)
- [6S_emulator](https://github.com/samsammurphy/6S_emulator)
- [mapchete](https://github.com/ungarj/mapchete)
- [unmixing](https://github.com/arthur-e/unmixing)
- [landsat and sentinel fusion](https://github.com/yannforget/landsat-sentinel-fusion)
- [Planet Movement](https://github.com/rhammell/planet-movement)
- [cedar-datacube](https://github.com/ceholden/cedar-datacube)
- [stems - Spatio-temporal Tools for Earth Monitoring Science](https://github.com/ceholden/stems)
- [ipyearth](https://github.com/davidbrochart/ipyearth)
- [Python-for-remote-sensing](https://github.com/Seyed-Ali-Ahmadi/Python-for-Remote-Sensing)
- [esda dissertation](https://github.com/Rabscuttler/esda-dissertation)
- [geff_notebooks](https://github.com/cvitolo/geff_notebooks)
- [river-width](https://github.com/redfoxgis/river-width)
- [get_river_width](https://github.com/briannapagan/get_river_width/blob/master/get_river_width.py)
- [extract_water](https://github.com/redfoxgis/extract_water/blob/master/extract_water.py)
- [pyresample](https://github.com/pytroll/pyresample)
- [spatialist](https://github.com/johntruckenbrodt/spatialist)
- [CometTS](https://github.com/CosmiQ/CometTS)
- [Telluric](https://github.com/satellogic/telluric)
- [onearth](https://github.com/nasa-gibs/onearth)
- [geocube](https://github.com/corteva/geocube)
- [Opensource-OBIA_processing_chain](https://github.com/tgrippa/Opensource_OBIA_processing_chain)
- [s2p](https://github.com/cmla/s2p)
- [xcube](https://github.com/dcs4cop/xcube)
- [tatortot](https://github.com/GeoBigData/tatortot)
- [tiletanic](https://github.com/DigitalGlobe/tiletanic)
- [Intro to Python GIS](https://automating-gis-processes.github.io)
- [openaq-s5](https://github.com/JamesOConnor/openaq-s5)
- [vegetation health](https://github.com/tommylees112/vegetation_health)
- [Satellite-Image-Analysis](https://github.com/MasterPhysicist/Satellite-Image-Analysis)
- [felicette](https://github.com/plant99/felicette)
- [CostalSat](https://github.com/kvos/CoastSat)
- [Python-Remote-Sensing-Scripts](https://github.com/JavierLopatin/Python-Remote-Sensing-Scripts)
- [fc-up42](https://github.com/petescarth/fc-up42)
- [nansat](https://github.com/nansencenter/nansat)
- [nansat-lite](https://gitlab.com/jobel-open-source/nansat-lite)
- [IEO](https://github.com/DrGuy/ieo)
- [IEOtools](https://github.com/DrGuy/IEOtools)
- [pykic](https://github.com/EkicierNico/pykic)
- [ukis-csmask](https://github.com/dlr-eoc/ukis-csmask)
- [jeolib-pyjeo](https://github.com/ec-jrc/jeolib-pyjeo)
- [pyrgis](https://github.com/PratyushTripathy/pyrsgis)
- [EOReader](https://github.com/sertit/eoreader)
- [LandSurfaceClustering](https://github.com/lhalloran/LandSurfaceClustering)
- [tifviewer](https://github.com/nkeikon/tifviewer)
- [MTG FRP Fire Progression](https://github.com/PedroVenancio/mtg-frp-fire-progression)
- [stac-utils](https://github.com/stac-utils)
- [pystac](https://github.com/stac-utils/pystac)
- [stactools](https://github.com/stac-utils/stactools)
- [pystac-client](https://github.com/stac-utils/pystac-client)
- [pgstac](https://github.com/stac-utils/pgstac)
- [stac-fastapi](https://github.com/stac-utils/stac-fastapi)
- [stac-fastapi-pgstac](https://github.com/stac-utils/stac-fastapi-pgstac)
- [STAC Spec](https://github.com/radiantearth/stac-spec)
- [stac-validator](https://github.com/stac-utils/stac-validator)
- [stackstac](https://github.com/gjoseph92/stackstac)
- [stac-nb](https://github.com/darrenwiens/stac-nb)
- [qgis-stac-plugin](https://github.com/stac-utils/qgis-stac-plugin)
- [easystac](https://github.com/cloudsen12/easystac)
- [stac-utils](https://github.com/stac-utils/stac-task)
- [stac-asset](https://github.com/stac-utils/stac-asset)
- [stac-server](https://github.com/stac-utils/stac-server)
- [elastic search](https://github.com/stac-utils/stac-fastapi-elasticsearch-opensearch)
- [stac4s](https://github.com/stac-utils/stac4s)
- [stac-rs](https://github.com/stac-utils/stac-rs)
- [stac-table](https://github.com/stac-utils/stac-table)
- [stac-fields](https://github.com/stac-utils/stac-fields)
- [titiler-pgstac](https://github.com/stac-utils/titiler-pgstac)
- [stac-api-validator](https://github.com/stac-utils/stac-api-validator)
- [xpystac](https://github.com/stac-utils/xpystac)
- [stac-pydantic](https://github.com/stac-utils/stac-pydantic)
- [stac-migrate](https://github.com/stac-utils/stac-migrate)
- [stac-node-validator](https://github.com/stac-utils/stac-node-validator)
- [stac-geoparquet](https://github.com/stac-utils/stac-geoparquet)
- [stac-index](https://github.com/stac-utils/stac-index)
- [stac-check](https://github.com/stac-utils/stac-check)
- [stac-terminal](https://github.com/stac-utils/stac-terminal)
- [stac-layer](https://github.com/stac-utils/stac-layer)
- [pgstac-rs](https://github.com/stac-utils/pgstac-rs)
- [rasterio](https://github.com/mapbox/rasterio)
- [Xarray pyconuk 2018](https://github.com/robintw/XArray_PyConUK2018)
- [RasterStats](https://github.com/perrygeo/python-rasterstats)
- [SatPy](https://github.com/pytroll/satpy)
- [pyimpute](https://github.com/perrygeo/pyimpute)
- [dask-rasterio](https://github.com/dymaxionlabs/dask-rasterio)
- [rioxarray](https://github.com/corteva/rioxarray)
- [xarray-spatial](https://github.com/makepath/xarray-spatial)
- [actinia core](https://github.com/mundialis/actinia_core)
- [actinia satellite plugin](https://github.com/mundialis/actinia_satellite_plugin)
- [ukis-pysat](https://github.com/dlr-eoc/ukis-pysat)
- [Scikit-eo](https://yotarazona.github.io/scikit-eo/tutorials)
- [Geospatial R Books](https://www.bigbookofr.com/geospatial.html)
- [R-Spatial](https://rspatial.org/raster/rs/1-introduction.html)
- [Remote Sensing analysis with R](https://rspatial.org/raster/rs/index.html)
- [GDAL Cubes](https://cran.r-project.org/web/packages/gdalcubes/index.html)

<p align="center"><img src="../assets/readme/stage-2.webp" width="560" alt="积木楼盖到第 2 间房，共 7 间"></p>

[← 数学与信号](1-math-signals.md) · [全部章节](../README.md#chapters) · [机器学习 →](3-machine-learning.md)
