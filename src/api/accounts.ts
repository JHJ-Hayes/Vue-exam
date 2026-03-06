import { apiClient } from './client'
import type { Account, AccountFormDto } from '@/types'

// 取得帳號列表
export async function getAccounts(): Promise<Account[]> {
  const { data } = await apiClient.get<Account[]>('/accounts')
  return Array.isArray(data) ? data : []
}

// 取得單比帳號
export async function getAccountById(id: string | number): Promise<Account> {
  const { data } = await apiClient.get<Account>(`/account/${id}`)
  return data
}

// 新增
export async function createAccount(body: AccountFormDto): Promise<Account> {
  const { data } = await apiClient.post<Account>('/create-account', body)
  return data
}

// 更新
export async function updateAccount(
  id: string | number,
  body: Partial<AccountFormDto>
): Promise<Account> {
  const { data } = await apiClient.patch<Account>(`/update-account/${id}`, body)
  return data
}

// 刪除
export async function deleteAccount(id: string | number): Promise<void> {
  await apiClient.delete(`/delete-account/${id}`)
}
