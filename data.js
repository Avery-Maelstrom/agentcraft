const tutorials = [
  {
    id: 'ch1',
    title: '第一章 初识智能体',
    description: '智能体定义、类型、范式与应用',
    icon: 'Brain',
    lessons: [
      {
        id: 'ch1-l1',
        title: '1.1 什么是智能体？',
        content: `# 1.1 什么是智能体？

在人工智能领域，智能体被定义为任何能够通过**传感器（Sensors）**感知其所处**环境（Environment）**，并**自主**地通过**执行器（Actuators）**采取**行动（Action）**以达成特定目标的实体。

这个定义包含了智能体存在的四个基本要素：

- **环境（Environment）**：智能体所处的外部世界。对于自动驾驶汽车，环境是动态变化的道路交通；对于一个交易算法，环境则是瞬息万变的金融市场。
- **传感器（Sensors）**：智能体通过传感器持续地感知环境状态。摄像头、麦克风、雷达或各类 API 返回的数据流，都是其感知能力的延伸。
- **执行器（Actuators）**：智能体通过执行器来改变环境的状态。执行器可以是物理设备（如机械臂、方向盘）或虚拟工具（如执行一段代码、调用一个服务）。
- **自主性（Autonomy）**：真正赋予智能体"智能"的，是其自主性。智能体并非只是被动响应外部刺激或严格执行预设指令的程序，它能够基于其感知和内部状态进行独立决策，以达成其设计目标。

这种从感知到行动的闭环，构成了所有智能体行为的基础。

## 智能体与环境的基本交互循环

\`\`\`
┌─────────────┐
│   环境       │
│  Environment │
└──────┬──────┘
       │ 状态变化
       ▼
┌─────────────┐     观察      ┌─────────────┐
│   传感器     │ ◄────────── │   智能体     │
│   Sensors   │              │   Agent     │
└──────┬──────┘              ──────┬──────┘
       │ 感知信息                    │ 行动指令
       ▼                           ▼
┌─────────────┐              ─────────────┐
│  思考/规划   │ ──────────► │   执行器     │
│  Thought    │              │  Actuators  │
└─────────────┘              └──────┬──────┘
                                    │ 行动
                                    ▼
                              ┌─────────────┐
                              │   环境       │
                              │  Environment │
                              └─────────────┘
\`\`\`

智能体并非一次性完成任务，而是通过一个持续的循环与环境进行交互。这个核心机制被称为**智能体循环（Agent Loop）**，包含以下阶段：

1. **感知（Perception）**：智能体通过传感器接收来自环境的输入信息，即观察（Observation）。
2. **思考（Thought）**：智能体进入核心决策阶段，进行规划和工具选择。
3. **行动（Action）**：智能体通过执行器执行具体行动，对环境施加影响。
4. **观察（Observation）**：行动引起环境状态变化，产生新的观察反馈，进入下一轮循环。`,
        keyPoints: [
          '智能体 = 传感器 + 执行器 + 自主性 + 环境交互',
          '智能体循环：感知 → 思考 → 行动 → 观察',
          '自主性是智能体区别于普通程序的核心特征',
        ],
        exercise: {
          id: 'ch1-l1-ex',
          title: '定义你的第一个智能体类',
          description: '创建一个基础的 Agent 类，包含名称和描述属性，并实现一个简单的方法来展示智能体的基本信息。',
          initialCode: `# 请完成 Agent 类的定义
class Agent:
    def __init__(self, name, description):
        # 在这里初始化属性
        pass

    def introduce(self):
        # 在这里实现介绍方法
        pass

# 测试代码
agent = Agent("研究助手", "一个帮助用户搜索和整理信息的智能体")
agent.introduce()`,
          expectedOutput: '你好！我是"研究助手"智能体。\\n我的功能是：一个帮助用户搜索和整理信息的智能体',
          hint: '在 __init__ 中使用 self.name 和 self.description 保存参数',
          solution: `class Agent:
    def __init__(self, name, description):
        self.name = name
        self.description = description

    def introduce(self):
        print(f'你好！我是"{self.name}"智能体。')
        print(f'我的功能是：{self.description}')

# 测试代码
agent = Agent("研究助手", "一个帮助用户搜索和整理信息的智能体")
agent.introduce()`,
        },
      },
      {
        id: 'ch1-l2',
        title: '1.1.1 传统视角下的智能体',
        content: `# 1.1.1 传统视角下的智能体

在当前大语言模型（LLM）的热潮出现之前，人工智能的先驱们已经对"智能体"这一概念进行了数十年的探索与构建。这些如今我们称之为"传统智能体"的范式，经历了一条从简单到复杂、从被动反应到主动学习的清晰演进路线。

## 反射智能体（Simple Reflex Agent）

这个演进的起点，是那些结构最简单的**反射智能体**。它们的决策核心由工程师明确设计的"条件-动作"规则构成。经典的自动恒温器便是如此：若传感器感知的室温高于设定值，则启动制冷系统。

\`\`\`
感知输入 → [条件-动作规则] → 行动输出
           "如果温度>25°C"
           "则启动制冷"
\`\`\`

这种智能体完全依赖于当前的感知输入，不具备记忆或预测能力。它像一种数字化的本能，可靠且高效，但也因此无法应对需要理解上下文的复杂任务。

## 基于模型的反射智能体（Model-Based Reflex Agent）

为了回答"如果环境的当前状态不足以作为决策的全部依据，智能体该怎么办？"这个问题，研究者们引入了"状态"的概念。

这类智能体拥有一个内部的**世界模型（World Model）**，用于追踪和理解环境中那些无法被直接感知的方面。例如，一辆在隧道中行驶的自动驾驶汽车，即便摄像头暂时无法感知到前方的车辆，它的内部模型依然会维持对那辆车存在、速度和预估位置的判断。

## 基于目标的智能体（Goal-Based Agent）

仅仅理解世界还不够，智能体需要有明确的目标。**基于目标的智能体**的行为不再是被动地对环境做出反应，而是主动地、有预见性地选择能够导向某个特定未来状态的行动。

经典的例子是 GPS 导航系统：你的目标是到达公司，智能体会基于地图数据（世界模型），通过搜索算法（如 A*算法）来规划出一条最优路径。

## 基于效用的智能体（Utility-Based Agent）

现实世界的目标往往不是单一的。我们不仅希望到达公司，还希望时间最短、路程最省油并且避开拥堵。**基于效用的智能体**为每一个可能的世界状态都赋予一个效用值，代表满意度的高低。

## 学习型智能体（Learning Agent）

如果智能体能不依赖预设，而是通过与环境的互动自主学习呢？这便是**学习型智能体**的核心思想，而**强化学习（Reinforcement Learning, RL）**是实现这一思想最具代表性的路径。

AlphaGo Zero 是这一理念的里程碑式成就。它在围棋这一复杂博弈中，通过强化学习发现了许多超越人类既有知识的有效策略。

## 传统智能体演进路线

\`\`\`
反射智能体 → 基于模型的反射智能体 → 基于目标的智能体 → 基于效用的智能体 → 学习型智能体
(简单规则)    (内部世界模型)            (主动规划)          (效用最大化)          (经验学习)
\`\`\``,
        keyPoints: [
          '反射智能体：条件-动作规则，无记忆',
          '基于模型的智能体：引入内部世界模型',
          '基于目标的智能体：主动规划达成目标',
          '基于效用的智能体：多目标权衡优化',
          '学习型智能体：通过强化学习自我进化',
        ],
      },
      {
        id: 'ch1-l3',
        title: '1.1.2 大语言模型驱动的新范式',
        content: `# 1.1.2 大语言模型驱动的新范式

以 GPT 为代表的大语言模型的出现，正在显著改变智能体的构建方法与能力边界。由大语言模型驱动的 LLM 智能体，其核心决策机制与传统智能体存在本质区别。

## 传统智能体 vs LLM 智能体

| 维度 | 传统智能体 | LLM 驱动智能体 |
|------|-----------|---------------|
| 核心引擎 | 规则/模型/效用函数 | 大语言模型（神经网络） |
| 知识来源 | 工程师显式编程 | 海量数据预训练 |
| 交互方式 | 结构化输入/输出 | 自然语言理解与生成 |
| 能力边界 | 确定且有边界 | 灵活、通用、涌现能力 |
| 适应性 | 需要重新编程 | 可通过提示调整行为 |

## LLM 智能体的核心能力

### 规划与推理

LLM 智能体可以将高层级目标分解为一系列逻辑子任务。例如，当接收到"规划一次厦门之旅"这样的模糊指令时：

\`\`\`
[确认出行偏好] → [查询目的地信息] → [制定行程草案] → [预订票务住宿]
\`\`\`

这是一个内在的、由模型驱动的规划过程。

### 工具使用

在执行规划时，智能体识别到信息缺口，会主动调用外部工具来补全。例如，调用天气查询接口获取实时天气，并基于"预报有雨"这一信息，在后续规划中倾向于推荐室内活动。

### 动态修正

在交互过程中，智能体会将用户的反馈（如"这家酒店超出预算"）视为新的约束，并据此调整后续的行动。整个"查天气 → 调行程 → 订酒店"的流程，展现了其根据上下文动态修正自身行为的能力。

## 核心转变

> 我们正从开发专用自动化工具转向构建能自主解决问题的系统。核心不再是编写代码，而是引导一个通用的"大脑"去规划、行动和学习。`,
        keyPoints: [
          'LLM 智能体核心引擎是大语言模型，而非显式规则',
          '具备规划、工具使用、动态修正三大核心能力',
          '从"编写代码"转向"引导大脑"的范式转变',
        ],
      },
      {
        id: 'ch1-l4',
        title: '1.1.3 智能体的类型',
        content: `# 1.1.3 智能体的类型

## 基于内部决策架构的分类

依据智能体内部决策架构的复杂程度分类：

- **反应式智能体**：简单反射、基于模型
- **规划式智能体**：基于目标、基于效用
- **学习型智能体**：可通过经验自我改进

## 基于时间与反应性的分类

### 反应式智能体（Reactive Agents）

对环境刺激做出近乎即时的响应，决策延迟极低。核心优势在于**速度快、计算开销低**。

> 适用场景：安全气囊系统、高频交易机器人

### 规划式智能体（Deliberative Agents）

在行动前会进行复杂的思考和规划，系统地探索未来的各种可能性。

> 适用场景：制定商业计划、规划长途旅行

### 混合式智能体（Hybrid Agents）

结合反应与规划的优点。现代 LLM 智能体通常在"思考-行动-观察"的循环中运作：

- **规划（Reasoning）**：在"思考"阶段，LLM 分析当前状况，规划下一步行动
- **反应（Acting & Observing）**：在"行动"和"观察"阶段，与外部工具交互并立即获得反馈

## 基于知识表示的分类

### 符号主义 AI（Symbolic AI）

知识以人类可读的符号和逻辑规则表示。优势在于透明和可解释，但依赖完备的规则体系。

### 亚符号主义 AI（Sub-symbolic AI）

知识内隐地分布在神经网络中，是从海量数据中学习到的统计模式。强大的模式识别能力，但被视为黑箱。

### 神经符号主义 AI（Neuro-Symbolic AI）

融合两大范式的优点。大语言模型驱动的智能体是神经符号主义的极佳实践范例——内核是神经网络，但工作时生成结构化的中间步骤（思想、计划、API 调用）。`,
        keyPoints: [
          '三种分类维度：决策架构、时间反应性、知识表示',
          '混合式智能体结合反应速度与规划深度',
          'LLM 智能体是神经符号主义的实践范例',
        ],
      },
      {
        id: 'ch1-l5',
        title: '1.2 智能体的构成与运行原理',
        content: `# 1.2 智能体的构成与运行原理

## 1.2.1 任务环境定义

要理解智能体的运作，必须先理解它所处的**任务环境**。在人工智能领域，通常使用**PEAS 模型**来精确描述一个任务环境：

| 要素 | 说明 | 旅行助手示例 |
|------|------|-------------|
| **P**erformance（性能度量） | 如何评估智能体的表现 | 用户满意度、任务完成率 |
| **E**nvironment（环境） | 智能体所处的外部世界 | 互联网、天气系统、旅游数据库 |
| **A**ctuators（执行器） | 智能体采取行动的机制 | API 调用、信息展示 |
| **S**ensors（传感器） | 智能体感知环境的方式 | 用户输入、API 返回数据 |

### 环境的复杂特性

- **部分可观察**：无法一次性获取所有信息，需要记忆和探索
- **随机性**：行动结果不完全确定，需要处理不确定性
- **多智能体**：环境中存在其他行动者
- **序贯性**：当前动作会影响未来
- **动态性**：环境自身可能在决策时发生变化

## 1.2.2 智能体的运行机制

智能体通过**智能体循环（Agent Loop）**与环境持续交互：

\`\`\`
┌──────────────────────────────────────────────┐
│                                              │
│  ┌─────────┐    ┌─────────┐    ┌─────────┐  │
│  │  感知    │───►│  思考    │───►│  行动    │  │
│  │Perception│   │ Thought  │   │  Action  │  │
│  └─────────┘    └─────────┘    └─────────┘  │
│       ▲                                      │
│       │                                      │
│  ┌─────────┐                                 │
│  │  观察    │◄──────── 环境反馈               │
│  │Observation│                               │
│  └─────────┘                                 │
│                                              │
──────────────────────────────────────────────┘
\`\`\`

### 思考阶段的两个关键环节

1. **规划（Planning）**：基于当前观察和内部记忆，更新对任务的理解，制定或调整行动计划
2. **工具选择（Tool Selection）**：从可用工具库中选择最适合的工具，确定调用参数

## 1.2.3 智能体的感知与行动

在工程实践中，需要一套明确的**交互协议（Interaction Protocol）**来规范智能体与环境之间的信息交换。

### Thought-Action 格式

智能体的输出包含两个核心部分：

- **Thought（思考）**：以自然语言阐述智能体如何分析当前情境、回顾上一步观察、进行自我反思与问题分解，并规划下一步行动
- **Action（行动）**：基于思考后决定对环境施加的具体操作，通常以函数调用形式表示

\`\`\`
Thought: 用户想知道北京的天气。我需要调用天气查询工具。
Action: get_weather("北京")
\`\`\`

行动执行后，环境返回结果。感知系统的重要职责是将原始机器可读数据（如 JSON）处理并封装成简洁的自然语言文本，即观察（Observation）。`,
        keyPoints: [
          'PEAS 模型：性能度量、环境、执行器、传感器',
          '智能体循环：感知 → 思考 → 行动 → 观察',
          '思考阶段包含规划和工具选择两个环节',
          'Thought-Action 格式规范智能体输出',
        ],
        exercise: {
          id: 'ch1-l5-ex',
          title: '实现 PEAS 模型描述',
          description: '为"智能健身教练"设计 PEAS 模型，用字典表示各要素。',
          initialCode: `# 请为"智能健身教练"设计 PEAS 模型
def describe_peas():
    """返回智能健身教练的 PEAS 描述"""
    peas = {
        "Performance": "",  # 性能度量
        "Environment": "",  # 环境
        "Actuators": "",    # 执行器
        "Sensors": "",      # 传感器
    }
    return peas

# 测试
peas = describe_peas()
for key, value in peas.items():
    print(f"{key}: {value}")`,
          expectedOutput: 'Performance: 用户健康改善程度、目标达成率\\nEnvironment: 健身房、户外、用户身体状态\\nActuators: 语音指导、训练计划调整\\nSensors: 心率监测、运动数据、用户反馈',
          hint: '考虑健身教练需要监测什么、控制什么、在什么环境中工作',
          solution: `def describe_peas():
    peas = {
        "Performance": "用户健康改善程度、目标达成率、训练安全性",
        "Environment": "健身房、户外场地、用户身体状态",
        "Actuators": "语音指导、训练计划调整、动作纠正提示",
        "Sensors": "心率监测器、运动数据、用户反馈、可穿戴设备",
    }
    return peas

peas = describe_peas()
for key, value in peas.items():
    print(f"{key}: {value}")`,
        },
      },
      {
        id: 'ch1-l6',
        title: '1.3 动手体验：5分钟实现第一个智能体',
        content: `# 1.3 动手体验：5分钟实现第一个智能体

在本案例中，我们的目标是构建一个能处理分步任务的智能旅行助手。需要解决的用户任务定义为："你好，请查询一下今天北京的天气，然后根据天气推荐一个合适的旅游景点。"

要完成这个任务，智能体必须展现出清晰的逻辑规划能力。它需要先调用天气查询工具，并将获得的观察结果作为下一步的依据。在下一轮循环中，它再调用景点推荐工具，从而得出最终建议。

## 1.3.1 准备工作

为了能从 Python 程序中访问网络 API，我们需要一个 HTTP 库。\`requests\` 是 Python 社区中最流行、最易用的选择。\`tavily-python\` 是一个强大的 AI 搜索 API 客户端，用于获取实时的网络搜索结果。\`openai\` 是 OpenAI 官方提供的 Python SDK，用于调用 GPT 等大语言模型服务。

\`\`\`bash
pip install requests tavily-python openai
\`\`\`

### 指令模板

驱动真实 LLM 的关键在于**提示工程（Prompt Engineering）**。我们需要设计一个"指令模板"，告诉 LLM 它应该扮演什么角色、拥有哪些工具、以及如何格式化它的思考和行动。

\`\`\`python
AGENT_SYSTEM_PROMPT = """
你是一个智能旅行助手。你的任务是分析用户的请求，并使用可用工具一步步地解决问题。

# 可用工具:
- \`get_weather(city: str)\`: 查询指定城市的实时天气。
- \`get_attraction(city: str, weather: str)\`: 根据城市和天气搜索推荐的旅游景点。

# 输出格式要求:
你的每次回复必须严格遵循以下格式，包含一对 Thought 和 Action：

Thought: [你的思考过程和下一步计划]
Action: [你要执行的具体行动]

Action 的格式必须是以下之一：
1. 调用工具：function_name(arg_name="arg_value")
2. 结束任务：Finish[最终答案]
"""
\`\`\`

### 工具实现

\`\`\`python
import requests

def get_weather(city: str) -> str:
    """通过调用 wttr.in API 查询真实的天气信息。"""
    url = f"https://wttr.in/{city}?format=j1"
    try:
        response = requests.get(url)
        response.raise_for_status()
        data = response.json()
        current_condition = data['current_condition'][0]
        weather_desc = current_condition['weatherDesc'][0]['value']
        temp_c = current_condition['temp_C']
        return f"{city}当前天气:{weather_desc}，气温{temp_c}摄氏度"
    except requests.exceptions.RequestException as e:
        return f"错误:查询天气时遇到网络问题 - {e}"
\`\`\`

## 1.3.2 接入大语言模型

\`\`\`python
from openai import OpenAI

class OpenAICompatibleClient:
    """一个用于调用任何兼容 OpenAI 接口的 LLM 服务的客户端。"""
    def __init__(self, model: str, api_key: str, base_url: str):
        self.model = model
        self.client = OpenAI(api_key=api_key, base_url=base_url)

    def generate(self, prompt: str, system_prompt: str) -> str:
        """调用 LLM API 来生成回应。"""
        messages = [
            {'role': 'system', 'content': system_prompt},
            {'role': 'user', 'content': prompt}
        ]
        response = self.client.chat.completions.create(
            model=self.model,
            messages=messages,
            stream=False
        )
        return response.choices[0].message.content
\`\`\`

## 1.3.3 执行行动循环

\`\`\`python
import re

# 运行主循环
for i in range(5):  # 设置最大循环次数
    # 1. 构建 Prompt
    full_prompt = "\\n".join(prompt_history)

    # 2. 调用 LLM 进行思考
    llm_output = llm.generate(full_prompt, system_prompt=AGENT_SYSTEM_PROMPT)

    # 3. 解析并执行行动
    action_match = re.search(r"Action: (.*)", llm_output, re.DOTALL)
    action_str = action_match.group(1).strip()

    if action_str.startswith("Finish"):
        final_answer = re.match(r"Finish\\[(.*)\\]", action_str).group(1)
        print(f"任务完成，最终答案：{final_answer}")
        break

    # 4. 调用工具并记录观察结果
    tool_name = re.search(r"(\\w+)\\(", action_str).group(1)
    observation = available_tools[tool_name](**kwargs)
    prompt_history.append(f"Observation: {observation}")
\`\`\`

## 1.3.4 运行案例分析

\`\`\`
用户输入：你好，请帮我查询一下今天北京的天气，然后根据天气推荐一个合适的旅游景点。

--- 循环 1 ---
Thought: 首先需要获取北京今天的天气情况。
Action: get_weather(city="北京")
Observation: 北京当前天气:Sunny，气温26摄氏度

--- 循环 2 ---
Thought: 现在知道了北京天气晴朗，接下来推荐适合的旅游景点。
Action: get_attraction(city="北京", weather="Sunny")
Observation: 北京在晴天最值得去的旅游景点是颐和园...

--- 循环 3 ---
Thought: 已获得景点建议，现在可以给用户提供答复。
Action: Finish[今天北京天气晴朗，推荐您去颐和园...]

任务完成！
\`\`\``,
        keyPoints: [
          '提示工程是驱动 LLM 智能体的关键',
          'Thought-Action-Observation 循环是核心机制',
          '工具函数需要返回自然语言格式的观察结果',
          '设置最大循环次数防止无限循环',
        ],
        exercise: {
          id: 'ch1-l6-ex',
          title: '实现简单的智能体循环',
          description: '实现一个简化的智能体循环，模拟 Thought-Action-Observation 过程。',
          initialCode: `# 实现一个简单的智能体循环
def simple_agent_loop(user_query, max_steps=3):
    """模拟智能体的思考-行动-观察循环"""
    prompt_history = [f"用户请求: {user_query}"]

    for step in range(max_steps):
        print(f"--- 步骤 {step + 1} ---")

        # 模拟 LLM 思考
        thought = f"我需要处理这个请求: {user_query}"
        print(f"Thought: {thought}")

        # 模拟行动
        if step == 0:
            action = 'search("北京天气")'
            observation = "北京今天晴天，26°C"
        elif step == 1:
            action = 'recommend("北京", "晴天")'
            observation = "推荐去颐和园"
        else:
            action = 'Finish("推荐去颐和园")'
            print(f"Action: {action}")
            break

        print(f"Action: {action}")
        print(f"Observation: {observation}")
        prompt_history.append(f"Observation: {observation}")

# 测试
simple_agent_loop("帮我查北京天气并推荐景点")`,
          expectedOutput: '--- 步骤 1 ---\\nThought: 我需要处理这个请求: 帮我查北京天气并推荐景点\\nAction: search("北京天气")\\nObservation: 北京今天晴天，26°C\\n--- 步骤 2 ---\\nThought: 我需要处理这个请求: 帮我查北京天气并推荐景点\\nAction: recommend("北京", "晴天")\\nObservation: 推荐去颐和园\\n--- 步骤 3 ---\\nThought: 我需要处理这个请求: 帮我查北京天气并推荐景点\\nAction: Finish("推荐去颐和园")',
          hint: '使用 for 循环模拟多轮交互，每轮输出 Thought、Action 和 Observation',
          solution: `def simple_agent_loop(user_query, max_steps=3):
    prompt_history = [f"用户请求: {user_query}"]

    for step in range(max_steps):
        print(f"--- 步骤 {step + 1} ---")
        thought = f"我需要处理这个请求: {user_query}"
        print(f"Thought: {thought}")

        if step == 0:
            action = 'search("北京天气")'
            observation = "北京今天晴天，26°C"
        elif step == 1:
            action = 'recommend("北京", "晴天")'
            observation = "推荐去颐和园"
        else:
            action = 'Finish("推荐去颐和园")'
            print(f"Action: {action}")
            break

        print(f"Action: {action}")
        print(f"Observation: {observation}")
        prompt_history.append(f"Observation: {observation}")

simple_agent_loop("帮我查北京天气并推荐景点")`,
        },
      },
      {
        id: 'ch1-l7',
        title: '1.4 智能体应用的协作模式',
        content: `# 1.4 智能体应用的协作模式

## 1.4.1 作为开发者工具的智能体

智能体被深度集成到开发者的工作流中，作为一种强大的辅助工具。它增强而非取代开发者的角色。

| 工具 | 特点 |
|------|------|
| GitHub Copilot | 代码自动补全，深度集成 VS Code |
| Claude Code | 自然语言指令，终端编程体验 |
| Trae | 轻量级设计，快速响应 |
| Cursor | AI 原生编辑器，理解整个代码库 |

## 1.4.2 作为自主协作者的智能体

将智能体的自动化程度提升到全新层次。我们不再是手把手地指导 AI 完成每一步，而是将一个高层级的目标委托给它。

### 主流架构范式

1. **单智能体自主循环**：通用智能体通过"思考-规划-执行-反思"的闭环不断迭代
2. **多智能体协作**：
   - 角色扮演式对话（如 CAMEL）
   - 组织化工作流（如 MetaGPT、CrewAI）
3. **高级控制流架构**：将执行过程建模为状态图（如 LangGraph）

## 1.4.3 Workflow 和 Agent 的差异

> **Workflow 是让 AI 按部就班地执行指令，而 Agent 则是赋予 AI 自由度去自主达成目标。**

| 特性 | Workflow | Agent |
|------|----------|-------|
| 决策方式 | 预定义规则 | 自主推理 |
| 灵活性 | 固定流程 | 动态调整 |
| 适用场景 | 标准化任务 | 复杂开放任务 |
| 异常处理 | 需要预设分支 | 自主应对 |

### 核心差异示例

**Workflow 方式**：
\`\`\`
if 金额 < 100: 自动通过
elif 金额 < 500: 客服审核
else: 主管审批
\`\`\`

**Agent 方式**：
\`\`\`
用户："帮我查北京天气并推荐景点"
→ 自主规划：查天气 → 根据天气推荐 → 生成建议
→ 动态调整：如果下雨，推荐室内景点
\`\`\``,
        keyPoints: [
          '智能体可作为开发者工具增强工作流',
          '自主协作者模式：目标委托而非步骤指导',
          'Workflow 是预定义流程，Agent 是自主达成目标',
        ],
      },
      {
        id: 'ch1-l8',
        title: '1.5 本章小结与习题',
        content: `# 1.5 本章小结

在本章中，我们共同踏上了探索智能体的初识之旅：

- **什么是大语言模型驱动的智能体？** 现代智能体是具备自主推理和使用工具能力的决策者。
- **智能体如何工作？** 通过"感知-思考-行动-观察"的持续闭环与环境交互。
- **如何构建智能体？** 以"智能旅行助手"为例，亲手构建了完整的 LLM 驱动智能体。
- **智能体有哪些主流应用范式？** 开发者工具（Copilot、Cursor）和自主协作者（CrewAI、MetaGPT）。

## 习题

### 习题 1：智能体类型分析

请分析以下主体是否属于智能体，如果是，属于哪种类型：

- **Case A**：一台超级计算机，拥有每秒 2EFlop 的峰值算力
- **Case B**：特斯拉自动驾驶系统，需要在毫秒级做出刹车或变道决策
- **Case C**：AlphaGo，需要评估当前局面并规划未来数十步的最优策略
- **Case D**：ChatGPT 扮演的智能客服，需要查询订单、分析问题、提供解决方案

### 习题 2：PEAS 模型设计

为"智能健身教练"设计 PEAS 模型，分析环境特性。

### 习题 3：Workflow vs Agent

某电商公司考虑两种退款方案：
- 方案 A（Workflow）：固定规则流程
- 方案 B（Agent）：智能体自主决策

分析两种方案的优缺点和适用场景。

### 习题 4：功能扩展

在旅行助手基础上思考如何添加：
- 记忆功能：记住用户偏好
- 备选方案：景点售罄时自动推荐
- 反思能力：连续拒绝后调整策略

### 习题 5：神经符号主义应用

构思一个智能体应用场景，说明：
- 哪些任务由"系统 1"（快速直觉）处理？
- 哪些任务由"系统 2"（慢速推理）处理？
- 两个系统如何协同工作？

### 习题 6：局限性分析

- 为什么智能体会产生"幻觉"？
- 没有最大循环次数限制会怎样？
- 如何评估智能体的"智能"程度？`,
        keyPoints: [
          '智能体 = 感知 + 思考 + 行动 + 观察的循环',
          '从传统规则驱动到 LLM 自主推理的范式转变',
          'Workflow 与 Agent 的核心差异在于自主性',
        ],
      },
    ],
  },
  {
    id: 'ch2',
    title: '第二章 智能体发展史',
    description: '从符号主义到 LLM 驱动的智能体演进',
    icon: 'History',
    lessons: [
      {
        id: 'ch2-l1',
        title: '2.1 早期探索：符号主义时代',
        content: `# 2.1 早期探索：符号主义时代

## 图灵测试与早期 AI

1950 年，艾伦·图灵提出了著名的"图灵测试"，为机器智能设定了一个行为主义的标准。这一时期的研究主要围绕符号逻辑和规则系统展开。

### ELIZA（1966）

Joseph Weizenbaum 在 MIT 开发的 ELIZA 是最早的对话程序之一。它通过模式匹配和替换规则模拟心理治疗师的对话，虽然不具备真正的理解能力，但展示了自然语言交互的可能性。

### SHRDLU（1970）

Terry Winograd 开发的 SHRDLU 能在一个虚拟的"积木世界"中理解自然语言指令并操作物体。它是早期自然语言理解和规划系统的代表作。

## 专家系统时代（1970s-1980s）

专家系统试图将人类专家的知识编码为规则库，通过推理引擎进行决策。

- **MYCIN**：用于诊断血液感染疾病的专家系统
- **DENDRAL**：用于分析有机化合物分子结构的系统
- **XCON**：DEC 公司用于配置计算机系统的商业专家系统

### 局限性

专家系统面临"知识获取瓶颈"——将人类知识转化为规则既困难又耗时。此外，它们缺乏学习能力，无法处理规则未覆盖的情况。

## AI 冬天与复兴

由于承诺未能兑现，AI 经历了多次"冬天"。但每一次低谷后，新的方法都会推动领域前进。`,
        keyPoints: [
          '图灵测试为机器智能设定了行为主义标准',
          'ELIZA 和 SHRDLU 是早期自然语言交互的代表',
          '专家系统面临知识获取瓶颈',
          'AI 发展经历了多次繁荣与低谷的循环',
        ],
      },
      {
        id: 'ch2-l2',
        title: '2.2 连接主义与深度学习的崛起',
        content: `# 2.2 连接主义与深度学习的崛起

## 神经网络的复兴

20 世纪 80 年代，反向传播算法的重新发现推动了神经网络的复兴。连接主义认为智能源于大量简单单元的并行计算。

### 关键里程碑

- **1986**：Rumelhart 等人发表反向传播算法论文
- **1998**：LeCun 的 LeNet-5 在手写数字识别上取得成功
- **2012**：AlexNet 在 ImageNet 竞赛中大幅领先，深度学习时代开启

## 深度学习的突破

### 计算机视觉

卷积神经网络（CNN）在图像识别、目标检测等任务上超越人类表现。

### 自然语言处理

循环神经网络（RNN）和长短期记忆网络（LSTM）改进了序列数据处理能力。

### 强化学习

2016 年，DeepMind 的 AlphaGo 击败围棋世界冠军李世石，展示了深度强化学习的强大能力。

## 从感知到认知的跨越

深度学习主要解决了感知问题（看、听、识别），但真正的智能还需要推理、规划和决策能力。这为智能体的发展奠定了基础。`,
        keyPoints: [
          '反向传播算法推动了神经网络复兴',
          '2012 年 AlexNet 开启深度学习时代',
          'AlphaGo 展示了深度强化学习的潜力',
          '深度学习解决感知问题，智能体需要认知能力',
        ],
      },
      {
        id: 'ch2-l3',
        title: '2.3 大语言模型与智能体新时代',
        content: `# 2.3 大语言模型与智能体新时代

## Transformer 架构（2017）

Google 发表的"Attention Is All You Need"论文提出了 Transformer 架构，彻底改变了 NLP 领域。

### 核心创新

- **自注意力机制**：能够捕捉长距离依赖关系
- **并行计算**：相比 RNN 大幅提升训练效率
- **可扩展性**：支持构建超大规模模型

## 大语言模型的演进

\`\`\`
GPT-1 (2018) → GPT-2 (2019) → GPT-3 (2020) → GPT-4 (2023)
1.17 亿参数    15 亿参数      1750 亿参数    万亿级参数
\`\`\`

### 涌现能力

当模型规模超过一定阈值时，会突然出现训练时未明确优化的能力：
- 少样本学习（Few-shot Learning）
- 思维链推理（Chain-of-Thought）
- 指令遵循（Instruction Following）

## 从 LLM 到 Agent

2022-2023 年，研究者开始探索将 LLM 作为智能体的"大脑"：

- **ReAct（2022）**：结合推理和行动的范式
- **Toolformer（2023）**：让 LLM 学会使用工具
- **AutoGPT（2023）**：自主目标驱动的 AI 智能体

## 智能体框架的爆发

\`\`\`
2023-2024 年：
── LangChain / LangGraph
── AutoGen（Microsoft）
── CrewAI
├── MetaGPT
├── AgentScope
└── HelloAgents（Datawhale）
\`\`\`

这些框架提供了构建智能体的基础设施，降低了开发门槛，推动了智能体应用的快速发展。`,
        keyPoints: [
          'Transformer 架构是 LLM 的技术基础',
          '模型规模扩大带来涌现能力',
          'ReAct 范式开启了 LLM 智能体时代',
          '2023-2024 年智能体框架百花齐放',
        ],
      },
    ],
  },
  {
    id: 'ch3',
    title: '第三章 大语言模型基础',
    description: 'Transformer、提示、主流 LLM 及其局限',
    icon: 'Cpu',
    lessons: [
      {
        id: 'ch3-l1',
        title: '3.1 Transformer 架构详解',
        content: `# 3.1 Transformer 架构详解

## 自注意力机制

Transformer 的核心是自注意力（Self-Attention）机制，它允许模型在处理每个 token 时关注输入序列中的所有其他 token。

\`\`\`
注意力计算公式：
Attention(Q, K, V) = softmax(QK^T / √d_k) V

其中：
- Q（Query）：查询向量
- K（Key）：键向量
- V（Value）：值向量
- d_k：键向量的维度
\`\`\`

### 多头注意力

Transformer 使用多个注意力头并行计算，每个头学习不同的注意力模式：

\`\`\`
MultiHead(Q, K, V) = Concat(head_1, ..., head_h) W^O
head_i = Attention(QW_i^Q, KW_i^K, VW_i^V)
\`\`\`

## 位置编码

由于 Transformer 没有循环结构，需要位置编码来注入序列顺序信息：

- **正弦位置编码**：使用不同频率的正弦函数
- **旋转位置编码（RoPE）**：当前主流方案
- **ALiBi**：通过注意力偏置引入位置信息

## 编码器-解码器架构

- **编码器（Encoder）**：理解输入，如 BERT
- **解码器（Decoder）**：生成输出，如 GPT 系列
- **编码器-解码器（Encoder-Decoder）**：如 T5、BART`,
        keyPoints: [
          '自注意力机制是 Transformer 的核心',
          '多头注意力并行学习不同模式',
          '位置编码注入序列顺序信息',
          'GPT 系列使用解码器架构',
        ],
      },
      {
        id: 'ch3-l2',
        title: '3.2 提示工程基础',
        content: `# 3.2 提示工程基础

## 什么是提示工程

提示工程（Prompt Engineering）是设计和优化输入提示以引导 LLM 产生期望输出的艺术和科学。

## 提示的基本结构

\`\`\`
[系统提示] 定义角色、行为和约束
[上下文] 提供背景信息和相关知识
[指令] 明确任务要求
[示例] 展示期望的输入输出格式（可选）
[用户输入] 实际的问题或任务
\`\`\`

## 核心技巧

### 1. 角色设定

\`\`\`
"你是一个经验丰富的 Python 开发者..."
"你是一位专业的医疗顾问..."
\`\`\`

### 2. 思维链（Chain-of-Thought）

引导模型逐步推理：

\`\`\`
"请一步步思考这个问题：
1. 首先分析...
2. 然后考虑...
3. 最后得出..."
\`\`\`

### 3. 少样本学习（Few-shot）

提供示例帮助模型理解任务：

\`\`\`
输入：今天天气真好
情感：正面

输入：这个产品太糟糕了
情感：负面

输入：服务还可以
情感：
\`\`\`

### 4. 输出格式控制

\`\`\`
"请以 JSON 格式返回结果：
{
  "answer": "...",
  "confidence": 0.95
}"
\`\`\`

## 智能体中的提示设计

在智能体场景中，提示需要额外包含：
- 可用工具的描述和调用格式
- Thought-Action-Observation 循环的格式要求
- 终止条件和最终答案格式`,
        keyPoints: [
          '提示工程是引导 LLM 的关键技术',
          '思维链提示提升推理能力',
          '少样本学习帮助模型理解任务',
          '智能体提示需要包含工具描述和循环格式',
        ],
      },
      {
        id: 'ch3-l3',
        title: '3.3 主流 LLM 及其局限',
        content: `# 3.3 主流 LLM 及其局限

## 主流模型对比

| 模型 | 开发者 | 特点 | 适用场景 |
|------|--------|------|---------|
| GPT-4o | OpenAI | 多模态、强大推理 | 通用任务 |
| Claude 3.5 | Anthropic | 长上下文、安全 | 文档分析 |
| Gemini | Google | 原生多模态 | 多模态任务 |
| Llama 3 | Meta | 开源、可定制 | 私有部署 |
| DeepSeek | 深度求索 | 代码能力强 | 编程辅助 |
| Qwen | 阿里 | 中文优化 | 中文场景 |

## LLM 的局限性

### 1. 幻觉问题

LLM 可能生成看似合理但实际错误的信息。原因包括：
- 训练数据中的错误或不一致
- 模型对不确定性的过度自信
- 缺乏事实核查机制

### 2. 上下文窗口限制

虽然上下文窗口不断扩大（从 4K 到 128K+），但：
- 长文本的理解质量会下降
- 关键信息可能被"淹没"
- 计算成本随长度增加

### 3. 推理能力有限

- 复杂数学推理容易出错
- 多步骤逻辑推理可能中断
- 缺乏真正的"理解"

### 4. 知识时效性

- 训练数据有截止日期
- 无法获取实时信息
- 需要外部工具补充

## 智能体如何弥补 LLM 局限

\`\`\`
LLM 局限          智能体解决方案
────────────────────────────────────
幻觉问题    →    工具调用验证事实
上下文限制  →    记忆系统管理信息
推理有限    →    多步循环逐步推理
知识过时    →    搜索工具获取实时信息
\`\`\``,
        keyPoints: [
          '不同 LLM 各有特点和适用场景',
          '幻觉、上下文限制、推理能力是主要局限',
          '智能体通过工具调用和记忆系统弥补 LLM 不足',
        ],
      },
    ],
  },
  {
    id: 'ch4',
    title: '第四章 智能体经典范式构建',
    description: '手把手实现 ReAct、Plan-and-Solve、Reflection',
    icon: 'Code',
    lessons: [
      {
        id: 'ch4-l1',
        title: '4.1 ReAct 范式',
        content: `# 4.1 ReAct 范式

## 什么是 ReAct

ReAct（Reasoning + Acting）是由 Yao 等人在 2022 年提出的智能体范式，它将推理（Reasoning）和行动（Acting）交替进行，使 LLM 能够逐步解决问题。

## 核心思想

\`\`\`
思考（Thought）→ 行动（Action）→ 观察（Observation）→ 思考 → ...
\`\`\`

每个循环中：
1. **Thought**：分析当前情况，决定下一步
2. **Action**：执行具体操作（调用工具）
3. **Observation**：获取行动结果

## 实现示例

\`\`\`python
class ReActAgent:
    def __init__(self, llm, tools):
        self.llm = llm
        self.tools = tools
        self.history = []

    def run(self, task, max_steps=10):
        for step in range(max_steps):
            # 构建提示
            prompt = self._build_prompt(task)

            # LLM 生成 Thought 和 Action
            output = self.llm.generate(prompt)
            thought, action = self._parse_output(output)

            print(f"Thought: {thought}")
            print(f"Action: {action}")

            # 执行行动
            if action.startswith("Finish"):
                return action

            observation = self._execute_action(action)
            print(f"Observation: {observation}")

            self.history.append({
                "thought": thought,
                "action": action,
                "observation": observation
            })
\`\`\`

## ReAct 的优势

- **可解释性**：每一步思考都可见
- **灵活性**：可根据观察调整策略
- **工具集成**：自然支持外部工具调用
- **错误恢复**：观察结果帮助纠正错误`,
        keyPoints: [
          'ReAct = 推理 + 行动交替进行',
          'Thought-Action-Observation 是核心循环',
          '可解释性强，每步思考都可见',
          '支持工具调用和错误恢复',
        ],
        exercise: {
          id: 'ch4-l1-ex',
          title: '实现 ReAct 循环',
          description: '实现一个简化的 ReAct 智能体，完成数学计算任务。',
          initialCode: `# 实现 ReAct 循环
def react_loop(task):
    """模拟 ReAct 智能体解决数学问题"""
    history = []

    # 第一轮：分析问题
    thought1 = "我需要计算 25 * 4 + 10"
    action1 = 'calculate("25 * 4")'
    obs1 = "100"
    print(f"Thought: {thought1}")
    print(f"Action: {action1}")
    print(f"Observation: {obs1}")

    # 第二轮：继续计算
    # 请补充代码
    pass

react_loop("计算 25 * 4 + 10 的结果")`,
          expectedOutput: 'Thought: 我需要计算 25 * 4 + 10\\nAction: calculate("25 * 4")\\nObservation: 100\\nThought: 现在需要加上 10\\nAction: calculate("100 + 10")\\nObservation: 110\\nThought: 得到最终答案 110\\nAction: Finish(110)',
          hint: '第二轮应该基于第一轮的观察结果继续计算',
          solution: `def react_loop(task):
    history = []

    thought1 = "我需要计算 25 * 4 + 10"
    action1 = 'calculate("25 * 4")'
    obs1 = "100"
    print(f"Thought: {thought1}")
    print(f"Action: {action1}")
    print(f"Observation: {obs1}")

    thought2 = "现在需要加上 10"
    action2 = 'calculate("100 + 10")'
    obs2 = "110"
    print(f"Thought: {thought2}")
    print(f"Action: {action2}")
    print(f"Observation: {obs2}")

    thought3 = "得到最终答案 110"
    action3 = "Finish(110)"
    print(f"Thought: {thought3}")
    print(f"Action: {action3}")

react_loop("计算 25 * 4 + 10 的结果")`,
        },
      },
      {
        id: 'ch4-l2',
        title: '4.2 Plan-and-Solve 范式',
        content: `# 4.2 Plan-and-Solve 范式

## 核心思想

Plan-and-Solve 范式强调先制定完整计划，再逐步执行。与 ReAct 的即时反应不同，它更注重全局规划。

## 两阶段流程

\`\`\`
阶段 1：规划（Planning）
├── 理解任务目标
├── 分解为子任务
├── 确定执行顺序
└── 制定完整计划

阶段 2：执行（Solving）
├── 按计划逐步执行
├── 监控执行进度
├── 处理异常情况
└── 汇总最终结果
\`\`\`

## 实现示例

\`\`\`python
class PlanAndSolveAgent:
    def plan(self, task):
        """制定计划"""
        plan_prompt = f"""
        任务：{task}
        请制定一个详细的执行计划，包含：
        1. 需要完成的子任务列表
        2. 每个子任务的执行步骤
        3. 子任务之间的依赖关系
        """
        return self.llm.generate(plan_prompt)

    def solve(self, task, plan):
        """执行计划"""
        steps = self._parse_plan(plan)
        results = []

        for step in steps:
            result = self._execute_step(step)
            results.append(result)

            # 检查是否需要调整计划
            if self._needs_replan(results):
                plan = self._replan(task, results)
                steps = self._parse_plan(plan)

        return self._synthesize_results(results)
\`\`\`

## 与 ReAct 的对比

| 特性 | ReAct | Plan-and-Solve |
|------|-------|----------------|
| 规划时机 | 每步即时规划 | 先完整规划 |
| 灵活性 | 高，随时调整 | 中，可重新规划 |
| 适用场景 | 探索性任务 | 结构化任务 |
| 可预测性 | 低 | 高 |`,
        keyPoints: [
          'Plan-and-Solve 先规划后执行',
          '适合结构化、可分解的任务',
          '支持执行过程中的计划调整',
          '与 ReAct 互补，各有适用场景',
        ],
      },
      {
        id: 'ch4-l3',
        title: '4.3 Reflection 范式',
        content: `# 4.3 Reflection 范式

## 核心思想

Reflection（反思）范式让智能体能够审视自己的输出，识别错误并自我改进。这是迈向更可靠 AI 系统的重要一步。

## 反思循环

\`\`\`
生成（Generate）→ 反思（Reflect）→ 修正（Refine）→ 生成 → ...
\`\`\`

### 反思的维度

1. **事实准确性**：输出是否符合事实？
2. **逻辑一致性**：推理过程是否合理？
3. **完整性**：是否遗漏了重要信息？
4. **格式规范**：是否符合要求的格式？

## 实现示例

\`\`\`python
class ReflectionAgent:
    def run(self, task, max_iterations=3):
        for i in range(max_iterations):
            # 生成初始答案
            answer = self.llm.generate(task)

            # 反思
            critique = self.reflect(answer, task)

            if critique["is_correct"]:
                return answer

            # 修正
            answer = self.refine(answer, critique)

        return answer

    def reflect(self, answer, task):
        critique_prompt = f"""
        任务：{task}
        答案：{answer}

        请检查答案的：
        1. 事实准确性
        2. 逻辑一致性
        3. 完整性

        返回 JSON：
        {{"is_correct": bool, "issues": [...], "suggestions": [...]}}
        """
        return self.llm.generate(critique_prompt)
\`\`\`

## 应用场景

- **代码生成**：检查代码是否有 bug
- **写作辅助**：改进文章质量
- **数学推理**：验证计算过程
- **事实核查**：减少幻觉问题`,
        keyPoints: [
          'Reflection 让智能体自我审视和改进',
          '生成-反思-修正的迭代循环',
          '从事实、逻辑、完整性等维度反思',
          '有效减少幻觉和错误',
        ],
      },
    ],
  },
  {
    id: 'ch5',
    title: '第五章 基于低代码平台的智能体搭建',
    description: '了解 Coze、Dify、n8n 等低代码智能体平台使用',
    icon: 'Blocks',
    lessons: [
      {
        id: 'ch5-l1',
        title: '5.1 Coze 平台',
        content: `# 5.1 Coze 平台

## 平台概述

Coze（扣子）是字节跳动推出的 AI 智能体开发平台，提供可视化的智能体构建体验。

## 核心功能

### 1. 智能体创建

- 选择基础模型（GPT-4、Claude 等）
- 设定人设和回复逻辑
- 配置开场白和引导问题

### 2. 插件系统

- 内置插件：搜索、天气、新闻等
- 自定义插件：通过 API 接入外部服务
- 插件市场：社区共享的插件

### 3. 工作流编排

- 可视化拖拽构建工作流
- 支持条件分支、循环、并行
- 变量传递和状态管理

### 4. 知识库

- 上传文档构建知识库
- 自动向量化和索引
- RAG 检索增强生成

## 快速上手

\`\`\`
1. 注册并登录 Coze 平台
2. 创建新智能体
3. 配置人设和提示词
4. 添加需要的插件
5. 测试并调试
6. 发布到 Bot Store 或嵌入应用
\`\`\``,
        keyPoints: [
          'Coze 提供可视化智能体构建体验',
          '插件系统扩展智能体能力',
          '工作流编排支持复杂逻辑',
          '知识库实现 RAG 检索增强',
        ],
      },
      {
        id: 'ch5-l2',
        title: '5.2 Dify 平台',
        content: `# 5.2 Dify 平台

## 平台特点

Dify 是一个开源的 LLM 应用开发平台，强调灵活性和可定制性。

## 核心优势

- **开源**：可私有部署，数据自主可控
- **灵活**：支持多种 LLM 后端
- **可扩展**：丰富的 API 和插件生态

## 应用类型

### 聊天应用

对话式 AI 应用，支持多轮对话和上下文管理。

### 文本生成应用

根据输入生成结构化文本，如报告、邮件、代码等。

### 工作流应用

复杂的多步骤任务自动化，支持条件判断和分支。

## 与 Coze 的对比

| 特性 | Coze | Dify |
|------|------|------|
| 开源 | 否 | 是 |
| 部署 | 云端 | 云端/私有 |
| 定制性 | 中 | 高 |
| 上手难度 | 低 | 中 |`,
        keyPoints: [
          'Dify 是开源的 LLM 应用开发平台',
          '支持私有部署，数据自主可控',
          '提供聊天、文本生成、工作流等应用类型',
        ],
      },
      {
        id: 'ch5-l3',
        title: '5.3 n8n 自动化平台',
        content: `# 5.3 n8n 自动化平台

## 平台定位

n8n 是一个可扩展的工作流自动化平台，支持 AI 节点集成。

## 核心特性

- **节点式工作流**：可视化编排自动化流程
- **AI 节点**：集成 OpenAI、Anthropic 等 LLM
- **丰富的集成**：500+ 应用和服务集成
- **自托管**：可部署在自己的服务器上

## 智能体应用场景

\`\`\`
触发器 → AI 处理 → 条件判断 → 执行动作
  │          │          │          │
定时/ webhook  LLM 调用   分支逻辑   发送邮件/
                                    更新数据库
\`\`\`

## 低代码平台的局限

- 复杂逻辑实现受限
- 性能优化空间有限
- 深度定制需要代码扩展

> 低代码平台适合快速原型验证，但构建生产级智能体系统仍需代码框架。`,
        keyPoints: [
          'n8n 是工作流自动化平台，支持 AI 节点',
          '500+ 应用集成，适合自动化场景',
          '低代码平台适合原型验证，生产级需代码框架',
        ],
      },
    ],
  },
  {
    id: 'ch6',
    title: '第六章 框架开发实践',
    description: 'AutoGen、AgentScope、LangGraph 等主流框架应用',
    icon: 'Framework',
    lessons: [
      {
        id: 'ch6-l1',
        title: '6.1 LangGraph 框架',
        content: `# 6.1 LangGraph 框架

## 框架概述

LangGraph 是 LangChain 团队推出的智能体框架，将智能体执行过程建模为状态图（State Graph）。

## 核心概念

### 状态图（State Graph）

\`\`\`
     ┌──────────┐
     │  初始状态  │
     └────┬─────
          ▼
     ┌──────────┐
     │  思考节点  │──────┐
     └────┬─────┘        │
          ▼              │
     ┌──────────┐        │
     │  行动节点  │        │
     └────┬─────┘        │
          ▼              │
     ┌──────────┐        │
     │  观察节点  │────────┘
     └────┬─────┘
          ▼
     ┌──────────┐
     │  结束状态  │
     └──────────┘
\`\`\`

### 关键特性

- **循环支持**：原生支持智能体循环
- **条件分支**：根据状态决定下一步
- **人工介入**：可在关键节点暂停等待人工确认
- **状态持久化**：支持保存和恢复执行状态

## 代码示例

\`\`\`python
from langgraph.graph import StateGraph, END

# 定义状态
class AgentState(TypedDict):
    messages: list
    next_action: str

# 创建图
graph = StateGraph(AgentState)

# 添加节点
graph.add_node("think", think_node)
graph.add_node("act", act_node)
graph.add_node("observe", observe_node)

# 添加边
graph.add_edge("think", "act")
graph.add_edge("act", "observe")
graph.add_conditional_edges("observe", should_continue, {
    "continue": "think",
    "end": END
})

# 编译
app = graph.compile()
\`\`\``,
        keyPoints: [
          'LangGraph 将智能体建模为状态图',
          '原生支持循环、条件分支、人工介入',
          '状态持久化支持保存和恢复',
        ],
      },
      {
        id: 'ch6-l2',
        title: '6.2 AutoGen 框架',
        content: `# 6.2 AutoGen 框架

## 框架概述

AutoGen 是 Microsoft 推出的多智能体对话框架，支持灵活的智能体间交互模式。

## 核心概念

### 智能体类型

- **AssistantAgent**：LLM 驱动的智能体
- **UserProxyAgent**：代表用户的代理
- **GroupChat**：多智能体群组对话

### 对话模式

\`\`\`
1. 两人对话：Assistant ↔ UserProxy
2. 群组对话：多个智能体轮流发言
3. 嵌套对话：群组中的子对话
\`\`\`

## 代码示例

\`\`\`python
from autogen import AssistantAgent, UserProxyAgent

# 创建智能体
assistant = AssistantAgent(
    name="assistant",
    llm_config={"model": "gpt-4"}
)

user_proxy = UserProxyAgent(
    name="user_proxy",
    human_input_mode="NEVER",
    code_execution_config={"work_dir": "coding"}
)

# 开始对话
user_proxy.initiate_chat(
    assistant,
    message="帮我写一个 Python 排序算法"
)
\`\`\`

## 适用场景

- 多角色协作任务
- 需要代码执行的场景
- 复杂问题分解与讨论`,
        keyPoints: [
          'AutoGen 支持灵活的多智能体对话',
          'AssistantAgent 和 UserProxyAgent 是核心角色',
          '支持两人对话、群组对话、嵌套对话',
        ],
      },
      {
        id: 'ch6-l3',
        title: '6.3 AgentScope 框架',
        content: `# 6.3 AgentScope 框架

## 框架概述

AgentScope 是阿里巴巴推出的多智能体应用框架，强调分布式和容错性。

## 核心特性

- **分布式架构**：支持多机部署
- **容错机制**：智能体失败时自动恢复
- **消息路由**：灵活的消息传递机制
- **服务管理**：智能体服务的生命周期管理

## 与 AutoGen 的对比

| 特性 | AutoGen | AgentScope |
|------|---------|------------|
| 开发者 | Microsoft | Alibaba |
| 重点 | 对话交互 | 分布式部署 |
| 容错 | 基础 | 强化 |
| 生态 | Python | Python/Java |

## 选择建议

- **原型开发**：AutoGen 更易上手
- **生产部署**：AgentScope 更稳健
- **复杂工作流**：LangGraph 更灵活`,
        keyPoints: [
          'AgentScope 强调分布式和容错性',
          '适合生产环境的多智能体部署',
          '不同框架各有侧重，按需求选择',
        ],
      },
    ],
  },
  {
    id: 'ch7',
    title: '第七章 构建你的 Agent 框架',
    description: '从 0 开始构建智能体框架',
    icon: 'Hammer',
    lessons: [
      {
        id: 'ch7-l1',
        title: '7.1 框架设计原则',
        content: `# 7.1 框架设计原则

## 核心设计目标

1. **模块化**：各组件独立可替换
2. **可扩展**：易于添加新功能
3. **易用性**：API 简洁直观
4. **可观测**：执行过程可追踪

## 架构分层

\`\`\`
┌─────────────────────────────────┐
│         应用层（Application）      │  用户接口
├─────────────────────────────────┤
│         智能体层（Agent）          │  核心逻辑
├─────────────────────────────────┤
│         工具层（Tools）            │  能力扩展
├─────────────────────────────────┤
│         模型层（LLM）              │  基础能力
└─────────────────────────────────┘
\`\`\`

## 关键组件

- **Agent**：智能体核心，管理循环逻辑
- **Memory**：记忆系统，存储和检索信息
- **Tool**：工具接口，统一调用规范
- **LLM Client**：模型调用封装
- **Prompt Template**：提示词管理`,
        keyPoints: [
          '模块化、可扩展、易用、可观测是设计原则',
          '应用层、智能体层、工具层、模型层四层架构',
          'Agent、Memory、Tool、LLM Client 是关键组件',
        ],
      },
      {
        id: 'ch7-l2',
        title: '7.2 实现核心循环',
        content: `# 7.2 实现核心循环

## Agent 基类

\`\`\`python
class BaseAgent:
    def __init__(self, llm, tools, memory):
        self.llm = llm
        self.tools = tools
        self.memory = memory

    def run(self, task, max_steps=10):
        for step in range(max_steps):
            # 1. 从记忆获取上下文
            context = self.memory.get_context()

            # 2. LLM 生成思考
            thought = self.llm.generate(
                self._build_prompt(task, context)
            )

            # 3. 解析行动
            action = self._parse_action(thought)

            # 4. 执行行动
            if action.type == "finish":
                return action.result

            observation = self.tools.execute(action)

            # 5. 更新记忆
            self.memory.add(step, thought, action, observation)

        raise Exception("达到最大步数限制")
\`\`\`

## 工具注册系统

\`\`\`python
class ToolRegistry:
    def __init__(self):
        self.tools = {}

    def register(self, name, func, description):
        self.tools[name] = {
            "func": func,
            "description": description
        }

    def execute(self, action):
        tool = self.tools[action.name]
        return tool["func"](**action.args)

    def get_descriptions(self):
        return "\\n".join([
            f"- {name}: {info['description']}"
            for name, info in self.tools.items()
        ])
\`\`\``,
        keyPoints: [
          'Agent 基类管理核心循环逻辑',
          '工具注册系统统一调用规范',
          '记忆系统在每轮循环中更新',
        ],
        exercise: {
          id: 'ch7-l2-ex',
          title: '实现工具注册系统',
          description: '实现一个简单的工具注册和执行系统。',
          initialCode: `class ToolRegistry:
    def __init__(self):
        self.tools = {}

    def register(self, name, func):
        # 请实现注册逻辑
        pass

    def execute(self, name, *args):
        # 请实现执行逻辑
        pass

# 测试
registry = ToolRegistry()
registry.register("add", lambda x, y: x + y)
result = registry.execute("add", 3, 5)
print(f"3 + 5 = {result}")`,
          expectedOutput: '3 + 5 = 8',
          hint: '使用字典存储工具，通过名称查找并执行',
          solution: `class ToolRegistry:
    def __init__(self):
        self.tools = {}

    def register(self, name, func):
        self.tools[name] = func

    def execute(self, name, *args):
        if name not in self.tools:
            raise ValueError(f"工具 '{name}' 未注册")
        return self.tools[name](*args)

registry = ToolRegistry()
registry.register("add", lambda x, y: x + y)
result = registry.execute("add", 3, 5)
print(f"3 + 5 = {result}")`,
        },
      },
      {
        id: 'ch7-l3',
        title: '7.3 记忆系统设计',
        content: `# 7.3 记忆系统设计

## 记忆类型

### 短期记忆（Working Memory）

当前对话的上下文，通常保存在消息历史中。

\`\`\`python
class WorkingMemory:
    def __init__(self, max_size=20):
        self.messages = []
        self.max_size = max_size

    def add(self, role, content):
        self.messages.append({"role": role, "content": content})
        if len(self.messages) > self.max_size:
            self.messages.pop(0)
\`\`\`

### 长期记忆（Long-term Memory）

持久化存储，支持跨会话检索。

\`\`\`python
class LongTermMemory:
    def __init__(self):
        self.store = []

    def save(self, key, value):
        self.store.append({"key": key, "value": value})

    def retrieve(self, query):
        # 简单的关键词匹配
        return [
            item for item in self.store
            if query.lower() in item["key"].lower()
        ]
\`\`\`

## 记忆管理策略

- **滑动窗口**：保留最近 N 条消息
- **摘要压缩**：将历史对话压缩为摘要
- **重要性筛选**：只保留关键信息
- **向量检索**：使用 embedding 进行语义搜索`,
        keyPoints: [
          '短期记忆保存当前对话上下文',
          '长期记忆支持跨会话持久化存储',
          '滑动窗口、摘要压缩、向量检索是常见策略',
        ],
      },
    ],
  },
  {
    id: 'ch8',
    title: '第八章 记忆与检索',
    description: '记忆系统，RAG，存储',
    icon: 'Database',
    lessons: [
      {
        id: 'ch8-l1',
        title: '8.1 记忆系统架构',
        content: `# 8.1 记忆系统架构

## 人类记忆的启发

智能体的记忆系统设计借鉴了人类认知科学：

| 人类记忆 | 智能体记忆 | 特点 |
|---------|-----------|------|
| 感觉记忆 | 输入缓冲 | 极短暂，毫秒级 |
| 工作记忆 | 上下文窗口 | 容量有限，当前任务 |
| 长期记忆 | 向量数据库 | 容量大，持久化 |

## 记忆系统组件

\`\`\`
┌─────────────────────────────────────┐
│              记忆管理器               │
├──────────┬──────────┬───────────────┤
│ 短期记忆  │ 工作记忆  │   长期记忆     │
│ (Buffer) │ (Context)│  (Vector DB)  │
└──────────┴─────────────────────────┘
         │            │
         ▼            ▼
    ┌─────────┐  ┌─────────┐
    │ 编码/压缩 │  │ 检索/召回 │
    └─────────  └─────────┘
\`\`\`

## 关键挑战

1. **容量限制**：上下文窗口有限，需要压缩策略
2. **检索效率**：长期记忆需要快速准确检索
3. **遗忘机制**：何时删除过时信息
4. **一致性**：避免记忆冲突和矛盾`,
        keyPoints: [
          '记忆系统借鉴人类认知科学设计',
          '短期、工作、长期三层记忆架构',
          '容量限制、检索效率、遗忘机制是关键挑战',
        ],
      },
      {
        id: 'ch8-l2',
        title: '8.2 RAG 检索增强生成',
        content: `# 8.2 RAG 检索增强生成

## 什么是 RAG

RAG（Retrieval-Augmented Generation）通过检索外部知识来增强 LLM 的生成能力，有效减少幻觉问题。

## RAG 流程

\`\`\`
用户查询 → 向量化 → 检索相关文档 → 拼接提示 → LLM 生成 → 回答
           ↓                        ↑
        Embedding              向量数据库
           ↓                        ↑
        文档切块 ← 文档加载 ← 知识源
\`\`\`

## 核心组件

### 1. 文档处理

\`\`\`python
from langchain.text_splitter import RecursiveCharacterTextSplitter

splitter = RecursiveCharacterTextSplitter(
    chunk_size=1000,
    chunk_overlap=200
)
chunks = splitter.split_text(document)
\`\`\`

### 2. 向量化

\`\`\`python
from openai import OpenAI

client = OpenAI()
response = client.embeddings.create(
    model="text-embedding-3-small",
    input=chunks
)
vectors = [item.embedding for item in response.data]
\`\`\`

### 3. 检索

\`\`\`python
def retrieve(query_vector, db, top_k=5):
    similarities = [
        cosine_similarity(query_vector, doc)
        for doc in db
    ]
    top_indices = sorted(
        range(len(similarities)),
        key=lambda i: similarities[i],
        reverse=True
    )[:top_k]
    return [db[i] for i in top_indices]
\`\`\`

## RAG 的优势

- 减少幻觉，基于事实生成
- 知识可更新，无需重新训练
- 可追溯来源，增强可信度`,
        keyPoints: [
          'RAG 通过检索外部知识增强 LLM 生成',
          '文档处理、向量化、检索是核心步骤',
          '减少幻觉、知识可更新、可追溯来源',
        ],
      },
      {
        id: 'ch8-l3',
        title: '8.3 向量数据库与存储',
        content: `# 8.3 向量数据库与存储

## 主流向量数据库

| 数据库 | 特点 | 适用场景 |
|--------|------|---------|
| ChromaDB | 轻量、易用 | 原型开发 |
| Pinecone | 云端、托管 | 生产环境 |
| Milvus | 高性能、分布式 | 大规模数据 |
| Weaviate | 图+向量 | 复杂关系 |
| Qdrant | Rust 实现、高性能 | 高并发 |

## ChromaDB 示例

\`\`\`python
import chromadb

client = chromadb.Client()
collection = client.create_collection("my_docs")

# 添加文档
collection.add(
    documents=["智能体是...", "RAG 技术..."],
    metadatas=[{"source": "ch1"}, {"source": "ch8"}],
    ids=["doc1", "doc2"]
)

# 检索
results = collection.query(
    query_texts=["什么是智能体"],
    n_results=2
)
\`\`\`

## 选择建议

- **快速原型**：ChromaDB
- **生产部署**：Pinecone / Milvus
- **已有基础设施**：PostgreSQL + pgvector`,
        keyPoints: [
          'ChromaDB、Pinecone、Milvus 是主流选择',
          '按场景选择：原型用 ChromaDB，生产用 Pinecone/Milvus',
          '向量数据库支持高效的相似度检索',
        ],
      },
    ],
  },
  {
    id: 'ch9',
    title: '第九章 上下文工程',
    description: '持续交互的"情境理解"',
    icon: 'Context',
    lessons: [
      {
        id: 'ch9-l1',
        title: '9.1 上下文管理策略',
        content: `# 9.1 上下文管理策略

## 上下文的重要性

LLM 的上下文窗口是其"工作记忆"，如何有效管理上下文直接影响智能体的表现。

## 上下文组成

\`\`\`
─────────────────────────────────────┐
│              上下文窗口               │
├─────────────────────────────────────┤
│  系统提示（System Prompt）            │  固定
│  工具描述（Tool Descriptions）        │  固定
│  对话历史（Conversation History）     │  动态
│  检索结果（Retrieved Context）        │  动态
│  用户输入（User Input）              │  当前
└─────────────────────────────────────┘
\`\`\`

## 管理策略

### 1. 滑动窗口

保留最近 N 轮对话，超出部分丢弃。

### 2. 摘要压缩

将早期对话压缩为摘要：

\`\`\`
原始：10 轮对话（约 5000 tokens）
压缩：摘要（约 500 tokens）+ 最近 3 轮
\`\`\`

### 3. 重要性筛选

根据相关性保留关键信息：

\`\`\`python
def filter_context(messages, query, top_k=5):
    scores = [
        relevance_score(msg, query)
        for msg in messages
    ]
    top_indices = top_k_indices(scores, top_k)
    return [messages[i] for i in top_indices]
\`\`\`

### 4. 分层上下文

\`\`\`
核心层（必须）：系统提示、当前任务
重要层（优先）：相关历史、关键事实
辅助层（可选）：背景知识、示例
\`\`\``,
        keyPoints: [
          '上下文窗口是 LLM 的工作记忆',
          '滑动窗口、摘要压缩、重要性筛选是常见策略',
          '分层上下文确保关键信息不丢失',
        ],
      },
      {
        id: 'ch9-l2',
        title: '9.2 长对话管理',
        content: `# 9.2 长对话管理

## 挑战

长对话面临的核心问题：
- 上下文窗口有限
- 早期信息容易丢失
- 话题可能多次切换

## 解决方案

### 对话摘要

定期生成对话摘要，压缩历史信息：

\`\`\`python
def summarize_conversation(messages):
    prompt = "请总结以下对话的关键信息：\\n" + format_messages(messages)
    return llm.generate(prompt)
\`\`\`

### 话题检测

识别话题切换，分段管理：

\`\`\`
对话开始 → [话题 A：天气查询] → [话题 B：景点推荐] → [话题 C：酒店预订]
              ↓                    ↓                    ↓
           摘要 A                摘要 B                摘要 C
\`\`\`

### 关键信息提取

从对话中提取并持久化关键信息：

\`\`\`python
def extract_key_info(messages):
    """提取用户偏好、约束条件等"""
    prompt = "从对话中提取关键信息：\\n" + format_messages(messages)
    return llm.generate(prompt)
\`\`\`

## 最佳实践

- 每 5-10 轮生成一次摘要
- 保留用户明确表达偏好
- 话题切换时保存上下文快照`,
        keyPoints: [
          '长对话需要摘要压缩和话题管理',
          '定期生成对话摘要节省上下文空间',
          '提取并持久化用户偏好等关键信息',
        ],
      },
    ],
  },
  {
    id: 'ch10',
    title: '第十章 智能体通信协议',
    description: 'MCP、A2A、ANP 等协议解析',
    icon: 'Network',
    lessons: [
      {
        id: 'ch10-l1',
        title: '10.1 MCP 协议',
        content: `# 10.1 MCP 协议

## 什么是 MCP

MCP（Model Context Protocol）是 Anthropic 提出的开放协议，允许 AI 模型以统一方式连接各种数据源和工具。

## 核心概念

### 架构

\`\`\`
┌──────────┐     MCP      ┌──────────┐
│   Host   │ ◄──────────► │  Server  │
│ (应用层)  │   Protocol   │ (工具层)  │
└──────────┘              └──────────┘
     │                          │
     ▼                          ▼
──────────┐              ┌──────────┐
│   LLM    │              │  Tools   │
│ (模型层)  │              │ (能力层)  │
└──────────┘              └──────────┘
\`\`\`

### 三大原语

1. **Tools**：模型可调用的函数
2. **Resources**：模型可访问的数据
3. **Prompts**：预定义的交互模板

## MCP 的优势

- **标准化**：统一的工具调用接口
- **可组合**：多个 Server 可组合使用
- **安全**：权限控制和沙箱执行
- **生态**：社区共享的 Server 生态`,
        keyPoints: [
          'MCP 是 Anthropic 提出的开放协议',
          'Tools、Resources、Prompts 是三大原语',
          '标准化接口、可组合、安全、生态丰富',
        ],
      },
      {
        id: 'ch10-l2',
        title: '10.2 A2A 与 ANP 协议',
        content: `# 10.2 A2A 与 ANP 协议

## A2A（Agent-to-Agent）

Google 提出的智能体间通信协议，专注于多智能体协作。

### 核心特性

- **智能体发现**：动态发现和注册智能体
- **能力协商**：智能体间协商任务分配
- **消息传递**：结构化的消息格式
- **状态同步**：共享执行状态

## ANP（Agent Network Protocol）

开放的多智能体网络协议，支持跨平台智能体协作。

### 与 MCP 的对比

| 特性 | MCP | A2A | ANP |
|------|-----|-----|-----|
| 提出者 | Anthropic | Google | 社区 |
| 重点 | 工具调用 | 智能体协作 | 网络协议 |
| 层级 | 模型-工具 | 智能体-智能体 | 网络层 |

## 协议选择

- **工具集成**：MCP
- **多智能体协作**：A2A
- **跨平台互联**：ANP`,
        keyPoints: [
          'A2A 专注智能体间通信与协作',
          'ANP 是跨平台的多智能体网络协议',
          'MCP、A2A、ANP 各有侧重，按场景选择',
        ],
      },
    ],
  },
  {
    id: 'ch11',
    title: '第十一章 Agentic-RL',
    description: '从 SFT 到 GRPO 的 LLM 训练实战',
    icon: 'Training',
    lessons: [
      {
        id: 'ch11-l1',
        title: '11.1 从 SFT 到 RLHF',
        content: `# 11.1 从 SFT 到 RLHF

## 训练范式演进

\`\`\`
预训练 → SFT → RLHF → DPO → GRPO
(基础能力) (指令遵循) (人类偏好) (直接优化) (群体强化)
\`\`\`

## SFT（监督微调）

使用高质量输入输出对进行微调：

\`\`\`python
# SFT 数据格式
{
    "messages": [
        {"role": "system", "content": "你是..."},
        {"role": "user", "content": "问题"},
        {"role": "assistant", "content": "回答"}
    ]
}
\`\`\`

## RLHF（基于人类反馈的强化学习）

1. **收集偏好数据**：人类对多个回答排序
2. **训练奖励模型**：学习人类偏好
3. **PPO 优化**：用奖励信号优化策略

### 挑战

- 奖励模型可能过度优化
- 人类标注成本高
- 训练过程不稳定`,
        keyPoints: [
          '训练范式：预训练→SFT→RLHF→DPO→GRPO',
          'SFT 使用高质量输入输出对微调',
          'RLHF 通过人类反馈优化模型',
        ],
      },
      {
        id: 'ch11-l2',
        title: '11.2 GRPO 训练实战',
        content: `# 11.2 GRPO 训练实战

## GRPO 简介

GRPO（Group Relative Policy Optimization）是 DeepSeek 提出的高效强化学习算法，无需奖励模型即可训练。

## 核心思想

\`\`\`
1. 对同一提示生成多个回答（群体）
2. 根据回答质量计算相对优势
3. 优化策略使高质量回答概率增加
\`\`\`

## 训练流程

\`\`\`python
# 伪代码
for batch in dataloader:
    # 生成多个回答
    responses = [generate(prompt) for _ in range(G)]

    # 计算奖励（无需奖励模型）
    rewards = [score(r) for r in responses]

    # 计算相对优势
    advantages = normalize(rewards)

    # 更新策略
    loss = -log_prob * advantages
    loss.backward()
\`\`\`

## 优势

- 无需训练奖励模型
- 样本效率高
- 训练稳定
- 适合代码、数学等可验证任务`,
        keyPoints: [
          'GRPO 无需奖励模型，直接优化策略',
          '对同一提示生成多个回答计算相对优势',
          '适合代码、数学等可验证任务',
        ],
      },
    ],
  },
  {
    id: 'ch12',
    title: '第十二章 智能体性能评估',
    description: '核心指标、基准测试与评估框架',
    icon: 'Chart',
    lessons: [
      {
        id: 'ch12-l1',
        title: '12.1 评估指标体系',
        content: `# 12.1 评估指标体系

## 核心指标

### 任务完成率

\`\`\`
完成率 = 成功完成任务数 / 总任务数 × 100%
\`\`\`

### 效率指标

- **步骤数**：完成任务所需的平均步骤
- **Token 消耗**：每次任务的 Token 使用量
- **响应时间**：从输入到输出的延迟

### 质量指标

- **准确性**：输出结果的正确程度
- **相关性**：回答与问题的相关程度
- **一致性**：多次运行的结果稳定性

## 评估维度

\`\`\`
┌─────────────────────────────────┐
│           评估维度               │
├──────────┬──────────┬───────────┤
│  功能正确  │  效率     │  安全性   │
│  任务完成  │  资源消耗  │  风险控制  │
──────────┴──────────┴───────────┤
│           用户体验               │
│  响应速度 / 交互自然 / 可解释    │
└─────────────────────────────────┘
\`\`\``,
        keyPoints: [
          '任务完成率、效率、质量是核心指标',
          '评估需覆盖功能、效率、安全、体验多维度',
          '步骤数和 Token 消耗反映效率',
        ],
      },
      {
        id: 'ch12-l2',
        title: '12.2 基准测试与框架',
        content: `# 12.2 基准测试与框架

## 主流基准测试

| 基准 | 测试内容 | 适用场景 |
|------|---------|---------|
| GAIA | 通用 AI 助手 | 综合任务 |
| SWE-bench | 软件工程 | 代码修复 |
| WebArena | Web 操作 | 浏览器任务 |
| AgentBench | 多环境 | 跨平台 |

## 评估框架

### LangSmith

LangChain 的评估平台，支持：
- 自动化测试
- 人工标注
- 性能追踪

### Braintrust

开源评估框架：
- 自定义评分函数
- A/B 测试
- 回归检测

## 评估最佳实践

1. **定义清晰的成功标准**
2. **覆盖边界情况**
3. **自动化 + 人工结合**
4. **持续监控生产表现**`,
        keyPoints: [
          'GAIA、SWE-bench、WebArena 是主流基准',
          'LangSmith 和 Braintrust 是常用评估框架',
          '自动化与人工评估结合最佳',
        ],
      },
    ],
  },
  {
    id: 'ch13',
    title: '第十三章 智能旅行助手',
    description: 'MCP 与多智能体协作的真实世界应用',
    icon: 'Plane',
    lessons: [
      {
        id: 'ch13-l1',
        title: '13.1 项目架构设计',
        content: `# 13.1 项目架构设计

## 项目目标

构建一个智能旅行助手，能够：
- 查询实时天气
- 推荐旅游景点
- 预订酒店和机票
- 规划完整行程

## 系统架构

\`\`\`
┌─────────────────────────────────────┐
│            用户界面                  │
└──────────────┬──────────────────────┘
               ▼
┌─────────────────────────────────────┐
│          协调智能体                  │
│     （任务分解与调度）                │
└──┬──────────┬──────────┬────────────┘
   ▼          ▼          ▼
──────┐ ┌──────┐ ──────┐
│天气  │ │景点  │ │预订  │
│智能体│ │智能体│ │智能体│
└──┬───┘ └──┬───┘ ──┬───┘
   ▼          ▼          ▼
┌──────┐ ┌──────┐ ┌──────┐
│天气  │ │搜索  │ │酒店  │
│API   │ │API   │ │API   │
└──────┘ └──────┘ └──────┘
\`\`\`

## 智能体分工

- **协调智能体**：理解用户意图，分解任务
- **天气智能体**：查询目的地天气
- **景点智能体**：根据天气推荐景点
- **预订智能体**：处理酒店和机票预订`,
        keyPoints: [
          '多智能体协作完成复杂旅行任务',
          '协调智能体负责任务分解与调度',
          '各专家智能体处理特定子任务',
        ],
      },
      {
        id: 'ch13-l2',
        title: '13.2 MCP 工具集成',
        content: `# 13.2 MCP 工具集成

## MCP Server 设计

\`\`\`python
# 天气 MCP Server
class WeatherServer:
    @tool
    def get_weather(self, city: str) -> str:
        """查询指定城市的实时天气"""
        url = f"https://wttr.in/{city}?format=j1"
        response = requests.get(url)
        data = response.json()
        # 解析并返回天气信息
        return format_weather(data)

    @tool
    def get_forecast(self, city: str, days: int) -> str:
        """获取未来几天的天气预报"""
        pass
\`\`\`

## 工具注册与发现

\`\`\`python
# 主应用注册 MCP Server
app = AgentApp()
app.register_server(WeatherServer())
app.register_server(AttractionServer())
app.register_server(BookingServer())

# 智能体自动发现可用工具
tools = app.get_available_tools()
\`\`\`

## 错误处理

- 工具调用超时重试
- API 限流处理
- 降级策略（备用数据源）`,
        keyPoints: [
          'MCP Server 封装工具能力',
          '工具注册与自动发现机制',
          '完善的错误处理和降级策略',
        ],
      },
    ],
  },
  {
    id: 'ch14',
    title: '第十四章 自动化深度研究智能体',
    description: 'DeepResearch Agent 复现与解析',
    icon: 'Search',
    lessons: [
      {
        id: 'ch14-l1',
        title: '14.1 DeepResearch 架构',
        content: `# 14.1 DeepResearch 架构

## 什么是 DeepResearch

DeepResearch 是一种能够自主进行深度信息检索和分析的智能体系统，模拟人类研究者的工作流程。

## 核心流程

\`\`\`
1. 理解研究问题
2. 制定检索策略
3. 多轮检索与筛选
4. 信息整合与分析
5. 生成研究报告
\`\`\`

## 关键组件

### 检索规划器

\`\`\`python
class ResearchPlanner:
    def plan(self, question):
        """制定检索策略"""
        sub_questions = self.decompose(question)
        search_queries = [
            self.to_query(q) for q in sub_questions
        ]
        return search_queries
\`\`\`

### 信息筛选器

\`\`\`python
class InformationFilter:
    def filter(self, results, query):
        """筛选相关信息"""
        relevant = []
        for result in results:
            if self.is_relevant(result, query):
                relevant.append(result)
        return relevant
\`\`\`

### 报告生成器

\`\`\`python
class ReportGenerator:
    def generate(self, findings):
        """整合发现，生成报告"""
        structured = self.organize(findings)
        return self.llm.generate_report(structured)
\`\`\``,
        keyPoints: [
          'DeepResearch 模拟人类研究者工作流程',
          '检索规划、信息筛选、报告生成是核心组件',
          '多轮检索与迭代优化提升质量',
        ],
      },
    ],
  },
  {
    id: 'ch15',
    title: '第十五章 构建赛博小镇',
    description: 'Agent 与游戏的结合，模拟社会动态',
    icon: 'Game',
    lessons: [
      {
        id: 'ch15-l1',
        title: '15.1 赛博小镇概念',
        content: `# 15.1 赛博小镇概念

## 项目背景

赛博小镇（Cyber Town）是一个多智能体模拟环境，每个居民都是一个 AI 智能体，拥有独立的性格、记忆和行为模式。

## 核心特性

- **自主行为**：智能体自主决定日常活动
- **社交互动**：智能体之间可以交流
- **记忆系统**：记住经历和关系
- **环境感知**：感知小镇环境变化

## 智能体设计

\`\`\`python
class TownResident:
    def __init__(self, name, personality):
        self.name = name
        self.personality = personality
        self.memory = []
        self.relationships = {}
        self.location = "home"

    def decide_action(self, environment):
        """根据性格、记忆、环境决定行动"""
        pass

    def interact(self, other_resident):
        """与其他居民互动"""
        pass
\`\`\`

## 应用场景

- 社会学研究
- 游戏 NPC
- 城市模拟
- 行为经济学实验`,
        keyPoints: [
          '赛博小镇是多智能体模拟环境',
          '每个居民有独立性格、记忆和行为',
          '可用于社会学研究和游戏 NPC',
        ],
      },
    ],
  },
  {
    id: 'ch16',
    title: '第十六章 毕业设计',
    description: '构建属于你的完整多智能体应用',
    icon: 'Graduation',
    lessons: [
      {
        id: 'ch16-l1',
        title: '16.1 毕业设计指南',
        content: `# 16.1 毕业设计指南

## 项目要求

构建一个完整的多智能体应用，展示所学的全部技能。

## 项目选题建议

### 1. 智能客服系统

- 意图识别智能体
- 知识库检索智能体
- 工单处理智能体
- 满意度评估智能体

### 2. 智能编程助手

- 代码理解智能体
- Bug 修复智能体
- 代码审查智能体
- 文档生成智能体

### 3. 智能研究助手

- 文献检索智能体
- 数据分析智能体
- 报告撰写智能体
- 引用管理智能体

## 评估标准

| 维度 | 权重 | 说明 |
|------|------|------|
| 功能完整性 | 30% | 核心功能是否实现 |
| 架构设计 | 25% | 多智能体协作是否合理 |
| 代码质量 | 20% | 代码规范、可维护性 |
| 创新性 | 15% | 独特的设计或功能 |
| 文档完善 | 10% | 使用说明、架构图 |

## 提交要求

1. 完整的项目代码
2. 系统架构文档
3. 运行演示视频
4. 项目总结报告`,
        keyPoints: [
          '毕业设计需展示全部所学技能',
          '功能完整性、架构设计、代码质量是核心评估维度',
          '智能客服、编程助手、研究助手是推荐选题',
        ],
      },
      {
        id: 'ch16-l2',
        title: '16.2 未来展望',
        content: `# 16.2 未来展望

## 智能体发展趋势

### 1. 更强的自主性

- 长期目标规划
- 自我改进能力
- 跨任务学习

### 2. 更好的协作

- 标准化通信协议
- 动态团队组建
- 人机深度融合

### 3. 更广泛的应用

- 科学研究自动化
- 企业流程智能化
- 个人生活助手

## 学习路径建议

\`\`\`
基础 → 进阶 → 专业
 │       │       │
 ▼       ▼       ▼
LLM   多智能体  领域应用
基础    框架    定制化
\`\`\`

## 社区资源

- **Datawhale**：开源学习社区
- **GitHub**：开源项目托管
- **ArXiv**：最新研究论文
- **Hugging Face**：模型和数据集

## 结语

> 智能体是一个飞速发展且极度依赖实践的领域。最好的学习方式就是动手实践。希望本教程能成为你探索智能体世界的起点，从一名大语言模型的"使用者"，蜕变为一名智能体系统的"构建者"。

感谢你完成整个教程的学习！🎉`,
        keyPoints: [
          '自主性、协作、应用是三大发展趋势',
          '基础→进阶→专业的学习路径',
          '动手实践是最好的学习方式',
        ],
      },
    ],
  },
];