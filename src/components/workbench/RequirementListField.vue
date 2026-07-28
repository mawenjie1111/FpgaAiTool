<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { computed } from 'vue'

import type { ListFieldDefinition } from '../../types'
import { createListItemDraft, evaluateRuleConditions, resolveFieldPath } from '../../utils/field-definition'
import { useRequirementDraftStore } from '../../stores/requirement-draft'
import RequirementFieldRenderer from './RequirementFieldRenderer.vue'

const props = defineProps<{
  field: ListFieldDefinition
  pathPrefix?: string
}>()

const store = useRequirementDraftStore()
const { draft } = storeToRefs(store)

const listPath = computed(() => resolveFieldPath(props.field.path, props.pathPrefix))
const visible = computed(() =>
  evaluateRuleConditions(draft.value as Record<string, unknown>, props.field.visibleWhen),
)
const disabled = computed(
  () =>
    props.field.readonly ||
    !evaluateRuleConditions(draft.value as Record<string, unknown>, props.field.disabledWhen),
)
const items = computed(() => store.getListItems(listPath.value))

function handleAddItem() {
  store.addListItem(listPath.value, createListItemDraft(props.field))
}

function handleRemoveItem(index: number) {
  store.removeListItem(listPath.value, index)
}
</script>

<template>
  <div v-if="visible" class="list-field">
    <div class="list-field__header">
      <div>
        <h4>{{ field.label }}</h4>
        <p v-if="field.description">{{ field.description }}</p>
      </div>

      <el-button :disabled="disabled" type="primary" plain @click="handleAddItem">
        {{ field.addButtonText ?? `新增${field.itemLabel}` }}
      </el-button>
    </div>

    <div class="list-field__items">
      <el-empty v-if="items.length === 0" description="暂无条目" />

      <el-card v-for="(item, index) in items" :key="`${listPath}-${index}`" class="list-field__item" shadow="never">
        <template #header>
          <div class="list-field__item-header">
            <span>{{ field.itemLabel }} {{ index + 1 }}</span>
            <el-button :disabled="disabled" type="danger" link @click="handleRemoveItem(index)">删除</el-button>
          </div>
        </template>

        <div class="field-grid field-grid--nested">
          <RequirementFieldRenderer
            v-for="childField in field.fields"
            :key="`${field.id}-${index}-${childField.id}`"
            :field="childField"
            :path-prefix="`${listPath}.${index}`"
          />
        </div>
      </el-card>
    </div>
  </div>
</template>
