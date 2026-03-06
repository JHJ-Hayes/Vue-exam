import { reactive, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import type { LoginFormFields } from '@/types'

// 登入表單的邏輯 畫面上是 email+密碼 送出去用 email 當 interviewerName 帶在 header
export function useLoginForm() {
  const authStore = useAuthStore()
  const router = useRouter()
  const route = useRoute()

  const form = reactive<LoginFormFields>({
    email: '',
    password: '',
    rememberMe: false
  })
  const loading = ref(false)
  const error = ref('')

  async function submit() {
    error.value = ''
    const email = form.email?.trim()
    if (!email) {
      error.value = '請輸入電子郵件'
      return
    }
    if (!form.password?.trim()) {
      error.value = '請輸入密碼'
      return
    }
    loading.value = true
    try {
      authStore.login({ email })
      const redirect = (route.query.redirect as string) || '/'
      await router.push(redirect)
    } catch (e: unknown) {
      error.value = (e as Error).message ?? '登入失敗'
      throw e
    } finally {
      loading.value = false
    }
  }

  return { form, loading, error, submit }
}
