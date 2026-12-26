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
  - [Transformer 与注意力机制变体](#transformer-与注意力机制变体)
  - [状态空间模型与后注意力序列架构（SSM / 线性注意力）](#状态空间模型与后注意力序列架构ssm--线性注意力)
  - [混合专家架构（Mixture of Experts, MoE）](#混合专家架构mixture-of-experts-moe)
  - [视觉 Transformer 与视觉基础模型（ViT / SAM / DETR）](#视觉-transformer-与视觉基础模型vit--sam--detr)
  - [扩散模型、流匹配与多模态生成（Diffusion / DiT / Flow Matching）](#扩散模型流匹配与多模态生成diffusion--dit--flow-matching)
  - [三维视觉、时序、图与语音 Transformer](#三维视觉时序图与语音-transformer)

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
| [Alice's Adventures in a Differentiable Wonderland](https://arxiv.org/abs/2404.17625) | Simone Scardapane | 面向现代架构的深度学习导论（官方 PDF） |
| [Physics-based Deep Learning](https://physicsbaseddeeplearning.org/) | Nils Thuerey 等 | 微分方程、可微模拟与物理引导深度学习 |
| [Graph Representation Learning](https://www.cs.mcgill.ca/~wlh/grl_book/) | William L. Hamilton | 图神经网络与图表示学习标准开源书 |
| [UvA Deep Learning Tutorials](https://uvadlc-notebooks.readthedocs.io/) | 阿姆斯特丹大学 | 高质量 PyTorch Notebook 覆盖 ViT/GNN/扩散 |
| [NYU Deep Learning](https://atcold.github.io/NYU-DLSP21/) | Yann LeCun & Alfredo Canziani | 纽约大学深度学习完整课程与中文笔记 |
| [Datawhale thorough-pytorch](https://github.com/datawhalechina/thorough-pytorch) | Datawhale | 中文 PyTorch 实战与进阶教程 |
| [Lilian Weng's Blog](https://lilianweng.github.io/) | Lilian Weng | 扩散、Transformer、RL 与 Agent 权威长文 |
| [Jay Alammar's Illustrated Guides](https://jalammar.github.io/) | Jay Alammar | 图解 Transformer、BERT、GPT 与 Stable Diffusion |
| [苏剑林《科学空间》](https://kexue.fm/) | 苏剑林 | RoPE 等原创工作与中文数学推导宝库 |
| [Hugging Face Diffusers](https://huggingface.co/docs/diffusers/index) | Hugging Face | 扩散模型与流匹配官方开源库 |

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
| [Swin Transformer](https://arxiv.org/abs/2103.14030) | 2021 | 滑动窗口分层视觉 Transformer（[PDF](../library/swin-transformer-2021.pdf)） |
| [RoFormer (RoPE)](https://arxiv.org/abs/2104.09864) | 2021 | 旋转位置编码，现代大模型标配 |
| [FlashAttention](https://arxiv.org/abs/2205.14135) | 2022 | IO 感知的精确快速注意力 |
| [ConvNeXt](https://arxiv.org/abs/2201.03545) | 2022 | 用现代设计重塑纯卷积网络（[PDF](../library/convnext-2022.pdf)） |
| [DiT (Scalable Diffusion Models with Transformers)](https://arxiv.org/abs/2212.09748) | 2022 | 用 Transformer 取代 U-Net 的扩散主干 |
| [DINOv2](https://arxiv.org/abs/2304.07193) | 2023 | 通用强鲁棒自监督视觉特征（[PDF](../library/dinov2-2023.pdf)） |
| [RWKV](https://arxiv.org/abs/2305.13048) | 2023 | 可并行训练、线性推理的循环架构（[PDF](../library/rwkv-2023.pdf)） |
| [3D Gaussian Splatting](https://arxiv.org/abs/2308.04079) | 2023 | 实时高保真三维辐射场渲染 |
| [Mamba](https://arxiv.org/abs/2312.00752) | 2023 | 选择性状态空间模型，线性序列建模（[PDF](../library/mamba-2023.pdf)） |
| [Mixtral of Experts](https://arxiv.org/abs/2401.04088) | 2024 | 开源稀疏混合专家大模型标杆（[PDF](../library/mixtral-2024.pdf)） |
| [Mamba-2 (Transformers are SSMs)](https://arxiv.org/abs/2405.21060) | 2024 | 统一结构化状态空间与注意力的对偶理论（[PDF](../library/mamba2-2024.pdf)） |
| [SigLIP 2](https://arxiv.org/abs/2502.14786) | 2025 | 多语言视觉-语言对比编码器（[PDF](../library/siglip2-2025.pdf)） |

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

### Transformer 与注意力机制变体
- [The Annotated Transformer](https://nlp.seas.harvard.edu/annotated-transformer/)：逐行带注释的 PyTorch 实现
- [The Illustrated Transformer](https://jalammar.github.io/illustrated-transformer/)：最经典的图解入门
- [RMSNorm (arXiv:1910.07467)](https://arxiv.org/abs/1910.07467)：现代大模型默认归一化层
- [GLU Variants / SwiGLU (arXiv:2002.05202)](https://arxiv.org/abs/2002.05202)：主流 Transformer 前馈网络门控激活
- [ALiBi (arXiv:2108.12409)](https://arxiv.org/abs/2108.12409)：线性偏置长度外推位置编码
- [xPos (arXiv:2212.10554)](https://arxiv.org/abs/2212.10554)：可外推的旋转位置编码变体
- [LongRoPE (arXiv:2402.13753)](https://arxiv.org/abs/2402.13753)：将上下文窗口扩展至百万 token
- [Multi-Query Attention (MQA, arXiv:1911.02150)](https://arxiv.org/abs/1911.02150)：共享 KV 头降低解码显存
- [Grouped-Query Attention (GQA, arXiv:2305.13245)](https://arxiv.org/abs/2305.13245)：Llama/Qwen 默认折中注意力
- [FlashAttention 官方仓库](https://github.com/Dao-AILab/flash-attention)：FlashAttention-1/2/3 高效内核
- [FlashAttention-2 (arXiv:2307.08691)](https://arxiv.org/abs/2307.08691)：更优并行切分与 warp 分工
- [FlashAttention-3 (arXiv:2407.08608)](https://arxiv.org/abs/2407.08608)：Hopper 异步与 FP8 加速
- [Ring Attention (arXiv:2310.01889)](https://arxiv.org/abs/2310.01889)：分布式近乎无限长上下文
- [StreamingLLM (arXiv:2309.17453)](https://arxiv.org/abs/2309.17453)：注意力汇聚点实现无限流式推理
- [Differential Transformer (arXiv:2410.05258)](https://arxiv.org/abs/2410.05258)：差分注意力抑制上下文噪声
- [Native Sparse Attention (arXiv:2502.11089)](https://arxiv.org/abs/2502.11089)：硬件对齐的可训练原生稀疏注意力
- [Awesome-Efficient-Arch](https://github.com/weigao266/Awesome-Efficient-Arch)：高效 LLM 架构与变体论文大全
- [PyTorch FlexAttention 教程](https://pytorch.org/blog/flexattention/)：一行代码自定义任意注意力掩码
- [LongNet: Scaling Transformers to 1,000,000,000 Tokens](https://arxiv.org/abs/2307.02486)
- [Open-Sora: Democratizing Efficient Video Production for All](https://github.com/hpcaitech/Open-Sora)
- [LongT5: Efficient Text-to-Text Transformer for Long Sequences](https://arxiv.org/abs/2112.07916)
- [Blockwise Self-Attention for Long Document Understanding](https://arxiv.org/abs/1911.02972)
- [Longformer: The Long-Document Transformer](https://arxiv.org/abs/2004.05150)
- [GMAT: Global Memory Augmentation for Transformers](https://arxiv.org/abs/2006.03274)
- [ETC: Encoding Long and Structured Inputs in Transformers](https://arxiv.org/abs/2004.08483)
- [BigBird: Transformers for Longer Sequences](https://arxiv.org/abs/2007.14062)
- [Axial Attention in Multidimensional Transformers](https://arxiv.org/abs/1912.12180)
- [Generating Long Sequences with Sparse Transformers](https://arxiv.org/abs/1904.10509)
- [Star-Transformer](https://arxiv.org/abs/1902.09113)
- [Polar Sparsity: High Throughput Batched LLM Inferencing with Scalable Contextual Sparsity](https://arxiv.org/abs/2505.14884)
- [Mixture of Sparse Attention: Content-Based Learnable Sparse Attention via Expert-Choice Routing](https://arxiv.org/abs/2505.00315)
- [The Sparse Frontier: Sparse Attention Trade-offs in Transformer LLMs](https://arxiv.org/abs/2504.17768)
- [Unlimiformer: Long-Range Transformers with Unlimited Length Input](https://proceedings.neurips.cc/paper_files/paper/2024/hash/849d0ae15110a1a15c4ec99e4d91b99a-Abstract.html)
- [ColT5: Faster Long-Range Transformers with Conditional Computation](https://arxiv.org/abs/2303.09752)
- [Memorizing Transformers](https://arxiv.org/abs/2203.08913)
- [Efficient Content-Based Sparse Attention with Routing Transformers](https://aclanthology.org/2021.tacl-1.5)
- [Sparse Sinkhorn Attention](https://proceedings.mlr.press/v119/tay20a.html)
- [Reformer: The Efficient Transformer](https://arxiv.org/abs/2001.04451)
- [Transformer-XL: Attentive Language Models Beyond a Fixed-Length Context](https://arxiv.org/abs/1901.02860)
- [Compressive Transformers for Long-Range Sequence Modelling](https://arxiv.org/abs/1911.05507)
- [Adaptive Attention Span in Transformers](https://arxiv.org/abs/1905.07799)
- [LServe: Efficient long-sequence llm serving with unified sparse attention](https://arxiv.org/abs/2502.14866)
- [XAttention: Block sparse attention with antidiagonal scoring](https://arxiv.org/abs/2503.16428)
- [Minference 1.0: Accelerating pre-filling for long-context llms via dynamic sparse attention](https://arxiv.org/abs/2407.02490)
- [MoA: Mixture of sparse attention for automatic large language model compression](https://arxiv.org/abs/2406.14909)
- [SeerAttention: Learning Intrinsic Sparse Attention in Your LLMs](https://arxiv.org/abs/2410.13276)
- [SeerAttention-R: Sparse Attention Adaptation for Long Reasoning](https://arxiv.org/abs/2506.08889)
- [RetrievalAttention: Accelerating Long-context LLM Inference via Vector Retrieval](https://arxiv.org/abs/2409.10516)
- [LongHeads: Multi-Head Attention is Secretly a Long Context Processor](https://arxiv.org/abs/2402.10685)
- [ShadowKV: KV Cache in Shadows for High-throughput Long-context LLM Inference](https://arxiv.org/abs/2410.21465)
- [PQCache: Product Quantization-based KVCache for Long Context LLM Inference](https://doi.org/10.1145/3695900)
- [H2O: Heavy-hitter oracle for efficient generative inference of large language models](https://arxiv.org/abs/2406.14590)
- [Model tells you what to discard: Adaptive kv cache compression for llms](https://arxiv.org/abs/2310.01801)
- [Quest: Query-Aware Sparsity for Efficient Long-Context LLM Inference](https://arxiv.org/abs/2406.10774)
- [DuoAttention: Efficient long-context llm inference with retrieval and streaming heads](https://arxiv.org/abs/2410.10819)
- [LongLoRA: Efficient Fine-tuning of Long-context Large Language Models](https://arxiv.org/abs/2309.12307)
- [Spatten: Efficient sparse attention architecture with cascade token and head pruning](https://doi.org/10.1109/HPCA51647.2021.00020)

### 状态空间模型与后注意力序列架构（SSM / 线性注意力）
- [S4 (arXiv:2111.00396)](https://arxiv.org/abs/2111.00396)：结构化状态空间序列建模奠基
- [Hyena Hierarchy (arXiv:2302.10866)](https://arxiv.org/abs/2302.10866)：基于隐式长卷积的次二次替代
- [Mamba 官方仓库](https://github.com/state-spaces/mamba)：Mamba 与 Mamba-2 官方实现
- [RWKV-LM 官方仓库](https://github.com/BlinkDL/RWKV-LM)：RWKV 开源训练与推理代码
- [flash-linear-attention (FLA)](https://github.com/fla-org/flash-linear-attention)：GLA/DeltaNet/RetNet 高效 Triton 内核库
- [RetNet (arXiv:2307.08621)](https://arxiv.org/abs/2307.08621)：保留网络：并行训练与循环推理统一
- [xLSTM (arXiv:2405.04517)](https://arxiv.org/abs/2405.04517)：指数门控扩展的长短期记忆网络
- [Griffin / Hawk (arXiv:2402.19427)](https://arxiv.org/abs/2402.19427)：门控线性循环与局部注意力混合
- [Jamba (arXiv:2403.17887)](https://arxiv.org/abs/2403.17887)：Transformer + Mamba + MoE 混合大模型
- [Gated DeltaNet (arXiv:2412.06464)](https://arxiv.org/abs/2412.06464)：结合遗忘门与 Delta 规则的线性注意力
- [TTT: Test-Time Training (arXiv:2407.04620)](https://arxiv.org/abs/2407.04620)：将隐藏状态视为可学习模型
- [Titans (arXiv:2501.00663)](https://arxiv.org/abs/2501.00663)：测试时神经长期记忆模块
- [Awesome-Mamba-Collection](https://github.com/XiudingCai/Awesome-Mamba-Collection)：Mamba 跨模态论文与代码集合
- [Log-Linear Attention](https://arxiv.org/abs/2506.04761)
- [EdgeInfinite: A Memory-Efficient Infinite-Context Transformer for Edge Devices](https://arxiv.org/abs/2503.22196)
- [MoM: Linear Sequence Modeling with Mixture-of-Memories](https://www.arxiv.org/abs/2502.13685)
- [ReGLA: Refining Gated Linear Attention](https://arxiv.org/abs/2502.01578)
- [MetaLA: Unified Optimal Linear Approximation to Softmax Attention Map](https://arxiv.org/abs/2411.10741)
- [Gated Slot Attention for Efficient Linear-Time Sequence Modeling](https://arxiv.org/abs/2409.07146)
- [Scaling Laws for Linear Complexity Language Models](https://arxiv.org/abs/2406.16690)
- [Various Lengths, Constant Speed: Efficient Language Modeling with Lightning Attention](https://arxiv.org/abs/2405.17381)
- [Linear Transformers with Learnable Kernel Functions are Better In-Context Models](https://arxiv.org/abs/2402.10644v2)
- [Simple linear attention language models balance the recall-throughput tradeoff](https://arxiv.org/abs/2402.18668)
- [The Hedgehog & the Porcupine: Expressive Linear Attentions with Softmax Mimicry](https://arxiv.org/abs/2402.04347)
- [Transformers are Multi-State RNNs](https://arxiv.org/abs/2401.06104)
- [Lightning Attention-2: A Free Lunch for Handling Unlimited Sequence Lengths in Large Language Mo](https://arxiv.org/abs/2401.04658)
- [Gated Linear Attention Transformers with Hardware-efficient Training](https://arxiv.org/abs/2312.06635)
- [GateLoop: Fully Data-Controlled Linear Recurrence for Sequence Modeling](https://arxiv.org/abs/2311.01927)
- [AGaLiTe: Approximate Gated Linear Transformers for Online Reinforcement Learning](https://arxiv.org/abs/2310.15719)
- [Recurrent Linear Transformers](https://arxiv.org/abs/2310.15719v1)
- [TransNormerLLM: A Faster and Better Large Language Model with Improved TransNormer](https://arxiv.org/abs/2307.14995)
- [The Devil in Linear Transformer](https://arxiv.org/abs/2210.10340)
- [Transformer Quality in Linear Time](https://arxiv.org/abs/2202.10447)
- [ABC: Attention with Bounded-memory Control](https://arxiv.org/abs/2110.02488)
- [Going Beyond Linear Transformers with Recurrent Fast Weight Programmers](https://arxiv.org/abs/2106.06295)
- [Random Feature Attention](https://arxiv.org/abs/2103.02143)
- [Transformers are RNNs: Fast Autoregressive Transformers with Linear Attention](https://arxiv.org/abs/2006.16236)
- [Comba: Improving Nonlinear RNNs with Closed‑loop Control](https://arxiv.org/abs/2506.02475)
- [S5: Simplified State Space Layers for Sequence Modeling](https://arxiv.org/abs/2208.04933)
- [Hippo: Recurrent Memory with Optimal Polynomial Projections](https://arxiv.org/abs/2008.07669)
- [Diagonal State Spaces are as Effective as Structured State Spaces](https://proceedings.neurips.cc/paper_files/paper/2022/file/9156b0f6dfa9bbd18c79cc459ef5d61c-Paper-Conference.pdf)
- [On the parameterization and initialization of diagonal state space models](https://papers.neurips.cc/paper_files/paper/2022/file/e9a32fade47b906de908431991440f7c-Paper-Conference.pdf)
- [Liquid‑S4: Liquid Structural State‑Space Models](https://arxiv.org/abs/2209.12951)
- [Longhorn: State Space Models Are Amortized Online Learners](https://arxiv.org/abs/2407.14207)
- [Time‑SSM: Simplifying and Unifying State Space Models for Time Series Forecasting](https://arxiv.org/abs/2405.16312)
- [Effectively Modeling Time Series with Simple Discrete State Spaces](https://arxiv.org/abs/2303.09489)
- [Attractor Memory for Long‑Term Time Series Forecasting: A Chaos Perspective](https://arxiv.org/abs/2402.11463)
- [How to Train Your HiPPO: State Space Models with Generalized Orthogonal Basis Projections](https://arxiv.org/abs/2206.12037)
- [LSSL: Combining Recurrent, Convolutional, and Continuous‑Time Models with Linear State‑Space Lay](https://arxiv.org/abs/2110.13985)
- [On-the-Fly Adaptive Distillation of Transformer to Dual-State Linear Attention](https://arxiv.org/abs/2506.09316)
- [LoLA: Low-Rank Linear Attention With Sparse Caching](https://arxiv.org/abs/2505.23666)
- [M1: Towards scalable test-time compute with mamba reasoning models](https://arxiv.org/abs/2504.10449)
- [Liger: Linearizing Large Language Models to Gated Recurrent Structures](https://arxiv.org/abs/2503.01496)
- [Thinking slow, fast: Scaling inference compute with distilled reasoners](https://arxiv.org/abs/2502.20339)
- [Llamba: Scaling Distilled Recurrent Models for Efficient Language Processing](https://arxiv.org/abs/2502.14458)
- [LoLCATs: On Low-Rank Linearizing of Large Language Models](https://arxiv.org/abs/2410.10254)
- [The Mamba in the Llama: Distilling and Accelerating Hybrid Models](https://arxiv.org/abs/2408.15237)
- [Transformers to SSMs: Distilling Quadratic Knowledge to Subquadratic Models](https://arxiv.org/abs/2408.10189)
- [Linearizing Large Language Models](https://arxiv.org/abs/2405.06640)
- [DiJiang: Efficient Large Language Models through Compact Kernelization](https://arxiv.org/abs/2403.19928)
- [Fine-Tuning Pre-trained Transformers into Decaying Fast Weights](https://arxiv.org/abs/2210.04243)
- [Finetuning Pretrained Transformers into RNNs](https://arxiv.org/abs/2103.13076)
- [Zamba: A Compact 7B SSM Hybrid Model](https://arxiv.org/abs/2405.16712)
- [Zamba2 Suite: Technical Report](https://arxiv.org/abs/2411.15242)
- [Samba: Simple Hybrid State Space Models for Efficient Unlimited Context Language Modeling](https://arxiv.org/abs/2406.07522)
- [Jamba: A Hybrid Transformer-Mamba Language Model](https://arxiv.org/abs/2403.19887)
- [RWKV-X: A Linear Complexity Hybrid Language Model](https://arxiv.org/abs/2504.21463)
- [Minimax-01: Scaling Foundation Models with Lightning Attention](https://arxiv.org/abs/2501.08313)
- [The mamba in the llama: Distilling and Accelerating Hybrid Models](https://nips.cc/virtual/2024/paper/62432)
- [HunYuan-TurboS: Advancing Large Language Models through Mamba-Transformer Synergy and Adaptive C](https://arxiv.org/abs/2505.15431)
- [Zebra-Llama: Towards Extremely Efficient Hybrid Models](https://arxiv.org/abs/2505.17272)
- [YOCO: You Only Cache Once: Decoder-Decoder Architectures for Language Models](https://nips.cc/virtual/2024/paper/7339)
- [RecurrentGemma: Moving Past Transformers for Efficient Open Language Models](https://arxiv.org/abs/2404.07839)
- [Hymba: A Hybrid-head Architecture for Small Language Models](https://arxiv.org/abs/2411.13676)
- [WuNeng: Hybrid State with Attention](https://arxiv.org/abs/2504.19191)
- [TransMamba: Flexibly Switching between Transformer and Mamba](https://arxiv.org/abs/2503.24067)
- [Falcon-H1: A Family of Hybrid-Head Language Models Redefining Efficiency and Performance](https://arxiv.org/abs/2507.22448)
- [MoE-Mamba: Efficient Selective State Space Models with Mixture of Experts](https://arxiv.org/abs/2401.04081) · [Code](https://github.com/llm-random/llm-random)
- [BlackMamba: Mixture of Experts for State-Space Models](https://arxiv.org/abs/2402.01771) · [Code](https://github.com/zyphra/blackmamba)
- [Hierarchical State Space Models for Continuous Sequence-to-Sequence Modeling](https://arxiv.org/abs/2402.10211)
- [DenseMamba: State Space Models with Dense Hidden Connection for Efficient Large Language Models](https://arxiv.org/abs/2403.00818) · [Code](https://github.com/WailordHe/DenseSSM)
- [poster](https://icml.cc/virtual/2024/poster/32613)
- [Jamba-1.5: Hybrid Transformer-Mamba Models at Scale](https://arxiv.org/abs/2408.12570)
- [S7: Selective and Simplified State Space Layers for Sequence Modeling](https://arxiv.org/abs/2410.03464)
- [StableSSM: Alleviating the Curse of Memory in State-space Models through Stable Reparameterizati](https://arxiv.org/abs/2311.14495)
- [The Hidden Attention of Mamba Models](https://arxiv.org/abs/2403.01590) · [Code](https://github.com/AmeenAli/HiddenMambaAttn)
- [Understanding Robustness of Visual State Space Models for Image Classification](https://arxiv.org/abs/2403.10935)
- [From Generalization Analysis to Optimization Designs for State Space Models](https://arxiv.org/abs/2405.02670)
- [Demystify Mamba in Vision: A Linear Attention Perspective](https://arxiv.org/abs/2405.16605) · [Code](https://github.com/LeapLabTHU/MLLA)
- [A Unified Implicit Attention Formulation for Gated-Linear Recurrent Sequence Models](https://arxiv.org/abs/2405.16504)
- [The Expressive Capacity of State Space Models: A Formal Language Perspective](https://arxiv.org/abs/2405.17394)
- [Unlocking the Secrets of Linear Complexity Sequence Model from A Unified Perspective](https://arxiv.org/abs/2405.17383)
- [Parallelizing Linear Transformers with the Delta Rule over Sequence Length](https://arxiv.org/abs/2406.06484) · [Code](https://github.com/sustcsonglin/flash-linear-attention)
- [MambaLRP: Explaining Selective State Space Sequence Models](https://arxiv.org/abs/2406.07592)
- [Towards a theory of learning dynamics in deep state space models](https://arxiv.org/abs/2407.07279)
- [Lambda-Skip Connections: the architectural component that prevents Rank Collapse](https://arxiv.org/abs/2410.10609)
- [Generalization Error Analysis for Selective State-Space Models Through the Lens of Attention](https://arxiv.org/abs/2502.01473)
- [EVM-Fusion: An Explainable Vision Mamba Architecture with Neural Algorithmic Fusion](https://arxiv.org/abs/2505.17367)
- [MambaByte: Token-free Selective State Space Model](https://arxiv.org/abs/2401.13660) · [Code](https://github.com/lucidrains/MEGABYTE-pytorch)
- [Is Mamba Capable of In-Context Learning?](https://arxiv.org/abs/2402.03170)
- [SpaceByte: Towards Deleting Tokenization from Large Language Modeling](https://arxiv.org/abs/2404.14408)
- [State-Free Inference of State-Space Models: The Transfer Function Approach](https://arxiv.org/abs/2405.06147)
- [Mamba4KT:An Efficient and Effective Mamba-based Knowledge Tracing Model](https://arxiv.org/abs/2405.16542)
- [State Space Models are Comparable to Transformers in Estimating Functions with Dynamic Smoothnes](https://arxiv.org/abs/2405.19036)
- [Mamba State-Space Models Can Be Strong Downstream Learners](https://arxiv.org/abs/2406.00209)
- [Learning to Estimate System Specifications in Linear Temporal Logic using Transformers and Mamba](https://arxiv.org/pdf/2405.20917)
- [Pretrained Hybrids with MAD Skills](https://arxiv.org/abs/2406.00894)
- [LongSSM: On the Length Extension of State-space Models in Language Modelling](https://arxiv.org/abs/2406.02080)
- [How Effective are State Space Models for Machine Translation?](https://arxiv.org/abs/2407.05489)
- [State Soup: In-Context Skill Learning, Retrieval and Mixing](https://arxiv.org/abs/2406.08423)
- [An Empirical Study of Mamba-based Language Models](https://arxiv.org/abs/2406.07887)
- [DeciMamba: Exploring the Length Extrapolation Potential of Mamba](https://arxiv.org/abs/2406.14528) · [Code](https://github.com/assafbk/DeciMamba)
- [Hydra: Bidirectional State Space Models Through Generalized Matrix Mixers](https://arxiv.org/abs/2407.09941) · [Code](https://github.com/goombalab/hydra)
- [ReMamba: Equip Mamba with Effective Long-Sequence Modeling](https://arxiv.org/abs/2408.15496)
- [Sparse Mamba: Reinforcing Controllability In Structural State Space Models](https://arxiv.org/abs/2409.00563)
- [DocMamba: Efficient Document Pre-training with State Space Model](https://arxiv.org/abs/2409.11887)
- [Can Mamba Always Enjoy the "Free Lunch"?](https://arxiv.org/abs/2410.03810)

### 混合专家架构（Mixture of Experts, MoE）
- [Switch Transformer (arXiv:2101.03961)](https://arxiv.org/abs/2101.03961)：简化为 Top-1 路由的大规模 MoE
- [ST-MoE (arXiv:2202.08906)](https://arxiv.org/abs/2202.08906)：稳定可迁移稀疏专家设计手册
- [MegaBlocks (arXiv:2211.15841)](https://arxiv.org/abs/2211.15841)：块稀疏矩阵乘高效 MoE 训练
- [DeepSeekMoE (arXiv:2401.06066)](https://arxiv.org/abs/2401.06066)：细粒度专家分割与共享专家设计
- [Mixture-of-Depths (arXiv:2404.02258)](https://arxiv.org/abs/2404.02258)：按 token 动态分配计算深度（[PDF](../library/mixture-of-depths-2024.pdf)）
- [Hugging Face: Mixture of Experts Explained](https://huggingface.co/blog/moe)：最清晰的 MoE 原理与工程图文指南
- [GShard: Scaling Giant Models with Conditional Computation and Automatic Sharding](https://arxiv.org/abs/2006.16668)
- [Mixture-of-Experts with Expert Choice Routing](https://arxiv.org/abs/2202.09368)
- [BASE Layers: Simplifying Training of Large, Sparse Models](https://arxiv.org/abs/2103.16716)
- [Hash Layers For Large Sparse Models](https://arxiv.org/abs/2106.04426)
- [Harder Tasks Need More Experts: Dynamic Routing in MoE Models](https://arxiv.org/abs/2403.07652)
- [Dynamic Mixture of Experts: An Auto-Tuning Approach for Efficient Transformer Models](https://arxiv.org/abs/2405.14297)
- [Ada-K Routing: Boosting the Efficiency of MoE-based LLMs](https://arxiv.org/abs/2410.10456v1)
- [AdaMoE: Token-Adaptive Routing with Null Experts for Mixture-of-Experts Language Models](https://www.arxiv.org/abs/2406.13233v2)
- [MoE++: Accelerating Mixture-of-Experts Methods with Zero-Computation Experts](https://arxiv.org/abs/2410.07348)
- [ReMoE: Fully Differentiable Mixture-of-Experts with ReLU Routing](https://arxiv.org/abs/2412.14711)
- [BlockFFN: Towards End-Side Acceleration-Friendly Mixture-of-Experts with Chunk-Level Activation ](https://arxiv.org/abs/2507.08771)
- [Demons in the Detail: On Implementing Load Balancing Loss for Training Specialized Mixture-of-Ex](https://arxiv.org/abs/2501.11873)
- [Auxiliary-Loss-Free Load Balancing Strategy for Mixture-of-Experts](https://arxiv.org/abs/2408.15664)
- [From Sparse to Soft Mixtures of Experts](https://arxiv.org/abs/2308.00951)
- [OLMoE: Open Mixture-of-Experts Language Models](https://arxiv.org/abs/2409.02060)
- [Qwen1.5-MoE: Matching 7B Model Performance with 1/3 Activated Parameters](https://qwenlm.github.io/blog/qwen-moe)
- [Mixture-of-Recursions: Learning Dynamic Recursive Depths for Adaptive Token-Level Computation](https://arxiv.org/abs/2507.10524)
- [ModuleFormer: Modularity Emerges from Mixture-of-Experts](https://arxiv.org/abs/2306.04640)
- [LoRAMoE: Alleviate World Knowledge Forgetting in Large Language Models via MoE-Style Plugin](https://arxiv.org/abs/2312.09979)
- [MoELoRA: Contrastive Learning Guided Mixture of Experts on Parameter-Efficient Fine-Tuning for L](https://arxiv.org/abs/2402.12851)
- [Mixture of LoRA Experts](https://arxiv.org/abs/2404.13628)
- [Mixture of A Million Experts](https://arxiv.org/abs/2407.04153)
- [(https://github.com/dvmazur/mixtral-offloading):star: Fast Inference of Mixture-of-Experts Langu](https://github.com/dvmazur/mixtral-offloading)
- [(https://github.com/duterscmy/CD-MoE) Condense, Don't Just Prune: Enhancing Efficiency and Perfo](https://github.com/duterscmy/CD-MoE)
- [Mixture of Cache-Conditional Experts for Efficient Mobile Device Inference (https://arxiv.org/ab](https://arxiv.org/abs/2412.00099)
- [(https://github.com/EnflameTechnology/DeepSpeed) MoNTA: Accelerating Mixture-of-Experts Training](https://github.com/EnflameTechnology/DeepSpeed)
- [(https://github.com/xiaochengsky/MoEI-2) MoE-I2: Compressing Mixture of Experts Models through I](https://github.com/xiaochengsky/MoEI-2)
- [HOBBIT: A Mixed Precision Expert Offloading System for Fast MoE Inference (https://arxiv.org/abs](https://arxiv.org/abs/2411.01433)
- [ProMoE: Fast MoE-based LLM Serving using Proactive Caching (https://arxiv.org/abs/2410.22134) Xi](https://arxiv.org/abs/2410.22134)
- [ExpertFlow: Optimized Expert Activation and Token Allocation for Efficient Mixture-of-Experts In](https://arxiv.org/abs/2410.17954)
- [EPS-MoE: Expert Pipeline Scheduler for Cost-Efficient MoE Inference (https://arxiv.org/abs/2410.](https://arxiv.org/abs/2410.12247)
- [(https://github.com/Aaronhuang-778/MC-MoE) MC-MoE: Mixture Compressor for Mixture-of-Experts LLM](https://github.com/Aaronhuang-778/MC-MoE)

### 视觉 Transformer 与视觉基础模型（ViT / SAM / DETR）
- [DINO (arXiv:2104.14294)](https://arxiv.org/abs/2104.14294)：自监督 ViT 涌现语义分割特性
- [MAE (arXiv:2111.06377)](https://arxiv.org/abs/2111.06377)：掩码自编码器视觉预训练
- [SegFormer (arXiv:2105.15203)](https://arxiv.org/abs/2105.15203)：简洁高效的分层语义分割 Transformer
- [Mask2Former (arXiv:2112.01527)](https://arxiv.org/abs/2112.01527)：掩码注意力统一全景/实例/语义分割
- [Grounding DINO (arXiv:2303.05499)](https://arxiv.org/abs/2303.05499)：开放词汇文本提示目标检测
- [RT-DETR (arXiv:2304.08069)](https://arxiv.org/abs/2304.08069)：超越 YOLO 的实时端到端检测 Transformer
- [SAM 2 (arXiv:2408.00714)](https://arxiv.org/abs/2408.00714)：图像与视频统一的万物分割模型
- [I-JEPA (arXiv:2301.08243)](https://arxiv.org/abs/2301.08243)：联合嵌入预测架构视觉自监督
- [ConvNeXt V2 (arXiv:2301.00808)](https://arxiv.org/abs/2301.00808)：全卷积掩码自编码器与 GRN
- [MLP-Mixer (arXiv:2105.01601)](https://arxiv.org/abs/2105.01601)：纯 MLP 架构在视觉上的探索
- [MetaFormer (arXiv:2111.11418)](https://arxiv.org/abs/2111.11418)：通用架构骨架比 token mixer 更关键
- [SigLIP (arXiv:2303.03378)](https://arxiv.org/abs/2303.03378)：Sigmoid 损失替代 Softmax 的图文预训练
- [Swin V2 (arXiv:2111.14858)](https://arxiv.org/abs/2111.14858)：面向高分辨率与十亿参数的缩放 Swin
- [Detectron2](https://github.com/facebookresearch/detectron2)：Meta 检测与分割研究框架
- [MMDetection](https://github.com/open-mmlab/mmdetection)：OpenMMLab 通用目标检测工具箱
- [MMSegmentation](https://github.com/open-mmlab/mmsegmentation)：OpenMMLab 语义分割工具箱
- [LLaDA-V: Large Language Diffusion Models with Visual Instruction Tuning](https://arxiv.org/abs/2505.16933)
- [Unified Multimodal Discrete Diffusion](https://arxiv.org/abs/2503.20853)
- [LaViDa: A Large Diffusion Language Model for Multimodal Understanding](https://arxiv.org/abs/2505.16839)
- [MMaDA: Multimodal Large Diffusion Language Models](https://arxiv.org/abs/2505.15809)
- [Dimple: Discrete Diffusion Multimodal Large Language Model with Parallel Decoding](https://arxiv.org/abs/2505.16990)
- [AuroraLong: Bringing RNNs Back to Efficient Open-Ended Video Understanding](https://arxiv.org/abs/2507.02591)
- [Res-vmamba: Fine-grained food category visual classification using selective state space models ](https://arxiv.org/abs/2402.15761)
- [Rsmamba: Remote sensing image classification with state space model](https://arxiv.org/abs/2403.19654)
- [InsectMamba: State Space Model with Adaptive Composite Features for Insect Recognition](https://ieeexplore.ieee.org/document/10888139)
- [Spectralmamba: Efficient mamba for hyperspectral image classification](https://arxiv.org/abs/2404.08489)
- [Medmamba: Vision mamba for medical image classification](https://arxiv.org/abs/2403.03849)
- [Mammil: Multiple instance learning for whole slide images with state space models](https://arxiv.org/abs/2403.05160)
- [Memorymamba: Memory-augmented state space model for defect recognition](https://arxiv.org/abs/2405.03673)
- [Scaling Vision with Sparse Mixture of Experts](https://arxiv.org/abs/2106.05974)
- [Robust Mixture-of-Expert Training for Convolutional Neural Networks](https://arxiv.org/abs/2308.10110)
- [Patch-level Routing in Mixture-of-Experts is Provably Sample-efficient for Convolutional Neural ](https://arxiv.org/abs/2306.04073)
- [Fusion-Mamba for Cross-Modality Object Detection](https://arxiv.org/abs/2404.09146)
- [SOAR: Advancements in Small Body Object Detection for Aerial Imagery Using State Space Models an](https://arxiv.org/abs/2405.01699)
- [Mamba YOLO: SSMs-based YOLO for Object Detection](https://arxiv.org/abs/2406.05835v1)
- [MiM-ISTD: Mamba-in-Mamba for Efficient Infrared Small Target Detection](https://arxiv.org/abs/2403.02148)
- [Voxel Mamba: Group-Free State Space Models for Point Cloud Based 3D Object Detection](https://arxiv.org/abs/2406.10700)
- [HTD-Mamba: Efficient Hyperspectral Target Detection with Pyramid State Space Model](https://arxiv.org/abs/2407.06841)
- [ViG: Linear-Complexity Visual Sequence Learning with Gated Linear Attention](https://arxiv.org/abs/2405.18425)
- [Vision-RWKV: Efficient and Scalable Visual Perception with RWKV-Like Architectures](https://arxiv.org/abs/2403.02308)
- [Tutel: Adaptive Mixture-of-Experts at Scale](https://arxiv.org/abs/2206.03382)
- [Mamba or RWKV: Exploring High-Quality and High-Efficiency Segment Anything Model](https://arxiv.org/abs/2406.19369)
- [Vision Mamba-based Autonomous Crack Segmentation on Concrete, Asphalt, and Masonry Surfaces](https://arxiv.org/abs/2406.16518)
- [SegMAN: Omni-scale Context Modeling with State Space Models and Local Attention for Semantic Seg](https://arxiv.org/abs/2412.11890)
- [PyramidMamba: Rethinking Pyramid Feature Fusion with Selective Space State Model for Semantic Se](https://arxiv.org/abs/2406.10828)
- [PixMamba: Leveraging State Space Models in a Dual-Level Architecture for Underwater Image Enhanc](https://arxiv.org/abs/2406.08444)
- [WaterMamba: Visual State Space Model for Underwater Image Enhancement](https://arxiv.org/abs/2405.08419)
- [MambaUIE&SR: Unraveling the Ocean's Secrets with Only 2.8 GFLOPs](https://arxiv.org/abs/2404.13884)
- [RetinexMamba: Retinex-Based Mamba for Low-Light Image Enhancement](https://arxiv.org/abs/2405.03349)
- [LLEMamba: Low-Light Enhancement via Relighting-Guided Mamba with Deep Unfolding Network](https://arxiv.org/abs/2406.01028)
- [FourierMamba: Fourier Learning Integration with State Space Models for Image Deraining](https://arxiv.org/abs/2405.19450)
- [Mamba-based Light Field Super-Resolution with Efficient Subspace Scanning](https://arxiv.org/abs/2406.16083)
- [LFMamba: Light Field Image Super-Resolution with State Space Model](https://arxiv.org/abs/2406.12463)
- [HDMba: Hyperspectral Remote Sensing Imagery Dehazing with State Space Model](https://arxiv.org/abs/2406.05700)
- [BVI-RLV: A Fully Registered Dataset and Benchmarks for Low-Light Video Enhancement](https://arxiv.org/abs/2407.03535)
- [FD-Vision Mamba for Endoscopic Exposure Correction](https://arxiv.org/abs/2402.06378)
- [StyleRWKV: High-Quality and High-Efficiency Style Transfer with RWKV-like Architecture](https://arxiv.org/abs/2412.19535)
- [U-Shaped Vision Mamba for Single Image Dehazing](https://arxiv.org/abs/2402.04139)
- [DVMSR: Distillated Vision Mamba for Efficient Super-Resolution](https://arxiv.org/abs/2405.03008)
- [Sparse Reconstruction of Optical Doppler Tomography Based on State Space Model](https://arxiv.org/abs/2404.17484)
- [VmambaIR: Visual State Space Model for Image Restoration](https://arxiv.org/abs/2403.11423)
- [CU-Mamba: Selective State Space Models with Channel Learning for Image Restoration](https://arxiv.org/abs/2404.11778)
- [Serpent: Scalable and Efficient Image Restoration via Multi-Scale Structured State Space Models](https://arxiv.org/abs/2403.17902)
- [GMSR: Gradient-Guided Mamba for Spectral Reconstruction from RGB Images](https://arxiv.org/abs/2405.07777)
- [Q-MambaIR: Accurate Quantized Mamba for Efficient Image Restoration](https://arxiv.org/abs/2503.21970)
- [MatIR: A Hybrid Mamba-Transformer Image Restoration Model](https://arxiv.org/abs/2501.18401)
- [Exploring Real & Synthetic Dataset and Linear Attention in Image Restoration](https://arxiv.org/abs/2412.03814)
- [Restore-RWKV: Efficient and Effective Medical Image Restoration with RWKV](https://arxiv.org/abs/2407.11087)
- [RainRWKV: A Deep RWKV Model for Video Deraining](https://link.springer.com/article/10.1007/s00371-025-03965-y)
- [Multiple Span Bidirectional RWKV Network for Infrared Image Super-Resolution](https://link.springer.com/article/10.1007/s13042-025-02644-7)
- [Multi-View Learning with Context-Guided Receptance for Image Denoising](https://arxiv.org/abs/2505.02705)
- [ID-RWKV: Image Deraining RWKV](https://ieeexplore.ieee.org/abstract/document/10889384)
- [Scalable Diffusion Models with State Space Backbone](https://arxiv.org/abs/2402.05608)
- [Gamba: Marry Gaussian Splatting With Mamba for Single-View 3D Reconstruction](https://arxiv.org/abs/2403.18795)
- [Zigma: A DiT-Style Zigzag Mamba Diffusion Model](https://arxiv.org/abs/2403.13802)
- [DiM: Diffusion Mamba for Efficient High-Resolution Image Synthesis](https://arxiv.org/abs/2405.14224)
- [Efficient 3D Shape Generation via Diffusion Mamba with Bidirectional SSMs](https://arxiv.org/abs/2406.05038)
- [Scaling Diffusion Mamba with Bidirectional SSMs for Efficient Image and Video Generation](https://arxiv.org/abs/2405.15881)
- [Dimba: Transformer-Mamba Diffusion Models](https://arxiv.org/abs/2406.01159)
- [Scalable Autoregressive Image Generation with Mamba](https://arxiv.org/abs/2408.12245)
- [MaskMamba: A Hybrid Mamba-Transformer Model for Masked Image Generation](https://arxiv.org/abs/2409.19937)
- [SDiT: Spiking Diffusion Model with Transformer](https://arxiv.org/abs/2402.11588)
- [Diffusion-RWKV: Scaling RWKV-like Architectures for Diffusion Models](https://arxiv.org/abs/2404.04478)
- [Vision Mamba for Classification of Breast Ultrasound Images](https://arxiv.org/abs/2407.03552)
- [MambaMIL: Enhancing Long Sequence Modeling with Sequence Reordering in Computational Pathology](https://arxiv.org/abs/2403.06800)
- [U-Mamba: Enhancing Long-Range Dependency for Biomedical Image Segmentation](https://arxiv.org/abs/2401.04722)
- [VM-UNet: Vision Mamba UNet for Medical Image Segmentation](https://arxiv.org/abs/2402.02491)
- [SegMamba: Long-Range Sequential Modeling Mamba for 3D Medical Image Segmentation](https://arxiv.org/abs/2401.13560)
- [MambaMIR: An Arbitrary-Masked Mamba for Joint Medical Image Reconstruction and Uncertainty Estim](https://arxiv.org/abs/2402.18451)
- [MMR-Mamba: Multi-Contrast MRI Reconstruction with Mamba and Spatial-Frequency Information Fusion](https://arxiv.org/abs/2406.18950)
- [VMambaMorph: A Visual Mamba-Based Framework with Cross-Scan Module for Deformable 3D Image Regis](https://arxiv.org/abs/2404.05105)
- [I2I-Mamba: Multi-Modal Medical Image Synthesis via Selective State Space Modeling](https://arxiv.org/abs/2405.14022)
- [Motion-Guided Dual-Camera Tracker for Endoscope Tracking and Motion Analysis in a Mechanical Gas](https://arxiv.org/abs/2403.05146)
- [BSBP-RWKV: Background Suppression with Boundary Preservation for Efficient Medical Image Segment](https://dl.acm.org/doi/10.1145/3664647.3681033)
- [Zig-RiR: Zigzag RWKV-in-RWKV for Efficient Medical Image Segmentation](https://ieeexplore.ieee.org/document/10969076)
- [RWKV-UNet: Improving UNet with Long-Range Cooperation for Effective Medical Image Segmentation](https://arxiv.org/abs/2501.08458)
- [VMamba: Visual State Space Model](https://arxiv.org/abs/2401.10166) · [Code](https://github.com/MzeroMiko/VMamba)
- [Mamba-ND: Selective State Space Modeling for Multi-Dimensional Data](https://arxiv.org/abs/2402.05892)
- [Pan-Mamba: Effective pan-sharpening with State Space Model](https://arxiv.org/abs/2402.12192)
- [Motion Mamba: Efficient and Long Sequence Motion Generation with Hierarchical and Bidirectional ](https://arxiv.org/abs/2403.07487) · [Code](https://github.com/steve-zeyu-zhang/MotionMamba)
- [LocalMamba: Visual State Space Model with Windowed Selective Scan](https://arxiv.org/abs/2403.09338) · [Code](https://github.com/hunto/LocalMamba)
- [EfficientVMamba: Atrous Selective Scan for Light Weight Visual Mamba](https://arxiv.org/abs/2403.09977)
- [Exploring Learning-based Motion Models in Multi-Object Tracking](https://arxiv.org/abs/2403.10826)
- [SiMBA: Simplified Mamba-Based Architecture for Vision and Multivariate Time series](https://arxiv.org/abs/2403.15360)
- [PlainMamba: Improving Non-Hierarchical Mamba in Visual Recognition](https://arxiv.org/abs/2403.17695) · [Code](https://github.com/ChenhongyiYang/PlainMamba)
- [ReMamber: Referring Image Segmentation with Mamba Twister](https://arxiv.org/abs/2403.17839)
- [MambaMixer: Efficient Selective State Space Models with Dual Token and Channel Selection](https://arxiv.org/abs/2403.19888)
- [HSIMamba: Hyperpsectral Imaging Efficient Feature Learning with Bidirectional State Space for Cl](https://arxiv.org/abs/2404.00272)
- [Samba: Semantic Segmentation of Remotely Sensed Images with State Space Model](https://arxiv.org/abs/2404.01705) · [Code](https://github.com/zhuqinfeng1999/Samba)
- [RS-Mamba for Large Remote Sensing Image Dense Prediction](https://arxiv.org/abs/2404.02668) · [Code](https://github.com/walking-shadow/Official_Remote_Sensing_Mamba)
- [RS3Mamba: Visual State Space Model for Remote Sensing Images Semantic Segmentation](https://arxiv.org/abs/2404.02457)
- [InsectMamba: Insect Pest Classification with State Space Model](https://arxiv.org/abs/2404.03611)
- [RhythmMamba: Fast Remote Physiological Measurement with Arbitrary Length Videos](https://arxiv.org/abs/2404.06483) · [Code](https://github.com/zizheng-guo/RhythmMamba)
- [Simba: Mamba augmented U-ShiftGCN for Skeletal Action Recognition in Videos](https://arxiv.org/abs/2404.07645)
- [FusionMamba: Efficient Image Fusion with State Space Model](https://arxiv.org/abs/2404.07932)
- [DGMamba: Domain Generalization via Generalized State Space Model](https://arxiv.org/abs/2404.07794) · [Code](https://github.com/longshaocong/DGMamba)
- [FreqMamba: Viewing Mamba from a Frequency Perspective for Image Deraining](https://arxiv.org/abs/2404.09476)
- [HSIDMamba: Exploring Bidirectional State-Space Models for Hyperspectral Denoising](https://arxiv.org/abs/2404.09697)
- [A Novel State Space Model with Local Enhancement and State Sharing for Image Fusion](https://arxiv.org/abs/2404.09293)
- [FusionMamba: Dynamic Feature Enhancement for Multimodal Image Fusion with Mamba](https://arxiv.org/abs/2404.09498) · [Code](https://github.com/millieXie/FusionMamba)
- [MambaAD: Exploring State Space Models for Multi-class Unsupervised Anomaly Detection](https://arxiv.org/abs/2404.06564)
- [Text-controlled Motion Mamba: Text-Instructed Temporal Grounding of Human Motion](https://arxiv.org/abs/2404.11375)
- [MambaPupil: Bidirectional Selective Recurrent model for Event-based Eye tracking](https://arxiv.org/abs/2404.12083)
- [MambaMOS: LiDAR-based 3D Moving Object Segmentation with Motion-aware State Space Model](https://arxiv.org/abs/2404.12794) · [Code](https://github.com/Terminal-K/MambaMOS)
- [ST-SSMs: Spatial-Temporal Selective State of Space Model for Traffic Forecasting](https://arxiv.org/abs/2404.13257)
- [Spectral-Spatial Mamba for Hyperspectral Image Classification](https://arxiv.org/abs/2404.18401)
- [CLIP-Mamba: CLIP Pretrained Mamba Models with OOD and Hessian Evaluation](https://arxiv.org/abs/2404.19394) · [Code](https://github.com/raytrun/mamba-clip)
- [SSUMamba: Spatial-Spectral Selective State Space Model for Hyperspectral Image Denoising](https://arxiv.org/abs/2405.01726) · [Code](https://github.com/lronkitty/SSUMamba)
- [FER-YOLO-Mamba: Facial Expression Detection and Classification Based on Selective State Space](https://arxiv.org/abs/2405.01828) · [Code](https://github.com/SwjtuMa/FER-YOLO-Mamba)
- [Matten: Video Generation with Mamba-Attention](https://arxiv.org/abs/2405.03025)
- [MambaJSCC: Deep Joint Source-Channel Coding with Visual State Space Model](https://arxiv.org/abs/2405.03125)
- [SMCD: High Realism Motion Style Transfer via Mamba-based Diffusion](https://arxiv.org/abs/2405.02844)
- [VMambaCC: A Visual State Space Model for Crowd Counting](https://arxiv.org/abs/2405.03978)
- [Frequency-Assisted Mamba for Remote Sensing Image Super-Resolution](https://arxiv.org/abs/2405.04964)
- [StyleMamba : State Space Model for Efficient Text-driven Image Style Transfer](https://arxiv.org/abs/2405.05027)
- [MambaOut: Do We Really Need Mamba for Vision?](https://arxiv.org/abs/2405.07992) · [Code](https://github.com/yuweihao/MambaOut)
- [OverlapMamba: Novel Shift State Space Model for LiDAR-based Place Recognition](https://arxiv.org/abs/2405.07966) · [Code](https://github.com/SCNU-RISLAB/OverlapMamba)
- [Multiscale Global Attention for Abnormal Geological Hazard Segmentation](https://ieeexplore.ieee.org/abstract/document/10492495)
- [IRSRMamba: Infrared Image Super-Resolution via Mamba-based Wavelet Transform Feature Modulation ](https://arxiv.org/abs/2405.09873)
- [RSDehamba: Lightweight Vision Mamba for Remote Sensing Satellite Image Dehazing](https://arxiv.org/abs/2405.10030)
- [CM-UNet: Hybrid CNN-Mamba UNet for Remote Sensing Image Semantic Segmentation](https://arxiv.org/abs/2405.10530) · [Code](https://github.com/XiaoBuL/CM-UNet)
- [NetMamba: Efficient Network Traffic Classification via Pre-training Unidirectional Mamba](https://arxiv.org/abs/2405.11449)
- [Mamba-in-Mamba: Centralized Mamba-Cross-Scan in Tokenized Mamba Model for Hyperspectral Image Cl](https://arxiv.org/abs/2405.12003)
- [3DSS-Mamba: 3D-Spectral-Spatial Mamba for Hyperspectral Image Classification](https://arxiv.org/abs/2405.12487)
- [Multi-Scale VMamba: Hierarchy in Hierarchy Visual State Space Model](https://arxiv.org/abs/2405.14174) · [Code](https://github.com/YuHengsss/MSVMamba)
- [Efficient Visual State Space Model for Image Deblurring](https://arxiv.org/abs/2405.14343)
- [Scalable Visual State Space Model with Fractal Scanning](https://arxiv.org/abs/2405.14480)
- [Mamba-R: Vision Mamba ALSO Needs Registers](https://arxiv.org/abs/2405.14858) · [Code](https://github.com/wangf3014/Mamba-Reg)
- [MambaVC: Learned Visual Compression with Selective State Spaces](https://arxiv.org/abs/2405.15413) · [Code](https://github.com/QinSY123/2024-MambaVC)
- [MambaLLIE: Implicit Retinex-Aware Low Light Enhancement with Global-then-Local State Space](https://arxiv.org/abs/2405.16105)
- [Image Deraining with Frequency-Enhanced State Space Model](https://arxiv.org/abs/2405.16470)
- [Vim-F: Visual State Space Model Benefiting from Learning in the Frequency Domain](https://arxiv.org/abs/2405.18679) · [Code](https://github.com/yws-wxs/Vim-F)
- [DeMamba: AI-Generated Video Detection on Million-Scale GenVideo Benchmark](https://arxiv.org/abs/2405.19707) · [Code](https://github.com/chenhaoxing/DeMamba)
- [Dual Hyperspectral Mamba for Efficient Spectral Compressive Imaging](https://arxiv.org/abs/2406.00449)
- [GrootVL: Tree Topology is All You Need in State Space Model](https://arxiv.org/abs/2406.02395) · [Code](https://github.com/EasonXiao-888/GrootVL)
- [Feasibility of State Space Models for Network Traffic Generation](https://arxiv.org/abs/2406.02784)
- [Learning 1D Causal Visual Representation with De-focus Attention Networks](https://arxiv.org/abs/2406.04342)
- [MambaDepth: Enhancing Long-range Dependency for Self-Supervised Fine-Structured Monocular Depth ](https://arxiv.org/abs/2406.04532)
- [Mamba YOLO: SSMs-Based YOLO For Object Detection](https://arxiv.org/abs/2406.05835) · [Code](https://github.com/HZAI-ZJNU/Mamba-YOLO)
- [MVGamba: Unify 3D Content Generation as State Space Sequence Modeling](https://arxiv.org/abs/2406.06367)
- [MHS-VM: Multi-Head Scanning in Parallel Subspaces for Vision Mamba](https://arxiv.org/abs/2406.05992)
- [DualMamba: A Lightweight Spectral-Spatial Mamba-Convolution Network for Hyperspectral Image Clas](https://arxiv.org/abs/2406.07050)
- [Autoregressive Pretraining with Mamba in Vision](https://arxiv.org/abs/2406.07537) · [Code](https://github.com/OliverRensu/ARM)
- [Slot State Space Models](https://arxiv.org/abs/2406.12272)
- [Soft Masked Mamba Diffusion Model for CT to MRI Conversion](https://arxiv.org/abs/2406.17815) · [Code](https://github.com/wongzbb/DiffMa-Diffusion-Mamba)
- [A Mamba-based Siamese Network for Remote Sensing Change Detection](https://arxiv.org/abs/2407.06839) · [Code](https://github.com/JayParanjape/M-CD)
- [Mamba-FSCIL: Dynamic Adaptation with Selective State Space Model for Few-Shot Class-Incremental ](https://arxiv.org/abs/2407.06136)
- [MambaVision: A Hybrid Mamba-Transformer Vision Backbone](https://arxiv.org/abs/2407.08083) · [Code](https://github.com/NVlabs/MambaVision)
- [Parallelizing Autoregressive Generation with Variational State Space Models](https://arxiv.org/abs/2407.08415)
- [GraphMamba: An Efficient Graph Structure Learning Vision Mamba for Hyperspectral Image Classific](https://arxiv.org/abs/2407.08255)
- [ST-Mamba: Spatial-Temporal Mamba for Traffic Flow Estimation Recovery using Limited Data](https://arxiv.org/abs/2407.08558)
- [SR-Mamba: Effective Surgical Phase Recognition with State Space Model](https://arxiv.org/abs/2407.08333) · [Code](https://github.com/rcao-hk/SR-Mamba)
- [DMM: Disparity-guided Multispectral Mamba for Oriented Object Detection in Remote Sensing](https://arxiv.org/abs/2407.08132) · [Code](https://github.com/Another-0/DMM)
- [Hamba: Single-view 3D Hand Reconstruction with Graph-guided Bi-Scanning Mamba](https://arxiv.org/abs/2407.09646)
- [InfiniMotion: Mamba Boosts Memory in Transformer for Arbitrary Long Motion Generation](https://arxiv.org/abs/2407.10061)
- [OPa-Ma: Text Guided Mamba for 360-degree Image Out-painting](https://arxiv.org/abs/2407.10923)
- [Enhancing Temporal Action Localization: Advanced S6 Modeling with Recurrent Mechanism](https://arxiv.org/abs/2407.13078)
- [GroupMamba: Parameter-Efficient and Accurate Group Visual State Space Model](https://arxiv.org/abs/2407.13772) · [Code](https://github.com/Amshaker/GroupMamba)
- [openreview](https://openreview.net/forum?id=lq7ZaYuwub)
- [MxT: Mamba x Transformer for Image Inpainting](https://arxiv.org/abs/2407.16126)
- [ALMRR: Anomaly Localization Mamba on Industrial Textured Surface with Feature Reconstruction and](https://arxiv.org/abs/2407.17705)

### 扩散模型、流匹配与多模态生成（Diffusion / DiT / Flow Matching）
- [Flow Matching (arXiv:2210.02747)](https://arxiv.org/abs/2210.02747)：连续归一化流与最优传输流匹配
- [SiT (arXiv:2401.08740)](https://arxiv.org/abs/2401.08740)：在插值框架下统一流与扩散 Transformer
- [Stable Diffusion 3 (arXiv:2403.03206)](https://arxiv.org/abs/2403.03206)：MMDiT 与 Rectified Flow 缩放法则
- [ControlNet (arXiv:2302.05543)](https://arxiv.org/abs/2302.05543)：为扩散模型添加空间条件控制
- [IP-Adapter (arXiv:2308.06721)](https://arxiv.org/abs/2308.06721)：轻量图像提示解耦交叉注意力
- [Consistency Models (arXiv:2303.01469)](https://arxiv.org/abs/2303.01469)：一步或少步高质量生成
- [VAR (arXiv:2404.02905)](https://arxiv.org/abs/2404.02905)：下一尺度预测的视觉自回归生成
- [MAR (arXiv:2406.11838)](https://arxiv.org/abs/2406.11838)：无向量量化的自回归扩散图像生成
- [Transfusion (arXiv:2408.11039)](https://arxiv.org/abs/2408.11039)：单一 Transformer 联合预测离散文本与连续图像
- [CogVideoX (arXiv:2408.06072)](https://arxiv.org/abs/2408.06072)：开源专家 Transformer 文本生成视频模型
- [HunyuanVideo (arXiv:2412.03603)](https://arxiv.org/abs/2412.03603)：开源大参数视频生成基础模型
- [Wan2.1 (arXiv:2503.20314)](https://arxiv.org/abs/2503.20314)：阿里开源高质量视频生成套件
- [Hugging Face Diffusion Course](https://huggingface.co/learn/diffusion-course/unit0/1)：从零实现与微调扩散模型免费课程
- [Awesome-Diffusion-Models](https://github.com/diff-usion/Awesome-Diffusion-Models)：扩散模型论文与代码总览
- [Website-Part 1](https://developer.nvidia.com/blog/improving-diffusion-models-as-an-alternative-to-gans-part-1)
- [Website-Part 2](https://developer.nvidia.com/blog/improving-diffusion-models-as-an-alternative-to-gans-part-2)
- [notebook](https://github.com/mikonvergence/DiffusionFastForward)
- [Medium](https://medium.com/mlearning-ai/beyond-diffusion-what-is-personalized-image-generation-and-how-can-you-customize-image-synthesis-26a89d5b335)
- [Notebook](https://colab.research.google.com/github/Zalring/Centipede_Diffusion/blob/main/Centipede_Diffusion.ipynb)
- [Notebook](https://colab.research.google.com/github/deforum/stable-diffusion/blob/main/Deforum_Stable_Diffusion.ipynb)
- [Notebook](https://colab.research.google.com/drive/1EHZtFjQoRr-bns1It5mTcOVyZzZD9bBc?usp=sharing)
- [Notebook](https://colab.research.google.com/drive/1zVTa4mLeM_w44WaFwl7utTaa6JcaH1zK)
- [Notebook](https://colab.research.google.com/github/huemin-art/jax-guided-diffusion/blob/v2.7/Huemin_Jax_Diffusion_2_7.ipynb)
- [Notebook](https://colab.research.google.com/github/alembics/disco-diffusion/blob/main/Disco_Diffusion.ipynb)
- [Notebook](https://colab.research.google.com/github/entmike/disco-diffusion-1/blob/main/Simplified_Disco_Diffusion.ipynb)
- [Notebook](https://colab.research.google.com/github/WASasquatch/disco-diffusion-portrait-playground/blob/main/WAS's_Disco_Diffusion_v5_6_9_%5BPortrait_Generator_Playground%5D.ipynb)
- [Notebook](https://colab.research.google.com/github/huggingface/notebooks/blob/main/diffusers/diffusers_intro.ipynb)
- [Large Language Diffusion Models](https://arxiv.org/abs/2502.09992)
- [Discrete Diffusion Modeling by Estimating the Ratios of the Data Distribution](https://arxiv.org/abs/2310.16834)
- [Likelihood-Based Diffusion Language Models](https://arxiv.org/abs/2305.18619)
- [DiffuSeq: Sequence to Sequence Text Generation with Diffusion Models](https://arxiv.org/abs/2210.08933)
- [Diffusion-LM Improves Controllable Text Generation](https://arxiv.org/abs/2205.14217)
- [BLOCK DIFFUSION: INTERPOLATING BETWEEN AUTOREGRESSIVE AND DIFFUSION LANGUAGE MODELS](https://arxiv.org/abs/2503.09573)
- [Scaling Diffusion Language Models via Adaptation from Autoregressive Models](https://arxiv.org/abs/2410.17891)

### 三维视觉、时序、图与语音 Transformer
- [Nerfstudio](https://docs.nerf.studio/)：模块化 NeRF 与 3DGS 实验框架
- [DUSt3R (arXiv:2312.14135)](https://arxiv.org/abs/2312.14135)：端到端无标定稠密三维重建
- [Depth Anything V2 (arXiv:2406.09414)](https://arxiv.org/abs/2406.09414)：更精细鲁棒的单目深度估计
- [VGGT (arXiv:2503.11651)](https://arxiv.org/abs/2503.11651)：前馈式视觉几何基础 Transformer
- [PatchTST (arXiv:2211.14730)](https://arxiv.org/abs/2211.14730)：分块通道独立的长期时序 Transformer
- [iTransformer (arXiv:2310.06625)](https://arxiv.org/abs/2310.06625)：倒置维度建模变量间相关性的时序模型
- [Chronos (arXiv:2403.07815)](https://arxiv.org/abs/2403.07815)：将时序离散化为 token 的预训练基础模型（[PDF](../library/chronos-2024.pdf)）
- [TimesFM (arXiv:2402.02592)](https://arxiv.org/abs/2402.02592)：Google 仅解码器时序预测基础模型
- [Time-Series-Library (TSLib)](https://github.com/thuml/Time-Series-Library)：清华统一时序模型评测与实现库
- [PyTorch Geometric (PyG)](https://pytorch-geometric.readthedocs.io/)：主流图神经网络与图 Transformer 框架
- [Whisper (OpenAI)](https://github.com/openai/whisper)：大规模弱监督多语言语音识别
- [Lion Optimizer (arXiv:2302.06675)](https://arxiv.org/abs/2302.06675)：符号动量高效优化器
- [Sophia Optimizer (arXiv:2305.14342)](https://arxiv.org/abs/2305.14342)：轻量二阶曲率大模型优化器
- [µP / Tensor Programs V (arXiv:2203.03466)](https://arxiv.org/abs/2203.03466)：小模型调超参零样本迁移到大模型
- [MIT Inverse Rendering Lectures (Module 2)](https://www.scenerepresentations.org/courses/inverse-graphics-23)
- [3DGS Tutorial](https://3dgstutorial.github.io)
- [NERDS 360 Multi-View dataset](https://zubair-irshad.github.io/projects/neo360.html)
- [FUNES Open 3D Architecture Dataset](https://funes.world/datasets/open-3d-architecture)
- [HSRD-100](https://huggingface.co/datasets/digitalrealitylab/HSRD-100)
- [LichtFeld Studio (https://github.com/MrNeRF/LichtFeld-Studio) ( lichtfeld.io (https://lichtfeld.](https://github.com/MrNeRF/LichtFeld-Studio)
- [Nerfstudio gsplat (https://github.com/nerfstudio-project/gsplat)](https://github.com/nerfstudio-project/gsplat)
- [OpenSplat (https://github.com/pierotofy/OpenSplat)](https://github.com/pierotofy/OpenSplat)
- [Taichi 3D GS (https://github.com/wanmeihuali/taichi_3d_gaussian_splatting)](https://github.com/wanmeihuali/taichi_3d_gaussian_splatting)
- [taichi-splatting (https://github.com/uc-vision/taichi-splatting)](https://github.com/uc-vision/taichi-splatting)
- [Grendel Distributed 3DGS (https://github.com/nyu-systems/Grendel-GS)](https://github.com/nyu-systems/Grendel-GS)
- [Warp 3DGS (https://github.com/guoriyue/3dgs-warp-scratch)](https://github.com/guoriyue/3dgs-warp-scratch)
- [RI3D (https://github.com/Asus-Monitor/ri3d-impl)](https://github.com/Asus-Monitor/ri3d-impl)
- [gaussian_splatting (https://github.com/joeyan/gaussian_splatting)](https://github.com/joeyan/gaussian_splatting) · [Code](https://github.com/joeyan/gaussian_splatting/blob/main/MATH.md)
- [3d-gaussian-splatting (https://github.com/WangFeng18/3d-gaussian-splatting)](https://github.com/WangFeng18/3d-gaussian-splatting)
- [gaussian_splatting_3d (https://github.com/heheyas/gaussian_splatting_3d)](https://github.com/heheyas/gaussian_splatting_3d)
- [My-exp-Gaussians (https://github.com/ingra14m/My-exp-Gaussian)](https://github.com/ingra14m/My-exp-Gaussian)
- [360-gaussian-splatting (https://github.com/inuex35/360-gaussian-splatting)](https://github.com/inuex35/360-gaussian-splatting)
- [2D Gaussian Splatting (https://github.com/OutofAi/2D-Gaussian-Splatting)](https://github.com/OutofAi/2D-Gaussian-Splatting)
- [DGSO (https://github.com/An-u-rag/stylized-gaussian-splatting)](https://github.com/An-u-rag/stylized-gaussian-splatting)
- [3D-Gaussian-Splatting-Reconstruction (https://github.com/Chi-Blaze-B/3D-Gaussian-Splatting-Recon](https://github.com/Chi-Blaze-B/3D-Gaussian-Splatting-Reconstruction)
- [MetalSplat (https://github.com/tchauffi/metalsplat)](https://github.com/tchauffi/metalsplat)
- [PERF-GS (https://github.com/electronicarts/perf-gs) ( project page (https://electronicarts.githu](https://github.com/electronicarts/perf-gs)
- [Pointrix](https://github.com/pointrix-project/pointrix)
- [msplat](https://github.com/pointrix-project/msplat)
- [GauStudio](https://github.com/GAP-LAB-CUHK-SZ/gaustudio)
- [DriveStudio](https://github.com/ziyc/drivestudio)
- [GSCodecStudio](https://github.com/JasonLSC/GSCodec_Studio)
- [gaussian-splatting-lightning](https://github.com/yzslab/gaussian-splatting-lightning)
- [Kapture](https://github.com/naver/kapture)
- [Kapture image cropper](https://gist.github.com/jo-chemla/258e6e40d3d6c2220b29518ff3c17c40)
- [3DGS Converter](https://github.com/francescofugazzi/3dgsconverter)
- [Point Cloud Editor](https://github.com/JohannesKrueger/pointcloudeditor)
- [SPZ Converter](https://github.com/stytim/spz)
- [gsbox Converter](https://github.com/gotoeasy/gsbox)
- [SplatTransform](https://github.com/playcanvas/splat-transform)
- [GaussForge](https://github.com/3dgscloud/GaussForge)
- [SpectacularAI](https://github.com/SpectacularAI/point-cloud-tools)
- [VGGT Factor Refinement](https://github.com/jashshah999/vggt-factor-refinement)
- [splatreg](https://github.com/Archerkattri/splatreg)
- [AURA](https://github.com/Archerkattri/aura)
- [Open Reality](https://github.com/reality-opened/openreality)
- [3DGS Introduction](https://huggingface.co/blog/gaussian-splatting)
- [Comprehensive overview of Gaussian Splatting](https://towardsdatascience.com/a-comprehensive-overview-of-gaussian-splatting-e7d570081362)
- [Very good (technical) intro to 3D Gaussian Splatting](https://medium.com/@AriaLeeNotAriel/numbynum-3d-gaussian-splatting-for-real-time-radiance-field-rendering-kerbl-et-al-60c0b25e5544)
- [Gaussian Splatting is pretty cool](https://aras-p.info/blog/2023/09/05/Gaussian-Splatting-is-pretty-cool)
- [Making Gaussian Splats smaller](https://aras-p.info/blog/2023/09/13/Making-Gaussian-Splats-smaller)
- [Making Gaussian Splats more smaller](https://aras-p.info/blog/2023/09/27/Making-Gaussian-Splats-more-smaller)
- [Compressing Gaussian Splats](https://blog.playcanvas.com/compressing-gaussian-splats)
- [PlayCanvas Open Sources SOG](https://blog.playcanvas.com/playcanvas-open-sources-sog-format-for-gaussian-splatting)
- [Implementation Details](https://github.com/kwea123/gaussian_splatting_notes)
- [Mathematical Foundation](https://github.com/chiehwangs/3d-gaussian-theory)
- [PyTorch Implementation](https://myasincifci.github.io)
- [NeRFs vs. 3DGS](https://edwardahn.me/writing/NeRFvs3DGS)
- [Gaussian Head Avatars: A Summary](https://towardsdatascience.com/gaussian-head-avatars-a-summary-2bd17bd48500)
- [3D in Geospatial: NeRFs, Gaussian Splatting, and Spatial Computing](https://ckoziol.com/blog/2024/radiance_methods)
- [Capture Guide](https://medium.com/@heyulei/capture-images-for-gaussian-splatting-81d081bbc826)
- [Long-LRM: Long-sequence Large Reconstruction Model for Wide-coverage Gaussian Splats](https://arxiv.org/abs/2410.12781)
- [Mesh Mamba: A Unified State Space Model for Saliency Prediction in Non-Textured and Textured Mes](https://arxiv.org/abs/2504.01466)
- [Video Mamba Suite: State Space Model as a Versatile Alternative for Video Understanding](https://arxiv.org/abs/2403.09626) · [Code](https://github.com/opengvlab/video-mamba-suite)
- [ST-MambaSync: The Confluence of Mamba Structure and Spatio-Temporal Transformers for Precipitous](https://arxiv.org/abs/2404.15899)
- [SpoT-Mamba: Learning Long-Range Dependency on Spatio-Temporal Graphs with Selective State Spaces](https://arxiv.org/abs/2406.11244) · [Code](https://github.com/bdi-lab/SpoT-Mamba)
- [VideoMambaPro: A Leap Forward for Mamba in Video Understanding](https://arxiv.org/abs/2406.19006)
- [VFIMamba: Video Frame Interpolation with State Space Models](https://arxiv.org/abs/2407.02315) · [Code](https://github.com/MCG-NJU/VFIMamba)
- [VideoMamba: Spatio-Temporal Selective State Space Model](https://arxiv.org/abs/2407.08476) · [Code](https://github.com/jinyjelly/videomamba)
- [MambaVT: Spatio-Temporal Contextual Modeling for robust RGB-T Tracking](https://arxiv.org/abs/2408.07889)
- [DemMamba: Alignment-free Raw Video Demoireing with Frequency-assisted Spatio-Temporal Mamba](https://arxiv.org/abs/2408.10679)
- [Self-Supervised State Space Model for Real-Time Traffic Accident Prediction Using eKAN Networks](https://arxiv.org/abs/2409.05933) · [Code](http://github.com/KevinT618/SSL-eKamba)
- [Graph-Mamba: Towards Long-Range Graph Sequence Modeling with Selective State Spaces](https://arxiv.org/abs/2402.00789) · [Code](https://github.com/bowang-lab/Graph-Mamba)
- [Graph Mamba: Towards Learning on Graphs with State Space Models](https://arxiv.org/abs/2402.08678) · [Code](https://github.com/graphmamba/gmn)
- [STG-Mamba: Spatial-Temporal Graph Learning via Selective State Space Model](https://arxiv.org/abs/2403.12418)
- [HeteGraph-Mamba: Heterogeneous Graph Learning via Selective State Space Model](https://arxiv.org/abs/2405.13915)
- [State Space Models on Temporal Graphs: A First-Principles Study](https://arxiv.org/abs/2406.00943)
- [Learning Long Range Dependencies on Graphs via Random Walks](https://arxiv.org/abs/2406.03386) · [Code](https://github.com/BorgwardtLab/NeuralWalker)
- [What Can We Learn from State Space Models for Machine Learning on Graphs?](https://arxiv.org/abs/2406.05815) · [Code](https://github.com/Graph-COM/GSSC)
- [DyGMamba: Efficiently Modeling Long-Term Temporal Dependency on Continuous-Time Dynamic Graphs w](https://arxiv.org/abs/2408.04713)
- [DyG-Mamba: Continuous State Space Modeling on Dynamic Graphs](https://arxiv.org/abs/2408.06966)
- [Geometry Informed Tokenization of Molecules for Language Model Generation](https://arxiv.org/abs/2408.10120)
- [Mamba Meets Financial Markets: A Graph-Mamba Approach for Stock Price Prediction](https://arxiv.org/abs/2410.03707) · [Code](http://github.com/Ali-Meh619/SAMBA)
- [DG-Mamba: Robust and Efficient Dynamic Graph Structure Learning with Selective State Space Model](https://arxiv.org/abs/2412.08160)
- [XYScanNet: An Interpretable State Space Model for Perceptual Image Deblurring](https://arxiv.org/abs/2412.10338)
- [Mamba-Based Graph Convolutional Networks: Tackling Over-smoothing with Selective State Space](https://arxiv.org/abs/2501.15461)
- [PointMamba: A Simple State Space Model for Point Cloud Analysis](https://arxiv.org/abs/2402.10739)
- [Point Could Mamba: Point Cloud Learning via State Space Model](https://arxiv.org/abs/2403.00762) · [Code](https://github.com/zhang-tao-whu/pcm)
- [3DMambaIPF: A State Space Model for Iterative Point Cloud Filtering via Differentiable Rendering](https://arxiv.org/abs/2404.05522)
- [3DMambaComplete: Exploring Structured State Space Model for Point Cloud Completion](https://arxiv.org/abs/2404.07106)
- [Mamba3D: Enhancing Local Features for 3D Point Cloud Analysis via State Space Model](https://arxiv.org/abs/2404.14966) · [Code](https://github.com/xhanxu/Mamba3D)
- [MAMBA4D: Efficient Long-Sequence Point Cloud Video Understanding with Disentangled Spatial-Tempo](https://arxiv.org/abs/2405.14338)
- [PoinTramba: A Hybrid Transformer-Mamba Framework for Point Cloud Analysis](https://arxiv.org/abs/2405.15463) · [Code](https://github.com/xiaoyao3302/PoinTramba)
- [LCM: Locally Constrained Compact Point Cloud Model for Masked Point Modeling](https://arxiv.org/abs/2405.17149)
- [PointABM:Integrating Bidirectional State Space Model with Multi-Head Self-Attention for Point Cl](https://arxiv.org/abs/2406.06069)
- [Mamba24/8D: Enhancing Global Interaction in Point Clouds via State Space Model](https://arxiv.org/abs/2406.17442)
- [Unleashing the Potential of Mamba: Boosting a LiDAR 3D Sparse Detector by Using Cross-Model Know](https://arxiv.org/abs/2409.11018)
- [Spectral Informed Mamba for Robust Point Cloud Processing](https://arxiv.org/abs/2503.04953)
- [TFDM: Time-Variant Frequency-Based Point Cloud Diffusion with Mamba](https://arxiv.org/abs/2503.13004)
- [PillarMamba: Learning Local-Global Context for Roadside Point Cloud via Hybrid State Space Model](https://arxiv.org/abs/2505.05397)
- [SRMamba: Mamba for Super-Resolution of LiDAR Point Clouds](https://arxiv.org/abs/2505.10601)
- [Latent Mamba Operator for Partial Differential Equations](https://arxiv.org/abs/2505.19105)
- [PointLAMA: Latent Attention meets Mamba for Efficient Point Cloud Pretraining](https://arxiv.org/abs/2507.17296)
- [MambaStock: Selective state space model for stock prediction](https://arxiv.org/abs/2402.18959) · [Code](https://github.com/zshicode/MambaStock)
- [TimeMachine: A Time Series is Worth 4 Mambas for Long-term Forecasting](https://arxiv.org/abs/2403.09898) · [Code](https://github.com/atik-ahamed/timemachine)
- [Is Mamba Effective for Time Series Forecasting?](https://arxiv.org/abs/2403.11144) · [Code](https://github.com/wzhwzhwzh0921/S-D-Mamba)
- [HARMamba: Efficient Wearable Sensor Human Activity Recognition Based on Bidirectional Selective ](https://arxiv.org/abs/2403.20183)
- [Integrating Mamba and Transformer for Long-Short Range Time Series Forecasting](https://arxiv.org/abs/2404.14757) · [Code](https://github.com/XiongxiaoXu/Mambaformer-in-Time-Series)
- [Bi-Mamba4TS: Bidirectional Mamba for Time Series Forecasting](https://arxiv.org/abs/2404.15772) · [Code](https://github.com/davidwynter/Bi-Mamba4TS)
- [MAMCA -- Optimal on Accuracy and Efficiency for Automatic Modulation Classification with Extende](https://arxiv.org/abs/2405.11263) · [Code](https://github.com/ZhangYezhuo/MAMCA)
- [MambaTS: Improved Selective State Space Models for Long-term Time Series Forecasting](https://arxiv.org/abs/2405.16440) · [Code](https://github.com/XiudingCai/MambaTS-pytorch)
- [Efficient Time Series Processing for Transformers and State-Space Models through Token Merging](https://arxiv.org/abs/2405.17951)
- [Joint Selective State Space Model and Detrending for Robust Time Series Anomaly Detection](https://arxiv.org/abs/2405.19823)
- [MSSC-BiMamba: Multimodal Sleep Stage Classification and Early Diagnosis of Sleep Disorders with ](https://arxiv.org/abs/2405.20142)
- [Chimera: Effectively Modeling Multivariate Time Series with 2-Dimensional State Space Models](https://arxiv.org/abs/2406.04320)
- [TSCMamba: Mamba Meets Multi-View Learning for Time Series Classification](https://arxiv.org/abs/2406.04419)
- [C-Mamba: Channel Correlation Enhanced State Space Models for Multivariate Time Series Forecastin](https://arxiv.org/abs/2406.05316)
- [ECGMamba: Towards Efficient ECG Classification with BiSSM](https://arxiv.org/abs/2406.10098)
- [Mamba Hawkes Process](https://arxiv.org/abs/2407.05302)
- [MSegRNN:Enhanced SegRNN Model with Mamba for Long-Term Time Series Forecasting](https://arxiv.org/abs/2407.10768)
- [EEG-SSM: Leveraging State-Space Model for Dementia Detection](https://arxiv.org/abs/2407.17801)
- [RawBMamba: End-to-End Bidirectional State Space Model for Audio Deepfake Detection](https://arxiv.org/abs/2406.06086)
- [Audio Mamba: Pretrained Audio State Space Model for Audio Tagging](https://arxiv.org/abs/2405.13636)
- [Audio Mamba: Selective State Spaces for Self-Supervised Audio Representations](https://arxiv.org/abs/2406.02178)
- [Audio Mamba: Bidirectional State Space Model for Audio Representation Learning](https://arxiv.org/abs/2406.03344)
- [SSAMBA: Self-Supervised Audio Representation Learning with Mamba State Space Model](https://arxiv.org/abs/2405.11831)
- [It’s Raw! Audio Generation with State-Space Models](https://arxiv.org/abs/2202.09729)
- [Multichannel Long-Term Streaming Neural Speech Enhancement for Static and Moving Speakers](https://arxiv.org/abs/2403.07675)
- [Dual-path Mamba: Short and Long-term Bidirectional Selective Structured State Space Models for S](https://arxiv.org/abs/2403.18257)
- [SPMamba: State-Space Model is All You Need in Speech Separation](https://arxiv.org/abs/2404.02063)
- [TRAMBA: A Hybrid Transformer and Mamba Architecture for Practical Audio and Bone Conduction Spee](https://arxiv.org/abs/2405.01242)
- [An Investigation of Incorporating Mamba for Speech Enhancement](https://arxiv.org/abs/2405.06573)
- [Mamba in Speech: Towards an Alternative to Self-Attention](https://arxiv.org/abs/2405.12609)
- [Why Perturbing Symbolic Music is Necessary: Fitting the Distribution of Never-used Notes through](https://arxiv.org/abs/2408.01950)
- [Exploring RWKV for Memory Efficient and Low Latency Streaming ASR](https://arxiv.org/abs/2309.14758)

<p align="center"><img src="../assets/readme/stage-4.webp" width="560" alt="积木楼盖到第 4 间房，共 7 间"></p>

[← 机器学习](3-machine-learning.md) · [全部章节](../README.md#chapters) · [大模型与智能体 →](5-llm-agents.md)
