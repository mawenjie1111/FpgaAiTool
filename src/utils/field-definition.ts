import type {
  FieldDefinition,
  ListFieldDefinition,
  RuleCondition,
} from '../types'

import { getValueAtPath } from './requirement-draft'

export function resolveFieldPath(fieldPath: string, pathPrefix?: string): string {
  return pathPrefix ? `${pathPrefix}.${fieldPath}` : fieldPath
}

export function evaluateRuleConditions(
  source: Record<string, unknown>,
  rules: RuleCondition[] | undefined,
): boolean {
  if (!rules || rules.length === 0) {
    return true
  }

  return rules.every((rule) => {
    const currentValue = getValueAtPath(source, rule.path)

    switch (rule.operator) {
      case 'equals':
        return currentValue === rule.value
      case 'notEquals':
        return currentValue !== rule.value
      case 'isTruthy':
        return Boolean(currentValue)
      case 'isFalsy':
        return !currentValue
      default:
        return true
    }
  })
}

function createDefaultValue(field: FieldDefinition): unknown {
  switch (field.kind) {
    case 'text':
      return ''
    case 'number':
      return undefined
    case 'boolean':
      return false
    case 'select':
      return field.options.length === 1 ? field.options[0].value : undefined
    case 'list':
      return []
    default:
      return undefined
  }
}

export function createListItemDraft(field: ListFieldDefinition): Record<string, unknown> {
  return field.fields.reduce<Record<string, unknown>>((draft, childField) => {
    draft[childField.path] = createDefaultValue(childField)
    return draft
  }, {})
}
