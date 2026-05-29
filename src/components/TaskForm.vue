<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const newTask = ref('')

const emit = defineEmits<{ (e: 'add-task', text: string): void }>()

const add = () => {
  if (newTask.value.trim()) {
    emit('add-task', newTask.value)
    newTask.value = ''
  }
}
</script>

<template>
  <form @submit.prevent="add" style="display: flex; gap: 12px; margin-bottom: 20px;">
    <input
      v-model="newTask"
      :placeholder="t('task.placeholder')"
      style="flex: 1; padding: 18px; font-size: 1.1rem; background: #1f1f1f; border: 2px solid #333; border-radius: 12px; color: white; outline: none;"
    >
    <button
      type="submit"
      style="padding: 0 32px; background: linear-gradient(to right, #3b82f6, #8b5cf6); color: white; border: none; border-radius: 12px; font-weight: 600; cursor: pointer;"
    >
      {{ t('app.addTask') }}
    </button>
  </form>
</template>