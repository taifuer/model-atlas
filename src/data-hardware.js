/* Curated hardware history. Event dates and configurations retain explicit source scope. */
window.HARDWARE_ATLAS = {
  "asOf": "2026-12-20",
  "updatedAt": "2026-12-20",
  "accessFilter": false,
  "companies": [
    {
      "id": "nvidia",
      "name": "NVIDIA",
      "nameEn": "NVIDIA",
      "aliases": "英伟达 GeForce Tesla Jetson Blackwell Rubin RTX Spark"
    },
    {
      "id": "amd",
      "name": "AMD",
      "nameEn": "AMD",
      "aliases": "超威 Instinct CDNA ROCm"
    },
    {
      "id": "google",
      "name": "Google",
      "nameEn": "Google",
      "aliases": "谷歌 TPU Trillium Ironwood"
    },
    {
      "id": "amazon",
      "name": "AWS",
      "nameEn": "AWS",
      "aliases": "Amazon 亚马逊 Trainium Inferentia"
    },
    {
      "id": "huawei",
      "name": "华为",
      "nameEn": "Huawei",
      "aliases": "昇腾 Ascend 华为 达芬奇 Atlas CloudMatrix 灵衢 950PR 950DT 960 超节点 Hi-ONE"
    },
    {
      "id": "thead",
      "name": "阿里巴巴平头哥",
      "nameEn": "Alibaba T-Head",
      "aliases": "T-Head Semiconductor Alibaba Pingtouge 平头哥半导体 真武 Zhenwu M890"
    },
    {
      "id": "intel",
      "name": "Intel",
      "nameEn": "Intel",
      "aliases": "英特尔 Habana Gaudi"
    },
    {
      "id": "cerebras",
      "name": "Cerebras",
      "nameEn": "Cerebras",
      "aliases": "晶圆 WSE CS-4 Nexus"
    },
    {
      "id": "apple",
      "name": "Apple",
      "nameEn": "Apple",
      "aliases": "苹果 M1 M3 Ultra M5 Ultra Mac"
    },
    {
      "id": "graphcore",
      "name": "Graphcore",
      "nameEn": "Graphcore",
      "aliases": "IPU Colossus GC200 Bow Bow-2000"
    },
    {
      "id": "meta",
      "name": "Meta",
      "nameEn": "Meta",
      "aliases": "Facebook MTIA 推荐 推理"
    },
    {
      "id": "microsoft",
      "name": "Microsoft",
      "nameEn": "Microsoft",
      "aliases": "微软 Azure Maia 100 200"
    },
    {
      "id": "groq",
      "name": "Groq",
      "nameEn": "Groq",
      "aliases": "LPU GroqCloud 语言处理器"
    }
  ],
  "categories": {
    "gpu": "数据中心 GPU",
    "accelerator": "专用加速器",
    "edge": "本地与边缘",
    "systems": "算力系统"
  },
  "categoriesEn": {
    "gpu": "Data-center GPUs",
    "accelerator": "Custom accelerators",
    "edge": "Local & edge",
    "systems": "Compute systems"
  },
  "kinds": {
    "announcement": "产品公布",
    "availability": "正式供应",
    "showcase": "公开展示",
    "deployment": "商用记录"
  },
  "kindsEn": {
    "announcement": "Announcement",
    "availability": "Availability",
    "showcase": "Public demonstration",
    "deployment": "Deployment record"
  },
  "themes": {},
  "themesEn": {},
  "tagsEn": {
    "AI 加速器": "AI accelerator",
    "本地与边缘": "Local & edge"
  },
  "releases": [
    {
      "id": "geforce-gtx-580",
      "date": "2010-11-09",
      "name": "GeForce GTX 580",
      "company": "nvidia",
      "category": "gpu",
      "kind": "announcement",
      "summary": "NVIDIA 发布基于 Fermi 架构的显卡。两年后，AlexNet 团队用两块 GTX 580 训练图像分类网络。",
      "details": "AlexNet 团队将网络分配到两块显存各为 3 GB 的 GTX 580 上，只在部分层交换数据。训练一个网络约需五至六天。",
      "dateNote": "日期取自显卡发布公告。训练配置和用时见 2012 年的 AlexNet 论文。",
      "tags": [
        "GPU"
      ],
      "milestone": false,
      "searchAliases": [
        "GTX580",
        "Fermi",
        "AlexNet"
      ],
      "sources": [
        {
          "title": "NVIDIA · 产品发布",
          "titleEn": "NVIDIA · Product announcement",
          "url": "https://www.nvidia.com/zh-tw/about-nvidia/press-releases/2010/geforce-gtx-580-world-fastest-dx11-gpu-20101109/"
        },
        {
          "title": "NVIDIA · 架构与规格",
          "titleEn": "NVIDIA · Architecture and specifications",
          "url": "https://nvidianews.nvidia.com/_gallery/download_pdf/54481926f6091d273500019d/"
        },
        {
          "title": "AlexNet 论文 · 训练配置",
          "titleEn": "AlexNet paper · Training hardware",
          "url": "https://papers.nips.cc/paper_files/paper/2012/file/c399862d3b9d6b76c8436e924a68c45b-Paper.pdf"
        }
      ],
      "en": {
        "summary": "NVIDIA introduced the Fermi-based GPU that the AlexNet team would use to train its image classifier two years later.",
        "details": "The team split the network across two GTX 580 cards with 3 GB of memory each. Only selected layers exchanged data between GPUs. Training one network took about five to six days.",
        "dateNote": "Dated to the GPU announcement. The training configuration and duration come from the 2012 AlexNet paper."
      },
      "hardware": {
        "variant": "GeForce GTX 580",
        "checkedAt": "2026-12-20",
        "facts": [
          {
            "label": "架构",
            "labelEn": "Architecture",
            "value": "Fermi",
            "chip": true
          },
          {
            "label": "CUDA 核心",
            "labelEn": "CUDA cores",
            "value": "512",
            "chip": true
          }
        ],
        "sources": [
          "https://nvidianews.nvidia.com/_gallery/download_pdf/54481926f6091d273500019d/",
          "https://papers.nips.cc/paper_files/paper/2012/file/c399862d3b9d6b76c8436e924a68c45b-Paper.pdf"
        ],
        "note": "3 GB 为 AlexNet 论文所用显卡的单卡显存容量。",
        "noteEn": "The 3 GB memory figure applies to each card used in the AlexNet paper."
      }
    },
    {
      "id": "tesla-k80",
      "date": "2014-11-16",
      "name": "Tesla K80",
      "company": "nvidia",
      "category": "gpu",
      "kind": "announcement",
      "summary": "双 GPU 计算卡扩展显存与吞吐，面向机器学习和科学计算。",
      "details": "K80 采用 Kepler 架构。双芯片板卡的显存需按每颗 GPU 分别理解，不能视为一个共享显存池。",
      "dateNote": "日期为官方公布日；后续供货安排见原始公告。",
      "tags": [
        "GPU"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "官方发布资料",
          "url": "https://nvidianews.nvidia.com/news/nvidia-unveils-world-s-fastest-accelerator-for-data-analytics-and-scientific-computing-6622517"
        }
      ],
      "en": {
        "summary": "A dual-GPU accelerator expands memory and throughput for machine learning and scientific computing.",
        "details": "The Kepler-based K80 contains two GPUs. Its board-level memory capacity is split between them, rather than forming one shared memory pool.",
        "dateNote": "Dated to the official announcement; availability is described in the original source."
      },
      "hardware": {
        "variant": "Tesla K80 · 2 GPUs",
        "checkedAt": "2026-09-30",
        "facts": [
          {
            "label": "显存",
            "labelEn": "Memory",
            "value": "2 × 12 GB GDDR5",
            "chip": true
          },
          {
            "label": "架构",
            "labelEn": "Architecture",
            "value": "Kepler",
            "chip": false
          }
        ],
        "sources": [
          "https://nvidianews.nvidia.com/news/nvidia-unveils-world-s-fastest-accelerator-for-data-analytics-and-scientific-computing-6622517"
        ],
        "note": "规格对应上述型号，以所列原始资料为准；其他封装与整机配置可能不同。",
        "noteEn": "Specifications apply to the named configuration in the cited source. Other form factors and complete systems may differ."
      }
    },
    {
      "id": "tesla-p100",
      "date": "2016-04-05",
      "name": "Tesla P100",
      "company": "nvidia",
      "category": "gpu",
      "kind": "announcement",
      "summary": "Pascal 架构结合 HBM2 与 NVLink，支持深度学习训练和多 GPU 计算。",
      "details": "P100 将高带宽内存与 GPU 间高速互连纳入数据中心计算平台。",
      "dateNote": "日期为官方公布日；后续供货安排见原始公告。",
      "tags": [
        "GPU"
      ],
      "milestone": true,
      "sources": [
        {
          "title": "官方发布资料",
          "url": "https://nvidianews.nvidia.com/news/nvidia-delivers-massive-performance-leap-for-deep-learning-hpc-applications-with-nvidia-tesla-p100-accelerators"
        }
      ],
      "en": {
        "summary": "Pascal combines HBM2 and NVLink for deep learning and multi-GPU computing.",
        "details": "P100 brings high-bandwidth memory and fast GPU-to-GPU links into the data-center compute platform.",
        "dateNote": "Dated to the official announcement; availability is described in the original source."
      },
      "hardware": {
        "variant": "Tesla P100",
        "checkedAt": "2026-09-30",
        "facts": [
          {
            "label": "架构",
            "labelEn": "Architecture",
            "value": "Pascal",
            "chip": false
          },
          {
            "label": "显存",
            "labelEn": "Memory",
            "value": "16 GB HBM2",
            "chip": true
          }
        ],
        "sources": [
          "https://nvidianews.nvidia.com/news/nvidia-delivers-massive-performance-leap-for-deep-learning-hpc-applications-with-nvidia-tesla-p100-accelerators"
        ],
        "note": "规格对应上述型号，以所列原始资料为准；其他封装与整机配置可能不同。",
        "noteEn": "Specifications apply to the named configuration in the cited source. Other form factors and complete systems may differ."
      }
    },
    {
      "id": "google-tpu",
      "date": "2016-05-18",
      "name": "Google TPU",
      "company": "google",
      "category": "accelerator",
      "kind": "announcement",
      "summary": "Google 公开介绍自研张量处理器，为神经网络推理提供专用硬件。",
      "details": "第一代 TPU 以适合机器学习的低精度计算路径提高推理效率，公布时已在 Google 数据中心运行一年多。Google 列出的实际应用包括搜索排序系统 RankBrain、Street View，以及对战李世石时的 AlphaGo；这次公告披露内部部署，并非对外云服务上线。",
      "dateNote": "采用 Google 技术公告的 2016-05-18 日期；第一代 TPU 此前已在内部部署。",
      "tags": [
        "AI 加速器"
      ],
      "milestone": true,
      "sources": [
        {
          "title": "Google · TPU 技术公告",
          "titleEn": "Google · TPU announcement",
          "url": "https://cloud.google.com/blog/products/ai-machine-learning/google-supercharges-machine-learning-tasks-with-custom-chip"
        },
        {
          "title": "官方发布资料",
          "url": "https://cloud.google.com/blog/products/gcp/google-supercharges-machine-learning-tasks-with-custom-chip"
        }
      ],
      "en": {
        "summary": "Google describes its custom tensor processor for neural-network inference.",
        "details": "The first TPU uses reduced-precision computation tailored to machine learning and had already operated in Google data centers for over a year when announced. Google names RankBrain, Street View, and AlphaGo's matches against Lee Sedol as deployments. This announcement describes internal use, not the launch of a public cloud service.",
        "dateNote": "Uses Google’s May 18, 2016 technical announcement. The first-generation TPU had already been deployed internally."
      }
    },
    {
      "id": "tesla-v100",
      "date": "2017-05-10",
      "name": "Tesla V100",
      "company": "nvidia",
      "category": "gpu",
      "kind": "announcement",
      "summary": "Volta 引入 Tensor Core，将矩阵计算加速直接用于深度学习。",
      "details": "V100 的 Tensor Core 专门执行矩阵乘加，支持 FP16 输入与 FP32 累加，为神经网络提供混合精度计算。后来的 GPT-3 论文记载，模型训练使用了微软提供的 V100 GPU 集群。此节点所列规格对应初代 16 GB 型号。",
      "dateNote": "日期为官方公布日；后续供货安排见原始公告。",
      "tags": [
        "GPU"
      ],
      "milestone": true,
      "sources": [
        {
          "title": "官方发布资料",
          "url": "https://nvidianews.nvidia.com/news/nvidia-launches-revolutionary-volta-gpu-platform-fueling-next-era-of-ai-and-high-performance-computing"
        },
        {
          "title": "NVIDIA · Tensor Core 技术说明",
          "titleEn": "NVIDIA · Tensor Core technical explanation",
          "url": "https://developer.nvidia.com/blog/programming-tensor-cores-cuda-9/"
        },
        {
          "title": "后续应用 · GPT-3 训练论文",
          "titleEn": "Subsequent use · GPT-3 training paper",
          "url": "https://arxiv.org/abs/2005.14165"
        }
      ],
      "en": {
        "summary": "Volta introduces Tensor Cores to accelerate matrix operations for deep learning.",
        "details": "V100 Tensor Cores perform matrix multiply-accumulate operations with FP16 inputs and FP32 accumulation for mixed-precision neural-network computation. The later GPT-3 paper reports training on a Microsoft-provided V100 GPU cluster. The specifications listed here describe the original 16 GB model.",
        "dateNote": "Dated to the official announcement; availability is described in the original source."
      },
      "hardware": {
        "variant": "Tesla V100",
        "checkedAt": "2026-09-30",
        "facts": [
          {
            "label": "显存",
            "labelEn": "Memory",
            "value": "16 GB HBM2",
            "chip": true
          },
          {
            "label": "带宽",
            "labelEn": "Bandwidth",
            "value": "900 GB/s",
            "chip": true
          },
          {
            "label": "架构",
            "labelEn": "Architecture",
            "value": "Volta",
            "chip": false
          }
        ],
        "sources": [
          "https://nvidianews.nvidia.com/news/nvidia-launches-revolutionary-volta-gpu-platform-fueling-next-era-of-ai-and-high-performance-computing"
        ],
        "note": "规格对应上述型号，以所列原始资料为准；其他封装与整机配置可能不同。",
        "noteEn": "Specifications apply to the named configuration in the cited source. Other form factors and complete systems may differ."
      }
    },
    {
      "id": "tpu-v2",
      "date": "2017-05-17",
      "name": "Cloud TPU · v2",
      "company": "google",
      "category": "accelerator",
      "kind": "announcement",
      "summary": "第二代 TPU 扩展到训练，并通过 Cloud TPU 向外部开发者提供算力。",
      "details": "Google 公布可互连组成 TPU Pod 的系统，支持 TensorFlow 训练与推理工作负载。",
      "dateNote": "日期为官方公布日；后续供货安排见原始公告。",
      "tags": [
        "AI 加速器"
      ],
      "milestone": true,
      "sources": [
        {
          "title": "官方发布资料",
          "url": "https://blog.google/innovation-and-ai/infrastructure-and-cloud/google-cloud/google-cloud-offer-tpus-machine-learning/"
        }
      ],
      "en": {
        "summary": "Second-generation TPUs add training support and a route to external access through Cloud TPU.",
        "details": "Google announces systems that can be interconnected as TPU Pods for TensorFlow training and inference.",
        "dateNote": "Dated to the official announcement; availability is described in the original source."
      }
    },
    {
      "id": "tpu-v3",
      "date": "2018-05-08",
      "name": "Google TPU v3",
      "company": "google",
      "category": "accelerator",
      "kind": "announcement",
      "summary": "第三代 TPU 扩展训练计算规模，并引入液冷 Pod。",
      "details": "TPU v3 在 Google I/O 公布，后续通过 Cloud TPU 向外部开发者开放。",
      "sources": [
        {
          "url": "https://blog.google/innovation-and-ai/technology/developers-tools/all-io18-announcements/",
          "title": "Google · I/O 2018 发布汇总",
          "titleEn": "Google · I/O 2018 announcements"
        },
        {
          "url": "https://www.macrumors.com/2018/05/08/google-assistant-improvements-google-io/",
          "title": "MacRumors · 发布会当日报道",
          "titleEn": "MacRumors · Same-day event reporting",
          "type": "reporting"
        }
      ],
      "tags": [],
      "milestone": false,
      "dateNote": "采用 I/O 首日公布的 2018-05-08 日期，结合 Google 官方回顾和当日现场报道核验。",
      "en": {
        "summary": "Third-generation TPUs expand training scale with liquid-cooled pods.",
        "details": "TPU v3 is announced at Google I/O and later becomes accessible through Cloud TPU.",
        "dateNote": "Uses the I/O opening-day announcement on 2018-05-08, cross-checked against Google’s recap and same-day event reporting."
      }
    },
    {
      "id": "nvidia-t4",
      "date": "2018-09-12",
      "name": "NVIDIA Tesla T4",
      "company": "nvidia",
      "category": "gpu",
      "kind": "announcement",
      "summary": "Turing Tensor Core 将低精度计算带入数据中心推理。",
      "details": "T4 面向语音、图像、视频和推荐服务，是从训练 GPU 向专门推理平台扩展的代表产品。",
      "sources": [
        {
          "url": "https://nvidianews.nvidia.com/news/new-nvidia-data-center-inference-platform-to-fuel-next-wave-of-ai-powered-services",
          "title": "官方发布资料",
          "titleEn": "Official announcement"
        }
      ],
      "tags": [],
      "milestone": true,
      "dateNote": "日期为所列资料中的产品公布日，后续供应安排见详情。",
      "en": {
        "summary": "Turing Tensor Cores bring low-precision compute to data-center inference.",
        "details": "T4 targets speech, image, video, and recommendation services, representing the expansion from training GPUs to dedicated inference platforms.",
        "dateNote": "Dated to the product announcement in the cited source; availability is described separately."
      }
    },
    {
      "id": "ascend-310-910",
      "date": "2018-10-10",
      "name": "昇腾 310 / 910",
      "company": "huawei",
      "category": "accelerator",
      "kind": "announcement",
      "summary": "华为公布昇腾芯片系列与达芬奇架构，覆盖推理和训练场景。",
      "details": "此节点记录 HUAWEI CONNECT 2018 的芯片系列公告，区分面向推理的 310 与面向训练的 910。",
      "dateNote": "记录系列公布，不将当时的 910 供货计划当作已完成的产品交付。",
      "tags": [
        "AI 加速器"
      ],
      "milestone": true,
      "sources": [
        {
          "title": "官方发布资料",
          "url": "https://e.huawei.com/cn/news/ebg/201810101135"
        }
      ],
      "en": {
        "summary": "Huawei announces the Ascend chip family and Da Vinci architecture for inference and training.",
        "details": "This entry records the chip-family announcement at HUAWEI CONNECT 2018, distinguishing inference-oriented 310 from training-oriented 910.",
        "dateNote": "Records the family announcement, without treating the announced 910 delivery plan as completed availability.",
        "name": "Ascend 310 / 910"
      }
    },
    {
      "id": "habana-gaudi",
      "date": "2019-06-17",
      "name": "Habana Gaudi",
      "company": "intel",
      "category": "accelerator",
      "kind": "announcement",
      "summary": "以太网互连与专用计算架构结合，面向可扩展的神经网络训练。",
      "details": "Gaudi 由当时独立的 Habana Labs 公布，后归入 Intel 产品线。此节点不把计划中的送样视为全面供货。",
      "sources": [
        {
          "url": "https://www.prnewswire.com/news-releases/habana-labs-announces-gaudi-ai-training-processor-300869169.html",
          "title": "Habana Labs · 原始新闻稿",
          "titleEn": "Habana Labs · Original press release"
        }
      ],
      "tags": [],
      "milestone": true,
      "dateNote": "日期为所列资料中的产品公布日，后续供应安排见详情。",
      "en": {
        "summary": "An Ethernet-connected architecture targets scalable neural-network training.",
        "details": "Gaudi was announced by the then-independent Habana Labs and later joined Intel’s portfolio. Planned sampling is distinct from broad availability.",
        "dateNote": "Dated to the product announcement in the cited source; availability is described separately."
      }
    },
    {
      "id": "cerebras-wse1",
      "date": "2019-08-19",
      "name": "Cerebras WSE",
      "company": "cerebras",
      "category": "accelerator",
      "kind": "announcement",
      "summary": "首代晶圆级引擎将计算核心、存储和互连放到同一片大型芯片上。",
      "details": "WSE 采用晶圆级设计减少跨芯片通信。18 GB 为分布式片上 SRAM，并非外部显存。",
      "sources": [
        {
          "url": "https://www.cerebras.ai/press-release/cerebras-systems-unveils-the-industrys-first-trillion-transistor-chip",
          "title": "官方发布资料",
          "titleEn": "Official announcement"
        }
      ],
      "tags": [],
      "milestone": true,
      "dateNote": "日期为所列资料中的产品公布日，后续供应安排见详情。",
      "en": {
        "summary": "The first wafer-scale engine integrates compute, memory, and interconnect on one large chip.",
        "details": "The wafer-scale design reduces off-chip communication. Its 18 GB is distributed on-chip SRAM, not external GPU memory.",
        "dateNote": "Dated to the product announcement in the cited source; availability is described separately."
      },
      "hardware": {
        "variant": "Cerebras WSE · 1 wafer",
        "checkedAt": "2026-09-30",
        "facts": [
          {
            "label": "片上 SRAM",
            "labelEn": "On-chip SRAM",
            "value": "18 GB",
            "chip": true
          }
        ],
        "sources": [
          "https://www.cerebras.ai/press-release/cerebras-systems-unveils-the-industrys-first-trillion-transistor-chip"
        ],
        "note": "规格对应所注明的芯片、板卡或系统配置；来源为发布资料或有明确出处的报道。",
        "noteEn": "Specifications apply to the named chip, card, or system configuration and are drawn from the linked announcement or attributed reporting."
      }
    },
    {
      "id": "ascend-910",
      "date": "2019-08-23",
      "name": "昇腾 910",
      "company": "huawei",
      "category": "accelerator",
      "kind": "announcement",
      "summary": "昇腾 910 正式发布，为神经网络训练提供专用处理器。",
      "details": "华为在 2018 年全联接大会上首次公布昇腾系列，2019 年 8 月 23 日正式发布昇腾 910。",
      "sources": [
        {
          "url": "https://spanish.xinhuanet.com/2019-08/23/c_138332419.htm",
          "title": "新华社 · 发布现场报道",
          "titleEn": "Xinhua · Launch reporting",
          "type": "reporting"
        }
      ],
      "tags": [],
      "milestone": true,
      "dateNote": "日期依据新华社 2019-08-23 当日报道，报道明确该产品于当天发布。",
      "en": {
        "summary": "Ascend 910 launches as a dedicated processor for neural-network training.",
        "details": "Huawei introduced the Ascend family at HUAWEI CONNECT in 2018 and launched Ascend 910 on August 23, 2019.",
        "dateNote": "Xinhua’s report dated 2019-08-23 explicitly states that the product launched that day.",
        "name": "Ascend 910"
      }
    },
    {
      "id": "aws-inferentia",
      "date": "2019-12-03",
      "name": "AWS Inferentia · Inf1",
      "company": "amazon",
      "category": "accelerator",
      "kind": "availability",
      "summary": "首代 Inferentia 通过 EC2 Inf1 提供机器学习推理服务。",
      "details": "Inf1 实例包含多种芯片数量配置，标志着 AWS 自研推理芯片进入公开云服务。",
      "sources": [
        {
          "url": "https://aws.amazon.com/about-aws/whats-new/2019/12/introducing-amazon-ec2-inf1-instances-high-performance-and-the-lowest-cost-machine-learning-inference-in-the-cloud/",
          "title": "官方发布资料",
          "titleEn": "Official announcement"
        }
      ],
      "tags": [],
      "milestone": true,
      "dateNote": "日期为 EC2 Inf1 正式可用日，不是 Inferentia 芯片首次公布日。",
      "en": {
        "summary": "First-generation Inferentia becomes available for machine-learning inference through EC2 Inf1.",
        "details": "Inf1 offers configurations with different chip counts, bringing AWS-designed inference silicon to a public cloud service.",
        "dateNote": "Dated to EC2 Inf1 general availability, not the initial Inferentia chip announcement."
      }
    },
    {
      "id": "nvidia-a100",
      "date": "2020-05-14",
      "name": "NVIDIA A100",
      "company": "nvidia",
      "category": "gpu",
      "kind": "availability",
      "summary": "Ampere 将训练与推理统一到同一平台，并引入多实例 GPU。",
      "details": "MIG 可将单颗 A100 划分为独立实例。规格对应首发 40 GB SXM 型号，后续 80 GB 版本另有配置。",
      "dateNote": "日期为该产品或云服务的正式供应公告日。",
      "tags": [
        "GPU"
      ],
      "milestone": true,
      "sources": [
        {
          "title": "官方发布资料",
          "url": "https://nvidianews.nvidia.com/news/nvidias-new-ampere-data-center-gpu-in-full-production"
        }
      ],
      "en": {
        "summary": "Ampere unifies training and inference and introduces Multi-Instance GPU.",
        "details": "MIG partitions one A100 into isolated instances. Specifications describe the original 40 GB SXM configuration, rather than the later 80 GB version.",
        "dateNote": "Dated to the official availability announcement for this product or cloud service."
      },
      "hardware": {
        "variant": "A100 SXM · 40 GB · 1 GPU",
        "checkedAt": "2026-10-01",
        "facts": [
          {
            "label": "显存",
            "labelEn": "Memory",
            "value": "40 GB HBM2",
            "chip": true
          },
          {
            "label": "带宽",
            "labelEn": "Bandwidth",
            "value": "1,555 GB/s",
            "chip": true
          },
          {
            "label": "功耗上限",
            "labelEn": "Max power",
            "value": "400 W",
            "chip": true
          },
          {
            "label": "架构",
            "labelEn": "Architecture",
            "value": "Ampere",
            "chip": false
          },
          {
            "label": "BF16·稠密",
            "labelEn": "BF16 · Dense",
            "value": "312 TFLOPS",
            "chip": true,
            "metric": "compute",
            "precision": "BF16",
            "sparsity": "dense",
            "scope": "accelerator",
            "estimate": false
          }
        ],
        "sources": [
          "https://developer.nvidia.com/blog/nvidia-ampere-architecture-in-depth/"
        ],
        "note": "算力为所列配置的理论峰值，非模型训练或推理的实测吞吐。稠密与稀疏算力分别标注，显存带宽不等同于芯片互联带宽；功耗为上限或板卡规格。",
        "noteEn": "Compute is the theoretical peak for the named configuration, not measured model throughput. Dense and sparse values are labeled separately. Memory bandwidth is distinct from chip interconnect bandwidth; power is the stated maximum or board rating."
      }
    },
    {
      "id": "graphcore-gc200",
      "date": "2020-07-15",
      "name": "Graphcore GC200 / IPU-M2000",
      "company": "graphcore",
      "category": "accelerator",
      "kind": "announcement",
      "summary": "第二代 IPU 以分布式片上存储与并行执行支持机器学习。",
      "details": "GC200 是计算芯片；IPU-M2000 是集成四颗 GC200 的系统。英国 ExCALIBUR 项目使用 IPU-M2000 测试高性能计算与科学计算应用。",
      "sources": [
        {
          "url": "https://www.graphcore.ai/posts/introducing-second-generation-ipu-systems-for-ai-at-scale",
          "title": "官方发布资料",
          "titleEn": "Official announcement"
        },
        {
          "title": "ExCALIBUR · IPU-M2000 测试平台",
          "titleEn": "ExCALIBUR · IPU-M2000 testbed",
          "url": "https://excalibur.ac.uk/wp-content/uploads/2023/12/ExCALIBUR-HES-brochure.pdf#page=9"
        }
      ],
      "tags": [],
      "milestone": false,
      "dateNote": "日期为所列资料中的产品公布日，后续供应安排见详情。",
      "en": {
        "summary": "Second-generation IPUs use distributed on-chip memory and parallel execution for machine learning.",
        "details": "Each IPU-M2000 system contains four GC200 chips. The UK ExCALIBUR programme evaluated the system for high-performance and scientific computing.",
        "dateNote": "Dated to the product announcement in the cited source; availability is described separately."
      }
    },
    {
      "id": "rtx-3090",
      "date": "2020-09-01",
      "name": "GeForce RTX 3090",
      "company": "nvidia",
      "category": "edge",
      "kind": "announcement",
      "summary": "24 GB 显存与 Ampere Tensor Core 为本地模型实验提供更大空间。",
      "details": "RTX 3090 是消费级显卡节点。发布价格为美国市场起价，不代表后续零售成交价。",
      "dateNote": "日期为官方公布日；后续供货安排见原始公告。",
      "tags": [
        "本地与边缘"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "官方发布资料",
          "url": "https://nvidianews.nvidia.com/news/nvidia-delivers-greatest-ever-generational-leap-in-performance-with-geforce-rtx-30-series-gpus"
        }
      ],
      "en": {
        "summary": "24 GB of memory and Ampere Tensor Cores expand capacity for local model experiments.",
        "details": "RTX 3090 is a consumer GPU entry. The launch price is the US starting price, not a later retail quote.",
        "dateNote": "Dated to the official announcement; availability is described in the original source."
      },
      "hardware": {
        "variant": "GeForce RTX 3090",
        "checkedAt": "2026-09-30",
        "facts": [
          {
            "label": "显存",
            "labelEn": "Memory",
            "value": "24 GB GDDR6X",
            "chip": true
          },
          {
            "label": "发布起价",
            "labelEn": "Launch price",
            "value": "US$1,499",
            "chip": true
          },
          {
            "label": "架构",
            "labelEn": "Architecture",
            "value": "Ampere",
            "chip": false
          }
        ],
        "sources": [
          "https://nvidianews.nvidia.com/news/nvidia-delivers-greatest-ever-generational-leap-in-performance-with-geforce-rtx-30-series-gpus"
        ],
        "note": "规格对应上述型号，以所列原始资料为准；其他封装与整机配置可能不同。",
        "noteEn": "Specifications apply to the named configuration in the cited source. Other form factors and complete systems may differ."
      }
    },
    {
      "id": "apple-m1",
      "date": "2020-11-10",
      "name": "Apple M1",
      "company": "apple",
      "category": "edge",
      "kind": "announcement",
      "summary": "统一内存架构与神经引擎进入 Mac，为本地机器学习提供新的计算平台。",
      "details": "M1 将 CPU、GPU 和 16 核神经引擎整合为 SoC。统一内存由系统组件共享。",
      "dateNote": "日期为官方公布日；后续供货安排见原始公告。",
      "tags": [
        "本地与边缘"
      ],
      "milestone": true,
      "sources": [
        {
          "title": "官方发布资料",
          "url": "https://www.apple.com/newsroom/2020/11/apple-unleashes-m1/"
        }
      ],
      "en": {
        "summary": "Unified memory and the Neural Engine come to the Mac as a platform for local machine learning.",
        "details": "M1 integrates the CPU, GPU, and a 16-core Neural Engine into one SoC with shared unified memory.",
        "dateNote": "Dated to the official announcement; availability is described in the original source."
      },
      "hardware": {
        "variant": "Apple M1",
        "checkedAt": "2026-09-30",
        "facts": [
          {
            "label": "神经引擎",
            "labelEn": "Neural Engine",
            "value": "16 核",
            "chip": true,
            "valueEn": "16 cores"
          }
        ],
        "sources": [
          "https://www.apple.com/newsroom/2020/11/apple-unleashes-m1/"
        ],
        "note": "规格对应上述型号，以所列原始资料为准；其他封装与整机配置可能不同。",
        "noteEn": "Specifications apply to the named configuration in the cited source. Other form factors and complete systems may differ."
      }
    },
    {
      "id": "instinct-mi100",
      "date": "2020-11-16",
      "name": "AMD Instinct MI100",
      "company": "amd",
      "category": "gpu",
      "kind": "announcement",
      "summary": "首代 CDNA 架构面向计算，结合 ROCm 支持 AI 与高性能计算。",
      "details": "MI100 将计算加速产品与图形产品路线分开，提供 32 GB HBM2 显存。",
      "dateNote": "日期为官方公布日；后续供货安排见原始公告。",
      "tags": [
        "GPU"
      ],
      "milestone": true,
      "sources": [
        {
          "title": "官方发布资料",
          "url": "https://ir.amd.com/news-events/press-releases/detail/981/amd-announces-worlds-fastest-hpc-accelerator-for-scientific-research"
        }
      ],
      "en": {
        "summary": "The first CDNA architecture targets compute with ROCm support for AI and HPC.",
        "details": "MI100 establishes a compute-focused architecture distinct from the graphics line, with 32 GB of HBM2.",
        "dateNote": "Dated to the official announcement; availability is described in the original source."
      },
      "hardware": {
        "variant": "AMD Instinct MI100",
        "checkedAt": "2026-09-30",
        "facts": [
          {
            "label": "显存",
            "labelEn": "Memory",
            "value": "32 GB HBM2",
            "chip": true
          },
          {
            "label": "架构",
            "labelEn": "Architecture",
            "value": "CDNA",
            "chip": false
          }
        ],
        "sources": [
          "https://ir.amd.com/news-events/press-releases/detail/981/amd-announces-worlds-fastest-hpc-accelerator-for-scientific-research"
        ],
        "note": "规格对应上述型号，以所列原始资料为准；其他封装与整机配置可能不同。",
        "noteEn": "Specifications apply to the named configuration in the cited source. Other form factors and complete systems may differ."
      }
    },
    {
      "id": "cerebras-wse2",
      "date": "2021-04-20",
      "name": "Cerebras WSE-2 / CS-2",
      "company": "cerebras",
      "category": "accelerator",
      "kind": "announcement",
      "summary": "第二代晶圆级引擎采用 7 nm 工艺，扩展计算阵列与片上存储。",
      "details": "WSE-2 为 CS-2 系统提供计算核心；40 GB 指片上 SRAM。",
      "sources": [
        {
          "url": "https://www.cerebras.ai/press-release/cerebras-systems-smashes-the-2-5-trillion-transistor-mark-with-new-second-generation-wafer-scale-engine",
          "title": "官方发布资料",
          "titleEn": "Official announcement"
        },
        {
          "url": "https://www.hpcwire.com/2021/04/20/cerebras-doubles-ai-performance-with-second-gen-7nm-wafer-scale-engine/",
          "title": "HPCwire · 当日发布报道",
          "titleEn": "HPCwire · Same-day launch reporting",
          "type": "reporting"
        }
      ],
      "tags": [],
      "milestone": false,
      "dateNote": "采用原始新闻稿分发与同期发布报道一致的 2021-04-20 日期；Cerebras 迁移后的页面页头标为 4 月 12 日。",
      "en": {
        "summary": "The second wafer-scale engine uses a 7 nm process to expand compute and on-chip memory.",
        "details": "WSE-2 powers the CS-2 system; the 40 GB capacity refers to on-chip SRAM.",
        "dateNote": "Uses 2021-04-20, matching the original press-release distribution and contemporary launch reporting; the migrated Cerebras page header instead shows April 12."
      },
      "hardware": {
        "variant": "Cerebras WSE-2 · 1 wafer",
        "checkedAt": "2026-09-30",
        "facts": [
          {
            "label": "片上 SRAM",
            "labelEn": "On-chip SRAM",
            "value": "40 GB",
            "chip": true
          }
        ],
        "sources": [
          "https://www.cerebras.ai/press-release/cerebras-systems-smashes-the-2-5-trillion-transistor-mark-with-new-second-generation-wafer-scale-engine"
        ],
        "note": "规格对应所注明的芯片、板卡或系统配置；来源为发布资料或有明确出处的报道。",
        "noteEn": "Specifications apply to the named chip, card, or system configuration and are drawn from the linked announcement or attributed reporting."
      }
    },
    {
      "id": "tpu-v4",
      "date": "2021-05-18",
      "name": "Google TPU v4",
      "company": "google",
      "category": "accelerator",
      "kind": "announcement",
      "summary": "第四代 TPU 以更大规模的 Pod 支持模型训练。",
      "details": "Google I/O 公布 TPU v4；此处记录硬件代际公布，不是 Cloud TPU v4 后续全面开放的日期。",
      "sources": [
        {
          "url": "https://blog.google/intl/es-419/noticias-de-la-empresa/de-google/google-io-2021-ayudar-en-los-momentos/",
          "title": "Google · I/O 2021 主题演讲",
          "titleEn": "Google · I/O 2021 keynote"
        }
      ],
      "tags": [],
      "milestone": false,
      "dateNote": "日期为所列资料中的产品公布日，后续供应安排见详情。",
      "en": {
        "summary": "Fourth-generation TPUs expand pod-scale model training.",
        "details": "Google announces TPU v4 at I/O. This dates the hardware generation rather than later general availability of Cloud TPU v4.",
        "dateNote": "Dated to the product announcement in the cited source; availability is described separately."
      }
    },
    {
      "id": "instinct-mi250x",
      "date": "2021-11-08",
      "name": "AMD Instinct MI250X",
      "company": "amd",
      "category": "gpu",
      "kind": "announcement",
      "summary": "CDNA 2 采用多芯片设计，扩展训练和科学计算的内存容量。",
      "details": "MI250X 的 128 GB HBM2e 属于完整加速器模块；软件中的设备划分需结合其双计算芯片结构理解。",
      "dateNote": "日期为官方公布日；后续供货安排见原始公告。",
      "tags": [
        "GPU"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "官方发布资料",
          "url": "https://ir.amd.com/news-events/press-releases/detail/1031/amd-unveils-workload-tailored-innovations-and-products-at-the-accelerated-data-center-premiere"
        }
      ],
      "en": {
        "summary": "CDNA 2 uses a multi-die design to expand memory capacity for training and scientific computing.",
        "details": "The 128 GB HBM2e capacity belongs to the complete accelerator module; software device partitioning reflects its two compute dies.",
        "dateNote": "Dated to the official announcement; availability is described in the original source."
      },
      "hardware": {
        "variant": "AMD Instinct MI250X",
        "checkedAt": "2026-09-30",
        "facts": [
          {
            "label": "显存",
            "labelEn": "Memory",
            "value": "128 GB HBM2e",
            "chip": true
          },
          {
            "label": "架构",
            "labelEn": "Architecture",
            "value": "CDNA 2",
            "chip": false
          }
        ],
        "sources": [
          "https://ir.amd.com/news-events/press-releases/detail/1031/amd-unveils-workload-tailored-innovations-and-products-at-the-accelerated-data-center-premiere"
        ],
        "note": "规格对应上述型号，以所列原始资料为准；其他封装与整机配置可能不同。",
        "noteEn": "Specifications apply to the named configuration in the cited source. Other form factors and complete systems may differ."
      }
    },
    {
      "id": "graphcore-bow",
      "date": "2022-03-03",
      "name": "Graphcore Bow IPU / Bow-2000",
      "company": "graphcore",
      "category": "accelerator",
      "kind": "availability",
      "summary": "通过三维晶圆键合改善供电，延续 IPU 的分布式计算与片上存储架构。",
      "details": "Bow 将计算晶圆与供电晶圆键合，并非堆叠两颗计算芯片。Bow-2000 系统集成四颗 Bow IPU；下列规格对应单颗 IPU。Argonne 的 ALCF AI Testbed 实际部署了 Bow Pod64，公开培训覆盖图神经网络和大模型运行。",
      "dateNote": "采用产品发布公告的 2022-03-03；官方当日表示 Bow Pod 系统已开始供货。Argonne 的使用记录属于后续应用，不改变发布日期。",
      "tags": [],
      "milestone": false,
      "sources": [
        {
          "title": "Graphcore · 产品发布",
          "titleEn": "Graphcore · Product announcement",
          "url": "https://www.graphcore.ai/posts/the-wow-factor-graphcore-systems-get-huge-power-and-efficiency-boost"
        },
        {
          "title": "Argonne · Bow Pod64 实际使用",
          "titleEn": "Argonne · Bow Pod64 in use",
          "url": "https://www.alcf.anl.gov/graphcore-ai-workshop-2023"
        }
      ],
      "en": {
        "summary": "A wafer-on-wafer power-delivery design advances Graphcore’s distributed IPU architecture.",
        "details": "Bow bonds a compute wafer to a power-delivery wafer, rather than stacking two compute processors. Bow-2000 combines four Bow IPUs; the specifications below apply to one IPU. Argonne’s ALCF AI Testbed deployed Bow Pod64 and offered hands-on training for graph neural networks and language models.",
        "dateNote": "Uses the March 3, 2022 launch announcement, which states that Bow Pod systems were already shipping. Later Argonne adoption does not change the release date."
      },
      "hardware": {
        "variant": "Bow IPU · 1 processor",
        "checkedAt": "2026-10-01",
        "facts": [
          {
            "label": "片上存储",
            "labelEn": "On-chip memory",
            "value": "900 MB",
            "chip": true
          },
          {
            "label": "FP16.16",
            "labelEn": "FP16.16",
            "value": "350 TFLOPS",
            "chip": true,
            "metric": "compute",
            "precision": "FP16.16",
            "sparsity": "not-stated",
            "scope": "chip",
            "estimate": false
          }
        ],
        "sources": [
          "https://www.graphcore.ai/posts/the-wow-factor-graphcore-systems-get-huge-power-and-efficiency-boost",
          "https://docs.graphcore.ai/projects/graphcore-glossary/en/latest/#bow-ipu"
        ],
        "note": "规格为单颗 Bow IPU 的片上存储及 FP16.16 理论峰值；不与四芯片 Bow-2000 或 64 芯片 Bow Pod64 的聚合数值混用。来源未给出稀疏倍数，不据此换算其他精度或实际模型吞吐。",
        "noteEn": "Memory and FP16.16 theoretical peak apply to one Bow IPU, not the four-chip Bow-2000 or 64-chip Bow Pod64. No sparsity multiplier is assumed, and the figure is not converted into other precisions or measured model throughput."
      }
    },
    {
      "id": "nvidia-h100",
      "date": "2022-03-22",
      "name": "NVIDIA H100",
      "company": "nvidia",
      "category": "gpu",
      "kind": "announcement",
      "summary": "Hopper 引入 Transformer Engine 与 FP8，加速大模型训练和推理。",
      "details": "Transformer Engine 结合硬件与软件，在 FP8 和 16 位计算之间选择并处理数值缩放，以加速 Transformer 训练与推理。Meta 后来使用 H100 集群训练 Llama 3 405B。H100 的 SXM 与 PCIe 型号规格不同，此处保留发布时披露的 SXM 配置。",
      "dateNote": "日期为官方公布日；后续供货安排见原始公告。",
      "tags": [
        "GPU"
      ],
      "milestone": true,
      "sources": [
        {
          "title": "官方发布资料",
          "url": "https://nvidianews.nvidia.com/news/nvidia-announces-hopper-architecture-the-next-generation-of-accelerated-computing"
        },
        {
          "title": "NVIDIA · Hopper 架构详解",
          "titleEn": "NVIDIA · Hopper architecture in depth",
          "url": "https://developer.nvidia.com/blog/nvidia-hopper-architecture-in-depth/"
        },
        {
          "title": "后续应用 · Llama 3 训练论文",
          "titleEn": "Subsequent use · Llama 3 training paper",
          "url": "https://arxiv.org/abs/2407.21783"
        }
      ],
      "en": {
        "summary": "Hopper introduces the Transformer Engine and FP8 for large-model training and inference.",
        "details": "The Transformer Engine combines hardware and software to choose between FP8 and 16-bit computation and manage numerical scaling for Transformer training and inference. Meta later used H100 clusters to train Llama 3 405B. SXM and PCIe variants differ; this record retains the SXM specifications disclosed at announcement.",
        "dateNote": "Dated to the official announcement; availability is described in the original source."
      },
      "hardware": {
        "variant": "H100 SXM · 1 GPU · 2022 preliminary",
        "checkedAt": "2026-10-01",
        "facts": [
          {
            "label": "显存",
            "labelEn": "Memory",
            "value": "80 GB HBM3",
            "chip": true
          },
          {
            "label": "带宽",
            "labelEn": "Bandwidth",
            "value": "3 TB/s",
            "chip": true
          },
          {
            "label": "功耗上限",
            "labelEn": "Max power",
            "value": "700 W",
            "chip": true
          },
          {
            "label": "架构",
            "labelEn": "Architecture",
            "value": "Hopper",
            "chip": false
          },
          {
            "label": "BF16·稠密",
            "labelEn": "BF16 · Dense",
            "value": "1,000 TFLOPS（预估）",
            "chip": true,
            "metric": "compute",
            "precision": "BF16",
            "sparsity": "dense",
            "scope": "accelerator",
            "estimate": true,
            "valueEn": "1,000 TFLOPS (preliminary)"
          }
        ],
        "sources": [
          "https://developer.nvidia.com/blog/nvidia-hopper-architecture-in-depth/"
        ],
        "note": "保留 2022 年发布时的预先规格：BF16 稠密 1,000 TFLOPS、带宽 3 TB/s；不与后续量产修订或 PCIe 型号混用。 算力为所列配置的理论峰值，非模型训练或推理的实测吞吐。稠密与稀疏算力分别标注，显存带宽不等同于芯片互联带宽；功耗为上限或板卡规格。",
        "noteEn": "Retains the 2022 preliminary specifications: 1,000 dense BF16 TFLOPS and 3 TB/s memory bandwidth, separate from later shipping revisions and PCIe models. Compute is the theoretical peak for the named configuration, not measured model throughput. Dense and sparse values are labeled separately. Memory bandwidth is distinct from chip interconnect bandwidth; power is the stated maximum or board rating."
      }
    },
    {
      "id": "intel-gaudi2",
      "date": "2022-05-10",
      "name": "Intel Habana Gaudi 2",
      "company": "intel",
      "category": "accelerator",
      "kind": "announcement",
      "summary": "Gaudi 第二代转向 7 nm 工艺，继续采用以太网扩展训练系统。",
      "details": "Intel Vision 2022 公布 Gaudi 2，承接首代 Gaudi 与后续 Gaudi 3 的主要代际变化。",
      "sources": [
        {
          "url": "https://download.intel.com/newsroom/2022/corporate/vision/Habana-Gaudi2-Launch-Fact-Sheet.pdf",
          "title": "Intel · 发布说明",
          "titleEn": "Intel · Launch fact sheet"
        }
      ],
      "tags": [],
      "milestone": false,
      "dateNote": "日期为所列资料中的产品公布日，后续供应安排见详情。",
      "en": {
        "summary": "The second Gaudi generation moves to 7 nm while retaining Ethernet-based training scale-out.",
        "details": "Gaudi 2 is introduced at Intel Vision 2022, bridging the first Gaudi generation and Gaudi 3.",
        "dateNote": "Dated to the product announcement in the cited source; availability is described separately."
      }
    },
    {
      "id": "rtx-4090",
      "date": "2022-09-20",
      "name": "GeForce RTX 4090",
      "company": "nvidia",
      "category": "edge",
      "kind": "announcement",
      "summary": "Ada 架构与 24 GB 显存支持本地推理、生成式图像和模型开发。",
      "details": "此节点记录显卡公布，官方公告给出的发售日为 2022-10-12。",
      "dateNote": "日期为官方公布日；后续供货安排见原始公告。",
      "tags": [
        "本地与边缘"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "官方发布资料",
          "url": "https://nvidianews.nvidia.com/news/nvidia-delivers-quantum-leap-in-performance-introduces-new-era-of-neural-rendering-with-geforce-rtx-40-series"
        }
      ],
      "en": {
        "summary": "Ada and 24 GB of memory support local inference, image generation, and model development.",
        "details": "This entry records the announcement; the stated retail availability date was 2022-10-12.",
        "dateNote": "Dated to the official announcement; availability is described in the original source."
      },
      "hardware": {
        "variant": "GeForce RTX 4090",
        "checkedAt": "2026-09-30",
        "facts": [
          {
            "label": "显存",
            "labelEn": "Memory",
            "value": "24 GB GDDR6X",
            "chip": true
          },
          {
            "label": "发布起价",
            "labelEn": "Launch price",
            "value": "US$1,599",
            "chip": true
          },
          {
            "label": "架构",
            "labelEn": "Architecture",
            "value": "Ada Lovelace",
            "chip": false
          }
        ],
        "sources": [
          "https://nvidianews.nvidia.com/news/nvidia-delivers-quantum-leap-in-performance-introduces-new-era-of-neural-rendering-with-geforce-rtx-40-series"
        ],
        "note": "规格对应上述型号，以所列原始资料为准；其他封装与整机配置可能不同。",
        "noteEn": "Specifications apply to the named configuration in the cited source. Other form factors and complete systems may differ."
      }
    },
    {
      "id": "aws-trainium",
      "date": "2022-10-10",
      "name": "AWS Trainium · Trn1",
      "company": "amazon",
      "category": "accelerator",
      "kind": "availability",
      "summary": "首代 Trainium 通过 EC2 Trn1 正式提供训练算力。",
      "details": "记录 Trn1 云实例正式上线，模型通过 AWS Neuron 软件栈编译和运行。",
      "dateNote": "日期为该产品或云服务的正式供应公告日。",
      "tags": [
        "AI 加速器"
      ],
      "milestone": true,
      "sources": [
        {
          "title": "官方发布资料",
          "url": "https://aws.amazon.com/blogs/aws/amazon-ec2-trn1-instances-for-high-performance-model-training-are-now-available/"
        }
      ],
      "en": {
        "summary": "First-generation Trainium becomes generally available through EC2 Trn1 for model training.",
        "details": "Records general availability of Trn1 cloud instances, with models compiled and run through the AWS Neuron stack.",
        "dateNote": "Dated to the official availability announcement for this product or cloud service."
      },
      "hardware": {
        "variant": "Trainium · 1 chip",
        "checkedAt": "2026-10-01",
        "facts": [
          {
            "label": "BF16·稠密",
            "labelEn": "BF16 · Dense",
            "value": "191 TFLOPS",
            "chip": true,
            "metric": "compute",
            "precision": "BF16",
            "sparsity": "dense",
            "scope": "chip",
            "estimate": false
          },
          {
            "label": "显存",
            "labelEn": "Memory",
            "value": "32 GiB HBM",
            "chip": true
          },
          {
            "label": "带宽",
            "labelEn": "Bandwidth",
            "value": "0.8 TB/s",
            "chip": true
          }
        ],
        "sources": [
          "https://awsdocs-neuron.readthedocs-hosted.com/en/v2.25.0/general/arch/neuron-hardware/trainium2.html"
        ],
        "note": "采用 Neuron 架构文档中 Trainium 一代的对照规格，非 Trn1 实例总量。 算力为所列配置的理论峰值，非模型训练或推理的实测吞吐。稠密与稀疏算力分别标注，显存带宽不等同于芯片互联带宽；功耗为上限或板卡规格。",
        "noteEn": "Uses the first-generation Trainium column in Neuron documentation, not a complete Trn1 instance. Compute is the theoretical peak for the named configuration, not measured model throughput. Dense and sparse values are labeled separately. Memory bandwidth is distinct from chip interconnect bandwidth; power is the stated maximum or board rating."
      }
    },
    {
      "id": "nvidia-l4",
      "date": "2023-03-21",
      "name": "NVIDIA L4",
      "company": "nvidia",
      "category": "gpu",
      "kind": "announcement",
      "summary": "低功耗 Ada GPU 承接 T4，支持生成式 AI 与视频推理。",
      "details": "L4 采用单槽 PCIe 形态，24 GB 显存与 72 W 功耗对应单卡配置。",
      "sources": [
        {
          "url": "https://developer.nvidia.com/blog/supercharging-ai-video-and-ai-inference-performance-with-nvidia-l4-gpus/",
          "title": "官方发布资料",
          "titleEn": "Official announcement"
        }
      ],
      "tags": [],
      "milestone": false,
      "dateNote": "日期为所列资料中的产品公布日，后续供应安排见详情。",
      "en": {
        "summary": "A low-power Ada GPU succeeds T4 for generative AI and video inference.",
        "details": "L4 uses a single-slot PCIe form factor; 24 GB of memory and 72 W apply to one card.",
        "dateNote": "Dated to the product announcement in the cited source; availability is described separately."
      },
      "hardware": {
        "variant": "NVIDIA L4 · 1 PCIe GPU",
        "checkedAt": "2026-10-01",
        "facts": [
          {
            "label": "显存",
            "labelEn": "Memory",
            "value": "24 GB GDDR6",
            "chip": true
          },
          {
            "label": "功耗",
            "labelEn": "Power",
            "value": "72 W",
            "chip": true
          },
          {
            "label": "BF16·稀疏",
            "labelEn": "BF16 · Sparse",
            "value": "242 TFLOPS",
            "chip": true,
            "metric": "compute",
            "precision": "BF16",
            "sparsity": "sparse",
            "scope": "accelerator",
            "estimate": false
          },
          {
            "label": "带宽",
            "labelEn": "Bandwidth",
            "value": "300 GB/s",
            "chip": true
          }
        ],
        "sources": [
          "https://developer.nvidia.com/blog/supercharging-ai-video-and-ai-inference-performance-with-nvidia-l4-gpus/",
          "https://www.nvidia.com/en-us/data-center/l4/"
        ],
        "note": "算力为所列配置的理论峰值，非模型训练或推理的实测吞吐。稠密与稀疏算力分别标注，显存带宽不等同于芯片互联带宽；功耗为上限或板卡规格。",
        "noteEn": "Compute is the theoretical peak for the named configuration, not measured model throughput. Dense and sparse values are labeled separately. Memory bandwidth is distinct from chip interconnect bandwidth; power is the stated maximum or board rating."
      }
    },
    {
      "id": "aws-inferentia2",
      "date": "2023-04-13",
      "name": "AWS Inferentia2 · Inf2",
      "company": "amazon",
      "category": "accelerator",
      "kind": "availability",
      "summary": "第二代推理芯片通过 EC2 Inf2 支持生成式 AI 部署。",
      "details": "Inf2 的正式供应扩展了 AWS 专用推理硬件，面向语言模型等深度学习任务。",
      "dateNote": "日期为该产品或云服务的正式供应公告日。",
      "tags": [
        "AI 加速器"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "官方发布资料",
          "url": "https://aws.amazon.com/blogs/aws/amazon-ec2-inf2-instances-for-low-cost-high-performance-generative-ai-inference-are-now-generally-available/"
        }
      ],
      "en": {
        "summary": "Second-generation inference chips power EC2 Inf2 for generative-AI deployment.",
        "details": "General availability of Inf2 expands AWS custom inference hardware for language models and other deep-learning workloads.",
        "dateNote": "Dated to the official availability announcement for this product or cloud service."
      }
    },
    {
      "id": "ascend-910b",
      "date": "2023-08-15",
      "name": "昇腾 910B",
      "company": "huawei",
      "category": "accelerator",
      "kind": "deployment",
      "summary": "用于讯飞与华为联合推出的星火一体机，支持企业部署专属大模型。",
      "details": "2023 年 8 月 15 日，科大讯飞与华为公开推出星火一体机。路透社随后确认该硬件采用昇腾 910B，并记录了同年 8 月的技术文档与客户采购；截至其 11 月报道时，华为尚未正式宣布这款芯片。",
      "sources": [
        {
          "url": "https://www.nbd.com.cn/articles/2023-08-15/2961074.html",
          "title": "每日经济新闻 · 星火一体机发布",
          "titleEn": "National Business Daily · Spark all-in-one launch",
          "type": "reporting"
        },
        {
          "url": "https://theprint.in/tech/factbox-how-huawei-plans-to-rival-nvidia-in-the-ai-chip-business/1835738/",
          "title": "路透社 · ThePrint 授权转载",
          "titleEn": "Reuters · Syndicated by ThePrint",
          "type": "reporting"
        }
      ],
      "tags": [],
      "milestone": false,
      "dateNote": "日期对应搭载 910B 的星火一体机公开发布，记录客户商用产品节点；不代表芯片首次公布或首次出货。",
      "en": {
        "summary": "Powers the Spark all-in-one system introduced by iFLYTEK and Huawei for enterprise LLM deployment.",
        "details": "iFLYTEK and Huawei introduced the Spark all-in-one system on August 15, 2023. Reuters subsequently identified Ascend 910B as its processor and documented technical guides and customer orders from that August. Huawei had not formally announced the chip by the time of the November report.",
        "dateNote": "Dates the public introduction of the 910B-powered Spark all-in-one system as a customer product event, rather than the chip’s first announcement or shipment.",
        "name": "Ascend 910B"
      }
    },
    {
      "id": "tpu-v5e",
      "date": "2023-08-29",
      "name": "Google TPU v5e",
      "company": "google",
      "category": "accelerator",
      "kind": "announcement",
      "summary": "第五代 TPU 的经济型路线同时支持训练和推理。",
      "details": "v5e 于 2023 年 8 月进入预览，11 月正式可用。v5p 侧重大规模训练。",
      "sources": [
        {
          "url": "https://cloud.google.com/blog/products/compute/announcing-cloud-tpu-v5e-and-a3-gpus-in-ga",
          "title": "官方发布资料",
          "titleEn": "Official announcement"
        },
        {
          "url": "https://cloud.google.com/blog/products/compute/announcing-cloud-tpu-v5e-in-ga",
          "title": "Google Cloud · 正式可用公告",
          "titleEn": "Google Cloud · General availability"
        }
      ],
      "tags": [],
      "milestone": false,
      "dateNote": "日期为所列资料中的产品公布日，后续供应安排见详情。",
      "en": {
        "summary": "The cost-focused fifth-generation TPU supports both training and inference.",
        "details": "Google introduced v5e in preview in August 2023 and made it generally available in November. The v5p targets large-scale training.",
        "dateNote": "Dated to the product announcement in the cited source; availability is described separately."
      }
    },
    {
      "id": "nvidia-h200",
      "date": "2023-11-13",
      "name": "NVIDIA H200",
      "company": "nvidia",
      "category": "gpu",
      "kind": "announcement",
      "summary": "Hopper 平台升级到 HBM3e，增加大模型推理所需的显存与带宽。",
      "details": "H200 提供 141 GB 显存。原公告将系统供货安排在 2024 年第二季度。",
      "dateNote": "日期为官方公布日；后续供货安排见原始公告。",
      "tags": [
        "GPU"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "官方发布资料",
          "url": "https://nvidianews.nvidia.com/news/nvidia-supercharges-hopper-the-worlds-leading-ai-computing-platform"
        }
      ],
      "en": {
        "summary": "Hopper gains HBM3e to increase memory capacity and bandwidth for large-model inference.",
        "details": "H200 provides 141 GB of memory. The original announcement schedules system availability for the second quarter of 2024.",
        "dateNote": "Dated to the official announcement; availability is described in the original source."
      },
      "hardware": {
        "variant": "H200 SXM · 1 GPU · 初步规格",
        "variantEn": "H200 SXM · 1 GPU · Preliminary",
        "checkedAt": "2026-10-01",
        "facts": [
          {
            "label": "显存",
            "labelEn": "Memory",
            "value": "141 GB HBM3e",
            "chip": true
          },
          {
            "label": "带宽",
            "labelEn": "Bandwidth",
            "value": "4.8 TB/s",
            "chip": true
          },
          {
            "label": "架构",
            "labelEn": "Architecture",
            "value": "Hopper",
            "chip": false
          },
          {
            "label": "BF16·稀疏",
            "labelEn": "BF16 · Sparse",
            "value": "1,979 TFLOPS（预估）",
            "valueEn": "1,979 TFLOPS (preliminary)",
            "chip": true,
            "metric": "compute",
            "precision": "BF16",
            "sparsity": "sparse",
            "scope": "accelerator",
            "estimate": true
          },
          {
            "label": "功耗上限",
            "labelEn": "Max power",
            "value": "700 W",
            "chip": true
          }
        ],
        "sources": [
          "https://nvidianews.nvidia.com/news/nvidia-supercharges-hopper-the-worlds-leading-ai-computing-platform",
          "https://www.nvidia.com/en-us/data-center/h200/"
        ],
        "note": "NVIDIA 当前页面仍将 H200 SXM 标注为预先规格，可能调整。BF16 采用稀疏 Tensor Core 理论峰值，非稠密算力或模型实测吞吐。显存带宽不等同于芯片互联带宽；功耗为规格上限。",
        "noteEn": "NVIDIA’s current page still labels H200 SXM specifications as preliminary and subject to change. BF16 is the sparse Tensor Core theoretical peak, not dense compute or measured model throughput. Memory bandwidth is distinct from chip interconnect bandwidth; power is the stated maximum."
      }
    },
    {
      "id": "microsoft-maia-100",
      "date": "2023-11-15",
      "name": "Microsoft Azure Maia 100",
      "company": "microsoft",
      "category": "accelerator",
      "kind": "announcement",
      "summary": "微软首款自研 AI 加速器，面向 Azure 中的大模型训练与推理。",
      "details": "Maia 将芯片、服务器、以太网互连和液冷系统共同设计，并与 OpenAI 合作测试模型。此节点记录 Ignite 产品公布，当时计划于 2024 年开始部署。",
      "dateNote": "采用 Ignite 2023 的公布日期，不代表云实例已经向公众供应。",
      "tags": [
        "AI 加速器"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "Microsoft · Maia 100 与系统设计",
          "titleEn": "Microsoft · Maia 100 and system design",
          "url": "https://news.microsoft.com/source/features/ai/in-house-chips-silicon-to-service-to-meet-ai-demand/"
        }
      ],
      "en": {
        "summary": "Microsoft’s first custom AI accelerator targets large-model training and inference in Azure.",
        "details": "Maia combines chip, server, Ethernet, and liquid-cooling design, with OpenAI collaborating on model testing. This entry records the Ignite announcement, when deployment was planned for 2024.",
        "dateNote": "Dated to the Ignite 2023 announcement, not public availability of cloud instances."
      }
    },
    {
      "id": "instinct-mi300x",
      "date": "2023-12-06",
      "name": "AMD Instinct MI300X",
      "company": "amd",
      "category": "gpu",
      "kind": "availability",
      "summary": "CDNA 3 与 192 GB HBM3 扩展单加速器的大模型容量。",
      "details": "此节点记录 MI300X 正式供应。单个 OAM 模块的规格与八卡平台的聚合容量分开记录。",
      "dateNote": "日期为该产品或云服务的正式供应公告日。",
      "tags": [
        "GPU"
      ],
      "milestone": true,
      "sources": [
        {
          "title": "官方发布资料",
          "url": "https://www.amd.com/en/newsroom/press-releases/2023-12-6-amd-delivers-leadership-portfolio-of-data-center-a.html"
        }
      ],
      "en": {
        "summary": "CDNA 3 and 192 GB of HBM3 expand large-model capacity per accelerator.",
        "details": "This entry records MI300X availability. Per-OAM specifications are distinct from the aggregate capacity of an eight-accelerator platform.",
        "dateNote": "Dated to the official availability announcement for this product or cloud service."
      },
      "hardware": {
        "variant": "MI300X OAM · 1 accelerator",
        "checkedAt": "2026-10-01",
        "facts": [
          {
            "label": "显存",
            "labelEn": "Memory",
            "value": "192 GB HBM3",
            "chip": true
          },
          {
            "label": "带宽",
            "labelEn": "Bandwidth",
            "value": "5.3 TB/s",
            "chip": true
          },
          {
            "label": "架构",
            "labelEn": "Architecture",
            "value": "CDNA 3",
            "chip": false
          },
          {
            "label": "BF16·稠密",
            "labelEn": "BF16 · Dense",
            "value": "1,307.4 TFLOPS",
            "chip": true,
            "metric": "compute",
            "precision": "BF16",
            "sparsity": "dense",
            "scope": "accelerator",
            "estimate": false
          },
          {
            "label": "功耗上限",
            "labelEn": "Max board power",
            "value": "750 W",
            "chip": true
          }
        ],
        "sources": [
          "https://www.amd.com/en/newsroom/press-releases/2023-12-6-amd-delivers-leadership-portfolio-of-data-center-a.html",
          "https://www.amd.com/content/dam/amd/en/documents/instinct-tech-docs/data-sheets/amd-instinct-mi300x-data-sheet.pdf"
        ],
        "note": "算力为所列配置的理论峰值，非模型训练或推理的实测吞吐。稠密与稀疏算力分别标注，显存带宽不等同于芯片互联带宽；功耗为上限或板卡规格。",
        "noteEn": "Compute is the theoretical peak for the named configuration, not measured model throughput. Dense and sparse values are labeled separately. Memory bandwidth is distinct from chip interconnect bandwidth; power is the stated maximum or board rating."
      }
    },
    {
      "id": "tpu-v5p",
      "date": "2023-12-06",
      "name": "Google TPU v5p",
      "company": "google",
      "category": "accelerator",
      "kind": "announcement",
      "summary": "侧重大规模模型训练的第五代 TPU，与 AI Hypercomputer 同时公布。",
      "details": "v5p 面向训练吞吐与规模扩展，和 v5e 的成本侧重形成不同产品定位。",
      "sources": [
        {
          "title": "Google · Gemini 与 TPU v5p 公告",
          "titleEn": "Google · Gemini and TPU v5p announcement",
          "url": "https://blog.google/innovation-and-ai/technology/ai/google-gemini-ai/"
        },
        {
          "url": "https://cloud.google.com/blog/products/ai-machine-learning/introducing-cloud-tpu-v5p-and-ai-hypercomputer",
          "title": "官方发布资料",
          "titleEn": "Official announcement"
        }
      ],
      "tags": [],
      "milestone": false,
      "dateNote": "采用 Google 在 2023-12-06 的 Gemini 公告中公布 TPU v5p 的日期；Cloud 技术介绍页现标注 12 月 7 日。",
      "en": {
        "summary": "A fifth-generation TPU focused on large-model training is announced with AI Hypercomputer.",
        "details": "v5p emphasizes training throughput and scale, complementing the cost focus of v5e.",
        "dateNote": "Uses the TPU v5p announcement in Google’s December 6, 2023 Gemini article. The Cloud technical article is currently dated December 7."
      },
      "hardware": {
        "variant": "TPU v5p · 1 chip",
        "checkedAt": "2026-10-01",
        "facts": [
          {
            "label": "BF16 峰值",
            "labelEn": "BF16 peak",
            "value": "459 TFLOPS",
            "chip": true,
            "metric": "compute",
            "precision": "BF16",
            "sparsity": "not-stated",
            "scope": "chip",
            "estimate": false
          },
          {
            "label": "显存",
            "labelEn": "Memory",
            "value": "95 GiB HBM",
            "chip": true
          },
          {
            "label": "带宽",
            "labelEn": "Bandwidth",
            "value": "2,765 GB/s",
            "chip": true
          }
        ],
        "sources": [
          "https://docs.cloud.google.com/tpu/docs/v5p"
        ],
        "note": "采用官方每芯片 BF16 峰值，未增加稀疏计算倍数；与 Pod 总量分开。 算力为所列配置的理论峰值，非模型训练或推理的实测吞吐。稠密与稀疏算力分别标注，显存带宽不等同于芯片互联带宽；功耗为上限或板卡规格。",
        "noteEn": "Uses the official BF16 peak per chip without adding a sparsity multiplier; separate from Pod totals. Compute is the theoretical peak for the named configuration, not measured model throughput. Dense and sparse values are labeled separately. Memory bandwidth is distinct from chip interconnect bandwidth; power is the stated maximum or board rating."
      }
    },
    {
      "id": "groq-lpu-cloud",
      "date": "2024-03-01",
      "name": "Groq LPU · GroqCloud",
      "company": "groq",
      "category": "accelerator",
      "kind": "availability",
      "summary": "通过 GroqCloud 向开发者提供 LPU 推理服务，面向低延迟的大模型应用。",
      "details": "这一节点记录专用 LPU 在公开云服务中的应用。Groq 于 4 月披露，已有超过 7 万名开发者使用平台，1.9 万个新应用通过 API 运行。",
      "dateNote": "采用 GroqCloud 正式公告日；2 月已有试用开放，此日期不是 LPU 芯片首发日。",
      "tags": [
        "AI 加速器"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "Groq · GroqCloud 正式公告",
          "titleEn": "Groq · GroqCloud launch announcement",
          "url": "https://www.prnewswire.com/news-releases/groq-acquires-definitive-intelligence-to-launch-groqcloud-302077413.html"
        },
        {
          "title": "Groq · 开发者与应用数据",
          "titleEn": "Groq · Developer and application adoption",
          "url": "https://groq.com/newsroom/demand-for-real-time-ai-inference-from-groq-accelerates-week-over-week"
        }
      ],
      "en": {
        "summary": "GroqCloud gives developers access to LPU inference for low-latency language-model applications.",
        "details": "This entry records the use of dedicated LPUs in a public cloud service. In April, Groq reported more than 70,000 developers and 19,000 new applications using its API.",
        "dateNote": "Uses the formal GroqCloud announcement. Trial access began in February; this is not the first launch of the LPU chip."
      }
    },
    {
      "id": "cerebras-wse3",
      "date": "2024-03-13",
      "name": "Cerebras WSE-3 / CS-3",
      "company": "cerebras",
      "category": "accelerator",
      "kind": "announcement",
      "summary": "第三代晶圆级引擎将大量计算核心与片上存储整合到单片晶圆。",
      "details": "WSE-3 为 CS-3 系统提供计算核心。44 GB 片上 SRAM 与 GPU 的外部 HBM 属于不同存储层级。 2024 年 8 月上线的 Cerebras Inference API 明确使用 CS-3 与 WSE-3，为公开推理服务提供实际应用依据。",
      "dateNote": "采用新闻正文明确标注的 2024-03-13 发布日期；页面顶部元数据存在不同日期。",
      "tags": [
        "AI 加速器"
      ],
      "milestone": true,
      "sources": [
        {
          "title": "官方发布资料",
          "url": "https://www.cerebras.ai/press-release/cerebras-announces-third-generation-wafer-scale-engine"
        },
        {
          "title": "Cerebras · 推理 API 应用",
          "titleEn": "Cerebras · Inference API deployment",
          "url": "https://www.cerebras.ai/press-release/cerebras-launches-the-worlds-fastest-ai-inference"
        }
      ],
      "en": {
        "summary": "The third wafer-scale engine integrates a large compute array and on-chip memory on one wafer.",
        "details": "WSE-3 powers the CS-3 system. Its 44 GB of on-chip SRAM is a different memory tier from external GPU HBM. Cerebras Inference, opened to developers in August 2024, explicitly uses CS-3 and WSE-3, providing a documented inference-service use case.",
        "dateNote": "Uses the explicit 2024-03-13 release dateline in the announcement body; the page header carries a different date."
      },
      "hardware": {
        "variant": "Cerebras WSE-3",
        "checkedAt": "2026-09-30",
        "facts": [
          {
            "label": "片上 SRAM",
            "labelEn": "On-chip SRAM",
            "value": "44 GB",
            "chip": true
          }
        ],
        "sources": [
          "https://www.cerebras.ai/press-release/cerebras-announces-third-generation-wafer-scale-engine"
        ],
        "note": "规格对应上述型号，以所列原始资料为准；其他封装与整机配置可能不同。",
        "noteEn": "Specifications apply to the named configuration in the cited source. Other form factors and complete systems may differ."
      }
    },
    {
      "id": "nvidia-blackwell",
      "date": "2024-03-18",
      "name": "NVIDIA Blackwell · B200 / GB200",
      "company": "nvidia",
      "category": "gpu",
      "kind": "announcement",
      "summary": "Blackwell 将新一代 GPU、Grace CPU 与 NVLink 系统结合，扩展模型训练与推理规模。",
      "details": "B200 是 GPU；GB200 将两颗 Blackwell GPU 与 Grace CPU 组合。GB200 NVL72 是机架系统，不能与单卡规格直接混用。",
      "dateNote": "日期为官方公布日；后续供货安排见原始公告。",
      "tags": [
        "GPU"
      ],
      "milestone": true,
      "sources": [
        {
          "title": "官方发布资料",
          "url": "https://nvidianews.nvidia.com/news/nvidia-blackwell-platform-arrives-to-power-a-new-era-of-computing"
        }
      ],
      "en": {
        "summary": "Blackwell combines a new GPU generation with Grace CPUs and NVLink systems for model training and inference.",
        "details": "B200 is a GPU. GB200 combines two Blackwell GPUs with a Grace CPU, while GB200 NVL72 is a rack-scale system.",
        "dateNote": "Dated to the official announcement; availability is described in the original source."
      },
      "hardware": {
        "variant": "NVIDIA Blackwell · B200 / GB200",
        "checkedAt": "2026-09-30",
        "facts": [
          {
            "label": "架构",
            "labelEn": "Architecture",
            "value": "Blackwell",
            "chip": false
          }
        ],
        "sources": [
          "https://nvidianews.nvidia.com/news/nvidia-blackwell-platform-arrives-to-power-a-new-era-of-computing"
        ],
        "note": "规格对应上述型号，以所列原始资料为准；其他封装与整机配置可能不同。",
        "noteEn": "Specifications apply to the named configuration in the cited source. Other form factors and complete systems may differ."
      }
    },
    {
      "id": "intel-gaudi3",
      "date": "2024-04-09",
      "name": "Intel Gaudi 3",
      "company": "intel",
      "category": "accelerator",
      "kind": "announcement",
      "summary": "Gaudi 3 结合矩阵计算、HBM 与以太网互连，面向大模型训练和推理。",
      "details": "Intel 在 Vision 2024 公布加速器。内存容量与带宽对应单个加速器，而非多卡服务器。",
      "dateNote": "日期为官方公布日；后续供货安排见原始公告。",
      "tags": [
        "AI 加速器"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "Intel · Gaudi 3 发布归档",
          "titleEn": "Intel · Gaudi 3 announcement archive",
          "url": "https://www.intel.com/content/www/us/en/newsroom/news/vision-2024-gaudi-3-ai-accelerator.html"
        }
      ],
      "en": {
        "summary": "Gaudi 3 combines matrix compute, HBM, and Ethernet links for large-model training and inference.",
        "details": "Intel announces the accelerator at Vision 2024. Memory figures refer to one accelerator rather than a multi-device server.",
        "dateNote": "Dated to the official announcement; availability is described in the original source."
      },
      "hardware": {
        "variant": "Intel Gaudi 3",
        "checkedAt": "2026-09-30",
        "facts": [
          {
            "label": "显存",
            "labelEn": "Memory",
            "value": "128 GB HBM2e",
            "chip": true
          },
          {
            "label": "带宽",
            "labelEn": "Bandwidth",
            "value": "3.7 TB/s",
            "chip": true
          }
        ],
        "sources": [
          "https://www.intel.com/content/www/us/en/newsroom/news/vision-2024-gaudi-3-ai-accelerator.html"
        ],
        "note": "规格对应上述型号，以所列原始资料为准；其他封装与整机配置可能不同。",
        "noteEn": "Specifications apply to the named configuration in the cited source. Other form factors and complete systems may differ."
      }
    },
    {
      "id": "meta-mtia-v2",
      "date": "2024-04-10",
      "name": "Meta MTIA · 第二代",
      "company": "meta",
      "category": "accelerator",
      "kind": "announcement",
      "summary": "面向推荐与排序推理的自研加速器，在 Meta 数据中心运行生产模型。",
      "details": "第二代 MTIA 结合专用计算、片上 SRAM 和 PyTorch 软件栈，服务 Facebook 与 Instagram 的推荐和广告模型。此时的应用重点是推荐推理。",
      "dateNote": "采用 Meta 的第二代产品技术公告日；公告确认芯片已部署，不作为最早内部上线日。",
      "tags": [
        "AI 加速器"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "Meta · 第二代 MTIA 技术公告",
          "titleEn": "Meta · Next-generation MTIA",
          "url": "https://ai.meta.com/blog/next-generation-meta-training-inference-accelerator-AI-MTIA/"
        },
        {
          "title": "Meta · 生产部署说明",
          "titleEn": "Meta · Production deployment",
          "url": "https://about.fb.com/news/2024/04/introducing-our-next-generation-infrastructure-for-ai/"
        }
      ],
      "en": {
        "summary": "Meta’s custom accelerator serves production ranking and recommendation models in its data centers.",
        "details": "The second generation combines specialized compute, on-chip SRAM and a PyTorch software stack for Facebook and Instagram recommendation and advertising models. Its deployed focus is recommendation inference.",
        "dateNote": "Uses Meta’s second-generation technical announcement. Deployment was already underway; this is not the first internal deployment date.",
        "name": "Meta MTIA · Second generation"
      },
      "hardware": {
        "variant": "MTIA · 2nd generation · 1 accelerator",
        "checkedAt": "2026-10-03",
        "facts": [
          {
            "label": "BF16·稠密",
            "labelEn": "BF16 · Dense",
            "value": "177 TFLOPS",
            "chip": true,
            "metric": "compute",
            "precision": "BF16",
            "sparsity": "dense",
            "scope": "accelerator",
            "estimate": false
          },
          {
            "label": "内存",
            "labelEn": "Memory",
            "value": "128 GB LPDDR5",
            "chip": true
          },
          {
            "label": "内存带宽",
            "labelEn": "Memory bandwidth",
            "value": "204.8 GB/s",
            "chip": true
          },
          {
            "label": "片上 SRAM",
            "labelEn": "On-chip SRAM",
            "value": "256 MB",
            "chip": false
          },
          {
            "label": "TDP",
            "labelEn": "TDP",
            "value": "90 W",
            "chip": true
          }
        ],
        "sources": [
          "https://ai.meta.com/blog/next-generation-meta-training-inference-accelerator-AI-MTIA/"
        ],
        "note": "规格对应第二代单个加速器。BF16 为官方 GEMM 稠密理论峰值；128 GB 与 204.8 GB/s 对应片外 LPDDR5，不是片上 SRAM 或互连带宽。TDP 不等于整机功耗。",
        "noteEn": "Specifications refer to one second-generation accelerator. BF16 is the stated dense GEMM theoretical peak. Capacity and bandwidth refer to off-chip LPDDR5, not SRAM or interconnect bandwidth. TDP is not complete-system power."
      }
    },
    {
      "id": "tpu-trillium",
      "date": "2024-05-14",
      "name": "Google TPU · Trillium",
      "company": "google",
      "category": "accelerator",
      "kind": "announcement",
      "summary": "第六代 TPU 增加计算、HBM 和互连能力，面向生成式模型。",
      "details": "Trillium 在 Google I/O 公布，支持训练与推理；公布时间与后续 Cloud TPU 服务供应时间分开。",
      "dateNote": "日期为官方公布日；后续供货安排见原始公告。",
      "tags": [
        "AI 加速器"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "官方发布资料",
          "url": "https://cloud.google.com/blog/products/compute/introducing-trillium-6th-gen-tpus"
        }
      ],
      "en": {
        "summary": "Sixth-generation TPUs expand compute, HBM, and interconnect capacity for generative models.",
        "details": "Trillium is announced at Google I/O for training and inference. The announcement is distinct from later Cloud TPU availability.",
        "dateNote": "Dated to the official announcement; availability is described in the original source."
      },
      "hardware": {
        "variant": "TPU v6e / Trillium · 1 chip",
        "checkedAt": "2026-10-01",
        "facts": [
          {
            "label": "BF16 峰值",
            "labelEn": "BF16 peak",
            "value": "918 TFLOPS",
            "chip": true,
            "metric": "compute",
            "precision": "BF16",
            "sparsity": "not-stated",
            "scope": "chip",
            "estimate": false
          },
          {
            "label": "显存",
            "labelEn": "Memory",
            "value": "32 GB HBM",
            "chip": true
          },
          {
            "label": "带宽",
            "labelEn": "Bandwidth",
            "value": "1,638 GB/s",
            "chip": true
          }
        ],
        "sources": [
          "https://docs.cloud.google.com/tpu/docs/v6e"
        ],
        "note": "采用部署文档中的 v6e 每芯片规格，不能视为首次公告已披露的全部参数。 算力为所列配置的理论峰值，非模型训练或推理的实测吞吐。稠密与稀疏算力分别标注，显存带宽不等同于芯片互联带宽；功耗为上限或板卡规格。",
        "noteEn": "Uses deployed v6e per-chip specifications from the technical documentation, not a claim that every figure was disclosed at the first announcement. Compute is the theoretical peak for the named configuration, not measured model throughput. Dense and sparse values are labeled separately. Memory bandwidth is distinct from chip interconnect bandwidth; power is the stated maximum or board rating."
      }
    },
    {
      "id": "instinct-mi325x",
      "date": "2024-10-10",
      "name": "AMD Instinct MI325X",
      "company": "amd",
      "category": "gpu",
      "kind": "announcement",
      "summary": "MI300 系列扩展到 HBM3e，提高生成式 AI 的内存容量与带宽。",
      "details": "MI325X 延续 CDNA 3 计算架构，并扩展单模块的存储配置。",
      "dateNote": "日期为官方公布日；后续供货安排见原始公告。",
      "tags": [
        "GPU"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "官方发布资料",
          "url": "https://ir.amd.com/news-events/press-releases/detail/1218/amd-unveils-leadership-ai-solutions-at-advancing-ai-2024"
        }
      ],
      "en": {
        "summary": "The MI300 line gains HBM3e for greater generative-AI memory capacity and bandwidth.",
        "details": "MI325X retains the CDNA 3 compute architecture while expanding per-module memory.",
        "dateNote": "Dated to the official announcement; availability is described in the original source."
      },
      "hardware": {
        "variant": "MI325X OAM · 1 accelerator",
        "checkedAt": "2026-10-01",
        "facts": [
          {
            "label": "显存",
            "labelEn": "Memory",
            "value": "256 GB HBM3e",
            "chip": true
          },
          {
            "label": "带宽",
            "labelEn": "Bandwidth",
            "value": "6 TB/s",
            "chip": true
          },
          {
            "label": "架构",
            "labelEn": "Architecture",
            "value": "CDNA 3",
            "chip": false
          },
          {
            "label": "BF16·稠密",
            "labelEn": "BF16 · Dense",
            "value": "1.3 PFLOPS",
            "chip": true,
            "metric": "compute",
            "precision": "BF16",
            "sparsity": "dense",
            "scope": "accelerator",
            "estimate": false
          },
          {
            "label": "功耗上限",
            "labelEn": "Max board power",
            "value": "1,000 W",
            "chip": true
          }
        ],
        "sources": [
          "https://ir.amd.com/news-events/press-releases/detail/1218/amd-unveils-leadership-ai-solutions-at-advancing-ai-2024",
          "https://www.amd.com/en/products/accelerators/instinct/mi300/mi325x.html"
        ],
        "note": "算力为所列配置的理论峰值，非模型训练或推理的实测吞吐。稠密与稀疏算力分别标注，显存带宽不等同于芯片互联带宽；功耗为上限或板卡规格。",
        "noteEn": "Compute is the theoretical peak for the named configuration, not measured model throughput. Dense and sparse values are labeled separately. Memory bandwidth is distinct from chip interconnect bandwidth; power is the stated maximum or board rating."
      }
    },
    {
      "id": "aws-trainium2",
      "date": "2024-12-03",
      "name": "AWS Trainium2 · Trn2",
      "company": "amazon",
      "category": "accelerator",
      "kind": "availability",
      "summary": "AWS Trainium2 · Trn2 正式供应，通过搭载 16 颗芯片的 EC2 实例提供训练与推理算力。",
      "details": "96 GiB 内存为单芯片规格。Trn2 实例包含 16 颗芯片；同日介绍的 UltraServer 当时仍处于预览。",
      "dateNote": "日期为该产品或云服务的正式供应公告日。",
      "tags": [
        "AI 加速器"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "官方发布资料",
          "url": "https://aws.amazon.com/blogs/aws/amazon-ec2-trn2-instances-and-trn2-ultraservers-for-aiml-training-and-inference-is-now-available/"
        }
      ],
      "en": {
        "summary": "AWS Trainium2 · Trn2 entered general availability in EC2 instances with 16 chips for training and inference.",
        "details": "The 96 GiB figure is per chip. A Trn2 instance contains 16 chips; UltraServers introduced in the same article were still in preview.",
        "dateNote": "Dated to the official availability announcement for this product or cloud service."
      },
      "hardware": {
        "variant": "Trainium2 · 1 chip",
        "checkedAt": "2026-10-01",
        "facts": [
          {
            "label": "显存",
            "labelEn": "Memory",
            "value": "96 GiB HBM",
            "chip": true
          },
          {
            "label": "带宽",
            "labelEn": "Bandwidth",
            "value": "2.9 TB/s",
            "chip": true
          },
          {
            "label": "BF16·稠密",
            "labelEn": "BF16 · Dense",
            "value": "667 TFLOPS",
            "chip": true,
            "metric": "compute",
            "precision": "BF16",
            "sparsity": "dense",
            "scope": "chip",
            "estimate": false
          }
        ],
        "sources": [
          "https://aws.amazon.com/blogs/aws/amazon-ec2-trn2-instances-and-trn2-ultraservers-for-aiml-training-and-inference-is-now-available/",
          "https://awsdocs-neuron.readthedocs-hosted.com/en/v2.25.0/general/arch/neuron-hardware/trainium2.html"
        ],
        "note": "按单芯片记录，非 Trn2 实例或 UltraServer 的总算力。 算力为所列配置的理论峰值，非模型训练或推理的实测吞吐。稠密与稀疏算力分别标注，显存带宽不等同于芯片互联带宽；功耗为上限或板卡规格。",
        "noteEn": "Per chip, not the total of a Trn2 instance or UltraServer. Compute is the theoretical peak for the named configuration, not measured model throughput. Dense and sparse values are labeled separately. Memory bandwidth is distinct from chip interconnect bandwidth; power is the stated maximum or board rating."
      }
    },
    {
      "id": "rtx-5090",
      "date": "2025-01-06",
      "name": "GeForce RTX 5090",
      "company": "nvidia",
      "category": "edge",
      "kind": "announcement",
      "summary": "Blackwell 消费级旗舰扩展到 32 GB GDDR7，面向本地 AI 与图形工作负载。",
      "details": "记录 CES 公布，官方发售安排为 2025-01-30。价格为美国市场发布起价。",
      "dateNote": "日期为官方公布日；后续供货安排见原始公告。",
      "tags": [
        "本地与边缘"
      ],
      "milestone": true,
      "sources": [
        {
          "title": "官方发布资料",
          "url": "https://nvidianews.nvidia.com/news/nvidia-blackwell-geforce-rtx-50-series-opens-new-world-of-ai-computer-graphics"
        }
      ],
      "en": {
        "summary": "The Blackwell consumer flagship expands to 32 GB of GDDR7 for local AI and graphics workloads.",
        "details": "Records the CES announcement, with stated retail availability on 2025-01-30. Pricing is the US launch starting price.",
        "dateNote": "Dated to the official announcement; availability is described in the original source."
      },
      "hardware": {
        "variant": "GeForce RTX 5090",
        "checkedAt": "2026-09-30",
        "facts": [
          {
            "label": "显存",
            "labelEn": "Memory",
            "value": "32 GB GDDR7",
            "chip": true
          },
          {
            "label": "发布起价",
            "labelEn": "Launch price",
            "value": "US$1,999",
            "chip": true
          },
          {
            "label": "架构",
            "labelEn": "Architecture",
            "value": "Blackwell",
            "chip": false
          }
        ],
        "sources": [
          "https://nvidianews.nvidia.com/news/nvidia-blackwell-geforce-rtx-50-series-opens-new-world-of-ai-computer-graphics"
        ],
        "note": "规格对应上述型号，以所列原始资料为准；其他封装与整机配置可能不同。",
        "noteEn": "Specifications apply to the named configuration in the cited source. Other form factors and complete systems may differ."
      }
    },
    {
      "id": "apple-m3-ultra",
      "date": "2025-03-05",
      "name": "Apple M3 Ultra",
      "company": "apple",
      "category": "edge",
      "kind": "announcement",
      "summary": "更大的统一内存配置为本地运行大型模型提供容量空间。",
      "details": "M3 Ultra 使用 UltraFusion 连接两颗 M3 Max。512 GB 是最高内存配置，CPU、GPU 与其他系统组件共享内存。",
      "dateNote": "日期为官方公布日；后续供货安排见原始公告。",
      "tags": [
        "本地与边缘"
      ],
      "milestone": true,
      "sources": [
        {
          "title": "官方发布资料",
          "url": "https://www.apple.com/newsroom/2025/03/apple-reveals-m3-ultra-taking-apple-silicon-to-a-new-extreme/"
        }
      ],
      "en": {
        "summary": "Larger unified-memory configurations increase capacity for running large models locally.",
        "details": "M3 Ultra links two M3 Max dies with UltraFusion. 512 GB is the maximum memory configuration, shared by the CPU, GPU, and other system components.",
        "dateNote": "Dated to the official announcement; availability is described in the original source."
      },
      "hardware": {
        "variant": "Apple M3 Ultra",
        "checkedAt": "2026-09-30",
        "facts": [
          {
            "label": "统一内存上限",
            "labelEn": "Max unified memory",
            "value": "512 GB",
            "chip": true
          }
        ],
        "sources": [
          "https://www.apple.com/newsroom/2025/03/apple-reveals-m3-ultra-taking-apple-silicon-to-a-new-extreme/"
        ],
        "note": "规格对应上述型号，以所列原始资料为准；其他封装与整机配置可能不同。",
        "noteEn": "Specifications apply to the named configuration in the cited source. Other form factors and complete systems may differ."
      }
    },
    {
      "id": "blackwell-ultra",
      "date": "2025-03-18",
      "name": "NVIDIA Blackwell Ultra",
      "company": "nvidia",
      "category": "gpu",
      "kind": "announcement",
      "summary": "B300 与 GB300 平台扩展显存和推理计算，面向更长推理任务。",
      "details": "Blackwell Ultra 包含 GPU 与机架级配置。产品公布与后续合作伙伴供货分别记录。",
      "dateNote": "日期为官方公布日；后续供货安排见原始公告。",
      "tags": [
        "GPU"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "官方发布资料",
          "url": "https://nvidianews.nvidia.com/news/nvidia-blackwell-ultra-ai-factory-platform-paves-way-for-age-of-ai-reasoning"
        }
      ],
      "en": {
        "summary": "B300 and GB300 platforms expand memory and inference compute for longer reasoning workloads.",
        "details": "Blackwell Ultra spans GPU and rack-scale configurations. The announcement is separate from subsequent partner availability.",
        "dateNote": "Dated to the official announcement; availability is described in the original source."
      },
      "hardware": {
        "variant": "NVIDIA Blackwell Ultra",
        "checkedAt": "2026-09-30",
        "facts": [
          {
            "label": "架构",
            "labelEn": "Architecture",
            "value": "Blackwell Ultra",
            "chip": false
          }
        ],
        "sources": [
          "https://nvidianews.nvidia.com/news/nvidia-blackwell-ultra-ai-factory-platform-paves-way-for-age-of-ai-reasoning"
        ],
        "note": "规格对应上述型号，以所列原始资料为准；其他封装与整机配置可能不同。",
        "noteEn": "Specifications apply to the named configuration in the cited source. Other form factors and complete systems may differ."
      }
    },
    {
      "id": "tpu-ironwood",
      "date": "2025-04-09",
      "name": "Google TPU · Ironwood",
      "company": "google",
      "category": "accelerator",
      "kind": "announcement",
      "summary": "Google 公布第七代 TPU Ironwood，面向大规模推理，首款云端型号为 TPU7x。",
      "details": "TPU7x 于 2026 年 3 月 31 日正式可用，支持训练和推理。每颗芯片配备 192 GiB 高带宽内存，可容纳更大的模型和批次。",
      "dateNote": "2025 年 4 月 9 日为 Ironwood 首次公布日期。",
      "tags": [
        "AI 加速器"
      ],
      "milestone": true,
      "sources": [
        {
          "title": "官方发布资料",
          "url": "https://blog.google/innovation-and-ai/infrastructure-and-cloud/google-cloud/google-cloud-next-2025-sundar-pichai-keynote/"
        },
        {
          "title": "Google Cloud · TPU7x 规格",
          "titleEn": "Google Cloud · TPU7x specifications",
          "url": "https://docs.cloud.google.com/tpu/docs/tpu7x"
        },
        {
          "title": "Google Cloud · 正式供应记录",
          "titleEn": "Google Cloud · General availability",
          "url": "https://docs.cloud.google.com/tpu/docs/release-notes"
        }
      ],
      "en": {
        "summary": "Google unveiled Ironwood, its seventh-generation TPU, for large-scale inference. TPU7x was the first cloud offering in the family.",
        "details": "TPU7x became generally available for training and inference on March 31, 2026. Each chip has 192 GiB of high-bandwidth memory for larger models and batches.",
        "dateNote": "Google announced Ironwood on April 9, 2025."
      },
      "hardware": {
        "variant": "TPU7x / Ironwood · 1 chip",
        "checkedAt": "2026-12-15",
        "facts": [
          {
            "label": "BF16 峰值",
            "labelEn": "BF16 peak",
            "value": "2,307 TFLOPS",
            "chip": true,
            "metric": "compute",
            "precision": "BF16",
            "sparsity": "not-stated",
            "scope": "chip",
            "estimate": false
          },
          {
            "label": "显存",
            "labelEn": "Memory",
            "value": "192 GiB HBM",
            "chip": true
          },
          {
            "label": "显存带宽",
            "labelEn": "Memory bandwidth",
            "value": "7,380 GB/s",
            "chip": true
          }
        ],
        "sources": [
          "https://docs.cloud.google.com/tpu/docs/tpu7x"
        ],
        "note": "规格对应 Cloud TPU7x 单芯片。BF16 为理论峰值，实际吞吐取决于模型和部署方式。",
        "noteEn": "Figures are per Cloud TPU7x chip. BF16 is a theoretical peak. Throughput depends on the model and deployment."
      }
    },
    {
      "id": "ascend-910c-cloudmatrix384",
      "date": "2025-04-10",
      "name": "昇腾 910C · CloudMatrix 384",
      "company": "huawei",
      "category": "systems",
      "kind": "announcement",
      "summary": "384 颗昇腾 910C 通过高速互连组成统一计算系统。",
      "details": "CloudMatrix 384 是基于 Atlas 900 A3 的云端实例。2026 年 11 月，中国电信披露，Xing4.1-Preview 使用 MindSpore 框架在 8,192 颗昇腾 910C 上训练。",
      "sources": [
        {
          "url": "https://www.huaweicloud.com/news/2025/20250424094932570.html",
          "title": "华为云 · CloudMatrix 384 发布",
          "titleEn": "Huawei Cloud · CloudMatrix 384 announcement"
        },
        {
          "url": "https://arxiv.org/abs/2506.12708",
          "title": "华为团队 · 系统论文",
          "titleEn": "Huawei team · System paper"
        },
        {
          "url": "https://huggingface.co/XingChen-AGI/Xing4.1-Preview",
          "title": "中国电信 · Xing4.1-Preview 模型卡",
          "titleEn": "China Telecom · Xing4.1-Preview model card"
        }
      ],
      "tags": [],
      "milestone": true,
      "dateNote": "华为云于 2025 年 4 月 10 日公布 CloudMatrix 384 系统。芯片配置见华为团队的系统论文。",
      "en": {
        "summary": "384 Ascend 910C processors are connected into a unified compute system.",
        "details": "CloudMatrix 384 is a cloud instance built on Atlas 900 A3. In November 2026, China Telecom reported training Xing4.1-Preview with MindSpore on 8,192 Ascend 910C chips.",
        "dateNote": "Huawei Cloud announced the CloudMatrix 384 system on April 10, 2025. The Huawei team's system paper documents its chip configuration.",
        "name": "Ascend 910C · CloudMatrix 384"
      }
    },
    {
      "id": "instinct-mi350",
      "date": "2025-06-12",
      "name": "AMD Instinct MI350 Series",
      "company": "amd",
      "category": "gpu",
      "kind": "announcement",
      "summary": "CDNA 4 扩展低精度计算与 HBM3e 容量，面向生成式 AI。",
      "details": "系列包括 MI350X 与 MI355X，散热方案与功耗依型号而异。Meta 于 2026 年 10 月 15 日公开 MI350X 推荐模型训练的生产化经验，相关优化已回馈 PyTorch、Triton 和 ROCm。",
      "dateNote": "日期为官方公布日；后续供货安排见原始公告。",
      "tags": [
        "GPU"
      ],
      "milestone": true,
      "sources": [
        {
          "title": "AMD · MI350 系列产品公告",
          "url": "https://www.amd.com/en/blogs/2025/amd-instinct-mi350-series-and-beyond-accelerating-the-future-of-ai-and-hpc.html",
          "titleEn": "AMD · MI350 Series announcement"
        },
        {
          "title": "Meta · MI350X 推荐模型训练实践",
          "titleEn": "Meta · Recommendation-model training on MI350X",
          "url": "https://arxiv.org/abs/2610.22230"
        }
      ],
      "en": {
        "summary": "CDNA 4 expands low-precision compute and HBM3e capacity for generative AI.",
        "details": "The family includes MI350X and MI355X, with cooling and power varying by model. On October 15, 2026, Meta published its experience bringing recommendation-model training on MI350X into production, with optimizations contributed to PyTorch, Triton and ROCm.",
        "dateNote": "Dated to the official announcement; availability is described in the original source."
      },
      "hardware": {
        "variant": "MI355X OAM · 1 accelerator",
        "checkedAt": "2026-10-01",
        "facts": [
          {
            "label": "显存",
            "labelEn": "Memory",
            "value": "288 GB HBM3e",
            "chip": true
          },
          {
            "label": "带宽",
            "labelEn": "Bandwidth",
            "value": "8 TB/s",
            "chip": true
          },
          {
            "label": "架构",
            "labelEn": "Architecture",
            "value": "CDNA 4",
            "chip": false
          },
          {
            "label": "BF16·稠密",
            "labelEn": "BF16 · Dense",
            "value": "2.5166 PFLOPS",
            "chip": true,
            "metric": "compute",
            "precision": "BF16",
            "sparsity": "dense",
            "scope": "accelerator",
            "estimate": false
          },
          {
            "label": "功耗上限",
            "labelEn": "Board power",
            "value": "1,400 W",
            "chip": true
          }
        ],
        "sources": [
          "https://www.amd.com/en/products/accelerators/instinct/mi350.html",
          "https://www.amd.com/content/dam/amd/en/documents/instinct-tech-docs/product-briefs/amd-instinct-mi355x-gpu-brochure.pdf"
        ],
        "note": "该家族以 MI355X 单个 OAM 加速器展示规格；不能当作 MI350X 或八卡平台的数值。 算力为所列配置的理论峰值，非模型训练或推理的实测吞吐。稠密与稀疏算力分别标注，显存带宽不等同于芯片互联带宽；功耗为上限或板卡规格。",
        "noteEn": "This family entry displays a single MI355X OAM accelerator, not MI350X or an eight-accelerator platform. Compute is the theoretical peak for the named configuration, not measured model throughput. Dense and sparse values are labeled separately. Memory bandwidth is distinct from chip interconnect bandwidth; power is the stated maximum or board rating."
      }
    },
    {
      "id": "dgx-spark",
      "date": "2025-10-13",
      "name": "NVIDIA DGX Spark",
      "company": "nvidia",
      "category": "edge",
      "kind": "availability",
      "summary": "GB10 与统一内存进入桌面设备，面向本地模型开发。",
      "details": "最初配置提供 128 GB CPU/GPU 共享的一致性内存。此处记录交付公告，与此前 Project DIGITS 和 DGX Spark 预告区分。NVIDIA 于 2026 年 10 月 21 日宣布合作伙伴从 10 月 23 日起推出 64 GB 配置，并说明手动配置可连接最多八台设备；八台 128 GB 设备的内存容量合计为 1 TB，不代表跨设备统一寻址。",
      "sources": [
        {
          "title": "NVIDIA · DGX Spark 交付公告",
          "titleEn": "NVIDIA · DGX Spark shipping announcement",
          "url": "https://investor.nvidia.com/news/press-release-details/2025/NVIDIA-DGX-Spark-Arrives-for-Worlds-AI-Developers/default.aspx"
        },
        {
          "title": "NVIDIA · 64 GB 配置与集群更新",
          "titleEn": "NVIDIA · 64 GB configurations and clustering update",
          "url": "https://blogs.nvidia.com/blog/local-ai-gtc-rtx-dgx-spark-station-sync/"
        }
      ],
      "tags": [],
      "milestone": false,
      "dateNote": "记录 10 月 13 日的交付公告；公告说明设备自 10 月 15 日起可订购。",
      "en": {
        "summary": "GB10 and unified memory move into a desktop system for local model development.",
        "details": "The original configuration provides 128 GB of coherent memory shared by CPU and GPU. This entry records the shipping announcement separately from earlier Project DIGITS and DGX Spark previews. NVIDIA’s October 21, 2026 update announces partner rollout of 64 GB configurations from October 23 and manual clusters of up to eight systems; eight 128 GB systems provide 1 TB of aggregate capacity, not a single unified address space.",
        "dateNote": "Records the October 13 shipping announcement, which states that ordering opens on October 15."
      },
      "hardware": {
        "variant": "NVIDIA DGX Spark · 128 GB configuration",
        "checkedAt": "2026-10-25",
        "facts": [
          {
            "label": "统一内存",
            "labelEn": "Unified memory",
            "value": "128 GB",
            "chip": true
          }
        ],
        "sources": [
          "https://investor.nvidia.com/news/press-release-details/2025/NVIDIA-DGX-Spark-Arrives-for-Worlds-AI-Developers/default.aspx"
        ],
        "note": "标签规格对应最初的 128 GB 系统，不适用于后续 64 GB 配置。八台设备的 1 TB 是集群容量合计，非单机内存或跨设备统一地址空间。",
        "noteEn": "The displayed specification is for the original 128 GB system, not the later 64 GB configuration. The 1 TB figure is aggregate capacity across eight systems, not single-device memory or a unified cross-device address space."
      }
    },
    {
      "id": "aws-trainium3",
      "date": "2025-12-02",
      "name": "AWS Trainium3 · Trn3",
      "company": "amazon",
      "category": "accelerator",
      "kind": "availability",
      "summary": "第三代 Trainium 通过 Trn3 UltraServer 正式供应，支持训练与模型服务。",
      "details": "Trainium3 使用 3 nm 工艺，所列内存与带宽为单芯片规格。2026 年 11 月 23 日，AWS 披露 Runway 与 Annapurna Labs 在 Trainium3 上优化了 Praxis-1 及其计算内核，并用该模型实时控制机器人。此次实测中，机器人等待下一组动作指令的空闲时间为 104 毫秒。",
      "dateNote": "日期为该产品或云服务的正式供应公告日。",
      "tags": [
        "AI 加速器"
      ],
      "milestone": true,
      "sources": [
        {
          "title": "官方发布资料",
          "url": "https://aws.amazon.com/about-aws/whats-new/2025/12/amazon-ec2-trn3-ultraservers/"
        },
        {
          "title": "AWS · Runway 在 Trainium3 上运行 Praxis-1",
          "titleEn": "AWS · Runway runs Praxis-1 on Trainium3",
          "url": "https://www.aboutamazon.com/new/aws/what-is-physical-ai-aws-trainium-robots"
        }
      ],
      "en": {
        "summary": "Third-generation Trainium becomes available through Trn3 UltraServers for training and serving.",
        "details": "Trainium3 uses a 3 nm process. Memory and bandwidth are listed per chip. On November 23, 2026, AWS described how Runway and Annapurna Labs tuned Praxis-1 and its kernels on Trainium3 to control a robot in real time. In that deployment the robot spent 104 milliseconds idle while waiting for its next chunk of actions.",
        "dateNote": "Dated to the official availability announcement for this product or cloud service."
      },
      "hardware": {
        "variant": "Trainium3 · 1 chip",
        "checkedAt": "2026-09-30",
        "facts": [
          {
            "label": "显存",
            "labelEn": "Memory",
            "value": "144 GB HBM3e",
            "chip": true
          },
          {
            "label": "带宽",
            "labelEn": "Bandwidth",
            "value": "4.9 TB/s",
            "chip": true
          }
        ],
        "sources": [
          "https://aws.amazon.com/about-aws/whats-new/2025/12/amazon-ec2-trn3-ultraservers/"
        ],
        "note": "规格对应上述型号，以所列原始资料为准；其他封装与整机配置可能不同。",
        "noteEn": "Specifications apply to the named configuration in the cited source. Other form factors and complete systems may differ."
      }
    },
    {
      "id": "nvidia-rubin",
      "date": "2026-01-05",
      "name": "NVIDIA Vera Rubin",
      "company": "nvidia",
      "category": "gpu",
      "kind": "announcement",
      "summary": "Rubin GPU、Vera CPU 与新一代互连共同构成下一代 AI 计算平台。",
      "details": "NVIDIA 在 CES 公布平台设计。9 月 30 日，NVIDIA 确认 CoreWeave 已提供 Vera Rubin NVL72，Cognition 已运行生产工作负载。10 月 27 日，Vera Rubin NVL72 和 Vera CPU 在 Oracle Cloud 正式供应，多吉瓦扩容和 HGX Rubin NVL8 列入后续计划。11 月 6 日，Google Cloud 宣布搭载 NVL72 的 A5X 实例正式供应。11 月 16 日，NVIDIA 在 SC26 公布面向科学计算的 Rubin HPC GPU，预计 2028 年供货。11 月 19 日，NVIDIA 确认 Vera Rubin NVL72 已在 Azure 数据中心运行，微软正在扩大相应虚拟机的预览范围。 12 月 1 日，AWS 正式推出 EC2 P7-VeraRubin UltraServers 和 P7-Rubin 实例。同日，NVIDIA 与 SpaceX 公布面向轨道计算的 Kyber Galaxy 设计，采用 72 颗 Rubin GPU 和 36 颗 Vera CPU。轨道部署仍在规划中。",
      "dateNote": "日期为官方公布日；后续供货安排见原始公告。",
      "tags": [
        "GPU"
      ],
      "milestone": true,
      "sources": [
        {
          "title": "官方发布资料",
          "url": "https://nvidianews.nvidia.com/news/rubin-platform-ai-supercomputer"
        },
        {
          "title": "NVIDIA · CoreWeave 与 Cognition 实际应用",
          "titleEn": "NVIDIA · CoreWeave and Cognition deployment",
          "url": "https://blogs.nvidia.com/blog/coreweave-agentic-ai-vera-rubin/"
        },
        {
          "title": "Google Cloud · A5X 发布与正式供应",
          "titleEn": "Google Cloud · A5X announcement and general availability",
          "url": "https://cloud.google.com/blog/topics/ai-infrastructure/google-cloud-infrastructure-at-nvidia-gtc-berlin-2026"
        },
        {
          "title": "NVIDIA · 当前产品规格",
          "titleEn": "NVIDIA · Current product specifications",
          "url": "https://www.nvidia.com/en-us/data-center/vera-rubin-nvl72/"
        },
        {
          "title": "NVIDIA · OCI 正式可用与后续扩容计划",
          "titleEn": "NVIDIA · OCI general availability and expansion plans",
          "url": "https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-and-Oracle-Expand-NVIDIA-Vera-Rubin-to-Multi-Gigawatt-Scale-and-Bring-NVIDIA-Vera-CPU-to-Oracle-Cloud-Infrastructure/default.aspx"
        },
        {
          "title": "NVIDIA · Rubin HPC 公告与供货预期",
          "titleEn": "NVIDIA · Rubin HPC announcement and projected availability",
          "url": "https://blogs.nvidia.com/blog/rubin-hpc/"
        },
        {
          "title": "NVIDIA · Azure 部署与虚拟机预览",
          "titleEn": "NVIDIA · Azure deployment and VM preview",
          "url": "https://blogs.nvidia.com/blog/microsoft-ignite-accelerated-computing-azure-windows-pcs/"
        },
        {
          "title": "NVIDIA · Kyber Galaxy 轨道计算设计",
          "titleEn": "NVIDIA · Kyber Galaxy orbital computing design",
          "url": "https://nvidianews.nvidia.com/news/nvidia-launches-vera-rubin-nvl72-space-computing-platform-in-partnership-with-spacex"
        },
        {
          "title": "AWS · EC2 P7 正式供应",
          "titleEn": "AWS · EC2 P7 general availability",
          "url": "https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-ec2-p7-verarubin-rubin-available/"
        }
      ],
      "en": {
        "summary": "Rubin GPUs, Vera CPUs, and new interconnects form a new AI compute platform.",
        "details": "NVIDIA unveiled the platform at CES. On September 30 it confirmed that CoreWeave offered Vera Rubin NVL72 and Cognition was running production workloads on it. Vera Rubin NVL72 and Vera CPUs became generally available on Oracle Cloud on October 27, with multi-gigawatt expansion and HGX Rubin NVL8 planned. On November 6, Google Cloud announced general availability of its NVL72-based A5X instances. NVIDIA announced the Rubin HPC GPU for scientific computing at SC26 on November 16, with shipments expected in 2028. On November 19, NVIDIA confirmed that Vera Rubin NVL72 systems were running in Azure data centers and Microsoft was expanding access to the VM preview. On December 1, AWS made EC2 P7-VeraRubin UltraServers and P7-Rubin instances generally available. The same day, NVIDIA and SpaceX announced Kyber Galaxy, an orbital computing design with 72 Rubin GPUs and 36 Vera CPUs. Deployment in orbit was still planned.",
        "dateNote": "Dated to the official announcement; availability is described in the original source."
      },
      "hardware": {
        "variant": "Rubin GPU · Vera Rubin NVL72 中的单颗 GPU",
        "variantEn": "Rubin GPU · one GPU in Vera Rubin NVL72",
        "checkedAt": "2026-11-01",
        "facts": [
          {
            "label": "显存",
            "labelEn": "Memory",
            "value": "288 GB HBM4",
            "chip": true
          },
          {
            "label": "显存带宽",
            "labelEn": "Memory bandwidth",
            "value": "19.2 TB/s",
            "chip": true
          },
          {
            "label": "BF16·稠密",
            "labelEn": "BF16 · Dense",
            "value": "4 PFLOPS",
            "chip": true,
            "metric": "compute",
            "precision": "BF16",
            "sparsity": "dense",
            "scope": "chip"
          },
          {
            "label": "NVLink 双向带宽",
            "labelEn": "NVLink bidirectional bandwidth",
            "value": "3 TB/s",
            "chip": false
          },
          {
            "label": "架构",
            "labelEn": "Architecture",
            "value": "Rubin",
            "chip": false
          }
        ],
        "sources": [
          "https://www.nvidia.com/en-us/data-center/vera-rubin-nvl72/",
          "https://developer.nvidia.com/blog/inside-the-nvidia-rubin-platform-six-new-chips-one-ai-supercomputer/",
          "https://www.nvidia.com/en-us/data-center/nvlink/"
        ],
        "note": "规格对应 Vera Rubin NVL72 中的单颗 Rubin GPU，非整柜合计。采用当前产品表中的 19.2 TB/s 显存带宽与 3 TB/s 双向 NVLink 带宽；早期公布值分别为 22 TB/s 与 3.6 TB/s。BF16 为厂商公布的稠密峰值，不与 NVFP4 稀疏推理的 50 PFLOPS 混用，也不代表模型实测吞吐。 NVLink 专页仍将互连规格标为初步规格。",
        "noteEn": "Specifications apply to one Rubin GPU in Vera Rubin NVL72, not a rack total. The current product table lists 19.2 TB/s memory bandwidth and 3 TB/s bidirectional NVLink bandwidth, versus the earlier 22 TB/s and 3.6 TB/s. BF16 is the vendor-published dense peak; it is distinct from the 50 PFLOPS sparse NVFP4 inference figure and from measured model throughput. The NVLink page still labels its interconnect specifications preliminary."
      },
      "searchAliases": [
        "Rubin HPC",
        "Kyber Galaxy",
        "SpaceX Starmind"
      ]
    },
    {
      "id": "microsoft-maia-200",
      "date": "2026-01-26",
      "name": "Microsoft Maia 200",
      "company": "microsoft",
      "category": "accelerator",
      "kind": "announcement",
      "summary": "面向大模型推理的自研加速器，结合低精度计算与高带宽内存。",
      "details": "公布时已部署于 Azure 美国中部，采用 3 nm 工艺、原生 FP4/FP8 计算及以太网互连。微软 10 月 12 日进一步确认其已服务 Microsoft Copilot 等生产负载，并支持 MAI 团队；这属于内部业务部署。",
      "dateNote": "采用 Microsoft 正式公布日期；公告同时确认已有内部部署。",
      "tags": [
        "AI 加速器"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "Microsoft · Maia 200 发布与部署",
          "titleEn": "Microsoft · Maia 200 announcement and deployment",
          "url": "https://blogs.microsoft.com/blog/2026/01/26/maia-200-the-ai-accelerator-built-for-inference/"
        },
        {
          "title": "Microsoft · 后续生产应用",
          "titleEn": "Microsoft · Subsequent production use",
          "url": "https://blogs.microsoft.com/blog/2026/10/12/microsoft-to-expand-azure-maia-system-to-multi-gigawatt-deployments/"
        }
      ],
      "en": {
        "summary": "A custom accelerator for large-model inference combines low-precision compute with high-bandwidth memory.",
        "details": "Already deployed in Azure’s US Central region at announcement, Maia 200 uses a 3 nm process, native FP4/FP8 compute, and Ethernet. On October 12, Microsoft confirmed production use in Microsoft Copilot and support for the MAI team; these are internal service deployments.",
        "dateNote": "Dated to Microsoft’s formal announcement, which also confirms internal deployment."
      },
      "hardware": {
        "variant": "Microsoft Maia 200",
        "checkedAt": "2026-10-15",
        "facts": [
          {
            "label": "内存",
            "labelEn": "Memory",
            "value": "216 GB HBM3e",
            "chip": true
          },
          {
            "label": "内存带宽",
            "labelEn": "Memory bandwidth",
            "value": "7.1 TB/s",
            "chip": true
          },
          {
            "label": "FP4·峰值",
            "labelEn": "FP4 · Peak",
            "value": "10.1 POPS",
            "chip": true,
            "metric": "compute",
            "precision": "FP4",
            "sparsity": "not-stated",
            "scope": "accelerator",
            "estimate": false
          },
          {
            "label": "芯片 TDP",
            "labelEn": "Chip TDP",
            "value": "750 W",
            "chip": true
          }
        ],
        "sources": [
          "https://blogs.microsoft.com/blog/2026/01/26/maia-200-the-ai-accelerator-built-for-inference/",
          "https://azure.microsoft.com/en-us/blog/deep-dive-into-azure-maia-300-architecture/",
          "https://azure.microsoft.com/en-us/blog/wp-content/uploads/2026/10/Maia-300-Specifications.webp"
        ],
        "note": "规格对应单颗 Maia 200，采用 10 月架构说明的规格表。FP4 为厂商公布的理论峰值，原表使用 POPS，未标明稠密或稀疏条件；不代表模型实测吞吐。",
        "noteEn": "Per-accelerator specifications use the October architecture table. FP4 is the vendor’s theoretical peak in POPS; the table does not state dense or sparse conditions. It is not measured model throughput."
      }
    },
    {
      "id": "meta-mtia-300",
      "date": "2026-03-11",
      "name": "Meta MTIA 300",
      "company": "meta",
      "category": "accelerator",
      "kind": "deployment",
      "summary": "自研加速器从推荐推理扩展到训练，将网络接口与集合通信卸载集成到芯片。",
      "details": "Meta 确认 MTIA 300 已用于排序与推荐模型训练。内置网络芯粒与专用通信引擎减少通信对计算资源的占用；同场披露的 MTIA 400、450、500 处于不同阶段，不能合并为已部署产品。",
      "dateNote": "采用首次明确披露 MTIA 300 生产应用的官方公告日；8 月技术文章补充架构与规格。",
      "tags": [
        "AI 加速器"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "Meta · MTIA 300 生产应用",
          "titleEn": "Meta · MTIA 300 in production",
          "url": "https://about.fb.com/news/2026/03/expanding-metas-custom-silicon-to-power-our-ai-workloads/"
        },
        {
          "title": "Meta Engineering · 架构与规格",
          "titleEn": "Meta Engineering · Architecture and specifications",
          "url": "https://engineering.fb.com/2026/08/24/networking-traffic/mtia-300-meta-training-chip-built-in-nics/"
        }
      ],
      "en": {
        "summary": "Meta’s custom accelerator expands from recommendation inference to training, integrating networking and collective offload.",
        "details": "Meta confirms MTIA 300 is in production for ranking and recommendation training. Built-in network chiplets and dedicated communication engines preserve compute resources. MTIA 400, 450, and 500, disclosed alongside it, were at different stages and are not counted as deployed products.",
        "dateNote": "Uses the official disclosure of MTIA 300 production use. The August technical article adds architecture and specifications."
      },
      "hardware": {
        "variant": "Meta MTIA 300",
        "checkedAt": "2026-10-11",
        "facts": [
          {
            "label": "内存",
            "labelEn": "Memory",
            "value": "216 GB HBM3e",
            "chip": true
          }
        ],
        "sources": [
          "https://engineering.fb.com/2026/08/24/networking-traffic/mtia-300-meta-training-chip-built-in-nics/"
        ],
        "note": "内存规格对应单颗 MTIA 300，不是整套训练集群。",
        "noteEn": "Memory capacity applies to one MTIA 300 accelerator, not a complete training cluster."
      }
    },
    {
      "id": "nvidia-groq-3-lpx",
      "date": "2026-03-16",
      "name": "NVIDIA Groq 3 LPX",
      "company": "nvidia",
      "category": "systems",
      "kind": "announcement",
      "summary": "以 LPU 与片上 SRAM 加速低延迟解码，与 Rubin GPU 组成异构推理系统。",
      "details": "LPX 机架包含 256 颗 Groq 3 LPU；GPU 负责预填充与注意力，LPU 执行延迟敏感的前馈网络和 MoE 计算。NVIDIA 于 8 月 24 日宣布量产，Nebius 被列为首个云采用方，其服务上线仍按各自部署安排。",
      "dateNote": "采用 GTC 技术公告日期；后续量产公告不等同于所有云服务已开放。",
      "tags": [],
      "milestone": false,
      "sources": [
        {
          "title": "NVIDIA · LPX 架构与规格",
          "titleEn": "NVIDIA · LPX architecture and specifications",
          "url": "https://developer.nvidia.com/blog/inside-nvidia-groq-3-lpx-the-low-latency-inference-accelerator-for-the-nvidia-vera-rubin-platform"
        },
        {
          "title": "NVIDIA · 量产与云部署计划",
          "titleEn": "NVIDIA · Production and cloud deployment plans",
          "url": "https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Groq-3-LPX-Now-in-Full-Production-With-World-Class-Speed-for-Agentic-AI/default.aspx"
        }
      ],
      "en": {
        "summary": "LPUs and on-chip SRAM accelerate low-latency decoding alongside Rubin GPUs in a heterogeneous inference system.",
        "details": "An LPX rack contains 256 Groq 3 LPUs. GPUs handle prefill and attention; LPUs execute latency-sensitive feed-forward and MoE layers. NVIDIA announced full production on August 24, naming Nebius as the first cloud adopter; service availability follows deployment schedules.",
        "dateNote": "Dated to the GTC technical announcement. Subsequent full production does not mean all cloud services are available."
      },
      "hardware": {
        "variant": "NVIDIA Groq 3 LPU",
        "checkedAt": "2026-10-11",
        "facts": [
          {
            "label": "片上 SRAM",
            "labelEn": "On-chip SRAM",
            "value": "500 MB",
            "chip": true
          },
          {
            "label": "SRAM 带宽",
            "labelEn": "SRAM bandwidth",
            "value": "150 TB/s",
            "chip": true
          }
        ],
        "sources": [
          "https://developer.nvidia.com/blog/inside-nvidia-groq-3-lpx-the-low-latency-inference-accelerator-for-the-nvidia-vera-rubin-platform"
        ],
        "note": "规格对应单颗 LPU。LPX 为 256 芯片机架；片上 SRAM 的带宽不能直接当作 GPU 外部 HBM 带宽比较。",
        "noteEn": "Specifications apply to one LPU. LPX is a 256-chip rack; on-chip SRAM bandwidth is not directly comparable to external GPU HBM bandwidth."
      }
    },
    {
      "id": "ascend-950pr",
      "date": "2026-03-20",
      "name": "昇腾 950PR · Atlas 350",
      "company": "huawei",
      "category": "accelerator",
      "kind": "availability",
      "summary": "950PR 随 Atlas 350 加速卡上市，面向推荐与大模型推理。",
      "details": "PR 面向 Prefill 与推荐场景。950DT 是面向 Decode 与训练的另一款芯片；2025 年路线图中的计划日期不作为其实际供货日期。所列规格仅对应本次 Atlas 350 板卡。",
      "sources": [
        {
          "url": "https://www.ithome.com/0/931/355.htm",
          "title": "IT之家 · 上市日期报道",
          "titleEn": "IT Home · Launch-date reporting",
          "type": "reporting"
        },
        {
          "url": "https://fund.eastmoney.com/a/202603213679633275.html",
          "title": "上海证券报 · 东方财富转载",
          "titleEn": "Shanghai Securities News · Syndicated by Eastmoney",
          "type": "reporting"
        },
        {
          "url": "https://www.huawei.com/en/news/2025/9/hc-xu-keynote-speech",
          "title": "华为 · 950 系列架构与路线图",
          "titleEn": "Huawei · 950 architecture and roadmap"
        }
      ],
      "tags": [],
      "milestone": true,
      "dateNote": "IT之家 3 月 21 日报道明确上市事件发生于 2026-03-20；板卡规格由上海证券报记者的现场报道补充。",
      "en": {
        "summary": "950PR launches in the Atlas 350 accelerator card for recommendation and LLM inference.",
        "details": "PR targets prefill and recommendation. The separate 950DT targets decoding and training; roadmap dates are not treated as actual availability. The specifications here apply only to the Atlas 350 card.",
        "dateNote": "IT Home’s March 21 report explicitly dates the launch to 2026-03-20. Card specifications are supported by on-site Shanghai Securities News reporting.",
        "name": "Ascend 950PR · Atlas 350"
      },
      "hardware": {
        "variant": "Atlas 350 · Ascend 950PR",
        "checkedAt": "2026-09-30",
        "facts": [
          {
            "label": "HBM 容量",
            "labelEn": "HBM capacity",
            "value": "112 GB",
            "chip": true
          },
          {
            "label": "内存带宽",
            "labelEn": "Memory bandwidth",
            "value": "1.4 TB/s",
            "chip": true
          }
        ],
        "sources": [
          "https://fund.eastmoney.com/a/202603213679633275.html"
        ],
        "note": "规格对应所注明的芯片、板卡或系统配置；来源为发布资料或有明确出处的报道。",
        "noteEn": "Specifications apply to the named chip, card, or system configuration and are drawn from the linked announcement or attributed reporting."
      }
    },
    {
      "id": "tpu-8",
      "date": "2026-04-22",
      "name": "Google TPU 8t / 8i",
      "company": "google",
      "category": "accelerator",
      "kind": "announcement",
      "summary": "Google 将第八代 TPU 分为面向大规模训练的 8t 和面向低延迟推理与强化学习的 8i。",
      "details": "8t 侧重训练集群的互连与扩展。8i 增加片上缓存和高带宽内存，减少推理时的数据搬运。11 月 9 日，Google 进一步公布 TPU 8tx 和 TPU 8i Max。",
      "dateNote": "日期为 Google Cloud Next 公布架构的时间，供货与部署进度另计。",
      "tags": [
        "AI 加速器"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "Google Cloud · 第八代 TPU",
          "titleEn": "Google Cloud · Eighth-generation TPUs",
          "url": "https://cloud.google.com/blog/products/compute/ai-infrastructure-at-next26"
        },
        {
          "title": "Google Cloud · TPU 8tx 与 8i Max",
          "titleEn": "Google Cloud · TPU 8tx and 8i Max",
          "url": "https://cloud.google.com/blog/topics/ai-infrastructure/tpu-8tx-and-tpu-8i-max"
        }
      ],
      "en": {
        "summary": "Google split its eighth-generation TPU into 8t for large-scale training and 8i for low-latency inference and reinforcement learning.",
        "details": "The 8t design focuses on training interconnects and cluster scaling. The 8i increases on-chip and high-bandwidth memory to reduce data movement during inference. Google announced TPU 8tx and TPU 8i Max on November 9.",
        "dateNote": "Dated to the architecture announcement at Google Cloud Next. Supply and deployment dates vary."
      },
      "searchAliases": [
        "TPU 8t",
        "TPU 8i",
        "TPU 8tx",
        "TPU 8i Max"
      ],
      "hardware": {
        "variant": "TPU 8i",
        "checkedAt": "2026-12-12",
        "facts": [
          {
            "label": "HBM 容量",
            "labelEn": "HBM capacity",
            "value": "288 GB",
            "chip": true
          },
          {
            "label": "片上 SRAM",
            "labelEn": "On-chip SRAM",
            "value": "384 MB"
          }
        ],
        "sources": [
          "https://cloud.google.com/blog/products/compute/ai-infrastructure-at-next26"
        ],
        "note": "容量对应 TPU 8i 单芯片。",
        "noteEn": "Capacities are per TPU 8i chip."
      }
    },
    {
      "id": "thead-zhenwu-m890",
      "date": "2026-05-20",
      "name": "真武 M890",
      "company": "thead",
      "category": "accelerator",
      "kind": "announcement",
      "summary": "平头哥为模型训练和推理设计的加速器。阿里云于 8 月推出搭载 M890 的超节点实例。",
      "details": "M890 与平头哥的 ICN Switch 1.0 互连芯片共同用于磐久 AL128 超节点服务器。阿里巴巴在季度业绩公告中披露，8 月推出的 M890 超节点实例可支持超过两万亿参数模型的推理。",
      "dateNote": "5 月 20 日为芯片公布日。阿里巴巴按月份披露了云实例的上线时间。",
      "tags": [
        "AI 加速器"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "阿里巴巴 · 真武 M890 发布与芯片规格",
          "titleEn": "Alibaba · M890 announcement and chip specifications",
          "url": "https://www.alibabagroup.com/en-US/document-1994119844504535040"
        },
        {
          "title": "阿里巴巴季度业绩公告 · M890 超节点实例上线",
          "titleEn": "Alibaba quarterly results · M890 supernode instance launch",
          "url": "https://www.sec.gov/Archives/edgar/data/1577552/000110465926130115/tm2630263d1_ex99-1.htm"
        }
      ],
      "en": {
        "name": "Zhenwu M890",
        "summary": "T-Head designed the accelerator for model training and inference. Alibaba Cloud launched an M890 supernode instance in August.",
        "details": "The Panjiu AL128 supernode server pairs M890 accelerators with T-Head’s ICN Switch 1.0. Alibaba’s quarterly results say the M890 supernode instance launched in August can run inference for models with more than two trillion parameters.",
        "dateNote": "May 20 marks the chip announcement. Alibaba reported the cloud instance launch by month."
      },
      "hardware": {
        "variant": "真武 M890 · 单颗芯片",
        "variantEn": "Zhenwu M890 · one chip",
        "checkedAt": "2026-11-20",
        "facts": [
          {
            "label": "内存容量",
            "labelEn": "Memory",
            "value": "144 GB",
            "chip": true
          },
          {
            "label": "芯片间互连带宽",
            "labelEn": "Chip-to-chip bandwidth",
            "value": "800 GB/s",
            "chip": true
          },
          {
            "label": "原生浮点精度范围",
            "labelEn": "Native floating-point range",
            "value": "FP4–FP32",
            "chip": false
          }
        ],
        "sources": [
          "https://www.alibabagroup.com/en-US/document-1994119844504535040"
        ],
        "note": "800 GB/s 衡量芯片之间的数据传输。超节点的整机规格另计。",
        "noteEn": "The 800 GB/s figure measures data transfer between chips. The supernode has separate system-level specifications."
      }
    },
    {
      "id": "nvidia-rtx-spark",
      "date": "2026-05-31",
      "name": "NVIDIA RTX Spark",
      "company": "nvidia",
      "category": "edge",
      "kind": "announcement",
      "summary": "将 Blackwell RTX GPU 与 Grace CPU 集成到 Windows 电脑平台，支持本地模型与智能体。",
      "details": "通过 NVLink-C2C 连接 GPU 与 CPU，提供最高 128 GB 统一内存。10 月 16 日，ASUS、Dell、HP、Lenovo、Microsoft 和 MSI 开始供应笔记本。11 月 18 日，ASUS、Dell 和 MSI 率先发售紧凑型台式机。",
      "dateNote": "5 月 31 日为平台公布日。笔记本从 10 月 7 日开始预售。",
      "tags": [
        "本地与边缘"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "NVIDIA 产品公告",
          "titleEn": "NVIDIA product announcement",
          "url": "https://nvidianews.nvidia.com/news/nvidia-microsoft-windows-pcs-agents-rtx-spark"
        },
        {
          "title": "预售与供应计划",
          "titleEn": "Preorders and availability plans",
          "url": "https://blogs.nvidia.com/blog/local-ai-rtx-spark-microsoft-windows-event/"
        },
        {
          "title": "NVIDIA · RTX Spark 笔记本正式供应",
          "titleEn": "NVIDIA · RTX Spark laptop availability",
          "url": "https://nvidianews.nvidia.com/news/nvidia-rtx-spark-pcs-available-today-a-new-beginning-for-windows-pcs/"
        },
        {
          "title": "NVIDIA · 首批 RTX Spark 紧凑型台式机发售",
          "titleEn": "NVIDIA · First RTX Spark compact desktops on sale",
          "url": "https://blogs.nvidia.com/blog/rtx-spark-desktop-local-ai-available-now/"
        }
      ],
      "en": {
        "summary": "Combines a Blackwell RTX GPU and Grace CPU in a Windows PC platform for local models and agents.",
        "details": "NVLink-C2C connects the GPU and CPU, with up to 128 GB of unified memory. ASUS, Dell, HP, Lenovo, Microsoft and MSI began offering laptops on October 16. The first compact desktops went on sale on November 18 from ASUS, Dell and MSI.",
        "dateNote": "May 31 marks the platform announcement. Laptop preorders opened on October 7."
      },
      "hardware": {
        "variant": "NVIDIA RTX Spark · 1 superchip",
        "checkedAt": "2026-10-17",
        "facts": [
          {
            "label": "统一内存上限",
            "labelEn": "Max unified memory",
            "value": "128 GB",
            "chip": true
          },
          {
            "label": "FP4 峰值",
            "labelEn": "FP4 peak",
            "value": "1 PFLOPS",
            "chip": true,
            "metric": "compute",
            "precision": "FP4",
            "sparsity": "not-stated",
            "scope": "chip",
            "estimate": false
          },
          {
            "label": "架构",
            "labelEn": "Architecture",
            "value": "Blackwell RTX + Grace",
            "chip": false
          }
        ],
        "sources": [
          "https://nvidianews.nvidia.com/news/nvidia-microsoft-windows-pcs-agents-rtx-spark",
          "https://blogs.nvidia.com/blog/local-ai-rtx-spark-microsoft-windows-event/",
          "https://nvidianews.nvidia.com/news/nvidia-rtx-spark-pcs-available-today-a-new-beginning-for-windows-pcs/"
        ],
        "note": "统一内存为最高配置。FP4 为厂商标称峰值，公告未明确稀疏性口径；不等同于实际模型吞吐，也不可直接与其他精度比较。",
        "noteEn": "Memory is the maximum unified configuration. FP4 is the vendor-stated peak without a specified sparsity basis; it is not model throughput or directly comparable across precisions."
      }
    },
    {
      "id": "atlas-950-superpod",
      "date": "2026-07-17",
      "name": "Atlas 950 SuperPoD",
      "company": "huawei",
      "category": "systems",
      "kind": "showcase",
      "summary": "1024 卡超节点公开展示，以统一内存编址和高速互连扩展算力。",
      "details": "WAIC 展出的是 1024 卡系统。华为在 9 月 17 日全联接大会上表示，昇腾 950 超节点已规模商用。同系列芯片也用于跨境推理服务。11 月 13 日，汕头启用采用昇腾 950DT 的算力集群，由汕头电信提供基础设施、华为提供设备、天亿马投资运营。12 月 1 日，DeepSeek 公布 V4.1 Flash 在昇腾 950DT-PC16 UBL128 上的生产推理记录。12 月 14 日，DeepSeek 披露使用昇腾 950DT 和 NVIDIA GPU 联合训练 V4.1-Flash-1214，未说明训练集群的具体配置。",
      "sources": [
        {
          "url": "https://www.huawei.com/cn/news/2026/7/atlas-950-superpod",
          "title": "官方发布资料",
          "titleEn": "Official announcement"
        },
        {
          "url": "https://www.huawei.com/cn/news/2026/9/hc-wang-keynote",
          "title": "华为全联接大会后续进展",
          "titleEn": "Huawei Connect deployment update"
        },
        {
          "url": "https://www.shantou.gov.cn/cnst/ywdt/styw/content/post_2585143.html",
          "title": "汕头日报 · 昇腾 950DT 集群启用",
          "titleEn": "Shantou Daily · Ascend 950DT cluster enters service",
          "type": "reporting"
        },
        {
          "title": "DeepSeek · 昇腾 950DT 生产推理",
          "titleEn": "DeepSeek · Production inference on Ascend 950DT",
          "url": "https://github.com/deepseek-ai/DeepInfer/blob/700814822b63fd04b73146b7deb346380cd90351/doc/inference_deployment_qa.md"
        },
        {
          "title": "DeepSeek · 昇腾 950DT 联合训练",
          "titleEn": "DeepSeek · Joint training on Ascend 950DT and NVIDIA GPUs",
          "url": "https://api-docs.deepseek.com/zh-cn/updates/"
        }
      ],
      "tags": [],
      "milestone": false,
      "dateNote": "采用华为公告正文的 2026-07-17 展示日期，事件性质为真机公开展示。",
      "en": {
        "summary": "A 1,024-card SuperPoD is publicly demonstrated with unified addressing and high-speed links.",
        "details": "The system shown at WAIC had 1,024 accelerator cards. On September 17, Huawei reported commercial deployment of Ascend 950 Supernodes at scale. On November 13, a cluster using Ascend 950DT chips entered service in Shantou for cross-border model inference. China Telecom’s Shantou branch supplied the infrastructure, Huawei the hardware, and Tianyima the investment and operations. On December 1, DeepSeek documented production inference for V4.1 Flash on Ascend 950DT-PC16 UBL128 hardware. On December 14, DeepSeek reported training V4.1-Flash-1214 on Ascend 950DT chips alongside NVIDIA GPUs. It did not specify the training cluster configuration.",
        "dateNote": "Uses the 2026-07-17 demonstration date in Huawei’s announcement; this is a public hardware demonstration."
      },
      "hardware": {
        "variant": "Atlas 950 SuperPoD · WAIC 2026",
        "checkedAt": "2026-09-30",
        "facts": [
          {
            "label": "加速卡规模",
            "labelEn": "Accelerator cards",
            "value": "1024",
            "chip": true
          }
        ],
        "sources": [
          "https://www.huawei.com/cn/news/2026/7/atlas-950-superpod"
        ],
        "note": "规格对应所注明的芯片、板卡或系统配置；来源为发布资料或有明确出处的报道。",
        "noteEn": "Specifications apply to the named chip, card, or system configuration and are drawn from the linked announcement or attributed reporting."
      }
    },
    {
      "id": "instinct-mi400",
      "date": "2026-07-23",
      "name": "AMD Instinct MI400 / Helios",
      "company": "amd",
      "category": "gpu",
      "kind": "announcement",
      "summary": "MI400 GPU 与 Helios 机架系统共同推进大规模 AI 基础设施。",
      "details": "2026 年 10 月 12 日，AMD 确认 Helios 正在扩大量产，首批系统已在 OpenAI、Meta、微软和 Oracle 安装运行。11 月 12 日新增的 MI450X 单卡配备 288 GB HBM4，峰值带宽 23.3 TB/s，BF16 稠密矩阵算力 5 PFLOPS。面向科学计算的 MI430X 配备 432 GB HBM4，支持原生 FP64。11 月 23 日，AMD 确认微软研究实验室已在其首台搭载 MI455X 的 Helios 机架上运行验证任务。Azure 计划将其用于云端推理。",
      "dateNote": "采用 Advancing AI 2026 的产品公布日；初始部署不代表所有云平台均已开放使用。",
      "tags": [
        "GPU"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "AMD · Advancing AI 2026 产品公告",
          "url": "https://ir.amd.com/news-events/press-releases/detail/1294/aai-2026-amd-delivers-full-stack-compute-for-the-agentic-ai-era",
          "titleEn": "AMD · Advancing AI 2026 product announcement"
        },
        {
          "title": "AMD · Helios 量产与客户部署进展",
          "titleEn": "AMD · Helios production and customer deployments",
          "url": "https://newsroom.amd.com/news/ocp-2026-amd-ceo-lisa-su-keynote-takeaways/"
        },
        {
          "title": "AMD · MI400 系列扩展",
          "titleEn": "AMD: MI400 family expansion",
          "url": "https://newsroom.amd.com/news/amd-advances-instinct-mi400-series-ai-scientific-computing/"
        },
        {
          "title": "AMD · MI450X 产品规格",
          "titleEn": "AMD: MI450X specifications",
          "url": "https://www.amd.com/en/products/accelerators/instinct/mi400/mi450x.html"
        },
        {
          "title": "AMD · 微软验证首台 Helios 机架",
          "titleEn": "AMD · Microsoft's first Helios rack runs validation workloads",
          "url": "https://newsroom.amd.com/news/microsoft-running-workload-validation-amd-helios-rackscale-solution/"
        }
      ],
      "en": {
        "summary": "MI400 GPUs and Helios rack systems extend AMD large-scale AI infrastructure.",
        "details": "On October 12, 2026, AMD reported that Helios production was ramping up and that systems were running at OpenAI, Meta, Microsoft and Oracle. The MI450X, added on November 12, has 288 GB of HBM4 per GPU, 23.3 TB/s peak bandwidth and 5 PFLOPS of dense BF16 matrix compute. The MI430X for scientific computing has 432 GB of HBM4 and native FP64. On November 23, AMD confirmed that Microsoft was running early validation workloads on its first MI455X-based Helios rack in a research lab. Azure plans to use Helios for cloud inference.",
        "dateNote": "Dated to the Advancing AI 2026 announcement; initial deployments do not establish general cloud availability."
      },
      "searchAliases": [
        "MI430X",
        "MI450X",
        "MI455X",
        "Helios"
      ],
      "hardware": {
        "variant": "MI450X · 1 GPU",
        "checkedAt": "2026-11-16",
        "facts": [
          {
            "label": "显存",
            "labelEn": "Memory",
            "value": "288 GB HBM4",
            "chip": true
          },
          {
            "label": "带宽",
            "labelEn": "Bandwidth",
            "value": "23.3 TB/s",
            "chip": true
          },
          {
            "label": "BF16·稠密",
            "labelEn": "BF16 · Dense",
            "value": "5 PFLOPS",
            "chip": true,
            "metric": "compute",
            "precision": "BF16",
            "sparsity": "dense",
            "scope": "accelerator",
            "estimate": false
          },
          {
            "label": "架构",
            "labelEn": "Architecture",
            "value": "CDNA 5",
            "chip": false
          }
        ],
        "sources": [
          "https://www.amd.com/en/products/accelerators/instinct/mi400/mi450x.html"
        ],
        "note": "以上为 MI450X 单卡的官方峰值规格，不代表 MI430X、MI455X 或整机架；实际吞吐量取决于模型与运行配置。",
        "noteEn": "Official peak specifications for one MI450X GPU, not MI430X, MI455X or a complete rack. Actual throughput depends on the model and runtime configuration."
      }
    },
    {
      "id": "apple-m5-ultra",
      "date": "2026-08-25",
      "name": "Apple M5 Ultra",
      "company": "apple",
      "category": "edge",
      "kind": "announcement",
      "summary": "GPU 神经加速器与高带宽统一内存支持本地大模型推理。",
      "details": "用于新一代 Mac Studio，最高提供 512 GB 统一内存与 1.2 TB/s 内存带宽，官方展示了 LM Studio 等本地 AI 应用。统一内存由 CPU、GPU 等系统组件共享。",
      "dateNote": "采用 8 月 25 日公告日期；公告安排 Mac Studio 从 9 月 22 日开始供应，512 GB 配置计划 10 月下旬供应。",
      "tags": [
        "本地与边缘"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "Mac Studio 与 M5 Ultra 公告",
          "titleEn": "Mac Studio and M5 Ultra announcement",
          "url": "https://www.apple.com/newsroom/2026/08/apple-introduces-new-mac-studio-with-m5-max-and-m5-ultra/"
        }
      ],
      "en": {
        "summary": "GPU Neural Accelerators and high-bandwidth unified memory support local language-model inference.",
        "details": "Powers the new Mac Studio with up to 512 GB of unified memory and 1.2 TB/s memory bandwidth, with local AI applications such as LM Studio demonstrated by Apple. Memory is shared by the CPU, GPU, and other system components.",
        "dateNote": "Uses the August 25 announcement, which scheduled Mac Studio availability from September 22 and the 512 GB configuration for late October."
      },
      "hardware": {
        "variant": "Mac Studio · M5 Ultra",
        "checkedAt": "2026-10-08",
        "facts": [
          {
            "label": "统一内存上限",
            "labelEn": "Max unified memory",
            "value": "512 GB",
            "chip": true
          },
          {
            "label": "内存带宽",
            "labelEn": "Memory bandwidth",
            "value": "1.2 TB/s",
            "chip": true
          }
        ],
        "sources": [
          "https://www.apple.com/newsroom/2026/08/apple-introduces-new-mac-studio-with-m5-max-and-m5-ultra/"
        ],
        "note": "512 GB 为公布的最高统一内存配置，计划 2026 年 10 月下旬供应；截至 10 月 8 日不记作该配置已交付。",
        "noteEn": "512 GB is the announced maximum unified-memory configuration, scheduled for late October 2026; it is not recorded as delivered as of October 8."
      }
    },
    {
      "id": "aws-trainium3sr",
      "date": "2026-12-01",
      "name": "AWS Trainium3SR",
      "company": "amazon",
      "category": "accelerator",
      "kind": "announcement",
      "summary": "AWS 开放 Trainium3SR 有限预览。Trainium3 处理输入提示词，配套的片上 SRAM 加速器负责逐 token 解码。",
      "details": "两种芯片共用网络和推理软件栈。AWS 报告，Amazon Ergo 在这套组合系统上最高达到每秒 2,200 个输出 token。同期披露的 Trainium4 计划于 2027 年下半年供应。",
      "dateNote": "12 月 1 日为 AWS 宣布有限预览的日期。",
      "tags": [
        "AI 加速器"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "AWS · Trainium3SR 推理系统",
          "titleEn": "AWS · Trainium3SR inference system",
          "url": "https://www.aboutamazon.com/news/aws/aws-trainium3sr-ai-inference-chip"
        }
      ],
      "en": {
        "summary": "AWS opened a limited preview of Trainium3SR. Trainium3 processes the prompt and a companion SRAM accelerator decodes each output token.",
        "details": "The chips share a network and inference software stack. AWS reports up to 2,200 output tokens per second for Amazon Ergo on the combined system. AWS scheduled Trainium4 availability for the second half of 2027.",
        "dateNote": "December 1 marks the AWS limited-preview announcement."
      },
      "hardware": {
        "variant": "Trainium3 + Trainium3SR · Amazon Ergo",
        "checkedAt": "2026-12-06",
        "facts": [
          {
            "label": "Ergo 输出速度（最高）",
            "labelEn": "Peak Ergo output rate",
            "value": "2,200 tokens/s",
            "chip": true
          }
        ],
        "sources": [
          "https://www.aboutamazon.com/news/aws/aws-trainium3sr-ai-inference-chip"
        ],
        "note": "AWS 在搭载两种芯片的系统上运行 Amazon Ergo 所得的最高输出速度。",
        "noteEn": "Peak output speed reported by AWS for Amazon Ergo running on the combined system."
      }
    }
  ],
  "coverage": {
    "checkedAt": "2026-12-20",
    "scope": "具有代表性的 GPU、专用加速器、算力系统及本地设备；日期优先依据一手资料，辅以署名媒体报道。区分产品公布、公开展示、供应计划与实际部署，规格保留芯片、板卡或系统范围。",
    "scopeEn": "Representative GPUs, custom accelerators, compute systems, and local devices. Dates prioritize primary sources with attributed reporting as needed. Announcements, demonstrations, availability plans, and deployments remain distinct; specifications retain chip, card, or system scope."
  }
};
