/* Documented first-party API rates, not launch prices or subscription fees.
 * Numeric input/output pairs are per one million tokens, in the stated currency.
 * Preserve version, region, tiers, and expiry when updating. */
window.MODEL_ATLAS_PRICES = Object.freeze({
  "checkedAt": "2026-10-03",
  "unitTokens": 1000000,
  "inputType": "uncached-text",
  "outputType": "text",
  "usageRates": {
    "muse-realtime-voice": {
      "name": "muse-realtime-voice-1.0",
      "checkedAt": "2026-12-19",
      "currency": "USD",
      "unit": "分钟",
      "unitEn": "min",
      "rates": [
        {
          "label": "实时语音",
          "labelEn": "Real-time voice",
          "amount": 0.02
        }
      ],
      "sources": [
        "https://dev.meta.ai/models/muse-realtime-voice"
      ],
      "note": "按语音会话时长计费，后台模型调用另计。",
      "noteEn": "Charged by voice session duration. Backend model calls are billed separately."
    },
    "hunyuan-image-3-5": {
      "name": "hy-image-v3.5",
      "checkedAt": "2026-12-17",
      "currency": "CNY",
      "unit": "张",
      "unitEn": "image",
      "rates": [
        {
          "label": "标准图 1K",
          "labelEn": "Standard 1K",
          "amount": 0.15
        },
        {
          "label": "标准图 2K",
          "labelEn": "Standard 2K",
          "amount": 0.2
        },
        {
          "label": "透明图 1K",
          "labelEn": "Transparent 1K",
          "amount": 0.225
        },
        {
          "label": "透明图 2K",
          "labelEn": "Transparent 2K",
          "amount": 0.3
        }
      ],
      "sources": [
        "https://cloud.tencent.com/product/tokenhub"
      ],
      "note": "腾讯云正式版按生成图片的分辨率和背景类型计费。",
      "noteEn": "Tencent Cloud charges per generated image by resolution and background type for the production model."
    },
    "gemini-live-1": {
      "name": "Gemini Live 1",
      "checkedAt": "2026-12-17",
      "currency": "USD",
      "unit": "百万 tokens",
      "unitEn": "1M tokens",
      "rates": [
        {
          "label": "音频输入",
          "labelEn": "Audio input",
          "amount": 3
        },
        {
          "label": "音频输出",
          "labelEn": "Audio output",
          "amount": 12
        },
        {
          "label": "文本输入",
          "labelEn": "Text input",
          "amount": 0.75
        },
        {
          "label": "文本输出",
          "labelEn": "Text output",
          "amount": 4.5
        },
        {
          "label": "图像或视频输入",
          "labelEn": "Image or video input",
          "amount": 1
        }
      ],
      "sources": [
        "https://aistudio.google.com/docs/pricing#gemini-live-1",
        "https://aistudio.google.com/docs/pricing#gemini-live-duplex-1"
      ],
      "note": "以上为 Live 1 的价格。Duplex 1 按秒计费，纯音频每分钟 0.09 美元，含视频每分钟 0.105 美元。后台推理和工具调用另按每百万 token 输入 1.50 美元、输出 7.50 美元计费。",
      "noteEn": "The rates above apply to Live 1. Duplex 1 bills by the second at $0.09 per minute for audio or $0.105 with video. Background reasoning and tool calls cost an additional $1.50 per million input tokens and $7.50 per million output tokens."
    },
    "gemini-transcribe-1": {
      "name": "Gemini Transcribe 1 / Transcribe Live 1",
      "checkedAt": "2026-12-17",
      "currency": "USD",
      "unit": "百万 tokens",
      "unitEn": "1M tokens",
      "rates": [
        {
          "label": "批量音频输入",
          "labelEn": "Batch audio input",
          "amount": 1.25
        },
        {
          "label": "批量文本输出",
          "labelEn": "Batch text output",
          "amount": 7.5
        },
        {
          "label": "实时音频输入",
          "labelEn": "Streaming audio input",
          "amount": 2.5
        },
        {
          "label": "实时文本输出",
          "labelEn": "Streaming text output",
          "amount": 15
        }
      ],
      "sources": [
        "https://aistudio.google.com/docs/pricing#gemini-transcribe-1",
        "https://aistudio.google.com/docs/pricing#gemini-transcribe-live-1"
      ],
      "note": "批量转写和实时转写分别计价，按输入音频和输出文本的 token 数收费。",
      "noteEn": "Batch and streaming transcription have separate rates for audio input and text output tokens."
    },
    "nano-banana-3": {
      "name": "Nano Banana 3",
      "checkedAt": "2026-12-12",
      "currency": "USD",
      "unit": "张",
      "unitEn": "image",
      "rates": [
        {
          "label": "1K",
          "labelEn": "1K",
          "amount": 0.0336
        },
        {
          "label": "2K",
          "labelEn": "2K",
          "amount": 0.0504
        },
        {
          "label": "4K",
          "labelEn": "4K",
          "amount": 0.113
        },
        {
          "label": "8K",
          "labelEn": "8K",
          "amount": 0.3402
        }
      ],
      "sources": [
        "https://aistudio.google.com/docs/models/gemini-nano-banana-3"
      ],
      "note": "标准档单张图像输出价格，输入、文本与思考另计。",
      "noteEn": "Standard image output prices. Inputs, text and thinking are billed separately."
    },
    "nano-banana": {
      "name": "Gemini 2.5 Flash Image",
      "checkedAt": "2026-12-12",
      "currency": "USD",
      "unit": "张",
      "unitEn": "image",
      "rates": [
        {
          "label": "1024 × 1024",
          "labelEn": "1024 × 1024",
          "amount": 0.039
        }
      ],
      "sources": [
        "https://aistudio.google.com/docs/models/gemini-2.5-flash-image"
      ],
      "note": "每张不超过 1024 × 1024 的图像输出价格，输入和文本输出另计。",
      "noteEn": "Output per image up to 1024 × 1024. Inputs and text output are billed separately."
    },
    "happywan": {
      "name": "HappyWan / HappyWan Prime",
      "checkedAt": "2026-12-08",
      "currency": "USD",
      "unit": "视频秒",
      "unitEn": "video second",
      "rates": [
        {
          "label": "标准版 480p 输入或输出",
          "labelEn": "Standard 480p input or output",
          "amount": 0.05
        },
        {
          "label": "Prime 480p 输出",
          "labelEn": "Prime 480p output",
          "amount": 0.068
        },
        {
          "label": "Prime 480p 输入",
          "labelEn": "Prime 480p input",
          "amount": 0.0408
        },
        {
          "label": "标准版 720p 输入或输出",
          "labelEn": "Standard 720p input or output",
          "amount": 0.1
        },
        {
          "label": "Prime 720p 输出",
          "labelEn": "Prime 720p output",
          "amount": 0.14
        },
        {
          "label": "Prime 720p 输入",
          "labelEn": "Prime 720p input",
          "amount": 0.084
        },
        {
          "label": "标准版 1080p 输入或输出",
          "labelEn": "Standard 1080p input or output",
          "amount": 0.2
        },
        {
          "label": "Prime 1080p 输出",
          "labelEn": "Prime 1080p output",
          "amount": 0.28
        },
        {
          "label": "Prime 1080p 输入",
          "labelEn": "Prime 1080p input",
          "amount": 0.168
        }
      ],
      "sources": [
        "https://docs.qwencloud.com/models/happywan",
        "https://docs.qwencloud.com/models/happywan-prime"
      ],
      "note": "新加坡区域国际部署的标准价。输入视频和生成视频按各自时长计费，两项单价均取决于输出分辨率。",
      "noteEn": "International deployment in Singapore. Input and generated video are billed separately by duration. Output resolution determines both rates."
    },
    "seed-audio-1-5": {
      "name": "Seed Audio 1.5",
      "checkedAt": "2026-12-06",
      "currency": "CNY",
      "unit": "输出分钟",
      "unitEn": "output min",
      "rates": [
        {
          "label": "文生音频 / 无视频参考",
          "labelEn": "Text or non-video reference",
          "amount": 1
        },
        {
          "label": "有视频参考",
          "labelEn": "With video reference",
          "amount": 6
        },
        {
          "label": "视频翻配",
          "labelEn": "Video dubbing",
          "amount": 4
        },
        {
          "label": "音频分轨（每轨）",
          "labelEn": "Stem separation (per track)",
          "amount": 0.35
        }
      ],
      "sources": [
        "https://console.volcengine.com/ark/region%3Acn-beijing/docs/model-pricing"
      ],
      "note": "中国区火山方舟按输出时长计费，分轨按每条输出轨的时长分别计费。",
      "noteEn": "Volcengine Ark in mainland China bills by output duration. Each separated track is metered individually."
    },
    "mai-transcribe-2-5": {
      "name": "MAI-Transcribe-2.5",
      "checkedAt": "2026-12-06",
      "currency": "USD",
      "unit": "音频小时",
      "unitEn": "audio hour",
      "rates": [
        {
          "label": "公共预览",
          "labelEn": "Public preview",
          "amount": 0.1
        }
      ],
      "sources": [
        "https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/mai-transcribe-2-5-1-on-multilingual-accuracy-and-speed-at-0-10-per-hour-of-audi/4578746"
      ],
      "note": "Microsoft Foundry 按待转写录音的时长计费。",
      "noteEn": "Microsoft Foundry charges for the duration of the recording submitted for transcription."
    },
    "flux-3-1-image": {
      "name": "FLUX 3.1 Image",
      "checkedAt": "2026-12-06",
      "currency": "USD",
      "unit": "张（1 MP）",
      "unitEn": "image (1 MP)",
      "rates": [
        {
          "label": "Fast",
          "labelEn": "Fast",
          "amount": 0.015
        },
        {
          "label": "Quality",
          "labelEn": "Quality",
          "amount": 0.03
        }
      ],
      "sources": [
        "https://bfl.ai/blog/flux-3-1"
      ],
      "note": "两档价格均已包含参考图像，适用于 1 MP 输出。",
      "noteEn": "Both prices include reference images and apply to 1 MP output."
    },
    "muse-image-2": {
      "name": "muse-image-2.0",
      "checkedAt": "2026-12-20",
      "currency": "USD",
      "unit": "张",
      "unitEn": "image",
      "rates": [
        {
          "label": "生成图片",
          "labelEn": "Image output",
          "amount": 0.01
        }
      ],
      "sources": [
        "https://dev.meta.ai/docs/pricing-rate-limits"
      ],
      "note": "按返回的图片数量计费。",
      "noteEn": "Billed per image returned."
    },
    "muse-video-2": {
      "name": "muse-video-2.0",
      "checkedAt": "2026-12-20",
      "currency": "USD",
      "unit": "秒",
      "unitEn": "video second",
      "rates": [
        {
          "label": "视频输出",
          "labelEn": "Video output",
          "amount": 0.08
        },
        {
          "label": "视频输入",
          "labelEn": "Video input",
          "amount": 0.08
        }
      ],
      "sources": [
        "https://dev.meta.ai/docs/pricing-rate-limits",
        "https://dev.meta.ai/models/muse-video"
      ],
      "note": "按生成时长计费，使用视频参考素材时另计输入时长。生成的音轨和图片参考素材包含在输出价格内。",
      "noteEn": "Generated footage and input video are billed separately by duration. The output rate includes the soundtrack and reference images."
    },
    "gpt-live-1-2": {
      "name": "gpt-live-1.2",
      "checkedAt": "2026-12-20",
      "currency": "USD",
      "unit": "分钟",
      "unitEn": "min",
      "rates": [
        {
          "label": "纯语音",
          "labelEn": "Audio only",
          "amount": 0.05
        },
        {
          "label": "共享视频时",
          "labelEn": "While sharing video",
          "amount": 0.07
        }
      ],
      "sources": [
        "https://developers.openai.com/api/docs/models/gpt-live-1.2"
      ],
      "note": "按秒计费。共享视频时的价格已含语音，后台模型与工具调用另计。",
      "noteEn": "Billed by the second. The video rate includes audio. Backend models and tools are billed separately."
    }
  },
  "entries": {
    "gemini-helium": {
      "variants": [
        {
          "name": "gemini-helium",
          "currency": "USD",
          "tiers": [
            {
              "input": 1.5,
              "output": 7.5,
              "label": "标准价",
              "labelEn": "Standard"
            }
          ],
          "sources": [
            "https://aistudio.google.com/docs/pricing#gemini-helium"
          ]
        }
      ],
      "checkedAt": "2026-12-19"
    },
    "mistral-5": {
      "variants": [
        {
          "name": "mistral-5-nano",
          "currency": "USD",
          "tiers": [
            {
              "input": 0.105,
              "output": 0.3,
              "label": "标准价",
              "labelEn": "Standard"
            }
          ],
          "sources": [
            "https://docs.mistral.ai/resources/release-notes/2026-12-17-mistral-5-nano-and-flash-public-preview"
          ]
        },
        {
          "name": "mistral-5-flash",
          "currency": "USD",
          "tiers": [
            {
              "input": 0.21,
              "output": 0.6,
              "label": "标准价",
              "labelEn": "Standard"
            }
          ],
          "sources": [
            "https://docs.mistral.ai/resources/release-notes/2026-12-17-mistral-5-nano-and-flash-public-preview"
          ]
        }
      ],
      "checkedAt": "2026-12-19"
    },
    "gemini-titanium": {
      "variants": [
        {
          "name": "Gemini Titanium",
          "currency": "USD",
          "tiers": [
            {
              "input": 6,
              "output": 30,
              "label": "全球端点",
              "labelEn": "Global endpoint"
            }
          ],
          "sources": [
            "https://cloud.google.com/vertex-ai/generative-ai/pricing"
          ]
        }
      ],
      "checkedAt": "2026-12-19",
      "note": "仅限获批用户，其他区域的价格另列。",
      "noteEn": "Restricted to approved users. Regional endpoints have separate pricing."
    },
    "hydra-1-flash": {
      "variants": [
        {
          "name": "perplexity/hydra-1-flash",
          "currency": "USD",
          "tiers": [
            {
              "input": 0.15,
              "output": 0.5,
              "label": "未缓存输入",
              "labelEn": "Uncached input"
            }
          ],
          "sources": [
            "https://docs.perplexity.ai/docs/agent-api/models"
          ]
        }
      ],
      "checkedAt": "2026-12-17",
      "note": "缓存命中时，输入每百万 token 0.03 美元。工具调用另计。",
      "noteEn": "Cached input costs $0.03 per million tokens. Tool calls are billed separately."
    },
    "seed-2-2-turbo": {
      "variants": [
        {
          "name": "doubao-seed-2-2-turbo-261215",
          "currency": "CNY",
          "tiers": [
            {
              "input": 3,
              "output": 15,
              "label": "非音频输入，最高 1024K",
              "labelEn": "Non-audio input up to 1024K"
            }
          ],
          "sources": [
            "https://console.volcengine.com/ark/region%3Acn-beijing/docs/model-pricing"
          ]
        }
      ],
      "checkedAt": "2026-12-16",
      "note": "音频输入另计，每百万 token 45 元。",
      "noteEn": "Audio input costs CNY 45 per million tokens."
    },
    "deepseek-v4-1-flash-1214": {
      "variants": [
        {
          "name": "DeepSeek-V4.1-Flash-1214 (deepseek-flash)",
          "currency": "USD",
          "tiers": [
            {
              "input": 0.15,
              "output": 0.6,
              "label": "低峰时段",
              "labelEn": "Off-peak"
            },
            {
              "input": 0.3,
              "output": 1.2,
              "label": "高峰时段",
              "labelEn": "Peak"
            }
          ],
          "sources": [
            "https://api-docs.deepseek.com/quick_start/pricing/",
            "https://api-docs.deepseek.com/zh-cn/quick_start/pricing/"
          ]
        }
      ],
      "note": "输入价格按未命中缓存计算。高峰为周一至周五北京时间 09:00–12:00、14:00–18:00，中国法定节假日除外。其余时段按低峰计费。",
      "noteEn": "Input rates apply to cache misses. Peak hours are Monday to Friday, 01:00–04:00 and 06:00–10:00 UTC, excluding Chinese public holidays. Other hours are off-peak.",
      "checkedAt": "2026-12-14"
    },
    "gpt-6-3-astra": {
      "checkedAt": "2026-12-12",
      "variants": [
        {
          "name": "gpt-6.3-astra",
          "currency": "USD",
          "tiers": [
            {
              "input": 8,
              "output": 40,
              "label": "输入 ≤ 272K tokens",
              "labelEn": "Input ≤ 272K tokens"
            },
            {
              "input": 16,
              "output": 60,
              "label": "输入 > 272K tokens",
              "labelEn": "Input > 272K tokens"
            }
          ],
          "sources": [
            "https://developers.openai.com/api/docs/models/gpt-6.3-astra"
          ],
          "note": "标准文本计费。超出阈值后整次请求适用长上下文费率。两档缓存命中每百万 token 分别为 $0.40 和 $0.80。",
          "noteEn": "Standard text pricing. Long-context rates apply to the entire request above the threshold. Cached input costs $0.40 or $0.80 per million tokens."
        }
      ]
    },
    "muse-ember-1-1": {
      "checkedAt": "2026-12-12",
      "variants": [
        {
          "name": "muse-ember-1.1",
          "currency": "USD",
          "tiers": [
            {
              "label": "标准价",
              "labelEn": "Standard",
              "input": 0.07,
              "output": 0.35
            }
          ],
          "sources": [
            "https://dev.meta.ai/resources/blog/build-with-muse-ember-1-1"
          ],
          "note": "常规目录价，缓存命中每百万 token 为 $0.002。部分平台 12 月 8 至 14 日提供限时免费试用。",
          "noteEn": "Standard rates. Cached input costs $0.002 per million tokens. Selected providers offered a free promotion on December 8–14."
        }
      ]
    },
    "qwen-4-35b-a3b": {
      "checkedAt": "2026-12-06",
      "variants": [
        {
          "name": "qwen4-35b-a3b",
          "currency": "USD",
          "tiers": [
            {
              "input": 0.06,
              "output": 0.36,
              "label": "新加坡 · 国际部署",
              "labelEn": "Singapore · international deployment"
            }
          ],
          "sources": [
            "https://docs.qwencloud.com/models/qwen4-35b-a3b"
          ],
          "note": "缓存命中输入为每百万 token 0.003 美元。",
          "noteEn": "Cached input costs $0.003 per million tokens."
        }
      ]
    },
    "minimax-m4": {
      "checkedAt": "2026-12-06",
      "variants": [
        {
          "name": "MiniMax-M4",
          "currency": "USD",
          "tiers": [
            {
              "input": 0.8,
              "output": 3.1,
              "label": "国际站 · 标准 API",
              "labelEn": "International platform · standard API"
            }
          ],
          "sources": [
            "https://platform.minimax.io/docs/pricing/overview"
          ],
          "note": "缓存读取为每百万 token 0.05 美元。",
          "noteEn": "Cache reads cost $0.05 per million tokens."
        }
      ]
    },
    "amazon-ergo": {
      "checkedAt": "2026-12-06",
      "variants": [
        {
          "name": "amazon.ergo-1.0",
          "currency": "USD",
          "tiers": [
            {
              "input": 1,
              "output": 3,
              "label": "Bedrock Standard · 全球跨区域推理",
              "labelEn": "Bedrock Standard · global cross-region inference"
            },
            {
              "input": 1.1,
              "output": 3.3,
              "label": "Bedrock Standard · 美国跨区域推理",
              "labelEn": "Bedrock Standard · US cross-region inference"
            }
          ],
          "sources": [
            "https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html"
          ],
          "note": "全球跨区域推理的缓存读取为每百万 token 0.03 美元。",
          "noteEn": "Cache reads on the global profile cost $0.03 per million tokens."
        }
      ]
    },
    "ling-3-2-flash": {
      "checkedAt": "2026-12-06",
      "variants": [
        {
          "name": "Ling-3.2-flash",
          "currency": "CNY",
          "tiers": [
            {
              "input": 2,
              "output": 6,
              "label": "百灵开放平台 · 国内 API",
              "labelEn": "Ant Ling platform · mainland China API"
            }
          ],
          "sources": [
            "https://developer.ant-ling.com/zh-CN/docs/models/price"
          ],
          "note": "缓存命中输入为每百万 token 0.40 元。",
          "noteEn": "Cached input costs ¥0.40 per million tokens."
        }
      ]
    },
    "glm-5-4": {
      "checkedAt": "2026-12-06",
      "variants": [
        {
          "name": "glm-5.4",
          "currency": "USD",
          "tiers": [
            {
              "input": 1.4,
              "output": 4.4,
              "label": "Z.ai 国际站 · 标准 API",
              "labelEn": "Z.ai international platform · standard API"
            }
          ],
          "sources": [
            "https://docs.z.ai/guides/overview/pricing"
          ],
          "note": "缓存命中输入为每百万 token 0.26 美元。",
          "noteEn": "Cached input costs $0.26 per million tokens."
        }
      ]
    },
    "seed-2-1": {
      "checkedAt": "2026-12-01",
      "variants": [
        {
          "name": "Doubao Seed 2.1 Turbo",
          "currency": "CNY",
          "tiers": [
            {
              "input": 3,
              "output": 15,
              "label": "常规在线推理 · 文本输入 ≤ 256K",
              "labelEn": "Standard online inference · text input ≤ 256K"
            }
          ],
          "sources": [
            "https://console.volcengine.com/ark/region%3Acn-beijing/docs/model-pricing"
          ],
          "note": "每百万 token 的文本缓存命中输入为 0.6 元。",
          "noteEn": "Cached text input costs ¥0.6 per million tokens."
        }
      ],
      "cardScope": "variant"
    },
    "seed-2-1-pro-0915": {
      "cardVariant": "Doubao Seed 2.1 Pro",
      "checkedAt": "2026-12-01",
      "variants": [
        {
          "name": "Doubao Seed 2.1 Lite",
          "currency": "CNY",
          "tiers": [
            {
              "input": 0.8,
              "output": 2.7,
              "label": "常规在线推理 · 文本输入 ≤ 1024K",
              "labelEn": "Standard online inference · text input ≤ 1024K"
            }
          ],
          "sources": [
            "https://console.volcengine.com/ark/region%3Acn-beijing/docs/model-pricing"
          ],
          "note": "每百万 token 的文本缓存命中输入为 0.16 元。",
          "noteEn": "Cached text input costs ¥0.16 per million tokens."
        },
        {
          "name": "Doubao Seed 2.1 Pro",
          "currency": "CNY",
          "tiers": [
            {
              "input": 6,
              "output": 30,
              "label": "常规在线推理 · 文本输入 ≤ 1024K",
              "labelEn": "Standard online inference · text input ≤ 1024K"
            }
          ],
          "sources": [
            "https://console.volcengine.com/ark/region%3Acn-beijing/docs/model-pricing"
          ],
          "note": "每百万 token 的文本缓存命中输入为 1.2 元。",
          "noteEn": "Cached text input costs ¥1.2 per million tokens."
        }
      ],
      "note": "按火山方舟中国区常规在线推理文本价计费。",
      "noteEn": "Standard online text rates for mainland China on Volcengine Ark."
    },
    "step-5": {
      "checkedAt": "2026-12-01",
      "variants": [
        {
          "name": "step-5",
          "currency": "USD",
          "tiers": [
            {
              "input": 1,
              "output": 2.7,
              "label": "未缓存输入与输出",
              "labelEn": "Uncached input and output"
            }
          ],
          "sources": [
            "https://platform.stepfun.ai/docs/en/guides/pricing/details"
          ],
          "note": "每百万 token 的缓存命中输入为 0.10 美元。",
          "noteEn": "Cached input costs $0.10 per million tokens."
        }
      ]
    },
    "inkling-2-mini": {
      "checkedAt": "2026-11-25",
      "variants": [
        {
          "name": "Inkling 2 Mini · Tinker (paid)",
          "currency": "USD",
          "tiers": [
            {
              "input": 0.15,
              "output": 0.5,
              "label": "Tinker 推理 · 未缓存输入",
              "labelEn": "Tinker inference · uncached input"
            }
          ],
          "sources": [
            "https://tinker-docs.thinkingmachines.ai/tinker/models/models_and_pricing/"
          ],
          "note": "付费档每百万 token 的未缓存输入为 0.15 美元、缓存输入为 0.015 美元、输出为 0.50 美元。两档微调长度分别为 64K 和 256K，推理窗口均为 1M。另有 64K 限速免费档，预付账户须保有正余额。",
          "noteEn": "On the paid tiers, uncached prefill costs $0.15, cached prefill $0.015 and sampling $0.50 per million tokens. The two configurations support 64K and 256K for fine-tuning, respectively, and both support 1M for sampling. A separate, rate-limited free tier has a 64K window and requires a positive balance for prepaid accounts."
        }
      ]
    },
    "gemini-4-neon": {
      "checkedAt": "2026-11-20",
      "variants": [
        {
          "name": "gemini-4-neon",
          "currency": "USD",
          "tiers": [
            {
              "input": 3,
              "output": 15,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/",
            "https://ai.google.dev/gemini-api/docs/pricing#gemini-4-neon"
          ],
          "note": "标准 API 按每百万 token 计费。未缓存输入为 $3，缓存命中为 $0.15，输出为 $15，包含思考 token。",
          "noteEn": "Per million tokens on the Standard API, uncached input costs $3, cached input $0.15 and output $15, including thinking tokens."
        }
      ]
    },
    "hunyuan-hy4": {
      "checkedAt": "2026-11-20",
      "variants": [
        {
          "name": "hy4",
          "currency": "CNY",
          "promotional": true,
          "tiers": [
            {
              "input": 3,
              "output": 9,
              "label": "限时五折 · 至 2026.12.31",
              "labelEn": "50% promotion · through Dec 31, 2026",
              "validUntil": "2026-12-31"
            }
          ],
          "sources": [
            "https://cloud.tencent.com/document/product/1823/130055"
          ],
          "note": "腾讯云 TokenHub 标准目录价为输入 ¥6、输出 ¥18、缓存命中 ¥0.3 / 百万 tokens；自公告发布日起至 2026 年 12 月 31 日 23:59:59（北京时间），实际用量按目录价的 50% 结算，当前未缓存文本输入/输出为 ¥3/¥9。到期恢复目录价。",
          "noteEn": "Tencent Cloud TokenHub lists regular rates of ¥6 input, ¥18 output and ¥0.3 cached input per million tokens. Usage is billed at 50% of list prices from the announcement until December 31, 2026, 23:59:59 Beijing time: currently ¥3/¥9 for uncached text input/output. Regular rates resume afterward."
        }
      ]
    },
    "gpt-6-1-terra": {
      "checkedAt": "2026-10-27",
      "variants": [
        {
          "name": "gpt-6.1-terra",
          "currency": "USD",
          "tiers": [
            {
              "input": 1,
              "output": 5,
              "label": "输入 ≤ 272K tokens",
              "labelEn": "Input ≤ 272K tokens"
            },
            {
              "input": 2,
              "output": 7.5,
              "label": "输入 > 272K tokens",
              "labelEn": "Input > 272K tokens"
            }
          ],
          "sources": [
            "https://developers.openai.com/api/docs/models/gpt-6.1-terra",
            "https://developers.openai.com/api/docs/pricing"
          ],
          "note": "采用标准 API 未缓存文本费率；输入超过 272K tokens 后，整次请求采用长上下文费率。",
          "noteEn": "Standard API rates for uncached text. For prompts over 272K input tokens, long-context rates apply to the full request."
        }
      ]
    },
    "claude-haiku-5-5": {
      "checkedAt": "2026-10-08",
      "variants": [
        {
          "name": "claude-haiku-5-5",
          "currency": "USD",
          "tiers": [
            {
              "input": 0.1,
              "output": 0.5,
              "label": "输入 ≤ 100K tokens",
              "labelEn": "Input ≤ 100K tokens"
            },
            {
              "input": 0.5,
              "output": 2.5,
              "label": "输入 > 100K tokens",
              "labelEn": "Input > 100K tokens"
            }
          ],
          "sources": [
            "https://www.anthropic.com/claude-haiku-5-5",
            "https://platform.claude.com/docs/en/models/overview"
          ]
        }
      ]
    },
    "mistral-large-4-preview": {
      "checkedAt": "2026-11-01",
      "variants": [
        {
          "name": "mistral-large-4",
          "currency": "USD",
          "tiers": [
            {
              "input": 0.7,
              "output": 2.1,
              "label": "标准价格",
              "labelEn": "Standard pricing"
            }
          ],
          "sources": [
            "https://docs.mistral.ai/models/mistral-large"
          ],
          "note": "采用当前官方模型页的未缓存输入与输出费率；缓存输入单独定价。",
          "noteEn": "Current official uncached input and output rates; cached inputs are priced separately."
        }
      ]
    },
    "gpt-6-astra": {
      "variants": [
        {
          "name": "gpt-6-astra",
          "currency": "USD",
          "tiers": [
            {
              "input": 10.0,
              "output": 50.0,
              "label": "输入 ≤ 272K tokens",
              "labelEn": "Input ≤ 272K tokens"
            },
            {
              "input": 20.0,
              "output": 75.0,
              "label": "输入 > 272K tokens",
              "labelEn": "Input > 272K tokens"
            }
          ],
          "sources": [
            "https://developers.openai.com/api/docs/models/gpt-6-astra",
            "https://developers.openai.com/api/docs/pricing"
          ],
          "note": "输入超过 272K tokens 后，整次请求采用长上下文费率。",
          "noteEn": "For prompts over 272K input tokens, long-context rates apply to the full request."
        }
      ]
    },
    "gpt-6-sol-luna": {
      "variants": [
        {
          "name": "gpt-6-luna",
          "currency": "USD",
          "tiers": [
            {
              "input": 0.1,
              "output": 0.5,
              "label": "输入 ≤ 272K tokens",
              "labelEn": "Input ≤ 272K tokens"
            },
            {
              "input": 0.2,
              "output": 0.75,
              "label": "输入 > 272K tokens",
              "labelEn": "Input > 272K tokens"
            }
          ],
          "sources": [
            "https://developers.openai.com/api/docs/models/gpt-6-luna",
            "https://developers.openai.com/api/docs/pricing"
          ],
          "note": "输入超过 272K tokens 后，整次请求采用长上下文费率。",
          "noteEn": "For prompts over 272K input tokens, long-context rates apply to the full request."
        },
        {
          "name": "gpt-6-sol",
          "currency": "USD",
          "tiers": [
            {
              "input": 2.0,
              "output": 10.0,
              "label": "输入 ≤ 272K tokens",
              "labelEn": "Input ≤ 272K tokens"
            },
            {
              "input": 4.0,
              "output": 15.0,
              "label": "输入 > 272K tokens",
              "labelEn": "Input > 272K tokens"
            }
          ],
          "sources": [
            "https://developers.openai.com/api/docs/models/gpt-6-sol",
            "https://developers.openai.com/api/docs/pricing"
          ],
          "note": "输入超过 272K tokens 后，整次请求采用长上下文费率。",
          "noteEn": "For prompts over 272K input tokens, long-context rates apply to the full request."
        }
      ]
    },
    "gpt-5-6": {
      "cardScope": "variant",
      "variants": [
        {
          "name": "gpt-5.6-sol",
          "promotional": true,
          "currency": "USD",
          "tiers": [
            {
              "input": 4.0,
              "output": 20.0,
              "label": "输入 ≤ 272K tokens",
              "labelEn": "Input ≤ 272K tokens"
            },
            {
              "input": 8.0,
              "output": 30.0,
              "label": "输入 > 272K tokens",
              "labelEn": "Input > 272K tokens"
            }
          ],
          "sources": [
            "https://developers.openai.com/api/docs/models/gpt-5.6",
            "https://developers.openai.com/api/docs/pricing"
          ],
          "note": "输入超过 272K tokens 后，整次请求采用长上下文费率。当前为优惠价，至少持续至 2026 年 11 月 21 日；官方未公布确定结束日期。",
          "noteEn": "For prompts over 272K input tokens, long-context rates apply to the full request. These promotional rates are available at least through November 21, 2026; no fixed end date has been announced."
        }
      ]
    },
    "gpt-5-5": {
      "variants": [
        {
          "name": "gpt-5.5-2026-04-23",
          "currency": "USD",
          "tiers": [
            {
              "input": 5.0,
              "output": 30.0,
              "label": "输入 ≤ 272K tokens",
              "labelEn": "Input ≤ 272K tokens"
            },
            {
              "input": 10.0,
              "output": 45.0,
              "label": "输入 > 272K tokens",
              "labelEn": "Input > 272K tokens"
            }
          ],
          "sources": [
            "https://developers.openai.com/api/docs/models/gpt-5.5",
            "https://developers.openai.com/api/docs/pricing"
          ],
          "note": "输入超过 272K tokens 后，官方规定对完整会话采用长上下文费率。",
          "noteEn": "For prompts over 272K input tokens, the documentation applies long-context rates to the full session."
        }
      ]
    },
    "gpt-5-4": {
      "variants": [
        {
          "name": "gpt-5.4-2026-03-05",
          "currency": "USD",
          "tiers": [
            {
              "input": 2.5,
              "output": 15.0,
              "label": "输入 ≤ 272K tokens",
              "labelEn": "Input ≤ 272K tokens"
            },
            {
              "input": 5.0,
              "output": 22.5,
              "label": "输入 > 272K tokens",
              "labelEn": "Input > 272K tokens"
            }
          ],
          "sources": [
            "https://developers.openai.com/api/docs/models/gpt-5.4",
            "https://developers.openai.com/api/docs/pricing"
          ],
          "note": "输入超过 272K tokens 后，官方规定对完整会话采用长上下文费率。",
          "noteEn": "For prompts over 272K input tokens, the documentation applies long-context rates to the full session."
        }
      ]
    },
    "gpt-5-3-codex": {
      "variants": [
        {
          "name": "gpt-5.3-codex",
          "currency": "USD",
          "tiers": [
            {
              "input": 1.75,
              "output": 14.0,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://developers.openai.com/api/docs/models/gpt-5.3-codex",
            "https://developers.openai.com/api/docs/pricing"
          ]
        }
      ]
    },
    "gpt-5-2": {
      "variants": [
        {
          "name": "gpt-5.2-2025-12-11",
          "currency": "USD",
          "tiers": [
            {
              "input": 1.75,
              "output": 14.0,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://developers.openai.com/api/docs/models/gpt-5.2",
            "https://developers.openai.com/api/docs/pricing"
          ]
        }
      ]
    },
    "gpt-5-1": {
      "cardScope": "snapshot",
      "variants": [
        {
          "name": "gpt-5.1-2025-11-13",
          "currency": "USD",
          "tiers": [
            {
              "input": 1.25,
              "output": 10.0,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://developers.openai.com/api/docs/models/gpt-5.1",
            "https://developers.openai.com/api/docs/pricing"
          ]
        }
      ]
    },
    "gpt-5": {
      "variants": [
        {
          "name": "gpt-5-2025-08-07",
          "currency": "USD",
          "tiers": [
            {
              "input": 1.25,
              "output": 10.0,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://developers.openai.com/api/docs/models/gpt-5",
            "https://developers.openai.com/api/docs/pricing"
          ]
        }
      ]
    },
    "gpt-4-1": {
      "variants": [
        {
          "name": "gpt-4.1-2025-04-14",
          "currency": "USD",
          "tiers": [
            {
              "input": 2.0,
              "output": 8.0,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://developers.openai.com/api/docs/models/gpt-4.1",
            "https://developers.openai.com/api/docs/pricing"
          ]
        }
      ]
    },
    "gpt-4-5": {
      "variants": [
        {
          "name": "gpt-4.5-preview-2025-02-27",
          "currency": "USD",
          "tiers": [
            {
              "input": 75.0,
              "output": 150.0,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://developers.openai.com/api/docs/models/gpt-4.5-preview",
            "https://developers.openai.com/api/docs/pricing"
          ],
          "archived": true,
          "note": "官方文档已标注弃用；此处保留文档价格，不表示接口仍可用。",
          "noteEn": "The documentation marks this model as deprecated. The documented rate is retained and does not imply current availability."
        }
      ]
    },
    "gpt-4o": {
      "cardScope": "snapshot",
      "variants": [
        {
          "name": "gpt-4o-2024-08-06",
          "currency": "USD",
          "tiers": [
            {
              "input": 2.5,
              "output": 10.0,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://developers.openai.com/api/docs/models/gpt-4o",
            "https://developers.openai.com/api/docs/pricing"
          ]
        }
      ]
    },
    "gpt-4o-mini": {
      "variants": [
        {
          "name": "gpt-4o-mini-2024-07-18",
          "currency": "USD",
          "tiers": [
            {
              "input": 0.15,
              "output": 0.6,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://developers.openai.com/api/docs/models/gpt-4o-mini",
            "https://developers.openai.com/api/docs/pricing"
          ]
        }
      ]
    },
    "gpt-4-turbo": {
      "cardScope": "snapshot",
      "variants": [
        {
          "name": "gpt-4-turbo-2024-04-09",
          "currency": "USD",
          "tiers": [
            {
              "input": 10.0,
              "output": 30.0,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://developers.openai.com/api/docs/models/gpt-4-turbo",
            "https://developers.openai.com/api/docs/pricing"
          ]
        }
      ]
    },
    "gpt-4": {
      "cardScope": "snapshot",
      "variants": [
        {
          "name": "gpt-4-0613",
          "currency": "USD",
          "tiers": [
            {
              "input": 30.0,
              "output": 60.0,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://developers.openai.com/api/docs/models/gpt-4",
            "https://developers.openai.com/api/docs/pricing"
          ]
        }
      ]
    },
    "o3-o4-mini": {
      "variants": [
        {
          "name": "o4-mini-2025-04-16",
          "currency": "USD",
          "tiers": [
            {
              "input": 1.1,
              "output": 4.4,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://developers.openai.com/api/docs/models/o4-mini",
            "https://developers.openai.com/api/docs/pricing"
          ]
        },
        {
          "name": "o3-2025-04-16",
          "currency": "USD",
          "tiers": [
            {
              "input": 2.0,
              "output": 8.0,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://developers.openai.com/api/docs/models/o3",
            "https://developers.openai.com/api/docs/pricing"
          ]
        }
      ]
    },
    "o3-mini": {
      "variants": [
        {
          "name": "o3-mini-2025-01-31",
          "currency": "USD",
          "tiers": [
            {
              "input": 1.1,
              "output": 4.4,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://developers.openai.com/api/docs/models/o3-mini",
            "https://developers.openai.com/api/docs/pricing"
          ]
        }
      ]
    },
    "o1": {
      "cardScope": "snapshot",
      "variants": [
        {
          "name": "o1-2024-12-17",
          "currency": "USD",
          "tiers": [
            {
              "input": 15.0,
              "output": 60.0,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://developers.openai.com/api/docs/models/o1",
            "https://developers.openai.com/api/docs/pricing"
          ]
        }
      ]
    },
    "o1-preview": {
      "variants": [
        {
          "name": "o1-preview-2024-09-12",
          "currency": "USD",
          "tiers": [
            {
              "input": 15.0,
              "output": 60.0,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://developers.openai.com/api/docs/models/o1-preview",
            "https://developers.openai.com/api/docs/pricing"
          ]
        }
      ]
    },
    "claude-fable-5-1": {
      "cardScope": "variant",
      "variants": [
        {
          "name": "Claude Fable 5.1",
          "currency": "USD",
          "tiers": [
            {
              "input": 10.0,
              "output": 50.0,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://platform.claude.com/docs/en/models/fable-5-1/overview",
            "https://platform.claude.com/docs/en/about-claude/pricing"
          ]
        }
      ]
    },
    "claude-fable-5": {
      "cardScope": "variant",
      "variants": [
        {
          "name": "Claude Fable 5",
          "currency": "USD",
          "tiers": [
            {
              "input": 10.0,
              "output": 50.0,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://platform.claude.com/docs/en/models/fable-5/overview",
            "https://platform.claude.com/docs/en/about-claude/pricing"
          ]
        }
      ]
    },
    "claude-opus-5-5": {
      "variants": [
        {
          "name": "Claude Opus 5.5",
          "currency": "USD",
          "tiers": [
            {
              "input": 4.0,
              "output": 20.0,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://platform.claude.com/docs/en/models/opus-5-5/overview",
            "https://platform.claude.com/docs/en/about-claude/pricing",
            "https://platform.claude.com/docs/en/build-with-claude/fast-mode"
          ]
        }
      ],
      "checkedAt": "2026-10-27",
      "note": "卡片采用标准 API 的 4 / 20 美元费率。可选 Fast mode 为每百万输入 / 输出 tokens 8 / 40 美元，覆盖完整上下文；缓存与数据驻留费用另计。",
      "noteEn": "The card uses standard API rates of $4 / $20. Optional Fast mode costs $8 / $40 per million input / output tokens across the full context window; caching and data-residency modifiers apply separately."
    },
    "claude-opus-5": {
      "variants": [
        {
          "name": "Claude Opus 5",
          "currency": "USD",
          "tiers": [
            {
              "input": 5.0,
              "output": 25.0,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://platform.claude.com/docs/en/models/opus-5/overview",
            "https://platform.claude.com/docs/en/about-claude/pricing"
          ]
        }
      ]
    },
    "claude-sonnet-5-5": {
      "variants": [
        {
          "name": "Claude Sonnet 5.5",
          "currency": "USD",
          "tiers": [
            {
              "input": 2.0,
              "output": 10.0,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://platform.claude.com/docs/en/models/sonnet-5-5/overview",
            "https://platform.claude.com/docs/en/about-claude/pricing"
          ]
        }
      ]
    },
    "claude-sonnet-5": {
      "variants": [
        {
          "name": "Claude Sonnet 5",
          "currency": "USD",
          "tiers": [
            {
              "input": 2.0,
              "output": 10.0,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://platform.claude.com/docs/en/models/sonnet-5/overview",
            "https://platform.claude.com/docs/en/about-claude/pricing"
          ]
        }
      ]
    },
    "claude-haiku-4-5": {
      "variants": [
        {
          "name": "Claude Haiku 4.5",
          "currency": "USD",
          "tiers": [
            {
              "input": 1.0,
              "output": 5.0,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://platform.claude.com/docs/en/models/haiku-4-5/overview",
            "https://platform.claude.com/docs/en/about-claude/pricing"
          ]
        }
      ]
    },
    "claude-opus-4-8": {
      "variants": [
        {
          "name": "Claude Opus 4.8",
          "currency": "USD",
          "tiers": [
            {
              "input": 5.0,
              "output": 25.0,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://platform.claude.com/docs/en/models/opus-4-8/overview",
            "https://platform.claude.com/docs/en/about-claude/pricing"
          ]
        }
      ]
    },
    "claude-opus-4-7": {
      "variants": [
        {
          "name": "Claude Opus 4.7",
          "currency": "USD",
          "tiers": [
            {
              "input": 5.0,
              "output": 25.0,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://platform.claude.com/docs/en/models/opus-4-7/overview",
            "https://platform.claude.com/docs/en/about-claude/pricing"
          ]
        }
      ]
    },
    "claude-opus-4-6": {
      "variants": [
        {
          "name": "Claude Opus 4.6",
          "currency": "USD",
          "tiers": [
            {
              "input": 5.0,
              "output": 25.0,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://platform.claude.com/docs/en/models/opus-4-6/overview",
            "https://platform.claude.com/docs/en/about-claude/pricing"
          ]
        }
      ]
    },
    "claude-opus-4-5": {
      "variants": [
        {
          "name": "Claude Opus 4.5",
          "currency": "USD",
          "tiers": [
            {
              "input": 5.0,
              "output": 25.0,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://platform.claude.com/docs/en/models/opus-4-5/overview",
            "https://platform.claude.com/docs/en/about-claude/pricing"
          ]
        }
      ]
    },
    "claude-sonnet-4-6": {
      "variants": [
        {
          "name": "Claude Sonnet 4.6",
          "currency": "USD",
          "tiers": [
            {
              "input": 3.0,
              "output": 15.0,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://platform.claude.com/docs/en/models/sonnet-4-6/overview",
            "https://platform.claude.com/docs/en/about-claude/pricing"
          ]
        }
      ]
    },
    "claude-sonnet-4-5": {
      "variants": [
        {
          "name": "Claude Sonnet 4.5",
          "currency": "USD",
          "tiers": [
            {
              "input": 3.0,
              "output": 15.0,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://platform.claude.com/docs/en/models/sonnet-4-5/overview",
            "https://platform.claude.com/docs/en/about-claude/pricing"
          ]
        }
      ]
    },
    "gemini-3-8-flash": {
      "variants": [
        {
          "name": "gemini-3.8-flash",
          "promotional": true,
          "currency": "USD",
          "tiers": [
            {
              "input": 0.75,
              "output": 3.75,
              "label": "限时价格 · 至 2026.12.31",
              "labelEn": "Promotional rate · through Dec 31, 2026",
              "validUntil": "2026-12-31"
            }
          ],
          "sources": [
            "https://ai.google.dev/gemini-api/docs/pricing#gemini-3.8-flash"
          ],
          "note": "官方计划自 2027 年 1 月 1 日起调整为输入 $1.50、输出 $7.50 / 百万 tokens。",
          "noteEn": "The published schedule changes to $1.50 input and $7.50 output per million tokens on January 1, 2027."
        }
      ],
      "note": "采用 Gemini Developer API 的付费标准档文本价格；输出包含思考 tokens。",
      "noteEn": "Paid Standard text rates for the Gemini Developer API. Output includes thinking tokens."
    },
    "gemini-3-7-flash": {
      "variants": [
        {
          "name": "gemini-3.7-flash",
          "currency": "USD",
          "tiers": [
            {
              "input": 0.75,
              "output": 3.75,
              "label": "历史标准 API 价格",
              "labelEn": "Historical Standard API rate"
            }
          ],
          "sources": [
            "https://ai.google.dev/gemini-api/docs/pricing#gemini-3.7-flash",
            "https://ai.google.dev/gemini-api/docs/changelog"
          ],
          "note": "保留此前文档记录的价格；2026 年 10 月 8 日起，此 API 名称已弃用，请求自动路由至 Gemini 3.8 Flash。上述为旧型号历史记录，替换后的调用按新版型号计费。",
          "noteEn": "Retains the previously documented rate. Since October 8, 2026, this deprecated API identifier routes requests to Gemini 3.8 Flash. These figures document the old model; redirected requests are billed at the replacement model’s rates.",
          "archived": true
        }
      ],
      "note": "采用 Gemini Developer API 的付费标准档文本价格；输出包含思考 tokens。",
      "noteEn": "Paid Standard text rates for the Gemini Developer API. Output includes thinking tokens.",
      "checkedAt": "2026-10-15"
    },
    "gemini-3-6-flash": {
      "cardScope": "variant",
      "variants": [
        {
          "name": "gemini-3.6-flash",
          "promotional": true,
          "currency": "USD",
          "tiers": [
            {
              "input": 0.75,
              "output": 3.75,
              "label": "限时价格 · 至 2026.12.31",
              "labelEn": "Promotional rate · through Dec 31, 2026",
              "validUntil": "2026-12-31"
            }
          ],
          "sources": [
            "https://ai.google.dev/gemini-api/docs/pricing#gemini-3.6-flash"
          ],
          "note": "官方计划自 2027 年 1 月 1 日起调整为输入 $1.50、输出 $7.50 / 百万 tokens。",
          "noteEn": "The published schedule changes to $1.50 input and $7.50 output per million tokens on January 1, 2027."
        }
      ],
      "note": "采用 Gemini Developer API 的付费标准档文本价格；输出包含思考 tokens。",
      "noteEn": "Paid Standard text rates for the Gemini Developer API. Output includes thinking tokens."
    },
    "gemini-3-5-flash": {
      "variants": [
        {
          "name": "gemini-3.5-flash",
          "currency": "USD",
          "tiers": [
            {
              "input": 1.5,
              "output": 9,
              "label": "历史标准 API 价格",
              "labelEn": "Historical Standard API rate"
            }
          ],
          "sources": [
            "https://ai.google.dev/gemini-api/docs/pricing#gemini-3.5-flash",
            "https://ai.google.dev/gemini-api/docs/changelog"
          ],
          "archived": true,
          "note": "保留此前文档记录的价格；2026 年 10 月 8 日起，此 API 名称已弃用，请求自动路由至 Gemini 3.6 Flash。上述为旧型号历史记录，替换后的调用按新版型号计费。",
          "noteEn": "Retains the previously documented rate. Since October 8, 2026, this deprecated API identifier routes requests to Gemini 3.6 Flash. These figures document the old model; redirected requests are billed at the replacement model’s rates."
        }
      ],
      "note": "采用 Gemini Developer API 的付费标准档文本价格；输出包含思考 tokens。",
      "noteEn": "Paid Standard text rates for the Gemini Developer API. Output includes thinking tokens.",
      "checkedAt": "2026-10-15"
    },
    "gemini-3-1": {
      "variants": [
        {
          "name": "gemini-3.1-pro-preview",
          "currency": "USD",
          "tiers": [
            {
              "input": 2,
              "output": 12,
              "label": "输入 ≤ 200K tokens",
              "labelEn": "Input ≤ 200K tokens"
            },
            {
              "input": 4,
              "output": 18,
              "label": "输入 > 200K tokens",
              "labelEn": "Input > 200K tokens"
            }
          ],
          "sources": [
            "https://ai.google.dev/gemini-api/docs/pricing#gemini-3.1-pro-preview"
          ]
        }
      ],
      "note": "采用 Gemini Developer API 的付费标准档文本价格；输出包含思考 tokens。",
      "noteEn": "Paid Standard text rates for the Gemini Developer API. Output includes thinking tokens."
    },
    "gemini-3-flash": {
      "variants": [
        {
          "name": "gemini-3-flash-preview",
          "currency": "USD",
          "tiers": [
            {
              "input": 0.5,
              "output": 3,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://ai.google.dev/gemini-api/docs/pricing#gemini-3-flash-preview"
          ]
        }
      ],
      "note": "采用 Gemini Developer API 的付费标准档文本价格；输出包含思考 tokens。",
      "noteEn": "Paid Standard text rates for the Gemini Developer API. Output includes thinking tokens."
    },
    "gemini-2-5": {
      "variants": [
        {
          "name": "gemini-2.5-pro",
          "currency": "USD",
          "tiers": [
            {
              "input": 1.25,
              "output": 10,
              "label": "输入 ≤ 200K tokens",
              "labelEn": "Input ≤ 200K tokens"
            },
            {
              "input": 2.5,
              "output": 15,
              "label": "输入 > 200K tokens",
              "labelEn": "Input > 200K tokens"
            }
          ],
          "sources": [
            "https://ai.google.dev/gemini-api/docs/pricing#gemini-2.5-pro"
          ]
        }
      ],
      "note": "采用 Gemini Developer API 的付费标准档文本价格；输出包含思考 tokens。",
      "noteEn": "Paid Standard text rates for the Gemini Developer API. Output includes thinking tokens."
    },
    "deepseek-v4-1-flash-1017": {
      "variants": [
        {
          "name": "DeepSeek-V4.1-Flash-1017 (deepseek-flash)",
          "currency": "USD",
          "tiers": [
            {
              "input": 0.15,
              "output": 0.6,
              "label": "低峰时段",
              "labelEn": "Off-peak"
            },
            {
              "input": 0.3,
              "output": 1.2,
              "label": "高峰时段",
              "labelEn": "Peak"
            }
          ],
          "sources": [
            "https://api-docs.deepseek.com/quick_start/pricing/",
            "https://api-docs.deepseek.com/zh-cn/quick_start/pricing/"
          ]
        }
      ],
      "note": "未命中缓存的输入价格。高峰为周一至周五 UTC 01:00–04:00、06:00–10:00（北京时间 09:00–12:00、14:00–18:00），中国法定节假日除外；其余时段按低峰计费。11 月 18 日起，由模型调用的搜索和抓取仅按返回内容的 token 计费。直接使用 Search（文字）或 Fetch API 时，两者均按每千次成功请求 5 元人民币或 0.75 美元计费。",
      "noteEn": "Uncached input rates. Peak hours are Monday–Friday, 01:00–04:00 and 06:00–10:00 UTC, excluding Chinese public holidays. All other hours are off-peak. From November 18, model-triggered web searches and fetches are charged only for the returned tokens. Direct text Search and Fetch API calls each cost CNY 5 or USD 0.75 per 1,000 successful requests.",
      "checkedAt": "2026-11-20"
    },
    "deepseek-v4-pro-0813": {
      "variants": [
        {
          "name": "DeepSeek-V4-Pro-0813",
          "currency": "USD",
          "tiers": [
            {
              "input": 0.66,
              "output": 1.98,
              "label": "低峰时段",
              "labelEn": "Off-peak"
            },
            {
              "input": 1.32,
              "output": 3.96,
              "label": "高峰时段",
              "labelEn": "Peak"
            }
          ],
          "sources": [
            "https://api-docs.deepseek.com/quick_start/pricing/"
          ]
        }
      ],
      "note": "未命中缓存的输入价格。高峰为周一至周五 UTC 01:00–04:00、06:00–10:00（北京时间 09:00–12:00、14:00–18:00），中国法定节假日除外；其余时段按低峰计费。",
      "noteEn": "Uncached input rates. Peak hours are Monday–Friday, 01:00–04:00 and 06:00–10:00 UTC, excluding Chinese public holidays. All other hours are off-peak."
    },
    "grok-4-7": {
      "variants": [
        {
          "name": "grok-4.7",
          "currency": "USD",
          "tiers": [
            {
              "input": 2,
              "output": 6,
              "label": "输入 < 200K tokens",
              "labelEn": "Input < 200K tokens"
            },
            {
              "input": 4,
              "output": 12,
              "label": "输入 ≥ 200K tokens",
              "labelEn": "Input ≥ 200K tokens"
            }
          ],
          "sources": [
            "https://docs.x.ai/developers/pricing"
          ]
        }
      ],
      "note": "全球 API 端点的标准价格；达到长上下文阈值后整次请求按高档费率计费。美国区域端点另加 10%，Priority 档另行定价。",
      "noteEn": "Standard global-endpoint rates. At the long-context threshold, all request tokens use the higher tier. The US regional endpoint adds 10%; Priority has separate rates."
    },
    "grok-4-6": {
      "variants": [
        {
          "name": "grok-4.6",
          "currency": "USD",
          "tiers": [
            {
              "input": 2,
              "output": 6,
              "label": "输入 < 200K tokens",
              "labelEn": "Input < 200K tokens"
            },
            {
              "input": 4,
              "output": 12,
              "label": "输入 ≥ 200K tokens",
              "labelEn": "Input ≥ 200K tokens"
            }
          ],
          "sources": [
            "https://docs.x.ai/developers/pricing"
          ]
        }
      ],
      "note": "全球 API 端点的标准价格；达到长上下文阈值后整次请求按高档费率计费。美国区域端点另加 10%，Priority 档另行定价。",
      "noteEn": "Standard global-endpoint rates. At the long-context threshold, all request tokens use the higher tier. The US regional endpoint adds 10%; Priority has separate rates."
    },
    "grok-4-5": {
      "variants": [
        {
          "name": "grok-4.5",
          "currency": "USD",
          "tiers": [
            {
              "input": 2,
              "output": 6,
              "label": "输入 < 200K tokens",
              "labelEn": "Input < 200K tokens"
            },
            {
              "input": 4,
              "output": 12,
              "label": "输入 ≥ 200K tokens",
              "labelEn": "Input ≥ 200K tokens"
            }
          ],
          "sources": [
            "https://docs.x.ai/developers/pricing"
          ]
        }
      ],
      "note": "全球 API 端点的标准价格；达到长上下文阈值后整次请求按高档费率计费。Priority 档另行定价。",
      "noteEn": "Standard global-endpoint rates. At the long-context threshold, all request tokens use the higher tier. Priority has separate rates."
    },
    "glm-5-3-flash": {
      "variants": [
        {
          "name": "GLM-5.3-Flash",
          "currency": "USD",
          "tiers": [
            {
              "input": 0.15,
              "output": 0.5,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://docs.z.ai/guides/overview/pricing"
          ]
        }
      ],
      "note": "采用 Z.ai 国际平台的官方 API 价格；与模型权重自行部署的成本分开。",
      "noteEn": "Official Z.ai international API rates, separate from the cost of self-hosting model weights."
    },
    "glm-5-3": {
      "variants": [
        {
          "name": "GLM-5.3",
          "currency": "USD",
          "tiers": [
            {
              "input": 1.4,
              "output": 4.4,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://docs.z.ai/guides/overview/pricing"
          ]
        }
      ],
      "note": "采用 Z.ai 国际平台的官方 API 价格；与模型权重自行部署的成本分开。",
      "noteEn": "Official Z.ai international API rates, separate from the cost of self-hosting model weights."
    },
    "glm-5-2": {
      "variants": [
        {
          "name": "GLM-5.2",
          "currency": "USD",
          "tiers": [
            {
              "input": 1.4,
              "output": 4.4,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://docs.z.ai/guides/overview/pricing"
          ]
        }
      ],
      "note": "采用 Z.ai 国际平台的官方 API 价格；与模型权重自行部署的成本分开。",
      "noteEn": "Official Z.ai international API rates, separate from the cost of self-hosting model weights."
    },
    "glm-5-1": {
      "variants": [
        {
          "name": "GLM-5.1",
          "currency": "USD",
          "tiers": [
            {
              "input": 1.4,
              "output": 4.4,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://docs.z.ai/guides/overview/pricing"
          ]
        }
      ],
      "note": "采用 Z.ai 国际平台的官方 API 价格；与模型权重自行部署的成本分开。",
      "noteEn": "Official Z.ai international API rates, separate from the cost of self-hosting model weights."
    },
    "glm-5": {
      "variants": [
        {
          "name": "GLM-5",
          "currency": "USD",
          "tiers": [
            {
              "input": 1,
              "output": 3.2,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://docs.z.ai/guides/overview/pricing"
          ]
        }
      ],
      "note": "采用 Z.ai 国际平台的官方 API 价格；与模型权重自行部署的成本分开。",
      "noteEn": "Official Z.ai international API rates, separate from the cost of self-hosting model weights."
    },
    "glm-4-7": {
      "variants": [
        {
          "name": "GLM-4.7",
          "currency": "USD",
          "tiers": [
            {
              "input": 0.6,
              "output": 2.2,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://docs.z.ai/guides/overview/pricing"
          ]
        }
      ],
      "note": "采用 Z.ai 国际平台的官方 API 价格；与模型权重自行部署的成本分开。",
      "noteEn": "Official Z.ai international API rates, separate from the cost of self-hosting model weights."
    },
    "glm-4-6": {
      "variants": [
        {
          "name": "GLM-4.6",
          "currency": "USD",
          "tiers": [
            {
              "input": 0.6,
              "output": 2.2,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://docs.z.ai/guides/overview/pricing"
          ]
        }
      ],
      "note": "采用 Z.ai 国际平台的官方 API 价格；与模型权重自行部署的成本分开。",
      "noteEn": "Official Z.ai international API rates, separate from the cost of self-hosting model weights."
    },
    "glm-4-5": {
      "cardScope": "variant",
      "variants": [
        {
          "name": "GLM-4.5",
          "currency": "USD",
          "tiers": [
            {
              "input": 0.6,
              "output": 2.2,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://docs.z.ai/guides/overview/pricing"
          ]
        }
      ],
      "note": "采用 Z.ai 国际平台的官方 API 价格；与模型权重自行部署的成本分开。",
      "noteEn": "Official Z.ai international API rates, separate from the cost of self-hosting model weights."
    },
    "glm-4-7-flash": {
      "variants": [
        {
          "name": "GLM-4.7-Flash",
          "currency": "USD",
          "tiers": [
            {
              "input": 0,
              "output": 0,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://docs.z.ai/guides/overview/pricing"
          ]
        }
      ],
      "note": "采用 Z.ai 国际平台的官方 API 价格；GLM-4.7-Flash 在核对日为免费 API，仍受平台额度与速率限制。",
      "noteEn": "Z.ai lists this API as free on the review date, subject to platform quotas and rate limits."
    },
    "qwen-3-8-flash": {
      "variants": [
        {
          "name": "qwen3.8-flash",
          "currency": "USD",
          "tiers": [
            {
              "input": 0.15,
              "output": 0.47,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://www.qwencloud.com/models/qwen3.8-flash"
          ]
        }
      ],
      "note": "QwenCloud 托管 Flash 的文本 API 价格；不代表自行部署 Flash-Next 权重的成本。",
      "noteEn": "Text API rates for hosted QwenCloud Flash, separate from the cost of self-hosting Flash-Next weights."
    },
    "qwen-3-8-max-0902": {
      "variants": [
        {
          "name": "qwen3.8-max",
          "currency": "USD",
          "tiers": [
            {
              "input": 2,
              "output": 6,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://www.qwencloud.com/models/qwen3.8-max",
            "https://docs.qwencloud.com/changelog/model-updates/qwen3.8-max-upgrade"
          ]
        }
      ],
      "note": "当前 QwenCloud Max 服务的价格；对应 0902 更新，不回填为初始版本首发价。",
      "noteEn": "Rates for the current QwenCloud Max service following the 0902 update, not the initial release price."
    },
    "minimax-m3": {
      "variants": [
        {
          "name": "MiniMax-M3",
          "currency": "USD",
          "tiers": [
            {
              "input": 0.3,
              "output": 1.2,
              "label": "输入 ≤ 512K tokens",
              "labelEn": "Input ≤ 512K tokens"
            },
            {
              "input": 0.6,
              "output": 2.4,
              "label": "输入 > 512K tokens",
              "labelEn": "Input > 512K tokens"
            }
          ],
          "sources": [
            "https://platform.minimax.io/docs/guides/pricing-paygo"
          ]
        }
      ],
      "note": "采用国际平台 Pay-as-you-go 标准档现行价格，不含 Priority、Highspeed 或 Token Plan 订阅。",
      "noteEn": "Current international Pay-as-you-go Standard rates, excluding Priority, Highspeed, and Token Plan subscriptions."
    },
    "minimax-m2-7": {
      "variants": [
        {
          "name": "MiniMax-M2.7",
          "currency": "USD",
          "tiers": [
            {
              "input": 0.3,
              "output": 1.2,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://platform.minimax.io/docs/guides/pricing-paygo"
          ]
        }
      ],
      "note": "采用国际平台 Pay-as-you-go 标准档现行价格，不含 Priority、Highspeed 或 Token Plan 订阅。",
      "noteEn": "Current international Pay-as-you-go Standard rates, excluding Priority, Highspeed, and Token Plan subscriptions."
    },
    "minimax-m2-5": {
      "variants": [
        {
          "name": "MiniMax-M2.5",
          "currency": "USD",
          "tiers": [
            {
              "input": 0.3,
              "output": 1.2,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://platform.minimax.io/docs/guides/pricing-paygo"
          ]
        }
      ],
      "note": "采用国际平台 Pay-as-you-go 标准档现行价格，不含 Priority、Highspeed 或 Token Plan 订阅。",
      "noteEn": "Current international Pay-as-you-go Standard rates, excluding Priority, Highspeed, and Token Plan subscriptions."
    },
    "minimax-m2-1": {
      "variants": [
        {
          "name": "MiniMax-M2.1",
          "currency": "USD",
          "tiers": [
            {
              "input": 0.3,
              "output": 1.2,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://platform.minimax.io/docs/guides/pricing-paygo"
          ]
        }
      ],
      "note": "采用国际平台 Pay-as-you-go 标准档现行价格，不含 Priority、Highspeed 或 Token Plan 订阅。",
      "noteEn": "Current international Pay-as-you-go Standard rates, excluding Priority, Highspeed, and Token Plan subscriptions."
    },
    "minimax-m2": {
      "variants": [
        {
          "name": "MiniMax-M2",
          "currency": "USD",
          "tiers": [
            {
              "input": 0.3,
              "output": 1.2,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://platform.minimax.io/docs/guides/pricing-paygo"
          ]
        }
      ],
      "note": "采用国际平台 Pay-as-you-go 标准档现行价格，不含 Priority、Highspeed 或 Token Plan 订阅。",
      "noteEn": "Current international Pay-as-you-go Standard rates, excluding Priority, Highspeed, and Token Plan subscriptions."
    },
    "mimo-v2-6": {
      "separateContext": true,
      "cardScope": "variant",
      "variants": [
        {
          "name": "mimo-v2.6-flash",
          "currency": "USD",
          "tiers": [
            {
              "input": 0.14,
              "output": 0.28,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://mimo.mi.com/docs/en-US/price/pay-as-you-go"
          ]
        },
        {
          "name": "mimo-v2.6-pro",
          "currency": "USD",
          "tiers": [
            {
              "input": 0.435,
              "output": 0.87,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://mimo.mi.com/docs/en-US/price/pay-as-you-go"
          ]
        }
      ],
      "note": "海外区域实时 API 的美元价格；中国大陆区域按人民币另行定价，不含 Batch 或加速服务。",
      "noteEn": "USD rates for the overseas real-time API. Mainland China has separate CNY rates; Batch and Ultraspeed are excluded."
    },
    "mimo-v2-5": {
      "separateContext": true,
      "cardScope": "variant",
      "variants": [
        {
          "name": "mimo-v2.5",
          "currency": "USD",
          "tiers": [
            {
              "input": 0.14,
              "output": 0.28,
              "label": "历史标准 API 价格",
              "labelEn": "Historical Standard API rate"
            }
          ],
          "sources": [
            "https://mimo.mi.com/docs/en-US/price/pay-as-you-go",
            "https://mimo.mi.com/docs/zh-CN/updates/deprecate"
          ],
          "archived": true,
          "note": "2026 年 10 月 14 日 18:00（UTC+8）起自动路由至 mimo-v2.6-flash 并按新版计价；10 月 21 日 10:00（UTC+8）旧名称失效。上列为替换前的历史价格。",
          "noteEn": "Automatically routes to mimo-v2.6-flash at its rates from October 14, 2026 at 18:00 (UTC+8). The old identifier stops working on October 21 at 10:00 (UTC+8). The figures above are historical rates before replacement."
        },
        {
          "name": "mimo-v2.5-pro",
          "currency": "USD",
          "tiers": [
            {
              "input": 0.435,
              "output": 0.87,
              "label": "历史标准 API 价格",
              "labelEn": "Historical Standard API rate"
            }
          ],
          "sources": [
            "https://mimo.mi.com/docs/en-US/price/pay-as-you-go",
            "https://mimo.mi.com/docs/zh-CN/updates/deprecate"
          ],
          "archived": true,
          "note": "2026 年 10 月 14 日 18:00（UTC+8）起自动路由至 mimo-v2.6-pro 并按新版计价；10 月 21 日 10:00（UTC+8）旧名称失效。上列为替换前的历史价格。",
          "noteEn": "Automatically routes to mimo-v2.6-pro at its rates from October 14, 2026 at 18:00 (UTC+8). The old identifier stops working on October 21 at 10:00 (UTC+8). The figures above are historical rates before replacement."
        }
      ],
      "note": "海外区域实时 API 的历史美元价格；中国大陆区域按人民币另行定价，不含 Batch 或加速服务。API 下线不影响已开放的模型权重。",
      "noteEn": "Historical USD rates for the overseas real-time API. Mainland China has separate CNY rates; Batch and Ultraspeed are excluded. API retirement does not affect the released model weights.",
      "checkedAt": "2026-10-15"
    },
    "gpt-6-1-sol": {
      "checkedAt": "2026-10-03",
      "variants": [
        {
          "name": "gpt-6.1-sol",
          "currency": "USD",
          "tiers": [
            {
              "input": 2,
              "output": 10,
              "label": "Standard · 输入 ≤ 272K tokens",
              "labelEn": "Standard · Input ≤ 272K tokens"
            },
            {
              "input": 4,
              "output": 15,
              "label": "Standard · 输入 > 272K tokens",
              "labelEn": "Standard · Input > 272K tokens"
            }
          ],
          "sources": [
            "https://developers.openai.com/api/docs/models/gpt-6.1-sol"
          ]
        }
      ]
    },
    "gemini-4-carbon": {
      "checkedAt": "2026-12-06",
      "variants": [
        {
          "name": "gemini-4-carbon",
          "currency": "USD",
          "tiers": [
            {
              "input": 4,
              "output": 20,
              "label": "付费 Standard 档",
              "labelEn": "Paid Standard tier"
            }
          ],
          "sources": [
            "https://aistudio.google.com/docs/pricing#gemini-4-carbon",
            "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/"
          ],
          "note": "12 月 1 日起执行标准价，输出包含思考 token。",
          "noteEn": "Standard rates apply from December 1. Output includes thinking tokens."
        }
      ]
    },
    "gemini-4-argon": {
      "checkedAt": "2026-12-06",
      "variants": [
        {
          "name": "gemini-4-argon",
          "currency": "USD",
          "tiers": [
            {
              "input": 4,
              "output": 20,
              "label": "付费 Standard 档",
              "labelEn": "Paid Standard tier"
            }
          ],
          "sources": [
            "https://ai.google.dev/gemini-api/docs/pricing#gemini-4-argon",
            "https://aistudio.google.com/docs/pricing#gemini-4-argon"
          ],
          "note": "12 月 1 日起执行标准价，输出包含思考 token。 Google 计划从 12 月 15 日起将 Argon 请求路由至 Carbon。",
          "noteEn": "Standard rates apply from December 1. Output includes thinking tokens. Google plans to route Argon requests to Carbon starting December 15."
        }
      ]
    },
    "muse-wonder": {
      "checkedAt": "2026-10-15",
      "cardScope": "variant",
      "variants": [
        {
          "name": "muse-wonder-1.0",
          "currency": "USD",
          "tiers": [
            {
              "input": 4,
              "output": 20,
              "label": "Standard 模式",
              "labelEn": "Standard mode"
            }
          ],
          "sources": [
            "https://dev.meta.ai/docs/pricing-rate-limits"
          ]
        }
      ],
      "note": "仅为 Wonder 的 Standard 模式未缓存文本 API 价格，无长上下文溢价。Wonder Full 仅通过 Muse Code 指定订阅方案提供，未公布按 token 计费的 API 价格。",
      "noteEn": "Standard-mode uncached text API rates for Wonder only, with no long-context premium. Wonder Full is available through eligible Muse Code subscriptions and has no published per-token API price."
    },
    "lfm-2-5-24b-a2b": {
      "checkedAt": "2026-10-19",
      "variants": [
        {
          "name": "LFM2.5-24B-A2B",
          "currency": "USD",
          "tiers": [
            {
              "input": 0.05,
              "output": 0.7,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://www.liquid.ai/pricing"
          ]
        }
      ]
    },
    "minimax-m3-1-flash": {
      "checkedAt": "2026-10-20",
      "variants": [
        {
          "name": "MiniMax-M3.1-Flash",
          "currency": "USD",
          "sources": [
            "https://platform.minimax.io/docs/pricing/overview",
            "https://www.minimax.io/blog/minimax-m31f"
          ],
          "tiers": [
            {
              "input": 0.15,
              "output": 0.6,
              "label": "标准价格",
              "labelEn": "Standard pricing"
            }
          ]
        }
      ]
    },
    "mercury-3": {
      "checkedAt": "2026-10-25",
      "variants": [
        {
          "name": "mercury-3",
          "currency": "USD",
          "sources": [
            "https://docs.inceptionlabs.ai/get-started/models",
            "https://www.inceptionlabs.ai/blog/introducing-mercury-3"
          ],
          "promotional": true,
          "tiers": [
            {
              "input": 0.1,
              "output": 0.35,
              "label": "首发优惠",
              "labelEn": "Launch promotion"
            }
          ],
          "note": "首发五折优惠；常规价为输入 $0.20、缓存输入 $0.02、输出 $0.70 / 百万 tokens。截至核对日，官方未公布优惠结束日期。",
          "noteEn": "Launch promotion at 50% off. Regular rates are $0.20 input, $0.02 cached input and $0.70 output per million tokens. No end date was published as of this review."
        }
      ]
    },
    "kimi-k3-1-pro": {
      "checkedAt": "2026-10-25",
      "variants": [
        {
          "name": "kimi-k3.1-pro",
          "currency": "USD",
          "tiers": [
            {
              "input": 2,
              "output": 10,
              "label": "国际 API 标准价格",
              "labelEn": "International API standard pricing"
            }
          ],
          "sources": [
            "https://platform.kimi.ai/docs/pricing/chat"
          ]
        },
        {
          "name": "kimi-k3.1-pro-highspeed",
          "currency": "USD",
          "tiers": [
            {
              "input": 4,
              "output": 20,
              "label": "国际 API 标准价格",
              "labelEn": "International API standard pricing"
            }
          ],
          "sources": [
            "https://platform.kimi.ai/docs/pricing/chat"
          ]
        }
      ],
      "note": "采用国际站美元价格，未缓存文本输入与输出分别计费；缓存写入与读取另计，不与中国站人民币价格混用。",
      "noteEn": "Uses international USD rates for uncached text input and output. Cache writes and reads have separate rates; these are not the Chinese-site CNY prices."
    },
    "inkling-2-small": {
      "checkedAt": "2026-11-09",
      "variants": [
        {
          "name": "Inkling 2 Small · Tinker 64K / 256K",
          "currency": "USD",
          "tiers": [
            {
              "input": 0.3,
              "output": 1,
              "label": "Tinker 推理 · 未缓存输入",
              "labelEn": "Tinker inference · uncached input"
            }
          ],
          "sources": [
            "https://tinker-docs.thinkingmachines.ai/tinker/models/models_and_pricing/"
          ],
          "note": "按 prefill 与 sampling 费率记录；缓存输入为 $0.03 / 百万 tokens。微调训练与检查点存储单独收费。",
          "noteEn": "Records prefill and sampling rates. Cached input is $0.03 per million tokens; training and checkpoint storage are billed separately."
        }
      ]
    },
    "gpt-6-cyber": {
      "checkedAt": "2026-11-09",
      "variants": [
        {
          "name": "gpt-6-cyber · Short context",
          "currency": "USD",
          "tiers": [
            {
              "input": 20,
              "output": 100,
              "label": "标准短上下文费率",
              "labelEn": "Standard short-context rates"
            }
          ],
          "sources": [
            "https://developers.openai.com/api/docs/models/gpt-6-cyber",
            "https://developers.openai.com/api/docs/pricing"
          ],
          "note": "采用官方列出的标准短上下文未缓存文本费率；其他上下文档位、缓存和工具费用另计。模型访问需获批。",
          "noteEn": "Uses the documented standard short-context rates for uncached text. Other context tiers, caching and tools are priced separately. Model access requires approval."
        }
      ],
      "cardScope": "configuration"
    },
    "claude-fable-5-2": {
      "checkedAt": "2026-11-10",
      "cardScope": "variant",
      "variants": [
        {
          "name": "Claude Fable 5.2",
          "currency": "USD",
          "tiers": [
            {
              "input": 8,
              "output": 40,
              "label": "标准 API",
              "labelEn": "Standard API"
            },
            {
              "input": 16,
              "output": 80,
              "label": "快速模式",
              "labelEn": "Fast mode"
            }
          ],
          "sources": [
            "https://www.anthropic.com/claude-fable-and-mythos-5-2"
          ]
        }
      ],
      "note": "未缓存文本输入与文本输出价格；快速模式的可用平台与配额按官方说明执行。",
      "noteEn": "Uncached text input and text output rates. Fast-mode availability and quotas depend on the documented platform."
    },
    "muse-ember": {
      "checkedAt": "2026-11-10",
      "variants": [
        {
          "name": "muse-ember-1.0",
          "currency": "USD",
          "tiers": [
            {
              "input": 0.1,
              "output": 0.5,
              "label": "输入 ≤ 200K tokens",
              "labelEn": "Input ≤ 200K tokens"
            },
            {
              "input": 0.3,
              "output": 1.5,
              "label": "输入 > 200K tokens",
              "labelEn": "Input > 200K tokens"
            }
          ],
          "sources": [
            "https://dev.meta.ai/resources/blog/build-with-muse-ember"
          ]
        }
      ],
      "note": "仅列未缓存文本 token 价格；长上下文档位同时提高输入与输出单价，不使用缓存命中价格作为起价。",
      "noteEn": "Uncached text-token rates only. The long-context tier raises both input and output rates; cache-hit prices are not used as the starting price."
    },
    "gemini-4-hydrogen": {
      "checkedAt": "2026-11-14",
      "variants": [
        {
          "name": "gemini-4-hydrogen",
          "currency": "USD",
          "tiers": [
            {
              "input": 1.5,
              "output": 7.5,
              "label": "标准",
              "labelEn": "Standard"
            }
          ],
          "sources": [
            "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/"
          ],
          "note": "标准 API 未缓存输入与输出价格；整个上下文窗口使用同一费率，输出包含思考 tokens。",
          "noteEn": "Standard API rates for uncached input and output. Pricing is flat across the context window; output includes thinking tokens."
        }
      ]
    },
    "qwen-4-max": {
      "checkedAt": "2026-11-16",
      "variants": [
        {
          "name": "qwen4-max · QwenCloud",
          "currency": "USD",
          "tiers": [
            {
              "input": 1.5,
              "output": 4.5,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://www.qwencloud.com/models/qwen4-max"
          ],
          "note": "按每百万 token 记录标准未缓存输入与输出价格；缓存命中输入为 $0.075。Token Plan 订阅费用另计。",
          "noteEn": "Standard uncached input and output rates per million tokens. Cached input is $0.075. Token Plan subscriptions are priced separately."
        }
      ]
    },
    "longcat-2-5": {
      "checkedAt": "2026-11-16",
      "variants": [
        {
          "name": "LongCat-2.5 · API",
          "currency": "USD",
          "promotional": true,
          "tiers": [
            {
              "input": 0.3,
              "output": 1.2,
              "label": "限时优惠",
              "labelEn": "Limited-time offer"
            }
          ],
          "sources": [
            "https://longcat.ai/platform/docs/pricing/longcat-2.5"
          ],
          "note": "官方列为限时优惠，未注明结束日期；缓存命中输入为 $0.006 / 百万 tokens。以服务平台与账单中的有效价格为准。",
          "noteEn": "Listed as a limited-time offer without a stated end date. Cached input costs $0.006 per million tokens. Effective platform and billing rates apply."
        }
      ]
    },
    "gpt-6-2-astra": {
      "checkedAt": "2026-11-18",
      "variants": [
        {
          "name": "gpt-6.2-astra",
          "currency": "USD",
          "tiers": [
            {
              "input": 8,
              "output": 40,
              "label": "标准档 · 输入 ≤ 272K tokens",
              "labelEn": "Standard · Input ≤ 272K tokens"
            },
            {
              "input": 16,
              "output": 60.0,
              "label": "长上下文 · 输入 > 272K tokens",
              "labelEn": "Long context · Input > 272K tokens"
            }
          ],
          "sources": [
            "https://developers.openai.com/api/docs/models/gpt-6.2-astra"
          ],
          "note": "标准档缓存命中输入为 $0.40 / 百万 tokens。超过 272K 输入 tokens 时，整次请求适用长上下文价格。",
          "noteEn": "Standard cached input costs $0.40 per million tokens. Above 272K input tokens the long-context rates apply to the entire request."
        }
      ]
    },
    "gpt-6-2-sol": {
      "checkedAt": "2026-11-18",
      "variants": [
        {
          "name": "gpt-6.2-sol",
          "currency": "USD",
          "tiers": [
            {
              "input": 2,
              "output": 10,
              "label": "标准档 · 输入 ≤ 272K tokens",
              "labelEn": "Standard · Input ≤ 272K tokens"
            },
            {
              "input": 4,
              "output": 15.0,
              "label": "长上下文 · 输入 > 272K tokens",
              "labelEn": "Long context · Input > 272K tokens"
            }
          ],
          "sources": [
            "https://developers.openai.com/api/docs/models/gpt-6.2-sol"
          ],
          "note": "标准档缓存命中输入为 $0.10 / 百万 tokens。超过 272K 输入 tokens 时，整次请求适用长上下文价格。",
          "noteEn": "Standard cached input costs $0.10 per million tokens. Above 272K input tokens the long-context rates apply to the entire request."
        }
      ]
    },
    "hunyuan-hy4-flash": {
      "checkedAt": "2026-12-12",
      "variants": [
        {
          "name": "hy4-flash · TokenHub",
          "currency": "CNY",
          "tiers": [
            {
              "label": "标准价",
              "labelEn": "Standard",
              "input": 0.5,
              "output": 2
            }
          ],
          "sources": [
            "https://cloud.tencent.com/document/product/1823/130055"
          ],
          "note": "缓存命中每百万 token 为 ¥0.02。五折优惠已于 2026 年 11 月 30 日 12:00（北京时间）结束。",
          "noteEn": "Cached input costs ¥0.02 per million tokens. The 50% discount ended at noon Beijing time on November 30, 2026."
        }
      ]
    },
    "muse-spark-1-2": {
      "checkedAt": "2026-12-20",
      "variants": [
        {
          "name": "muse-spark-1.2",
          "currency": "USD",
          "tiers": [
            {
              "input": 1.25,
              "output": 4.25,
              "label": "标准模式",
              "labelEn": "Standard mode"
            }
          ],
          "sources": [
            "https://dev.meta.ai/docs/pricing-rate-limits",
            "https://dev.meta.ai/models/muse-spark-1-2"
          ]
        }
      ],
      "note": "标准模式下的未缓存输入和输出价格。",
      "noteEn": "Standard mode with uncached input."
    },
    "kimi-k3-2-flash": {
      "checkedAt": "2026-12-22",
      "variants": [
        {
          "name": "Kimi K3.2 Flash",
          "currency": "USD",
          "tiers": [
            {
              "input": 0.3,
              "output": 1.2,
              "label": "海外 API 公布价",
              "labelEn": "Announced international API rates"
            }
          ],
          "sources": [
            "https://www.kimi.com/en/blog/kimi-k3-2-flash"
          ],
          "announced": true,
          "note": "海外 API 尚未开放，公布的缓存命中输入价为每百万 token 0.006 美元。国内定价见发布说明。",
          "noteEn": "International API access is forthcoming. Announced cached input is $0.006 per million tokens. See the release notes for rates in China."
        }
      ]
    },
    "claude-opus-5-6": {
      "checkedAt": "2026-12-22",
      "variants": [
        {
          "name": "Claude Opus 5.6",
          "currency": "USD",
          "tiers": [
            {
              "input": 4,
              "output": 20,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://platform.claude.com/docs/en/models/opus-5-6/overview"
          ]
        }
      ]
    },
    "claude-sonnet-5-6": {
      "checkedAt": "2026-12-22",
      "variants": [
        {
          "name": "Claude Sonnet 5.6",
          "currency": "USD",
          "tiers": [
            {
              "input": 2,
              "output": 10,
              "label": "标准 API",
              "labelEn": "Standard API"
            }
          ],
          "sources": [
            "https://platform.claude.com/docs/en/models/sonnet-5-6/overview"
          ]
        }
      ]
    },
    "subq-savant-1-5": {
      "checkedAt": "2026-12-22",
      "variants": [
        {
          "name": "SubQ Savant 1.5",
          "currency": "USD",
          "tiers": [
            {
              "input": 0.05,
              "output": 0.25,
              "label": "文本优惠价",
              "labelEn": "Promotional text rates",
              "validUntil": "2026-12-27"
            }
          ],
          "sources": [
            "https://docs.subq.ai/using-the-api/models/",
            "https://subq.ai/subq-savant-1-5"
          ],
          "promotional": true,
          "note": "优惠截至太平洋时间 12 月 27 日 23:59。优惠期间图片输入为每百万 token 0.10 美元，缓存输入为 0.005 美元。常规文本输入和输出分别为 0.10 和 0.50 美元。",
          "noteEn": "The promotion ends December 27 at 11:59 pm PST. Promotional image and cached input cost $0.10 and $0.005 per million tokens. Standard text rates are $0.10 for input and $0.50 for output."
        }
      ]
    },
    "hunyuan-hy4-1-flash": {
      "checkedAt": "2026-12-24",
      "variants": [
        {
          "name": "Hy4.1 flash · TokenHub",
          "currency": "CNY",
          "tiers": [
            {
              "label": "标准价",
              "labelEn": "Standard",
              "input": 0.5,
              "output": 2
            }
          ],
          "sources": [
            "https://hunyuan.tencent.com/model/hy-model/update-log",
            "https://cloud.tencent.com/document/product/1823/130055"
          ],
          "note": "沿用 Hy4 flash 的标准价，缓存命中输入每百万 token 为 ¥0.02。",
          "noteEn": "Same rates as Hy4 flash. Cached input costs ¥0.02 per million tokens."
        }
      ]
    }
  }
});
