<template>
  <div class="flex min-h-[80vh] w-full items-center justify-center px-4">
    <div class="w-full max-w-md">
      <h1 class="mb-1 text-2xl font-bold text-gray-900">歡迎回來</h1>
      <p class="mb-8 text-gray-500">請登入您的帳號以繼續</p>

      <form @submit.prevent="handleSubmit" class="space-y-5">
        <FormInput
          v-model="form.email"
          label="電子郵件"
          type="email"
          placeholder="請輸入電子郵件"
          required
        />
        <FormInput
          v-model="form.password"
          type="password"
          label="密碼"
          placeholder="請輸入密碼"
          required
        />

        <div class="flex items-center justify-between text-sm">
          <label class="flex cursor-pointer items-center gap-2 text-gray-600">
            <input
              v-model="form.rememberMe"
              type="checkbox"
              class="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <span>記住我</span>
          </label>
          <a href="#" class="text-blue-600 hover:underline">忘記密碼？</a>
        </div>

        <p v-if="error" class="text-sm text-red-600" role="alert">{{ error }}</p>

        <button
          type="submit"
          :disabled="loading"
          class="w-full rounded-lg bg-blue-600 py-3 font-medium text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {{ loading ? '登入中...' : '登入' }}
        </button>
      </form>

      <p class="mt-6 flex items-start gap-2 text-sm text-gray-500">
        <span aria-hidden="true">💡</span>
        <span>提示：輸入任意電子郵件和密碼即可登入</span>
      </p>

      <p class="mt-6 text-center text-sm text-gray-600">
        還沒有帳號？
        <a href="#" class="font-medium text-blue-600 hover:underline">立即註冊</a>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import FormInput from '@/components/FormInput.vue'
import { useLoginForm } from '@/composables/useLoginForm'

const { form, loading, error, submit } = useLoginForm()

function handleSubmit() {
  submit().catch(() => {})
}
</script>
