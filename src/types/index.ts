// 型別都對照 Swagger 文件 枚舉值要跟文件上一樣
// https://api-frontend-interview-server.metcfire.com.tw/api-docs

// 角色等級
export enum RoleLevel {
  Admin = 'ADMIN',
  Editor = 'EDITOR',
  User = 'USER',
  Client = 'CLIENT'
}

// 帳號啟停用
export enum AccountStatus {
  On = 'ON',
  Off = 'OFF'
}

// 新增/編輯帳號
export interface AccountFormDto {
  name: string
  email: string
  roleLevel: RoleLevel
  status: AccountStatus
}

// API 回傳的帳號資料
export interface Account {
  id: string
  name?: string
  email?: string
  roleLevel?: RoleLevel
  status?: AccountStatus
  createdAt?: string
  updatedAt?: string
  [key: string]: unknown
}

export interface LoginRequest {
  interviewerName: string
}

// 登入電子郵件及密碼 
export interface LoginFormFields {
  email: string
  password: string
  rememberMe?: boolean
}

// 登入後名字
export interface LoginResponse {
  interviewerName: string
}

// API狀態
export enum ApiStatus {
  Idle = 'idle',
  Loading = 'loading',
  Success = 'success',
  Error = 'error'
}

// 表單驗證錯得欄位跟訊息
export type FormErrors = Record<string, string>
