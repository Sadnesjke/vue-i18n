<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

defineProps<{
  task: { id: number; text: string; done: boolean }
}>()

const emit = defineEmits<{
  (e: 'toggle', id: number): void
  (e: 'delete', id: number): void
}>()
</script>

<template>
  <div style="background: #1f1f1f; border: 1px solid #333; border-radius: 12px; padding: 18px; display: flex; align-items: center; gap: 15px;">
    <input
      type="checkbox"
      :checked="task.done"
      @change="emit('toggle', task.id)"
      style="width: 24px; height: 24px; accent-color: #3b82f6;"
    >
    <span :style="{ textDecoration: task.done ? 'line-through' : 'none', color: task.done ? '#666' : 'white' }" 
          style="flex: 1; font-size: 1.1rem;">
      {{ task.text }}
    </span>
    <button
      @click="emit('delete', task.id)"
      style="color: #ef4444; background: none; border: none; font-size: 1rem; cursor: pointer; padding: 8px;"
    >
      {{ t('task.delete') }}
    </button>
  </div>
</template>