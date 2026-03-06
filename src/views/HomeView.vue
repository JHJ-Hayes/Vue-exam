<template>
  <div class="w-full">
    <h1 class="mb-4 text-2xl font-bold text-gray-800">首頁</h1>
    <AppCard>
      <p class="text-gray-600">
        歡迎，{{ authStore.interviewerName ?? '使用者' }}。請從上方導覽列前往「帳號列表」管理帳號。
      </p>
    </AppCard>
  </div>
</template>

<script setup lang="ts">
import AppCard from '@/components/AppCard.vue'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
</script>
