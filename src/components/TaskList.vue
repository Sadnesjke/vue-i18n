<script setup lang="ts">
import TaskItem from './TaskItem.vue'

defineProps<{
  tasks: Array<{ id: number; text: string; done: boolean }>
}>()

const emit = defineEmits<{
  (e: 'toggle', id: number): void
  (e: 'delete', id: number): void
}>()
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 12px;">
    <TaskItem
      v-for="task in tasks"
      :key="task.id"
      :task="task"
      @toggle="emit('toggle', $event)"
      @delete="emit('delete', $event)"
    />
  </div>
</template>