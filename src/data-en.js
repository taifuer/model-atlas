/* English editorial copy. Original dates and sources remain in data.js. */
window.MODEL_ATLAS_EN = {
  "gemini-helium": {
    "summary": "Gemini Helium processes documents, images, audio and video for high-volume workloads and parallel agents.",
    "details": "Google adapted Helium from Gemini 4 Hydrogen. Developers can choose from five reasoning levels and run subagents in parallel for tasks such as reviewing code and organizing research.",
    "dateNote": "Google made Helium generally available in Google AI Studio and the Gemini API on this date."
  },
  "muse-glimmer-1-5": {
    "summary": "Meta added video input and a one-million-token context window to its 30B model for local coding and agent tasks.",
    "details": "Version 1.5 retains the original text decoder architecture and introduces a new vision encoder and new weights. Meta released full-precision weights, two quantized versions and tools for local inference on personal computers.",
    "dateNote": "Meta announced version 1.5 and released its weights on this date."
  },
  "mistral-5": {
    "summary": "Mistral and NVIDIA jointly pretrained two mixture-of-experts models for text and image inputs, tool use and long documents.",
    "details": "Nano targets high-volume, latency-sensitive reasoning. Flash focuses on coding and multi-step agent tasks. Mistral handled post-training for both models and offers API access and downloadable weights.",
    "dateNote": "Both models entered public preview with downloadable weights on this date. Scores and API prices are listed separately."
  },
  "muse-realtime-voice": {
    "summary": "Muse Realtime Voice keeps a conversation going while a separate agent works on longer tasks.",
    "details": "Users can interrupt at any point. The model takes audio and returns speech with a transcript. A Muse text model or a developer’s own agent can handle delegated tasks and report back during the conversation.",
    "dateNote": "Dated to the developer API launch. The model already powered voice conversations in Muse."
  },
  "inkling-interaction": {
    "summary": "Inkling Interaction follows live video and speech, uses tools and responds as the user gives further instructions.",
    "details": "The model processes interactions in 200-millisecond steps, deciding when to listen, speak or use a tool. A user can share a screen and guide the model by voice while it works.",
    "dateNote": "The public playground opened on this date. Initial API access was limited to partners, with a waitlist for other developers."
  },
  "muse-glimmer": {
    "summary": "Meta released a 30B multimodal model for local image and text processing and tool use on personal computers.",
    "details": "Distilled from Muse Spark, the original Glimmer runs on a Mac or a PC with a single consumer GPU. It can use screenshots and text instructions to carry out local tasks.",
    "dateNote": "Released as Muse Glimmer and later identified as version 1.0 in Meta’s documentation."
  },
  "hunyuan-image-3-5": {
    "summary": "Hy Image 3.5 creates a series of images from references and edits individual elements across turns while preserving the subject and style.",
    "details": "Tencent Cloud supports text prompts, reference images and multi-turn editing. Designers can reuse assets across poster sizes and revise text, composition or backgrounds separately.",
    "dateNote": "Tencent dated its release post December 16 and listed the production and preview versions separately that day. Press coverage followed on December 17.",
    "name": "Hy Image 3.5"
  },
  "gemini-live-1": {
    "summary": "Live 1 supports multilingual voice conversations. Duplex 1 keeps listening and watching live video while it speaks, so people can interrupt naturally.",
    "details": "Live 1 supports over 70 languages and 2,000 preset voices and can narrate progress during tool calls. Google’s first full-duplex audio and video model, Duplex 1, follows a camera or shared screen while listening and speaking. It launched with a focus on English.",
    "dateNote": "Both became available in Google AI Studio on the same day. Live 1 reached general availability and Duplex 1 launched on the v1beta Live Interactions API."
  },
  "gemini-titanium": {
    "summary": "Gemini Titanium helps security teams assess alerts, investigate incidents and evaluate risk.",
    "details": "Google introduced Titanium through the Beacon tier of its Fairwind program for partners that pass additional review. Selected Google teams also began using it to protect production services.",
    "dateNote": "Dated to the announcement and restricted rollout to approved partners."
  },
  "hydra-1-flash": {
    "summary": "Hydra 1 Flash supports web research by individual agents or teams that divide searches, exchange findings and check evidence.",
    "details": "Perplexity used reinforcement learning to adapt GLM-5.3-Flash for research. Agents share model weights and coordinate through a message board. Vals AI separately evaluated a single-agent configuration.",
    "dateNote": "Perplexity released the technical report and the weights on this date. The weights carry the MIT license."
  },
  "gemini-transcribe-1": {
    "summary": "Transcribe 1 timestamps words in long recordings. Transcribe Live 1 turns speech into text as a call unfolds.",
    "details": "The batch model processes recordings up to eight hours long. It can distinguish up to eight speakers in recordings shorter than 15 minutes. Both models accept custom vocabulary to improve recognition of names and specialist terms.",
    "dateNote": "Both speech recognition models launched in Google AI Studio and the Gemini API on the same day."
  },
  "seedance-2-6": {
    "summary": "Seedance 2.6 uses references to create, edit and extend videos, with steadier motion and continuity across cuts.",
    "details": "ByteDance announced flagship and Flash versions at Volcengine FORCE. Its martial arts demonstrations combined character movement, camera direction and effects across shots.",
    "dateNote": "Dated to the conference announcement. API access was scheduled to follow."
  },
  "seed-world-1-0-preview": {
    "summary": "Seed-World builds interactive worlds from images. Users can navigate with a mouse and keyboard, drag objects or describe changes in words.",
    "details": "The model generates synchronized sound and visuals in real time and tracks changes to objects and scene layout. Volcengine offers API access by invitation.",
    "dateNote": "Dated to the public demonstration at FORCE. The 261215 checkpoint was listed for invited testers."
  },
  "seed-2-2-turbo": {
    "summary": "Seed 2.2 Turbo accepts audio, video, images and text. It plans tasks and calls tools to research topics, analyze data and write long documents.",
    "details": "The separate Turbo endpoint supports structured output and adjustable reasoning effort. Reasoning tokens and the final response share the output budget.",
    "dateNote": "Doubao Work introduced the 2.2 preview on December 14. The Turbo checkpoint is dated 261215 and was announced at FORCE on December 16.",
    "name": "Doubao Seed 2.2 Turbo"
  },
  "lyria-4": {
    "summary": "Lyria 4 builds songs around a hummed melody, a drum loop or an existing recording. Musicians can rewrite a section or replace an instrument.",
    "details": "The model plans the structure before generating music. Artists can keep the vocals and arrangement they like while editing selected passages. Initial access included Google Flow Music, Google AI Studio and the Gemini API.",
    "dateNote": "Google announced the model and began its rollout on this date."
  },
  "gemini-decision-2": {
    "summary": "Gemini Decision 2 scores multiple questions in a single pass, returning probabilities for each choice for classification, moderation and filtering.",
    "details": "Developers can ask sets of predefined questions about text, images, audio, video or PDFs. The Gemini Decisions API charges $0.10 per million input tokens with no output fee for probabilities.",
    "dateNote": "Google made the model available through the Gemini Decisions API and began a public preview for business customers."
  },
  "muse-video-2": {
    "summary": "Muse Video 2 generates 4–30 seconds of 720p video with sound from text, images, video and audio references.",
    "details": "Creators can preserve a character, product or style from the references while refining motion, camera work and sound over successive edits.",
    "dateNote": "Meta opened access through its Model API and Muse Code on December 15. It announced updates to Instagram, Edits and WhatsApp on December 16."
  },
  "pixverse-v7": {
    "summary": "V7 combines image, video and audio references to generate video with sound. Creators can time cuts, actions and dialogue to a tenth of a second.",
    "details": "Creators can add timestamps to a prompt to specify when to cut to another shot or start the music. The long-video beta generates up to 60 seconds of video with sound in a single pass, with up to 40 shots.",
    "dateNote": "Released on December 15. That day, Artificial Analysis placed V7 in the 1–2 rank interval for both text-to-video and image-to-video generation."
  },
  "seed3d-3-0": {
    "summary": "Seed3D 3.0 builds a 3D model from one to six reference images and lets artists refine individual parts.",
    "details": "Side and rear views reveal geometry hidden in a frontal image. Five levels of geometric detail reach up to 4K resolution. The model generates 4K or 8K texture maps for surface patterns, lettering and materials.",
    "dateNote": "ByteDance Seed announced version 3.0 on this date."
  },
  "deepseek-v4-1-flash-1214": {
    "summary": "The 1214 update can run tools in parallel to cut waiting time and operate a computer over longer tasks with permission.",
    "details": "DeepSeek trained this version on NVIDIA GPUs and Ascend 950DT chips. It reported 83.3 on the official 82-task offline subset of OSWorld v2.1. The web app, mobile app and deepseek-flash API switched to the 1214 checkpoint with no change to API prices.",
    "dateNote": "Dated to the release of the 1214 weights and service update. V4.1 Flash first shipped on September 10."
  },
  "seed-2-2-preview": {
    "name": "Doubao Seed 2.2 Preview",
    "summary": "Seed 2.2 Preview adds audio input to Doubao Work for coding and multi-step tasks that combine different kinds of media.",
    "details": "Users can select Doubao 2.2 Preview in the Doubao Work model menu. The announcement highlights game development, video creation with code and 3D modelling.",
    "dateNote": "Dated to the preview rollout in Doubao Work."
  },
  "gpt-6-3-astra": {
    "summary": "GPT-6.3 Astra accepts audio directly and can inspect recordings with a video tool while working across documents and code.",
    "details": "The Responses API supports persistent reasoning across tool calls. The 1,050,000-token context allows up to 922,000 input and 128,000 output tokens. Video is inspected through a tool.",
    "dateNote": "Dated to the OpenAI announcement and system card."
  },
  "nano-banana-3": {
    "summary": "Google introduced object-level editing, layer separation and transparent backgrounds while preserving the rest of a scene across edits.",
    "details": "Users can isolate an object and adjust individual layers. The model launched in Gemini and Google AI Studio. Its API accepts text, images and video and returns images and text.",
    "dateNote": "Dated to the announcement of the third generation."
  },
  "muse-ember-1-1": {
    "summary": "Meta updated its compact multimodal model for coding, long documents and successive tool calls.",
    "details": "The model uses sparse attention for long inputs. Standard token prices fell 30% from version 1.0, with no long-context premium. Meta offers it through the Meta Model API and Muse Code.",
    "dateNote": "Dated to the developer announcement. The free promotion began on December 8."
  },
  "gpt-live-1": {
    "summary": "OpenAI introduced two conversational voice models for ChatGPT, with different defaults for paid and free users.",
    "details": "GPT-Live-1 serves paid users and GPT-Live-1 mini serves free users. The models process speech directly and support natural turn-taking.",
    "dateNote": "The system card dates the introduction of these models in ChatGPT Voice."
  },
  "nano-banana": {
    "summary": "Google brought Nano Banana to Gemini for blending reference images and preserving the appearance of people and objects across edits.",
    "details": "Users can change backgrounds, restyle subjects and combine scenes in conversation. Google later reported more than five billion images generated in Gemini and expanded editing to Search and Photos.",
    "dateNote": "Dated to the initial image editing release in the Gemini app.",
    "name": "Gemini 2.5 Flash Image (Nano Banana)"
  },
  "happywan": {
    "summary": "Alibaba released HappyWan, a video model that generates up to 45 seconds in one pass and accepts up to 70 image, video and audio references.",
    "details": "Both the standard model and the faster Prime support text-to-video, first and last frame control, targeted editing and video extension. They can generate dialogue and music with video at up to 1080p.",
    "dateNote": "Alibaba Cloud lists the API launch of both the standard model and Prime on December 7 in its international release log."
  },
  "qwen-4-35b-a3b": {
    "summary": "The first public weights in the Qwen4 family support local text, image and video processing with a native 1,048,576-token context.",
    "details": "The language model has 35B parameters with 3B active per token. The model card separately lists 20B parameters for n-gram embeddings and 2B for multi-token prediction. Transformers, llama.cpp, vLLM and SGLang supported it at launch.",
    "dateNote": "The Qwen team announced the model and released its weights under Apache 2.0 on December 4."
  },
  "minimax-m4": {
    "summary": "MiniMax released M4, a natively multimodal reasoning model for document analysis, coding and multi-step tool use.",
    "details": "Its mixture-of-experts architecture has 2.74T parameters with 66B active per token and a one-million-token context. The team later documented the reinforcement learning system used to train M4 in its Forge V2.0 report.",
    "dateNote": "Dated to API availability on December 3. The team plans to publish the weights separately."
  },
  "medgemma-2": {
    "summary": "Google released two models for health AI research that can process medical images and long clinical records locally and call external tools.",
    "details": "E4B accepts raw audio and targets edge devices. The 26B-A4B mixture-of-experts model targets on-premises servers. Google validated both checkpoints at 128K tokens and lists an architectural limit of 256K for the larger model.",
    "dateNote": "Dated to the Google Research announcement and release of the model weights."
  },
  "mai-transcribe-2-5": {
    "summary": "Microsoft opened a speech recognition model for 65 languages with speaker diarization, word timestamps and vocabulary hints for specialized terms.",
    "details": "Each request can include up to 10,000 keywords. On December 6, Artificial Analysis reported a 1.95% word error rate on its non-streaming transcription evaluation, tied with Scribe v3.",
    "dateNote": "The public preview on Microsoft Foundry began on December 3."
  },
  "gemini-4-live": {
    "summary": "Google launched a pair of models for live conversation in Gemini and speech translation across languages.",
    "details": "Live can use speech, text and visual input during a conversation. Live Translate handles spoken translation across more than 70 languages. Both accept up to 128K input tokens.",
    "dateNote": "The two models share Google’s December 2 launch announcement."
  },
  "seed-tts-3-0": {
    "summary": "ByteDance introduced controllable speech synthesis for over 100 languages and dialects, with deployments in Jianying and Dreamina.",
    "details": "Creators can supply a voice reference and use written instructions to adjust delivery. On December 6, Artificial Analysis reported 1216 Elo on its Controlled Voice preference test, with a rank interval of 1–3.",
    "dateNote": "The December 1 launch is documented by contemporary reporting and Volcengine’s product documentation."
  },
  "amazon-ergo": {
    "summary": "Amazon released the weights of its reasoning model for coding and long-running tasks alongside a hosted API on Bedrock.",
    "details": "Ergo has 1.1T parameters with 55B active per token. Bedrock offers a one-million-token context and up to 131,072 output tokens per request. The public weights use the Amazon Ergo Open-Weights License.",
    "dateNote": "AWS lists December 1 as the initial release date."
  },
  "flux-3-1-image": {
    "summary": "Black Forest Labs released Quality and Fast configurations for image generation and editing with multiple image references.",
    "details": "On December 6, Artificial Analysis placed Quality seventh and Fast eighth for text-to-image preference. Both had a rank interval of 6–10. BFL offers a hosted API and commercial on-premises licensing.",
    "dateNote": "Dated to the BFL announcement of FLUX 3.1 Image."
  },
  "ling-3-2-flash": {
    "summary": "Ant’s Ling team released a multimodal Flash API that can process text, images and video within a one-million-token context.",
    "details": "Flash has 560B parameters, with 25B active per token. On December 7, InclusionAI published the weights under the MIT license. Ling-3.2-air has its own weights, context limits and evaluation results.",
    "dateNote": "The Flash API launched on November 5. The official model repository first published the complete weights on December 7."
  },
  "seed-audio-1-5": {
    "summary": "Generates dialogue, music and sound effects in sync with video, with separate tracks for individual speakers or types of sound.",
    "details": "The model launched in Dreamina and Jianying. It accepts text, video and up to six audio references, generates up to six minutes in one pass, and supports video dubbing in more than 30 languages. The mainland China API, doubao-seed-audio-1-5-261128, can produce full mixes, dubbed video audio or separate tracks.",
    "dateNote": "The model launched in Dreamina and Jianying on November 30. The mainland China API was available by December 6."
  },
  "seed-audio-1-0": {
    "summary": "Creates dialogue, sound effects and ambience together from written scene descriptions and audio references.",
    "details": "Creators can specify a voice in words or supply a recording, then use timestamps to place dialogue. A single generation lasts up to two minutes and can be extended. Volcengine lists its domestic pay-as-you-go API at ¥1 per minute of generated audio before playback speed adjustments.",
    "dateNote": "Dated to ByteDance Seed’s announcement of the first release."
  },
  "seed-2-1-pro-0915": {
    "name": "Doubao Seed 2.1 Pro 0915",
    "summary": "The 0915 update extends Seed 2.1 Pro to a 1024K context window and improves coding across files, document understanding and multi-step work.",
    "details": "The update rolled out on Volcengine Ark, Doubao Work and TRAE. Ark also released Lite 0915 that month. The Seed-Evolving endpoint moved to the new Pro version and gained further planning and tool-use improvements on November 5.",
    "dateNote": "Dated to the announced Pro rollout. The 0915 suffix identifies the version. Only the month is confirmed for Lite."
  },
  "seed-2-1": {
    "name": "Doubao Seed 2.1",
    "summary": "Pro and Turbo launched in Doubao, TRAE and Volcengine Ark for office and coding tasks that combine documents, visual input and tool calls.",
    "details": "Arena listed the Pro preview on June 21. The June 23 Pro and Turbo releases offer different tradeoffs between speed and cost.",
    "dateNote": "Dated to the Pro and Turbo launch. The earlier Arena entry covers the Pro preview configuration."
  },
  "step-5": {
    "summary": "StepFun releases Step 5 for long-running coding and knowledge work, with text, image and video input.",
    "details": "The mixture-of-experts model has 600 billion parameters and activates 27 billion per token. Its API offers five reasoning levels and a one-million-token context window. Step 5 scores 40 on the Artificial Analysis Intelligence Index v5.0.2, compared with 29 for the September preview.",
    "dateNote": "On December 1, StepFun announced API availability and said public weights would follow."
  },
  "qwen-audio-3-1-live": {
    "summary": "A full-duplex speech model listens and speaks simultaneously, keeping the conversation going while tools run.",
    "details": "The model adjusts its response when a speaker interrupts or adds information. It can hand tasks to a backend model or application. Alibaba Cloud Model Studio bills by session duration, at CNY 0.003330 per second in Beijing and CNY 0.005177 in Singapore, with a three-second minimum per connection. Backend model calls are billed separately.",
    "dateNote": "Qwen’s platform lists the API on November 23. The team publicly announced the model on November 30."
  },
  "whisper": {
    "summary": "Transcribes speech in its original language or translates it into English. OpenAI released the model weights and inference code together.",
    "details": "Whisper was trained on 680,000 hours of multilingual audio across several tasks. The five original model sizes ranged from 39 million to 1.55 billion parameters. The independent whisper.cpp project ported inference to C/C++, and WhisperX added word-level alignment for long recordings. In March 2023, OpenAI launched the hosted whisper-1 API, based on large-v2, at $0.006 per minute.",
    "dateNote": "Dated to OpenAI’s public release of the models and inference code."
  },
  "hunyuan3d": {
    "name": "Hunyuan3D",
    "summary": "Tencent released Hunyuan3D 1.0 for generating textured 3D assets from a text description or a single reference image.",
    "details": "The first release included standard and lightweight models. The pipeline generates multiple views of an object, then reconstructs its geometry and texture. For text prompts, Hunyuan-DiT first generates a reference image. Tencent released inference code and weights for both model sizes.",
    "dateNote": "The paper was submitted to arXiv on November 4. The model license and project release log date the launch to November 5."
  },
  "hunyuan3d-2": {
    "name": "Hunyuan3D 2.0",
    "summary": "Separate models handle 3D shape generation and texture synthesis. Both were released with their weights and inference code.",
    "details": "Hunyuan3D-DiT builds a mesh from a reference image. Hunyuan3D-Paint adds textures to generated meshes or assets created by artists. The community project ComfyUI-Hunyuan3DWrapper brought both stages to ComfyUI. Version 2.1 added physically based rendering (PBR) materials on June 13.",
    "dateNote": "January 21 marks the public release of the 2.0 inference code and pretrained weights."
  },
  "hy3d-3-6": {
    "summary": "Tencent Cloud opened an API for professional 3D assets with a target of up to two million faces and optional 8K texture maps.",
    "details": "The TokenHub API generates geometry from a single image or multiple views, with optional PBR materials in textured mode. Tencent’s Miora creative tool, the Tencent Games LAP asset platform and the film production platform WorkRally integrated the model. TokenHub lists 25 to 75 credits per generation depending on the configuration, at CNY 0.12 per credit.",
    "dateNote": "The API documentation was updated on November 26. The November 27 launch report confirms the public release and API availability."
  },
  "hy-mt3": {
    "summary": "Tencent expanded its translation model from 38 to 102 languages and released weights in three sizes.",
    "details": "The 1.8B and 7B models are dense. The 30B-A3B mixture-of-experts model activates about 3B parameters per token. All three translate text. Tencent’s Honor of Kings team integrated Hy-MT3 into its localization toolkit to handle terminology, placeholders and multilingual game text.",
    "dateNote": "The technical report was submitted to arXiv on November 20. Tencent released all three sets of weights on November 24."
  },
  "magi-2": {
    "summary": "Uses image, video and audio references to generate up to 30 seconds of synchronized audio and video at 25 fps, with output up to 1080p.",
    "details": "The full model has 480B parameters and activates about 28B per token. It supports timeline controls and video editing. On November 25 it ranked first by point estimate on Artificial Analysis’s image-to-video leaderboard with audio, with 5,943 votes and a possible rank of 1–3. Sand.ai lists 1080p output at $0.08 per second. Its pricing page says account top-ups are not available yet.",
    "dateNote": "Sand.ai released the full model on November 24, with hosted access through Higgsfield. The August MAGI-2 Preview used a separate set of research weights."
  },
  "glm-5-4": {
    "summary": "Z.ai introduced its first flagship Loop Transformer, running a shared block of middle layers twice for long-running coding tasks and visual understanding.",
    "details": "GLM-5.4 reuses 28 middle layers of the GLM-5 architecture. It launched through the GLM Coding Plan, ZCode and Z.ai Chat. The metered API opened on December 2 with a 1M context window and up to 128K output tokens. Z.ai released the model weights on December 23.",
    "dateNote": "Z.ai announced the model on November 23. ZCode 4.0.0 added it for Coding Plan users the same day."
  },
  "ling-3-2-air": {
    "summary": "Ant’s Ling team released a multimodal mixture-of-experts model that can use text, images and video for document understanding and multi-step tasks.",
    "details": "The model activates 5.5B of its 124B parameters per token. The MIT-licensed weights default to 262,144 tokens. On December 10, the Qwen platform added an API served by Ant Digital with text and image input and a 1M-token context window.",
    "dateNote": "The weights became public on November 23, also the release date recorded by Artificial Analysis."
  },
  "inkling-2-mini": {
    "summary": "Thinking Machines released a text-and-vision model with about 20 GB of natively quantized weights, available for local use and inference on Tinker.",
    "details": "Of its 26.4B parameters, 3.4B distinct parameters are active per token. Running the middle layers three times brings the effective active count to 5.4B. The Apache 2.0 weights are also available for fine-tuning through Tinker. On November 22, Arena added the model to its Text, Code WebDev and Agent leaderboards.",
    "dateNote": "Thinking Machines announced the model and released its weights on November 20."
  },
  "aion-instruct": {
    "summary": "Microsoft made Aion Instruct the built-in language model in Edge for on-device summarization, rewriting and structured text extraction.",
    "details": "Aion-1.0-Instruct-2.3B has about 2.3 billion parameters and a 32,768-token context window. Microsoft released the weights under MIT. The model succeeds Phi-4-mini in Edge, where developers can use the Prompt API origin trial to run it on supported devices.",
    "dateNote": "Microsoft announced general availability in Edge on November 19, following an earlier developer preview."
  },
  "gemini-4-neon": {
    "summary": "Google introduced a multimodal reasoning model for software engineering, science and knowledge work, with a shared million-token window for input, thinking and answers.",
    "details": "The Gemini API accepts text, images, video, audio and PDFs and returns text. Synchronous requests default to a 65,536-token output limit. Long decode can use the remaining context window. The rollout began in AI Studio, the Gemini app and Antigravity on the same day.",
    "dateNote": "Google dated the launch announcement November 18."
  },
  "seedrealtime": {
    "summary": "ByteDance rolled out a full-duplex audiovisual model in Doubao that can keep listening and following a live scene while it speaks.",
    "details": "The model processes audio, video and text together and can discuss a live camera or screen feed. Volcengine opened the Doubao-Seed-Realtime-1.0 API on November 19 with speech and text responses. Pay-as-you-go calls cost ¥0.20 per audio minute or ¥0.40 per video minute, including audio.",
    "dateNote": "ByteDance Seed announced the model on August 5 and confirmed its rollout across the Doubao app. November 19 marks the subsequent developer API launch."
  },
  "hunyuan-hy4": {
    "name": "Hunyuan Hy4",
    "summary": "The general release adds visual understanding and computer use across command-line and graphical interfaces.",
    "details": "Tencent offers Hy4 through TokenHub, WorkBuddy and CodeBuddy for tasks including chart analysis and work across applications. On November 20 it published the instruction-tuned weights, an FP8 version and the base model under the Tencent Hy License 1.0. The language backbone has about 770 billion parameters, with 49 billion active per token.",
    "dateNote": "Hy4 reached general availability on November 4 and its weights became public on November 20. The August 28 Hy4 Preview has its own entry."
  },
  "mistral-large-4-preview": {
    "summary": "A multimodal flagship combining instruction following, reasoning and agent tasks, with later open weights supporting a million-token context.",
    "details": "The public API preview opened on October 6; further post-trained FP8 and NVFP4 weights followed on October 29. It supports text and image input, text output, approximately 1T total and 52B active parameters, and three reasoning levels. The Mistral Ecosystem Open-Weight License applies; businesses operating Model-as-a-Service require a separate license for commercial use.",
    "dateNote": "Retains the October 6 public-preview date. The October 29 weight release and post-training improvements are recorded here; current specifications, pricing and scores refer to the later version."
  },
  "claude-haiku-5-5": {
    "summary": "The first Haiku model with adjustable effort targets high-volume tasks, coding, and subagent calls.",
    "details": "Supports a one-million-token context and up to 128K output tokens. Standard API input and output rates vary by prompt length. Effort settings are grouped into this model release rather than counted as separate models.",
    "dateNote": "Uses October 7 from the official Anthropic announcement."
  },
  "gpt-6-sol-luna-chatgpt-october": {
    "name": "GPT-6 Sol / Luna (ChatGPT)",
    "summary": "October versions of GPT-6 Sol and Luna arrive in ChatGPT for free and paid users.",
    "details": "These versions replace GPT-5.6 Sol and Luna in ChatGPT and include updated safety training. OpenAI distinguishes them from the September versions then used in Codex and ChatGPT Work. The October rollout is for ChatGPT.",
    "dateNote": "Sol and Luna first launched on September 22. OpenAI’s system card dates the October ChatGPT release to October 7."
  },
  "gpt-1": {
    "summary": "Unsupervised language pretraining and task-specific fine-tuning support transfer across tasks.",
    "details": "The original GPT combined a Transformer with unsupervised language pretraining and supervised adaptation.",
    "dateNote": "The date records the original research publication, not a chat product launch."
  },
  "bert": {
    "summary": "Bidirectional context advances language understanding and reading comprehension.",
    "details": "BERT masks some input words and trains a Transformer encoder to predict them using context on both sides. Fine-tuning then adapts it to question answering and classification with few task-specific architecture changes. In 2019, Google applied BERT to search ranking and featured snippets to interpret relationships between words in queries.",
    "dateNote": "Uses the first arXiv submission date, not a later revision or code release."
  },
  "gpt-2": {
    "summary": "Scaling improves coherent text generation and zero-shot task performance.",
    "details": "The initial release included smaller models; full 1.5B weights followed on November 5, 2019.",
    "dateNote": "Records the first announcement and staged release, not the release of the full weights."
  },
  "t5": {
    "summary": "A text-to-text formulation unifies language tasks within one framework.",
    "details": "Classification, translation, summarization, and question answering become text inputs and outputs.",
    "dateNote": "Uses the first arXiv submission date."
  },
  "gpt-3": {
    "summary": "A 175B-parameter model demonstrates broad few-shot learning.",
    "details": "The paper compares zero-shot, one-shot, and few-shot settings: task descriptions and examples go into the prompt, allowing translation and question answering without task-specific parameter updates. Scaling improves this in-context learning, while the study also identifies difficult tasks and overlap between training data and evaluation sets.",
    "dateNote": "Records the paper debut. The API beta followed in June 2020."
  },
  "codex": {
    "summary": "Natural-language instructions become executable code.",
    "details": "This GPT-3-derived code model launched through a private API beta.",
    "dateNote": "This is the 2021 code model; the coding-agent product of the same name launched in 2025."
  },
  "instructgpt": {
    "summary": "Reinforcement learning from human feedback improves instruction following and alignment with user intent.",
    "details": "Demonstrations, preference comparisons, and reinforcement learning support instruction alignment.",
    "dateNote": "Records the research announcement and switch of the default API models; InstructGPT had already been available in the API beta."
  },
  "palm": {
    "summary": "Google explores reasoning and language capabilities at larger scale.",
    "details": "The 540B-parameter Pathways Language Model was a research announcement, not a public product launch.",
    "dateNote": ""
  },
  "chatgpt": {
    "summary": "A GPT-3.5-based research preview supports multi-turn conversation.",
    "details": "This is a product launch: multi-turn dialogue, follow-up questions, and iterative editing.",
    "dateNote": ""
  },
  "llama-1": {
    "summary": "Meta introduces a family of foundation models for research access.",
    "details": "Multiple model sizes broaden access to language-model research under a restricted research license.",
    "dateNote": "Initial access required an application and used a noncommercial research license."
  },
  "claude-1": {
    "summary": "Anthropic introduces Claude and Claude Instant.",
    "details": "The initial models emphasize helpful conversation, alignment, and different speed and capability trade-offs.",
    "dateNote": ""
  },
  "gpt-4": {
    "summary": "Stronger language capabilities are joined by demonstrated image understanding.",
    "details": "Text and image inputs were introduced with staged access; image input was not immediately available to everyone.",
    "dateNote": ""
  },
  "claude-2": {
    "summary": "Improved coding, reasoning, and long-document processing arrive with a public chat beta.",
    "details": "Claude 2 and claude.ai expand access to long-context conversational workflows.",
    "dateNote": ""
  },
  "llama-2": {
    "summary": "Pretrained and chat-tuned weights become available for research and commercial use.",
    "details": "Use remains subject to the custom Llama 2 license.",
    "dateNote": "Open weights remain subject to the Llama 2 license."
  },
  "qwen-7b": {
    "summary": "Qwen releases 7B base and chat model weights.",
    "details": "The official repository includes inference and fine-tuning examples for developers.",
    "dateNote": "Records Qwen-7B weight availability, not the first appearance of the Qwen brand."
  },
  "mistral-7b": {
    "summary": "An efficient 7B model is released under Apache 2.0.",
    "details": "Grouped-query and sliding-window attention support efficient inference.",
    "dateNote": ""
  },
  "grok-1": {
    "summary": "xAI announces Grok with early access and information from X.",
    "details": "This announcement predates the later release of Grok-1 base-model weights.",
    "dateNote": "Uses November 3 as labeled by the official announcement."
  },
  "gpt-4-turbo": {
    "summary": "A developer preview expands context to 128K and advances vision and tool use.",
    "details": "The entry records the first DevDay preview, not later general availability.",
    "dateNote": ""
  },
  "gemini-1": {
    "summary": "Google introduces the multimodal Gemini family: Ultra, Pro, and Nano.",
    "details": "Individual models and capabilities followed different availability schedules.",
    "dateNote": ""
  },
  "mixtral-8x7b": {
    "summary": "A sparse mixture-of-experts model expands efficient open-weight inference.",
    "details": "Uses Mistral’s December 11 technical announcement. Only a subset of expert parameters is active per token; weights are provided under Apache 2.0.",
    "dateNote": ""
  },
  "gemini-1-5": {
    "summary": "Gemini 1.5 Pro demonstrates million-token context processing.",
    "details": "The limited preview explores long documents, code, audio, and video.",
    "dateNote": "This is a preview announcement, not general availability."
  },
  "gemma-1": {
    "summary": "Google introduces lightweight open-weight models for local development and research.",
    "details": "The first release includes 2B and 7B models under the Gemma license.",
    "dateNote": ""
  },
  "claude-3": {
    "summary": "Opus, Sonnet, and Haiku form a new vision-capable model family.",
    "details": "Opus and Sonnet were available first; Haiku followed later.",
    "dateNote": ""
  },
  "llama-3": {
    "summary": "8B and 70B weights improve general-purpose open-model capabilities.",
    "details": "The first models focus on text and include pretrained and instruction-tuned variants.",
    "dateNote": ""
  },
  "phi-3": {
    "summary": "Microsoft introduces small language models suited to local deployment.",
    "details": "Phi-3 Mini leads the family, emphasizing training-data quality and efficiency.",
    "dateNote": ""
  },
  "deepseek-v2": {
    "summary": "Mixture-of-experts and latent attention improve training and inference efficiency.",
    "details": "Sparse activation and multi-head latent attention reduce compute and cache requirements.",
    "dateNote": "Uses May 6, 2024 from the official repository news."
  },
  "gpt-4o": {
    "summary": "Text, vision, and audio move toward a unified, more natural interface.",
    "details": "Voice and vision features rolled out in stages across products.",
    "dateNote": ""
  },
  "qwen-2": {
    "summary": "A range of model sizes improves multilingual, coding, math, and long-context performance.",
    "details": "Dense and mixture-of-experts variants support different deployment budgets.",
    "dateNote": ""
  },
  "claude-3-5": {
    "summary": "Sonnet improves coding and visual understanding alongside the introduction of Artifacts.",
    "details": "The update focuses on practical code editing and chart interpretation.",
    "dateNote": "Uses June 20 from the API release log. The current official blog displays June 21."
  },
  "gemma-2": {
    "summary": "A redesigned architecture introduces efficient 9B and 27B open-weight models.",
    "details": "The date records developer availability rather than the earlier conference announcement.",
    "dateNote": ""
  },
  "gpt-4o-mini": {
    "summary": "A lower-cost text and vision model expands lightweight applications.",
    "details": "This is a separate model from GPT-4o, not a reasoning-effort setting.",
    "dateNote": ""
  },
  "llama-3-1": {
    "summary": "A 405B model extends the family with longer context, multilingual support, and tool use.",
    "details": "8B, 70B, and 405B weights are provided under the Llama license.",
    "dateNote": ""
  },
  "mistral-large-2": {
    "summary": "A 123B model expands coding, multilingual, and long-context capabilities.",
    "details": "Research access to weights and commercial use have different licensing conditions.",
    "dateNote": ""
  },
  "o1-preview": {
    "summary": "Reasoning-time computation becomes a new route to stronger task performance.",
    "details": "o1-preview and o1-mini introduce extended reasoning for science, math, and programming.",
    "dateNote": "Records the preview release, not the full model released in December."
  },
  "qwen-2-5": {
    "summary": "General, coding, and math models improve instruction following and structured output.",
    "details": "Model sizes and specialized variants may have different licenses.",
    "dateNote": ""
  },
  "llama-3-2": {
    "summary": "Vision models and small on-device text models join the Llama family.",
    "details": "1B and 3B text models launch alongside 11B and 90B vision models.",
    "dateNote": ""
  },
  "amazon-nova": {
    "summary": "Amazon introduces text and multimodal models across several cost tiers.",
    "details": "Micro, Lite, and Pro are grouped into one family launch; image-only and video-only generators are outside this timeline.",
    "dateNote": ""
  },
  "o1": {
    "summary": "The full o1 model launches with ChatGPT Pro and adds image understanding.",
    "details": "This records availability in ChatGPT; API availability follows a separate schedule.",
    "dateNote": ""
  },
  "llama-3-3": {
    "summary": "A revised 70B instruction model improves multilingual dialogue and deployment efficiency.",
    "details": "The official model card supplies the date. This is a text-only model.",
    "dateNote": ""
  },
  "gemini-2": {
    "summary": "An experimental Flash model combines multimodality with native tool use.",
    "details": "Image generation and speech output initially had restricted test access.",
    "dateNote": ""
  },
  "phi-4": {
    "summary": "Synthetic data and training improvements strengthen small-model reasoning.",
    "details": "Phi-4 is a 14B-parameter model. This entry records its Azure AI Foundry debut; the official Hugging Face release under MIT followed on January 8, 2025.",
    "dateNote": ""
  },
  "deepseek-v3": {
    "summary": "Open weights expand large-scale mixture-of-experts modeling.",
    "details": "The 671B model activates about 37B parameters per token.",
    "dateNote": ""
  },
  "deepseek-r1": {
    "summary": "DeepSeek releases a reasoning model and distilled variants with downloadable weights.",
    "details": "R1 uses reinforcement learning for reasoning. Distilled models retain relevant base-model license conditions.",
    "dateNote": ""
  },
  "o3-mini": {
    "summary": "Efficient reasoning targets mathematics, science, and programming.",
    "details": "Low, medium, and high reasoning effort are configurations of one model.",
    "dateNote": ""
  },
  "grok-3": {
    "summary": "xAI describes reasoning capabilities and the DeepSearch experience.",
    "details": "The entry follows the official technical article rather than the live launch event.",
    "dateNote": "Uses February 19 from the technical article, not the livestream launch date."
  },
  "claude-3-7": {
    "summary": "One model combines fast responses with extended thinking.",
    "details": "Developers can control the thinking budget; Claude Code is a separate tool introduced alongside it.",
    "dateNote": ""
  },
  "gpt-4-5": {
    "summary": "A research preview explores further gains from scaling pretraining.",
    "details": "The focus is knowledge, natural conversation, and creative tasks.",
    "dateNote": ""
  },
  "gemma-3": {
    "summary": "The open-weight family expands image understanding and long-context processing.",
    "details": "Capabilities and deployment requirements vary by model size.",
    "dateNote": ""
  },
  "hunyuan-t1": {
    "summary": "Tencent introduces a deep-reasoning model trained with reinforcement learning.",
    "details": "T1 builds on the hybrid Transformer-Mamba architecture of Turbo S.",
    "dateNote": "",
    "name": "Hunyuan T1"
  },
  "gemini-2-5": {
    "summary": "Thinking becomes central to complex reasoning, coding, and multimodal tasks.",
    "details": "The first entry is Gemini 2.5 Pro Experimental.",
    "dateNote": "Records the first public experimental version."
  },
  "llama-4": {
    "summary": "Scout and Maverick introduce multimodal mixture-of-experts models.",
    "details": "The larger Behemoth was previewed but was not released with these two models.",
    "dateNote": "The larger Behemoth model was not released on this date."
  },
  "gpt-4-1": {
    "summary": "An API model family improves coding, instructions, and long-context processing.",
    "details": "GPT-4.1, mini, and nano target different capability, latency, and cost needs.",
    "dateNote": "Records the initial API release."
  },
  "o3-o4-mini": {
    "summary": "Reasoning models learn to combine search, code, and visual tools.",
    "details": "This records their release for use, not the earlier o3 announcement.",
    "dateNote": "Records availability, not the earlier o3 announcement."
  },
  "qwen-3": {
    "summary": "Thinking and non-thinking modes share one model family.",
    "details": "Dense and mixture-of-experts models balance complex reasoning with everyday responsiveness.",
    "dateNote": "Uses April 29 as labeled by the official Qwen blog."
  },
  "mistral-medium-3": {
    "summary": "An enterprise model balances multimodal capability, coding, and deployment cost.",
    "details": "The entry records the model launch separately from related product updates.",
    "dateNote": ""
  },
  "claude-4": {
    "summary": "Opus 4 and Sonnet 4 advance coding and longer-running work.",
    "details": "The family focuses on sustained reasoning and practical tool use.",
    "dateNote": ""
  },
  "deepseek-r1-0528": {
    "summary": "A major R1 update improves reasoning, coding, structured output, and tool calls.",
    "details": "DeepSeek introduced R1 on January 20 and announced the R1-0528 update on May 28.",
    "dateNote": ""
  },
  "minimax-m1": {
    "summary": "Hybrid attention explores efficient reasoning and long-context work.",
    "details": "MiniMax-M1 combines mixture-of-experts modeling with Lightning Attention to reduce computation in long-context reasoning.",
    "dateNote": "Uses the original paper’s first submission date. The separately announced MiniMax Agent is a product release."
  },
  "grok-4": {
    "summary": "xAI advances reasoning and tool-assisted problem solving.",
    "details": "Different product access tiers are kept within one model-family entry.",
    "dateNote": ""
  },
  "kimi-k2": {
    "summary": "Kimi introduces open weights focused on coding and agentic tool use.",
    "details": "The mixture-of-experts model is available through downloadable weights and an API for coding, tool use, and multi-step tasks.",
    "dateNote": ""
  },
  "qwen-3-coder": {
    "summary": "An open mixture-of-experts model targets agentic coding and long tasks.",
    "details": "The initial flagship is 480B-A35B-Instruct. Qwen Code is a separate developer tool.",
    "dateNote": ""
  },
  "glm-4-5": {
    "summary": "GLM combines reasoning, coding, and agentic workflows.",
    "details": "The family supports both thinking and direct-response use cases.",
    "dateNote": ""
  },
  "claude-opus-4-1": {
    "summary": "Opus improves coding, practical reasoning, and agent performance.",
    "details": "Anthropic released this update after Opus 4 and before Opus 4.5.",
    "dateNote": ""
  },
  "gpt-oss": {
    "summary": "OpenAI releases two open-weight reasoning models.",
    "details": "120b and 20b launch together under Apache 2.0 for local deployment and tool use.",
    "dateNote": ""
  },
  "gpt-5": {
    "summary": "A new GPT generation advances reasoning, coding, and everyday work.",
    "details": "The launch combines different modes and capability tiers in a wider product rollout.",
    "dateNote": ""
  },
  "deepseek-v3-1": {
    "summary": "Thinking and non-thinking modes are unified with stronger agent capabilities.",
    "details": "Post-training improves coding, search, and tool use.",
    "dateNote": ""
  },
  "qwen-3-next": {
    "summary": "Hybrid attention and highly sparse activation target efficient long-context processing.",
    "details": "Qwen3-Next combines Gated DeltaNet, gated attention, and highly sparse mixture-of-experts modeling, with multi-token prediction for inference efficiency.",
    "dateNote": "Uses the official blog timestamp of September 10, 2025 at 20:00 UTC, equivalent to September 11 at 04:00 in Beijing. The page date follows the browser’s time zone."
  },
  "claude-sonnet-4-5": {
    "summary": "Sonnet advances coding, computer use, and sustained agentic tasks.",
    "details": "The update focuses on more reliable execution across complex workflows.",
    "dateNote": ""
  },
  "glm-4-6": {
    "summary": "GLM-4.6 expands the context window from 128K to 200K tokens and supports tool calls during reasoning.",
    "details": "When working across a large codebase, the model can search project documentation, read related files and revise a proposed change based on tool results.",
    "dateNote": ""
  },
  "claude-haiku-4-5": {
    "summary": "A smaller Claude model improves coding and computer use at lower latency.",
    "details": "Haiku is a separate model tier rather than a Sonnet reasoning configuration.",
    "dateNote": ""
  },
  "minimax-m2": {
    "summary": "MiniMax opens a model designed around coding and agent workflows.",
    "details": "The entry records the model announcement and weights alongside Agent product updates.",
    "dateNote": ""
  },
  "kimi-k2-thinking": {
    "summary": "Kimi extends the K2 family with deeper reasoning and tool-assisted work.",
    "details": "This is a distinct thinking-model release.",
    "dateNote": ""
  },
  "gpt-5-1": {
    "summary": "Instant and Thinking improve instructions, style, and adaptive reasoning.",
    "details": "ChatGPT launched on November 12; the developer API announcement followed the next day.",
    "dateNote": ""
  },
  "gemini-3": {
    "summary": "Google introduces a new generation of multimodal reasoning models.",
    "details": "The initial entry is the Pro preview, with other capabilities following separate access schedules.",
    "dateNote": "Records the Pro preview. Deep Think follows a different rollout schedule."
  },
  "claude-opus-4-5": {
    "summary": "Opus improves coding, computer use, and long-running work.",
    "details": "The public launch date differs from the checkpoint date embedded in its model identifier.",
    "dateNote": "Public release: November 24, 2025. The 20251101 model suffix is a checkpoint date."
  },
  "deepseek-v3-2": {
    "summary": "DeepSeek advances efficient attention, reasoning, and agentic tool use.",
    "details": "This is the full V3.2 release, following the earlier experimental version.",
    "dateNote": "The full V3.2 release is separate from September's V3.2-Exp."
  },
  "mistral-3": {
    "summary": "Mistral expands its open-weight multimodal model family.",
    "details": "Several sizes cover different deployment and capability requirements.",
    "dateNote": ""
  },
  "nova-2-lite": {
    "summary": "Configurable extended thinking supports reasoning, coding, and agent workflows.",
    "details": "The model is delivered through Amazon Bedrock.",
    "dateNote": ""
  },
  "gpt-5-2": {
    "summary": "GPT advances professional knowledge work, coding, and long-context tasks.",
    "details": "Different model tiers are grouped under the same family release.",
    "dateNote": ""
  },
  "nemotron-3-nano": {
    "summary": "NVIDIA announces Nemotron 3 and releases Nano first.",
    "details": "Super and Ultra were part of the roadmap, not simultaneously available weights.",
    "dateNote": ""
  },
  "mimo-v2-flash": {
    "summary": "Xiaomi released base and instruction-tuned MiMo-V2-Flash weights with a 256K context window.",
    "details": "The model activates 15B of its 309B parameters per token. It interleaves sliding-window and global attention to reduce the cost of processing long sequences.",
    "dateNote": ""
  },
  "gemini-3-flash": {
    "summary": "Google made Gemini 3 Flash the default in the Gemini app and AI Mode in Search.",
    "details": "The model can answer questions about images, analyze video clips and extract structured data. Google made it available through the Gemini API and Vertex AI.",
    "dateNote": ""
  },
  "glm-4-7": {
    "summary": "GLM-4.7 can retain earlier reasoning across turns in a coding session.",
    "details": "Developers can turn thinking on or off for each turn. During a sequence of tool calls, the model can reuse earlier analysis to avoid repeating work.",
    "dateNote": ""
  },
  "minimax-m2-1": {
    "summary": "MiniMax-M2.1 expands programming support across systems, web and mobile development.",
    "details": "Training placed more emphasis on Rust, Go, Java, Kotlin, Objective-C and TypeScript. The model can work on low-level components and application interfaces within the same project.",
    "dateNote": ""
  },
  "glm-4-7-flash": {
    "summary": "Z.ai released the GLM-4.7-Flash weights for local deployment and coding.",
    "details": "The mixture-of-experts model activates about 3B of its 30B parameters per token. Developers can choose whether to enable thinking and serve the model with vLLM or SGLang.",
    "dateNote": "Z.ai published the model card and weights on Hugging Face on January 19."
  },
  "kimi-k2-5": {
    "summary": "Kimi combines visual understanding, coding, and agent collaboration.",
    "details": "The model extends the K2 family toward multimodal work.",
    "dateNote": ""
  },
  "step-3-5-flash": {
    "summary": "Sparse mixture-of-experts modeling balances speed with agent capabilities.",
    "details": "The model targets reasoning and agent tasks, with downloadable weights.",
    "dateNote": "Uses the February 2 release entry in the official repository’s News section."
  },
  "claude-opus-4-6": {
    "summary": "Opus expands complex codebase analysis and long-running agent tasks.",
    "details": "Adaptive thinking and a million-token context beta target coding and research.",
    "dateNote": ""
  },
  "gpt-5-3-codex": {
    "summary": "Coding and general reasoning combine in longer engineering workflows.",
    "details": "This records a new Codex model, not the original Codex product.",
    "dateNote": ""
  },
  "glm-5": {
    "summary": "GLM moves from individual coding tasks toward broader software engineering.",
    "details": "The official technical announcement also describes open weights.",
    "dateNote": "Uses February 12 from the official technical blog, not earlier access on other channels."
  },
  "gpt-5-3-codex-spark": {
    "summary": "A smaller model previews rapid, interactive coding.",
    "details": "The initial research preview is limited in scope and is not a general API launch.",
    "dateNote": ""
  },
  "minimax-m2-5": {
    "summary": "Reinforcement learning targets practical coding, search, office work, and tools.",
    "details": "The update emphasizes multi-step execution in real environments.",
    "dateNote": ""
  },
  "seed-2": {
    "summary": "ByteDance introduces multimodal models for real-world agent tasks.",
    "details": "Pro, Lite, and Mini are grouped by their common family release date.",
    "dateNote": ""
  },
  "qwen-3-5": {
    "summary": "Native multimodality and agent capabilities come together in a large expert model.",
    "details": "The first announcement introduces Qwen3.5-397B-A17B.",
    "dateNote": "Uses the official blog timestamp of February 15, 2026 at 20:00 UTC, equivalent to February 16 at 04:00 in Beijing. The page date follows the browser’s time zone."
  },
  "claude-sonnet-4-6": {
    "summary": "Sonnet improves coding, visual interaction, planning, and knowledge work.",
    "details": "A million-token context is initially available in beta.",
    "dateNote": ""
  },
  "gemini-3-1": {
    "summary": "Gemini strengthens reasoning for scientific, engineering, and complex tasks.",
    "details": "The model is provided through developer platforms and Gemini products.",
    "dateNote": ""
  },
  "gpt-5-4": {
    "summary": "Reasoning, coding, and native computer use target professional work.",
    "details": "GPT-5.4 launches in ChatGPT, the API, and Codex. GPT-5.4 Pro launches the same day in ChatGPT and the API.",
    "dateNote": ""
  },
  "nemotron-3-super": {
    "summary": "Hybrid experts and long context support multi-agent work.",
    "details": "Super has 120B total parameters and approximately 12B active parameters.",
    "dateNote": ""
  },
  "mistral-small-4": {
    "summary": "One model combines reasoning, vision, and coding with adjustable thinking.",
    "details": "Weights use Apache 2.0; effort settings remain one release.",
    "dateNote": ""
  },
  "mimo-v2-pro": {
    "summary": "MiMo expands flagship reasoning and multimodal understanding.",
    "details": "Same-day Pro and Omni releases are grouped; speech-only synthesis is excluded.",
    "dateNote": ""
  },
  "minimax-m2-7": {
    "summary": "MiniMax-M2.7 coordinates teams of agents and finds tools on demand.",
    "details": "During reinforcement learning experiments, MiniMax used the model to record past attempts and turn recurring procedures into reusable skills for later experiments.",
    "dateNote": ""
  },
  "gemma-4": {
    "summary": "Google released four Gemma 4 models under Apache 2.0 for devices ranging from phones to workstations.",
    "details": "The on-device E2B and E4B models accept audio. The larger versions use a 26B mixture-of-experts architecture and a 31B dense architecture. All four understand images and video.",
    "dateNote": ""
  },
  "glm-5-1": {
    "summary": "GLM-5.1 iterates on code over long sessions by running, checking and revising its work.",
    "details": "In a web development example from Z.ai, the model inspected the result after each round, identified missing features, styling issues and broken interactions, then planned the next changes.",
    "dateNote": ""
  },
  "muse-spark": {
    "summary": "Meta introduces a new family combining multimodality, reasoning, and tools.",
    "details": "Muse Spark first appears in Meta AI products, separately from Llama.",
    "dateNote": ""
  },
  "claude-opus-4-7": {
    "summary": "Opus improves difficult engineering and visual understanding.",
    "details": "Long tasks gain stronger self-checking; this is a released model update.",
    "dateNote": ""
  },
  "gpt-5-5": {
    "summary": "GPT improves tasks spanning multiple tools and applications.",
    "details": "ChatGPT and Codex launch first, with API access following the next day.",
    "dateNote": "ChatGPT and Codex: April 23. API availability: April 24."
  },
  "mimo-v2-5": {
    "summary": "MiMo upgrades complex tasks, multimodal work, and inference efficiency.",
    "details": "The official model log records the same-day V2.5 and Pro releases. From October 14, 2026 at 18:00 (UTC+8), V2.5 and Pro API requests automatically route to V2.6 Flash and Pro respectively, at the replacement models’ rates. The old identifiers stop working on October 21 at 10:00 (UTC+8). This API retirement does not affect the released model weights.",
    "dateNote": ""
  },
  "deepseek-v4": {
    "summary": "Pro and Flash previews introduce million-token context and open weights.",
    "details": "The entry records the preview generation, before Pro general availability.",
    "dateNote": "Dated to the joint preview of Pro and Flash."
  },
  "gemini-3-5-flash": {
    "summary": "Google I/O introduces a Flash update focused on speed and agent tasks.",
    "details": "Introduced with the Gemini app updates at Google I/O, with a focus on fast responses and task execution. Since October 8, 2026, the deprecated gemini-3.5-flash API identifier automatically routes requests to Gemini 3.6 Flash.",
    "dateNote": ""
  },
  "qwen-3-7-max": {
    "summary": "Alibaba introduced Qwen3.7-Max at its Cloud Summit for coding and extended office tasks.",
    "details": "The model can coordinate multiple agents working on project code, documents and tool calls, then combine their results.",
    "dateNote": "Alibaba Cloud announced the model on May 20."
  },
  "mistral-medium-3-5": {
    "summary": "A public preview targets sustained coding and remote agent tasks.",
    "details": "The 128B model is introduced alongside Vibe remote agents.",
    "dateNote": ""
  },
  "claude-opus-4-8": {
    "summary": "Opus improves tool use, complex judgments, and collaboration.",
    "details": "It extends Opus 4.7 alongside longer-running Claude Code workflows.",
    "dateNote": ""
  },
  "step-3-7-flash": {
    "summary": "Step 3.7 Flash combines image understanding and web search to work from screenshots and navigate interfaces.",
    "details": "With text and image inputs and a 256K context window, agents can compare screenshots, search results and project code within one task.",
    "dateNote": ""
  },
  "minimax-m3": {
    "summary": "Sparse attention adds native image and video understanding.",
    "details": "Long-context engineering and knowledge work are central use cases.",
    "dateNote": ""
  },
  "claude-fable-5": {
    "summary": "Fable and Mythos target demanding coding and knowledge work.",
    "details": "Fable has broader access; Mythos has restricted availability.",
    "dateNote": "Later access was paused in June and resumed on July 1. The original release date is retained."
  },
  "kimi-k2-7-code": {
    "summary": "Kimi improves long-running coding, tool calls, and efficient thinking.",
    "details": "The date comes from the official Kimi Code model log.",
    "dateNote": ""
  },
  "glm-5-2": {
    "summary": "GLM-5.2 becomes available to Coding Plan subscribers, extending long-running coding and project-level work.",
    "details": "All Coding Plan subscription tiers received access on June 13, followed by API, chat and open-weight availability. The model targets long-running coding, complex engineering and project-context handling. Service access and weight publication are distinct stages.",
    "dateNote": "Records initial public Coding Plan availability on June 13. The official platform log’s June 16 entry covers the later API and chat release, rather than the earliest availability."
  },
  "claude-sonnet-5": {
    "summary": "Sonnet expands planning, browser use, terminal work, and sustained execution.",
    "details": "Reasoning-effort settings are grouped within the same release.",
    "dateNote": ""
  },
  "hunyuan-hy3": {
    "summary": "Tencent improves long-running agents and product integration.",
    "details": "This is the official Hy3 release, distinct from its earlier preview.",
    "dateNote": "",
    "name": "Hunyuan Hy3"
  },
  "gpt-5-6": {
    "summary": "Sol, Terra, and Luna address different knowledge-work and coding needs.",
    "details": "The family balances capability and efficiency across ChatGPT, Codex, and APIs.",
    "dateNote": "Records the official release rather than the earlier Sol preview."
  },
  "muse-spark-1-1": {
    "summary": "Muse improves coding, computer use, and multimodal understanding.",
    "details": "The model announcement accompanies a public preview of the Meta Model API.",
    "dateNote": "Uses July 9, as dated in the Meta AI model announcement."
  },
  "grok-4-5": {
    "summary": "Grok advances coding, agent tasks, and professional knowledge work.",
    "details": "The entry follows the date on the official technical announcement.",
    "dateNote": "Uses July 16 on the official article rather than reports or earlier availability."
  },
  "kimi-k3": {
    "summary": "Kimi K3 combines native vision and long context to work with interface screenshots and code together.",
    "details": "It launched in Kimi, Kimi Work, Kimi Code and the Kimi API. Moonshot AI subsequently released the full weights under the Kimi K3 License.",
    "dateNote": ""
  },
  "gemini-3-6-flash": {
    "summary": "Flash improves reasoning efficiency alongside a lighter Flash-Lite model.",
    "details": "The same-day family announcement also introduces a restricted Cyber variant.",
    "dateNote": ""
  },
  "claude-opus-5": {
    "summary": "Claude Opus 5 supports changes across codebases, document analysis and computer use.",
    "details": "The model can work with text and images in a 1M-token context. At launch, Anthropic evaluated software engineering on Frontier-Bench and computer use on OSWorld 2.0.",
    "dateNote": ""
  },
  "qwen-3-8-max": {
    "summary": "A native vision-language flagship supports a one-million-token context.",
    "details": "The QwenCloud model log dates initial availability to August 3 and the updated snapshot to September 2.",
    "dateNote": ""
  },
  "grok-4-6": {
    "summary": "Grok 4.6 arrived in Cursor and Grok Build for changes across files and interactive app development.",
    "details": "The model can gather information, analyze a codebase and build an interface in one extended task. It also launched through the API.",
    "dateNote": "Both the official article and API release log date Grok 4.6 to August 12."
  },
  "qwen-3-8": {
    "summary": "Qwen opens 2.4T-A95B weights, followed by a 27B model.",
    "details": "The first family entry uses the earlier large-model weight release.",
    "dateNote": "2.4T-A95B weights: August 12. 27B weights: August 14.",
    "name": "Qwen3.8 open-weight family"
  },
  "deepseek-v4-pro-0813": {
    "summary": "V4 Pro reaches general availability with stronger agents and Responses API support.",
    "details": "DeepSeek introduced the V4 preview in April. Its release log dates general availability of the V4-Pro 0813 snapshot to August 13.",
    "dateNote": "",
    "name": "DeepSeek-V4-Pro (GA)"
  },
  "gemini-3-7-flash": {
    "summary": "Flash improves multi-step coding, knowledge work, and web development.",
    "details": "Developer, enterprise, and consumer channels have separate rollout paths. Since October 8, 2026, the deprecated gemini-3.7-flash API identifier automatically routes requests to Gemini 3.8 Flash.",
    "dateNote": ""
  },
  "glm-5-3": {
    "summary": "GLM strengthens complex coding and extended task execution.",
    "details": "The model targets complex coding and extended engineering tasks.",
    "dateNote": "Uses the August 18 release entry in the official Z.ai platform log."
  },
  "glm-5-3-flash": {
    "summary": "Native vision and hybrid linear/sparse attention support coding, browser, and GUI tasks.",
    "details": "The model can read interfaces, rendered results, and interaction feedback, with tool use for office documents and financial research.",
    "dateNote": ""
  },
  "qwen-3-8-flash": {
    "summary": "Qwen3.8-Flash supports a 1M-token context for long documents, images and video.",
    "details": "It can process a codebase or a long conversation in a single request. The input limit depends on the selected thinking mode.",
    "dateNote": ""
  },
  "hunyuan-hy4-preview": {
    "summary": "Tencent opens a flagship preview for long-context and complex work.",
    "details": "Weights and API access are offered while the Preview label is retained.",
    "dateNote": "",
    "name": "Hunyuan Hy4 Preview"
  },
  "claude-fable-5-1": {
    "summary": "Fable and Mythos improve coding, knowledge work, and research.",
    "details": "Fable has general access while Mythos remains primarily partner-restricted.",
    "dateNote": ""
  },
  "gemini-3-8-flash": {
    "summary": "Flash improves sustained coding and professional reasoning.",
    "details": "A separate Cyber variant remains available only through approved programs.",
    "dateNote": ""
  },
  "muse-spark-1-3": {
    "summary": "Muse improves long-running agents, coding, and continued collaboration.",
    "details": "Muse Code and the Meta Model API provide access; effort tiers are merged.",
    "dateNote": ""
  },
  "qwen-3-8-max-0902": {
    "summary": "Improves engineering projects, multi-tool orchestration, chart reasoning, and document parsing.",
    "details": "The snapshot focuses on long-running autonomous development and end-to-end task delivery, retaining the one-million-token context and thinking mode.",
    "dateNote": "Snapshot available September 2; default endpoint switched September 5."
  },
  "gpt-6-astra": {
    "summary": "GPT combines reasoning, computer use, and multi-step professional work.",
    "details": "The official announcement focuses on browser tasks and software engineering. GPT-Rosalind-6 Research, announced on October 30 for approved life-sciences researchers, uses the same Astra weights, with no added training data or further post-training.",
    "dateNote": "Cross-checked with the September 3 official safety overview; rollout was staged."
  },
  "deepseek-v4-flash-0731": {
    "summary": "The production V4 Flash model entered public API testing with native Responses API support and improvements to coding and multi-step tool use.",
    "details": "The July update kept the preview architecture and parameter count, with a new round of post-training. The experimental V4-Flash-Vision-Exp added vision on August 21. Both versions retired on September 10. Their API names now route requests to the current Flash model.",
    "dateNote": "Dated to public API testing of the production Flash model."
  },
  "deepseek-v4-1-flash-1017": {
    "summary": "The 1017 update reduces runtime and output length on coding and agent tasks.",
    "details": "The web app, mobile app and deepseek-flash API switched to this checkpoint together. DeepSeek added file and web APIs on November 13. From November 18, model-initiated search and fetch calls were billed only for the tokens returned.",
    "dateNote": "Dated to the 1017 service update and weight release."
  },
  "deepseek-v4-1-flash": {
    "summary": "The first V4.1 release uses an asymmetric encoder and decoder for native vision and tool use.",
    "details": "Flash is the smallest model in the new architecture family. It combines images and text for reasoning and coding. DeepSeek also released the weights and technical report.",
    "dateNote": "Dated to the initial public release of V4.1 Flash."
  },
  "kimi-k2-8-preview": {
    "summary": "Kimi Code gains a stronger coding and agent preview.",
    "details": "Product availability does not imply standalone weights have been released.",
    "dateNote": ""
  },
  "qwen-3-8-omni-flash": {
    "summary": "Text, images, audio, and video share one multimodal model.",
    "details": "The later Realtime interface is an additional service release.",
    "dateNote": ""
  },
  "step-5-preview": {
    "summary": "A flagship preview targets long-running engineering, knowledge work and financial research.",
    "details": "The preview now has public BF16, FP8 and NVFP4 weights under StepFun Model License 1.0. It has 600B total and 27B active parameters and supports multimodal understanding and up to one million tokens of context.",
    "dateNote": "Retains the September 20 preview date, cross-checked with launch reporting. Public weights and the license were verified on October 17; repository preparation dates are not used as the public release date."
  },
  "grok-4-7": {
    "summary": "Grok 4.7 checks its changes and manages a growing context during extended coding tasks.",
    "details": "Compared with 4.6, it uses a larger base model and more reinforcement learning on tasks that take hours to complete. Training also covered the Grok Bot tool environment.",
    "dateNote": ""
  },
  "claude-opus-5-5": {
    "summary": "Opus targets complex knowledge work, coding, and judgment-intensive tasks.",
    "details": "The first Claude 5.5 model focuses on task completion and runtime efficiency.",
    "dateNote": ""
  },
  "gpt-6-sol-luna": {
    "summary": "Two GPT-6 models address different speed and cost requirements.",
    "details": "Sol and Luna build on Astra across products and APIs.",
    "dateNote": "Cross-checked with the September 22 update to the official GPT-6 Astra page."
  },
  "mimo-v2-6": {
    "summary": "Xiaomi released MiMo-V2.6 Pro and Flash with text, image, audio and video inputs.",
    "details": "Pro targets complex projects that require sustained reasoning and multiple steps. Flash targets frequent requests and batch workloads. Pro also offers an Ultraspeed service for latency-sensitive applications.",
    "dateNote": ""
  },
  "claude-sonnet-5-5": {
    "summary": "The second Claude 5.5 model supports coding, document processing, and office tasks.",
    "details": "The second Claude 5.5 model complements Opus for everyday use.",
    "dateNote": ""
  },
  "gpt-6-1-sol": {
    "summary": "Improves coding, computer use, and professional work, with task delegation available within a request.",
    "details": "GPT-6.1 Sol retains Sol’s standard uncached input and output rates, supports image input and a 1,050,000-token context, and improves extended tool workflows. Multi-agent is a beta feature; reasoning settings and product integrations are grouped into this release.",
    "dateNote": "Uses the September 29 API changelog. Staged availability in ChatGPT Work and Codex is not counted as a separate model launch."
  },
  "gemini-4-argon": {
    "summary": "A new multimodal generation for complex coding, knowledge work, and cyber defense, with sustained reasoning and tool use.",
    "details": "Initially offered to invited cyber-defense teams through Fairwind on September 30, Argon became generally available through the Gemini API on October 13. Developers can use the paid API; Google AI Ultra provides access in AI Studio and Antigravity, while the Gemini app offers access to Pro and Ultra subscribers.",
    "dateNote": "Keeps the September 30 announcement date. General API availability and the Gemini app rollout on October 13 are recorded as later developments."
  },
  "bloom": {
    "summary": "BigScience releases a 176B multilingual model with weights and training artifacts.",
    "details": "BLOOM generates text in 46 natural languages and 13 programming languages. Developed through a cross-institution research collaboration, it is available for download under the BigScience RAIL license.",
    "dateNote": "Uses the public release announcement, distinct from training completion and the later BLOOMZ release."
  },
  "stanford-alpaca": {
    "summary": "Synthetic instruction data adapts LLaMA into a small instruction-following model.",
    "details": "Alpaca 7B fine-tunes LLaMA 7B on 52,000 instruction examples generated by text-davinci-003. The initial release includes data, generation and training code, and a research demo; model weights are not released at the same time.",
    "dateNote": "Uses the Stanford CRFM research announcement. The work is subject to noncommercial research restrictions."
  },
  "llava": {
    "summary": "Visual instruction tuning connects an image encoder and a language model for multimodal conversation.",
    "details": "Visual Instruction Tuning uses GPT-4-generated image-language instruction data to connect a vision encoder with a language model for image understanding and multimodal dialogue.",
    "dateNote": "Uses the first arXiv submission; later LLaVA 1.5 and 1.6 releases are separate versions."
  },
  "gpt-j-6b": {
    "summary": "An openly available six-billion-parameter language model provides an early foundation for locally run general-purpose LLMs.",
    "details": "Ben Wang and Aran Komatsuzaki trained GPT-J with Mesh Transformer JAX, with weights distributed through EleutherAI. Trained on The Pile with rotary position embeddings, it is a base text-generation model rather than an instruction-tuned chat model.",
    "dateNote": "Uses the author’s June 4, 2021 announcement, rather than inferring a day from month-only repository citation metadata."
  },
  "chatglm-6b": {
    "summary": "Tsinghua KEG and Zhipu release a bilingual Chinese–English dialogue model that can run locally on consumer GPUs after quantization.",
    "details": "The 6.2-billion-parameter ChatGLM-6B combines GLM pretraining with instruction tuning and represents an early open Chinese chat model.",
    "dateNote": "Uses March 14, 2023 from the official historical announcement. This records ChatGLM-6B weight availability, distinct from the concurrent larger ChatGLM closed test."
  },
  "starcoder": {
    "summary": "BigCode releases code-generation models, training resources and evaluation tools covering more than 80 programming languages.",
    "details": "Led jointly by Hugging Face and ServiceNow, BigCode released the roughly 15-billion-parameter StarCoder family trained on The Stack, with code completion and fill-in-the-middle support.",
    "dateNote": "Uses the official May 4, 2023 announcement. The same-day StarCoderBase and StarCoder releases are grouped together."
  },
  "olmo": {
    "summary": "Ai2 releases weights, training code, data and checkpoints to support reproducible research into language-model training and evaluation.",
    "details": "The first OLMo release provides 1B and 7B base models alongside the Dolma dataset, training materials and evaluation tools. Its release extends beyond weights to the resources needed to study training, representing transparent, reproducible LLM research. Models and code use Apache 2.0.",
    "dateNote": "Uses Ai2’s initial February 1, 2024 announcement, separate from later checkpoints and OLMo 2."
  },
  "ling-3-1-flash-1019": {
    "summary": "Ant released weights for the 1019 checkpoint after further post-training for reasoning and agent tasks.",
    "details": "The model has 560B total parameters with 25B active per token. Its model card lists a 1M context window and an MIT license.",
    "dateNote": "Dated to publication of the weights in the official repository. The 1019 suffix identifies the checkpoint."
  },
  "ling-3-1-flash": {
    "summary": "Ling-3.1-flash supports coding, tool use and multi-step agent tasks, with a choice of reasoning modes.",
    "details": "The hybrid linear attention and MoE architecture activates 25B of 560B parameters per token. The original API supports a 256K context window and the open weights support 1M.",
    "dateNote": "Dated to the initial announcement by Ant Ling."
  },
  "muse-wonder": {
    "summary": "Meta’s new multimodal models target sustained coding, computer use, and professional tasks, with cross-session memory and sub-agent delegation.",
    "details": "Wonder is available in preview through Meta Model API and in Muse Code. Full is limited to Muse Code Power Usage and Maximum Usage subscribers. Both accept text, images, audio, and video and generate text; public API rates apply only to Wonder. A later rollout in the Muse app remains planned.",
    "dateNote": "Uses October 12 from both Meta’s announcement and model card. The two models share one family entry, with their distinct access scopes retained."
  },
  "seedance-1-0": {
    "summary": "Text- and image-to-video generation with multiple shots in one sequence and 1080p output.",
    "details": "The first Seedance generation supports text and image conditioning. Its release report demonstrates multiple shots within a 10-second clip. Native audio generation belongs to later releases.",
    "dateNote": "Dated to the official release announcement; the technical report was submitted to arXiv on June 10, 2025."
  },
  "seedance-1-5-pro": {
    "summary": "Introduces native joint audio-video generation with synchronized dialogue, music and sound effects.",
    "details": "A unified audio-video architecture supports text-driven and image-conditioned generation, including multilingual and dialect lip synchronization. It is the Seedance release that adds native audio to video generation.",
    "dateNote": "Officially launched and made available for use on this date; the technical report was submitted the previous day."
  },
  "seedance-2-0": {
    "summary": "Uses text, image, video and audio references for video generation and editing.",
    "details": "Seedance 2.0 uses a unified audio-video generation architecture and supports 15-second multi-shot output. The announcement specifies up to nine image, three video and three audio references; these limits do not describe version 2.5.",
    "dateNote": "Dated to the February 12 official announcement. Testing in China preceded it; this date does not mark general worldwide API availability."
  },
  "seedance-2-5": {
    "summary": "Extends single-pass generation to 30 seconds with richer references, continuation and targeted editing.",
    "details": "Supports up to 30 images, 10 video clips and 10 audio clips as references, with timestamp-based audio-video editing. BytePlus described an enterprise 4K trial on October 27. On November 16, Volcengine Ark enabled 4K output on the existing standard API model. The standard model supports up to 4K, while Flash offers 480p and 720p.",
    "dateNote": "Rollout began in Jimeng AI, Doubao Pro and other products on this date. BytePlus ModelArk API access was described as coming soon at launch."
  },
  "wan-2-1": {
    "summary": "Releases video model weights and inference code, with 1.3B and 14B models for text- and image-to-video generation.",
    "details": "The initial release includes T2V-1.3B, T2V-14B and I2V-14B models. The 14B models support 480p and 720p configurations, while 480p is recommended for 1.3B. First/last-frame and VACE editing models were released later.",
    "dateNote": "Dated to the official repository's inference-code and weight release. The technical report followed in March."
  },
  "wan-2-2": {
    "summary": "Introduces mixture-of-experts video generation and releases a 5B text/image-to-video model for consumer GPUs.",
    "details": "The initial models are T2V-A14B, I2V-A14B and TI2V-5B. The 5B model unifies text- and image-to-video generation at 720p and 24 fps. Speech-driven S2V and Animate models followed in separate releases.",
    "dateNote": "Dated to the official repository's code and weight release."
  },
  "wan-2-5-preview": {
    "summary": "Adds native synchronized audio-video generation and extends Wan clips to 10 seconds.",
    "details": "The Apsara Conference preview introduced updated text- and image-to-video models trained for synchronized sound and visuals. This node covers video models only, excluding the image generation and editing models presented alongside them.",
    "dateNote": "Dated to the official Apsara Conference preview, not later regional commercial API launch dates."
  },
  "wan-2-6": {
    "summary": "Adds reference-to-video generation that preserves a subject's appearance and voice across scenes.",
    "details": "The family includes text-, image- and reference-to-video models, with multi-shot narratives and audio-video output up to 15 seconds. Reference videos can provide both appearance and voice. Image models in the same family are outside this node.",
    "dateNote": "Officially announced on this date with access through Model Studio and wan.video."
  },
  "wan-2-7-video": {
    "summary": "Combines video generation, references and natural-language editing with multimodal inputs and shot consistency.",
    "details": "The official video series includes T2V, I2V, R2V and VideoEdit models for generation, continuation, references and editing. Its launch description specifies 2–15-second output at 720p and 1080p. It is distinct from Wan 2.7 Image, released on April 1.",
    "dateNote": "Dated to the April 3 release in the official model changelog; the English announcement was published on April 7."
  },
  "wan-3-0-video": {
    "summary": "Unifies video generation and editing, with clips up to 30 seconds and references from documents and web pages.",
    "details": "The model supports text, image, audio and video inputs, with document and web references, for text-, image-, first/last-frame and reference-to-video generation. Standard output supports 480p, 720p and 1080p. Prime is a speed-optimized version of the same generation and is not a separate node.",
    "dateNote": "Entered testing on August 6; the August 7 announcement required users to apply for access. General launch followed on August 24. The timeline retains the initial testing date."
  },
  "hunyuan-video": {
    "summary": "Tencent releases video model weights and inference code for text-conditioned video generation.",
    "details": "The initial release is a text-to-video model, with official 540p and 720p inference configurations. The image-to-video branch followed in March 2025 and is not part of the December 2024 release's input capabilities.",
    "dateNote": "Dated to the weight and inference-code release consistently recorded by the official repository and license."
  },
  "hunyuan-video-1-5": {
    "summary": "Provides text- and image-to-video generation with 8.3B parameters and lower local hardware requirements.",
    "details": "Unifies text- and image-to-video generation with native 480p and 720p models, plus a separate super-resolution network for 1080p output. 1080p is upscaled output, not a native base-model resolution. Training code followed in December.",
    "dateNote": "Dated to the November 20 code and weight release recorded by this model's repository and model card; the license and parent repository announcement state November 21."
  },
  "sora": {
    "name": "Sora",
    "summary": "OpenAI introduced the Sora research model for generating video from text, images or existing footage.",
    "details": "The research team demonstrated videos up to about a minute long using a diffusion transformer operating on spacetime patches. OpenAI made Sora Turbo available to ChatGPT Plus and Pro subscribers on December 9, 2024. The Sora app and website closed on April 26, 2026.",
    "dateNote": "The date marks the research announcement and technical report, not a public product launch."
  },
  "veo": {
    "name": "Veo",
    "summary": "Google DeepMind introduced Veo with 1080p video demonstrations and a private VideoFX preview for selected creators.",
    "details": "The launch emphasized text-directed scenes and camera work, demonstrating clips longer than a minute. A December 2024 Vertex AI preview explicitly supported both text and image prompts for the same generation.",
    "dateNote": "The date marks the Google I/O announcement and creator preview, not the later Vertex AI launch."
  },
  "sora-turbo": {
    "name": "Sora Turbo",
    "summary": "The faster Sora Turbo model launched through Sora.com for ChatGPT Plus and Pro subscribers.",
    "details": "It supported text, image and video inputs with storyboard, remix and extension tools. Product limits reached 1080p and 20 seconds, depending on the plan. The Sora web and app service closed on April 26, 2026.",
    "dateNote": "OpenAI demonstrated the research model on February 15 and opened Sora Turbo to subscribers on December 9."
  },
  "veo-2": {
    "name": "Veo 2",
    "summary": "Veo 2 updated motion, physical realism and camera controls, with expanded access through VideoFX.",
    "details": "It later powered video generation in Gemini and Whisk: Gemini produced eight-second 720p clips from text, while Whisk animated images into eight-second clips. Launch demonstrations and later product limits are kept separate.",
    "dateNote": "The date marks the Veo 2 announcement and expanded VideoFX preview. Gemini and Whisk integration followed in April 2025."
  },
  "veo-3": {
    "name": "Veo 3",
    "summary": "Veo 3 introduced native dialogue, sound effects and ambient audio alongside video generation in Gemini, Flow and Vertex AI.",
    "details": "Text and image prompts control a generation process that produces both sound and video. Initial access targeted U.S. Google AI Ultra users and enterprise channels. Later API and regional releases had separate schedules; the Veo 3.0 API documentation now marks the model deprecated.",
    "dateNote": "The date marks the Google I/O model launch and initial access, not simultaneous general availability in every region or API variant."
  },
  "sora-2": {
    "name": "Sora 2",
    "summary": "Sora 2 added synchronized dialogue and sound effects, with updated motion, physical consistency and shot control.",
    "details": "Initial access used invitations in the U.S. and Canada through the Sora app and web, alongside the higher-quality Sora 2 Pro variant. The web and app closed on April 26, 2026; Sora 2, Pro and the Videos API shut down on September 24.",
    "dateNote": "The date marks the model and invitation-based product launch. API access was still planned for a later release."
  },
  "veo-3-1": {
    "name": "Veo 3.1",
    "summary": "Veo 3.1 updated audiovisual generation and prompt following, with stronger reference-image, frame and extension controls.",
    "details": "The model arrived through Flow, Gemini and developer services, with individual editing features rolling out by channel. A January 2026 update added portrait reference-image generation and enhanced 1080p/4K output. Fast and Lite are speed and cost tiers of the same generation.",
    "dateNote": "The date marks the initial Veo 3.1 announcement and preview. Features added in 2026 are not presented as launch specifications."
  },
  "gemini-omni-flash": {
    "name": "Gemini Omni Flash",
    "summary": "The first Gemini Omni model combined multimodal inputs with video generation and conversational editing.",
    "details": "It arrived in Gemini, Google Flow and YouTube creation tools, combining text, images, video and restricted voice references to produce video with audio. Audio references were initially limited to voice identity; standalone image and audio outputs remained planned.",
    "dateNote": "The date marks the Google I/O announcement and start of consumer rollout. Developer APIs were announced for a later release."
  },
  "gemini-omni-1-1-flash": {
    "name": "Gemini Omni 1.1 Flash",
    "summary": "Omni 1.1 Flash added scene extension, first-and-last-frame control, 360p drafts and upscaled output up to 4K.",
    "details": "Extensions add ten-second segments up to 40 seconds in total, using up to ten seconds of prior context; this is not a 40-second single-generation limit. It launched through Gemini and enterprise APIs and Flow, with integrations documented for Adobe Firefly, Figma Weave and Runway.",
    "dateNote": "The date marks the 1.1 model and added controls, not a duplicate entry for the original Omni API rollout."
  },
  "kling-1": {
    "name": "Kling",
    "summary": "Kuaishou opened testing for Kling, a DiT video model designed to model motion across space and time.",
    "details": "The original Kling combined a proprietary 3D VAE with spatiotemporal attention for text-to-video, later adding image-to-video and video extension.",
    "dateNote": "Uses June 6, when testing applications opened, as confirmed by Kuaishou's retrospective. The English announcement followed on June 10 and global beta access on July 25."
  },
  "kling-2": {
    "name": "Kling 2.0",
    "summary": "Kling's second generation introduced multimodal visual language for generation and editing with text, reference images and video clips.",
    "details": "The 2.0 Master edition improved motion and instruction following, with text- and image-guided insertion, removal and replacement within video clips.",
    "dateNote": "Uses the date of Kuaishou's global Kling 2.0 launch."
  },
  "kling-o1": {
    "name": "Kling O1",
    "summary": "Kling O1 unified video generation and editing in a multimodal model guided by reference material and natural language.",
    "details": "It accepts text, image, video and subject references for generation, local editing, style transfer and shot extension.",
    "dateNote": "The December 2 announcement explicitly states that the model launched on December 1."
  },
  "kling-3": {
    "name": "Kling 3.0 / 3.0 Omni",
    "summary": "Kling 3.0 brought native audiovisual generation, multi-shot storytelling and subject consistency into one video-model generation.",
    "details": "Video generation extends to 15 seconds. Omni adds character and voice references from video alongside shot-by-shot storyboard control.",
    "dateNote": "Uses the official announcement date; initial early access was limited to Ultra subscribers."
  },
  "runway-gen-1": {
    "name": "Runway Gen-1",
    "summary": "Runway Gen-1 used an input video's structure while changing its appearance through text or image references.",
    "details": "The diffusion model separated structure and content control for video stylization, storyboard visualization and localized transformations.",
    "dateNote": "Uses the associated paper's first arXiv submission date; the official product research page only specifies February 2023."
  },
  "runway-gen-2": {
    "name": "Runway Gen-2",
    "summary": "Runway Gen-2 added text-to-video generation alongside image- and video-guided control.",
    "details": "Unlike Gen-1's reliance on existing video structure, Gen-2 could generate new video from text, with additional image-reference, stylization and storyboard modes.",
    "dateNote": "Uses the March 20 date of Runway's official announcement video; the public web product followed later. The research page's current month field conflicts with that announcement record."
  },
  "runway-gen-3-alpha": {
    "name": "Runway Gen-3 Alpha",
    "summary": "Runway Gen-3 Alpha introduced a new training infrastructure for stronger motion, detail and temporal control.",
    "details": "Joint image-video training and dense temporal captions describe actions within a clip, improving complex scenes and human motion.",
    "dateNote": "Uses the official model announcement date; public availability expanded afterward."
  },
  "runway-gen-4": {
    "name": "Runway Gen-4",
    "summary": "Runway Gen-4 used reference images to maintain consistent characters, objects and scenes across shots.",
    "details": "The video model combines an input image with a text prompt, emphasizing visual continuity across changes in viewpoint and setting.",
    "dateNote": "Uses the March 31 release date recorded in Runway's official research index."
  },
  "runway-gen-4-5": {
    "name": "Runway Gen-4.5",
    "summary": "Runway Gen-4.5 improves complex motion, physical consistency and prompt adherence.",
    "details": "It launched with text-to-video and later added image-to-video, with pretraining and post-training improvements to motion and temporal stability.",
    "dateNote": "Uses December 1 from the model announcement. The research index lists November 1, which conflicts with the article and its November 30 evaluation date."
  },
  "hailuo-01": {
    "name": "Hailuo-01 (Video-01)",
    "summary": "MiniMax released Video-01, the first generation of its Hailuo video-model line.",
    "details": "It generated short clips from text, with image references supported in the first-generation family. Official specifications list 720p, 25fps and up to six seconds.",
    "dateNote": "Uses August 31 from MiniMax's original Video-01 announcement. Later Hailuo-01 naming and image-to-video support are grouped in this generation."
  },
  "hailuo-02": {
    "name": "Hailuo 02",
    "summary": "Hailuo 02 introduced noise-aware compute redistribution to improve physical motion, instruction following and video detail.",
    "details": "It supports text-to-video and image-to-video with native 1080p output, while clip duration depends on resolution.",
    "dateNote": "Uses the official MiniMax Hailuo 02 release date."
  },
  "minimax-h3": {
    "name": "MiniMax H3",
    "summary": "MiniMax H3 unified multimodal references with native audiovisual generation and subsequently released its model weights.",
    "details": "The 33B single-stream Transformer accepts text, image, video and audio references. Open base checkpoints generate 768p audiovisual clips. The full hosted workflow supports 2K. On October 29, Pika released Pika H3 Flex, a model it post-trained on H3 to generate synchronized audio and video in six sampling steps.",
    "dateNote": "The model launched on July 31; MiniMax announced open weights on August 3. The license's August 2 date is not treated as the original release."
  },
  "reflection-beam-1": {
    "summary": "Reflection’s first model targets coding, reasoning and sustained agent tasks, with weights subsequently released under Apache 2.0.",
    "details": "The sparse MoE has 501B total and 23B active parameters, a one-million-token context, and text input and output. BF16, FP8 and NVFP4 weights support established inference frameworks and coding tools.",
    "dateNote": "First announced on October 5 with early-access applications; weights and public services launched on October 16. Precision formats and the speculative decoder are grouped here."
  },
  "muse-spark-open": {
    "summary": "Meta releases a distinct open-weight Muse Spark model for multimodal understanding, coding and sustained tool use.",
    "details": "The model has 816B total and 42B active parameters and a one-million-token context. It accepts text, images, audio and video and generates text. The open version has additional safety post-training and uses the Muse Model License, with local deployment and third-party inference support.",
    "dateNote": "Uses October 15, confirmed by the announcement and model card. This is a distinct open-weight model; other Muse models retain their own access status."
  },
  "nemotron-3-5-vl-bolt": {
    "summary": "NVIDIA releases multimodal agent models for server and local deployment, with weights, training resources and inference support.",
    "details": "Super VL 120B-A12B combines MoE and a hybrid Mamba-Transformer architecture with text, image and video input. Bolt 74B-A9B 24GB targets low-memory deployment. On October 23, Bolt E4B added BF16 and 4GB quantized releases post-trained from Gemma 4 E4B for local conversation and tool use. E4B accepts and returns text only.",
    "dateNote": "Uses the October 15 release of Super VL and Bolt 74B-A9B. Bolt E4B became available on October 23 and is recorded as a later update to the family."
  },
  "kling-4": {
    "summary": "Kling 4.0 extends single-pass video generation to 30 seconds and improves reference control, keyframes and audiovisual consistency.",
    "details": "Supports up to 15 reference assets and 10 keyframes, including images, video and subject voice references. General availability began on October 15. Partner APIs are now available through services including Runway; the verified Runway interface offers 720p and 1080p clips up to 30 seconds with sound. Announced two-minute extensions, 4K and HDR are not treated as broadly available. Arena’s November 30 changelog lists kling-4.0-20261103 on its text-to-video leaderboard.",
    "dateNote": "Uses the main model’s September 30 preview announcement. Flash had early access for Ultra annual subscribers on September 28. Kuaishou confirms the October 15 general launch; the article publication date is not substituted for it."
  },
  "flux-3-image-klein": {
    "summary": "An open-weight image generation and editing model with multiple image references, bounding-box layout control and local deployment.",
    "details": "Its image generator has 5.6B parameters, with a separate Qwen3-VL text encoder. Base and distilled checkpoints were released together, supporting up to ten reference images and 4K output, with Diffusers and ComfyUI integration. Weights use the FLUX Kommunity License v.1.0 with conditions on commercial use.",
    "dateNote": "Uses October 15, 2026, confirmed by the official announcement and API release notes. Base, distilled and quantized variants are grouped into one release."
  },
  "lfm-2-5-24b-a2b": {
    "summary": "An open-weight reasoning model for on-device agents, using a hybrid sparse-expert architecture for local tool use.",
    "details": "It has 24.0B total and approximately 2.45B active parameters, combining short convolutions with grouped-query attention and a 131,072-token context. Base and post-trained checkpoints support runtimes including llama.cpp, MLX and vLLM. Input and output are text only. Weights use the LFM Open License v1.0, which includes a commercial revenue threshold.",
    "dateNote": "Uses the official Liquid AI announcement dated October 13, 2026. Base and post-trained checkpoints are grouped together; GGUF, MLX and quantized formats are not separate releases."
  },
  "dall-e": {
    "summary": "A 12B-parameter autoregressive model that generates images from natural language and demonstrates concept composition and image completion.",
    "details": "Encodes text and images in one token sequence and uses a Transformer to generate images autoregressively. The research was first disclosed in January 2021, ahead of the paper in February. The full generator was not released; the later public repository contains only the discrete VAE.",
    "dateNote": "Uses the first research announcement on January 5, 2021; the paper was submitted to arXiv on February 24. This is not an API launch or a release of the complete model weights."
  },
  "dall-e-2": {
    "summary": "Combines CLIP image representations with diffusion generation for text-to-image creation, inpainting and image variations.",
    "details": "A prior predicts CLIP image representations, which a diffusion decoder converts into images. It began as a limited research preview before expanding into a public service. By September 2022, OpenAI reported over 1.5 million users creating more than two million images daily. Model weights were not released.",
    "dateNote": "Uses the April 6, 2022 research preview recorded in the official system card. The April 13 paper submission, September waitlist removal and later API access are not treated as separate initial releases."
  },
  "dall-e-3": {
    "summary": "Improves prompt adherence with richer training captions and brings image creation into ChatGPT conversations.",
    "details": "Improves generation from detailed prompts, including object details and text within images, while ChatGPT helps refine descriptions. Announced as a research preview in September 2023, it reached ChatGPT Plus and Enterprise in October. The model itself takes text and produces images; weights were not released.",
    "dateNote": "Uses the September 20, 2023 research-preview announcement. The wider ChatGPT release on October 19 is a later access event and does not replace the first public date."
  },
  "gpt-4o-image": {
    "name": "GPT-4o Image Generation",
    "summary": "Brings native image generation to ChatGPT, with text rendering, conversational revisions and reference-image editing.",
    "details": "Generates and edits images from text and image inputs across multiple conversation turns. Rollout in ChatGPT began in March 2025, followed by API access as gpt-image-1 on April 23. OpenAI reported over 130 million users generating more than 700 million images in the first week. This records the image-generation launch separately from the original GPT-4o release in 2024.",
    "dateNote": "Uses the March 25, 2025 announcement of native image generation in ChatGPT. API access through gpt-image-1 on April 23 is recorded here rather than duplicated as another model launch."
  },
  "imagen": {
    "summary": "Combines a frozen large text encoder with cascaded diffusion to study the role of language understanding in image generation.",
    "details": "Uses T5-XXL text embeddings and cascaded diffusion to generate 1024×1024 images. The paper studies how scaling the text encoder improves prompt alignment and introduces DrawBench. The initial disclosure consisted of research and examples, without a public demo, code or model weights.",
    "dateNote": "Uses the paper's first arXiv submission on May 23, 2022. This is a research disclosure; dates for later commercial Imagen services are not substituted for this model's debut."
  },
  "imagen-3": {
    "summary": "Improves image detail, long-prompt adherence and text rendering, with an early creator preview in ImageFX.",
    "details": "Announced at Google I/O 2024, this text-to-image model initially offered a private ImageFX preview to selected creators with a waitlist. It later reached Google's image-creation and cloud services. Complete model weights were not released.",
    "dateNote": "Uses the first announcement and private preview on May 14, 2024. The August paper, wider ImageFX access and later Vertex AI availability do not replace this date."
  },
  "imagen-4": {
    "summary": "Improves visual detail and typography, with up to 2K output and integration into Gemini and creative tools.",
    "details": "Uses latent diffusion, with improvements to material detail, spelling and layout. It launched in Gemini and creative workflows including Flow, while Vertex AI announced preview endpoints the same day. Public generation endpoints take text and do not support image editing.",
    "dateNote": "Uses the Google I/O announcement and product integration on May 20, 2025. Later API general availability and Fast or Ultra variants are grouped into this family release."
  },
  "stable-diffusion-1": {
    "summary": "Public weights and inference code bring latent text-to-image diffusion to local deployment and customization.",
    "details": "Developed through a collaboration between CompVis, Stability AI and Runway, with v1.4 the recommended public checkpoint. A CLIP text encoder conditions latent denoising, with text-to-image and text-guided image-to-image workflows at a 512 × 512 training resolution. Weights use CreativeML OpenRAIL-M, permitting commercial use subject to use restrictions.",
    "dateNote": "Dated to the public weight release on August 22, 2022, rather than earlier researcher access or the latent-diffusion paper."
  },
  "sdxl-1": {
    "summary": "Releases base and refiner models for 1024-pixel image generation, with multiple aspect ratios and customization support.",
    "details": "Adds a second text encoder and a larger denoising network to latent diffusion. The base model can generate images on its own, with an optional refiner for the final denoising steps. Weights, inference code and hosted access were released together under CreativeML OpenRAIL++-M for the weights.",
    "dateNote": "Dated to the SDXL 1.0 weight release on July 26, 2023, not the earlier 0.9 research release or the July 4 technical report."
  },
  "flux-1-open": {
    "summary": "FLUX.1 dev / schnell brought two 12B text-to-image checkpoints to local workflows. Dev targets image quality and schnell generates images in a few steps.",
    "details": "Uses a rectified-flow transformer: dev applies guidance distillation, while schnell generates images in 1–4 steps, with ComfyUI and Diffusers support. Dev weights use a non-commercial license; schnell uses Apache 2.0. The API-only pro variant launched on the same day is outside this open-weight entry.",
    "dateNote": "Dated to Black Forest Labs' August 1, 2024 announcement; the simultaneous dev and schnell weight releases are grouped together."
  },
  "flux-1-kontext-dev": {
    "summary": "Releases open weights for instruction-based image editing, supporting iterative changes and subject consistency.",
    "details": "A 12B rectified-flow transformer takes an image and editing instructions to alter local content or an entire scene. The dev checkpoint focuses on image editing and works with the existing FLUX inference code, ComfyUI and Diffusers under the FLUX.1 non-commercial license.",
    "dateNote": "Dated to the June 26, 2025 public dev-weight release. The May 29 launch covered pro / max APIs while dev remained in private beta."
  },
  "midjourney-v6": {
    "summary": "Improves long-prompt understanding, visual coherence and image prompting, expanding control over Midjourney image creation.",
    "details": "V6 initially opened to users as an alpha, generating images from text and reference images. The official version history records February 14, 2024 as its switch to the default model, not its initial release. It is offered through Midjourney's hosted service; model weights are not public.",
    "dateNote": "Uses December 20, 2023 from Midjourney's official version history. Some coverage uses December 21; February 14, 2024 was the default-version change."
  },
  "qwen-image": {
    "summary": "Releases a 20B image-generation model for Chinese and English text rendering, complex layouts and varied visual styles.",
    "details": "Uses a multimodal diffusion Transformer (MMDiT) architecture. The initial open weights perform text-to-image generation and are licensed under Apache 2.0. Diffusers deployment is supported, with native ComfyUI support arriving the next day. Qwen-Image-Edit weights followed separately on August 18.",
    "dateNote": "Uses the August 4, 2025 weight release confirmed by the announcement, model card and repository log. The later editing model is not treated as part of the initial weights."
  },
  "seedream-4": {
    "summary": "Unifies image generation and editing, with multi-image references, batch creation and output up to 4K.",
    "details": "Accepts text, images or combined inputs for text-to-image generation, single- and multi-image editing, and image composition. It launched through Jimeng, Doubao and Volcano Engine, with third-party inference integrations also available. The model is offered as a hosted service without public weights.",
    "dateNote": "Uses September 9, 2025 from the official Seed announcement, rather than the September 24 technical report or third-party integration dates."
  },
  "minimax-m3-1-flash": {
    "summary": "A multimodal reasoning model for coding, computer use and multistep tasks, with a million-token context and adjustable reasoning effort.",
    "details": "Accepts text, images and video and returns text through the MiniMax API, M Plan and MiniMax Code, with five reasoning-effort levels. Complete weights were subsequently made public for local deployment. The MiniMax Community License includes attribution, notification and additional authorization requirements for commercial use above a specified revenue threshold.",
    "dateNote": "Uses the October 19 production-release date. The subsequent weight release is recorded within this entry."
  },
  "mercury-3": {
    "summary": "A diffusion language model with a million-token context, reasoning, tool calling and structured outputs.",
    "details": "Generates text through iterative parallel denoising for low-latency chat, coding and agent tasks. Its OpenAI-compatible API supports four reasoning-effort levels and up to 131,072 output tokens. It launched through Inception, OpenRouter, Baseten and Vercel. This model accepts and returns text only.",
    "dateNote": "Uses the official Inception announcement dated October 19, 2026, when the API became available. This is distinct from the earlier Mercury, Mercury 2 and 2.5 releases."
  },
  "kimi-k3-1-pro": {
    "summary": "A million-token model improves coding, spatial reasoning and long-running tasks, with standard and high-speed serving options.",
    "details": "Supports text, image and video input with text output through Kimi Code and the API. Thinking is always enabled with low, high and max effort; Highspeed is a faster service variant with equivalent capabilities. Full weights are now public under the custom Kimi K3.1-Pro license, with additional conditions for some commercial uses.",
    "dateNote": "Retains the October 23 first-availability date recorded in the Kimi Code log. The later public weight release updates this entry without changing its original date."
  },
  "canva-craft": {
    "summary": "A two-stage model plans composition before rendering images, emphasizing text, layout and visual hierarchy for design.",
    "details": "Available through Canva Dream Lab and its public API, with output up to 2K across more than 30 aspect ratios. Magic Layers can turn generated images into editable elements. Reference-image input, advanced editing and fast or ultrafast variants remain future plans.",
    "dateNote": "Uses the October 22 date of Canva’s announcement. This entry covers the available text-to-image model, not planned capabilities."
  },
  "flux-3-max": {
    "summary": "A post-trained FLUX 3 variant combines inference optimization with text-, image- and keyframe-driven video generation.",
    "details": "Developed by fal Research with Black Forest Labs through reinforcement learning and inference optimization for iterative video workflows. The fal API supports 5–20 second clips, native 720p output, 1080p upscaling and optional generated audio. This is a post-trained model variant.",
    "dateNote": "Uses October 19, the availability date explicitly stated in fal’s release. The post-trained variant is recorded separately from the original FLUX 3 model."
  },
  "gpt-6-1-terra": {
    "summary": "A lower-cost model for visual reasoning, computer use and everyday coding, with a million-token context.",
    "details": "Accepts text and images and returns text through the OpenAI API, ChatGPT Work and Codex. It has a 1,050,000-token context and a 128,000-token output limit, with configurable reasoning effort. Tool calling requires the Responses API. Standard API rates are $1 per million input tokens and $5 per million output tokens, with separate long-context rates.",
    "dateNote": "Uses October 26, 2026 from the OpenAI API changelog. Product rollouts and reasoning settings are not separate model releases."
  },
  "ideogram-vector-1": {
    "summary": "Generates editable SVGs from text or existing images for logos, lettering and illustration.",
    "details": "Ideogram’s first dedicated vector model generates SVGs from prompts and optional image references, and converts existing raster images into vectors. Its output contains scalable, individually editable shapes for tools such as Figma and Illustrator. Available through the Ideogram product and API, with API generation billed per SVG according to quality.",
    "dateNote": "Uses October 22, 2026 from Ideogram’s official announcement. Later integrations on partner platforms are not treated as the initial model release."
  },
  "gemini-4-carbon": {
    "summary": "A multimodal model for complex coding, long-running agent tasks and cyber defense, initially available to trusted partners.",
    "details": "Following Gemini 4 Argon, Carbon advances software engineering, scientific tasks and multimodal understanding. Access began with selected cyber defenders in October. On November 10, Google opened the API to paying developers and enterprises and began rolling Carbon out to AI Ultra subscribers in the Gemini app and other products.",
    "dateNote": "Google announced Carbon and began restricted access on October 28. The API opened to paying developers on November 10.",
    "tags": [
      "Multimodal",
      "Long-running tasks",
      "Cyber defense"
    ]
  },
  "lfm-3": {
    "summary": "An approximately 2B-parameter family for on-device deployment, sharing a hybrid backbone across text, vision, audio and decision tasks.",
    "details": "Combines gated short convolutions, sliding-window attention and global attention, with open base weights and six post-trained models. LFM3-1.7B has 256K context; VL has 128K, while Audio and Omni have 32K. Omni understands video with its soundtrack and produces text or speech; d1 variants produce structured decisions. The LFM Open License v1.0 applies, with a revenue threshold for commercial use.",
    "dateNote": "Uses the October 27 family announcement. Modality and decision branches form one family entry; weight formats are not counted separately.",
    "tags": [
      "On-device models",
      "Multimodal",
      "Hybrid architecture"
    ]
  },
  "mai-image-2-7": {
    "summary": "The editing preview expands to text-to-image generation, with standard and Flash variants.",
    "details": "Image editing first opened on October 27. Both variants entered public preview on Microsoft Foundry on November 17 for generation and editing. On November 18 the standard model had 1,215 Elo from 5,478 votes on the Artificial Analysis image editing leaderboard.",
    "dateNote": "The entry is dated to the first public preview on October 27. Foundry access and text-to-image generation followed on November 17.",
    "tags": [
      "Image generation",
      "Image editing",
      "Preview"
    ]
  },
  "pika-h3-flex": {
    "summary": "A post-trained MiniMax H3 model that generates synchronized video and audio in six sampling steps, with open reference-conditioning adapters.",
    "details": "Supports text, endpoint frames, and image, video and audio references for shot control and editing. The downloadable package combines MiniMax H3 base components with Pika LoRA adapters, producing native 480p / 768p video and mixed stereo audio locally. Upscaling to 1080p–4K and separate audio stems are hosted Pika API extensions. Weights use the MiniMax H3 Community License, with territorial and commercial-use restrictions.",
    "dateNote": "Uses the October 29 technical announcement. This is a post-trained H3 version; the base model's original release is recorded separately.",
    "tags": [
      "Video generation",
      "Six-step sampling",
      "Open weights"
    ]
  },
  "genie-4": {
    "summary": "Combines real-time interactive world simulation with native audio, using keyboard controls and text prompts to steer scenes.",
    "details": "Google DeepMind's world model combines Gemini capabilities to maintain appearance, behavior and continuity while generating ambient sound, music and dialogue. Users can navigate, move the camera and change a scene during simulation. Project Genie opened to eligible Google AI Ultra subscribers on November 18. On November 19, the Gemini Interactions API and AI Studio added interactive 720p video at 24 fps. Standard video output includes synchronized audio and costs about $6.05 per minute.",
    "dateNote": "The research preview was announced on October 27. Product and developer access followed on November 18 and 19 respectively.",
    "tags": [
      "World model",
      "Real-time interaction",
      "Native audio"
    ]
  },
  "nemotron-3-5-transcribe": {
    "summary": "Natural-language instructions control transcription style in an open-weight model for multilingual transcription, speaker attribution and speech translation.",
    "details": "Built for offline recordings, it supports transcription in 40 languages, recordings up to one hour and word-level timestamps. Speech and speaker encoders connect to the Nemotron 3.5 Lightning mixture-of-experts backbone, for about 34B total and 4.3B active parameters. BF16, FP8 and NVFP4 weights and fine-tuning tools are public; audio question answering has only been evaluated in English.",
    "dateNote": "Uses the October 28 publication date on NVIDIA’s research page, rather than earlier repository creation or upload dates. The November 2 NeMo Voice Agent integration is not a separate model launch."
  },
  "krea-3": {
    "summary": "Native 2K image editing uses multiple references to preserve characters, products and text across changes.",
    "details": "Krea’s image-editing model offers configurations including Fast and Ultra, combining reference images and text instructions to change scenes, materials and composition. The November 3 technical report describes its architecture, multi-reference training, reinforcement learning and inference optimizations. Ultra appears on AA and Arena image-editing leaderboards; speed, pricing and reference limits differ by configuration.",
    "dateNote": "Uses the October 12 launch date explicitly stated in Krea’s press kit. The product article is dated October 15 and also uses launch language; the technical report was published November 3. These dates are retained separately."
  },
  "gpt-image-2-6": {
    "summary": "Image generation and editing gain complexity controls, SVG and animated GIF output, and markup-guided edits.",
    "details": "Sunburst targets detailed composition and editing, while Flare targets interactive generation. Both accept text and image inputs. Standard API rates are $5 per million uncached text-input tokens and $8/$30 per million image-input/output tokens; per-image cost varies with size and quality.",
    "dateNote": "Uses November 4 from the OpenAI API changelog. The two models launched together are grouped into one family entry."
  },
  "gemini-omni-1-2-flash": {
    "summary": "Native video generation reaches 15 seconds, with improved conversational editing, reference following and production availability.",
    "details": "Generates 3–15 seconds per request, with 360p drafts and 720p output; 1080p and 4K use upscaling. 720p generation costs $0.07 per second, 30% less than version 1.1. Generally available through the Gemini API and Google Cloud.",
    "dateNote": "Uses the November 5 version announcement and general release, recording the substantive changes in 1.2."
  },
  "inkling-2-small": {
    "summary": "Inkling 2 Small accepts text and images, writes code and handles long-running tasks. Developers can fine-tune it through Tinker.",
    "details": "The model has 594B total parameters with 17B active per token. It takes text and images as input and produces text. Both paid Tinker configurations support a 1M-token sampling window. Their training sequence limits are 64K and 256K, respectively. Thinking Machines released the weights on Hugging Face under Apache 2.0.",
    "dateNote": "Tinker launched inference and fine-tuning on November 5. Thinking Machines released the model weights on November 12. The timeline uses the initial service date."
  },
  "gpt-6-cyber": {
    "summary": "A specialized security model investigates vulnerabilities, reproduces issues in authorized environments and verifies fixes.",
    "details": "Accepts text and images and produces text, with a 1,050,000-token context and up to 128,000 output tokens. API and Codex access is available to approved Daybreak Red customers.",
    "dateNote": "Uses the official November 5 announcement of availability for approved customers."
  },
  "claude-fable-5-2": {
    "name": "Claude Fable 5.2 / Mythos 5.2",
    "summary": "New Fable and restricted-access Mythos versions target coding, reasoning and research.",
    "details": "Fable and Mythos share an underlying model, with different safeguards and access requirements. Fable 5.2 is available to general users and developers; Mythos 5.2 serves organizations approved through cybersecurity or life-sciences verification programs. Standard API input and output cost $8 and $40 per million tokens; fast mode has separate rates.",
    "dateNote": "Uses the November 9 official announcement and groups the two service versions. The context and output limits below describe the Fable API, not an inferred Mythos service limit."
  },
  "muse-ember": {
    "name": "Muse Ember",
    "summary": "A low-cost multimodal model for tool calls, coding subtasks and document processing.",
    "details": "Available through Muse Code and the Meta Model API as muse-ember-1.0. It natively accepts text, images, audio and video and can work alongside Muse Wonder and Muse Spark on multi-step tasks. Meta specifies a 1M-token context window and up to 512K output tokens; prompts above 200K tokens use a higher price tier.",
    "dateNote": "Uses the November 9 date on Meta's official research announcement. Reasoning settings share one entry; aggregator listing dates do not replace the launch date."
  },
  "groot-2": {
    "name": "GR00T 2",
    "summary": "Predicts future video and robot actions together for grippers, dexterous hands and humanoids.",
    "details": "Built on Cosmos, GR00T 2 learns physical interactions from human videos and robot demonstrations. Its WAM API accepts tasks from a higher-level agent. Its Turbo variant targets real-time control on robots. On December 1, NVIDIA reported that Foxconn was applying the model to server factory automation, Nexuni was testing laundry handling, and Siemens was evaluating industrial uses. Public code was still planned.",
    "dateNote": "Uses NVIDIA's November 9 CoRL announcement. Planned release does not establish public code or weights; robot-trial success rates are not language-model intelligence scores."
  },
  "gemini-4-hydrogen": {
    "summary": "Four reasoning levels and a shared million-token context for everyday coding and tool execution.",
    "details": "Gemini 4 Hydrogen accepts text, images, audio, video and PDFs and produces text. Google began rolling it out to the Gemini API, AI Studio, the Gemini app and other surfaces on November 12. Developers can select low, medium, high or xhigh reasoning. Input, thinking and output share a 1,048,576-token window, with a default synchronous output limit of 65,536.",
    "dateNote": "Uses Google's official release announcement; availability rolls out across product surfaces."
  },
  "qwen-4-max-preview": {
    "summary": "A preview of Qwen's next flagship multimodal model, with image and video understanding and tool use.",
    "details": "The Token Plan subscription preview opened at 10:00 Beijing time on November 11. It offered a 1M-token context, with thinking and the final answer sharing a 393,216-token output budget. The preview ended at 10:00 Beijing time on November 25. Requests to the old model ID now route to qwen4-max and consume credits at its standard rate. The preview discount ended at that time.",
    "dateNote": "The timeline uses the November 11 preview launch. Alibaba Cloud’s Token Plan changelog records the actual retirement time."
  },
  "minimax-h3-image": {
    "summary": "Open weights for image generation and editing, with about 16-megapixel output and up to 16 reference images.",
    "details": "H3-Image unifies text-to-image generation and multi-image editing in one checkpoint, directly producing roughly 16-megapixel images, including 4096 × 4096 square output. Official weights, deployment instructions and a hosted API are available. Standard and Highspeed serving modes share this entry. The MiniMax-H3-Image Community License includes territorial and commercial-authorization conditions.",
    "dateNote": "Uses November 11 from the official release article. The license itself is dated November 10."
  },
  "seedream-5-5": {
    "summary": "More consistent multi-turn image editing with native transparent and translucent RGBA output.",
    "details": "Seedream 5.5 supports multi-turn editing and native RGBA output in Dreamina. Artificial Analysis reports its text-to-image results. On November 30, Arena added it to the text-to-image, single-image editing and multi-image editing leaderboards.",
    "dateNote": "Uses November 9 from the ByteDance Seed release article."
  },
  "qwen-4-max": {
    "summary": "The Qwen flagship enters general API availability with native vision, a million-token context and multi-step tool use.",
    "details": "Qwen4-Max uses a mixture-of-experts architecture with 2.4T total parameters and approximately 71B active per token. It accepts text, images and video and produces text. The November 16 release is available through QwenCloud API, Token Plan, QwenWork and Qwen Studio. The formal API supports pay-as-you-go billing; Token Plan is a subscription option. Since November 25 at 10:00 Beijing time, requests to the old Token Plan preview ID also route to the full model and are charged at its standard rate.",
    "dateNote": "Alibaba Cloud opened Qwen4-Max-Preview to Token Plan subscribers on November 11 and announced general availability for Qwen4-Max on November 16."
  },
  "longcat-2-5": {
    "summary": "Meituan’s native multimodal MoE model combines visual understanding with long-horizon coding and tool use.",
    "details": "The LongCat 2.5 API launched on November 2 and was integrated into Vercel AI Gateway. The model has 1.6T total parameters and approximately 48B active per token; discrete visual tokens are jointly modeled with text for codebase development, visual coding and multi-step tasks. Official weights are available under MIT as of November 16.",
    "dateNote": "Uses November 2, the formal API launch in the official changelog. Preview access began September 25; weight availability is recorded separately at its review date."
  },
  "gpt-6-2-astra": {
    "summary": "Astra and Sol launched together. Astra handles complex reasoning and professional work. Sol focuses on everyday coding and lower-latency tool use.",
    "details": "Astra accepts text and images and produces text. It can analyze source material, write and test code, and prepare documents in one task. The API, ChatGPT Work and Codex offered access at launch. OpenAI also introduced Astra for Law 6.2, a configuration with legal research instructions and a dedicated search index.",
    "dateNote": "OpenAI announced GPT-6.2 Astra and Sol on November 17."
  },
  "gpt-6-2-sol": {
    "summary": "Supports everyday coding and tool use with faster task completion and lower inference costs.",
    "details": "Sol accepts text and images and returns text. It launched in the API, ChatGPT Work and Codex on November 17 at the standard API rates of GPT-6.1 Sol. On November 23 a version tuned for everyday conversation began rolling out in ChatGPT to Plus, Pro, Business and Enterprise users, with access controlled by admins in Enterprise. The rolling API alias chat-latest was updated to that chat version on November 24.",
    "dateNote": "OpenAI made Sol and Astra available on November 17."
  },
  "kling-image-4": {
    "summary": "Generates native 8K images and uses text or reference images to control typography, edit scenes and create image sets.",
    "details": "Kling Creative Studio and the developer API support text-to-image generation and editing. On November 18 it ranked seventh by point estimate on the Artificial Analysis text-to-image preference leaderboard and sixth on image editing.",
    "dateNote": "The API changelog records availability on November 17. The English launch article followed on November 18.",
    "name": "Kling Image 4.0"
  },
  "mai-code-2": {
    "summary": "Microsoft’s coding models join GitHub Copilot for multi-file development and low-latency edits.",
    "details": "Both models accept text and images. Code 2 and Flash are selectable in GitHub Copilot, and Flash also entered limited preview in Microsoft Foundry. GitHub’s promotional Copilot usage rates per million input/output tokens are $0.50/$2.50 for Code 2 and $0.05/$0.25 for Flash. Regular rates begin May 17, 2027.",
    "dateNote": "Microsoft and GitHub announced both models on November 17. The release groups the two variants."
  },
  "hunyuan-hy4-flash": {
    "summary": "Tencent’s lower-cost multimodal model brings a million-token context to Yuanbao, WorkBuddy and Tencent Cloud.",
    "details": "Hy4 flash activates about 12 billion parameters per token and supports image understanding and tool calls. Tencent published base and post-trained weights, including an FP8 version. Tencent Cloud TokenHub bills uncached input and output separately.",
    "dateNote": "Tencent announced Hy4 flash on November 16. The flagship Hy4 launched on November 4.",
    "name": "Hunyuan Hy4 flash"
  },
  "gpt-live-1-2": {
    "summary": "GPT-Live-1.2 follows a live camera feed during voice conversations, so callers can ask about what they are doing.",
    "details": "The model keeps listening while speaking and adapts to changes in the scene. ChatGPT on iOS and Android supports camera and screen sharing. Developers can stream audio and video over one WebRTC connection.",
    "dateNote": "OpenAI announced live video input for ChatGPT and the API on the same day."
  },
  "gpt-live-1-1": {
    "summary": "OpenAI updated ChatGPT Voice with improved multilingual pronunciation and instruction following.",
    "details": "GPT-Live-1.1 and GPT-Live-1.1 Quip succeeded GPT-Live-1 and mini respectively. The API version also improved voice fidelity and multilingual speech.",
    "dateNote": "Dated to the OpenAI system card."
  },
  "muse-image-2": {
    "summary": "Muse Image 2 combines multiple reference images and supports targeted edits from text instructions.",
    "details": "Separate references can guide the subject, composition and style. Each result can become the input for another edit while preserving the rest of the image.",
    "dateNote": "Meta opened access through its Model API and Muse Code on December 15 and announced consumer features the next day."
  },
  "muse-spark-1-2": {
    "summary": "Meta brought a one-million-token context window to long-running coding tasks across many files.",
    "details": "Training included whole-repository generation. The model can follow dependencies, call tools and revise code based on execution results in one session. It powered the first Muse Code beta.",
    "dateNote": "Released alongside the Muse Code beta."
  },
  "kimi-k3-2-flash": {
    "summary": "Moonshot’s first Flash model supports a 1M-token context and accepts images and video for document analysis, coding and multi-step tasks.",
    "details": "The rollout covers Kimi Work, Kimi Code, the web and mobile apps. Announced API rates in China are CNY 2 for input, 8 for output and 0.04 for cached input per million tokens.",
    "dateNote": "Dated to the product rollout in Beijing time. Moonshot plans to offer API access and publish the weights in the following weeks."
  },
  "claude-opus-5-6": {
    "summary": "Opus 5.6 improves complex coding and spatial reasoning, including work with engineering drawings, 3D scenes and long documents.",
    "details": "For changes spanning many files, the model looks more closely at sources and checks its work. It retains the 1M-token context window and standard API rates of Opus 5.5.",
    "dateNote": "Dated to Anthropic’s joint release announcement."
  },
  "claude-sonnet-5-6": {
    "summary": "Sonnet 5.6 becomes the default on Claude’s free plan, with a focus on high-volume coding, document work and everyday questions.",
    "details": "It handles well-defined jobs in parallel, such as resolving individual bugs, organizing research and drafting documents. Standard API rates are $2 for input and $10 for output per million tokens.",
    "dateNote": "Dated to Anthropic’s joint release announcement."
  },
  "subq-savant-1-5": {
    "summary": "SubQ Savant 1.5 retains a 4M-token context window and improves coding across files and tool use during long tasks.",
    "details": "It can process code, documents and images in one request and supports function calling and structured outputs. Access is available through the Subquadratic API and Vercel AI Gateway.",
    "dateNote": "The original Savant debuted on December 2. This entry covers version 1.5, listed as early access in the API documentation."
  },
  "hunyuan-hy4-1-flash": {
    "summary": "Hy4.1 flash accepts text and images in a 1M-token context, with improvements in document processing, frontend development and computer use.",
    "details": "The model activates about 12B of its 220B parameters per token. Tencent released the standard and INT4 weights and added computer use to WorkBuddy.",
    "dateNote": "Dated to Tencent’s release of the model and its weights.",
    "name": "Hunyuan Hy4.1 flash"
  },
  "minicpm-o-5-5": {
    "summary": "MiniCPM-o 5.5 can keep listening and watching a live video feed while responding or calling tools.",
    "details": "The full-duplex model activates about 3B of its 35B parameters per token. Developers can specify which changes in a camera or screen feed to track and when to speak.",
    "dateNote": "The model and API launched on December 23. Model weights are planned separately."
  },
  "openai-sound": {
    "summary": "Sound generates effects, ambience, instrumental music and dialogue from text in ChatGPT and Codex.",
    "details": "A script can specify multiple speakers and when each sound should occur. The model takes text only and cannot edit existing audio.",
    "dateNote": "Dated to publication of OpenAI’s Sound system card."
  },
  "gpt-ada": {
    "summary": "GPT-Ada is the first model offered to selected enterprises through OpenAI Voyager. Early partners used it for software optimization and chip design.",
    "details": "It takes text, images and audio as input and returns text. Projects include tuning heavily optimized programs and evaluating chip designs.",
    "dateNote": "Dated to the Voyager announcement and GPT-Ada system card addendum. The preview is by invitation only."
  },
  "kling-4-5-preview": {
    "summary": "Kling 4.5 Preview generates up to 45 seconds of video from text or an image in one pass, with synchronized dialogue, music and sound effects.",
    "details": "Prompts can direct camera movement, character actions, changes in perspective and the timing of dialogue. Subscribers received early access.",
    "dateNote": "Dated to the start of subscriber access in Kling’s release history."
  }
};
window.ATLAS_TAGS_EN = {
  "决策": "Decision",
  "世界模型": "World model",
  "场景控制": "Scene control",
  "预览": "Preview",
  "长程任务": "Long-horizon tasks",
  "网络防御": "Cyber defense",
  "六步采样": "Six-step sampling",
  "对话产品": "Chat product",
  "模型架构": "Architecture",
  "注意力机制": "Attention",
  "预训练": "Pretraining",
  "文本": "Text",
  "双向编码": "Bidirectional encoding",
  "语言理解": "Language understanding",
  "文本生成": "Text generation",
  "零样本": "Zero-shot",
  "迁移学习": "Transfer learning",
  "规模化": "Scaling",
  "少样本学习": "Few-shot learning",
  "代码生成": "Code generation",
  "自然语言编程": "Natural-language coding",
  "指令遵循": "Instruction following",
  "推理": "Reasoning",
  "对话": "Conversation",
  "基础模型": "Foundation model",
  "研究访问": "Research access",
  "安全对齐": "Alignment",
  "多模态": "Multimodal",
  "复杂推理": "Complex reasoning",
  "长上下文": "Long context",
  "开放权重": "Open weights",
  "对话模型": "Chat model",
  "中英双语": "Bilingual",
  "高效模型": "Efficient model",
  "实时信息": "Live information",
  "原生多模态": "Native multimodality",
  "模型家族": "Model family",
  "混合专家": "Mixture of experts",
  "轻量模型": "Small model",
  "视觉理解": "Vision",
  "端侧部署": "On-device",
  "高效推理": "Efficient inference",
  "实时交互": "Real-time interaction",
  "多语言": "Multilingual",
  "编程": "Coding",
  "推理模型": "Reasoning model",
  "数学与代码": "Math & code",
  "代码与数学": "Code & math",
  "云端模型": "Cloud model",
  "工具使用": "Tool use",
  "搜索": "Search",
  "混合推理": "Hybrid reasoning",
  "自然对话": "Natural conversation",
  "混合架构": "Hybrid architecture",
  "企业应用": "Enterprise",
  "长任务": "Long tasks",
  "混合注意力": "Hybrid attention",
  "智能体": "Agents",
  "知识工作": "Knowledge work",
  "智能体协作": "Agent collaboration",
  "智能体工程": "Agent engineering",
  "低延迟": "Low latency",
  "计算机操作": "Computer use",
  "矢量图形": "Vector graphics",
  "SVG": "SVG",
  "软件工程": "Software engineering",
  "预览模型": "Preview",
  "协作": "Collaboration",
  "复杂任务": "Complex tasks",
  "研究": "Research",
  "计算机使用": "Computer use",
  "专业工作": "Professional work",
  "全模态": "Omnimodal",
  "终端": "Terminal",
  "工作流": "Workflows",
  "执行环境": "Runtime",
  "多智能体": "Multi-agent",
  "协议": "Protocol",
  "网页操作": "Browser use",
  "开源工具": "Open source",
  "任务规划": "Planning",
  "会话管理": "Sessions",
  "数据连接": "Data connections",
  "自主编程": "Autonomous coding",
  "视频生成": "Video generation",
  "音视频生成": "Audio-video generation",
  "扩散 Transformer": "Diffusion transformer",
  "VideoFX": "VideoFX",
  "分镜": "Storyboards",
  "镜头控制": "Camera control",
  "原生音频": "Native audio",
  "参考图": "Reference images",
  "对话编辑": "Conversational editing",
  "DiT": "DiT",
  "视频编辑": "Video editing",
  "统一多模态": "Unified multimodal",
  "文生视频": "Text-to-video",
  "时间控制": "Temporal control",
  "主体一致性": "Visual consistency",
  "运动建模": "Motion modeling",
  "NCR": "NCR",
  "图像生成": "Image generation",
  "图像编辑": "Image editing",
  "端侧模型": "On-device model",
  "潜空间扩散": "Latent diffusion",
  "自回归": "Autoregressive",
  "扩散模型": "Diffusion",
  "流匹配": "Flow matching",
  "图像参考": "Image prompting",
  "多图参考": "Multi-image references",
  "文字渲染": "Text rendering",
  "提示词遵循": "Prompt adherence",
  "语音识别": "Speech recognition",
  "音频生成": "Audio generation",
  "视频配声": "Video soundtracks",
  "实时语音": "Realtime speech",
  "3D 生成": "3D generation",
  "音频理解": "Audio understanding",
  "网络安全": "Cybersecurity",
  "漏洞研究": "Vulnerability research",
  "具身智能": "Embodied AI",
  "机器人动作": "Robot actions"
};
window.MODEL_THEMES_EN = {
  "2017": "Attention and sequence modeling",
  "2018": "Pretraining research",
  "2019": "Scale and transfer learning",
  "2020": "Few-shot learning",
  "2021": "Code and image generation",
  "2022": "Chat products and diffusion models",
  "2023": "Major model families",
  "2024": "Multimodality and reasoning",
  "2025": "Reasoning models and tool use",
  "2026": "Multimodality and agents"
};
