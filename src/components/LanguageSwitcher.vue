<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { locale } = useI18n()

const switchLang = (lang: string) => {
  locale.value = lang
  localStorage.setItem('locale', lang)
}
</script>

<template>
  <div style="display: flex; background: #1f1f1f; border-radius: 9999px; padding: 4px; width: fit-content;">
    <button
      @click="switchLang('ru')"
      :style="{ 
        background: locale === 'ru' ? '#3b82f6' : 'transparent',
        color: locale === 'ru' ? 'white' : '#aaa'
      }"
      style="padding: 8px 20px; border-radius: 9999px; font-weight: 600; transition: all 0.2s;"
    >
      RU
    </button>
    
    <button
      @click="switchLang('en')"
      :style="{ 
        background: locale === 'en' ? '#3b82f6' : 'transparent',
        color: locale === 'en' ? 'white' : '#aaa'
      }"
      style="padding: 8px 20px; border-radius: 9999px; font-weight: 600; transition: all 0.2s;"
    >
      ENG
    </button>
  </div>
</template>