# FPGARequirementSpec v1 字段清单草案

## 1. 文档定位

`FPGARequirementSpec` 用于承接网页端采集到的模块需求，并将其归一化为可读、可校验、可继续驱动后续文档或代码生成的标准结构。

V1 范围建议先限制为：

- 单个 RTL 模块的需求规格
- 单主时钟域场景
- 常规输入输出接口与参数化模块
- 支持需求文档生成与预览
- 为后续 HDL 模板生成保留扩展位

V1 暂不强行覆盖：

- 多模块系统级拓扑描述
- 复杂 CDC 设计约束建模
- 完整时序约束自动生成
- 任意厂商专有 IP 细粒度配置

## 2. 建模原则

- 页面表单不直接等于最终规格模型
- 用户编辑过程应保留 `Draft`，生成文档时再归一化为 `FPGARequirementSpec`
- `FPGARequirementSpec` 应尽量不携带 UI 组件细节
- 复杂列表结构优先显式建模，如 `ports[]`、`parameters[]`、`scenarios[]`
- 先保证文档结构稳定，再让页面字段配置去适配它

## 3. 顶层结构

```text
FPGARequirementSpec
├── meta
├── basic
├── platform
├── interfaces
├── parameters
├── behavior
├── performance
├── verification
└── generation
```

## 4. V1 最小必填字段

这些字段建议作为第一版“能够成功生成需求文档”的最小必填集。

| 字段路径 | 中文名称 | 说明 |
| --- | --- | --- |
| `basic.moduleName` | 模块名 | 唯一标识模块，后续会影响文档标题和代码命名 |
| `basic.title` | 模块标题 | 面向文档阅读者的标题 |
| `basic.summary` | 模块摘要 | 用 1-3 句话说明该模块做什么 |
| `basic.targetHdl` | 目标 HDL | 例如 Verilog / SystemVerilog / VHDL |
| `platform.vendor` | FPGA 厂商 | 例如 Xilinx、Intel |
| `platform.device` | 器件型号 | 用于限定目标平台背景 |
| `platform.targetFrequencyMHz` | 目标频率 | 第一版重要性能约束 |
| `interfaces.clocking.primaryClock.name` | 主时钟名 | 例如 `clk` |
| `interfaces.reset.name` | 复位信号名 | 例如 `rst_n` |
| `interfaces.reset.style` | 复位方式 | 同步 / 异步 |
| `interfaces.ports` | 端口列表 | 至少一个有效端口定义 |
| `behavior.overview` | 行为概述 | 描述模块核心工作方式 |
| `verification.testbenchRequired` | 是否需要 testbench | 决定后续验证产物期望 |
| `generation.generateTestbench` | 是否生成 testbench 模板 | 与验证需求联动 |

## 5. 顶层字段清单

### 5.1 `meta`

> 文档级元数据，部分字段更适合系统自动填充。

| 字段路径 | 中文名称 | 类型 | 必填 | 表单控件建议 | 示例值 | 说明 |
| --- | --- | --- | --- | --- | --- | --- |
| `meta.schemaVersion` | 规格版本 | `string` | 是 | 只读文本 | `v1` | 当前规格模型版本，建议系统写入 |
| `meta.documentTitle` | 文档标题 | `string` | 是 | 文本输入 | `UART Receiver Requirement Spec` | 可自动由模块标题推导，也可允许手动覆盖 |
| `meta.author` | 文档作者 | `string` | 否 | 文本输入 | `Alice` | 文档撰写人 |
| `meta.status` | 文档状态 | `enum` | 是 | 下拉选择 | `draft` | 建议枚举：`draft` / `review` / `approved` |
| `meta.createdAt` | 创建时间 | `datetime` | 否 | 只读文本 | `2026-07-07T11:20:00+08:00` | 建议系统自动生成 |
| `meta.updatedAt` | 更新时间 | `datetime` | 否 | 只读文本 | `2026-07-07T14:35:00+08:00` | 建议系统自动更新 |

### 5.2 `basic`

> 模块本身的身份信息与功能概述。

| 字段路径 | 中文名称 | 类型 | 必填 | 表单控件建议 | 示例值 | 说明 |
| --- | --- | --- | --- | --- | --- | --- |
| `basic.moduleName` | 模块名 | `string` | 是 | 文本输入 | `uart_rx` | 面向代码与文档的统一标识，建议使用英文标识符 |
| `basic.title` | 模块标题 | `string` | 是 | 文本输入 | `UART Receiver` | 面向阅读者的标题 |
| `basic.summary` | 模块摘要 | `string` | 是 | 多行文本 | `接收串口输入并输出 8 位并行数据。` | 用于文档摘要区 |
| `basic.description` | 详细说明 | `string` | 否 | 多行文本 | `模块完成起始位检测、数据采样、停止位校验。` | 比摘要更完整的功能描述 |
| `basic.targetHdl` | 目标 HDL | `enum` | 是 | 下拉选择 | `Verilog` | 建议枚举：`Verilog` / `SystemVerilog` / `VHDL` |
| `basic.version` | 模块版本 | `string` | 否 | 文本输入 | `0.1.0` | 模块层面的版本号 |

### 5.3 `platform`

> 目标器件、工程环境与频率背景。

| 字段路径 | 中文名称 | 类型 | 必填 | 表单控件建议 | 示例值 | 说明 |
| --- | --- | --- | --- | --- | --- | --- |
| `platform.vendor` | FPGA 厂商 | `enum` | 是 | 下拉选择 | `Xilinx` | 建议枚举：`Xilinx` / `Intel` / `Lattice` / `Generic` |
| `platform.family` | 器件系列 | `string` | 否 | 文本输入或下拉 | `Artix-7` | 有助于补充上下文，但第一版可选 |
| `platform.device` | 器件型号 | `string` | 是 | 文本输入 | `XC7A35T-1CPG236C` | 目标器件型号 |
| `platform.toolchain` | 开发工具 | `string` | 否 | 文本输入 | `Vivado 2023.2` | 工具链环境说明 |
| `platform.targetFrequencyMHz` | 目标频率 MHz | `number` | 是 | 数字输入 | `100` | 第一版关键性能背景字段 |
| `platform.clockSource` | 时钟来源说明 | `string` | 否 | 文本输入 | `board_clk_100m` | 用于说明板级时钟或上游来源 |

### 5.4 `interfaces`

> 主时钟、复位与端口定义。

| 字段路径 | 中文名称 | 类型 | 必填 | 表单控件建议 | 示例值 | 说明 |
| --- | --- | --- | --- | --- | --- | --- |
| `interfaces.clocking.primaryClock.name` | 主时钟名称 | `string` | 是 | 文本输入 | `clk` | 第一版默认单主时钟 |
| `interfaces.clocking.primaryClock.frequencyMHz` | 主时钟频率 MHz | `number` | 是 | 数字输入 | `100` | 可与平台目标频率做一致性校验 |
| `interfaces.clocking.primaryClock.edge` | 触发边沿 | `enum` | 否 | 下拉选择 | `rising` | 建议枚举：`rising` / `falling` |
| `interfaces.reset.name` | 复位名称 | `string` | 是 | 文本输入 | `rst_n` | 统一复位信号名称 |
| `interfaces.reset.activeLevel` | 复位有效电平 | `enum` | 是 | 下拉选择 | `low` | 建议枚举：`high` / `low` |
| `interfaces.reset.style` | 复位方式 | `enum` | 是 | 下拉选择 | `asynchronous` | 建议枚举：`synchronous` / `asynchronous` |
| `interfaces.reset.description` | 复位说明 | `string` | 否 | 多行文本 | `低有效异步复位，释放后进入空闲态。` | 用于文档描述 |
| `interfaces.ports` | 端口列表 | `array<PortSpec>` | 是 | 动态表格 | 见下文 | 模块所有输入输出端口 |

### 5.5 `parameters`

> 参数化定义，支持位宽、深度、模式等配置项。

| 字段路径 | 中文名称 | 类型 | 必填 | 表单控件建议 | 示例值 | 说明 |
| --- | --- | --- | --- | --- | --- | --- |
| `parameters.items` | 参数列表 | `array<ParameterSpec>` | 否 | 动态表格 | 见下文 | 无参数模块可为空数组 |

### 5.6 `behavior`

> 模块如何工作，而不是代码如何实现。

| 字段路径 | 中文名称 | 类型 | 必填 | 表单控件建议 | 示例值 | 说明 |
| --- | --- | --- | --- | --- | --- | --- |
| `behavior.overview` | 行为概述 | `string` | 是 | 多行文本 | `模块在检测到起始位后按设定波特率采样串行输入。` | 核心行为描述 |
| `behavior.stateMachineSummary` | 状态机说明 | `string` | 否 | 多行文本 | `空闲、起始位检测、数据采样、停止位校验。` | 若模块是状态机驱动，建议填写 |
| `behavior.dataflow` | 数据流说明 | `string` | 否 | 多行文本 | `串行输入转换为 8 位并行输出，并伴随有效标志。` | 有助于文档化 |
| `behavior.startupBehavior` | 上电/启动行为 | `string` | 否 | 多行文本 | `复位后清空内部计数器并等待起始位。` | 上电默认状态 |
| `behavior.errorHandling` | 异常处理说明 | `string` | 否 | 多行文本 | `停止位错误时丢弃当前帧并拉高错误标志。` | 第一版先保留文本化 |
| `behavior.cornerCases` | 边界场景列表 | `array<CornerCaseSpec>` | 否 | 动态表格 | 见下文 | 记录特殊输入或极端条件 |

### 5.7 `performance`

> 性能目标、流水线倾向和资源优先级。

| 字段路径 | 中文名称 | 类型 | 必填 | 表单控件建议 | 示例值 | 说明 |
| --- | --- | --- | --- | --- | --- | --- |
| `performance.latencyCycles` | 延迟周期 | `string` | 否 | 文本输入 | `1-2 cycles` | 第一版先允许范围或文本表达 |
| `performance.throughput` | 吞吐说明 | `string` | 否 | 文本输入 | `1 byte / frame` | 用自然语言或简单表达式描述 |
| `performance.pipelineStrategy` | 流水线策略 | `string` | 否 | 多行文本或下拉 | `无需额外流水线` | 文本化更灵活 |
| `performance.optimizationGoal` | 优化目标 | `enum` | 否 | 下拉选择 | `balanced` | 建议枚举：`performance` / `area` / `power` / `balanced` |
| `performance.resourceHints` | 资源约束提示 | `string` | 否 | 多行文本 | `避免使用 DSP，优先使用 LUT/FF。` | 作为后续生成偏好依据 |

### 5.8 `verification`

> 验证目标和关键测试场景。

| 字段路径 | 中文名称 | 类型 | 必填 | 表单控件建议 | 示例值 | 说明 |
| --- | --- | --- | --- | --- | --- | --- |
| `verification.testbenchRequired` | 需要 testbench | `boolean` | 是 | 开关 | `true` | 影响后续生成策略 |
| `verification.scenarios` | 验证场景列表 | `array<VerificationScenarioSpec>` | 条件必填 | 动态表格 | 见下文 | 当需要 testbench 时建议至少有一个场景 |
| `verification.assertions` | 断言建议列表 | `array<AssertionSpec>` | 否 | 动态表格 | 见下文 | 第一版可选 |
| `verification.coverageNotes` | 覆盖率说明 | `string` | 否 | 多行文本 | `覆盖正常帧、停止位错误、复位打断。` | 用于增强验证描述 |

### 5.9 `generation`

> 生成行为偏好，决定文档和后续模板输出风格。

| 字段路径 | 中文名称 | 类型 | 必填 | 表单控件建议 | 示例值 | 说明 |
| --- | --- | --- | --- | --- | --- | --- |
| `generation.namingStyle` | 命名风格 | `enum` | 否 | 下拉选择 | `snake_case` | 建议统一模块/信号命名倾向 |
| `generation.commentStyle` | 注释风格 | `enum` | 否 | 下拉选择 | `brief-en` | 可选 `brief-en` / `brief-zh` / `detailed` |
| `generation.splitModules` | 是否拆分子模块 | `boolean` | 否 | 开关 | `false` | 仅表达偏好，不保证一定拆分 |
| `generation.generateTestbench` | 生成 testbench 模板 | `boolean` | 是 | 开关 | `true` | 与验证需求联动 |
| `generation.generateConstraintTemplate` | 生成约束模板 | `boolean` | 否 | 开关 | `false` | 后续可驱动 XDC/SDC 模板 |
| `generation.outputDocumentFormat` | 文档输出格式 | `enum` | 是 | 下拉选择 | `markdown` | V1 建议先支持 `markdown` |
| `generation.templateProfile` | 模板档位 | `string` | 否 | 下拉选择或文本 | `generic-rtl-v1` | 用于未来扩展不同模板风格 |

## 6. 子模型字段清单

### 6.1 `PortSpec`

| 字段路径 | 中文名称 | 类型 | 必填 | 表单控件建议 | 示例值 | 说明 |
| --- | --- | --- | --- | --- | --- | --- |
| `name` | 端口名 | `string` | 是 | 文本输入 | `rx_data` | 信号标识符 |
| `direction` | 方向 | `enum` | 是 | 下拉选择 | `output` | 建议枚举：`input` / `output` / `inout` |
| `widthExpression` | 位宽表达式 | `string` | 是 | 文本输入 | `7:0` | 第一版建议保留字符串表达能力 |
| `dataType` | 数据类型 | `enum` | 否 | 下拉选择 | `logic` | 可选 `wire` / `logic` / `reg` 等 |
| `protocolRole` | 协议角色 | `enum` | 否 | 下拉选择 | `data` | 可选 `clock` / `reset` / `data` / `control` / `status` / `handshake` |
| `protocolName` | 协议名称 | `string` | 否 | 文本输入 | `AXI-Stream` | 若属于标准协议可填写 |
| `signed` | 是否有符号 | `boolean` | 否 | 开关 | `false` | 仅对数值端口有意义 |
| `description` | 端口说明 | `string` | 是 | 多行文本 | `接收完成后的 8 位并行输出。` | 文档核心描述 |
| `timingNote` | 时序备注 | `string` | 否 | 多行文本 | `在 `data_valid` 拉高时有效。` | 可写采样或有效窗口说明 |

### 6.2 `ParameterSpec`

| 字段路径 | 中文名称 | 类型 | 必填 | 表单控件建议 | 示例值 | 说明 |
| --- | --- | --- | --- | --- | --- | --- |
| `name` | 参数名 | `string` | 是 | 文本输入 | `DATA_WIDTH` | 参数标识符 |
| `type` | 参数类型 | `enum` | 是 | 下拉选择 | `integer` | 如 `integer` / `logic` / `bit` / `string` |
| `defaultValue` | 默认值 | `string` | 是 | 文本输入 | `8` | 第一版允许字符串承载表达式 |
| `range` | 取值范围 | `string` | 否 | 文本输入 | `1..64` | 文本表达即可 |
| `description` | 参数说明 | `string` | 是 | 多行文本 | `定义输出并行位宽。` | 文档说明文字 |

### 6.3 `CornerCaseSpec`

| 字段路径 | 中文名称 | 类型 | 必填 | 表单控件建议 | 示例值 | 说明 |
| --- | --- | --- | --- | --- | --- | --- |
| `title` | 场景标题 | `string` | 是 | 文本输入 | `停止位错误` | 边界场景名称 |
| `condition` | 触发条件 | `string` | 是 | 多行文本 | `停止位采样为 0。` | 描述何时发生 |
| `expectedBehavior` | 预期行为 | `string` | 是 | 多行文本 | `丢弃当前帧并拉高错误标志。` | 描述系统应该如何响应 |

### 6.4 `VerificationScenarioSpec`

| 字段路径 | 中文名称 | 类型 | 必填 | 表单控件建议 | 示例值 | 说明 |
| --- | --- | --- | --- | --- | --- | --- |
| `title` | 测试场景名 | `string` | 是 | 文本输入 | `正常接收一帧数据` | 验证场景标题 |
| `stimulus` | 激励条件 | `string` | 是 | 多行文本 | `输入合法起始位、8 位数据和停止位。` | 输入或前置条件 |
| `expectedResult` | 预期结果 | `string` | 是 | 多行文本 | `输出并行数据，并拉高 `data_valid`。` | 期望观察到的结果 |
| `priority` | 优先级 | `enum` | 否 | 下拉选择 | `high` | 建议枚举：`high` / `medium` / `low` |

### 6.5 `AssertionSpec`

| 字段路径 | 中文名称 | 类型 | 必填 | 表单控件建议 | 示例值 | 说明 |
| --- | --- | --- | --- | --- | --- | --- |
| `title` | 断言标题 | `string` | 是 | 文本输入 | `data_valid 单周期拉高` | 断言名称 |
| `description` | 断言说明 | `string` | 是 | 多行文本 | `当接收完成时，`data_valid` 仅维持一个时钟周期。` | 文本化断言要求 |
| `severity` | 严重级别 | `enum` | 否 | 下拉选择 | `error` | 建议枚举：`warning` / `error` / `fatal` |

## 7. 页面分组建议

为了减少第一版页面复杂度，建议不要为每个顶层字段单独做页面，而是按工作流分组：

| 页面分组 | 包含章节 | 说明 |
| --- | --- | --- |
| 基本信息 | `meta`、`basic`、`platform` | 文档身份与工程背景 |
| 接口与参数 | `interfaces`、`parameters` | 最接近 RTL 结构的一组 |
| 行为与性能 | `behavior`、`performance` | 功能逻辑与性能目标 |
| 验证与生成 | `verification`、`generation` | 验证要求与产物偏好 |
| 文档预览 | 由完整 `FPGARequirementSpec` 生成 | 只读输出页 |

## 8. 首批校验规则建议

这些规则不是字段本身，但建议在设计 `Draft -> FPGARequirementSpec` 时一并考虑：

1. `basic.moduleName` 必须符合 HDL 标识符风格，且不能为空。
2. `interfaces.ports` 中端口名不可重复。
3. `parameters.items` 中参数名不可重复。
4. `interfaces.clocking.primaryClock.frequencyMHz` 与 `platform.targetFrequencyMHz` 若差异过大，应提示确认。
5. 当 `verification.testbenchRequired = true` 时，`verification.scenarios` 至少应有一个条目。
6. 当 `generation.generateTestbench = true` 且没有验证场景时，应提示信息不完整。
7. 当存在 `protocolName` 时，相关端口最好至少包含一条 `description` 或 `timingNote`。

## 9. 下一步建议

如果这份字段清单方向正确，下一步建议按这个顺序继续：

1. 先把这些字段转换成 TypeScript 类型定义
2. 再补一份 `FieldDefinition` 字段配置模型
3. 再做 `Draft` 状态模型
4. 最后实现“表单填写 -> 文档预览”的最小闭环
