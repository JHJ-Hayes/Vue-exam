import { ref, onMounted } from 'vue'
import { getAccounts } from '@/api/accounts'
import { getApiErrorMessage } from '@/api/client'
import type { Account } from '@/types'
import { ApiStatus } from '@/types'

// 帳號列表的資料跟 loading/error 放這邊 跟畫面分開
export function useAccountList() {
  const list = ref<Account[]>([])
  const status = ref<ApiStatus>(ApiStatus.Idle)
  const errorMessage = ref('')

  async function load() {
    status.value = ApiStatus.Loading
    errorMessage.value = ''
    try {
      list.value = await getAccounts()
      status.value = ApiStatus.Success
    } catch (e: unknown) {
      status.value = ApiStatus.Error
      const err = e as { response?: { status: number } }
      if (err.response?.status === 401) {
        errorMessage.value = '請先登入（設定電子郵件／身份）'
      } else {
        errorMessage.value = getApiErrorMessage(e)
      }
    }
  }

  onMounted(load)

  return { list, status, errorMessage, load, ApiStatus }
}
