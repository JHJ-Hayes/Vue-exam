import axios, { type AxiosInstance, type InternalAxiosRequestConfig } from 'axios'

const BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? 'https://api-frontend-interview-server.metcfire.com.tw'

export const apiClient: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// 先看 .env 有沒有設 沒有在從 localStorage 拿（登入時存的）
function getInterviewerName(): string {
  const fromEnv = import.meta.env.VITE_INTERVIEWER_NAME
  if (fromEnv && typeof fromEnv === 'string') return fromEnv.trim()
  return localStorage.getItem('interviewerName') ?? ''
}

// 每個request都要interviewerName
apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const name = getInterviewerName()
  if (!name?.trim()) {
    return Promise.reject(new Error('請先登入（在登入頁輸入電子郵件並按登入）'))
  }
  config.headers['interviewerName'] = name.trim()
  return config
})

// 401就清掉身份
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('interviewerName')
      window.dispatchEvent(new CustomEvent('auth:logout'))
    }
    return Promise.reject(error)
  }
)

// 報錯 
export function getApiErrorMessage(error: unknown): string {
  const err = error as { response?: { status: number; data?: unknown }; message?: string }
  if (err.response?.data != null) {
    const data = err.response.data as Record<string, unknown>
    if (typeof data.message === 'string') return data.message
    if (typeof data.error === 'string') return data.error
    if (err.response.status === 500) return `伺服器錯誤 (500)，請稍後再試。後端回傳：${JSON.stringify(data)}`
  }
  if (err.response?.status === 500) return '伺服器錯誤 (500)，請稍後再試。'
  return err.message ?? '請求失敗'
}
