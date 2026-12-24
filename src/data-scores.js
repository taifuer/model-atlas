// Curated public benchmark snapshot. Exact configurations only; not launch scores.
window.MODEL_ATLAS_SCORES = Object.freeze({
  "checkedAt": "2026-12-24",
  "benchmarks": {
    "aa": {
      "name": "Artificial Analysis Intelligence Index",
      "version": "5.1",
      "source": "https://artificialanalysis.ai/leaderboards/models",
      "methodology": "https://artificialanalysis.ai/methodology/intelligence-benchmarking",
      "checkedAt": "2026-12-24"
    },
    "arena": {
      "name": "Arena Text · Overall · Style Control",
      "publishedAt": "2026-12-23",
      "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
      "category": "text-overall",
      "adjustments": "style-control",
      "checkedAt": "2026-12-24"
    },
    "agent": {
      "name": "Agent Arena · Capability",
      "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest",
      "publishedAt": "2026-12-23",
      "checkedAt": "2026-12-24",
      "category": "overall"
    },
    "t2v": {
      "name": "AA-Video-T2V",
      "version": "2.1",
      "source": "https://artificialanalysis.ai/video/leaderboard/text-to-video",
      "audio": true,
      "checkedAt": "2026-12-24"
    },
    "i2v": {
      "name": "AA-Video-I2V",
      "version": "2.1",
      "source": "https://artificialanalysis.ai/video/leaderboard/image-to-video",
      "audio": true,
      "checkedAt": "2026-12-24"
    },
    "coding": {
      "name": "Artificial Analysis Coding Agent Index",
      "version": "2.1",
      "source": "https://artificialanalysis.ai/agents/coding-agents",
      "methodology": "https://artificialanalysis.ai/methodology/coding-agents-benchmarking",
      "checkedAt": "2026-12-24"
    }
  },
  "cardScopes": {
    "claude-fable-5-1": "variant",
    "gpt-6-sol-luna": "variant",
    "mimo-v2-6": "variant",
    "muse-wonder": "variant",
    "nemotron-3-5-vl-bolt": "variant",
    "deepseek-v4-1-flash": "snapshot",
    "deepseek-v4-1-flash-1017": "snapshot",
    "ling-3-1-flash-1019": "snapshot",
    "mistral-large-4-preview": "snapshot",
    "claude-fable-5-2": "variant",
    "lfm-3": "variant",
    "glm-5-4": "configuration",
    "qwen-4-35b-a3b": "configuration",
    "minimax-m4": "configuration",
    "gpt-6-3-astra": "configuration",
    "muse-ember-1-1": "configuration",
    "mimo-v2-5": "variant",
    "gemini-3-6-flash": "variant",
    "claude-fable-5": "variant",
    "deepseek-v4-1-flash-1214": "snapshot",
    "gemini-helium": "configuration",
    "muse-glimmer-1-5": "configuration",
    "muse-glimmer": "configuration",
    "mistral-5": "variant"
  },
  "entries": {
    "claude-opus-5-5": {
      "aa": {
        "model": "Claude Opus 5.5 (max with fallback)",
        "score": 55,
        "source": "https://artificialanalysis.ai/models/claude-opus-5-5",
        "checkedAt": "2026-12-24",
        "modelPageOnly": true
      },
      "arena": {
        "model": "Claude Opus 5.5 (High)",
        "score": 1503,
        "confidenceInterval": 5,
        "votes": 24972,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24"
      },
      "agent": {
        "model": "Claude Opus 5.5 (Max)",
        "score": 1388,
        "sourceRank": 3,
        "confidenceInterval": 28,
        "sessions": 10107,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest",
        "additionalResults": [
          {
            "model": "Claude Opus 5.5 (High)",
            "score": 1287,
            "sourceRank": 10,
            "confidenceInterval": 15,
            "sessions": 21175,
            "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
          }
        ]
      }
    },
    "claude-sonnet-5-5": {
      "aa": {
        "model": "Claude Sonnet 5.5 (max with fallback)",
        "score": 52,
        "source": "https://artificialanalysis.ai/models/claude-sonnet-5-5",
        "checkedAt": "2026-12-24",
        "modelPageOnly": true
      },
      "arena": {
        "model": "Claude Sonnet 5.5 (xHigh)",
        "score": 1473,
        "confidenceInterval": 5,
        "votes": 23629,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24"
      },
      "agent": {
        "model": "Claude Sonnet 5.5 (Max)",
        "score": 1290,
        "sourceRank": 9,
        "confidenceInterval": 40,
        "sessions": 6104,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest",
        "additionalResults": [
          {
            "model": "Claude Sonnet 5.5 (High)",
            "score": 1231,
            "sourceRank": 18,
            "confidenceInterval": 28,
            "sessions": 9300,
            "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
          }
        ]
      }
    },
    "claude-fable-5-1": {
      "aa": {
        "model": "Claude Fable 5.1 (max with fallback)",
        "score": 49,
        "source": "https://artificialanalysis.ai/models/claude-fable-5-1",
        "checkedAt": "2026-12-16",
        "archived": true,
        "version": "5.0.2"
      },
      "arena": {
        "model": "Claude Fable 5.1 (Max)",
        "score": 1501,
        "confidenceInterval": 5,
        "votes": 27750,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24"
      },
      "agent": {
        "model": "Claude Fable 5.1 (Max)",
        "score": 1253,
        "sourceRank": 14,
        "confidenceInterval": 29,
        "sessions": 11824,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "gpt-6-astra": {
      "aa": {
        "model": "GPT-6 Astra (max)",
        "score": 57,
        "source": "https://artificialanalysis.ai/models/gpt-6-astra",
        "checkedAt": "2026-12-16",
        "archived": true,
        "version": "5.0.2"
      },
      "arena": {
        "model": "GPT-6 Astra (Max)",
        "score": 1478,
        "confidenceInterval": 5,
        "votes": 26911,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24"
      },
      "agent": {
        "model": "GPT-6 Astra (Max)",
        "score": 1257,
        "sourceRank": 13,
        "confidenceInterval": 28,
        "sessions": 12196,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "gpt-6-1-sol": {
      "aa": {
        "model": "GPT-6.1 Sol (max)",
        "score": 55,
        "source": "https://artificialanalysis.ai/models/gpt-6-1-sol",
        "checkedAt": "2026-12-16",
        "archived": true,
        "version": "5.0.2"
      },
      "arena": {
        "model": "GPT-6.1 Sol (Max)",
        "score": 1482,
        "confidenceInterval": 5,
        "votes": 21801,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24"
      },
      "agent": {
        "model": "GPT-6.1 Sol (Max)",
        "score": 1234,
        "sourceRank": 17,
        "confidenceInterval": 14,
        "sessions": 28099,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest",
        "additionalResults": [
          {
            "model": "GPT-6.1 Sol (Medium)",
            "score": 1203,
            "sourceRank": 23,
            "confidenceInterval": 12,
            "sessions": 28601,
            "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
          }
        ]
      }
    },
    "gemini-4-argon": {
      "aa": {
        "model": "Gemini 4 Argon (high)",
        "score": 51,
        "source": "https://artificialanalysis.ai/models/gemini-4-argon",
        "checkedAt": "2026-12-16",
        "archived": true,
        "version": "5.0.2"
      },
      "arena": {
        "model": "Gemini 4 Argon (High)",
        "score": 1523,
        "confidenceInterval": 5,
        "votes": 44301,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24"
      },
      "agent": {
        "model": "Gemini 4 Argon (High)",
        "score": 1227,
        "sourceRank": 19,
        "confidenceInterval": 11,
        "sessions": 40943,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "muse-spark-1-3": {
      "aa": {
        "model": "Muse Spark 1.3 (max)",
        "score": 37,
        "source": "https://artificialanalysis.ai/models/muse-spark-1-3",
        "checkedAt": "2026-12-16",
        "archived": true,
        "version": "5.0.2"
      },
      "arena": {
        "model": "Muse Spark 1.3 (Max)",
        "score": 1498,
        "confidenceInterval": 4,
        "votes": 40468,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24"
      },
      "agent": {
        "model": "Muse Spark 1.3 (Max)",
        "score": 1115,
        "sourceRank": 36,
        "confidenceInterval": 10,
        "sessions": 60496,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "grok-4-7": {
      "aa": {
        "model": "Grok 4.7 (xhigh)",
        "score": 34,
        "source": "https://artificialanalysis.ai/models/grok-4-7",
        "checkedAt": "2026-12-24"
      },
      "arena": {
        "model": "Grok 4.7 (xHigh)",
        "score": 1442,
        "confidenceInterval": 5,
        "votes": 35765,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24"
      },
      "agent": {
        "model": "Grok 4.7 (xHigh)",
        "score": 1101,
        "sourceRank": 44,
        "confidenceInterval": 20,
        "sessions": 13521,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "mimo-v2-6": {
      "aa": {
        "model": "MiMo-V2.6-Pro",
        "score": 27,
        "source": "https://artificialanalysis.ai/models/mimo-v2-6-pro",
        "checkedAt": "2026-12-24",
        "priceVariant": "mimo-v2.6-pro"
      },
      "arena": {
        "model": "MiMo-V2.6-Pro",
        "score": 1481,
        "confidenceInterval": 10,
        "votes": 4025,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24",
        "priceVariant": "mimo-v2.6-pro"
      },
      "agent": {
        "model": "MiMo-V2.6-Pro",
        "score": 1108,
        "sourceRank": 38,
        "confidenceInterval": 7,
        "sessions": 81560,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest",
        "priceVariant": "mimo-v2.6-pro",
        "contextVariant": null,
        "additionalResults": [
          {
            "model": "MiMo-V2.6-Flash",
            "score": 1092,
            "sourceRank": 49,
            "confidenceInterval": 5,
            "sessions": 164901,
            "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest",
            "priceVariant": "mimo-v2.6-flash",
            "contextVariant": null
          }
        ]
      }
    },
    "qwen-3-8-max-0902": {
      "aa": {
        "model": "Qwen3.8 Max (0902)",
        "score": 34,
        "source": "https://artificialanalysis.ai/models/qwen3-8-max",
        "checkedAt": "2026-12-16",
        "archived": true,
        "version": "5.0.2"
      }
    },
    "glm-5-3": {
      "aa": {
        "model": "GLM-5.3 (max)",
        "score": 32,
        "source": "https://artificialanalysis.ai/models/glm-5-3",
        "checkedAt": "2026-12-16",
        "archived": true,
        "version": "5.0.2"
      },
      "arena": {
        "model": "GLM-5.3 (Max)",
        "score": 1482,
        "confidenceInterval": 4,
        "votes": 44214,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24"
      },
      "agent": {
        "model": "GLM-5.3 (Max)",
        "score": 1102,
        "sourceRank": 43,
        "confidenceInterval": 14,
        "sessions": 62367,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "step-5-preview": {
      "aa": {
        "model": "Step 5 Preview",
        "score": 29,
        "source": "https://artificialanalysis.ai/models/step-5-preview",
        "checkedAt": "2026-12-16",
        "archived": true,
        "version": "5.0.2"
      },
      "agent": {
        "model": "Step 5 Preview",
        "score": 1047,
        "sourceRank": 62,
        "confidenceInterval": 20,
        "sessions": 12359,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "kimi-k3": {
      "arena": {
        "model": "Kimi K3 (Max)",
        "score": 1488,
        "confidenceInterval": 4,
        "votes": 53361,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24"
      },
      "agent": {
        "model": "Kimi K3 (Max)",
        "score": 1100,
        "sourceRank": 46,
        "confidenceInterval": 10,
        "sessions": 100324,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "glm-5-3-flash": {
      "aa": {
        "model": "GLM-5.3-Flash (Max)",
        "score": 26,
        "source": "https://artificialanalysis.ai/models/glm-5-3-flash",
        "checkedAt": "2026-12-24",
        "note": "AA 模型页将 Max 列为默认推理档位。",
        "noteEn": "AA lists Max as the default reasoning effort on its model page."
      },
      "arena": {
        "model": "GLM-5.3-Flash",
        "score": 1475,
        "confidenceInterval": 4,
        "votes": 78357,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24"
      },
      "agent": {
        "model": "GLM-5.3-Flash",
        "score": 1068,
        "sourceRank": 56,
        "confidenceInterval": 11,
        "sessions": 70846,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "gemini-3-8-flash": {
      "aa": {
        "model": "Gemini 3.8 Flash (high)",
        "score": 31,
        "source": "https://artificialanalysis.ai/models/gemini-3-8-flash",
        "checkedAt": "2026-12-16",
        "archived": true,
        "version": "5.0.2"
      },
      "arena": {
        "model": "Gemini 3.8 Flash (High)",
        "score": 1498,
        "confidenceInterval": 4,
        "votes": 124009,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24"
      },
      "agent": {
        "model": "Gemini 3.8 Flash (High)",
        "score": 1106,
        "sourceRank": 39,
        "confidenceInterval": 12,
        "sessions": 36944,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "deepseek-v4-1-flash": {
      "arena": {
        "model": "DeepSeek-V4.1-Flash-20260910 (Max)",
        "score": 1474,
        "confidenceInterval": 6,
        "votes": 13471,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/tree/f6bfae69b6574261bc12ef1d80622d4cdfbde3bd/text_style_control",
        "checkedAt": "2026-12-12",
        "note": "历史成绩，受测版本为 20260910。12 月 15 日的文本总榜已不再列出该版本。",
        "noteEn": "Archived score for the 20260910 checkpoint. The December 15 text leaderboard no longer lists it.",
        "publishedAt": "2026-11-22",
        "archived": true
      }
    },
    "deepseek-v4-1-flash-1017": {
      "aa": {
        "model": "DeepSeek V4.1 Flash 1017 (max)",
        "score": 31,
        "source": "https://artificialanalysis.ai/models/deepseek-v4-1-flash-1017",
        "checkedAt": "2026-12-24",
        "note": "对应 2026 年 10 月 17 日的 1017 快照。",
        "noteEn": "Evaluated on the October 17, 2026 (1017) checkpoint.",
        "modelPageOnly": true
      },
      "agent": {
        "model": "DeepSeek-V4.1-Flash-20261017 (Max)",
        "score": 1103,
        "sourceRank": 40,
        "confidenceInterval": 5,
        "sessions": 160731,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "deepseek-v4-pro-0813": {
      "aa": {
        "model": "DeepSeek V4 Pro 0813 (max)",
        "score": 23,
        "source": "https://artificialanalysis.ai/models/deepseek-v4-pro",
        "checkedAt": "2026-12-16",
        "archived": true,
        "version": "5.0.2"
      },
      "arena": {
        "model": "DeepSeek-V4-Pro (High, 20260813)",
        "score": 1464,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24",
        "confidenceInterval": 7,
        "votes": 9453
      }
    },
    "minimax-m3": {
      "aa": {
        "model": "MiniMax-M3",
        "score": 19,
        "source": "https://artificialanalysis.ai/models/minimax-m3",
        "checkedAt": "2026-12-16",
        "archived": true,
        "version": "5.0.2"
      },
      "arena": {
        "model": "MiniMax-M3",
        "score": 1432,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24",
        "confidenceInterval": 3,
        "votes": 86968
      },
      "agent": {
        "model": "MiniMax-M3",
        "score": 952,
        "sourceRank": 74,
        "confidenceInterval": 20,
        "sessions": 25878,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "gpt-6-sol-luna": {
      "arena": {
        "model": "GPT-6 Sol (Max)",
        "score": 1460,
        "confidenceInterval": 5,
        "votes": 29574,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24",
        "priceVariant": "gpt-6-sol"
      },
      "agent": {
        "model": "GPT-6 Sol (Max)",
        "score": 1176,
        "sourceRank": 26,
        "confidenceInterval": 22,
        "sessions": 11143,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest",
        "priceVariant": "gpt-6-sol",
        "contextVariant": "gpt-6-sol",
        "additionalResults": [
          {
            "model": "GPT-6 Luna (Max)",
            "score": 1092,
            "sourceRank": 48,
            "confidenceInterval": 5,
            "sessions": 279387,
            "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest",
            "priceVariant": "gpt-6-luna",
            "contextVariant": "gpt-6-luna"
          },
          {
            "model": "GPT-6 Luna (Medium)",
            "score": 1050,
            "sourceRank": 61,
            "confidenceInterval": 4,
            "sessions": 266880,
            "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest",
            "priceVariant": "gpt-6-luna",
            "contextVariant": "gpt-6-luna"
          },
          {
            "model": "GPT-6 Luna (Low)",
            "score": 1013,
            "sourceRank": 66,
            "confidenceInterval": 5,
            "sessions": 146985,
            "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest",
            "priceVariant": "gpt-6-luna",
            "contextVariant": "gpt-6-luna"
          }
        ]
      },
      "aa": {
        "model": "GPT-6 Luna (Max)",
        "score": 24,
        "source": "https://artificialanalysis.ai/models/gpt-6-luna",
        "checkedAt": "2026-12-24",
        "contextVariant": "gpt-6-luna",
        "priceVariant": "gpt-6-luna"
      }
    },
    "claude-haiku-5-5": {
      "aa": {
        "model": "Claude Haiku 5.5 (max)",
        "score": 34,
        "source": "https://artificialanalysis.ai/models/claude-haiku-5-5",
        "checkedAt": "2026-12-24"
      },
      "agent": {
        "model": "Claude Haiku 5.5 (High)",
        "score": 1111,
        "sourceRank": 37,
        "confidenceInterval": 12,
        "sessions": 30542,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "mistral-large-4-preview": {
      "aa": {
        "model": "Mistral Large 4 (high)",
        "score": 24,
        "source": "https://artificialanalysis.ai/models/mistral-large-4",
        "checkedAt": "2026-12-24",
        "note": "对应正式发布的 Mistral Large 4（high），不代表 10 月 6 日原始预览配置的成绩。",
        "noteEn": "Result for the released Mistral Large 4 (high), not the original October 6 preview configuration."
      },
      "arena": {
        "model": "Mistral Large 4",
        "score": 1423,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24",
        "confidenceInterval": 6,
        "votes": 20496
      },
      "agent": {
        "model": "Mistral Large 4",
        "score": 1025,
        "sourceRank": 65,
        "confidenceInterval": 21,
        "sessions": 7297,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "ling-3-1-flash-1019": {
      "aa": {
        "model": "Ling 3.1 Flash 1019",
        "score": 30,
        "source": "https://artificialanalysis.ai/models/ling-3-1-flash",
        "checkedAt": "2026-12-16",
        "note": "评测对象为 1019 后训练版本。",
        "noteEn": "AA evaluated the 1019 post-trained checkpoint.",
        "archived": true,
        "version": "5.0.2"
      }
    },
    "muse-wonder": {
      "aa": {
        "model": "Muse Wonder Full (max)",
        "score": 46,
        "source": "https://artificialanalysis.ai/models/muse-wonder-full",
        "checkedAt": "2026-12-24",
        "contextVariant": "Muse Wonder Full",
        "priceVariant": null,
        "additionalResults": [
          {
            "model": "Muse Wonder (Max)",
            "score": 40,
            "source": "https://artificialanalysis.ai/models/muse-wonder",
            "checkedAt": "2026-12-24",
            "contextVariant": "Muse Wonder (muse-wonder-1.0)",
            "priceVariant": "muse-wonder-1.0"
          }
        ]
      },
      "arena": {
        "model": "Muse Wonder (Max)",
        "score": 1513,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24",
        "confidenceInterval": 5,
        "votes": 26526,
        "contextVariant": "Muse Wonder (muse-wonder-1.0)"
      },
      "agent": {
        "model": "Muse Wonder (Max)",
        "score": 1121,
        "sourceRank": 35,
        "confidenceInterval": 16,
        "sessions": 14368,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest",
        "contextVariant": "Muse Wonder (muse-wonder-1.0)"
      }
    },
    "muse-spark-open": {
      "aa": {
        "model": "Muse Spark Open (xhigh)",
        "score": 25,
        "source": "https://artificialanalysis.ai/models/muse-spark-open",
        "checkedAt": "2026-12-16",
        "archived": true,
        "version": "5.0.2"
      }
    },
    "reflection-beam-1": {
      "aa": {
        "model": "Beam 1.0",
        "score": 15,
        "source": "https://artificialanalysis.ai/models/reflection-beam",
        "checkedAt": "2026-12-24"
      },
      "agent": {
        "model": "Beam 1.0 501B A23B",
        "score": 965,
        "sourceRank": 73,
        "confidenceInterval": 21,
        "sessions": 9056,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "nemotron-3-5-vl-bolt": {
      "aa": {
        "model": "Nemotron 3.5 Super VL",
        "score": 13,
        "source": "https://artificialanalysis.ai/models/nemotron-3-5-super-vl",
        "checkedAt": "2026-12-24",
        "contextVariant": "Nemotron 3.5 Super VL 120B-A12B"
      },
      "agent": {
        "model": "NVIDIA-Nemotron-3.5-Super-VL-120B-A12B (NVFP4)",
        "score": 881,
        "sourceRank": 77,
        "confidenceInterval": 8,
        "sessions": 52736,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest",
        "contextVariant": "Nemotron 3.5 Super VL 120B-A12B"
      }
    },
    "minimax-m3-1-flash": {
      "aa": {
        "model": "MiniMax-M3.1-Flash",
        "score": 29,
        "source": "https://artificialanalysis.ai/models/minimax-m3-1-flash",
        "checkedAt": "2026-12-16",
        "archived": true,
        "version": "5.0.2"
      },
      "agent": {
        "model": "MiniMax-M3.1-Flash",
        "score": 1045,
        "sourceRank": 63,
        "confidenceInterval": 15,
        "sessions": 14221,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "kimi-k3-1-pro": {
      "aa": {
        "model": "Kimi K3.1 Pro (Max)",
        "score": 43,
        "source": "https://artificialanalysis.ai/models/kimi-k3-1-pro",
        "checkedAt": "2026-12-24"
      },
      "arena": {
        "model": "Kimi K3.1 Pro (Max)",
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "score": 1481,
        "confidenceInterval": 6,
        "votes": 15305,
        "checkedAt": "2026-12-24"
      },
      "agent": {
        "model": "Kimi K3.1 Pro (Max)",
        "score": 1156,
        "sourceRank": 29,
        "confidenceInterval": 12,
        "sessions": 21719,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "gpt-6-1-terra": {
      "aa": {
        "model": "GPT-6.1 Terra (max)",
        "score": 47,
        "source": "https://artificialanalysis.ai/models/gpt-6-1-terra",
        "checkedAt": "2026-12-24"
      },
      "arena": {
        "model": "GPT-6.1 Terra (Max)",
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "score": 1475,
        "confidenceInterval": 7,
        "votes": 16513,
        "checkedAt": "2026-12-24"
      },
      "agent": {
        "model": "GPT-6.1 Terra (Max)",
        "score": 1236,
        "sourceRank": 16,
        "confidenceInterval": 11,
        "sessions": 33888,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest",
        "additionalResults": [
          {
            "model": "GPT-6.1 Terra (Medium)",
            "score": 1166,
            "sourceRank": 27,
            "confidenceInterval": 6,
            "sessions": 102741,
            "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
          }
        ]
      }
    },
    "gemini-4-carbon": {
      "aa": {
        "model": "Gemini 4 Carbon (high)",
        "score": 55,
        "source": "https://artificialanalysis.ai/models/gemini-4-carbon",
        "checkedAt": "2026-12-24"
      },
      "arena": {
        "model": "Gemini 4 Carbon (High)",
        "score": 1528,
        "confidenceInterval": 6,
        "votes": 13775,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24"
      },
      "agent": {
        "model": "Gemini 4 Carbon (High)",
        "score": 1314,
        "sourceRank": 7,
        "confidenceInterval": 8,
        "sessions": 61646,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "inkling-2-small": {
      "aa": {
        "model": "Inkling 2 Small",
        "score": 28,
        "source": "https://artificialanalysis.ai/models/inkling-2-small",
        "checkedAt": "2026-12-24"
      },
      "agent": {
        "model": "Inkling 2 Small",
        "score": 1103,
        "sourceRank": 42,
        "confidenceInterval": 8,
        "sessions": 50573,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "claude-fable-5-2": {
      "aa": {
        "model": "Claude Fable 5.2 (max with fallback)",
        "score": 62,
        "source": "https://artificialanalysis.ai/models/claude-fable-5-2",
        "checkedAt": "2026-12-24"
      },
      "arena": {
        "model": "Claude Fable 5.2 (Max)",
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "score": 1505,
        "confidenceInterval": 7,
        "votes": 11005,
        "checkedAt": "2026-12-24"
      },
      "agent": {
        "model": "Claude Fable 5.2 (Max)",
        "score": 1449,
        "sourceRank": 1,
        "confidenceInterval": 24,
        "sessions": 15316,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "muse-ember": {
      "aa": {
        "model": "Muse Ember (max)",
        "score": 36,
        "source": "https://artificialanalysis.ai/models/muse-ember",
        "checkedAt": "2026-12-16",
        "archived": true,
        "version": "5.0.2"
      },
      "arena": {
        "model": "Muse Ember 1.0 (Max)",
        "score": 1477,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24",
        "confidenceInterval": 6,
        "votes": 15270
      },
      "agent": {
        "model": "Muse Ember 1.0 (Max)",
        "score": 1103,
        "sourceRank": 41,
        "confidenceInterval": 5,
        "sessions": 269307,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "hunyuan-hy4": {
      "aa": {
        "model": "Tencent Hy4",
        "score": 32,
        "source": "https://artificialanalysis.ai/models/tencent-hy4",
        "checkedAt": "2026-12-24"
      },
      "agent": {
        "model": "Hy4",
        "score": 1146,
        "sourceRank": 33,
        "confidenceInterval": 10,
        "sessions": 38673,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "gemini-4-hydrogen": {
      "aa": {
        "model": "Gemini 4 Hydrogen (xhigh)",
        "score": 51,
        "source": "https://artificialanalysis.ai/models/gemini-4-hydrogen",
        "checkedAt": "2026-12-24"
      },
      "arena": {
        "model": "Gemini 4 Hydrogen (xHigh)",
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "score": 1495,
        "confidenceInterval": 6,
        "votes": 14901,
        "checkedAt": "2026-12-24"
      },
      "agent": {
        "model": "Gemini 4 Hydrogen (xHigh)",
        "score": 1265,
        "sourceRank": 12,
        "confidenceInterval": 15,
        "sessions": 17739,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "qwen-4-max": {
      "aa": {
        "model": "Qwen4 Max",
        "score": 39,
        "source": "https://artificialanalysis.ai/models/qwen4-max",
        "checkedAt": "2026-12-24"
      },
      "agent": {
        "model": "Qwen4-Max (xHigh)",
        "score": 1166,
        "sourceRank": 28,
        "confidenceInterval": 15,
        "sessions": 15506,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "gpt-6-2-astra": {
      "aa": {
        "model": "GPT-6.2 Astra (max)",
        "score": 62,
        "source": "https://artificialanalysis.ai/models/gpt-6-2-astra",
        "checkedAt": "2026-12-16",
        "archived": true,
        "version": "5.0.2"
      },
      "arena": {
        "model": "GPT-6.2 Astra (Max)",
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "score": 1459,
        "confidenceInterval": 6,
        "votes": 22225,
        "checkedAt": "2026-12-24"
      },
      "agent": {
        "model": "GPT-6.2 Astra (Max)",
        "score": 1247,
        "sourceRank": 15,
        "confidenceInterval": 18,
        "sessions": 13057,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "gpt-6-2-sol": {
      "aa": {
        "model": "GPT-6.2 Sol (max)",
        "score": 54,
        "source": "https://artificialanalysis.ai/models/gpt-6-2-sol",
        "checkedAt": "2026-12-24"
      },
      "arena": {
        "model": "GPT-6.2 Sol (Max)",
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "score": 1465,
        "confidenceInterval": 6,
        "votes": 24221,
        "checkedAt": "2026-12-24"
      },
      "agent": {
        "model": "GPT-6.2 Sol (Max)",
        "score": 1222,
        "sourceRank": 20,
        "confidenceInterval": 19,
        "sessions": 11917,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "lfm-3": {
      "aa": {
        "model": "LFM3-1.7B",
        "score": 6,
        "source": "https://artificialanalysis.ai/models/lfm3-1-7b",
        "checkedAt": "2026-12-16",
        "note": "此成绩对应 LFM3-1.7B 文本型号。",
        "noteEn": "This score is for the LFM3-1.7B text model.",
        "contextVariant": "LFM3-1.7B",
        "archived": true,
        "version": "5.0.2"
      }
    },
    "gemini-4-neon": {
      "aa": {
        "model": "Gemini 4 Neon (xhigh)",
        "source": "https://artificialanalysis.ai/models/gemini-4-neon",
        "score": 59,
        "checkedAt": "2026-12-24"
      },
      "arena": {
        "model": "Gemini 4 Neon (xHigh)",
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "score": 1517,
        "confidenceInterval": 6,
        "votes": 15732,
        "checkedAt": "2026-12-24"
      },
      "agent": {
        "model": "Gemini 4 Neon (xHigh)",
        "score": 1336,
        "sourceRank": 6,
        "confidenceInterval": 17,
        "sessions": 15676,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "inkling-2-mini": {
      "aa": {
        "model": "Inkling 2 Mini",
        "score": 19,
        "source": "https://artificialanalysis.ai/models/inkling-2-mini",
        "checkedAt": "2026-12-24"
      },
      "arena": {
        "model": "Inkling 2 Mini",
        "score": 1369,
        "confidenceInterval": 7,
        "votes": 11967,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24"
      },
      "agent": {
        "model": "Inkling 2 Mini",
        "score": 1007,
        "sourceRank": 67,
        "confidenceInterval": 16,
        "sessions": 12837,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "ling-3-2-air": {
      "aa": {
        "model": "Ling-3.2-air",
        "score": 23,
        "source": "https://artificialanalysis.ai/models/ling-3-2-air",
        "checkedAt": "2026-12-16",
        "archived": true,
        "version": "5.0.2"
      }
    },
    "step-5": {
      "aa": {
        "model": "Step 5",
        "score": 37,
        "source": "https://artificialanalysis.ai/models/step-5",
        "checkedAt": "2026-12-24"
      }
    },
    "minimax-m4": {
      "aa": {
        "model": "MiniMax-M4 (Max)",
        "score": 43,
        "source": "https://artificialanalysis.ai/models/minimax-m4",
        "checkedAt": "2026-12-24"
      },
      "arena": {
        "model": "MiniMax-M4",
        "score": 1456,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24",
        "confidenceInterval": 9,
        "votes": 4987
      },
      "agent": {
        "model": "MiniMax-M4",
        "score": 1214,
        "sourceRank": 22,
        "confidenceInterval": 17,
        "sessions": 21263,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "glm-5-4": {
      "aa": {
        "model": "GLM-5.4 (max)",
        "score": 37,
        "source": "https://artificialanalysis.ai/models/glm-5-4",
        "checkedAt": "2026-12-24"
      },
      "agent": {
        "model": "GLM-5.4 (Max)",
        "score": 1132,
        "sourceRank": 34,
        "confidenceInterval": 19,
        "sessions": 9068,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "amazon-ergo": {
      "aa": {
        "model": "Amazon Ergo",
        "score": 35,
        "source": "https://artificialanalysis.ai/models/amazon-ergo",
        "checkedAt": "2026-12-24"
      },
      "agent": {
        "model": "Ergo",
        "score": 1086,
        "sourceRank": 52,
        "confidenceInterval": 16,
        "sessions": 16758,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "ling-3-2-flash": {
      "aa": {
        "model": "Ling 3.2 Flash",
        "score": 30,
        "source": "https://artificialanalysis.ai/models/ling-3-2-flash",
        "checkedAt": "2026-12-24"
      }
    },
    "qwen-4-35b-a3b": {
      "aa": {
        "model": "Qwen4 35B A3B (xhigh)",
        "score": 24,
        "source": "https://artificialanalysis.ai/models/qwen4-35b-a3b",
        "checkedAt": "2026-12-24"
      },
      "agent": {
        "model": "Qwen4-35B-A3B",
        "score": 1090,
        "sourceRank": 50,
        "confidenceInterval": 19,
        "sessions": 9346,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "hunyuan-hy4-flash": {
      "aa": {
        "model": "Tencent Hy4 Flash",
        "score": 22,
        "source": "https://artificialanalysis.ai/models/tencent-hy4-flash",
        "checkedAt": "2026-12-24"
      },
      "agent": {
        "model": "Hy4 Flash",
        "score": 1057,
        "sourceRank": 58,
        "confidenceInterval": 15,
        "sessions": 13935,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "gpt-6-3-astra": {
      "aa": {
        "model": "GPT-6.3 Astra (max)",
        "score": 61,
        "source": "https://artificialanalysis.ai/models/gpt-6-3-astra",
        "checkedAt": "2026-12-24"
      },
      "arena": {
        "model": "GPT-6.3 Astra (Max)",
        "score": 1552,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24",
        "confidenceInterval": 10,
        "votes": 5305
      },
      "agent": {
        "model": "GPT-6.3 Astra (Max)",
        "score": 1395,
        "sourceRank": 2,
        "confidenceInterval": 26,
        "sessions": 9099,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest",
        "additionalResults": [
          {
            "model": "GPT-6.3 Astra (Medium)",
            "score": 1311,
            "sourceRank": 8,
            "confidenceInterval": 25,
            "sessions": 5851,
            "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
          }
        ]
      }
    },
    "muse-ember-1-1": {
      "aa": {
        "model": "Muse Ember 1.1 (max)",
        "score": 37,
        "source": "https://artificialanalysis.ai/models/muse-ember-1-1",
        "checkedAt": "2026-12-24"
      },
      "agent": {
        "model": "Muse Ember 1.1 (Max)",
        "score": 1089,
        "sourceRank": 51,
        "confidenceInterval": 10,
        "sessions": 40730,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "deepseek-v4-1-flash-1214": {
      "aa": {
        "model": "DeepSeek V4.1 Flash 1214 (Max)",
        "score": 40,
        "source": "https://artificialanalysis.ai/models/deepseek-v4-1-flash",
        "checkedAt": "2026-12-24",
        "note": "对应 2026 年 12 月 14 日的 1214 快照。",
        "noteEn": "Evaluated on the December 14, 2026 (1214) checkpoint."
      },
      "agent": {
        "model": "DeepSeek-V4.1-Flash-20261214 (Max)",
        "score": 1154,
        "sourceRank": 30,
        "confidenceInterval": 15,
        "sessions": 16508,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "deepseek-r1": {
      "arena": {
        "model": "DeepSeek-R1",
        "score": 1398,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24",
        "confidenceInterval": 5,
        "votes": 18524
      }
    },
    "deepseek-r1-0528": {
      "arena": {
        "model": "DeepSeek-R1 (0528)",
        "score": 1421,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24",
        "confidenceInterval": 6,
        "votes": 18145
      }
    },
    "deepseek-v3-1": {
      "arena": {
        "model": "DeepSeek-V3.1",
        "score": 1417,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24",
        "confidenceInterval": 6,
        "votes": 14551
      }
    },
    "deepseek-v3-2": {
      "arena": {
        "model": "DeepSeek-V3.2",
        "score": 1425,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24",
        "confidenceInterval": 4,
        "votes": 47593
      }
    },
    "claude-opus-4-5": {
      "arena": {
        "model": "Claude Opus 4.5 (High, 32K, 20251101)",
        "score": 1474,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24",
        "confidenceInterval": 4,
        "votes": 37148
      }
    },
    "claude-opus-4-6": {
      "arena": {
        "model": "Claude Opus 4.6 (High)",
        "score": 1503,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24",
        "confidenceInterval": 3,
        "votes": 83645
      }
    },
    "claude-opus-4-7": {
      "arena": {
        "model": "Claude Opus 4.7 (High)",
        "score": 1501,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24",
        "confidenceInterval": 4,
        "votes": 63704
      }
    },
    "claude-opus-4-8": {
      "arena": {
        "model": "Claude Opus 4.8 (High)",
        "score": 1482,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24",
        "confidenceInterval": 4,
        "votes": 62540
      }
    },
    "claude-opus-5": {
      "arena": {
        "model": "Claude Opus 5 (High)",
        "score": 1490,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24",
        "confidenceInterval": 4,
        "votes": 72699
      },
      "agent": {
        "model": "Claude Opus 5 (Max)",
        "score": 1188,
        "sourceRank": 24,
        "confidenceInterval": 22,
        "sessions": 17993,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "claude-fable-5": {
      "arena": {
        "model": "Claude Fable 5 (High)",
        "score": 1504,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24",
        "confidenceInterval": 4,
        "votes": 44934
      },
      "agent": {
        "model": "Claude Fable 5 (High)",
        "score": 1185,
        "sourceRank": 25,
        "confidenceInterval": 19,
        "sessions": 30316,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "claude-sonnet-5": {
      "arena": {
        "model": "Claude Sonnet 5 (High)",
        "score": 1461,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24",
        "confidenceInterval": 4,
        "votes": 52277
      },
      "agent": {
        "model": "Claude Sonnet 5 (High)",
        "score": 1098,
        "sourceRank": 47,
        "confidenceInterval": 21,
        "sessions": 23612,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "claude-sonnet-4-6": {
      "arena": {
        "model": "Claude Sonnet 4.6",
        "score": 1472,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24",
        "confidenceInterval": 4,
        "votes": 69494
      }
    },
    "gemini-3": {
      "arena": {
        "model": "Gemini 3 Pro",
        "score": 1486,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24",
        "confidenceInterval": 4,
        "votes": 41695
      }
    },
    "gemini-3-flash": {
      "arena": {
        "model": "Gemini 3 Flash",
        "score": 1473,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24",
        "confidenceInterval": 4,
        "votes": 31037
      }
    },
    "gemini-3-1": {
      "arena": {
        "model": "Gemini 3.1 Pro Preview",
        "score": 1487,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24",
        "confidenceInterval": 3,
        "votes": 131016
      },
      "agent": {
        "model": "Gemini 3.1 Pro Preview",
        "score": 997,
        "sourceRank": 69,
        "confidenceInterval": 28,
        "sessions": 42194,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "gemini-3-5-flash": {
      "arena": {
        "model": "Gemini 3.5 Flash (High)",
        "score": 1478,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24",
        "confidenceInterval": 4,
        "votes": 47049
      }
    },
    "gemini-3-6-flash": {
      "arena": {
        "model": "Gemini 3.6 Flash (High)",
        "score": 1483,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24",
        "confidenceInterval": 4,
        "votes": 34959
      }
    },
    "gemini-3-7-flash": {
      "arena": {
        "model": "Gemini 3.7 Flash (High)",
        "score": 1490,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24",
        "confidenceInterval": 5,
        "votes": 32750
      },
      "agent": {
        "model": "Gemini 3.7 Flash (High)",
        "score": 1052,
        "sourceRank": 60,
        "confidenceInterval": 14,
        "sessions": 43809,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "muse-spark": {
      "arena": {
        "model": "Muse Spark",
        "score": 1490,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24",
        "confidenceInterval": 6,
        "votes": 13914
      }
    },
    "muse-spark-1-1": {
      "arena": {
        "model": "Muse Spark 1.1",
        "score": 1491,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24",
        "confidenceInterval": 4,
        "votes": 44981
      }
    },
    "gpt-5-2": {
      "arena": {
        "model": "GPT-5.2 (High)",
        "score": 1437,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24",
        "confidenceInterval": 4,
        "votes": 49054
      }
    },
    "gpt-5-4": {
      "arena": {
        "model": "GPT-5.4 (High)",
        "score": 1475,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24",
        "confidenceInterval": 4,
        "votes": 63588
      }
    },
    "gpt-5-5": {
      "arena": {
        "model": "GPT-5.5 (High)",
        "score": 1481,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24",
        "confidenceInterval": 4,
        "votes": 67650
      }
    },
    "glm-4-7": {
      "arena": {
        "model": "GLM-4.7",
        "score": 1441,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24",
        "confidenceInterval": 6,
        "votes": 12127
      }
    },
    "glm-5": {
      "arena": {
        "model": "GLM-5",
        "score": 1457,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24",
        "confidenceInterval": 4,
        "votes": 28858
      }
    },
    "glm-5-1": {
      "arena": {
        "model": "GLM-5.1",
        "score": 1465,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24",
        "confidenceInterval": 4,
        "votes": 66360
      }
    },
    "glm-5-2": {
      "arena": {
        "model": "GLM-5.2 (Max)",
        "score": 1475,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24",
        "confidenceInterval": 4,
        "votes": 53502
      },
      "agent": {
        "model": "GLM-5.2 (Max)",
        "score": 1080,
        "sourceRank": 54,
        "confidenceInterval": 14,
        "sessions": 53489,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "kimi-k2-5": {
      "arena": {
        "model": "Kimi K2.5 (Thinking)",
        "score": 1449,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24",
        "confidenceInterval": 3,
        "votes": 73355
      }
    },
    "grok-4-5": {
      "arena": {
        "model": "Grok 4.5",
        "score": 1466,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24",
        "confidenceInterval": 4,
        "votes": 38685
      }
    },
    "grok-4-6": {
      "arena": {
        "model": "Grok 4.6 (High)",
        "score": 1456,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24",
        "confidenceInterval": 5,
        "votes": 34134
      },
      "agent": {
        "model": "Grok 4.6 (xHigh)",
        "score": 1076,
        "sourceRank": 55,
        "confidenceInterval": 21,
        "sessions": 20997,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "mimo-v2-5": {
      "arena": {
        "model": "MiMo-V2.5-Pro",
        "score": 1466,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24",
        "confidenceInterval": 4,
        "votes": 75993,
        "priceVariant": "mimo-v2.5-pro"
      }
    },
    "gemini-helium": {
      "aa": {
        "model": "Gemini Helium (Xhigh)",
        "score": 55,
        "source": "https://artificialanalysis.ai/models/gemini-helium",
        "checkedAt": "2026-12-24"
      },
      "arena": {
        "model": "Gemini Helium (xHigh)",
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "score": 1497,
        "checkedAt": "2026-12-24",
        "confidenceInterval": 10,
        "votes": 5525
      },
      "agent": {
        "model": "Gemini Helium (xHigh)",
        "score": 1283,
        "sourceRank": 11,
        "confidenceInterval": 23,
        "sessions": 8025,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "muse-glimmer-1-5": {
      "aa": {
        "model": "Muse Glimmer 1.5 (Xhigh)",
        "score": 31,
        "source": "https://artificialanalysis.ai/models/muse-glimmer-1-5",
        "checkedAt": "2026-12-24"
      }
    },
    "mistral-5": {
      "aa": {
        "model": "Mistral 5 Flash (Max)",
        "score": 37,
        "source": "https://artificialanalysis.ai/models/mistral-5-0-flash",
        "checkedAt": "2026-12-24",
        "priceVariant": "mistral-5-flash",
        "contextVariant": "mistral-5-flash",
        "additionalResults": [
          {
            "model": "Mistral 5 Nano (Max)",
            "score": 34,
            "source": "https://artificialanalysis.ai/models/mistral-5-0-nano",
            "checkedAt": "2026-12-24",
            "priceVariant": "mistral-5-nano",
            "contextVariant": "mistral-5-nano"
          }
        ]
      },
      "agent": {
        "model": "Mistral 5 Flash (max)",
        "score": 1152,
        "sourceRank": 31,
        "confidenceInterval": 19,
        "sessions": 9640,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest",
        "priceVariant": "mistral-5-flash",
        "contextVariant": "mistral-5-flash",
        "additionalResults": [
          {
            "model": "Mistral 5 Nano (max)",
            "score": 1085,
            "sourceRank": 53,
            "confidenceInterval": 16,
            "sessions": 13038,
            "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest",
            "priceVariant": "mistral-5-nano",
            "contextVariant": "mistral-5-nano"
          }
        ]
      },
      "arena": {
        "model": "Mistral 5 Flash (max)",
        "score": 1442,
        "confidenceInterval": 10,
        "votes": 4574,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "priceVariant": "mistral-5-flash",
        "contextVariant": "mistral-5-flash",
        "additionalResults": [
          {
            "model": "Mistral 5 Nano (max)",
            "score": 1421,
            "confidenceInterval": 11,
            "votes": 4542,
            "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
            "priceVariant": "mistral-5-nano",
            "contextVariant": "mistral-5-nano",
            "checkedAt": "2026-12-24"
          }
        ],
        "checkedAt": "2026-12-24"
      }
    },
    "muse-glimmer": {
      "aa": {
        "model": "Muse Glimmer (High)",
        "score": 6,
        "source": "https://artificialanalysis.ai/models/muse-glimmer",
        "checkedAt": "2026-12-24",
        "modelPageOnly": true
      },
      "arena": {
        "model": "Muse Glimmer",
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "score": 1426,
        "checkedAt": "2026-12-24",
        "confidenceInterval": 10,
        "votes": 3763
      }
    },
    "gpt-5-6": {
      "agent": {
        "model": "GPT-5.6 Sol (xHigh)",
        "score": 1147,
        "sourceRank": 32,
        "confidenceInterval": 17,
        "sessions": 28265,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest",
        "additionalResults": [
          {
            "model": "GPT-5.6 Terra (xHigh)",
            "score": 1066,
            "sourceRank": 57,
            "confidenceInterval": 13,
            "sessions": 32961,
            "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest",
            "contextVariant": null,
            "priceVariant": null
          }
        ]
      }
    },
    "qwen-3-8-max": {
      "agent": {
        "model": "Qwen3.8-Max",
        "score": 1100,
        "sourceRank": 45,
        "confidenceInterval": 10,
        "sessions": 59477,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "qwen-3-8": {
      "agent": {
        "model": "Qwen3.8-27B",
        "score": 1037,
        "sourceRank": 64,
        "confidenceInterval": 12,
        "sessions": 43806,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest",
        "contextVariant": "Qwen3.8-27B"
      }
    },
    "hunyuan-hy3": {
      "agent": {
        "model": "Hy3",
        "score": 1003,
        "sourceRank": 68,
        "confidenceInterval": 13,
        "sessions": 38285,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "qwen-3-7-max": {
      "agent": {
        "model": "Qwen3.7-Max",
        "score": 967,
        "sourceRank": 71,
        "confidenceInterval": 22,
        "sessions": 24528,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "mistral-medium-3-5": {
      "agent": {
        "model": "Mistral Medium 3.5",
        "score": 919,
        "sourceRank": 76,
        "confidenceInterval": 32,
        "sessions": 9268,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "muse-video-2": {
      "t2v": {
        "model": "Muse Video 2 (720p)",
        "score": 1262,
        "sourceRank": 2,
        "confidenceInterval": 13,
        "samples": 6289,
        "perMinute": 4.8,
        "source": "https://artificialanalysis.ai/video/leaderboard/text-to-video"
      },
      "i2v": {
        "model": "Muse Video 2 (720p)",
        "score": 1185,
        "sourceRank": 4,
        "confidenceInterval": 13,
        "samples": 6592,
        "perMinute": 4.8,
        "source": "https://artificialanalysis.ai/video/leaderboard/image-to-video"
      }
    },
    "pixverse-v7": {
      "t2v": {
        "model": "PixVerse V7",
        "score": 1208,
        "sourceRank": 4,
        "confidenceInterval": 13,
        "samples": 5956,
        "perMinute": 8.45,
        "source": "https://artificialanalysis.ai/video/leaderboard/text-to-video"
      },
      "i2v": {
        "model": "PixVerse V7",
        "score": 1186,
        "sourceRank": 3,
        "confidenceInterval": 13,
        "samples": 6422,
        "perMinute": 8.45,
        "source": "https://artificialanalysis.ai/video/leaderboard/image-to-video"
      }
    },
    "happywan": {
      "t2v": {
        "model": "HappyWan",
        "score": 1197,
        "sourceRank": 5,
        "confidenceInterval": 14,
        "samples": 4350,
        "perMinute": 12,
        "source": "https://artificialanalysis.ai/video/leaderboard/text-to-video"
      },
      "i2v": {
        "model": "HappyWan",
        "score": 1184,
        "sourceRank": 5,
        "confidenceInterval": 15,
        "samples": 3769,
        "perMinute": 12,
        "source": "https://artificialanalysis.ai/video/leaderboard/image-to-video"
      }
    },
    "wan-3-0-video": {
      "t2v": {
        "model": "Wan 3.0",
        "score": 1168,
        "sourceRank": 8,
        "confidenceInterval": 11,
        "samples": 10999,
        "perMinute": 12,
        "source": "https://artificialanalysis.ai/video/leaderboard/text-to-video"
      },
      "i2v": {
        "model": "Wan 3.0",
        "score": 1107,
        "sourceRank": 22,
        "confidenceInterval": 12,
        "samples": 9260,
        "perMinute": 12,
        "source": "https://artificialanalysis.ai/video/leaderboard/image-to-video"
      }
    },
    "minimax-h3": {
      "t2v": {
        "model": "MiniMax H3 (768p)",
        "score": 1162,
        "sourceRank": 9,
        "confidenceInterval": 11,
        "samples": 11139,
        "perMinute": 4.8,
        "source": "https://artificialanalysis.ai/video/leaderboard/text-to-video"
      },
      "i2v": {
        "model": "MiniMax H3 (768p)",
        "score": 1131,
        "sourceRank": 13,
        "confidenceInterval": 12,
        "samples": 9092,
        "perMinute": 4.8,
        "source": "https://artificialanalysis.ai/video/leaderboard/image-to-video"
      }
    },
    "seedance-2-5": {
      "t2v": {
        "model": "Dreamina Seedance 2.5",
        "score": 1152,
        "sourceRank": 11,
        "confidenceInterval": 11,
        "samples": 11037,
        "perMinute": 34.12,
        "source": "https://artificialanalysis.ai/video/leaderboard/text-to-video",
        "additionalResults": [
          {
            "model": "Dreamina Seedance 2.5 Flash (720p)",
            "score": 1117,
            "sourceRank": 24,
            "confidenceInterval": 13,
            "samples": 5074,
            "perMinute": 9,
            "source": "https://artificialanalysis.ai/video/leaderboard/text-to-video"
          }
        ]
      },
      "i2v": {
        "model": "Dreamina Seedance 2.5",
        "score": 1158,
        "sourceRank": 6,
        "confidenceInterval": 12,
        "samples": 9204,
        "perMinute": 34.12,
        "source": "https://artificialanalysis.ai/video/leaderboard/image-to-video",
        "additionalResults": [
          {
            "model": "Dreamina Seedance 2.5 Flash (720p)",
            "score": 1127,
            "sourceRank": 15,
            "confidenceInterval": 13,
            "samples": 5158,
            "perMinute": 9,
            "source": "https://artificialanalysis.ai/video/leaderboard/image-to-video"
          }
        ]
      }
    },
    "flux-3-max": {
      "t2v": {
        "model": "FLUX 3 Max",
        "score": 1150,
        "sourceRank": 12,
        "confidenceInterval": 12,
        "samples": 7465,
        "perMinute": 8.7,
        "source": "https://artificialanalysis.ai/video/leaderboard/text-to-video"
      },
      "i2v": {
        "model": "FLUX 3 Max",
        "score": 1065,
        "sourceRank": 27,
        "confidenceInterval": 12,
        "samples": 9324,
        "perMinute": 8.7,
        "source": "https://artificialanalysis.ai/video/leaderboard/image-to-video"
      }
    },
    "magi-2": {
      "t2v": {
        "model": "MAGI-2",
        "score": 1149,
        "sourceRank": 14,
        "confidenceInterval": 12,
        "samples": 7265,
        "perMinute": 4.8,
        "source": "https://artificialanalysis.ai/video/leaderboard/text-to-video"
      },
      "i2v": {
        "model": "MAGI-2",
        "score": 1156,
        "sourceRank": 7,
        "confidenceInterval": 12,
        "samples": 7649,
        "perMinute": 4.8,
        "source": "https://artificialanalysis.ai/video/leaderboard/image-to-video"
      }
    },
    "gemini-omni-1-2-flash": {
      "t2v": {
        "model": "Gemini Omni Flash 1.2",
        "score": 1149,
        "sourceRank": 13,
        "confidenceInterval": 11,
        "samples": 8553,
        "perMinute": 6.26,
        "source": "https://artificialanalysis.ai/video/leaderboard/text-to-video"
      },
      "i2v": {
        "model": "Gemini Omni Flash 1.2",
        "score": 1082,
        "sourceRank": 24,
        "confidenceInterval": 12,
        "samples": 7545,
        "perMinute": 6.26,
        "source": "https://artificialanalysis.ai/video/leaderboard/image-to-video"
      }
    },
    "kling-4": {
      "t2v": {
        "model": "Kling 4.0",
        "score": 1143,
        "sourceRank": 17,
        "confidenceInterval": 13,
        "samples": 5722,
        "perMinute": 12.6,
        "source": "https://artificialanalysis.ai/video/leaderboard/text-to-video"
      },
      "i2v": {
        "model": "Kling 4.0",
        "score": 1134,
        "sourceRank": 12,
        "confidenceInterval": 13,
        "samples": 5405,
        "perMinute": 12.6,
        "source": "https://artificialanalysis.ai/video/leaderboard/image-to-video"
      }
    },
    "seedance-2-0": {
      "t2v": {
        "model": "Dreamina Seedance 2.0",
        "score": 1136,
        "sourceRank": 18,
        "confidenceInterval": 11,
        "samples": 10115,
        "perMinute": 22.45,
        "source": "https://artificialanalysis.ai/video/leaderboard/text-to-video"
      },
      "i2v": {
        "model": "Dreamina Seedance 2.0",
        "score": 1139,
        "sourceRank": 10,
        "confidenceInterval": 12,
        "samples": 9240,
        "perMinute": 22.45,
        "source": "https://artificialanalysis.ai/video/leaderboard/image-to-video"
      }
    },
    "gemini-omni-1-1-flash": {
      "t2v": {
        "model": "Gemini Omni Flash 1.1",
        "score": 1119,
        "sourceRank": 22,
        "confidenceInterval": 11,
        "samples": 11441,
        "perMinute": 9.12,
        "source": "https://artificialanalysis.ai/video/leaderboard/text-to-video"
      },
      "i2v": {
        "model": "Gemini Omni Flash 1.1",
        "score": 1043,
        "sourceRank": 30,
        "confidenceInterval": 12,
        "samples": 9188,
        "perMinute": 9.12,
        "source": "https://artificialanalysis.ai/video/leaderboard/image-to-video"
      }
    },
    "pika-h3-flex": {
      "t2v": {
        "model": "Pika H3 Flex",
        "score": 1119,
        "sourceRank": 23,
        "confidenceInterval": 11,
        "samples": 8033,
        "perMinute": 2.1,
        "source": "https://artificialanalysis.ai/video/leaderboard/text-to-video"
      },
      "i2v": {
        "model": "Pika H3 Flex",
        "score": 1112,
        "sourceRank": 21,
        "confidenceInterval": 12,
        "samples": 7086,
        "perMinute": 2.1,
        "source": "https://artificialanalysis.ai/video/leaderboard/image-to-video"
      }
    },
    "kling-3": {
      "t2v": {
        "model": "Kling 3.0 Omni 1080p (Pro)",
        "score": 1012,
        "sourceRank": 33,
        "confidenceInterval": 11,
        "samples": 8553,
        "perMinute": 8.4,
        "source": "https://artificialanalysis.ai/video/leaderboard/text-to-video",
        "additionalResults": [
          {
            "model": "Kling 3.0 1080p (Pro)",
            "score": 1000,
            "sourceRank": 34,
            "confidenceInterval": 0,
            "samples": 9739,
            "perMinute": 10.08,
            "source": "https://artificialanalysis.ai/video/leaderboard/text-to-video"
          }
        ]
      },
      "i2v": {
        "model": "Kling 3.0 Omni 1080p (Pro)",
        "score": 1002,
        "sourceRank": 35,
        "confidenceInterval": 12,
        "samples": 7458,
        "perMinute": 8.4,
        "source": "https://artificialanalysis.ai/video/leaderboard/image-to-video",
        "additionalResults": [
          {
            "model": "Kling 3.0 1080p (Pro)",
            "score": 1000,
            "sourceRank": 36,
            "confidenceInterval": 0,
            "samples": 7431,
            "perMinute": 10.08,
            "source": "https://artificialanalysis.ai/video/leaderboard/image-to-video"
          }
        ]
      }
    },
    "veo-3-1": {
      "t2v": {
        "model": "Veo 3.1",
        "score": 962,
        "sourceRank": 37,
        "confidenceInterval": 12,
        "samples": 8248,
        "perMinute": 24,
        "source": "https://artificialanalysis.ai/video/leaderboard/text-to-video",
        "additionalResults": [
          {
            "model": "Veo 3.1 Fast",
            "score": 950,
            "sourceRank": 38,
            "confidenceInterval": 12,
            "samples": 9171,
            "perMinute": 7.2,
            "source": "https://artificialanalysis.ai/video/leaderboard/text-to-video"
          },
          {
            "model": "Veo 3.1 Lite",
            "score": 950,
            "sourceRank": 39,
            "confidenceInterval": 12,
            "samples": 8138,
            "perMinute": 4.8,
            "source": "https://artificialanalysis.ai/video/leaderboard/text-to-video"
          }
        ]
      },
      "i2v": {
        "model": "Veo 3.1",
        "score": 948,
        "sourceRank": 38,
        "confidenceInterval": 12,
        "samples": 7423,
        "perMinute": 24,
        "source": "https://artificialanalysis.ai/video/leaderboard/image-to-video",
        "additionalResults": [
          {
            "model": "Veo 3.1 Lite",
            "score": 933,
            "sourceRank": 39,
            "confidenceInterval": 13,
            "samples": 7279,
            "perMinute": 4.8,
            "source": "https://artificialanalysis.ai/video/leaderboard/image-to-video"
          },
          {
            "model": "Veo 3.1 Fast",
            "score": 927,
            "sourceRank": 41,
            "confidenceInterval": 13,
            "samples": 7299,
            "perMinute": 7.2,
            "source": "https://artificialanalysis.ai/video/leaderboard/image-to-video"
          }
        ]
      }
    },
    "muse-spark-1-2": {
      "arena": {
        "model": "Muse Spark 1.2 (xHigh)",
        "score": 1494,
        "confidenceInterval": 5,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24",
        "votes": 25359
      },
      "agent": {
        "model": "Muse Spark 1.2 (xHigh)",
        "score": 984,
        "confidenceInterval": 14,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest",
        "checkedAt": "2026-12-24",
        "sessions": 39198,
        "sourceRank": 70
      }
    },
    "claude-opus-5-6": {
      "aa": {
        "model": "Claude Opus 5.6 (max with fallback)",
        "score": 65,
        "source": "https://artificialanalysis.ai/models/claude-opus-5-6",
        "checkedAt": "2026-12-24"
      },
      "agent": {
        "model": "Claude Opus 5.6 (High)",
        "score": 1365,
        "confidenceInterval": 23,
        "sessions": 13773,
        "sourceRank": 4,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "claude-sonnet-5-6": {
      "aa": {
        "model": "Claude Sonnet 5.6 (max with fallback)",
        "score": 59,
        "source": "https://artificialanalysis.ai/models/claude-sonnet-5-6",
        "checkedAt": "2026-12-24"
      },
      "agent": {
        "model": "Claude Sonnet 5.6 (Max)",
        "score": 1341,
        "confidenceInterval": 24,
        "sessions": 12003,
        "sourceRank": 5,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      }
    },
    "kimi-k3-2-flash": {
      "aa": {
        "model": "Kimi K3.2 Flash (Max)",
        "score": 44,
        "source": "https://artificialanalysis.ai/models/kimi-k3-2-flash",
        "checkedAt": "2026-12-24"
      },
      "agent": {
        "model": "Kimi K3.2 Flash (Max)",
        "score": 1221,
        "confidenceInterval": 28,
        "sessions": 6280,
        "sourceRank": 21,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/agent_capability/latest"
      },
      "arena": {
        "model": "Kimi K3.2 Flash (Max)",
        "score": 1456,
        "confidenceInterval": 15,
        "votes": 1715,
        "source": "https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset/viewer/text_style_control/latest",
        "checkedAt": "2026-12-24"
      }
    },
    "subq-savant-1-5": {
      "aa": {
        "model": "SubQ Savant 1.5",
        "score": 38,
        "source": "https://artificialanalysis.ai/models/subq-savant-1-5",
        "checkedAt": "2026-12-24"
      }
    },
    "seedance-2-6": {
      "t2v": {
        "model": "Dreamina Seedance 2.6",
        "score": 1238,
        "sourceRank": 3,
        "confidenceInterval": 14,
        "samples": 4480,
        "perMinute": 37.32,
        "source": "https://artificialanalysis.ai/video/leaderboard/text-to-video"
      },
      "i2v": {
        "model": "Dreamina Seedance 2.6",
        "score": 1217,
        "sourceRank": 2,
        "confidenceInterval": 15,
        "samples": 4527,
        "perMinute": 37.32,
        "source": "https://artificialanalysis.ai/video/leaderboard/image-to-video"
      }
    },
    "kling-4-5-preview": {
      "t2v": {
        "model": "Kling 4.5 Preview",
        "score": 1269,
        "sourceRank": 1,
        "confidenceInterval": 15,
        "samples": 4842,
        "perMinute": 14.76,
        "source": "https://artificialanalysis.ai/video/leaderboard/text-to-video"
      },
      "i2v": {
        "model": "Kling 4.5 Preview",
        "score": 1246,
        "sourceRank": 1,
        "confidenceInterval": 15,
        "samples": 4942,
        "perMinute": 14.76,
        "source": "https://artificialanalysis.ai/video/leaderboard/image-to-video"
      }
    }
  },
  "agentEntries": {
    "perplexity-cli": {
      "model": "Perplexity CLI · Gemini 4 Carbon (high) + Claude Opus 5.5 critic (max)",
      "score": 60,
      "toolVersion": "2026.12.08",
      "cost": 10.92,
      "seconds": 3521,
      "source": "https://artificialanalysis.ai/agents/coding-agents/perplexity-cli",
      "name": "Artificial Analysis Coding Agent Index",
      "checkedAt": "2026-12-24"
    },
    "copilot-cli": {
      "model": "GitHub Copilot CLI · Copilot Fusion (max)",
      "score": 60,
      "toolVersion": "1.0.117",
      "cost": 4.13,
      "seconds": 1787,
      "source": "https://artificialanalysis.ai/agents/coding-agents/copilot-cli",
      "name": "Artificial Analysis Coding Agent Index",
      "checkedAt": "2026-12-24",
      "additionalResults": [
        {
          "model": "GitHub Copilot CLI · GLM-5.3-Flash (Max)",
          "score": 35,
          "toolVersion": "1.0.85",
          "cost": 0.47,
          "seconds": 4762,
          "source": "https://artificialanalysis.ai/agents/coding-agents/copilot-cli"
        },
        {
          "model": "GitHub Copilot CLI · GPT-6 Luna (Max)",
          "score": 21,
          "toolVersion": "1.0.85",
          "cost": 0.16,
          "seconds": 1597,
          "source": "https://artificialanalysis.ai/agents/coding-agents/copilot-cli"
        }
      ]
    },
    "antigravity-cli": {
      "model": "Antigravity CLI · Gemini 4 Neon (Xhigh)",
      "score": 59,
      "toolVersion": "1.5.8",
      "cost": 6.86,
      "seconds": 1829,
      "source": "https://artificialanalysis.ai/agents/coding-agents/antigravity-cli",
      "name": "Artificial Analysis Coding Agent Index",
      "checkedAt": "2026-12-24",
      "additionalResults": [
        {
          "model": "Antigravity CLI · Gemini 4 Carbon (High)",
          "score": 55,
          "toolVersion": "1.4.3",
          "cost": 9.75,
          "seconds": 2015,
          "source": "https://artificialanalysis.ai/agents/coding-agents/antigravity-cli"
        },
        {
          "model": "Antigravity CLI · Gemini 4 Neon (High)",
          "score": 55,
          "toolVersion": "1.5.8",
          "cost": 4.1,
          "seconds": 1398,
          "source": "https://artificialanalysis.ai/agents/coding-agents/antigravity-cli"
        },
        {
          "model": "Antigravity CLI · Gemini 4 Hydrogen (Xhigh)",
          "score": 52,
          "toolVersion": "1.5.8",
          "cost": 4.42,
          "seconds": 1922,
          "source": "https://artificialanalysis.ai/agents/coding-agents/antigravity-cli"
        },
        {
          "model": "Antigravity CLI · Gemini 4 Hydrogen (High)",
          "score": 50,
          "toolVersion": "1.5.8",
          "cost": 2.25,
          "seconds": 1140,
          "source": "https://artificialanalysis.ai/agents/coding-agents/antigravity-cli"
        },
        {
          "model": "Antigravity CLI · Gemini Helium (Xhigh)",
          "score": 50,
          "toolVersion": "1.6.0",
          "cost": 1.72,
          "seconds": 942,
          "source": "https://artificialanalysis.ai/agents/coding-agents/antigravity-cli"
        },
        {
          "model": "Antigravity CLI · Gemini Helium (High)",
          "score": 47,
          "toolVersion": "1.6.0",
          "cost": 1.27,
          "seconds": 829,
          "source": "https://artificialanalysis.ai/agents/coding-agents/antigravity-cli"
        },
        {
          "model": "Antigravity CLI · Gemini 4 Argon (High)",
          "score": 45,
          "toolVersion": "1.2.10",
          "cost": 9.47,
          "seconds": 2267,
          "source": "https://artificialanalysis.ai/agents/coding-agents/antigravity-cli"
        },
        {
          "model": "Antigravity CLI · Gemini Helium (Medium)",
          "score": 34,
          "toolVersion": "1.6.0",
          "cost": 0.63,
          "seconds": 500,
          "source": "https://artificialanalysis.ai/agents/coding-agents/antigravity-cli"
        },
        {
          "model": "Antigravity CLI · Gemini Helium (Low)",
          "score": 14,
          "toolVersion": "1.6.0",
          "cost": 0.22,
          "seconds": 232,
          "source": "https://artificialanalysis.ai/agents/coding-agents/antigravity-cli"
        }
      ]
    },
    "claude-code": {
      "model": "Claude Code · Claude Opus 5.6 (Max, Default Fallback)",
      "score": 60,
      "toolVersion": "2.1.348",
      "cost": 10.92,
      "seconds": 3913,
      "source": "https://artificialanalysis.ai/agents/coding-agents/claude-code",
      "name": "Artificial Analysis Coding Agent Index",
      "checkedAt": "2026-12-24",
      "additionalResults": [
        {
          "model": "Claude Code · Claude Opus 5.6 (Xhigh, Default Fallback)",
          "score": 60,
          "toolVersion": "2.1.348",
          "cost": 3.11,
          "seconds": 1457,
          "source": "https://artificialanalysis.ai/agents/coding-agents/claude-code"
        },
        {
          "model": "Claude Code · Claude Opus 5.6 (High, Default Fallback)",
          "score": 59,
          "toolVersion": "2.1.348",
          "cost": 2.06,
          "seconds": 1093,
          "source": "https://artificialanalysis.ai/agents/coding-agents/claude-code"
        },
        {
          "model": "Claude Code · Claude Fable 5.2 (High, Default Fallback)",
          "score": 58,
          "toolVersion": "2.1.291",
          "cost": 7.51,
          "seconds": 1879,
          "source": "https://artificialanalysis.ai/agents/coding-agents/claude-code"
        },
        {
          "model": "Claude Code · Claude Fable 5.2 (Xhigh, Default Fallback)",
          "score": 58,
          "toolVersion": "2.1.291",
          "cost": 15.47,
          "seconds": 3195,
          "source": "https://artificialanalysis.ai/agents/coding-agents/claude-code"
        },
        {
          "model": "Claude Code · Claude Opus 5.5 (Max, Default Fallback)",
          "score": 58,
          "toolVersion": "2.1.280",
          "cost": 12.61,
          "seconds": 3919,
          "source": "https://artificialanalysis.ai/agents/coding-agents/claude-code"
        },
        {
          "model": "Claude Code · Claude Opus 5.6 (Medium, Default Fallback)",
          "score": 58,
          "toolVersion": "2.1.348",
          "cost": 1.64,
          "seconds": 895,
          "source": "https://artificialanalysis.ai/agents/coding-agents/claude-code"
        },
        {
          "model": "Claude Code · Claude Opus 5.6 (Low, Default Fallback)",
          "score": 57,
          "toolVersion": "2.1.348",
          "cost": 1.56,
          "seconds": 803,
          "source": "https://artificialanalysis.ai/agents/coding-agents/claude-code"
        },
        {
          "model": "Claude Code · Claude Sonnet 5.6 (Max, Default Fallback)",
          "score": 57,
          "toolVersion": "2.1.351",
          "cost": 3.93,
          "seconds": 2527,
          "source": "https://artificialanalysis.ai/agents/coding-agents/claude-code"
        },
        {
          "model": "Claude Code · Claude Sonnet 5.6 (Xhigh, Default Fallback)",
          "score": 57,
          "toolVersion": "2.1.351",
          "cost": 1.68,
          "seconds": 1449,
          "source": "https://artificialanalysis.ai/agents/coding-agents/claude-code"
        },
        {
          "model": "Claude Code · Claude Fable 5.2 (Max, Default Fallback)",
          "score": 56,
          "toolVersion": "2.1.291",
          "cost": 44.22,
          "seconds": 7768,
          "source": "https://artificialanalysis.ai/agents/coding-agents/claude-code"
        },
        {
          "model": "Claude Code · Claude Sonnet 5.5 (Max, Default Fallback)",
          "score": 56,
          "toolVersion": "2.1.280",
          "cost": 11.4,
          "seconds": 5207,
          "source": "https://artificialanalysis.ai/agents/coding-agents/claude-code"
        },
        {
          "model": "Claude Code · Claude Sonnet 5.6 (High, Default Fallback)",
          "score": 54,
          "toolVersion": "2.1.351",
          "cost": 1.0,
          "seconds": 1057,
          "source": "https://artificialanalysis.ai/agents/coding-agents/claude-code"
        },
        {
          "model": "Claude Code · Claude Fable 5.2 (Medium, Default Fallback)",
          "score": 53,
          "toolVersion": "2.1.291",
          "cost": 2.89,
          "seconds": 908,
          "source": "https://artificialanalysis.ai/agents/coding-agents/claude-code"
        },
        {
          "model": "Claude Code · Claude Fable 5.1 (Max, Default Fallback)",
          "score": 52,
          "toolVersion": "2.1.259 / 2.1.263",
          "cost": 11.7,
          "seconds": 2181,
          "source": "https://artificialanalysis.ai/agents/coding-agents/claude-code"
        },
        {
          "model": "Claude Code · SubQ Savant 1.5",
          "score": 51,
          "toolVersion": "2.1.353",
          "cost": 0.5,
          "seconds": 1909,
          "source": "https://artificialanalysis.ai/agents/coding-agents/claude-code"
        },
        {
          "model": "Claude Code · Claude Sonnet 5.6 (Medium, Default Fallback)",
          "score": 50,
          "toolVersion": "2.1.351",
          "cost": 0.66,
          "seconds": 924,
          "source": "https://artificialanalysis.ai/agents/coding-agents/claude-code"
        },
        {
          "model": "Claude Code · Claude Fable 5.2 (Low, Default Fallback)",
          "score": 48,
          "toolVersion": "2.1.291",
          "cost": 2.49,
          "seconds": 801,
          "source": "https://artificialanalysis.ai/agents/coding-agents/claude-code"
        },
        {
          "model": "Claude Code · Claude Sonnet 5.6 (Low, Default Fallback)",
          "score": 48,
          "toolVersion": "2.1.351",
          "cost": 0.51,
          "seconds": 775,
          "source": "https://artificialanalysis.ai/agents/coding-agents/claude-code"
        },
        {
          "model": "Claude Code · Claude Opus 5.5 (Medium, Default Fallback)",
          "score": 47,
          "toolVersion": "2.1.280",
          "cost": 1.88,
          "seconds": 1042,
          "source": "https://artificialanalysis.ai/agents/coding-agents/claude-code"
        },
        {
          "model": "Claude Code · GLM-5.3-Flash (Max)",
          "score": 39,
          "toolVersion": "2.1.296",
          "cost": 0.58,
          "seconds": 4068,
          "source": "https://artificialanalysis.ai/agents/coding-agents/claude-code"
        },
        {
          "model": "Claude Code · Step 5 Preview",
          "score": 36,
          "toolVersion": "2.1.220",
          "cost": 5.99,
          "seconds": 3571,
          "source": "https://artificialanalysis.ai/agents/coding-agents/claude-code"
        },
        {
          "model": "Claude Code · Qwen3.8 Max",
          "score": 33,
          "toolVersion": "2.1.224 / 2.1.236 / 2.1.261 / 2.1.266",
          "cost": 4.03,
          "seconds": 4886,
          "source": "https://artificialanalysis.ai/agents/coding-agents/claude-code"
        },
        {
          "model": "Claude Code · Claude Haiku 5.5 (Max)",
          "score": 30,
          "toolVersion": "2.1.289",
          "cost": 2.25,
          "seconds": 4646,
          "source": "https://artificialanalysis.ai/agents/coding-agents/claude-code"
        },
        {
          "model": "Claude Code · Claude Sonnet 5.5 (Medium, Default Fallback)",
          "score": 29,
          "toolVersion": "2.1.280",
          "cost": 0.63,
          "seconds": 667,
          "source": "https://artificialanalysis.ai/agents/coding-agents/claude-code"
        },
        {
          "model": "Claude Code · GPT-6 Luna (Max)",
          "score": 22,
          "toolVersion": "2.1.318",
          "cost": 0.18,
          "seconds": 1381,
          "source": "https://artificialanalysis.ai/agents/coding-agents/claude-code"
        }
      ]
    },
    "codex-cli": {
      "model": "Codex · GPT-6.3 Astra (Max)",
      "score": 55,
      "toolVersion": "0.174.0",
      "cost": 6.2,
      "seconds": 1360,
      "source": "https://artificialanalysis.ai/agents/coding-agents/codex",
      "name": "Artificial Analysis Coding Agent Index",
      "checkedAt": "2026-12-24",
      "additionalResults": [
        {
          "model": "Codex · GPT-6.3 Astra (Xhigh)",
          "score": 54,
          "toolVersion": "0.174.0",
          "cost": 3.35,
          "seconds": 862,
          "source": "https://artificialanalysis.ai/agents/coding-agents/codex"
        },
        {
          "model": "Codex · GPT-6.3 Astra (High)",
          "score": 54,
          "toolVersion": "0.174.0",
          "cost": 2.15,
          "seconds": 631,
          "source": "https://artificialanalysis.ai/agents/coding-agents/codex"
        },
        {
          "model": "Codex · GPT-6.2 Astra (Max)",
          "score": 53,
          "toolVersion": "0.166.0",
          "cost": 5.12,
          "seconds": 1507,
          "source": "https://artificialanalysis.ai/agents/coding-agents/codex"
        },
        {
          "model": "Codex · GPT-6.2 Astra (Xhigh)",
          "score": 53,
          "toolVersion": "0.166.0",
          "cost": 3.2,
          "seconds": 992,
          "source": "https://artificialanalysis.ai/agents/coding-agents/codex"
        },
        {
          "model": "Codex · GPT-6 Astra (Max)",
          "score": 53,
          "toolVersion": "0.151.0 / 0.153.4",
          "cost": 7.63,
          "seconds": 1559,
          "source": "https://artificialanalysis.ai/agents/coding-agents/codex"
        },
        {
          "model": "Codex · GPT-6.2 Astra (High)",
          "score": 52,
          "toolVersion": "0.166.0",
          "cost": 2.37,
          "seconds": 947,
          "source": "https://artificialanalysis.ai/agents/coding-agents/codex"
        },
        {
          "model": "Codex · GPT-6.1 Sol (Max)",
          "score": 52,
          "toolVersion": "0.154.0",
          "cost": 1.51,
          "seconds": 1314,
          "source": "https://artificialanalysis.ai/agents/coding-agents/codex"
        },
        {
          "model": "Codex · GPT-6.3 Astra (Medium)",
          "score": 50,
          "toolVersion": "0.174.0",
          "cost": 1.05,
          "seconds": 484,
          "source": "https://artificialanalysis.ai/agents/coding-agents/codex"
        },
        {
          "model": "Codex · GPT-6.2 Sol (Xhigh)",
          "score": 50,
          "toolVersion": "0.166.0",
          "cost": 0.9,
          "seconds": 756,
          "source": "https://artificialanalysis.ai/agents/coding-agents/codex"
        },
        {
          "model": "Codex · GPT-6.2 Astra (Medium)",
          "score": 49,
          "toolVersion": "0.166.0",
          "cost": 1.2,
          "seconds": 695,
          "source": "https://artificialanalysis.ai/agents/coding-agents/codex"
        },
        {
          "model": "Codex · GPT-6.1 Terra (Max)",
          "score": 49,
          "toolVersion": "0.163.0 / 0.166.0",
          "cost": 1.53,
          "seconds": 1686,
          "source": "https://artificialanalysis.ai/agents/coding-agents/codex"
        },
        {
          "model": "Codex · GPT-6.2 Sol (Max)",
          "score": 49,
          "toolVersion": "0.166.0",
          "cost": 1.22,
          "seconds": 1051,
          "source": "https://artificialanalysis.ai/agents/coding-agents/codex"
        },
        {
          "model": "Codex · GPT-6.2 Sol (High)",
          "score": 47,
          "toolVersion": "0.166.0",
          "cost": 0.76,
          "seconds": 635,
          "source": "https://artificialanalysis.ai/agents/coding-agents/codex"
        },
        {
          "model": "Codex · GPT-6.2 Sol (Medium)",
          "score": 45,
          "toolVersion": "0.166.0",
          "cost": 0.57,
          "seconds": 506,
          "source": "https://artificialanalysis.ai/agents/coding-agents/codex"
        },
        {
          "model": "Codex · GPT-6.2 Sol (Low)",
          "score": 37,
          "toolVersion": "0.166.0",
          "cost": 0.33,
          "seconds": 432,
          "source": "https://artificialanalysis.ai/agents/coding-agents/codex"
        },
        {
          "model": "Codex · GPT-6.2 Astra (Low)",
          "score": 36,
          "toolVersion": "0.166.0",
          "cost": 0.7,
          "seconds": 469,
          "source": "https://artificialanalysis.ai/agents/coding-agents/codex"
        },
        {
          "model": "Codex · GPT-6.3 Astra (Low)",
          "score": 34,
          "toolVersion": "0.174.0",
          "cost": 0.52,
          "seconds": 364,
          "source": "https://artificialanalysis.ai/agents/coding-agents/codex"
        },
        {
          "model": "Codex · GLM-5.3-Flash (Max)",
          "score": 28,
          "toolVersion": "0.159.3",
          "cost": 0.59,
          "seconds": 5505,
          "source": "https://artificialanalysis.ai/agents/coding-agents/codex"
        },
        {
          "model": "Codex · GPT-6 Luna (Max)",
          "score": 26,
          "toolVersion": "0.154.0",
          "cost": 0.19,
          "seconds": 1412,
          "source": "https://artificialanalysis.ai/agents/coding-agents/codex"
        }
      ]
    },
    "deepseek-harness": {
      "model": "DeepSeek Harness · DeepSeek V4.1 Flash 1214 (Max)",
      "score": 49,
      "toolVersion": "0.3.0rc2",
      "cost": 0.43,
      "seconds": 1163,
      "source": "https://artificialanalysis.ai/agents/coding-agents/deepseek-harness",
      "name": "Artificial Analysis Coding Agent Index",
      "checkedAt": "2026-12-24",
      "additionalResults": [
        {
          "model": "DeepSeek Harness · DeepSeek V4.1 Flash 1214 (High)",
          "score": 47,
          "toolVersion": "0.3.0rc2",
          "cost": 0.36,
          "seconds": 1007,
          "source": "https://artificialanalysis.ai/agents/coding-agents/deepseek-harness"
        },
        {
          "model": "DeepSeek Harness · GLM-5.3-Flash (Max)",
          "score": 37,
          "toolVersion": "0.2.1rc2",
          "cost": 0.7,
          "seconds": 3850,
          "source": "https://artificialanalysis.ai/agents/coding-agents/deepseek-harness"
        },
        {
          "model": "DeepSeek Harness · DeepSeek V4.1 Flash 1017 (Max)",
          "score": 37,
          "toolVersion": "0.2.1rc2",
          "cost": 0.32,
          "seconds": 1887,
          "source": "https://artificialanalysis.ai/agents/coding-agents/deepseek-harness"
        },
        {
          "model": "DeepSeek Harness · GPT-6 Luna (Max)",
          "score": 22,
          "toolVersion": "0.2.1rc2",
          "cost": 0.36,
          "seconds": 1502,
          "source": "https://artificialanalysis.ai/agents/coding-agents/deepseek-harness"
        }
      ]
    },
    "kimi-cli-1": {
      "model": "Kimi Code CLI · Kimi K3.1 Pro (Max)",
      "score": 49,
      "toolVersion": "2.5.1",
      "cost": 2.94,
      "seconds": 2509,
      "source": "https://artificialanalysis.ai/agents/coding-agents/kimi-code-cli",
      "name": "Artificial Analysis Coding Agent Index",
      "checkedAt": "2026-12-24",
      "additionalResults": [
        {
          "model": "Kimi Code CLI · Kimi K3.1 Pro (High)",
          "score": 39,
          "toolVersion": "2.5.1",
          "cost": 2.5,
          "seconds": 1406,
          "source": "https://artificialanalysis.ai/agents/coding-agents/kimi-code-cli"
        },
        {
          "model": "Kimi Code CLI · GLM-5.3-Flash (Max)",
          "score": 37,
          "toolVersion": "0.43.0",
          "cost": 0.56,
          "seconds": 4469,
          "source": "https://artificialanalysis.ai/agents/coding-agents/kimi-code-cli"
        },
        {
          "model": "Kimi Code CLI · GPT-6 Luna (Max)",
          "score": 20,
          "toolVersion": "0.43.0",
          "cost": 0.34,
          "seconds": 2674,
          "source": "https://artificialanalysis.ai/agents/coding-agents/kimi-code-cli"
        }
      ]
    },
    "opencode-1": {
      "model": "OpenCode · GLM-5.3 (Max)",
      "score": 40,
      "toolVersion": "1.18.29",
      "cost": 5.41,
      "seconds": 3167,
      "source": "https://artificialanalysis.ai/agents/coding-agents/opencode",
      "name": "Artificial Analysis Coding Agent Index",
      "checkedAt": "2026-12-24"
    },
    "opencode-2": {
      "model": "OpenCode · GLM-5.3-Flash (Max)",
      "score": 39,
      "toolVersion": "2.0.30",
      "cost": 0.6,
      "seconds": 4355,
      "source": "https://artificialanalysis.ai/agents/coding-agents/opencode",
      "name": "Artificial Analysis Coding Agent Index",
      "checkedAt": "2026-12-24",
      "additionalResults": [
        {
          "model": "OpenCode · GPT-6 Luna (Max)",
          "score": 23,
          "toolVersion": "2.2.5",
          "cost": 0.16,
          "seconds": 1222,
          "source": "https://artificialanalysis.ai/agents/coding-agents/opencode"
        }
      ]
    },
    "zcode-open-source": {
      "model": "ZCode · GLM-5.3-Flash (Max)",
      "score": 37,
      "toolVersion": "3.18.2",
      "cost": 0.54,
      "seconds": 2734,
      "source": "https://artificialanalysis.ai/agents/coding-agents/zcode",
      "name": "Artificial Analysis Coding Agent Index",
      "checkedAt": "2026-12-24",
      "additionalResults": [
        {
          "model": "ZCode · GPT-6 Luna (Max)",
          "score": 21,
          "toolVersion": "3.18.2",
          "cost": 0.98,
          "seconds": 4540,
          "source": "https://artificialanalysis.ai/agents/coding-agents/zcode"
        }
      ]
    },
    "qwen-code": {
      "model": "Qwen Code · GLM-5.3-Flash (Max)",
      "score": 35,
      "toolVersion": "0.26.9",
      "cost": 0.54,
      "seconds": 5269,
      "source": "https://artificialanalysis.ai/agents/coding-agents",
      "name": "Artificial Analysis Coding Agent Index",
      "checkedAt": "2026-12-24",
      "additionalResults": [
        {
          "model": "Qwen Code · GPT-6 Luna (Max)",
          "score": 17,
          "toolVersion": "0.26.9",
          "cost": 0.17,
          "seconds": 1839,
          "source": "https://artificialanalysis.ai/agents/coding-agents"
        }
      ]
    },
    "pi-agent": {
      "model": "Pi · GLM-5.3-Flash (Max)",
      "score": 30,
      "toolVersion": "0.99.1",
      "cost": 0.41,
      "seconds": 3450,
      "source": "https://artificialanalysis.ai/agents/coding-agents",
      "name": "Artificial Analysis Coding Agent Index",
      "checkedAt": "2026-12-24",
      "additionalResults": [
        {
          "model": "Pi · GPT-6 Luna (Max)",
          "score": 21,
          "toolVersion": "0.99.1",
          "cost": 0.11,
          "seconds": 1136,
          "source": "https://artificialanalysis.ai/agents/coding-agents"
        }
      ]
    },
    "muse-code": {
      "model": "Muse Code · Muse Ember 1.1 (Max)",
      "score": 46,
      "toolVersion": "1.4.25-R9361.1",
      "cost": 0.08,
      "seconds": 1220,
      "source": "https://artificialanalysis.ai/agents/coding-agents/muse-code",
      "name": "Artificial Analysis Coding Agent Index",
      "checkedAt": "2026-12-24",
      "additionalResults": [
        {
          "model": "Muse Code · Muse Wonder (Max)",
          "score": 44,
          "toolVersion": "1.4.5-R5426.1",
          "cost": 7.59,
          "seconds": 1632,
          "source": "https://artificialanalysis.ai/agents/coding-agents/muse-code"
        },
        {
          "model": "Muse Code · Muse Ember (Max)",
          "score": 40,
          "toolVersion": "1.4.14-R7309.1",
          "cost": 0.22,
          "seconds": 1191,
          "source": "https://artificialanalysis.ai/agents/coding-agents/muse-code"
        },
        {
          "model": "Muse Code · Muse Spark 1.3 (Max)",
          "score": 37,
          "toolVersion": "1.0.3-R2198.1",
          "cost": 4.34,
          "seconds": 1467,
          "source": "https://artificialanalysis.ai/agents/coding-agents/muse-code"
        },
        {
          "model": "Muse Code · Muse Glimmer 1.5 (Xhigh)",
          "score": 36,
          "toolVersion": "1.4.25-R9361.1",
          "cost": 2.25,
          "seconds": 2108,
          "source": "https://artificialanalysis.ai/agents/coding-agents/muse-code"
        },
        {
          "model": "Muse Code · GLM-5.3-Flash (Max)",
          "score": 32,
          "toolVersion": "1.4.20-R8619.1",
          "cost": 0.8,
          "seconds": 5143,
          "source": "https://artificialanalysis.ai/agents/coding-agents/muse-code"
        },
        {
          "model": "Muse Code · GPT-6 Luna (Max)",
          "score": 23,
          "toolVersion": "1.4.14-R7309.1",
          "cost": 0.62,
          "seconds": 4238,
          "source": "https://artificialanalysis.ai/agents/coding-agents/muse-code"
        }
      ]
    },
    "mistral-vibe": {
      "model": "Mistral Vibe · Mistral 5 Flash (Max)",
      "score": 47,
      "toolVersion": "3.2.7-w5rc1-flash-max",
      "cost": 0.63,
      "seconds": 1473,
      "source": "https://artificialanalysis.ai/agents/coding-agents/mistral-vibe",
      "name": "Artificial Analysis Coding Agent Index",
      "checkedAt": "2026-12-24",
      "additionalResults": [
        {
          "model": "Mistral Vibe · Mistral Large 4 (High)",
          "score": 41,
          "toolVersion": "3.0.0-v14",
          "cost": 1.34,
          "seconds": 2942,
          "source": "https://artificialanalysis.ai/agents/coding-agents/mistral-vibe"
        },
        {
          "model": "Mistral Vibe · GLM-5.3-Flash (Max)",
          "score": 37,
          "toolVersion": "3.1.0",
          "cost": 0.38,
          "seconds": 6029,
          "source": "https://artificialanalysis.ai/agents/coding-agents/mistral-vibe"
        },
        {
          "model": "Mistral Vibe · Mistral 5 Nano (Max)",
          "score": 42,
          "toolVersion": "3.2.7-w5rc1-nano-max",
          "cost": 0.42,
          "seconds": 1592,
          "source": "https://artificialanalysis.ai/agents/coding-agents/mistral-vibe"
        },
        {
          "model": "Mistral Vibe · Mistral Large 4 (Medium)",
          "score": 30,
          "toolVersion": "3.0.0-v14",
          "cost": 1.02,
          "seconds": 2583,
          "source": "https://artificialanalysis.ai/agents/coding-agents/mistral-vibe"
        },
        {
          "model": "Mistral Vibe · GPT-6 Luna (Max)",
          "score": 21,
          "toolVersion": "3.1.0",
          "cost": 0.23,
          "seconds": 1957,
          "source": "https://artificialanalysis.ai/agents/coding-agents/mistral-vibe"
        }
      ]
    }
  }
});
