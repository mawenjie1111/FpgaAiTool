export type FormDefinitionTarget = 'FPGARequirementDraft'

export type GroupLayout = 'single-column' | 'two-column' | 'table'

export type RuleOperator = 'equals' | 'notEquals' | 'isTruthy' | 'isFalsy'

export type FieldKind = 'text' | 'number' | 'boolean' | 'select' | 'list'

export type ScalarRuleValue = string | number | boolean

export interface RuleCondition {
  path: string
  operator: RuleOperator
  value?: ScalarRuleValue
}

export interface FieldOption {
  label: string
  value: string
  description?: string
}

export interface FormDefinition {
  id: string
  title: string
  version: string
  target: FormDefinitionTarget
  sections: SectionDefinition[]
}

export interface SectionDefinition {
  id: string
  title: string
  description?: string
  bind?: string
  groups: GroupDefinition[]
}

export interface GroupDefinition {
  id: string
  title: string
  description?: string
  layout?: GroupLayout
  fields: FieldDefinition[]
}

export interface FieldBase {
  id: string
  kind: FieldKind
  label: string
  path: string
  description?: string
  placeholder?: string
  required?: boolean
  readonly?: boolean
  visibleWhen?: RuleCondition[]
  disabledWhen?: RuleCondition[]
}

export interface TextFieldDefinition extends FieldBase {
  kind: 'text'
  multiline?: boolean
  rows?: number
}

export interface NumberFieldDefinition extends FieldBase {
  kind: 'number'
  min?: number
  max?: number
  step?: number
  unit?: string
}

export interface BooleanFieldDefinition extends FieldBase {
  kind: 'boolean'
}

export interface SelectFieldDefinition extends FieldBase {
  kind: 'select'
  options: FieldOption[]
  clearable?: boolean
}

export interface ListFieldDefinition extends FieldBase {
  kind: 'list'
  itemLabel: string
  addButtonText?: string
  minItems?: number
  maxItems?: number
  fields: FieldDefinition[]
}

export type FieldDefinition =
  | TextFieldDefinition
  | NumberFieldDefinition
  | BooleanFieldDefinition
  | SelectFieldDefinition
  | ListFieldDefinition
