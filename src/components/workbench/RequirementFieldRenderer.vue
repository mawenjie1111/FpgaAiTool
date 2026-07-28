<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { computed } from 'vue'

import type { BooleanFieldDefinition, FieldDefinition, NumberFieldDefinition, SelectFieldDefinition, TextFieldDefinition } from '../../types'
import { evaluateRuleConditions, resolveFieldPath } from '../../utils/field-definition'
import { useRequirementDraftStore } from '../../stores/requirement-draft'
import RequirementListField from './RequirementListField.vue'

const props = defineProps<{
  field: FieldDefinition
  pathPrefix?: string
}>()

const store = useRequirementDraftStore()
const { draft } = storeToRefs(store)

const fullPath = computed(() => resolveFieldPath(props.field.path, props.pathPrefix))
const visibleWhen = computed(() =>
  props.field.visibleWhen?.map((rule) => ({
    ...rule,
    path: resolveFieldPath(rule.path, props.pathPrefix),
  })),
)
const disabledWhen = computed(() =>
  props.field.disabledWhen?.map((rule) => ({
    ...rule,
    path: resolveFieldPath(rule.path, props.pathPrefix),
  })),
)
const visible = computed(() =>
  evaluateRuleConditions(draft.value as Record<string, unknown>, visibleWhen.value),
)
const disabled = computed(
  () =>
    props.field.readonly ||
    !evaluateRuleConditions(draft.value as Record<string, unknown>, disabledWhen.value),
)

const textValue = computed({
  get: () => {
    const value = store.getFieldValue(fullPath.value)
    return typeof value === 'string' ? value : ''
  },
  set: (value: string) => {
    store.setFieldValue(fullPath.value, value)
  },
})

const numberValue = computed({
  get: () => {
    const value = store.getFieldValue(fullPath.value)
    return typeof value === 'number' ? value : undefined
  },
  set: (value: number | null) => {
    store.setFieldValue(fullPath.value, value ?? undefined)
  },
})

const booleanValue = computed({
  get: () => {
    const value = store.getFieldValue(fullPath.value)
    return typeof value === 'boolean' ? value : false
  },
  set: (value: boolean) => {
    store.setFieldValue(fullPath.value, value)
  },
})

const selectValue = computed({
  get: () => {
    const value = store.getFieldValue(fullPath.value)
    return typeof value === 'string' ? value : undefined
  },
  set: (value: string | undefined) => {
    store.setFieldValue(fullPath.value, value)
  },
})

function isTextField(field: FieldDefinition): field is TextFieldDefinition {
  return field.kind === 'text'
}

function isNumberField(field: FieldDefinition): field is NumberFieldDefinition {
  return field.kind === 'number'
}

function isBooleanField(field: FieldDefinition): field is BooleanFieldDefinition {
  return field.kind === 'boolean'
}

function isSelectField(field: FieldDefinition): field is SelectFieldDefinition {
  return field.kind === 'select'
}
</script>

<template>
  <RequirementListField
    v-if="field.kind === 'list'"
    :field="field"
    :path-prefix="pathPrefix"
  />

  <el-form-item v-else-if="visible" :label="field.label" :required="field.required" class="workbench-form-item">
    <template #default>
      <el-input
        v-if="isTextField(field)"
        v-model="textValue"
        :autosize="field.multiline ? { minRows: field.rows ?? 3, maxRows: (field.rows ?? 3) + 3 } : undefined"
        :disabled="disabled"
        :placeholder="field.placeholder"
        :type="field.multiline ? 'textarea' : 'text'"
      />

      <el-input-number
        v-else-if="isNumberField(field)"
        v-model="numberValue"
        :disabled="disabled"
        :max="field.max"
        :min="field.min"
        :placeholder="field.placeholder"
        :step="field.step ?? 1"
      />

      <div v-else-if="isBooleanField(field)" class="field-inline">
        <el-switch v-model="booleanValue" :disabled="disabled" />
      </div>

      <el-select
        v-else-if="isSelectField(field)"
        v-model="selectValue"
        :clearable="field.clearable ?? true"
        :disabled="disabled"
        :placeholder="field.placeholder ?? `请选择${field.label}`"
      >
        <el-option
          v-for="option in field.options"
          :key="`${field.id}-${option.value}`"
          :label="option.label"
          :value="option.value"
        />
      </el-select>

      <p v-if="field.description" class="workbench-form-item__description">{{ field.description }}</p>
    </template>
  </el-form-item>
</template>
