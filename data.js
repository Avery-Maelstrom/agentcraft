const TUTORIAL_DATA = {
  totalLessons: 5,
  parts: [{
    title: "第一部分：智能体与语言模型基础",
    chapters: [{
      id: "ch1",
      title: "第一章 初识智能体",
      lessons: [
        {
          id: "ch1-1",
          title: "1.1 什么是智能体？",
          content: "# 1.1 什么是智能体？\n\n在人工智能浪潮席卷全球的今天，**智能体（Agent）** 已成为驱动技术变革的核心概念。\n\n## 定义\n\n智能体被定义为任何能够通过**传感器**感知其所处**环境**，并**自主**地通过**执行器**采取**行动**以达成特定目标的实体。\n\n## 四个基本要素\n\n| 要素 | 说明 | 示例 |\n|------|------|------|\n| 环境 | 智能体所处的外部世界 | 道路交通、金融市场 |\n| 传感器 | 感知环境状态 | 摄像头、麦克风、API |\n| 执行器 | 对环境施加影响 | 机械臂、代码执行 |\n| 自主性 | 独立决策能力 | 基于感知进行判断 |\n\n> 智能体并非被动响应外部刺激，它能够基于感知和内部状态进行独立决策。\n\n## 交互循环\n\n```\n感知 → 思考 → 行动 → 观察 → 感知...\n```\n\n这个从感知到行动的闭环，构成了所有智能体行为的基础。",
          keyPoints: ["智能体通过传感器感知环境，通过执行器采取行动", "自主性是智能体的核心特征", "感知-思考-行动-观察构成闭环"],
          exercise: {
            title: "定义你的第一个智能体类",
            desc: "创建一个基础的 Agent 类，包含名称和描述属性，并实现一个简单的方法来展示智能体的基本信息。",
            hint: "在 __init__ 中使用 self.name 和 self.description 保存参数",
            solution: "class Agent:\n    def __init__(self, name, description):\n        self.name = name\n        self.description = description\n\n    def introduce(self):\n        print(f'你好！我是\"{self.name}\"智能体。')\n        print(f'我的功能是：{self.description}')\n\nagent = Agent(\"研究助手\", \"帮助用户搜索信息的智能体\")\nagent.introduce()",
            starterCode: "# 请完成 Agent 类的定义\nclass Agent:\n    def __init__(self, name, description):\n        # 在这里初始化属性\n        pass\n\n    def introduce(self):\n        # 在这里实现介绍方法\n        pass\n\nagent = Agent(\"研究助手\", \"帮助用户搜索信息的智能体\")\nagent.introduce()",
            expectedOutput: "你好！我是\"研究助手\"智能体。\n我的功能是：帮助用户搜索信息的智能体"
          }
        },
        {
          id: "ch1-2",
          title: "1.1.1 传统视角下的智能体",
          content: "# 1.1.1 传统视角下的智能体\n\n在 LLM 热潮之前，人工智能先驱们已对智能体进行了数十年探索。\n\n## 演进路线\n\n### 1. 反射智能体\n\n决策核心由\"条件-动作\"规则构成：\n\n```\nif 室温 > 设定值:\n    启动制冷系统\n```\n\n- 完全依赖当前感知输入\n- 不具备记忆或预测能力\n\n### 2. 基于模型的反射智能体\n\n引入**世界模型**，追踪无法直接感知的方面。\n\n> 自动驾驶汽车在隧道中，即便摄像头暂时无法感知前方车辆，内部模型依然维持判断。\n\n### 3. 基于目标的智能体\n\n主动选择能够导向特定未来状态的行动。\n- 经典例子：GPS 导航系统\n- 通过 A* 算法规划最优路径\n\n### 4. 基于效用的智能体\n\n为每个世界状态赋予效用值，最大化期望效用。\n\n### 5. 学习型智能体\n\n通过**强化学习**与环境互动自主学习。\n\n> AlphaGo Zero 通过强化学习发现了超越人类知识的有效策略。",
          keyPoints: ["传统智能体经历了从简单反射到自主学习的演进", "世界模型让智能体拥有初级记忆", "学习型智能体通过强化学习自我改进"],
          exercise: {
            title: "实现简单反射智能体",
            desc: "实现一个恒温器智能体，根据当前温度和目标温度决定加热或制冷。",
            hint: "使用 if-else 判断当前温度与目标温度的关系",
            solution: "class ThermostatAgent:\n    def __init__(self, target_temp):\n        self.target_temp = target_temp\n\n    def decide(self, current_temp):\n        if current_temp > self.target_temp:\n            print('启动制冷系统')\n        elif current_temp < self.target_temp:\n            print('启动加热系统')\n        else:\n            print('保持当前状态')\n\nagent = ThermostatAgent(25)\nagent.decide(28)\nagent.decide(22)\nagent.decide(25)",
            starterCode: "# 实现恒温器智能体\nclass ThermostatAgent:\n    def __init__(self, target_temp):\n        self.target_temp = target_temp\n\n    def decide(self, current_temp):\n        # 在这里实现决策逻辑\n        pass\n\nagent = ThermostatAgent(25)\nagent.decide(28)\nagent.decide(22)",
            expectedOutput: "启动制冷系统\n启动加热系统"
          }
        },
        {
          id: "ch1-3",
          title: "1.1.2 大语言模型驱动的新范式",
          content: "# 1.1.2 大语言模型驱动的新范式\n\n以 GPT 为代表的大语言模型，正在显著改变智能体的构建方法。\n\n## 核心对比\n\n| 维度 | 传统智能体 | LLM 智能体 |\n|------|-----------|------------|\n| 核心引擎 | 规则/模型/效用函数 | 大语言模型 |\n| 知识来源 | 工程师显式编程 | 海量数据预训练 |\n| 交互方式 | 结构化输入/输出 | 自然语言 |\n| 能力边界 | 确定且有边界 | 灵活通用 |\n\n## LLM 智能体的核心能力\n\n### 1. 规划与推理\n\n将高层级目标分解为逻辑子任务：\n```\n[确认偏好] → [查询信息] → [制定方案] → [执行预订]\n```\n\n### 2. 工具使用\n\n识别信息缺口，主动调用外部工具：\n- 调用天气 API 获取实时天气\n- 基于\"预报有雨\"推荐室内活动\n\n### 3. 动态修正\n\n将用户反馈视为新约束，调整后续行动。\n\n> 我们正从开发专用工具转向构建能自主解决问题的系统。",
          keyPoints: ["LLM 智能体通过预训练获得隐式世界模型", "核心能力：规划推理、工具使用、动态修正", "从'命令-执行'演变为'目标-委托'"],
          exercise: {
            title: "模拟 LLM 智能体的规划过程",
            desc: "实现一个简单的任务分解函数，将用户的高层级目标分解为可执行的子任务列表。",
            hint: "使用列表存储子任务，根据关键词匹配分解逻辑",
            solution: "def decompose_task(user_goal):\n    subtasks = []\n    if '天气' in user_goal:\n        subtasks.append('查询目的地天气信息')\n    if '景点' in user_goal:\n        subtasks.append('搜索适合的旅游景点')\n    if '酒店' in user_goal:\n        subtasks.append('查找并预订酒店')\n    subtasks.append('整合信息生成最终方案')\n    return subtasks\n\ngoal = '帮我规划北京旅游，查天气，推荐景点'\ntasks = decompose_task(goal)\nfor i, task in enumerate(tasks, 1):\n    print(f'{i}. {task}')",
            starterCode: "# 实现任务分解函数\ndef decompose_task(user_goal):\n    subtasks = []\n    # 在这里实现分解逻辑\n    return subtasks\n\ngoal = '帮我规划北京旅游，查天气，推荐景点'\ntasks = decompose_task(goal)\nfor i, task in enumerate(tasks, 1):\n    print(f'{i}. {task}')",
            expectedOutput: "1. 查询目的地天气信息\n2. 搜索适合的旅游景点\n3. 整合信息生成最终方案"
          }
        },
        {
          id: "ch1-4",
          title: "1.2 智能体的构成与运行原理",
          content: "# 1.2 智能体的构成与运行原理\n\n## PEAS 模型\n\n使用 **PEAS 模型** 精确描述任务环境：\n\n| 组件 | 含义 | 旅行助手示例 |\n|------|------|-------------|\n| **P**erformance | 性能度量 | 用户满意度、任务完成度 |\n| **E**nvironment | 环境 | 互联网、API、用户 |\n| **A**ctuators | 执行器 | API 调用、信息展示 |\n| **S**ensors | 传感器 | 用户输入、API 返回 |\n\n## 智能体循环（Agent Loop）\n\n```\n感知 → 思考 → 行动 → 观察 → 感知...\n\n思考阶段细分为：\n  - 规划（Planning）：制定行动计划\n  - 工具选择：选择合适工具\n```\n\n## 交互协议\n\n智能体输出格式：\n```\nThought: [思考过程和下一步计划]\nAction: [具体行动]\n\nAction 格式：\n  1. 调用工具：function_name(arg=\"value\")\n  2. 结束任务：Finish[最终答案]\n```",
          keyPoints: ["PEAS 模型定义任务环境", "Agent Loop 是核心运行机制", "Thought-Action-Observation 是标准交互协议"],
          exercise: {
            title: "实现 PEAS 模型分析",
            desc: "为\"智能客服\"智能体定义 PEAS 描述，并判断环境特性。",
            hint: "从性能、环境、执行器、传感器四个维度分析",
            solution: "class PEASAnalysis:\n    def __init__(self, name):\n        self.name = name\n        self.peas = {}\n\n    def define(self, p, e, a, s):\n        self.peas = {'P': p, 'E': e, 'A': a, 'S': s}\n\n    def show(self):\n        print(f'智能体：{self.name}')\n        for key, desc in [('P','性能'),('E','环境'),('A','执行器'),('S','传感器')]:\n            print(f'{key}: {self.peas.get(key)}')\n\nagent = PEASAnalysis('智能客服')\nagent.define('问题解决率', '客服系统', '回复消息', '用户消息')\nagent.show()",
            starterCode: "# 实现 PEAS 分析类\nclass PEASAnalysis:\n    def __init__(self, name):\n        self.name = name\n        self.peas = {}\n\n    def define(self, p, e, a, s):\n        pass\n\n    def show(self):\n        pass\n\nagent = PEASAnalysis('智能客服')\nagent.define('问题解决率', '客服系统', '回复消息', '用户消息')\nagent.show()",
            expectedOutput: "智能体：智能客服\nP: 问题解决率\nE: 客服系统\nA: 回复消息\nS: 用户消息"
          }
        },
        {
          id: "ch1-5",
          title: "1.3 动手体验：实现第一个智能体",
          content: "# 1.3 动手体验：5 分钟实现第一个智能体\n\n## 指令模板（Prompt Engineering）\n\n驱动 LLM 的关键在于**提示工程**：\n\n```\nAGENT_SYSTEM_PROMPT = \"\"\"\n你是一个智能旅行助手。\n\n# 可用工具:\n- get_weather(city): 查询天气\n- get_attraction(city, weather): 推荐景点\n\n# 输出格式:\nThought: [思考过程]\nAction: [具体行动]\n\"\"\"\n```\n\n## 执行行动循环\n\n```\nfor i in range(5):\n    # 1. 构建 Prompt\n    full_prompt = 历史对话\n\n    # 2. 调用 LLM\n    llm_output = llm.generate(full_prompt)\n\n    # 3. 解析并执行 Action\n    observation = execute_tool(action)\n\n    # 4. 记录观察结果\n```\n\n## 运行案例\n\n```\n循环 1:\n  Thought: 需要获取北京天气\n  Action: get_weather(\"北京\")\n  Observation: 北京天气:Sunny，26°C\n\n循环 2:\n  Thought: 天气晴朗，推荐户外景点\n  Action: get_attraction(\"北京\", \"Sunny\")\n  Observation: 推荐颐和园、长城\n\n循环 3:\n  Thought: 已收集足够信息\n  Action: Finish[推荐去颐和园或长城]\n```",
          keyPoints: ["提示工程是驱动 LLM 智能体的关键", "Thought-Action-Observation 循环是核心架构", "工具注册 + 提示模板 = 智能体框架精髓"],
          exercise: {
            title: "实现智能体主循环",
            desc: "实现一个简化的智能体循环，模拟 Thought-Action-Observation 的执行流程。",
            hint: "使用 for 循环和最大迭代次数控制",
            solution: "class SimpleAgent:\n    def __init__(self):\n        self.tools = {\n            'get_weather': lambda c: f'{c}天气晴朗，26°C',\n            'get_attraction': lambda c: f'{c}推荐：故宫、颐和园'\n        }\n\n    def run(self, user_input):\n        print(f'用户：{user_input}')\n        for step in range(3):\n            print(f'\\n--- 步骤 {step+1} ---')\n            if step == 0:\n                print('Thought: 需要查询天气')\n                print('Action: get_weather(\"北京\")')\n                print('Observation:', self.tools['get_weather']('北京'))\n            elif step == 1:\n                print('Thought: 根据天气推荐景点')\n                print('Action: get_attraction(\"北京\")')\n                print('Observation:', self.tools['get_attraction']('北京'))\n            else:\n                print('Thought: 已收集足够信息')\n                print('Action: Finish')\n                print('\\n任务完成！推荐去故宫或颐和园。')\n\nagent = SimpleAgent()\nagent.run('帮我查询北京天气并推荐景点')",
            starterCode: "# 实现简化的智能体循环\nclass SimpleAgent:\n    def __init__(self):\n        self.tools = {}\n\n    def run(self, user_input):\n        # 在这里实现主循环\n        pass\n\nagent = SimpleAgent()\nagent.run('帮我查询北京天气并推荐景点')",
            expectedOutput: "用户：帮我查询北京天气并推荐景点\n\n--- 步骤 1 ---\nThought: 需要查询天气\nObservation: 北京天气晴朗，26°C\n\n--- 步骤 2 ---\nThought: 根据天气推荐景点\nObservation: 北京推荐：故宫、颐和园\n\n--- 步骤 3 ---\nThought: 已收集足够信息\nAction: Finish\n任务完成！"
          }
        }
      ]
    }]
  }]
};
