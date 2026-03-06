import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { LoginRequest } from '@/types'

const INTERVIEWER_NAME_KEY = 'interviewerName'

export const useAuthStore = defineStore('auth', () => {
  const interviewerName = ref<string | null>(localStorage.getItem(INTERVIEWER_NAME_KEY))

  const isAuthenticated = computed(() => !!interviewerName.value?.trim())

  // 登入時把身份存起來 給 header 用 可以傳 interviewerName 或登入表單的 email
  function login(payload: LoginRequest | { email: string }) {
    const name = ('interviewerName' in payload ? payload.interviewerName : payload.email)?.trim() ?? ''
    if (!name) return
    interviewerName.value = name
    localStorage.setItem(INTERVIEWER_NAME_KEY, name)
  }

  function logout() {
    interviewerName.value = null
    localStorage.removeItem(INTERVIEWER_NAME_KEY)
  }

  return {
    interviewerName,
    isAuthenticated,
    login,
    logout
  }
})
