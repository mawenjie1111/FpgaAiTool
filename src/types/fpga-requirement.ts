export type RequirementSchemaVersion = 'v1'

export type RequirementDocumentStatus = 'draft' | 'review' | 'approved'

export type TargetHdl = 'Verilog' | 'SystemVerilog' | 'VHDL'

export type FpgaVendor = 'Xilinx' | 'Intel' | 'Lattice' | 'Generic'

export type ClockEdge = 'rising' | 'falling'

export type SignalActiveLevel = 'high' | 'low'

export type ResetStyle = 'synchronous' | 'asynchronous' | 'sync_reset_async_release'

export type SignalDirection = 'input' | 'output' | 'inout'

export type PortDirection = SignalDirection

export type SignalDataType = 'wire' | 'logic' | 'reg'

export type PortSignalType = SignalDataType

export type SignalProtocolRole =
  | 'clock'
  | 'reset'
  | 'data'
  | 'control'
  | 'status'
  | 'handshake'

export type PortProtocolRole = SignalProtocolRole

export type ParameterKind = 'integer' | 'logic' | 'bit' | 'string'

export type OptimizationGoal = 'performance' | 'area' | 'power' | 'balanced'

export type VerificationPriority = 'high' | 'medium' | 'low'

export type AssertionSeverity = 'warning' | 'error' | 'fatal'

export type NamingStyle = 'snake_case' | 'camelCase' | 'PascalCase' | 'upper_snake_case'

export type CommentStyle = 'brief-en' | 'brief-zh' | 'detailed'

export type OutputDocumentFormat = 'markdown'

export type IsoTimestampString = string

export interface FPGARequirementSpec {
  meta: FPGARequirementMeta
  basic: FPGARequirementBasic
  platform: FPGARequirementPlatform
  interfaces: FPGARequirementInterfaces
  parameters: FPGARequirementParameters
  behavior: FPGARequirementBehavior
  performance: FPGARequirementPerformance
  verification: FPGARequirementVerification
  ipUsage: FPGARequirementIpUsage
  generation: FPGARequirementGeneration
}

export interface FPGARequirementMeta {
  schemaVersion: RequirementSchemaVersion
  documentTitle: string
  author?: string
  status: RequirementDocumentStatus
  createdAt?: IsoTimestampString
  updatedAt?: IsoTimestampString
}

export interface FPGARequirementBasic {
  moduleName: string
  title?: string
  summary: string
  description?: string
  targetHdl: TargetHdl
  version?: string
}

export interface FPGARequirementPlatform {
  vendor: FpgaVendor
  family?: string
  device: string
  toolchain?: string
  targetFrequencyMHz: number
  clockSource?: string
}

export interface FPGARequirementInterfaces {
  clocking: FPGARequirementClocking
  reset: FPGARequirementReset
  signals: InterfaceSignalSpec[]
}

export interface FPGARequirementClocking {
  primaryClock: PrimaryClockSpec
  referenceClock?: ReferenceClockSpec
}

export interface PrimaryClockSpec {
  name: string
  frequencyMHz: number
  edge?: ClockEdge
  logicConstraint?: string
}

export interface ReferenceClockSpec {
  name?: string
  frequencyMHz?: number
  description?: string
}

export interface FPGARequirementReset {
  name: string
  activeLevel: SignalActiveLevel
  style: ResetStyle
  description?: string
}

export interface InterfaceSignalSpec {
  name: string
  direction: SignalDirection
  widthExpression: string
  isGated?: boolean
  gatedActiveLevel?: SignalActiveLevel
  gatedDescription?: string
  dataType?: SignalDataType
  protocolRole?: SignalProtocolRole
  protocolName?: string
  signed?: boolean
  description: string
  timingNote?: string
}

export type PortSpec = InterfaceSignalSpec

export interface FPGARequirementParameters {
  items?: ParameterSpec[]
}

export interface ParameterSpec {
  name: string
  type: ParameterKind
  defaultValue: string
  range?: string
  description: string
}

export interface FPGARequirementBehavior {
  overview: string
  stateMachineSummary?: string
  dataflow?: string
  startupBehavior?: string
  errorHandling?: string
  cornerCases?: CornerCaseSpec[]
}

export interface CornerCaseSpec {
  title: string
  condition: string
  expectedBehavior: string
}

export interface FPGARequirementPerformance {
  latencyCycles?: string
  throughput?: string
  pipelineStrategy?: string
  optimizationGoal?: OptimizationGoal
  resourceHints?: string
}

export interface FPGARequirementVerification {
  testbenchRequired: boolean
  scenarios?: VerificationScenarioSpec[]
  assertions?: AssertionSpec[]
  coverageNotes?: string
}

export interface VerificationScenarioSpec {
  title: string
  stimulus: string
  expectedResult: string
  priority?: VerificationPriority
}

export interface AssertionSpec {
  title: string
  description: string
  severity?: AssertionSeverity
}

export interface FPGARequirementIpUsage {
  enabled: boolean
  items?: IpUsageSpec[]
}

export interface IpUsageSpec {
  name: string
  purpose: string
}

export interface FPGARequirementGeneration {
  namingStyle?: NamingStyle
  commentStyle?: CommentStyle
  splitModules?: boolean
  generateTestbench: boolean
  generateConstraintTemplate?: boolean
  outputDocumentFormat: OutputDocumentFormat
  templateProfile?: string
}

export interface FPGARequirementDraft {
  meta?: FPGARequirementMetaDraft
  basic?: FPGARequirementBasicDraft
  platform?: FPGARequirementPlatformDraft
  interfaces?: FPGARequirementInterfacesDraft
  parameters?: FPGARequirementParametersDraft
  behavior?: FPGARequirementBehaviorDraft
  performance?: FPGARequirementPerformanceDraft
  verification?: FPGARequirementVerificationDraft
  ipUsage?: FPGARequirementIpUsageDraft
  generation?: FPGARequirementGenerationDraft
}

export interface FPGARequirementMetaDraft {
  schemaVersion?: RequirementSchemaVersion
  documentTitle?: string
  author?: string
  status?: RequirementDocumentStatus
  createdAt?: IsoTimestampString
  updatedAt?: IsoTimestampString
}

export interface FPGARequirementBasicDraft {
  moduleName?: string
  title?: string
  summary?: string
  description?: string
  targetHdl?: TargetHdl
  version?: string
}

export interface FPGARequirementPlatformDraft {
  vendor?: FpgaVendor
  family?: string
  device?: string
  toolchain?: string
  targetFrequencyMHz?: number
  clockSource?: string
}

export interface FPGARequirementInterfacesDraft {
  clocking?: FPGARequirementClockingDraft
  reset?: FPGARequirementResetDraft
  signals?: InterfaceSignalDraft[]
  gatedSignal?: GatedSignalDraft
  ports?: PortDraft[]
}

export interface FPGARequirementClockingDraft {
  primaryClock?: PrimaryClockDraft
  referenceClock?: ReferenceClockDraft
}

export interface PrimaryClockDraft {
  name?: string
  frequencyMHz?: number
  edge?: ClockEdge
  logicConstraint?: string
}

export interface ReferenceClockDraft {
  name?: string
  frequencyMHz?: number
  description?: string
}

export interface FPGARequirementResetDraft {
  name?: string
  activeLevel?: SignalActiveLevel
  style?: ResetStyle
  description?: string
}

export interface InterfaceSignalDraft {
  name?: string
  direction?: SignalDirection
  widthExpression?: string
  isGated?: boolean
  gatedActiveLevel?: SignalActiveLevel
  gatedDescription?: string
  dataType?: SignalDataType
  protocolRole?: SignalProtocolRole
  protocolName?: string
  signed?: boolean
  description?: string
  timingNote?: string
}

export type PortDraft = InterfaceSignalDraft

export interface GatedSignalDraft {
  name?: string
  activeLevel?: SignalActiveLevel
  purpose?: string
}

export interface FPGARequirementParametersDraft {
  items?: ParameterDraft[]
}

export interface ParameterDraft {
  name?: string
  type?: ParameterKind
  defaultValue?: string
  range?: string
  description?: string
}

export interface FPGARequirementBehaviorDraft {
  overview?: string
  stateMachineSummary?: string
  dataflow?: string
  startupBehavior?: string
  errorHandling?: string
  cornerCases?: CornerCaseDraft[]
}

export interface CornerCaseDraft {
  title?: string
  condition?: string
  expectedBehavior?: string
}

export interface FPGARequirementPerformanceDraft {
  latencyCycles?: string
  throughput?: string
  pipelineStrategy?: string
  optimizationGoal?: OptimizationGoal
  resourceHints?: string
}

export interface FPGARequirementVerificationDraft {
  testbenchRequired?: boolean
  scenarios?: VerificationScenarioDraft[]
  assertions?: AssertionDraft[]
  coverageNotes?: string
}

export interface VerificationScenarioDraft {
  title?: string
  stimulus?: string
  expectedResult?: string
  priority?: VerificationPriority
}

export interface AssertionDraft {
  title?: string
  description?: string
  severity?: AssertionSeverity
}

export interface FPGARequirementIpUsageDraft {
  enabled?: boolean
  items?: IpUsageDraft[]
}

export interface IpUsageDraft {
  name?: string
  purpose?: string
}

export interface FPGARequirementGenerationDraft {
  namingStyle?: NamingStyle
  commentStyle?: CommentStyle
  splitModules?: boolean
  generateTestbench?: boolean
  generateConstraintTemplate?: boolean
  outputDocumentFormat?: OutputDocumentFormat
  templateProfile?: string
}
