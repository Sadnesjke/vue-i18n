<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import TaskForm from './components/TaskForm.vue'
import TaskList from './components/TaskList.vue'
import LanguageSwitcher from './components/LanguageSwitcher.vue'

const { t } = useI18n()

const tasks = ref<Array<{ id: number; text: string; done: boolean }>>([])

onMounted(() => {
  const saved = localStorage.getItem('tasks')
  if (saved) tasks.value = JSON.parse(saved)
})

const addTask = (text: string) => {
  if (!text.trim()) return
  tasks.value.push({
    id: Date.now(),
    text: text.trim(),
    done: false
  })
  localStorage.setItem('tasks', JSON.stringify(tasks.value))
}

const toggleTask = (id: number) => {
  const task = tasks.value.find(t => t.id === id)
  if (task) {
    task.done = !task.done
    localStorage.setItem('tasks', JSON.stringify(tasks.value))
  }
}

const deleteTask = (id: number) => {
  tasks.value = tasks.value.filter(t => t.id !== id)
  localStorage.setItem('tasks', JSON.stringify(tasks.value))
}

const totalTasks = computed(() => tasks.value.length)
</script>

<template>
  <div style="min-height: 100vh; background: #0a0a0a; color: white; padding: 40px 20px; font-family: system-ui, sans-serif;">
    <div style="max-width: 700px; margin: 0 auto;">
      
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px;">
        <h1 style="font-size: 2.8rem; font-weight: bold;">{{ t('app.title') }}</h1>
        <LanguageSwitcher />
      </div>

      <TaskForm @add-task="addTask" />

      <div style="margin: 15px 0 25px; color: #888; font-size: 1.1rem;">
        {{ t('app.tasksCount', { count: totalTasks }) }}
      </div>

      <TaskList 
        :tasks="tasks" 
        @toggle="toggleTask"
        @delete="deleteTask"
      />

      <div v-if="tasks.length === 0" 
           style="text-align: center; padding: 100px 20px; color: #555; font-size: 1.3rem;">
        {{ t('app.noTasks') }}
      </div>

    </div>
  </div>
</template>