<img src="../assets/readme/banner-4.webp" width="100%" alt="第 4 章 深度学习：训练自己的网络，积木搭成的房间">

# 4 · 深度学习

**Deep learning** · 学完这一章：训练自己的网络

CNN、GAN、RNN、GNN，以及让训练真正收敛的优化与调参经验。

[← 机器学习](3-machine-learning.md) · [全部章节](../README.md#chapters) · [大模型与智能体 →](5-llm-agents.md)

<details>
<summary>本章目录</summary>

- [从这里开始](#从这里开始)
- [开放资源](#开放资源)
  - [必读论文](#必读论文)
- [书籍与课程](#书籍与课程)
  - [深度学习入门](#深度学习入门)
  - [深度学习理论与实战](#深度学习理论与实战)
- [专题教程](#专题教程)
  - [神经网络模型概览](#神经网络模型概览)
  - [卷积神经网络（CNN）](#卷积神经网络cnn)
  - [生成对抗网络（GAN）](#生成对抗网络gan)
  - [循环神经网络（RNN）与 NLP](#循环神经网络rnn与-nlp)
  - [图神经网络（GNN）](#图神经网络gnn)
  - [优化与正则化](#优化与正则化)
  - [调参与竞赛技巧](#调参与竞赛技巧)
  - [年度教程合集](#年度教程合集)

</details>

## 从这里开始

1. [动手学深度学习](https://zh.d2l.ai/)：中文、可运行、覆盖面广，跟着敲一遍就能训练自己的模型。
2. [Neural Networks: Zero to Hero](https://karpathy.ai/zero-to-hero.html)：Andrej Karpathy 从一个标量的反向传播写到 GPT。
3. [Understanding Deep Learning](https://udlbook.github.io/udlbook/)：插图极好的现代教材，官网提供 PDF 与 Notebook。

## 开放资源

| 资源 | 作者 | 适合什么时候读 |
| --- | --- | --- |
| [Deep Learning](https://www.deeplearningbook.org/) | Goodfellow, Bengio & Courville | “花书”，官网可读全文 |
| [Deep Learning: Foundations and Concepts](https://www.bishopbook.com/) | Bishop & Bishop | PRML 作者的新书，官网可在线阅读 |
| [The Little Book of Deep Learning](https://fleuret.org/francois/lbdl.html) | François Fleuret | 手机上就能读完的小册子 |
| [CS231n](https://cs231n.github.io/) | 斯坦福大学 | 学计算机视觉与卷积网络 |
| [PyTorch Tutorials](https://docs.pytorch.org/tutorials/) | PyTorch | 查官方写法 |
| [Deep Learning Tuning Playbook](https://github.com/google-research/tuning_playbook) | Google Research | 模型能跑，但不知道怎么调 |

### 必读论文

| 论文 | 年份 | 带来了什么 |
| --- | :---: | --- |
| [Generative Adversarial Networks](https://arxiv.org/abs/1406.2661) | 2014 | 让两个网络对抗来生成数据 |
| [Adam](https://arxiv.org/abs/1412.6980) | 2014 | 至今仍是默认选项的优化器 |
| [Batch Normalization](https://arxiv.org/abs/1502.03167) | 2015 | 让深层网络训练得更快更稳 |
| [U-Net](https://arxiv.org/abs/1505.04597) | 2015 | 图像分割的基本结构，遥感中也常用 |
| [Deep Residual Learning (ResNet)](https://arxiv.org/abs/1512.03385) | 2015 | 残差连接，让网络可以做到上百层 |
| [Attention Is All You Need](https://arxiv.org/abs/1706.03762) | 2017 | Transformer，第 5 章的起点 |
| [Denoising Diffusion Probabilistic Models](https://arxiv.org/abs/2006.11239) | 2020 | 当代图像生成的基础 |
| [An Image is Worth 16x16 Words (ViT)](https://arxiv.org/abs/2010.11929) | 2020 | 把 Transformer 用到图像上 |

## 书籍与课程

### 深度学习入门

| 封面 | 书名 / 课程 | 资源 | 说明 |
| :---: | --- | --- | --- |
| <img src="https://imagecollection.oss-cn-beijing.aliyuncs.com/legion/image-20230626213958916.png" width="80" alt=""> | **斯坦福大学深度学习基础教程** | [PDF](../books/%E6%96%AF%E5%9D%A6%E7%A6%8F%E5%A4%A7%E5%AD%A6-%E6%B7%B1%E5%BA%A6%E5%AD%A6%E4%B9%A0%E5%9F%BA%E7%A1%80%E6%95%99%E7%A8%8B.pdf) | 深度学习基础概念 |
| <img src="https://imagecollection.oss-cn-beijing.aliyuncs.com/legion/image-20230626214052198.png" width="80" alt=""> | **吴恩达深度学习课程笔记** | [在线阅读](http://www.ai-start.com/dl2017/) | deeplearning.ai 课程个人笔记 |
| <img src="https://imagecollection.oss-cn-beijing.aliyuncs.com/legion/20230626214205.png" width="80" alt=""> | **MIT Deep Learning**<br>MIT | [课程主页](https://deeplearning.mit.edu/) | MIT 2019 视频课程 |
| <img src="https://imagecollection.oss-cn-beijing.aliyuncs.com/legion/image-20230627160451314.png" width="80" alt=""> | **李宏毅机器学习 / 深度学习课程**<br>台湾大学 | [个人主页](https://speech.ee.ntu.edu.tw/~hylee/index.php) | 网课、讲义与作业 |
| <img src="https://imagecollection.oss-cn-beijing.aliyuncs.com/legion/image-20230627160728507.png" width="80" alt=""> | **Grokking Deep Learning**<br>Andrew Trask | [GitHub](https://github.com/iamtrask/Grokking-Deep-Learning) | 图解深度学习，附 Jupyter 笔记 |
| <img src="https://imagecollection.oss-cn-beijing.aliyuncs.com/legion/image-20230627160941041.png" width="80" alt=""> | **神经网络与深度学习**<br>邱锡鹏（复旦大学） | [教材 PDF](../books/%5B%E7%A5%9E%E7%BB%8F%E7%BD%91%E7%BB%9C%E4%B8%8E%E6%B7%B1%E5%BA%A6%E5%AD%A6%E4%B9%A0%5D%5B%E9%82%B1%E9%94%A1%E9%B9%8F%5D/nndl-book.pdf) · [3 小时入门 PDF](../books/%5B%E7%A5%9E%E7%BB%8F%E7%BD%91%E7%BB%9C%E4%B8%8E%E6%B7%B1%E5%BA%A6%E5%AD%A6%E4%B9%A0%5D%5B%E9%82%B1%E9%94%A1%E9%B9%8F%5D/%E7%A5%9E%E7%BB%8F%E7%BD%91%E7%BB%9C%E4%B8%8E%E6%B7%B1%E5%BA%A6%E5%AD%A6%E4%B9%A0-3%E5%B0%8F%E6%97%B6.pdf) · [PPT](../books/%5B%E7%A5%9E%E7%BB%8F%E7%BD%91%E7%BB%9C%E4%B8%8E%E6%B7%B1%E5%BA%A6%E5%AD%A6%E4%B9%A0%5D%5B%E9%82%B1%E9%94%A1%E9%B9%8F%5D/%E7%A5%9E%E7%BB%8F%E7%BD%91%E7%BB%9C%E4%B8%8E%E6%B7%B1%E5%BA%A6%E5%AD%A6%E4%B9%A0-3%E5%B0%8F%E6%97%B6.pptx) | 系统的中文深度学习教材 |
| <img src="https://imagecollection.oss-cn-beijing.aliyuncs.com/legion/image-20230627161158467.png" width="80" alt=""> | **CS230: Deep Learning**<br>Stanford | [课程主页](https://web.stanford.edu/class/cs230/) | 吴恩达斯坦福深度学习课程 |

### 深度学习理论与实战

| 封面 | 书名 / 课程 | 资源 | 说明 |
| :---: | --- | --- | --- |
| <img src="https://imagecollection.oss-cn-beijing.aliyuncs.com/legion/image-20230627163520134.png" width="80" alt=""> | **Deep Learning from Scratch**<br>斋藤康毅 | [PDF](../books/%E3%80%8A%E6%B7%B1%E5%BA%A6%E5%AD%A6%E4%B9%A0%E5%85%A5%E9%97%A8%EF%BC%9A%E5%9F%BA%E4%BA%8EPython%E7%9A%84%E7%90%86%E8%AE%BA%E4%B8%8E%E5%AE%9E%E7%8E%B0%E3%80%8B%E9%AB%98%E6%B8%85%E4%B8%AD%E6%96%87%E7%89%88.pdf) | 《深度学习入门：基于 Python 的理论与实现》（鱼书） |
| <img src="https://imagecollection.oss-cn-beijing.aliyuncs.com/legion/image-20230627165557393.png" width="80" alt=""> | **Deep Learning**<br>Goodfellow, Bengio & Courville | [English](../books/Deep_Learning_Yoshua_Bengio.pdf) · [中文](../books/dlbook_cn_public.pdf) | “花书”，深度学习理论奠基之作 |
| <img src="https://imagecollection.oss-cn-beijing.aliyuncs.com/legion/image-20230627165142233.png" width="80" alt=""> | **Deep Learning with Python**<br>François Chollet | [English](../books/Deep_Learning_with_Python.pdf) · [中文](../books/Python_%E6%B7%B1%E5%BA%A6%E5%AD%A6%E4%B9%A0.pdf) | 《Python 深度学习》，Keras 作者撰写 |
| <img src="https://imagecollection.oss-cn-beijing.aliyuncs.com/legion/image-20230627165315414.png" width="80" alt=""> | **Python Machine Learning**<br>Sebastian Raschka | [PDF](../books/Python_Machine_Learning.%20Machine_Learning_and_Deep_Learning_with_Python_scikit-learn_and_TensorFlow.pdf) | scikit-learn 与 TensorFlow 实践 |
| <img src="https://imagecollection.oss-cn-beijing.aliyuncs.com/legion/image-20230627165427320.png" width="80" alt=""> | **Hands-On Machine Learning with Scikit-Learn & TensorFlow**<br>Aurélien Géron | [PDF](../books/OReilly.Hands-On.Machine.Learning.with.Scikit-Learn.and.TensorFlow.2017.3.pdf) | 动手学机器学习与深度学习 |
| <img src="https://imagecollection.oss-cn-beijing.aliyuncs.com/legion/image-20230627165715323.png" width="80" alt=""> | **Deep Learning with PyTorch**<br>Eli Stevens, Luca Antiga & Thomas Viehmann | [中文](../books/%E3%80%8Apytorch%E6%B7%B1%E5%BA%A6%E5%AD%A6%E4%B9%A0%E5%AE%9E%E6%88%98%E3%80%8B%E4%B8%AD%E6%96%87PDF%2B%E4%BC%8A%E8%8E%B1.pdf) · [English](../books/Deep_Learning_With_Pytorch.pdf) | 《PyTorch 深度学习实战》中英文版 |
| <img src="https://imagecollection.oss-cn-beijing.aliyuncs.com/legion/image-20230627163721061.png" width="80" alt=""> | **PyTorch 深度学习实战** | [PDF](../books/PyTorch%E6%B7%B1%E5%BA%A6%E5%AD%A6%E4%B9%A0%E5%AE%9E%E6%88%98.pdf) | PyTorch 速查 |
| <img src="https://imagecollection.oss-cn-beijing.aliyuncs.com/legion/image-20230627165905693.png" width="80" alt=""> | **深度学习之 PyTorch 物体检测实战** | [PDF](../books/%E6%B7%B1%E5%BA%A6%E5%AD%A6%E4%B9%A0%E4%B9%8BPyTorch%E7%89%A9%E4%BD%93%E6%A3%80%E6%B5%8B%E5%AE%9E%E6%88%98.pdf) | 目标检测实战 |
| <img src="https://imagecollection.oss-cn-beijing.aliyuncs.com/office/image-20231126112429819.png" width="80" alt=""> | **Interpretable Machine Learning**<br>Christoph Molnar | [PDF](../books/iml_chinese.pdf) | 《可解释的机器学习》中文版 |

## 专题教程

### 神经网络模型概览

- [一文看懂25个神经网络模型](https://blog.csdn.net/qq_35082030/article/details/73368962)
- [DNN概述论文：详解前馈、卷积和循环神经网络技术](https://zhuanlan.zhihu.com/p/29141828)
- [colah's blog](http://colah.github.io/)
- [Model Zoo](https://modelzoo.co/)
- [GitHub上的机器学习/深度学习综述项目合集](https://zhuanlan.zhihu.com/p/60245227)
- [AlphaTree-graphic-deep-neural-network](https://github.com/weslynn/AlphaTree-graphic-deep-neural-network)

### 卷积神经网络（CNN）

#### 综述与发展

- [94页论文综述卷积神经网络：从基础技术到研究前景](https://zhuanlan.zhihu.com/p/35388569)

##### 图像分类

- [从LeNet-5到DenseNet](https://zhuanlan.zhihu.com/p/31006686)
- [深度学习笔记（十一）网络 Inception, Xception, MobileNet, ShuffeNet, ResNeXt, SqueezeNet, EfficientNet, MixConv](https://www.cnblogs.com/xuanyuyt/p/11329998.html)
- [CNN网络结构的发展](https://zhuanlan.zhihu.com/p/68411179)
- [Awesome - Image Classification：论文与代码大全](https://github.com/weiaicunzai/awesome-image-classification)
- [pytorch-image-models](https://github.com/rwightman/pytorch-image-models)

##### 目标检测

- [深度学习之目标检测的前世今生（Mask R-CNN）](https://zhuanlan.zhihu.com/p/32830206)
- [深度学习目标检测模型全面综述：Faster R-CNN、R-FCN和SSD](https://zhuanlan.zhihu.com/p/29434605)
- [从RCNN到SSD，这应该是最全的一份目标检测算法盘点](https://zhuanlan.zhihu.com/p/36184131)
- [目标检测算法综述三部曲](https://zhuanlan.zhihu.com/p/40047760)
  - [基于深度学习的目标检测算法综述（一）](https://zhuanlan.zhihu.com/p/40047760)
  - [基于深度学习的目标检测算法综述（二）](https://zhuanlan.zhihu.com/p/40020809)
  - [基于深度学习的目标检测算法综述（三）](https://zhuanlan.zhihu.com/p/40102001)
- From RCNN to YOLOv3：[上](https://zhuanlan.zhihu.com/p/35724768)，[下](https://zhuanlan.zhihu.com/p/35731743)
- [后 R-CNN时代， Faster R-CNN、SSD、YOLO 各类变体统治下的目标检测综述：Faster R-CNN系列胜了吗？](https://zhuanlan.zhihu.com/p/38709522)
- [目标检测进化史](https://zhuanlan.zhihu.com/p/60590369)
- [CVPR2019目标检测方法进展综述](https://zhuanlan.zhihu.com/p/59376548)
- [一文看尽21篇目标检测最新论文（腾讯/Google/商汤/旷视/清华/浙大/CMU/华科/中科院等](https://zhuanlan.zhihu.com/p/61080508)
- [我这两年的目标检测](https://zhuanlan.zhihu.com/p/82491218)
- Anchor-Free目标检测算法: [第一篇：arxiv2015_baidu_DenseBox](https://zhuanlan.zhihu.com/p/40221183)， [如何评价最新的anchor-free目标检测模型FoveaBox？](https://www.zhihu.com/question/319605567/answer/647844997), [FCOS: 最新的one-stage逐像素目标检测算法](https://zhuanlan.zhihu.com/p/61644900) · [最新的Anchor-Free目标检测模型FCOS，现已开源！](https://zhuanlan.zhihu.com/p/62198865) · [中科院牛津华为诺亚提出CenterNet，one-stage detector可达47AP，已开源！](https://zhuanlan.zhihu.com/p/62789701) · [AnchorFreeDetection](https://github.com/VCBE123/AnchorFreeDetection)
- [Anchor free深度学习的目标检测方法](https://zhuanlan.zhihu.com/p/64563186)
- [聊聊Anchor的"前世今生"（上）](https://zhuanlan.zhihu.com/p/63273342) · [聊聊Anchor的"前世今生"（下）](https://zhuanlan.zhihu.com/p/68291859)
- [目标检测算法综述之FPN优化篇](https://zhuanlan.zhihu.com/p/62975854) · [一文看尽物体检测中的各种FPN](https://zhuanlan.zhihu.com/p/148738276)
- [awesome-object-detection：论文与代码](https://github.com/amusi/awesome-object-detection)
- [deep_learning_object_detection](https://github.com/hoya012/deep_learning_object_detection)
- [ObjectDetectionImbalance](https://github.com/kemaloksuz/ObjectDetectionImbalance)

##### 图像分割（语义分割、实例分割、全景分割）

- [图像语义分割(Semantic segmentation) Survey](https://zhuanlan.zhihu.com/p/36801104)
- [干货 | 一文概览主要语义分割网络](https://blog.csdn.net/qq_20084101/article/details/80432960)
- [语义分割 发展综述](https://zhuanlan.zhihu.com/p/37618829)
- [9102年了，语义分割的入坑指南和最新进展都是什么样的](https://zhuanlan.zhihu.com/p/76603228)
- [实例分割最新最全面综述：从Mask R-CNN到BlendMask](https://zhuanlan.zhihu.com/p/110132002)
- [语义分割综述：深度学习背景下的语义分割的发展状况【推荐】](https://zhuanlan.zhihu.com/p/133212654)
- [Awesome Semantic Segmentation：论文与代码](https://github.com/mrgloom/awesome-semantic-segmentation)
- [一篇看完就懂的最新语义分割综述](https://zhuanlan.zhihu.com/p/110123136)
- [基于深度学习的语义分割综述](https://zhuanlan.zhihu.com/p/142451150)

##### 轻量化卷积神经网络

- [纵览轻量化卷积神经网络：SqueezeNet、MobileNet、ShuffleNet、Xception](https://zhuanlan.zhihu.com/p/32746221)

##### 人脸相关

- [如何走近深度学习人脸识别？你需要这篇超长综述 | 附开源代码](https://zhuanlan.zhihu.com/p/35295839)
- 人脸检测和识别算法综述
  - [人脸检测算法综述 ](https://zhuanlan.zhihu.com/p/36621308)
  - [人脸检测背景介绍和发展现状](https://zhuanlan.zhihu.com/p/32702868)
  - [人脸识别算法演化史](https://zhuanlan.zhihu.com/p/36416906)
  - [CascadeCNN](https://blog.csdn.net/shuzfan/article/details/50358809)
  - [MTCNN](https://blog.csdn.net/qq_14845119/article/details/52680940)
  - [awesome-Face_Recognition](https://github.com/ChanChiChoi/awesome-Face_Recognition)
  - [异质人脸识别研究综述](https://zhuanlan.zhihu.com/p/64191484)
  - [老板来了：人脸识别+手机推送，老板来了你立刻知道。](https://zhuanlan.zhihu.com/p/26431250) · [手把手教你用Python实现人脸识别](https://zhuanlan.zhihu.com/p/33456076) · [人脸识别项目，网络模型，损失函数，数据集相关总结](https://www.jianshu.com/p/e57205edc364)
  - [基于深度学习的人脸识别技术综述](https://zhuanlan.zhihu.com/p/24816781) · [如何走近深度学习人脸识别？你需要这篇超长综述](https://zhuanlan.zhihu.com/p/35295839) · [人脸识别损失函数综述（附开源实现）](https://zhuanlan.zhihu.com/p/51324547) · [Face Recognition Loss on Mnist with Pytorch](https://zhuanlan.zhihu.com/p/64427565) · [人脸识别的LOSS（上）](https://zhuanlan.zhihu.com/p/34404607) · [人脸识别的LOSS（下）](https://zhuanlan.zhihu.com/p/34436551)
- 人脸关键点检测
  - [【每周CV论文推荐】 初学深度学习人脸关键点检测必读文章](https://zhuanlan.zhihu.com/p/88344339)
  - [从传统方法到深度学习，人脸关键点检测方法综述](https://mp.weixin.qq.com/s/CvdeV5xgUF0kStJQdRst0w)
  - [人脸关键点检测综述](https://zhuanlan.zhihu.com/p/42968117)
  - [人脸专集4 | 遮挡、光照等因素的人脸关键点检测](https://zhuanlan.zhihu.com/p/62824113)
  - [【Face key point detection】人脸关键点检测实现](https://zhuanlan.zhihu.com/p/52525598)
  - [OpenCV实战：人脸关键点检测（FaceMark）](https://zhuanlan.zhihu.com/p/35390012)
  - [CenterFace+TensorRT部署人脸和关键点检测400fps](https://zhuanlan.zhihu.com/p/106774468)

##### 图像超分辨率

- [深度学习图像超分辨率综述](https://zhuanlan.zhihu.com/p/57564211)
- [从SRCNN到EDSR，总结深度学习端到端超分辨率方法发展历程](https://zhuanlan.zhihu.com/p/31664818)

##### 行人重识别

- [【CVPR2019正式公布】行人重识别论文](https://zhuanlan.zhihu.com/p/62843442)，[2019 行人再识别年度进展回顾](https://zhuanlan.zhihu.com/p/64004977)

##### 图像着色

- [Awesome-Image-Colorization](https://github.com/MarkMoHR/Awesome-Image-Colorization)

##### 边缘检测

- [Awesome-Edge-Detection-Papers](https://github.com/MarkMoHR/Awesome-Edge-Detection-Papers)

##### OCR 与文本检测

- [2019CVPR文本检测综述](https://zhuanlan.zhihu.com/p/67319122)
- [OCR文字处理](https://zhuanlan.zhihu.com/p/65707543)
- [自然场景文本检测识别技术综述](https://mp.weixin.qq.com/s?__biz=MzU4MjQ3MDkwNA==&mid=2247485142&idx=1&sn=c0e01da30eb5e750be453eabe4be2bf4&chksm=fdb69b41cac11257ae22c7dac395e9651dab628fc35dd6d3c02d9566a8c7f5f2b56353d58a64&token=1065243837&lang=zh_CN#rd)

##### 点云

- [awesome-point-cloud-analysis](https://zhuanlan.zhihu.com/p/65690433)

##### 细粒度图像分类

- [超全深度学习细粒度图像分析：项目、综述、教程一网打尽](https://zhuanlan.zhihu.com/p/73542103)

##### 图像检索

- 图像检索的十年[上](https://mp.weixin.qq.com/s/sM78DCOK3fuG2JrP2QaSZA)、[下](https://mp.weixin.qq.com/s/yzVMDEpwbXVS0y-CwWSBEA)

##### 人群计数

- [人群计数](http://chuansong.me/n/443237851736), [1](https://www.cnblogs.com/wmr95/p/8134692.html), [2](https://blog.csdn.net/u011285477/article/details/51954989), [3](https://blog.csdn.net/qingqingdeaini/article/details/79922549)

#### 教程

##### 前馈神经网络

- [从基本原理到梯度下降，小白都能看懂的神经网络教程](https://zhuanlan.zhihu.com/p/59385110)

##### 激活函数

- [激活函数一览](https://zhuanlan.zhihu.com/p/30567264) · [深度学习中几种常见的激活函数理解与总结](https://www.cnblogs.com/XDU-Lakers/p/10557496.html)
- [一个激活函数需要具有哪些必要的属性](https://www.zhihu.com/question/67366051)

##### 反向传播算法

- [反向传播算法（过程及公式推导）](https://blog.csdn.net/u014313009/article/details/51039334)
- [通俗理解神经网络BP传播算法](https://zhuanlan.zhihu.com/p/24801814)

##### 优化问题

- [神经网络训练中的梯度消失与梯度爆炸](https://zhuanlan.zhihu.com/p/25631496)
- [梯度消失和梯度爆炸问题详解](https://www.jianshu.com/p/3f35e555d5ba)
- [详解深度学习中的梯度消失、爆炸原因及其解决方法](https://zhuanlan.zhihu.com/p/33006526) · [神经网络梯度消失和梯度爆炸及解决办法](https://blog.csdn.net/program_developer/article/details/80032376)

##### 卷积层

- [A Comprehensive Introduction to Different Types of Convolutions in Deep Learning](https://towardsdatascience.com/a-comprehensive-introduction-to-different-types-of-convolutions-in-deep-learning-669281e58215) · 翻译：[上](https://www.leiphone.com/news/201902/D2Mkv61w9IPq9qGh.html)、[下](https://www.leiphone.com/news/201902/biIqSBpehsaXFwpN.html?uniqueCode=OTEsp9649VqJfUcO)
- [卷积有多少种？一文读懂深度学习中的各种卷积](https://zhuanlan.zhihu.com/p/57575810)
- [各种卷积](https://www.cnblogs.com/cvtoEyes/p/8848815.html)
- [Convolution Network及其变种（反卷积、扩展卷积、因果卷积、图卷积）](https://www.cnblogs.com/yangperasd/p/7071657.html)
- [深度学习基础--卷积类型](https://zhuanlan.zhihu.com/p/59839551)
- [变形卷积核、可分离卷积](https://zhuanlan.zhihu.com/p/28749411)
- [对深度可分离卷积、分组卷积、扩张卷积、转置卷积（反卷积）的理解](https://blog.csdn.net/chaolei3/article/details/79374563)
- [反卷积](https://buptldy.github.io/2016/10/29/2016-10-29-deconv/)
- [Dilated/Atrous conv 空洞卷积/多孔卷积](https://blog.csdn.net/silence2015/article/details/79748729)
- [卷积层输出大小尺寸计算及 “SAME” 和 “VALID”](https://blog.csdn.net/weixin_37697191/article/details/89527315) · [卷积的三种模式full, same, valid以及padding的same, valid](https://zhuanlan.zhihu.com/p/62760780)
- [正常卷积与空洞卷积输出特征图与感受野大小的计算](https://blog.csdn.net/qq_43232545/article/details/103317773)
- [【Tensorflow】tf.nn.depthwise_conv2d如何实现深度卷积?](https://blog.csdn.net/mao_xiao_feng/article/details/78003476)
- [【Tensorflow】tf.nn.atrous_conv2d如何实现空洞卷积？](https://blog.csdn.net/mao_xiao_feng/article/details/78003730)
- [【Tensorflow】tf.nn.separable_conv2d如何实现深度可分卷积?](https://blog.csdn.net/mao_xiao_feng/article/details/78002811)
- [【TensorFlow】tf.nn.conv2d_transpose是怎样实现反卷积的？](https://blog.csdn.net/mao_xiao_feng/article/details/71713358)

##### 池化层

- [卷积神经网络中的各种池化操作](https://zhuanlan.zhihu.com/p/112216409)

##### 卷积神经网络

- [卷积神经网络工作原理](https://www.zhihu.com/question/39022858)
- [「七夕的礼物」: 一日搞懂卷积神经网络](https://zhuanlan.zhihu.com/p/28863709)
- [一文读懂卷积神经网络中的1x1卷积核](https://zhuanlan.zhihu.com/p/40050371)
- [如何理解神经网络中通过add和concate的方式融合特征？](https://blog.csdn.net/xiaojiajia007/article/details/86008415) · [神经网络中对需要concat的特征进行线性变换然后相加是否好于直接concat?](https://www.zhihu.com/question/389912594/answer/1178054600)
- [CNN 模型所需的计算力（flops）和参数（parameters）数量是怎么计算的？](https://www.zhihu.com/question/65305385) · [深度学习中卷积的参数量和计算量](https://www.cnblogs.com/hejunlin1992/p/12978988.html)

##### 图像分类网络详解

- [经典CNN模型LeNet解读](https://zhuanlan.zhihu.com/p/41736894)
- [机器学习进阶笔记之三 | 深入理解Alexnet](https://zhuanlan.zhihu.com/p/22659166)
- [一文读懂VGG网络](https://zhuanlan.zhihu.com/p/41423739)
- [Inception V1,V2,V3,V4 模型总结](https://zhuanlan.zhihu.com/p/52802896)
- [ResNet解析](https://blog.csdn.net/lanran2/article/details/79057994)
- [一文简述ResNet及其多种变体](https://zhuanlan.zhihu.com/p/35985680)
- [CapsNet入门系列](http://mp.weixin.qq.com/s?__biz=MzI3ODkxODU3Mg==&mid=2247484099&idx=1&sn=97e209f1a9860c8d8c51e81d98fc8a0a&chksm=eb4ee600dc396f16624a33cdfc0ead905e62ae9447b49b20146020e6cbd7d71f089101512a40&scene=21#wechat_redirect)
  - [CapsNet入门系列之一：胶囊网络背后的直觉](http://mp.weixin.qq.com/s?__biz=MzI3ODkxODU3Mg==&mid=2247484099&idx=1&sn=97e209f1a9860c8d8c51e81d98fc8a0a&chksm=eb4ee600dc396f16624a33cdfc0ead905e62ae9447b49b20146020e6cbd7d71f089101512a40&scene=21#wechat_redirect)
  - [CapsNet入门系列之二：胶囊如何工作](http://mp.weixin.qq.com/s?__biz=MzI3ODkxODU3Mg==&mid=2247484165&idx=1&sn=0ca679e3a5f499f8d8addb405fe3df83&chksm=eb4ee7c6dc396ed0a330fcac12690110bcaf9a8a10794dbc5e1a326c69ecbb140140f55fd6ba&scene=21#wechat_redirect)
  - [CapsNet入门系列之三：囊间动态路由算法](http://mp.weixin.qq.com/s?__biz=MzI3ODkxODU3Mg==&mid=2247484433&idx=1&sn=3afe4605bc2501eebbc41c6dd1af9572&chksm=eb4ee0d2dc3969c4619d6c1097d5c949c76c6c854e60d36eba4388da2c3855747818d062c90a&scene=21#wechat_redirect)
  - [CapsNet入门系列之四：胶囊网络架构](https://mp.weixin.qq.com/s/6CRSen8P6zKaMGtX8IRfqw)
- [深入剖析MobileNet和它的变种（例如：ShuffleNet）为什么会变快？](https://zhuanlan.zhihu.com/p/158591662)
- [CNN模型之ShuffleNet](https://zhuanlan.zhihu.com/p/32304419)
- [ShuffleNet V2和四个网络架构设计准则](https://zhuanlan.zhihu.com/p/40980942)
- [ResNeXt 深入解读与模型实现](https://zhuanlan.zhihu.com/p/78019001)
- [如何评价Momenta ImageNet 2017夺冠架构SENet?](https://www.zhihu.com/question/63460684)
- [CBAM：卷积块注意力模块](https://zhuanlan.zhihu.com/p/79419670) · [CBAM: Convolutional Block Attention Module](https://zhuanlan.zhihu.com/p/65529934)
- [SKNet——SENet孪生兄弟篇](https://zhuanlan.zhihu.com/p/59690223)
- [GCNet：当Non-local遇见SENet](https://zhuanlan.zhihu.com/p/64988633)
- [深度学习笔记（十一）网络 Inception, Xception, MobileNet, ShuffeNet, ResNeXt, SqueezeNet, EfficientNet, MixConv](https://www.cnblogs.com/xuanyuyt/p/11329998.html)
- [如何评价最新的Octave Convolution？](https://www.zhihu.com/question/320462422)
- [ResNeSt 之语义分割](https://zhuanlan.zhihu.com/p/136105870) · [关于ResNeSt的点滴疑惑](https://zhuanlan.zhihu.com/p/133805433) · [ResNeSt在刷榜之后被ECCV2020 strong reject](https://zhuanlan.zhihu.com/p/143214871)

##### 目标检测网络详解

- [目标检测的性能评价指标](https://zhuanlan.zhihu.com/p/70306015) · [NMS和计算mAP时的置信度阈值和IoU阈值 ](https://zhuanlan.zhihu.com/p/75348108) · [白话mAP](https://zhuanlan.zhihu.com/p/60834912) · [目标检测模型的评估指标mAP详解(附代码）](https://zhuanlan.zhihu.com/p/37910324)
- [深度学习中IU、IoU(Intersection over Union)](https://blog.csdn.net/iamoldpan/article/details/78799857)
- [Selective Search for Object Detection ](https://www.learnopencv.com/selective-search-for-object-detection-cpp-python/)[（译文）](https://blog.csdn.net/guoyunfei20/article/details/78723646)
- [Region Proposal Network(RPN)](https://zhuanlan.zhihu.com/p/106192020)
- [边框回归(Bounding Box Regression)详解](https://blog.csdn.net/zijin0802034/article/details/77685438)
- [NMS——非极大值抑制](https://blog.csdn.net/shuzfan/article/details/52711706) · [非极大值抑制NMS的python实现](https://zhuanlan.zhihu.com/p/128125301)
- [一文打尽目标检测NMS——精度提升篇](https://zhuanlan.zhihu.com/p/151914931) · [一文打尽目标检测NMS——效率提升篇](https://zhuanlan.zhihu.com/p/157900024)
- [目标检测回归损失函数简介：SmoothL1/IoU/GIoU/DIoU/CIoU Loss](https://zhuanlan.zhihu.com/p/104236411)
- [将CNN引入目标检测的开山之作：R-CNN](https://zhuanlan.zhihu.com/p/23006190)
- [R-CNN论文详解](https://blog.csdn.net/u014696921/article/details/52824097)
- [深度学习（十八）基于R-CNN的物体检测](https://blog.csdn.net/hjimce/article/details/50187029)
- [Fast R-CNN](https://zhuanlan.zhihu.com/p/24780395)
- [深度学习（六十四）Faster R-CNN物体检测](https://blog.csdn.net/hjimce/article/details/73382553) · [你真的学会RoI Pooling了吗?](https://zhuanlan.zhihu.com/p/59692298)
- [目标检测论文阅读：Feature Pyramid Networks for Object Detection](https://zhuanlan.zhihu.com/p/36461718)
- [SSD](https://zhuanlan.zhihu.com/p/24954433)
- [实例分割--Mask RCNN详解(ROI Align / Loss Function)](https://www.codetd.com/article/2554465) · [令人拍案称奇的Mask RCNN](https://zhuanlan.zhihu.com/p/37998710)
- [何恺明大神的「Focal Loss」，如何更好地理解？](https://zhuanlan.zhihu.com/p/32423092) · [FocalLoss 对样本不平衡的权重调节和减低损失值](https://zhuanlan.zhihu.com/p/82148525) · [focal_loss 多类别和二分类 Pytorch代码实现](https://blog.csdn.net/qq_33278884/article/details/91572173) · [多分类focal loss及其tensorflow实现](https://blog.csdn.net/qq_39012149/article/details/96184383)
- [堪比Focal Loss！解决目标检测中样本不平衡的无采样方法](https://zhuanlan.zhihu.com/p/93658728)
- [目标检测正负样本区分策略和平衡策略总结(一)](https://zhuanlan.zhihu.com/p/138824387) · [目标检测正负样本区分策略和平衡策略总结(二)](https://zhuanlan.zhihu.com/p/138828372) · [目标检测正负样本区分策略和平衡策略总结(三）](https://zhuanlan.zhihu.com/p/144659734)
- [YOLO](http://www.mamicode.com/info-detail-2314392.html) · [目标检测|YOLO原理与实现](https://zhuanlan.zhihu.com/p/32525231) · [图解YOLO](https://zhuanlan.zhihu.com/p/24916786) · [【论文解读】Yolo三部曲解读——Yolov1](https://zhuanlan.zhihu.com/p/70387154)
- [目标检测|YOLOv2原理与实现(附YOLOv3)](https://zhuanlan.zhihu.com/p/35325884?group_id=966229905398362112) · [YOLO2](https://zhuanlan.zhihu.com/p/25167153) · [【论文解读】Yolo三部曲解读——Yolov2](https://zhuanlan.zhihu.com/p/74540100)
- [<机器爱学习>YOLO v3深入理解](https://zhuanlan.zhihu.com/p/49556105) · [【论文解读】Yolo三部曲解读——Yolov3](https://zhuanlan.zhihu.com/p/76802514)
- [YOLOv4](https://zhuanlan.zhihu.com/p/138510087)
- [目标检测之CornerNet](https://arxiv.org/abs/1808.01244), [1](https://zhuanlan.zhihu.com/p/41825737), [2](https://blog.csdn.net/Hibercraft/article/details/81637451), [3](https://zhuanlan.zhihu.com/p/41759548)
- [目标检测小tricks--样本不均衡处理](https://zhuanlan.zhihu.com/p/60612064)

##### 图像分割网络详解

- [超像素、语义分割、实例分割、全景分割 傻傻分不清 ](https://zhuanlan.zhihu.com/p/50996404) · [语义分割、实例分割和全景分割的区别](https://blog.csdn.net/u013066730/article/details/103613154)
- [语义分割卷积神经网络快速入门](https://blog.csdn.net/qq_20084101/article/details/80455877)
- [图像语义分割入门+FCN/U-Net网络解析](https://zhuanlan.zhihu.com/p/31428783) · [深入理解深度学习分割网络Ｕnet](https://blog.csdn.net/Formlsl/article/details/80373200)
- [Unet神经网络为什么会在医学图像分割表现好？](https://www.zhihu.com/question/269914775)
- [图像语义分割的工作原理和CNN架构变迁](https://zhuanlan.zhihu.com/p/38033032)
- [语义分割中的Attention和低秩重建](https://zhuanlan.zhihu.com/p/77834369)
- [打通多个视觉任务的全能Backbone:HRNet](https://zhuanlan.zhihu.com/p/134253318)

##### 注意力机制

- [深度学习中的注意力模型（2017版）](https://zhuanlan.zhihu.com/p/37601161)
- [Attention Model（mechanism） 的 套路](https://blog.csdn.net/bvl10101111/article/details/78470716)
- [计算机视觉中的注意力机制（推荐）](https://zhuanlan.zhihu.com/p/146130215)
- [More About Attention（推荐）](https://zhuanlan.zhihu.com/p/106662375)
- [计算机视觉中的注意力机制](https://zhuanlan.zhihu.com/p/32928645)
- [NLP中的Attention Mechanism](https://zhuanlan.zhihu.com/p/31547842)
- [Transformer中的Attention](https://mp.weixin.qq.com/s/k8PdZAld2ANVoekuyQxI3w)
- [综述：图像处理中的注意力机制](https://bbs.cvmart.net/topics/2581)

##### 特征融合

- [盘点目标检测中的特征融合技巧（根据YOLO v4总结）](https://zhuanlan.zhihu.com/p/141685352)
- [多尺度融合介绍](https://zhuanlan.zhihu.com/p/147820687)

#### 代码实践

- [PyTorch官方实现ResNet](https://github.com/pytorch/vision/blob/master/torchvision/models/resnet.py) · [pytorch_resnet_cifar10](https://github.com/akamaster/pytorch_resnet_cifar10)
- [PyTorch 63.Coding for FLOPs, Params and Latency](https://zhuanlan.zhihu.com/p/268816646)
- [先读懂CapsNet架构然后用TensorFlow实现](https://zhuanlan.zhihu.com/p/30753326)
- [目标检测-20种模型的原味代码汇总](https://zhuanlan.zhihu.com/p/37056927)
- [TensorFlow Object Detection API 教程](https://blog.csdn.net/qq_36148847/article/details/79306762)
  - [TensorFlow 对象检测 API 教程1](https://blog.csdn.net/qq_36148847/article/details/79306762)
  - [TensorFlow 对象检测 API 教程2](https://blog.csdn.net/qq_36148847/article/details/79307598)
  - [TensorFlow 对象检测 API 教程3](https://blog.csdn.net/qq_36148847/article/details/79307751)
  - [TensorFlow 对象检测 API 教程 4](https://blog.csdn.net/qq_36148847/article/details/79307931)
  - [TensorFlow 对象检测 API 教程5](https://blog.csdn.net/qq_36148847/article/details/79307933)
- [在TensorFlow+Keras环境下使用RoI池化一步步实现注意力机制](https://zhuanlan.zhihu.com/p/65327747)
- [mxnet如何查看参数数量](https://discuss.gluon.ai/t/topic/7216) · [mxnet查看FLOPS](https://github.com/likelyzhao/CalFLOPS-Mxnet)
- [Pytorch-UNet](https://github.com/milesial/Pytorch-UNet)
- [segmentation_models.pytorch](https://github.com/qubvel/segmentation_models.pytorch)

### 生成对抗网络（GAN）

#### 综述与发展

- [千奇百怪的GAN变体](https://zhuanlan.zhihu.com/p/26491601)
- [苏剑林博客，讲解得淋漓尽致](https://kexue.fm/tag/GAN/)
- [The GAN Landscape：Losses, Architectures, Regularization, and Normalization](https://arxiv.org/pdf/1807.04720.pdf)
- [深度学习新星：GAN的基本原理、应用和走向](https://www.leiphone.com/news/201701/Kq6FvnjgbKK8Lh8N.html)
- [GAN生成图像综述](https://zhuanlan.zhihu.com/p/62746494)
- [2017年GAN 计算机视觉相关paper汇总](https://zhuanlan.zhihu.com/p/29882709)
- [必读的10篇关于GAN的论文](https://zhuanlan.zhihu.com/p/72745900)

#### 教程

- [GAN原理学习笔记](https://zhuanlan.zhihu.com/p/27295635)
- [GAN万字长文综述](https://zhuanlan.zhihu.com/p/58812258)
- [极端图像压缩的对抗生成网络](https://zhuanlan.zhihu.com/p/35783437?group_id=969598777652420608)
- [台湾大学李宏毅GAN教程](https://www.youtube.com/watch?v=0CKeqXl5IY0&feature=youtu.be)
  - [Basic](https://github.com/Mikoto10032/DeepLearning/blob/master/books/GAN-Basic%20Idea%20(2017.04.21).pdf)（原链接已失效）
  - [Improving](https://github.com/Mikoto10032/DeepLearning/blob/master/books/GAN-Improving%20GAN%20(2017.05.05).pdf)（原链接已失效）
- [CycleGAN：图片风格，想换就换 | ICCV 2017论文解读](https://zhuanlan.zhihu.com/p/34711316)
- [Wasserstein GAN](https://zhuanlan.zhihu.com/p/25071913) · [GAN：两者分布不重合JS散度为log2的数学证明](https://blog.csdn.net/Invokar/article/details/88917214)
- [用变分推断统一理解生成模型（VAE、GAN、AAE、ALI）](https://zhuanlan.zhihu.com/p/40105143)

#### 代码实践

- [GAN学习指南：从原理入门到制作生成Demo](https://zhuanlan.zhihu.com/p/24767059)
- [机器之心GitHub项目：GAN完整理论推导与实现](https://zhuanlan.zhihu.com/p/29837245)
- [在Keras上实现GAN：构建消除图片模糊的应用](https://zhuanlan.zhihu.com/p/35030377)

### 循环神经网络（RNN）与 NLP

#### 综述与发展

- [从90年代的SRNN开始，纵览循环神经网络27年的研究进展](https://zhuanlan.zhihu.com/p/32668465)

#### 教程

- [Awesome-Chinese-NLP](https://github.com/crownpku/Awesome-Chinese-NLP)
- [nlp-pytorch-zh](https://github.com/apachecn/nlp-pytorch-zh)
- [完全图解RNN、RNN变体、Seq2Seq、Attention机制](https://zhuanlan.zhihu.com/p/28054589)
- [循环神经网络(RNN, Recurrent Neural Networks)介绍](https://blog.csdn.net/heyongluoyao8/article/details/48636251)
- [RNN以及LSTM的介绍和公式梳理](https://blog.csdn.net/Dark_Scope/article/details/47056361)
- [（译）理解长短期记忆(LSTM) 神经网络](https://zhuanlan.zhihu.com/p/24018768)
- [ 一文读懂LSTM和RNN](https://zhuanlan.zhihu.com/p/35878575?group_id=970350175025385472)
- [探索LSTM：基本概念到内部结构](https://zhuanlan.zhihu.com/p/27345523)
- [ 翻译：深入理解LSTM系列](https://blog.csdn.net/matrix_space/article/details/53374040)
- [深入理解 LSTM 网络 (一)](https://blog.csdn.net/matrix_space/article/details/53374040)
- [深入理解 LSTM 网络 (二)](https://blog.csdn.net/matrix_space/article/details/53376870)
- [LSTM](https://zhuanlan.zhihu.com/p/32085405)
- [深度学习其五 循环神经网络](https://zybuluo.com/hanbingtao/note/541458)
- [用循环神经网络进行文件无损压缩：斯坦福大学提出DeepZip](https://zhuanlan.zhihu.com/p/32582764)
- 吴恩达序列建模课程
  - [Coursera吴恩达《序列模型》课程笔记（1）-- 循环神经网络（RNN）](https://zhuanlan.zhihu.com/p/34309635)
  - [Coursera吴恩达《序列模型》课程笔记（2）-- NLP & Word Embeddings](https://zhuanlan.zhihu.com/p/34975871)
  - [Coursera吴恩达《序列模型》课程笔记（3）-- Sequence models & Attention mechanism](https://zhuanlan.zhihu.com/p/35532553)
- word2vec
  - 原理
    - [NLP 秒懂词向量Word2vec的本质](https://zhuanlan.zhihu.com/p/26306795)
    - [一篇通俗易懂的word2vec](https://zhuanlan.zhihu.com/p/35500923)
    - [YJango的Word Embedding--介绍](https://zhuanlan.zhihu.com/p/27830489)
    - [nlp中的词向量对比：word2vec/glove/fastText/elmo/GPT/bert](https://zhuanlan.zhihu.com/p/56382372)
    - [词嵌入（word2vec）](https://zh.diveintodeeplearning.org/chapter_natural-language-processing/word2vec.html)
    - [谈谈谷歌word2vec的原理](https://blog.csdn.net/wangyangzhizhou/article/details/77073023)
    - [Word2Vec中为什么使用负采样？](https://zhuanlan.zhihu.com/p/67117737)
  - 训练词向量
    - [练习-word2vec](https://zhuanlan.zhihu.com/p/29200034)
    - [word2vec方法的实现和应用](https://zhuanlan.zhihu.com/p/31886824)
    - [自然语言处理入门 word2vec 使用tensorflow自己训练词向量](https://blog.csdn.net/wzdjsgf/article/details/79541492)
    - [使用tensorflow实现word2vec中文词向量的训练](https://zhuanlan.zhihu.com/p/28979653)
    - [如何用TensorFlow训练词向量](https://blog.csdn.net/wangyangzhizhou/article/details/77530479?locationNum=1&fps=1)
- [聊聊 Transformer](https://zhuanlan.zhihu.com/p/47812375)
- [基于Transform的机器翻译系统](https://zhuanlan.zhihu.com/p/144825330)
- [基于word2vec训练词向量(一)](https://zhuanlan.zhihu.com/p/35648927)
- [基于word2vec训练词向量(二)](https://zhuanlan.zhihu.com/p/35889385)
- [自然语言处理中的自注意力机制（Self-Attention Mechanism）](https://zhuanlan.zhihu.com/p/35041012)
- [自然语言处理中注意力机制综述](https://zhuanlan.zhihu.com/p/54491016)

#### 代码实践

- [推荐：nlp-tutorial](https://github.com/graykode/nlp-tutorial)
- [nlp-tutorial](https://github.com/lyeoni/nlp-tutorial)
- [tensorflow中RNNcell源码分析以及自定义RNNCell的方法](https://blog.csdn.net/liuchonge/article/details/78405185?locationNum=8&fps=1)
- [TensorFlow中RNN实现的正确打开方式](https://zhuanlan.zhihu.com/p/28196873)
- [TensorFlow RNN 代码](https://zhuanlan.zhihu.com/p/27906426)
- [Tensorflow实现的深度NLP模型集锦](https://zhuanlan.zhihu.com/p/67031035)
- [用tensorflow LSTM如何预测股票价格](https://zhuanlan.zhihu.com/p/33186759)
- [TensorFlow的多层LSTM实践](https://zhuanlan.zhihu.com/p/29797089)
- [《安娜卡列尼娜》文本生成——利用TensorFlow构建LSTM模型](https://zhuanlan.zhihu.com/p/27087310)

### 图神经网络（GNN）

#### 综述与发展

- [Graph Neural Network（GNN）综述](https://zhuanlan.zhihu.com/p/65539782)
- [深度学习时代的图模型，清华发文综述图网络](https://mp.weixin.qq.com/s?__biz=MzA3MzI4MjgzMw==&mid=2650754422&idx=4&sn=0dc881487f362322a875b4ce06e645f7&chksm=871a8908b06d001ef7386ccc752827c20711877a4a23d6a8318978095dd241d118257c607b22&scene=21#wechat_redirect)
- [清华大学图神经网络综述：模型与应用](https://mp.weixin.qq.com/s?__biz=MzA3MzI4MjgzMw==&mid=2650754558&idx=2&sn=7d79191b9ed30679d5d40e22d9cabdf8&chksm=871a8980b06d00962e0dbe984e1d3469214db31cb402b4725a0dfe330249a830b45cb26932b5&scene=21#wechat_redirect)
- [图神经网络概述第三弹：来自IEEE Fellow的GNN综述](https://zhuanlan.zhihu.com/p/54241746)
- [GNN最全文献资料整理](https://github.com/DeepGraphLearning/LiteratureDL4Graph) · [Awesome-Graph-Neural-Networks](https://github.com/nnzhan/Awesome-Graph-Neural-Networks)

#### 教程

- [如何理解 Graph Convolutional Network（GCN）](https://www.zhihu.com/question/54504471)
- [图卷积网络(GCN)新手村完全指南](https://zhuanlan.zhihu.com/p/54505069)
- [何时能懂你的心——图卷积神经网络（GCN）](https://zhuanlan.zhihu.com/p/71200936)
- [图卷积网络GCN的理解与介绍](https://zhuanlan.zhihu.com/p/90470499)
- [一文读懂图卷积GCN](https://zhuanlan.zhihu.com/p/89503068)
- [2020 年 GNN 开卷有益与再谈图卷积](https://zhuanlan.zhihu.com/p/101310106)
- [【GCN】万字长文带你入门 GCN](https://zhuanlan.zhihu.com/p/120311352)
- [如何解决图神经网络（GNN）训练中过度平滑的问题？](https://www.zhihu.com/question/346942899/answer/848298494)
- [全连接的图卷积网络(GCN)和self-attention这些机制有什么区别联系](https://www.zhihu.com/question/366088445) · [CNN与GCN的区别、联系及融合](https://zhuanlan.zhihu.com/p/147654689)

#### 代码实践

- [图卷积网络到底怎么做，这是一份极简的Numpy实现](https://zhuanlan.zhihu.com/p/57235377)
- [DGL](https://docs.dgl.ai/index.html)

### 优化与正则化

- [优化算法纵览](http://fa.bianp.net/teaching/2018/eecs227at/)
- [从梯度下降到Adam](https://zhuanlan.zhihu.com/p/27449596)
- [从梯度下降到拟牛顿法：盘点训练神经网络的五大学习算法](https://zhuanlan.zhihu.com/p/25703402)
- [正则化技术总结](https://zhuanlan.zhihu.com/p/35429054?group_id=966442942538444800)
  - [史上最全面的正则化技术总结与分析--part1](https://zhuanlan.zhihu.com/p/35429054?group_id=966442942538444800)
  - [史上最全面的正则化技术总结与分析--part2](https://zhuanlan.zhihu.com/p/35432128?group_id=966443101011738624)
- [权重衰减（weight decay）与学习率衰减（learning rate decay）](https://zhuanlan.zhihu.com/p/38709373) · [pytorch必须掌握的的4种学习率衰减策略](https://zhuanlan.zhihu.com/p/93624972)
- [最优化算法系列（math）](https://blog.csdn.net/chunyun0716/article/category/6188191/2)
- [神经网络训练中的梯度消失与梯度爆炸](https://zhuanlan.zhihu.com/p/25631496)
- [神经网络的优化及训练](https://zhuanlan.zhihu.com/p/36050743)
- [通俗讲解查全率和查准率](https://zhuanlan.zhihu.com/p/35888543) · [全面梳理：准确率,精确率,召回率,查准率,查全率,假阳性,真阳性,PRC,ROC,AUC,F1](https://zhuanlan.zhihu.com/p/34079183) · [机器学习之类别不平衡问题 (1) —— 各种评估指标](https://zhuanlan.zhihu.com/p/34473430) · [机器学习之类别不平衡问题 (2) —— ROC和PR曲线](https://zhuanlan.zhihu.com/p/34655990) · [AUC详解与python实现](https://zhuanlan.zhihu.com/p/84035782) · [微平均和宏平均](https://zhuanlan.zhihu.com/p/78628437) · [机器学习中的性能度量](https://zhuanlan.zhihu.com/p/74980268) · [精确率、召回率、F1 值、ROC、AUC 各自的优缺点是什么](https://www.zhihu.com/question/30643044)
- [激活函数一览](https://zhuanlan.zhihu.com/p/30567264) · [深度学习中几种常见的激活函数理解与总结](https://www.cnblogs.com/XDU-Lakers/p/10557496.html)
- [深度学习笔记(三)：激活函数和损失函数](https://blog.csdn.net/u014595019/article/details/52562159)
- [激活函数/损失函数汇总](https://zhuanlan.zhihu.com/p/30385380)
- [机器学习中常见的损失函数及其应用场景](https://blog.csdn.net/zuolixiangfisher/article/details/88649110) · [PyTorch的十八个损失函数](https://zhuanlan.zhihu.com/p/61379965)
- [深度度量学习中的损失函数](https://zhuanlan.zhihu.com/p/82199561)
- [反向传播算法（过程及公式推导）](https://blog.csdn.net/u014313009/article/details/51039334)
- [通俗理解神经网络BP传播算法](https://zhuanlan.zhihu.com/p/24801814)
- [Coursera吴恩达《优化深度神经网络》课程笔记（3）-- 超参数调试、Batch正则化和编程框架](https://zhuanlan.zhihu.com/p/30922689)
- [机器学习各种熵](https://zhuanlan.zhihu.com/p/35423404)
- [距离和相似性度量](https://zhuanlan.zhihu.com/p/27305237)
- [机器学习里的黑色艺术：normalization, standardization, regularization](https://zhuanlan.zhihu.com/p/29974820) · [数据标准化/归一化normalization](https://blog.csdn.net/pipisorry/article/details/52247379) · [特征工程中的「归一化」有什么作用？](https://www.zhihu.com/question/20455227)
- [LSTM系列的梯度问题](https://zhuanlan.zhihu.com/p/36101196)
- [损失函数整理](https://zhuanlan.zhihu.com/p/35027284)
- [详解残差块为何有助于解决梯度弥散问题](https://zhuanlan.zhihu.com/p/28124810)
- [FAIR何恺明等人提出组归一化：替代批归一化，不受批量大小限制](https://zhuanlan.zhihu.com/p/34858971)
- Batch Normalization（BN）:[1 ](https://zhuanlan.zhihu.com/p/26702482),[2 ](https://blog.csdn.net/hjimce/article/details/50866313),[3 ](https://bbs.cvmart.net/topics/576),[4 ](https://blog.csdn.net/edogawachia/article/details/80040456), [5](https://zhuanlan.zhihu.com/p/38176412), [6](https://www.zhihu.com/question/38102762), [7](https://zhuanlan.zhihu.com/p/52132614)
- [详解深度学习中的Normalization，不只是BN](https://zhuanlan.zhihu.com/p/33173246) · [如何区分并记住常见的几种 Normalization 算法](https://zhuanlan.zhihu.com/p/69659844)
- [BFGS](https://blog.csdn.net/philosophyatmath/article/details/70173128)
- [详解深度学习中的梯度消失、爆炸原因及其解决方法](https://zhuanlan.zhihu.com/p/33006526) · [神经网络梯度消失和梯度爆炸及解决办法](https://blog.csdn.net/program_developer/article/details/80032376)
- [Dropout](https://arxiv.org/pdf/1207.0580.pdf), [1](https://blog.csdn.net/stdcoutzyx/article/details/49022443), [2](https://blog.csdn.net/hjimce/article/details/50413257), [3](https://blog.csdn.net/shuzfan/article/details/50580915)，[系列解读Dropout](https://blog.csdn.net/shuzfan/article/details/50580915)
- [谱归一化（Spectral Normalization）的理解](https://blog.csdn.net/StreamRock/article/details/83590347)，[常见向量范数和矩阵范数](https://blog.csdn.net/left_la/article/details/9159949)，[谱范数正则（Spectral Norm Regularization）的理解](https://blog.csdn.net/StreamRock/article/details/83539937)
- [L1正则化与L2正则化](https://zhuanlan.zhihu.com/p/35356992) · [深入理解L1、L2正则化](https://zhuanlan.zhihu.com/p/29360425) · [L2正则=Weight Decay？并不是这样](https://zhuanlan.zhihu.com/p/40814046) · [都9102年了，别再用Adam + L2 regularization](https://zhuanlan.zhihu.com/p/63982470)
- [为什么选用交叉熵而不是MSE](https://zhuanlan.zhihu.com/p/61944055) · [为什么使用交叉熵作为损失函数](https://zhuanlan.zhihu.com/p/63731947) · [二元分类为什么不能用MSE做为损失函数？](http://sofasofa.io/forum_main_post.php?postid=1001792) · [为什么平方损失函数不适用分类问题？](https://www.zhihu.com/question/319865092)
- [浅谈神经网络中的梯度爆炸问题](https://zhuanlan.zhihu.com/p/32154263)
- [为什么weight decay能够防止过拟合](https://www.zhihu.com/question/65626362)
- [交叉熵代价函数（作用及公式推导）](https://blog.csdn.net/u014313009/article/details/51043064) · [交叉熵损失的来源、说明、求导与pytorch实现](https://zhuanlan.zhihu.com/p/67782576) · [Softmax函数与交叉熵](https://zhuanlan.zhihu.com/p/27223959) · [极大似然估计与最小化交叉熵损失或者KL散度为什么等价](https://zhuanlan.zhihu.com/p/84764177)
- [梯度下降优化算法纵览](http://ruder.io/optimizing-gradient-descent/), [1](https://blog.csdn.net/qq_23269761/article/details/80901411), [2](https://www.cnblogs.com/guoyaohua/p/8542554.html), [几种优化算法的比较（BGD、SGD、Adam、RMSPROP）](https://blog.csdn.net/qq_32172681/article/details/100979476)
- **Softmax**：[详解softmax函数以及相关求导过程](https://zhuanlan.zhihu.com/p/25723112) · [softmax的log似然代价函数（公式求导）](https://blog.csdn.net/u014313009/article/details/51045303) · [【技术综述】一文道尽softmax loss及其变种](https://zhuanlan.zhihu.com/p/34044634)
- [从最优化的角度看待Softmax损失函数](https://zhuanlan.zhihu.com/p/45014864) · [Softmax理解之二分类与多分类](https://zhuanlan.zhihu.com/p/45368976) · [Softmax理解之Smooth程度控制](https://zhuanlan.zhihu.com/p/49939159) · [Softmax理解之margin](https://zhuanlan.zhihu.com/p/52108088)
- **权重初始化**
  - [神经网络中的权重初始化一览：从基础到Kaiming](https://zhuanlan.zhihu.com/p/62850258)
  - [深度学习中常见的权重初始化方法](https://zhuanlan.zhihu.com/p/138064188)
  - [深度学习中神经网络的几种权重初始化方法](https://blog.csdn.net/u012328159/article/details/80025785)
  - [谈谈神经网络权重为什么不能初始化为0](https://zhuanlan.zhihu.com/p/75879624)
  - [神经网络中的偏置（bias）究竟有这么用？](https://www.zhihu.com/question/305340182)
  - [深度学习里面的偏置为什么不加正则？](https://www.zhihu.com/question/66894061)
- [为什么说bagging是减少variance，而boosting是减少bias?](https://www.zhihu.com/question/26760839)

### 调参与竞赛技巧

#### 调参经验

- [训练的神经网络不工作？一文带你跨过这37个坑](https://blog.csdn.net/jiandanjinxin/article/details/77190687)
- [Deep Learning 之 训练过程中出现NaN问题](https://blog.csdn.net/BVL10101111/article/details/76086344)
- [神经网络训练trick](https://zhuanlan.zhihu.com/p/59918821)
- [你有哪些deep learning（rnn、cnn）调参的经验？](https://www.zhihu.com/question/41631631)
- [GAN的一些小trick](https://zhuanlan.zhihu.com/p/27725664)
- [深度学习与计算机视觉系列(8)_神经网络训练与注意点](https://blog.csdn.net/han_xiaoyang/article/details/50521064)
- [神经网络训练loss不下降原因集合](https://blog.csdn.net/liuweiyuxiang/article/details/80856991) · [ loss不下降的解决方法](https://blog.csdn.net/zongza/article/details/89185852)
- [深度学习：欠拟合问题的几种解决方案](https://blog.csdn.net/u014038273/article/details/84108688) · [过拟合和欠拟合问题](https://blog.csdn.net/mzpmzk/article/details/79741682)
- [机器学习：如何找到最优学习率](https://blog.csdn.net/whut_ldz/article/details/78882871)及[实现](https://github.com/L1aoXingyu/torchlib)
- [神经网络中 warmup 策略为什么有效](https://www.zhihu.com/question/338066667)
- 不平衡数据集处理方法: [其一](https://machinelearningmastery.com/tactics-to-combat-imbalanced-classes-in-your-machine-learning-dataset/), [其二](https://www.zhihu.com/question/285824343), [其三](https://blog.csdn.net/songhk0209/article/details/71484469) · [Awesome Imbalanced Learning](https://github.com/ZhiningLiu1998/awesome-imbalanced-learning) · [Class-balanced-loss-pytorch](https://github.com/vandit15/Class-balanced-loss-pytorch)
- [同一个神经网络使用不同激活函数的表达能力是否一致](https://www.zhihu.com/question/41841299)
- [论文笔记之数据增广：mixup](https://blog.csdn.net/ly244855983/article/details/78938667#%E8%AE%A8%E8%AE%BA)
- [避坑指南：数据科学家新手常犯的13个错误](https://zhuanlan.zhihu.com/p/44331706)
- [凭什么相信CNN的结果?--可视化](https://bindog.github.io/blog/2018/02/10/model-explanation/)
  - [凭什么相信你，我的CNN模型？（篇一：CAM和Grad-CAM)](https://bindog.github.io/blog/2018/02/10/model-explanation/) · [pytorch-grad-cam](https://github.com/jacobgil/pytorch-grad-cam) · [Grad-CAM-tensorflow](https://github.com/insikk/Grad-CAM-tensorflow) · [grad-cam.tensorflow](https://github.com/Ankush96/grad-cam.tensorflow) · [cnn_visualization](https://github.com/js-fan/mxnet/tree/d2b802e2d2af3dae5b4ac941354602630d2ef1c7/example/cnn_visualization)
  - [凭什么相信你，我的CNN模型？（篇二：万金油LIME)](http://bindog.github.io/blog/2018/02/11/model-explanation-2/)
  - [论文笔记:Grad-CAM: Visual Explanations from Deep Networks via Gradient-based Localization](https://www.jianshu.com/p/294ad9ae2e50)
  - [CV：基于Keras利用训练好的hdf5模型进行目标检测实现输出模型中的表情或性别的gradcam(可视化)](https://blog.csdn.net/qq_41185868/article/details/80323646)
- 大卷积核还是小卷积核? [1](https://www.jianshu.com/p/d75375dd7ebd)（原链接已失效）, [2](https://blog.csdn.net/kuangtun9713/article/details/79475457)
- [模型可解释性差？你考虑了各种不确定性了吗？](https://baijiahao.baidu.com/s?id=1608193373391996908)
- 炼丹笔记系列
  - [炼丹笔记一：样本不平衡问题](https://zhuanlan.zhihu.com/p/56882616)
  - [炼丹笔记二：数据清洗](https://zhuanlan.zhihu.com/p/56022212)
  - [炼丹笔记三：数据增强](https://zhuanlan.zhihu.com/p/56139575)
  - [炼丹笔记四：小样本问题](https://zhuanlan.zhihu.com/p/56365469)
  - [炼丹笔记五：数据标注](https://zhuanlan.zhihu.com/p/56443169)
  - [炼丹笔记六 : 调参技巧](https://zhuanlan.zhihu.com/p/56745640)
  - [炼丹笔记七：卷积神经网络模型设计](https://zhuanlan.zhihu.com/p/57738934)

#### 竞赛技巧

- [Kaggle 六大比赛最全面解析（上）](https://www.leiphone.com/news/201803/XBjvQriKTyTMPLcz.html)
- [Kaggle 六大比赛最全面解析（下）](https://www.leiphone.com/news/201803/chz1DNHqgVWNEm5t.html)

##### 图像分类

- [炼丹笔记三：数据增强](https://zhuanlan.zhihu.com/p/56139575) · [数据增强(Data Augmentation)](https://zhuanlan.zhihu.com/p/41679153)
- [【技术综述】 深度学习中的数据增强（上）](https://zhuanlan.zhihu.com/p/38345420) · [【技术综述】深度学习中的数据增强（下）](https://zhuanlan.zhihu.com/p/38437739)
- [深度学习数据增广技术一览](https://zhuanlan.zhihu.com/p/144921458)
- [《Bag of Tricks for Image Classification with CNN》](https://zhuanlan.zhihu.com/p/53324148) · [pdf](https://arxiv.org/pdf/1812.01187.pdf)
- [深度神经网络模型训练中的最新tricks总结【原理与代码汇总】](https://zhuanlan.zhihu.com/p/66080948) · [神经网络训练trick](https://zhuanlan.zhihu.com/p/59918821)
- Kaggle解决方案分享
  - [从0上手Kaggle图像分类挑战：冠军解决方案详解](https://www.itcodemonkey.com/article/4898.html)
  - [Kaggle 冰山图像分类大赛近日落幕，看冠军团队方案有何亮点](https://www.leiphone.com/news/201803/u40cjEZWArBfFaBm.html)
  - [【Kaggle冠军分享】图像识别和分类竞赛，数据增强及优化算法](https://mp.weixin.qq.com/s/_S8EBBJ-u9g_fHp7I3ChMQ?)
  - [识别座头鲸，Kaggle竞赛第一名解决方案解读](https://zhuanlan.zhihu.com/p/58496385)
  - [kaggle 首战拿金牌总结](https://zhuanlan.zhihu.com/p/60953933)
  - [16岁高中生夺冠Kaggle地标检索挑战赛！而且竟然是Kaggle老兵](https://zhuanlan.zhihu.com/p/37522227)
  - [6次Kaggle计算机视觉类比赛赛后感](https://zhuanlan.zhihu.com/p/37663895)
  - [Kaggle首战斩获第三-卫星图像识别](https://zhuanlan.zhihu.com/p/63275166)

##### 目标检测

- ensemble
- deformable
- sync bn
- ms train/test
- [目标检测任务的优化策略tricks](https://zhuanlan.zhihu.com/p/56792817)
- [目标检测小tricks--样本不均衡处理](https://zhuanlan.zhihu.com/p/60612064)
- [汇总|目标检测中的数据增强、backbone、head、neck、损失函数](https://zhuanlan.zhihu.com/p/137769687)
- [目标检测算法中的常见trick](https://zhuanlan.zhihu.com/p/39262769)
- [Bag of Freebies —— 提升目标检测模型性能的免费tricks](https://zhuanlan.zhihu.com/p/141878389)
- [目标检测比赛中的tricks（已更新更多代码解析）](https://zhuanlan.zhihu.com/p/102817180)
- [Kaggle：肺癌自动诊断系统3D Deep Leaky Noisy-or Network 论文阅读](https://www.jianshu.com/p/50158f8daf0d)
- [干货|大神教你如何参加kaggle比赛——根据CT扫描图预测肺癌](https://yq.aliyun.com/articles/89312)

### 年度教程合集

- [新年大礼包：机器之心2018高分教程合集](https://zhuanlan.zhihu.com/p/53717510)
- [收藏、退出一气呵成，2019年机器之心干货教程都在这里了](https://zhuanlan.zhihu.com/p/104022144)

<p align="center"><img src="../assets/readme/stage-4.webp" width="560" alt="积木楼盖到第 4 间房，共 7 间"></p>

[← 机器学习](3-machine-learning.md) · [全部章节](../README.md#chapters) · [大模型与智能体 →](5-llm-agents.md)
