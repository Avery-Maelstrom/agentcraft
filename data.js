// AgentCraft 完整教程数据（16 章完整内容）
const TUTORIAL_DATA = {
  parts: [{
    title: "智能体学习教程",
    chapters: [
      {
        title: "第一章 初识智能体",
        lessons: [
          {
            id: "ch1-l1",
            title: "1.1 什么是智能体？",
            content: "# 1.1 什么是智能体？\n\n在人工智能领域，智能体被定义为任何能够通过**传感器（Sensors）**感知其所处**环境（Environment）**，并**自主**地通过**执行器（Actuators）**采取**行动（Action）**以达成特定目标的实体。\n\n这个定义包含了智能体存在的四个基本要素：\n\n- **环境（Environment）**：智能体所处的外部世界。对于自动驾驶汽车，环境是动态变化的道路交通；对于一个交易算法，环境则是瞬息万变的金融市场。\n- **传感器（Sensors）**：智能体通过传感器持续地感知环境状态。摄像头、麦克风、雷达或各类 API 返回的数据流，都是其感知能力的延伸。\n- **执行器（Actuators）**：智能体通过执行器来改变环境的状态。执行器可以是物理设备（如机械臂、方向盘）或虚拟工具（如执行一段代码、调用一个服务）。\n- **自主性（Autonomy）**：真正赋予智能体\"智能\"的，是其自主性。智能体并非只是被动响应外部刺激或严格执行预设指令的程序，它能够基于其感知和内部状态进行独立决策，以达成其设计目标。\n\n这种从感知到行动的闭环，构成了所有智能体行为的基础。\n\n## 智能体与环境的基本交互循环\n\n\\`\\`\\`\n┌─────────────┐\n│   环境       │\n│  Environment │\n└──────┬──────┘\n       │ 状态变化\n       ▼\n┌─────────────┐     观察      ┌─────────────┐\n│   传感器     │ ◄────────── │   智能体     │\n│   Sensors   │              │   Agent     │\n└──────┬──────┘              ──────┬──────┘\n       │ 感知信息                    │ 行动指令\n       ▼                           ▼\n┌─────────────┐              ─────────────┐\n│  思考/规划   │ ──────────► │   执行器     │\n│  Thought    │              │  Actuators  │\n└─────────────┘              └──────┬──────┘\n                                    │ 行动\n                                    ▼\n                              ┌─────────────┐\n                              │   环境       │\n                              │  Environment │\n                              └─────────────┘\n\\`\\`\\`\n\n智能体并非一次性完成任务，而是通过一个持续的循环与环境进行交互。这个核心机制被称为**智能体循环（Agent Loop）**，包含以下阶段：\n\n1. **感知（Perception）**：智能体通过传感器接收来自环境的输入信息，即观察（Observation）。\n2. **思考（Thought）**：智能体进入核心决策阶段，进行规划和工具选择。\n3. **行动（Action）**：智能体通过执行器执行具体行动，对环境施加影响。\n4. **观察（Observation）**：行动引起环境状态变化，产生新的观察反馈，进入下一轮循环。",
            keyPoints: ['智能体 = 传感器 + 执行器 + 自主性 + 环境交互', '智能体循环：感知 → 思考 → 行动 → 观察', '自主性是智能体区别于普通程序的核心特征'],
            exercise: null
          },
          {
            id: "ch1-l2",
            title: "1.1.1 传统视角下的智能体",
            content: "# 1.1.1 传统视角下的智能体\n\n在当前大语言模型（LLM）的热潮出现之前，人工智能的先驱们已经对\"智能体\"这一概念进行了数十年的探索与构建。这些如今我们称之为\"传统智能体\"的范式，经历了一条从简单到复杂、从被动反应到主动学习的清晰演进路线。\n\n## 反射智能体（Simple Reflex Agent）\n\n这个演进的起点，是那些结构最简单的**反射智能体**。它们的决策核心由工程师明确设计的\"条件-动作\"规则构成。经典的自动恒温器便是如此：若传感器感知的室温高于设定值，则启动制冷系统。\n\n\\`\\`\\`\n感知输入 → [条件-动作规则] → 行动输出\n           \"如果温度>25°C\"\n           \"则启动制冷\"\n\\`\\`\\`\n\n这种智能体完全依赖于当前的感知输入，不具备记忆或预测能力。它像一种数字化的本能，可靠且高效，但也因此无法应对需要理解上下文的复杂任务。\n\n## 基于模型的反射智能体（Model-Based Reflex Agent）\n\n为了回答\"如果环境的当前状态不足以作为决策的全部依据，智能体该怎么办？\"这个问题，研究者们引入了\"状态\"的概念。\n\n这类智能体拥有一个内部的**世界模型（World Model）**，用于追踪和理解环境中那些无法被直接感知的方面。例如，一辆在隧道中行驶的自动驾驶汽车，即便摄像头暂时无法感知到前方的车辆，它的内部模型依然会维持对那辆车存在、速度和预估位置的判断。\n\n## 基于目标的智能体（Goal-Based Agent）\n\n仅仅理解世界还不够，智能体需要有明确的目标。**基于目标的智能体**的行为不再是被动地对环境做出反应，而是主动地、有预见性地选择能够导向某个特定未来状态的行动。\n\n经典的例子是 GPS 导航系统：你的目标是到达公司，智能体会基于地图数据（世界模型），通过搜索算法（如 A*算法）来规划出一条最优路径。\n\n## 基于效用的智能体（Utility-Based Agent）\n\n现实世界的目标往往不是单一的。我们不仅希望到达公司，还希望时间最短、路程最省油并且避开拥堵。**基于效用的智能体**为每一个可能的世界状态都赋予一个效用值，代表满意度的高低。\n\n## 学习型智能体（Learning Agent）\n\n如果智能体能不依赖预设，而是通过与环境的互动自主学习呢？这便是**学习型智能体**的核心思想，而**强化学习（Reinforcement Learning, RL）**是实现这一思想最具代表性的路径。\n\nAlphaGo Zero 是这一理念的里程碑式成就。它在围棋这一复杂博弈中，通过强化学习发现了许多超越人类既有知识的有效策略。\n\n## 传统智能体演进路线\n\n\\`\\`\\`\n反射智能体 → 基于模型的反射智能体 → 基于目标的智能体 → 基于效用的智能体 → 学习型智能体\n(简单规则)    (内部世界模型)            (主动规划)          (效用最大化)          (经验学习)\n\\`\\`\\`",
            keyPoints: ['反射智能体：条件-动作规则，无记忆', '基于模型的智能体：引入内部世界模型', '基于目标的智能体：主动规划达成目标', '基于效用的智能体：多目标权衡优化', '学习型智能体：通过强化学习自我进化'],
            exercise: null
          },
          {
            id: "ch1-l3",
            title: "1.1.2 大语言模型驱动的新范式",
            content: "# 1.1.2 大语言模型驱动的新范式\n\n以 GPT 为代表的大语言模型的出现，正在显著改变智能体的构建方法与能力边界。由大语言模型驱动的 LLM 智能体，其核心决策机制与传统智能体存在本质区别。\n\n## 传统智能体 vs LLM 智能体\n\n| 维度 | 传统智能体 | LLM 驱动智能体 |\n|------|-----------|---------------|\n| 核心引擎 | 规则/模型/效用函数 | 大语言模型（神经网络） |\n| 知识来源 | 工程师显式编程 | 海量数据预训练 |\n| 交互方式 | 结构化输入/输出 | 自然语言理解与生成 |\n| 能力边界 | 确定且有边界 | 灵活、通用、涌现能力 |\n| 适应性 | 需要重新编程 | 可通过提示调整行为 |\n\n## LLM 智能体的核心能力\n\n### 规划与推理\n\nLLM 智能体可以将高层级目标分解为一系列逻辑子任务。例如，当接收到\"规划一次厦门之旅\"这样的模糊指令时：\n\n\\`\\`\\`\n[确认出行偏好] → [查询目的地信息] → [制定行程草案] → [预订票务住宿]\n\\`\\`\\`\n\n这是一个内在的、由模型驱动的规划过程。\n\n### 工具使用\n\n在执行规划时，智能体识别到信息缺口，会主动调用外部工具来补全。例如，调用天气查询接口获取实时天气，并基于\"预报有雨\"这一信息，在后续规划中倾向于推荐室内活动。\n\n### 动态修正\n\n在交互过程中，智能体会将用户的反馈（如\"这家酒店超出预算\"）视为新的约束，并据此调整后续的行动。整个\"查天气 → 调行程 → 订酒店\"的流程，展现了其根据上下文动态修正自身行为的能力。\n\n## 核心转变\n\n> 我们正从开发专用自动化工具转向构建能自主解决问题的系统。核心不再是编写代码，而是引导一个通用的\"大脑\"去规划、行动和学习。",
            keyPoints: ['LLM 智能体核心引擎是大语言模型，而非显式规则', '具备规划、工具使用、动态修正三大核心能力', '从"编写代码"转向"引导大脑"的范式转变'],
            exercise: null
          },
          {
            id: "ch1-l4",
            title: "1.1.3 智能体的类型",
            content: "# 1.1.3 智能体的类型\n\n## 基于内部决策架构的分类\n\n依据智能体内部决策架构的复杂程度分类：\n\n- **反应式智能体**：简单反射、基于模型\n- **规划式智能体**：基于目标、基于效用\n- **学习型智能体**：可通过经验自我改进\n\n## 基于时间与反应性的分类\n\n### 反应式智能体（Reactive Agents）\n\n对环境刺激做出近乎即时的响应，决策延迟极低。核心优势在于**速度快、计算开销低**。\n\n> 适用场景：安全气囊系统、高频交易机器人\n\n### 规划式智能体（Deliberative Agents）\n\n在行动前会进行复杂的思考和规划，系统地探索未来的各种可能性。\n\n> 适用场景：制定商业计划、规划长途旅行\n\n### 混合式智能体（Hybrid Agents）\n\n结合反应与规划的优点。现代 LLM 智能体通常在\"思考-行动-观察\"的循环中运作：\n\n- **规划（Reasoning）**：在\"思考\"阶段，LLM 分析当前状况，规划下一步行动\n- **反应（Acting & Observing）**：在\"行动\"和\"观察\"阶段，与外部工具交互并立即获得反馈\n\n## 基于知识表示的分类\n\n### 符号主义 AI（Symbolic AI）\n\n知识以人类可读的符号和逻辑规则表示。优势在于透明和可解释，但依赖完备的规则体系。\n\n### 亚符号主义 AI（Sub-symbolic AI）\n\n知识内隐地分布在神经网络中，是从海量数据中学习到的统计模式。强大的模式识别能力，但被视为黑箱。\n\n### 神经符号主义 AI（Neuro-Symbolic AI）\n\n融合两大范式的优点。大语言模型驱动的智能体是神经符号主义的极佳实践范例——内核是神经网络，但工作时生成结构化的中间步骤（思想、计划、API 调用）。",
            keyPoints: ['三种分类维度：决策架构、时间反应性、知识表示', '混合式智能体结合反应速度与规划深度', 'LLM 智能体是神经符号主义的实践范例'],
            exercise: null
          },
          {
            id: "ch1-l5",
            title: "1.2 智能体的构成与运行原理",
            content: "# 1.2 智能体的构成与运行原理\n\n## 1.2.1 任务环境定义\n\n要理解智能体的运作，必须先理解它所处的**任务环境**。在人工智能领域，通常使用**PEAS 模型**来精确描述一个任务环境：\n\n| 要素 | 说明 | 旅行助手示例 |\n|------|------|-------------|\n| **P**erformance（性能度量） | 如何评估智能体的表现 | 用户满意度、任务完成率 |\n| **E**nvironment（环境） | 智能体所处的外部世界 | 互联网、天气系统、旅游数据库 |\n| **A**ctuators（执行器） | 智能体采取行动的机制 | API 调用、信息展示 |\n| **S**ensors（传感器） | 智能体感知环境的方式 | 用户输入、API 返回数据 |\n\n### 环境的复杂特性\n\n- **部分可观察**：无法一次性获取所有信息，需要记忆和探索\n- **随机性**：行动结果不完全确定，需要处理不确定性\n- **多智能体**：环境中存在其他行动者\n- **序贯性**：当前动作会影响未来\n- **动态性**：环境自身可能在决策时发生变化\n\n## 1.2.2 智能体的运行机制\n\n智能体通过**智能体循环（Agent Loop）**与环境持续交互：\n\n\\`\\`\\`\n┌──────────────────────────────────────────────┐\n│                                              │\n│  ┌─────────┐    ┌─────────┐    ┌─────────┐  │\n│  │  感知    │───►│  思考    │───►│  行动    │  │\n│  │Perception│   │ Thought  │   │  Action  │  │\n│  └─────────┘    └─────────┘    └─────────┘  │\n│       ▲                                      │\n│       │                                      │\n│  ┌─────────┐                                 │\n│  │  观察    │◄──────── 环境反馈               │\n│  │Observation│                               │\n│  └─────────┘                                 │\n│                                              │\n──────────────────────────────────────────────┘\n\\`\\`\\`\n\n### 思考阶段的两个关键环节\n\n1. **规划（Planning）**：基于当前观察和内部记忆，更新对任务的理解，制定或调整行动计划\n2. **工具选择（Tool Selection）**：从可用工具库中选择最适合的工具，确定调用参数\n\n## 1.2.3 智能体的感知与行动\n\n在工程实践中，需要一套明确的**交互协议（Interaction Protocol）**来规范智能体与环境之间的信息交换。\n\n### Thought-Action 格式\n\n智能体的输出包含两个核心部分：\n\n- **Thought（思考）**：以自然语言阐述智能体如何分析当前情境、回顾上一步观察、进行自我反思与问题分解，并规划下一步行动\n- **Action（行动）**：基于思考后决定对环境施加的具体操作，通常以函数调用形式表示\n\n\\`\\`\\`\nThought: 用户想知道北京的天气。我需要调用天气查询工具。\nAction: get_weather(\"北京\")\n\\`\\`\\`\n\n行动执行后，环境返回结果。感知系统的重要职责是将原始机器可读数据（如 JSON）处理并封装成简洁的自然语言文本，即观察（Observation）。",
            keyPoints: ['PEAS 模型：性能度量、环境、执行器、传感器', '智能体循环：感知 → 思考 → 行动 → 观察', '思考阶段包含规划和工具选择两个环节', 'Thought-Action 格式规范智能体输出'],
            exercise: null
          },
          {
            id: "ch1-l6",
            title: "1.3 动手体验：5分钟实现第一个智能体",
            content: "# 1.3 动手体验：5分钟实现第一个智能体\n\n在本案例中，我们的目标是构建一个能处理分步任务的智能旅行助手。需要解决的用户任务定义为：\"你好，请查询一下今天北京的天气，然后根据天气推荐一个合适的旅游景点。\"\n\n要完成这个任务，智能体必须展现出清晰的逻辑规划能力。它需要先调用天气查询工具，并将获得的观察结果作为下一步的依据。在下一轮循环中，它再调用景点推荐工具，从而得出最终建议。\n\n## 1.3.1 准备工作\n\n为了能从 Python 程序中访问网络 API，我们需要一个 HTTP 库。\\`requests\\` 是 Python 社区中最流行、最易用的选择。\\`tavily-python\\` 是一个强大的 AI 搜索 API 客户端，用于获取实时的网络搜索结果。\\`openai\\` 是 OpenAI 官方提供的 Python SDK，用于调用 GPT 等大语言模型服务。\n\n\\`\\`\\`bash\npip install requests tavily-python openai\n\\`\\`\\`\n\n### 指令模板\n\n驱动真实 LLM 的关键在于**提示工程（Prompt Engineering）**。我们需要设计一个\"指令模板\"，告诉 LLM 它应该扮演什么角色、拥有哪些工具、以及如何格式化它的思考和行动。\n\n\\`\\`\\`python\nAGENT_SYSTEM_PROMPT = \"\"\"\n你是一个智能旅行助手。你的任务是分析用户的请求，并使用可用工具一步步地解决问题。\n\n# 可用工具:\n- \\`get_weather(city: str)\\`: 查询指定城市的实时天气。\n- \\`get_attraction(city: str, weather: str)\\`: 根据城市和天气搜索推荐的旅游景点。\n\n# 输出格式要求:\n你的每次回复必须严格遵循以下格式，包含一对 Thought 和 Action：\n\nThought: [你的思考过程和下一步计划]\nAction: [你要执行的具体行动]\n\nAction 的格式必须是以下之一：\n1. 调用工具：function_name(arg_name=\"arg_value\")\n2. 结束任务：Finish[最终答案]\n\"\"\"\n\\`\\`\\`\n\n### 工具实现\n\n\\`\\`\\`python\nimport requests\n\ndef get_weather(city: str) -> str:\n    \"\"\"通过调用 wttr.in API 查询真实的天气信息。\"\"\"\n    url = f\"https://wttr.in/{city}?format=j1\"\n    try:\n        response = requests.get(url)\n        response.raise_for_status()\n        data = response.json()\n        current_condition = data['current_condition'][0]\n        weather_desc = current_condition['weatherDesc'][0]['value']\n        temp_c = current_condition['temp_C']\n        return f\"{city}当前天气:{weather_desc}，气温{temp_c}摄氏度\"\n    except requests.exceptions.RequestException as e:\n        return f\"错误:查询天气时遇到网络问题 - {e}\"\n\\`\\`\\`\n\n## 1.3.2 接入大语言模型\n\n\\`\\`\\`python\nfrom openai import OpenAI\n\nclass OpenAICompatibleClient:\n    \"\"\"一个用于调用任何兼容 OpenAI 接口的 LLM 服务的客户端。\"\"\"\n    def __init__(self, model: str, api_key: str, base_url: str):\n        self.model = model\n        self.client = OpenAI(api_key=api_key, base_url=base_url)\n\n    def generate(self, prompt: str, system_prompt: str) -> str:\n        \"\"\"调用 LLM API 来生成回应。\"\"\"\n        messages = [\n            {'role': 'system', 'content': system_prompt},\n            {'role': 'user', 'content': prompt}\n        ]\n        response = self.client.chat.completions.create(\n            model=self.model,\n            messages=messages,\n            stream=False\n        )\n        return response.choices[0].message.content\n\\`\\`\\`\n\n## 1.3.3 执行行动循环\n\n\\`\\`\\`python\nimport re\n\n# 运行主循环\nfor i in range(5):  # 设置最大循环次数\n    # 1. 构建 Prompt\n    full_prompt = \"\\\\n\".join(prompt_history)\n\n    # 2. 调用 LLM 进行思考\n    llm_output = llm.generate(full_prompt, system_prompt=AGENT_SYSTEM_PROMPT)\n\n    # 3. 解析并执行行动\n    action_match = re.search(r\"Action: (.*)\", llm_output, re.DOTALL)\n    action_str = action_match.group(1).strip()\n\n    if action_str.startswith(\"Finish\"):\n        final_answer = re.match(r\"Finish\\\\[(.*)\\\\]\", action_str).group(1)\n        print(f\"任务完成，最终答案：{final_answer}\")\n        break\n\n    # 4. 调用工具并记录观察结果\n    tool_name = re.search(r\"(\\\\w+)\\\\(\", action_str).group(1)\n    observation = available_tools[tool_name](**kwargs)\n    prompt_history.append(f\"Observation: {observation}\")\n\\`\\`\\`\n\n## 1.3.4 运行案例分析\n\n\\`\\`\\`\n用户输入：你好，请帮我查询一下今天北京的天气，然后根据天气推荐一个合适的旅游景点。\n\n--- 循环 1 ---\nThought: 首先需要获取北京今天的天气情况。\nAction: get_weather(city=\"北京\")\nObservation: 北京当前天气:Sunny，气温26摄氏度\n\n--- 循环 2 ---\nThought: 现在知道了北京天气晴朗，接下来推荐适合的旅游景点。\nAction: get_attraction(city=\"北京\", weather=\"Sunny\")\nObservation: 北京在晴天最值得去的旅游景点是颐和园...\n\n--- 循环 3 ---\nThought: 已获得景点建议，现在可以给用户提供答复。\nAction: Finish[今天北京天气晴朗，推荐您去颐和园...]\n\n任务完成！\n\\`\\`\\`",
            keyPoints: ['提示工程是驱动 LLM 智能体的关键', 'Thought-Action-Observation 循环是核心机制', '工具函数需要返回自然语言格式的观察结果', '设置最大循环次数防止无限循环'],
            exercise: null
          },
          {
            id: "ch1-l7",
            title: "1.4 智能体应用的协作模式",
            content: "# 1.4 智能体应用的协作模式\n\n## 1.4.1 作为开发者工具的智能体\n\n智能体被深度集成到开发者的工作流中，作为一种强大的辅助工具。它增强而非取代开发者的角色。\n\n| 工具 | 特点 |\n|------|------|\n| GitHub Copilot | 代码自动补全，深度集成 VS Code |\n| Claude Code | 自然语言指令，终端编程体验 |\n| Trae | 轻量级设计，快速响应 |\n| Cursor | AI 原生编辑器，理解整个代码库 |\n\n## 1.4.2 作为自主协作者的智能体\n\n将智能体的自动化程度提升到全新层次。我们不再是手把手地指导 AI 完成每一步，而是将一个高层级的目标委托给它。\n\n### 主流架构范式\n\n1. **单智能体自主循环**：通用智能体通过\"思考-规划-执行-反思\"的闭环不断迭代\n2. **多智能体协作**：\n   - 角色扮演式对话（如 CAMEL）\n   - 组织化工作流（如 MetaGPT、CrewAI）\n3. **高级控制流架构**：将执行过程建模为状态图（如 LangGraph）\n\n## 1.4.3 Workflow 和 Agent 的差异\n\n> **Workflow 是让 AI 按部就班地执行指令，而 Agent 则是赋予 AI 自由度去自主达成目标。**\n\n| 特性 | Workflow | Agent |\n|------|----------|-------|\n| 决策方式 | 预定义规则 | 自主推理 |\n| 灵活性 | 固定流程 | 动态调整 |\n| 适用场景 | 标准化任务 | 复杂开放任务 |\n| 异常处理 | 需要预设分支 | 自主应对 |\n\n### 核心差异示例\n\n**Workflow 方式**：\n\\`\\`\\`\nif 金额 < 100: 自动通过\nelif 金额 < 500: 客服审核\nelse: 主管审批\n\\`\\`\\`\n\n**Agent 方式**：\n\\`\\`\\`\n用户：\"帮我查北京天气并推荐景点\"\n→ 自主规划：查天气 → 根据天气推荐 → 生成建议\n→ 动态调整：如果下雨，推荐室内景点\n\\`\\`\\`",
            keyPoints: ['智能体可作为开发者工具增强工作流', '自主协作者模式：目标委托而非步骤指导', 'Workflow 是预定义流程，Agent 是自主达成目标'],
            exercise: null
          },
          {
            id: "ch1-l8",
            title: "1.5 本章小结与习题",
            content: "# 1.5 本章小结\n\n在本章中，我们共同踏上了探索智能体的初识之旅：\n\n- **什么是大语言模型驱动的智能体？** 现代智能体是具备自主推理和使用工具能力的决策者。\n- **智能体如何工作？** 通过\"感知-思考-行动-观察\"的持续闭环与环境交互。\n- **如何构建智能体？** 以\"智能旅行助手\"为例，亲手构建了完整的 LLM 驱动智能体。\n- **智能体有哪些主流应用范式？** 开发者工具（Copilot、Cursor）和自主协作者（CrewAI、MetaGPT）。\n\n## 习题\n\n### 习题 1：智能体类型分析\n\n请分析以下主体是否属于智能体，如果是，属于哪种类型：\n\n- **Case A**：一台超级计算机，拥有每秒 2EFlop 的峰值算力\n- **Case B**：特斯拉自动驾驶系统，需要在毫秒级做出刹车或变道决策\n- **Case C**：AlphaGo，需要评估当前局面并规划未来数十步的最优策略\n- **Case D**：ChatGPT 扮演的智能客服，需要查询订单、分析问题、提供解决方案\n\n### 习题 2：PEAS 模型设计\n\n为\"智能健身教练\"设计 PEAS 模型，分析环境特性。\n\n### 习题 3：Workflow vs Agent\n\n某电商公司考虑两种退款方案：\n- 方案 A（Workflow）：固定规则流程\n- 方案 B（Agent）：智能体自主决策\n\n分析两种方案的优缺点和适用场景。\n\n### 习题 4：功能扩展\n\n在旅行助手基础上思考如何添加：\n- 记忆功能：记住用户偏好\n- 备选方案：景点售罄时自动推荐\n- 反思能力：连续拒绝后调整策略\n\n### 习题 5：神经符号主义应用\n\n构思一个智能体应用场景，说明：\n- 哪些任务由\"系统 1\"（快速直觉）处理？\n- 哪些任务由\"系统 2\"（慢速推理）处理？\n- 两个系统如何协同工作？\n\n### 习题 6：局限性分析\n\n- 为什么智能体会产生\"幻觉\"？\n- 没有最大循环次数限制会怎样？\n- 如何评估智能体的\"智能\"程度？",
            keyPoints: ['智能体 = 感知 + 思考 + 行动 + 观察的循环', '从传统规则驱动到 LLM 自主推理的范式转变', 'Workflow 与 Agent 的核心差异在于自主性'],
            exercise: null
          }
        ]
      },
      {
        title: "第二章 智能体发展史",
        lessons: [
          {
            id: "ch2-l1",
            title: "2.1 早期探索：符号主义时代",
            content: "# 2.1 早期探索：符号主义时代\n\n## 图灵测试与早期 AI\n\n1950 年，艾伦·图灵提出了著名的\"图灵测试\"，为机器智能设定了一个行为主义的标准。这一时期的研究主要围绕符号逻辑和规则系统展开。\n\n### ELIZA（1966）\n\nJoseph Weizenbaum 在 MIT 开发的 ELIZA 是最早的对话程序之一。它通过模式匹配和替换规则模拟心理治疗师的对话，虽然不具备真正的理解能力，但展示了自然语言交互的可能性。\n\n### SHRDLU（1970）\n\nTerry Winograd 开发的 SHRDLU 能在一个虚拟的\"积木世界\"中理解自然语言指令并操作物体。它是早期自然语言理解和规划系统的代表作。\n\n## 专家系统时代（1970s-1980s）\n\n专家系统试图将人类专家的知识编码为规则库，通过推理引擎进行决策。\n\n- **MYCIN**：用于诊断血液感染疾病的专家系统\n- **DENDRAL**：用于分析有机化合物分子结构的系统\n- **XCON**：DEC 公司用于配置计算机系统的商业专家系统\n\n### 局限性\n\n专家系统面临\"知识获取瓶颈\"——将人类知识转化为规则既困难又耗时。此外，它们缺乏学习能力，无法处理规则未覆盖的情况。\n\n## AI 冬天与复兴\n\n由于承诺未能兑现，AI 经历了多次\"冬天\"。但每一次低谷后，新的方法都会推动领域前进。",
            keyPoints: ['图灵测试为机器智能设定了行为主义标准', 'ELIZA 和 SHRDLU 是早期自然语言交互的代表', '专家系统面临知识获取瓶颈', 'AI 发展经历了多次繁荣与低谷的循环'],
            exercise: null
          },
          {
            id: "ch2-l2",
            title: "2.2 连接主义与深度学习的崛起",
            content: "# 2.2 连接主义与深度学习的崛起\n\n## 神经网络的复兴\n\n20 世纪 80 年代，反向传播算法的重新发现推动了神经网络的复兴。连接主义认为智能源于大量简单单元的并行计算。\n\n### 关键里程碑\n\n- **1986**：Rumelhart 等人发表反向传播算法论文\n- **1998**：LeCun 的 LeNet-5 在手写数字识别上取得成功\n- **2012**：AlexNet 在 ImageNet 竞赛中大幅领先，深度学习时代开启\n\n## 深度学习的突破\n\n### 计算机视觉\n\n卷积神经网络（CNN）在图像识别、目标检测等任务上超越人类表现。\n\n### 自然语言处理\n\n循环神经网络（RNN）和长短期记忆网络（LSTM）改进了序列数据处理能力。\n\n### 强化学习\n\n2016 年，DeepMind 的 AlphaGo 击败围棋世界冠军李世石，展示了深度强化学习的强大能力。\n\n## 从感知到认知的跨越\n\n深度学习主要解决了感知问题（看、听、识别），但真正的智能还需要推理、规划和决策能力。这为智能体的发展奠定了基础。",
            keyPoints: ['反向传播算法推动了神经网络复兴', '2012 年 AlexNet 开启深度学习时代', 'AlphaGo 展示了深度强化学习的潜力', '深度学习解决感知问题，智能体需要认知能力'],
            exercise: null
          },
          {
            id: "ch2-l3",
            title: "2.3 大语言模型与智能体新时代",
            content: "# 2.3 大语言模型与智能体新时代\n\n## Transformer 架构（2017）\n\nGoogle 发表的\"Attention Is All You Need\"论文提出了 Transformer 架构，彻底改变了 NLP 领域。\n\n### 核心创新\n\n- **自注意力机制**：能够捕捉长距离依赖关系\n- **并行计算**：相比 RNN 大幅提升训练效率\n- **可扩展性**：支持构建超大规模模型\n\n## 大语言模型的演进\n\n\\`\\`\\`\nGPT-1 (2018) → GPT-2 (2019) → GPT-3 (2020) → GPT-4 (2023)\n1.17 亿参数    15 亿参数      1750 亿参数    万亿级参数\n\\`\\`\\`\n\n### 涌现能力\n\n当模型规模超过一定阈值时，会突然出现训练时未明确优化的能力：\n- 少样本学习（Few-shot Learning）\n- 思维链推理（Chain-of-Thought）\n- 指令遵循（Instruction Following）\n\n## 从 LLM 到 Agent\n\n2022-2023 年，研究者开始探索将 LLM 作为智能体的\"大脑\"：\n\n- **ReAct（2022）**：结合推理和行动的范式\n- **Toolformer（2023）**：让 LLM 学会使用工具\n- **AutoGPT（2023）**：自主目标驱动的 AI 智能体\n\n## 智能体框架的爆发\n\n\\`\\`\\`\n2023-2024 年：\n── LangChain / LangGraph\n── AutoGen（Microsoft）\n── CrewAI\n├── MetaGPT\n├── AgentScope\n└── HelloAgents（Datawhale）\n\\`\\`\\`\n\n这些框架提供了构建智能体的基础设施，降低了开发门槛，推动了智能体应用的快速发展。",
            keyPoints: ['Transformer 架构是 LLM 的技术基础', '模型规模扩大带来涌现能力', 'ReAct 范式开启了 LLM 智能体时代', '2023-2024 年智能体框架百花齐放'],
            exercise: null
          }
        ]
      },
      {
        title: "第三章 大语言模型基础",
        lessons: [
          {
            id: "ch3-l1",
            title: "3.1 Transformer 架构详解",
            content: "# 3.1 Transformer 架构详解\n\n## 自注意力机制\n\nTransformer 的核心是自注意力（Self-Attention）机制，它允许模型在处理每个 token 时关注输入序列中的所有其他 token。\n\n\\`\\`\\`\n注意力计算公式：\nAttention(Q, K, V) = softmax(QK^T / √d_k) V\n\n其中：\n- Q（Query）：查询向量\n- K（Key）：键向量\n- V（Value）：值向量\n- d_k：键向量的维度\n\\`\\`\\`\n\n### 多头注意力\n\nTransformer 使用多个注意力头并行计算，每个头学习不同的注意力模式：\n\n\\`\\`\\`\nMultiHead(Q, K, V) = Concat(head_1, ..., head_h) W^O\nhead_i = Attention(QW_i^Q, KW_i^K, VW_i^V)\n\\`\\`\\`\n\n## 位置编码\n\n由于 Transformer 没有循环结构，需要位置编码来注入序列顺序信息：\n\n- **正弦位置编码**：使用不同频率的正弦函数\n- **旋转位置编码（RoPE）**：当前主流方案\n- **ALiBi**：通过注意力偏置引入位置信息\n\n## 编码器-解码器架构\n\n- **编码器（Encoder）**：理解输入，如 BERT\n- **解码器（Decoder）**：生成输出，如 GPT 系列\n- **编码器-解码器（Encoder-Decoder）**：如 T5、BART",
            keyPoints: ['自注意力机制是 Transformer 的核心', '多头注意力并行学习不同模式', '位置编码注入序列顺序信息', 'GPT 系列使用解码器架构'],
            exercise: null
          },
          {
            id: "ch3-l2",
            title: "3.2 提示工程基础",
            content: "# 3.2 提示工程基础\n\n## 什么是提示工程\n\n提示工程（Prompt Engineering）是设计和优化输入提示以引导 LLM 产生期望输出的艺术和科学。\n\n## 提示的基本结构\n\n\\`\\`\\`\n[系统提示] 定义角色、行为和约束\n[上下文] 提供背景信息和相关知识\n[指令] 明确任务要求\n[示例] 展示期望的输入输出格式（可选）\n[用户输入] 实际的问题或任务\n\\`\\`\\`\n\n## 核心技巧\n\n### 1. 角色设定\n\n\\`\\`\\`\n\"你是一个经验丰富的 Python 开发者...\"\n\"你是一位专业的医疗顾问...\"\n\\`\\`\\`\n\n### 2. 思维链（Chain-of-Thought）\n\n引导模型逐步推理：\n\n\\`\\`\\`\n\"请一步步思考这个问题：\n1. 首先分析...\n2. 然后考虑...\n3. 最后得出...\"\n\\`\\`\\`\n\n### 3. 少样本学习（Few-shot）\n\n提供示例帮助模型理解任务：\n\n\\`\\`\\`\n输入：今天天气真好\n情感：正面\n\n输入：这个产品太糟糕了\n情感：负面\n\n输入：服务还可以\n情感：\n\\`\\`\\`\n\n### 4. 输出格式控制\n\n\\`\\`\\`\n\"请以 JSON 格式返回结果：\n{\n  \"answer\": \"...\",\n  \"confidence\": 0.95\n}\"\n\\`\\`\\`\n\n## 智能体中的提示设计\n\n在智能体场景中，提示需要额外包含：\n- 可用工具的描述和调用格式\n- Thought-Action-Observation 循环的格式要求\n- 终止条件和最终答案格式",
            keyPoints: ['提示工程是引导 LLM 的关键技术', '思维链提示提升推理能力', '少样本学习帮助模型理解任务', '智能体提示需要包含工具描述和循环格式'],
            exercise: null
          },
          {
            id: "ch3-l3",
            title: "3.3 主流 LLM 及其局限",
            content: "# 3.3 主流 LLM 及其局限\n\n## 主流模型对比\n\n| 模型 | 开发者 | 特点 | 适用场景 |\n|------|--------|------|---------|\n| GPT-4o | OpenAI | 多模态、强大推理 | 通用任务 |\n| Claude 3.5 | Anthropic | 长上下文、安全 | 文档分析 |\n| Gemini | Google | 原生多模态 | 多模态任务 |\n| Llama 3 | Meta | 开源、可定制 | 私有部署 |\n| DeepSeek | 深度求索 | 代码能力强 | 编程辅助 |\n| Qwen | 阿里 | 中文优化 | 中文场景 |\n\n## LLM 的局限性\n\n### 1. 幻觉问题\n\nLLM 可能生成看似合理但实际错误的信息。原因包括：\n- 训练数据中的错误或不一致\n- 模型对不确定性的过度自信\n- 缺乏事实核查机制\n\n### 2. 上下文窗口限制\n\n虽然上下文窗口不断扩大（从 4K 到 128K+），但：\n- 长文本的理解质量会下降\n- 关键信息可能被\"淹没\"\n- 计算成本随长度增加\n\n### 3. 推理能力有限\n\n- 复杂数学推理容易出错\n- 多步骤逻辑推理可能中断\n- 缺乏真正的\"理解\"\n\n### 4. 知识时效性\n\n- 训练数据有截止日期\n- 无法获取实时信息\n- 需要外部工具补充\n\n## 智能体如何弥补 LLM 局限\n\n\\`\\`\\`\nLLM 局限          智能体解决方案\n────────────────────────────────────\n幻觉问题    →    工具调用验证事实\n上下文限制  →    记忆系统管理信息\n推理有限    →    多步循环逐步推理\n知识过时    →    搜索工具获取实时信息\n\\`\\`\\`",
            keyPoints: ['不同 LLM 各有特点和适用场景', '幻觉、上下文限制、推理能力是主要局限', '智能体通过工具调用和记忆系统弥补 LLM 不足'],
            exercise: null
          }
        ]
      },
      {
        title: "第四章 智能体经典范式构建",
        lessons: [
          {
            id: "ch4-l1",
            title: "4.1 ReAct 范式",
            content: "# 4.1 ReAct 范式\n\n## 什么是 ReAct\n\nReAct（Reasoning + Acting）是由 Yao 等人在 2022 年提出的智能体范式，它将推理（Reasoning）和行动（Acting）交替进行，使 LLM 能够逐步解决问题。\n\n## 核心思想\n\n\\`\\`\\`\n思考（Thought）→ 行动（Action）→ 观察（Observation）→ 思考 → ...\n\\`\\`\\`\n\n每个循环中：\n1. **Thought**：分析当前情况，决定下一步\n2. **Action**：执行具体操作（调用工具）\n3. **Observation**：获取行动结果\n\n## 实现示例\n\n\\`\\`\\`python\nclass ReActAgent:\n    def __init__(self, llm, tools):\n        self.llm = llm\n        self.tools = tools\n        self.history = []\n\n    def run(self, task, max_steps=10):\n        for step in range(max_steps):\n            # 构建提示\n            prompt = self._build_prompt(task)\n\n            # LLM 生成 Thought 和 Action\n            output = self.llm.generate(prompt)\n            thought, action = self._parse_output(output)\n\n            print(f\"Thought: {thought}\")\n            print(f\"Action: {action}\")\n\n            # 执行行动\n            if action.startswith(\"Finish\"):\n                return action\n\n            observation = self._execute_action(action)\n            print(f\"Observation: {observation}\")\n\n            self.history.append({\n                \"thought\": thought,\n                \"action\": action,\n                \"observation\": observation\n            })\n\\`\\`\\`\n\n## ReAct 的优势\n\n- **可解释性**：每一步思考都可见\n- **灵活性**：可根据观察调整策略\n- **工具集成**：自然支持外部工具调用\n- **错误恢复**：观察结果帮助纠正错误",
            keyPoints: ['ReAct = 推理 + 行动交替进行', 'Thought-Action-Observation 是核心循环', '可解释性强，每步思考都可见', '支持工具调用和错误恢复'],
            exercise: null
          },
          {
            id: "ch4-l2",
            title: "4.2 Plan-and-Solve 范式",
            content: "# 4.2 Plan-and-Solve 范式\n\n## 核心思想\n\nPlan-and-Solve 范式强调先制定完整计划，再逐步执行。与 ReAct 的即时反应不同，它更注重全局规划。\n\n## 两阶段流程\n\n\\`\\`\\`\n阶段 1：规划（Planning）\n├── 理解任务目标\n├── 分解为子任务\n├── 确定执行顺序\n└── 制定完整计划\n\n阶段 2：执行（Solving）\n├── 按计划逐步执行\n├── 监控执行进度\n├── 处理异常情况\n└── 汇总最终结果\n\\`\\`\\`\n\n## 实现示例\n\n\\`\\`\\`python\nclass PlanAndSolveAgent:\n    def plan(self, task):\n        \"\"\"制定计划\"\"\"\n        plan_prompt = f\"\"\"\n        任务：{task}\n        请制定一个详细的执行计划，包含：\n        1. 需要完成的子任务列表\n        2. 每个子任务的执行步骤\n        3. 子任务之间的依赖关系\n        \"\"\"\n        return self.llm.generate(plan_prompt)\n\n    def solve(self, task, plan):\n        \"\"\"执行计划\"\"\"\n        steps = self._parse_plan(plan)\n        results = []\n\n        for step in steps:\n            result = self._execute_step(step)\n            results.append(result)\n\n            # 检查是否需要调整计划\n            if self._needs_replan(results):\n                plan = self._replan(task, results)\n                steps = self._parse_plan(plan)\n\n        return self._synthesize_results(results)\n\\`\\`\\`\n\n## 与 ReAct 的对比\n\n| 特性 | ReAct | Plan-and-Solve |\n|------|-------|----------------|\n| 规划时机 | 每步即时规划 | 先完整规划 |\n| 灵活性 | 高，随时调整 | 中，可重新规划 |\n| 适用场景 | 探索性任务 | 结构化任务 |\n| 可预测性 | 低 | 高 |",
            keyPoints: ['Plan-and-Solve 先规划后执行', '适合结构化、可分解的任务', '支持执行过程中的计划调整', '与 ReAct 互补，各有适用场景'],
            exercise: null
          },
          {
            id: "ch4-l3",
            title: "4.3 Reflection 范式",
            content: "# 4.3 Reflection 范式\n\n## 核心思想\n\nReflection（反思）范式让智能体能够审视自己的输出，识别错误并自我改进。这是迈向更可靠 AI 系统的重要一步。\n\n## 反思循环\n\n\\`\\`\\`\n生成（Generate）→ 反思（Reflect）→ 修正（Refine）→ 生成 → ...\n\\`\\`\\`\n\n### 反思的维度\n\n1. **事实准确性**：输出是否符合事实？\n2. **逻辑一致性**：推理过程是否合理？\n3. **完整性**：是否遗漏了重要信息？\n4. **格式规范**：是否符合要求的格式？\n\n## 实现示例\n\n\\`\\`\\`python\nclass ReflectionAgent:\n    def run(self, task, max_iterations=3):\n        for i in range(max_iterations):\n            # 生成初始答案\n            answer = self.llm.generate(task)\n\n            # 反思\n            critique = self.reflect(answer, task)\n\n            if critique[\"is_correct\"]:\n                return answer\n\n            # 修正\n            answer = self.refine(answer, critique)\n\n        return answer\n\n    def reflect(self, answer, task):\n        critique_prompt = f\"\"\"\n        任务：{task}\n        答案：{answer}\n\n        请检查答案的：\n        1. 事实准确性\n        2. 逻辑一致性\n        3. 完整性\n\n        返回 JSON：\n        {{\"is_correct\": bool, \"issues\": [...], \"suggestions\": [...]}}\n        \"\"\"\n        return self.llm.generate(critique_prompt)\n\\`\\`\\`\n\n## 应用场景\n\n- **代码生成**：检查代码是否有 bug\n- **写作辅助**：改进文章质量\n- **数学推理**：验证计算过程\n- **事实核查**：减少幻觉问题",
            keyPoints: ['Reflection 让智能体自我审视和改进', '生成-反思-修正的迭代循环', '从事实、逻辑、完整性等维度反思', '有效减少幻觉和错误'],
            exercise: null
          }
        ]
      },
      {
        title: "第五章 基于低代码平台的智能体搭建",
        lessons: [
          {
            id: "ch5-l1",
            title: "5.1 Coze 平台",
            content: "# 5.1 Coze 平台\n\n## 平台概述\n\nCoze（扣子）是字节跳动推出的 AI 智能体开发平台，提供可视化的智能体构建体验。\n\n## 核心功能\n\n### 1. 智能体创建\n\n- 选择基础模型（GPT-4、Claude 等）\n- 设定人设和回复逻辑\n- 配置开场白和引导问题\n\n### 2. 插件系统\n\n- 内置插件：搜索、天气、新闻等\n- 自定义插件：通过 API 接入外部服务\n- 插件市场：社区共享的插件\n\n### 3. 工作流编排\n\n- 可视化拖拽构建工作流\n- 支持条件分支、循环、并行\n- 变量传递和状态管理\n\n### 4. 知识库\n\n- 上传文档构建知识库\n- 自动向量化和索引\n- RAG 检索增强生成\n\n## 快速上手\n\n\\`\\`\\`\n1. 注册并登录 Coze 平台\n2. 创建新智能体\n3. 配置人设和提示词\n4. 添加需要的插件\n5. 测试并调试\n6. 发布到 Bot Store 或嵌入应用\n\\`\\`\\`",
            keyPoints: ['Coze 提供可视化智能体构建体验', '插件系统扩展智能体能力', '工作流编排支持复杂逻辑', '知识库实现 RAG 检索增强'],
            exercise: null
          },
          {
            id: "ch5-l2",
            title: "5.2 Dify 平台",
            content: "# 5.2 Dify 平台\n\n## 平台特点\n\nDify 是一个开源的 LLM 应用开发平台，强调灵活性和可定制性。\n\n## 核心优势\n\n- **开源**：可私有部署，数据自主可控\n- **灵活**：支持多种 LLM 后端\n- **可扩展**：丰富的 API 和插件生态\n\n## 应用类型\n\n### 聊天应用\n\n对话式 AI 应用，支持多轮对话和上下文管理。\n\n### 文本生成应用\n\n根据输入生成结构化文本，如报告、邮件、代码等。\n\n### 工作流应用\n\n复杂的多步骤任务自动化，支持条件判断和分支。\n\n## 与 Coze 的对比\n\n| 特性 | Coze | Dify |\n|------|------|------|\n| 开源 | 否 | 是 |\n| 部署 | 云端 | 云端/私有 |\n| 定制性 | 中 | 高 |\n| 上手难度 | 低 | 中 |",
            keyPoints: ['Dify 是开源的 LLM 应用开发平台', '支持私有部署，数据自主可控', '提供聊天、文本生成、工作流等应用类型'],
            exercise: null
          },
          {
            id: "ch5-l3",
            title: "5.3 n8n 自动化平台",
            content: "# 5.3 n8n 自动化平台\n\n## 平台定位\n\nn8n 是一个可扩展的工作流自动化平台，支持 AI 节点集成。\n\n## 核心特性\n\n- **节点式工作流**：可视化编排自动化流程\n- **AI 节点**：集成 OpenAI、Anthropic 等 LLM\n- **丰富的集成**：500+ 应用和服务集成\n- **自托管**：可部署在自己的服务器上\n\n## 智能体应用场景\n\n\\`\\`\\`\n触发器 → AI 处理 → 条件判断 → 执行动作\n  │          │          │          │\n定时/ webhook  LLM 调用   分支逻辑   发送邮件/\n                                    更新数据库\n\\`\\`\\`\n\n## 低代码平台的局限\n\n- 复杂逻辑实现受限\n- 性能优化空间有限\n- 深度定制需要代码扩展\n\n> 低代码平台适合快速原型验证，但构建生产级智能体系统仍需代码框架。",
            keyPoints: ['n8n 是工作流自动化平台，支持 AI 节点', '500+ 应用集成，适合自动化场景', '低代码平台适合原型验证，生产级需代码框架'],
            exercise: null
          }
        ]
      },
      {
        title: "第六章 框架开发实践",
        lessons: [
          {
            id: "ch6-l1",
            title: "6.1 LangGraph 框架",
            content: "# 6.1 LangGraph 框架\n\n## 框架概述\n\nLangGraph 是 LangChain 团队推出的智能体框架，将智能体执行过程建模为状态图（State Graph）。\n\n## 核心概念\n\n### 状态图（State Graph）\n\n\\`\\`\\`\n     ┌──────────┐\n     │  初始状态  │\n     └────┬─────\n          ▼\n     ┌──────────┐\n     │  思考节点  │──────┐\n     └────┬─────┘        │\n          ▼              │\n     ┌──────────┐        │\n     │  行动节点  │        │\n     └────┬─────┘        │\n          ▼              │\n     ┌──────────┐        │\n     │  观察节点  │────────┘\n     └────┬─────┘\n          ▼\n     ┌──────────┐\n     │  结束状态  │\n     └──────────┘\n\\`\\`\\`\n\n### 关键特性\n\n- **循环支持**：原生支持智能体循环\n- **条件分支**：根据状态决定下一步\n- **人工介入**：可在关键节点暂停等待人工确认\n- **状态持久化**：支持保存和恢复执行状态\n\n## 代码示例\n\n\\`\\`\\`python\nfrom langgraph.graph import StateGraph, END\n\n# 定义状态\nclass AgentState(TypedDict):\n    messages: list\n    next_action: str\n\n# 创建图\ngraph = StateGraph(AgentState)\n\n# 添加节点\ngraph.add_node(\"think\", think_node)\ngraph.add_node(\"act\", act_node)\ngraph.add_node(\"observe\", observe_node)\n\n# 添加边\ngraph.add_edge(\"think\", \"act\")\ngraph.add_edge(\"act\", \"observe\")\ngraph.add_conditional_edges(\"observe\", should_continue, {\n    \"continue\": \"think\",\n    \"end\": END\n})\n\n# 编译\napp = graph.compile()\n\\`\\`\\`",
            keyPoints: ['LangGraph 将智能体建模为状态图', '原生支持循环、条件分支、人工介入', '状态持久化支持保存和恢复'],
            exercise: null
          },
          {
            id: "ch6-l2",
            title: "6.2 AutoGen 框架",
            content: "# 6.2 AutoGen 框架\n\n## 框架概述\n\nAutoGen 是 Microsoft 推出的多智能体对话框架，支持灵活的智能体间交互模式。\n\n## 核心概念\n\n### 智能体类型\n\n- **AssistantAgent**：LLM 驱动的智能体\n- **UserProxyAgent**：代表用户的代理\n- **GroupChat**：多智能体群组对话\n\n### 对话模式\n\n\\`\\`\\`\n1. 两人对话：Assistant ↔ UserProxy\n2. 群组对话：多个智能体轮流发言\n3. 嵌套对话：群组中的子对话\n\\`\\`\\`\n\n## 代码示例\n\n\\`\\`\\`python\nfrom autogen import AssistantAgent, UserProxyAgent\n\n# 创建智能体\nassistant = AssistantAgent(\n    name=\"assistant\",\n    llm_config={\"model\": \"gpt-4\"}\n)\n\nuser_proxy = UserProxyAgent(\n    name=\"user_proxy\",\n    human_input_mode=\"NEVER\",\n    code_execution_config={\"work_dir\": \"coding\"}\n)\n\n# 开始对话\nuser_proxy.initiate_chat(\n    assistant,\n    message=\"帮我写一个 Python 排序算法\"\n)\n\\`\\`\\`\n\n## 适用场景\n\n- 多角色协作任务\n- 需要代码执行的场景\n- 复杂问题分解与讨论",
            keyPoints: ['AutoGen 支持灵活的多智能体对话', 'AssistantAgent 和 UserProxyAgent 是核心角色', '支持两人对话、群组对话、嵌套对话'],
            exercise: null
          },
          {
            id: "ch6-l3",
            title: "6.3 AgentScope 框架",
            content: "# 6.3 AgentScope 框架\n\n## 框架概述\n\nAgentScope 是阿里巴巴推出的多智能体应用框架，强调分布式和容错性。\n\n## 核心特性\n\n- **分布式架构**：支持多机部署\n- **容错机制**：智能体失败时自动恢复\n- **消息路由**：灵活的消息传递机制\n- **服务管理**：智能体服务的生命周期管理\n\n## 与 AutoGen 的对比\n\n| 特性 | AutoGen | AgentScope |\n|------|---------|------------|\n| 开发者 | Microsoft | Alibaba |\n| 重点 | 对话交互 | 分布式部署 |\n| 容错 | 基础 | 强化 |\n| 生态 | Python | Python/Java |\n\n## 选择建议\n\n- **原型开发**：AutoGen 更易上手\n- **生产部署**：AgentScope 更稳健\n- **复杂工作流**：LangGraph 更灵活",
            keyPoints: ['AgentScope 强调分布式和容错性', '适合生产环境的多智能体部署', '不同框架各有侧重，按需求选择'],
            exercise: null
          }
        ]
      },
      {
        title: "第七章 构建你的 Agent 框架",
        lessons: [
          {
            id: "ch7-l1",
            title: "7.1 框架设计原则",
            content: "# 7.1 框架设计原则\n\n## 核心设计目标\n\n1. **模块化**：各组件独立可替换\n2. **可扩展**：易于添加新功能\n3. **易用性**：API 简洁直观\n4. **可观测**：执行过程可追踪\n\n## 架构分层\n\n\\`\\`\\`\n┌─────────────────────────────────┐\n│         应用层（Application）      │  用户接口\n├─────────────────────────────────┤\n│         智能体层（Agent）          │  核心逻辑\n├─────────────────────────────────┤\n│         工具层（Tools）            │  能力扩展\n├─────────────────────────────────┤\n│         模型层（LLM）              │  基础能力\n└─────────────────────────────────┘\n\\`\\`\\`\n\n## 关键组件\n\n- **Agent**：智能体核心，管理循环逻辑\n- **Memory**：记忆系统，存储和检索信息\n- **Tool**：工具接口，统一调用规范\n- **LLM Client**：模型调用封装\n- **Prompt Template**：提示词管理",
            keyPoints: ['模块化、可扩展、易用、可观测是设计原则', '应用层、智能体层、工具层、模型层四层架构', 'Agent、Memory、Tool、LLM Client 是关键组件'],
            exercise: null
          },
          {
            id: "ch7-l2",
            title: "7.2 实现核心循环",
            content: "# 7.2 实现核心循环\n\n## Agent 基类\n\n\\`\\`\\`python\nclass BaseAgent:\n    def __init__(self, llm, tools, memory):\n        self.llm = llm\n        self.tools = tools\n        self.memory = memory\n\n    def run(self, task, max_steps=10):\n        for step in range(max_steps):\n            # 1. 从记忆获取上下文\n            context = self.memory.get_context()\n\n            # 2. LLM 生成思考\n            thought = self.llm.generate(\n                self._build_prompt(task, context)\n            )\n\n            # 3. 解析行动\n            action = self._parse_action(thought)\n\n            # 4. 执行行动\n            if action.type == \"finish\":\n                return action.result\n\n            observation = self.tools.execute(action)\n\n            # 5. 更新记忆\n            self.memory.add(step, thought, action, observation)\n\n        raise Exception(\"达到最大步数限制\")\n\\`\\`\\`\n\n## 工具注册系统\n\n\\`\\`\\`python\nclass ToolRegistry:\n    def __init__(self):\n        self.tools = {}\n\n    def register(self, name, func, description):\n        self.tools[name] = {\n            \"func\": func,\n            \"description\": description\n        }\n\n    def execute(self, action):\n        tool = self.tools[action.name]\n        return tool[\"func\"](**action.args)\n\n    def get_descriptions(self):\n        return \"\\\\n\".join([\n            f\"- {name}: {info['description']}\"\n            for name, info in self.tools.items()\n        ])\n\\`\\`\\`",
            keyPoints: ['Agent 基类管理核心循环逻辑', '工具注册系统统一调用规范', '记忆系统在每轮循环中更新'],
            exercise: null
          },
          {
            id: "ch7-l3",
            title: "7.3 记忆系统设计",
            content: "# 7.3 记忆系统设计\n\n## 记忆类型\n\n### 短期记忆（Working Memory）\n\n当前对话的上下文，通常保存在消息历史中。\n\n\\`\\`\\`python\nclass WorkingMemory:\n    def __init__(self, max_size=20):\n        self.messages = []\n        self.max_size = max_size\n\n    def add(self, role, content):\n        self.messages.append({\"role\": role, \"content\": content})\n        if len(self.messages) > self.max_size:\n            self.messages.pop(0)\n\\`\\`\\`\n\n### 长期记忆（Long-term Memory）\n\n持久化存储，支持跨会话检索。\n\n\\`\\`\\`python\nclass LongTermMemory:\n    def __init__(self):\n        self.store = []\n\n    def save(self, key, value):\n        self.store.append({\"key\": key, \"value\": value})\n\n    def retrieve(self, query):\n        # 简单的关键词匹配\n        return [\n            item for item in self.store\n            if query.lower() in item[\"key\"].lower()\n        ]\n\\`\\`\\`\n\n## 记忆管理策略\n\n- **滑动窗口**：保留最近 N 条消息\n- **摘要压缩**：将历史对话压缩为摘要\n- **重要性筛选**：只保留关键信息\n- **向量检索**：使用 embedding 进行语义搜索",
            keyPoints: ['短期记忆保存当前对话上下文', '长期记忆支持跨会话持久化存储', '滑动窗口、摘要压缩、向量检索是常见策略'],
            exercise: null
          }
        ]
      },
      {
        title: "第八章 记忆与检索",
        lessons: [
          {
            id: "ch8-l1",
            title: "8.1 记忆系统架构",
            content: "# 8.1 记忆系统架构\n\n## 人类记忆的启发\n\n智能体的记忆系统设计借鉴了人类认知科学：\n\n| 人类记忆 | 智能体记忆 | 特点 |\n|---------|-----------|------|\n| 感觉记忆 | 输入缓冲 | 极短暂，毫秒级 |\n| 工作记忆 | 上下文窗口 | 容量有限，当前任务 |\n| 长期记忆 | 向量数据库 | 容量大，持久化 |\n\n## 记忆系统组件\n\n\\`\\`\\`\n┌─────────────────────────────────────┐\n│              记忆管理器               │\n├──────────┬──────────┬───────────────┤\n│ 短期记忆  │ 工作记忆  │   长期记忆     │\n│ (Buffer) │ (Context)│  (Vector DB)  │\n└──────────┴─────────────────────────┘\n         │            │\n         ▼            ▼\n    ┌─────────┐  ┌─────────┐\n    │ 编码/压缩 │  │ 检索/召回 │\n    └─────────  └─────────┘\n\\`\\`\\`\n\n## 关键挑战\n\n1. **容量限制**：上下文窗口有限，需要压缩策略\n2. **检索效率**：长期记忆需要快速准确检索\n3. **遗忘机制**：何时删除过时信息\n4. **一致性**：避免记忆冲突和矛盾",
            keyPoints: ['记忆系统借鉴人类认知科学设计', '短期、工作、长期三层记忆架构', '容量限制、检索效率、遗忘机制是关键挑战'],
            exercise: null
          },
          {
            id: "ch8-l2",
            title: "8.2 RAG 检索增强生成",
            content: "# 8.2 RAG 检索增强生成\n\n## 什么是 RAG\n\nRAG（Retrieval-Augmented Generation）通过检索外部知识来增强 LLM 的生成能力，有效减少幻觉问题。\n\n## RAG 流程\n\n\\`\\`\\`\n用户查询 → 向量化 → 检索相关文档 → 拼接提示 → LLM 生成 → 回答\n           ↓                        ↑\n        Embedding              向量数据库\n           ↓                        ↑\n        文档切块 ← 文档加载 ← 知识源\n\\`\\`\\`\n\n## 核心组件\n\n### 1. 文档处理\n\n\\`\\`\\`python\nfrom langchain.text_splitter import RecursiveCharacterTextSplitter\n\nsplitter = RecursiveCharacterTextSplitter(\n    chunk_size=1000,\n    chunk_overlap=200\n)\nchunks = splitter.split_text(document)\n\\`\\`\\`\n\n### 2. 向量化\n\n\\`\\`\\`python\nfrom openai import OpenAI\n\nclient = OpenAI()\nresponse = client.embeddings.create(\n    model=\"text-embedding-3-small\",\n    input=chunks\n)\nvectors = [item.embedding for item in response.data]\n\\`\\`\\`\n\n### 3. 检索\n\n\\`\\`\\`python\ndef retrieve(query_vector, db, top_k=5):\n    similarities = [\n        cosine_similarity(query_vector, doc)\n        for doc in db\n    ]\n    top_indices = sorted(\n        range(len(similarities)),\n        key=lambda i: similarities[i],\n        reverse=True\n    )[:top_k]\n    return [db[i] for i in top_indices]\n\\`\\`\\`\n\n## RAG 的优势\n\n- 减少幻觉，基于事实生成\n- 知识可更新，无需重新训练\n- 可追溯来源，增强可信度",
            keyPoints: ['RAG 通过检索外部知识增强 LLM 生成', '文档处理、向量化、检索是核心步骤', '减少幻觉、知识可更新、可追溯来源'],
            exercise: null
          },
          {
            id: "ch8-l3",
            title: "8.3 向量数据库与存储",
            content: "# 8.3 向量数据库与存储\n\n## 主流向量数据库\n\n| 数据库 | 特点 | 适用场景 |\n|--------|------|---------|\n| ChromaDB | 轻量、易用 | 原型开发 |\n| Pinecone | 云端、托管 | 生产环境 |\n| Milvus | 高性能、分布式 | 大规模数据 |\n| Weaviate | 图+向量 | 复杂关系 |\n| Qdrant | Rust 实现、高性能 | 高并发 |\n\n## ChromaDB 示例\n\n\\`\\`\\`python\nimport chromadb\n\nclient = chromadb.Client()\ncollection = client.create_collection(\"my_docs\")\n\n# 添加文档\ncollection.add(\n    documents=[\"智能体是...\", \"RAG 技术...\"],\n    metadatas=[{\"source\": \"ch1\"}, {\"source\": \"ch8\"}],\n    ids=[\"doc1\", \"doc2\"]\n)\n\n# 检索\nresults = collection.query(\n    query_texts=[\"什么是智能体\"],\n    n_results=2\n)\n\\`\\`\\`\n\n## 选择建议\n\n- **快速原型**：ChromaDB\n- **生产部署**：Pinecone / Milvus\n- **已有基础设施**：PostgreSQL + pgvector",
            keyPoints: ['ChromaDB、Pinecone、Milvus 是主流选择', '按场景选择：原型用 ChromaDB，生产用 Pinecone/Milvus', '向量数据库支持高效的相似度检索'],
            exercise: null
          }
        ]
      },
      {
        title: "第九章 上下文工程",
        lessons: [
          {
            id: "ch9-l1",
            title: "9.1 上下文管理策略",
            content: "# 9.1 上下文管理策略\n\n## 上下文的重要性\n\nLLM 的上下文窗口是其\"工作记忆\"，如何有效管理上下文直接影响智能体的表现。\n\n## 上下文组成\n\n\\`\\`\\`\n─────────────────────────────────────┐\n│              上下文窗口               │\n├─────────────────────────────────────┤\n│  系统提示（System Prompt）            │  固定\n│  工具描述（Tool Descriptions）        │  固定\n│  对话历史（Conversation History）     │  动态\n│  检索结果（Retrieved Context）        │  动态\n│  用户输入（User Input）              │  当前\n└─────────────────────────────────────┘\n\\`\\`\\`\n\n## 管理策略\n\n### 1. 滑动窗口\n\n保留最近 N 轮对话，超出部分丢弃。\n\n### 2. 摘要压缩\n\n将早期对话压缩为摘要：\n\n\\`\\`\\`\n原始：10 轮对话（约 5000 tokens）\n压缩：摘要（约 500 tokens）+ 最近 3 轮\n\\`\\`\\`\n\n### 3. 重要性筛选\n\n根据相关性保留关键信息：\n\n\\`\\`\\`python\ndef filter_context(messages, query, top_k=5):\n    scores = [\n        relevance_score(msg, query)\n        for msg in messages\n    ]\n    top_indices = top_k_indices(scores, top_k)\n    return [messages[i] for i in top_indices]\n\\`\\`\\`\n\n### 4. 分层上下文\n\n\\`\\`\\`\n核心层（必须）：系统提示、当前任务\n重要层（优先）：相关历史、关键事实\n辅助层（可选）：背景知识、示例\n\\`\\`\\`",
            keyPoints: ['上下文窗口是 LLM 的工作记忆', '滑动窗口、摘要压缩、重要性筛选是常见策略', '分层上下文确保关键信息不丢失'],
            exercise: null
          },
          {
            id: "ch9-l2",
            title: "9.2 长对话管理",
            content: "# 9.2 长对话管理\n\n## 挑战\n\n长对话面临的核心问题：\n- 上下文窗口有限\n- 早期信息容易丢失\n- 话题可能多次切换\n\n## 解决方案\n\n### 对话摘要\n\n定期生成对话摘要，压缩历史信息：\n\n\\`\\`\\`python\ndef summarize_conversation(messages):\n    prompt = \"请总结以下对话的关键信息：\\\\n\" + format_messages(messages)\n    return llm.generate(prompt)\n\\`\\`\\`\n\n### 话题检测\n\n识别话题切换，分段管理：\n\n\\`\\`\\`\n对话开始 → [话题 A：天气查询] → [话题 B：景点推荐] → [话题 C：酒店预订]\n              ↓                    ↓                    ↓\n           摘要 A                摘要 B                摘要 C\n\\`\\`\\`\n\n### 关键信息提取\n\n从对话中提取并持久化关键信息：\n\n\\`\\`\\`python\ndef extract_key_info(messages):\n    \"\"\"提取用户偏好、约束条件等\"\"\"\n    prompt = \"从对话中提取关键信息：\\\\n\" + format_messages(messages)\n    return llm.generate(prompt)\n\\`\\`\\`\n\n## 最佳实践\n\n- 每 5-10 轮生成一次摘要\n- 保留用户明确表达偏好\n- 话题切换时保存上下文快照",
            keyPoints: ['长对话需要摘要压缩和话题管理', '定期生成对话摘要节省上下文空间', '提取并持久化用户偏好等关键信息'],
            exercise: null
          }
        ]
      },
      {
        title: "第十章 智能体通信协议",
        lessons: [
          {
            id: "ch10-l1",
            title: "10.1 MCP 协议",
            content: "# 10.1 MCP 协议\n\n## 什么是 MCP\n\nMCP（Model Context Protocol）是 Anthropic 提出的开放协议，允许 AI 模型以统一方式连接各种数据源和工具。\n\n## 核心概念\n\n### 架构\n\n\\`\\`\\`\n┌──────────┐     MCP      ┌──────────┐\n│   Host   │ ◄──────────► │  Server  │\n│ (应用层)  │   Protocol   │ (工具层)  │\n└──────────┘              └──────────┘\n     │                          │\n     ▼                          ▼\n──────────┐              ┌──────────┐\n│   LLM    │              │  Tools   │\n│ (模型层)  │              │ (能力层)  │\n└──────────┘              └──────────┘\n\\`\\`\\`\n\n### 三大原语\n\n1. **Tools**：模型可调用的函数\n2. **Resources**：模型可访问的数据\n3. **Prompts**：预定义的交互模板\n\n## MCP 的优势\n\n- **标准化**：统一的工具调用接口\n- **可组合**：多个 Server 可组合使用\n- **安全**：权限控制和沙箱执行\n- **生态**：社区共享的 Server 生态",
            keyPoints: ['MCP 是 Anthropic 提出的开放协议', 'Tools、Resources、Prompts 是三大原语', '标准化接口、可组合、安全、生态丰富'],
            exercise: null
          },
          {
            id: "ch10-l2",
            title: "10.2 A2A 与 ANP 协议",
            content: "# 10.2 A2A 与 ANP 协议\n\n## A2A（Agent-to-Agent）\n\nGoogle 提出的智能体间通信协议，专注于多智能体协作。\n\n### 核心特性\n\n- **智能体发现**：动态发现和注册智能体\n- **能力协商**：智能体间协商任务分配\n- **消息传递**：结构化的消息格式\n- **状态同步**：共享执行状态\n\n## ANP（Agent Network Protocol）\n\n开放的多智能体网络协议，支持跨平台智能体协作。\n\n### 与 MCP 的对比\n\n| 特性 | MCP | A2A | ANP |\n|------|-----|-----|-----|\n| 提出者 | Anthropic | Google | 社区 |\n| 重点 | 工具调用 | 智能体协作 | 网络协议 |\n| 层级 | 模型-工具 | 智能体-智能体 | 网络层 |\n\n## 协议选择\n\n- **工具集成**：MCP\n- **多智能体协作**：A2A\n- **跨平台互联**：ANP",
            keyPoints: ['A2A 专注智能体间通信与协作', 'ANP 是跨平台的多智能体网络协议', 'MCP、A2A、ANP 各有侧重，按场景选择'],
            exercise: null
          }
        ]
      },
      {
        title: "第十一章 Agentic-RL",
        lessons: [
          {
            id: "ch11-l1",
            title: "11.1 从 SFT 到 RLHF",
            content: "# 11.1 从 SFT 到 RLHF\n\n## 训练范式演进\n\n\\`\\`\\`\n预训练 → SFT → RLHF → DPO → GRPO\n(基础能力) (指令遵循) (人类偏好) (直接优化) (群体强化)\n\\`\\`\\`\n\n## SFT（监督微调）\n\n使用高质量输入输出对进行微调：\n\n\\`\\`\\`python\n# SFT 数据格式\n{\n    \"messages\": [\n        {\"role\": \"system\", \"content\": \"你是...\"},\n        {\"role\": \"user\", \"content\": \"问题\"},\n        {\"role\": \"assistant\", \"content\": \"回答\"}\n    ]\n}\n\\`\\`\\`\n\n## RLHF（基于人类反馈的强化学习）\n\n1. **收集偏好数据**：人类对多个回答排序\n2. **训练奖励模型**：学习人类偏好\n3. **PPO 优化**：用奖励信号优化策略\n\n### 挑战\n\n- 奖励模型可能过度优化\n- 人类标注成本高\n- 训练过程不稳定",
            keyPoints: ['训练范式：预训练→SFT→RLHF→DPO→GRPO', 'SFT 使用高质量输入输出对微调', 'RLHF 通过人类反馈优化模型'],
            exercise: null
          },
          {
            id: "ch11-l2",
            title: "11.2 GRPO 训练实战",
            content: "# 11.2 GRPO 训练实战\n\n## GRPO 简介\n\nGRPO（Group Relative Policy Optimization）是 DeepSeek 提出的高效强化学习算法，无需奖励模型即可训练。\n\n## 核心思想\n\n\\`\\`\\`\n1. 对同一提示生成多个回答（群体）\n2. 根据回答质量计算相对优势\n3. 优化策略使高质量回答概率增加\n\\`\\`\\`\n\n## 训练流程\n\n\\`\\`\\`python\n# 伪代码\nfor batch in dataloader:\n    # 生成多个回答\n    responses = [generate(prompt) for _ in range(G)]\n\n    # 计算奖励（无需奖励模型）\n    rewards = [score(r) for r in responses]\n\n    # 计算相对优势\n    advantages = normalize(rewards)\n\n    # 更新策略\n    loss = -log_prob * advantages\n    loss.backward()\n\\`\\`\\`\n\n## 优势\n\n- 无需训练奖励模型\n- 样本效率高\n- 训练稳定\n- 适合代码、数学等可验证任务",
            keyPoints: ['GRPO 无需奖励模型，直接优化策略', '对同一提示生成多个回答计算相对优势', '适合代码、数学等可验证任务'],
            exercise: null
          }
        ]
      },
      {
        title: "第十二章 智能体性能评估",
        lessons: [
          {
            id: "ch12-l1",
            title: "12.1 评估指标体系",
            content: "# 12.1 评估指标体系\n\n## 核心指标\n\n### 任务完成率\n\n\\`\\`\\`\n完成率 = 成功完成任务数 / 总任务数 × 100%\n\\`\\`\\`\n\n### 效率指标\n\n- **步骤数**：完成任务所需的平均步骤\n- **Token 消耗**：每次任务的 Token 使用量\n- **响应时间**：从输入到输出的延迟\n\n### 质量指标\n\n- **准确性**：输出结果的正确程度\n- **相关性**：回答与问题的相关程度\n- **一致性**：多次运行的结果稳定性\n\n## 评估维度\n\n\\`\\`\\`\n┌─────────────────────────────────┐\n│           评估维度               │\n├──────────┬──────────┬───────────┤\n│  功能正确  │  效率     │  安全性   │\n│  任务完成  │  资源消耗  │  风险控制  │\n──────────┴──────────┴───────────┤\n│           用户体验               │\n│  响应速度 / 交互自然 / 可解释    │\n└─────────────────────────────────┘\n\\`\\`\\`",
            keyPoints: ['任务完成率、效率、质量是核心指标', '评估需覆盖功能、效率、安全、体验多维度', '步骤数和 Token 消耗反映效率'],
            exercise: null
          },
          {
            id: "ch12-l2",
            title: "12.2 基准测试与框架",
            content: "# 12.2 基准测试与框架\n\n## 主流基准测试\n\n| 基准 | 测试内容 | 适用场景 |\n|------|---------|---------|\n| GAIA | 通用 AI 助手 | 综合任务 |\n| SWE-bench | 软件工程 | 代码修复 |\n| WebArena | Web 操作 | 浏览器任务 |\n| AgentBench | 多环境 | 跨平台 |\n\n## 评估框架\n\n### LangSmith\n\nLangChain 的评估平台，支持：\n- 自动化测试\n- 人工标注\n- 性能追踪\n\n### Braintrust\n\n开源评估框架：\n- 自定义评分函数\n- A/B 测试\n- 回归检测\n\n## 评估最佳实践\n\n1. **定义清晰的成功标准**\n2. **覆盖边界情况**\n3. **自动化 + 人工结合**\n4. **持续监控生产表现**",
            keyPoints: ['GAIA、SWE-bench、WebArena 是主流基准', 'LangSmith 和 Braintrust 是常用评估框架', '自动化与人工评估结合最佳'],
            exercise: null
          }
        ]
      },
      {
        title: "第十三章 智能旅行助手",
        lessons: [
          {
            id: "ch13-l1",
            title: "13.1 项目架构设计",
            content: "# 13.1 项目架构设计\n\n## 项目目标\n\n构建一个智能旅行助手，能够：\n- 查询实时天气\n- 推荐旅游景点\n- 预订酒店和机票\n- 规划完整行程\n\n## 系统架构\n\n\\`\\`\\`\n┌─────────────────────────────────────┐\n│            用户界面                  │\n└──────────────┬──────────────────────┘\n               ▼\n┌─────────────────────────────────────┐\n│          协调智能体                  │\n│     （任务分解与调度）                │\n└──┬──────────┬──────────┬────────────┘\n   ▼          ▼          ▼\n──────┐ ┌──────┐ ──────┐\n│天气  │ │景点  │ │预订  │\n│智能体│ │智能体│ │智能体│\n└──┬───┘ └──┬───┘ ──┬───┘\n   ▼          ▼          ▼\n┌──────┐ ┌──────┐ ┌──────┐\n│天气  │ │搜索  │ │酒店  │\n│API   │ │API   │ │API   │\n└──────┘ └──────┘ └──────┘\n\\`\\`\\`\n\n## 智能体分工\n\n- **协调智能体**：理解用户意图，分解任务\n- **天气智能体**：查询目的地天气\n- **景点智能体**：根据天气推荐景点\n- **预订智能体**：处理酒店和机票预订",
            keyPoints: ['多智能体协作完成复杂旅行任务', '协调智能体负责任务分解与调度', '各专家智能体处理特定子任务'],
            exercise: null
          },
          {
            id: "ch13-l2",
            title: "13.2 MCP 工具集成",
            content: "# 13.2 MCP 工具集成\n\n## MCP Server 设计\n\n\\`\\`\\`python\n# 天气 MCP Server\nclass WeatherServer:\n    @tool\n    def get_weather(self, city: str) -> str:\n        \"\"\"查询指定城市的实时天气\"\"\"\n        url = f\"https://wttr.in/{city}?format=j1\"\n        response = requests.get(url)\n        data = response.json()\n        # 解析并返回天气信息\n        return format_weather(data)\n\n    @tool\n    def get_forecast(self, city: str, days: int) -> str:\n        \"\"\"获取未来几天的天气预报\"\"\"\n        pass\n\\`\\`\\`\n\n## 工具注册与发现\n\n\\`\\`\\`python\n# 主应用注册 MCP Server\napp = AgentApp()\napp.register_server(WeatherServer())\napp.register_server(AttractionServer())\napp.register_server(BookingServer())\n\n# 智能体自动发现可用工具\ntools = app.get_available_tools()\n\\`\\`\\`\n\n## 错误处理\n\n- 工具调用超时重试\n- API 限流处理\n- 降级策略（备用数据源）",
            keyPoints: ['MCP Server 封装工具能力', '工具注册与自动发现机制', '完善的错误处理和降级策略'],
            exercise: null
          }
        ]
      },
      {
        title: "第十四章 自动化深度研究智能体",
        lessons: [
          {
            id: "ch14-l1",
            title: "14.1 DeepResearch 架构",
            content: "# 14.1 DeepResearch 架构\n\n## 什么是 DeepResearch\n\nDeepResearch 是一种能够自主进行深度信息检索和分析的智能体系统，模拟人类研究者的工作流程。\n\n## 核心流程\n\n\\`\\`\\`\n1. 理解研究问题\n2. 制定检索策略\n3. 多轮检索与筛选\n4. 信息整合与分析\n5. 生成研究报告\n\\`\\`\\`\n\n## 关键组件\n\n### 检索规划器\n\n\\`\\`\\`python\nclass ResearchPlanner:\n    def plan(self, question):\n        \"\"\"制定检索策略\"\"\"\n        sub_questions = self.decompose(question)\n        search_queries = [\n            self.to_query(q) for q in sub_questions\n        ]\n        return search_queries\n\\`\\`\\`\n\n### 信息筛选器\n\n\\`\\`\\`python\nclass InformationFilter:\n    def filter(self, results, query):\n        \"\"\"筛选相关信息\"\"\"\n        relevant = []\n        for result in results:\n            if self.is_relevant(result, query):\n                relevant.append(result)\n        return relevant\n\\`\\`\\`\n\n### 报告生成器\n\n\\`\\`\\`python\nclass ReportGenerator:\n    def generate(self, findings):\n        \"\"\"整合发现，生成报告\"\"\"\n        structured = self.organize(findings)\n        return self.llm.generate_report(structured)\n\\`\\`\\`",
            keyPoints: ['DeepResearch 模拟人类研究者工作流程', '检索规划、信息筛选、报告生成是核心组件', '多轮检索与迭代优化提升质量'],
            exercise: null
          }
        ]
      },
      {
        title: "第十五章 构建赛博小镇",
        lessons: [
          {
            id: "ch15-l1",
            title: "15.1 赛博小镇概念",
            content: "# 15.1 赛博小镇概念\n\n## 项目背景\n\n赛博小镇（Cyber Town）是一个多智能体模拟环境，每个居民都是一个 AI 智能体，拥有独立的性格、记忆和行为模式。\n\n## 核心特性\n\n- **自主行为**：智能体自主决定日常活动\n- **社交互动**：智能体之间可以交流\n- **记忆系统**：记住经历和关系\n- **环境感知**：感知小镇环境变化\n\n## 智能体设计\n\n\\`\\`\\`python\nclass TownResident:\n    def __init__(self, name, personality):\n        self.name = name\n        self.personality = personality\n        self.memory = []\n        self.relationships = {}\n        self.location = \"home\"\n\n    def decide_action(self, environment):\n        \"\"\"根据性格、记忆、环境决定行动\"\"\"\n        pass\n\n    def interact(self, other_resident):\n        \"\"\"与其他居民互动\"\"\"\n        pass\n\\`\\`\\`\n\n## 应用场景\n\n- 社会学研究\n- 游戏 NPC\n- 城市模拟\n- 行为经济学实验",
            keyPoints: ['赛博小镇是多智能体模拟环境', '每个居民有独立性格、记忆和行为', '可用于社会学研究和游戏 NPC'],
            exercise: null
          }
        ]
      },
      {
        title: "第十六章 毕业设计",
        lessons: [
          {
            id: "ch16-l1",
            title: "16.1 毕业设计指南",
            content: "# 16.1 毕业设计指南\n\n## 项目要求\n\n构建一个完整的多智能体应用，展示所学的全部技能。\n\n## 项目选题建议\n\n### 1. 智能客服系统\n\n- 意图识别智能体\n- 知识库检索智能体\n- 工单处理智能体\n- 满意度评估智能体\n\n### 2. 智能编程助手\n\n- 代码理解智能体\n- Bug 修复智能体\n- 代码审查智能体\n- 文档生成智能体\n\n### 3. 智能研究助手\n\n- 文献检索智能体\n- 数据分析智能体\n- 报告撰写智能体\n- 引用管理智能体\n\n## 评估标准\n\n| 维度 | 权重 | 说明 |\n|------|------|------|\n| 功能完整性 | 30% | 核心功能是否实现 |\n| 架构设计 | 25% | 多智能体协作是否合理 |\n| 代码质量 | 20% | 代码规范、可维护性 |\n| 创新性 | 15% | 独特的设计或功能 |\n| 文档完善 | 10% | 使用说明、架构图 |\n\n## 提交要求\n\n1. 完整的项目代码\n2. 系统架构文档\n3. 运行演示视频\n4. 项目总结报告",
            keyPoints: ['毕业设计需展示全部所学技能', '功能完整性、架构设计、代码质量是核心评估维度', '智能客服、编程助手、研究助手是推荐选题'],
            exercise: null
          },
          {
            id: "ch16-l2",
            title: "16.2 未来展望",
            content: "# 16.2 未来展望\n\n## 智能体发展趋势\n\n### 1. 更强的自主性\n\n- 长期目标规划\n- 自我改进能力\n- 跨任务学习\n\n### 2. 更好的协作\n\n- 标准化通信协议\n- 动态团队组建\n- 人机深度融合\n\n### 3. 更广泛的应用\n\n- 科学研究自动化\n- 企业流程智能化\n- 个人生活助手\n\n## 学习路径建议\n\n\\`\\`\\`\n基础 → 进阶 → 专业\n │       │       │\n ▼       ▼       ▼\nLLM   多智能体  领域应用\n基础    框架    定制化\n\\`\\`\\`\n\n## 社区资源\n\n- **Datawhale**：开源学习社区\n- **GitHub**：开源项目托管\n- **ArXiv**：最新研究论文\n- **Hugging Face**：模型和数据集\n\n## 结语\n\n> 智能体是一个飞速发展且极度依赖实践的领域。最好的学习方式就是动手实践。希望本教程能成为你探索智能体世界的起点，从一名大语言模型的\"使用者\"，蜕变为一名智能体系统的\"构建者\"。\n\n感谢你完成整个教程的学习！🎉",
            keyPoints: ['自主性、协作、应用是三大发展趋势', '基础→进阶→专业的学习路径', '动手实践是最好的学习方式'],
            exercise: null
          }
        ]
      }
    ]
  }],
  totalLessons: 43
};