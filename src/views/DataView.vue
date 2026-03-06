<template>
  <div class="w-full">
    <div class="mb-4 flex flex-wrap items-center justify-between gap-4">
      <h1 class="text-2xl font-bold text-gray-800">帳號列表</h1>
      <button
        type="button"
        class="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        @click="showCreateForm = !showCreateForm"
      >
        {{ showCreateForm ? '取消' : '新增帳號' }}
      </button>
    </div>

    <!-- 新增帳號表單 -->
    <div
      v-if="showCreateForm"
      class="mb-6 rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
    >
      <h2 class="mb-4 text-lg font-semibold text-gray-800">新增帳號</h2>
      <form class="grid gap-4 sm:grid-cols-2" @submit.prevent="handleCreate">
        <FormInput
          v-model="createForm.name"
          label="姓名"
          placeholder="請輸入姓名"
          required
        />
        <FormInput
          v-model="createForm.email"
          label="電子郵件"
          type="email"
          placeholder="請輸入電子郵件"
          required
        />
        <div>
          <label class="mb-1 block text-sm font-medium text-gray-700">角色等級</label>
          <select
            v-model="createForm.roleLevel"
            required
            class="w-full rounded border border-gray-300 px-3 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="" disabled>請選擇</option>
            <option v-for="opt in roleLevelOptions" :key="opt.value" :value="opt.value">
              {{ opt.label }}
            </option>
          </select>
        </div>
        <div>
          <label class="mb-1 block text-sm font-medium text-gray-700">狀態</label>
          <select
            v-model="createForm.status"
            required
            class="w-full rounded border border-gray-300 px-3 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="" disabled>請選擇</option>
            <option v-for="opt in statusOptions" :key="opt.value" :value="opt.value">
              {{ opt.label }}
            </option>
          </select>
        </div>
        <div class="flex items-end sm:col-span-2">
          <button
            type="submit"
            :disabled="createLoading"
            class="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {{ createLoading ? '送出中...' : '送出' }}
          </button>
          <p v-if="createError" class="ml-4 text-sm text-red-600">{{ createError }}</p>
        </div>
      </form>
    </div>

    <!-- 編輯帳號（使用者權限） -->
    <div
      v-if="editingAccount"
      class="mb-6 rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
    >
      <h2 class="mb-4 text-lg font-semibold text-gray-800">編輯使用者權限</h2>
      <form class="grid gap-4 sm:grid-cols-2" @submit.prevent="handleUpdate">
        <FormInput
          v-model="editForm.name"
          label="姓名"
          placeholder="請輸入姓名"
          required
        />
        <FormInput
          v-model="editForm.email"
          label="電子郵件"
          type="email"
          placeholder="請輸入電子郵件"
          required
        />
        <div>
          <label class="mb-1 block text-sm font-medium text-gray-700">角色等級</label>
          <select
            v-model="editForm.roleLevel"
            required
            class="w-full rounded border border-gray-300 px-3 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="" disabled>請選擇</option>
            <option v-for="opt in roleLevelOptions" :key="opt.value" :value="opt.value">
              {{ opt.label }}
            </option>
          </select>
        </div>
        <div>
          <label class="mb-1 block text-sm font-medium text-gray-700">狀態</label>
          <select
            v-model="editForm.status"
            required
            class="w-full rounded border border-gray-300 px-3 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="" disabled>請選擇</option>
            <option v-for="opt in statusOptions" :key="opt.value" :value="opt.value">
              {{ opt.label }}
            </option>
          </select>
        </div>
        <div class="flex items-end gap-2 sm:col-span-2">
          <button
            type="submit"
            :disabled="editLoading"
            class="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {{ editLoading ? '更新中...' : '更新' }}
          </button>
          <button
            type="button"
            class="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            @click="editingAccount = null"
          >
            取消
          </button>
          <p v-if="editError" class="ml-2 text-sm text-red-600">{{ editError }}</p>
        </div>
      </form>
    </div>

    <!-- 搜尋帳號：姓名、郵件、角色 -->
    <div
      v-if="status === ApiStatus.Success && list.length > 0"
      class="mb-4 rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
    >
      <h2 class="mb-3 text-sm font-semibold text-gray-700">搜尋帳號</h2>
      <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <FormInput
          v-model="searchName"
          label="姓名"
          placeholder="依姓名篩選"
        />
        <FormInput
          v-model="searchEmail"
          label="郵件"
          type="text"
          placeholder="依郵件篩選"
        />
        <div>
          <label class="mb-1 block text-sm font-medium text-gray-700">角色</label>
          <select
            v-model="searchRole"
            class="w-full rounded border border-gray-300 px-3 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="">全部</option>
            <option v-for="opt in roleLevelOptions" :key="opt.value" :value="opt.value">
              {{ opt.label }}
            </option>
          </select>
        </div>
        <div class="flex items-end">
          <button
            type="button"
            class="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            @click="clearSearch"
          >
            清除
          </button>
        </div>
      </div>
      <p v-if="filteredList.length !== list.length" class="mt-2 text-sm text-gray-500">
        符合條件：{{ filteredList.length }} / {{ list.length }} 筆
      </p>
      <div class="mt-4 flex flex-wrap gap-6 border-t border-gray-200 pt-4">
        <span class="text-sm text-gray-600">帳號數量：<strong class="text-gray-900">{{ filteredList.length }}</strong></span>
        <span class="text-sm text-gray-600">啟用數量：<strong class="text-green-700">{{ enabledCount }}</strong></span>
        <span class="text-sm text-gray-600">停用數量：<strong class="text-gray-600">{{ disabledCount }}</strong></span>
      </div>
    </div>

    <LoadingSpinner v-if="status === ApiStatus.Loading" message="載入中..." />
    <div v-else-if="status === ApiStatus.Error" class="rounded-lg bg-red-50 p-4 text-red-700" role="alert">
      {{ errorMessage }}
    </div>
    <div v-else class="overflow-hidden rounded-lg border border-gray-200 bg-white shadow">
      <ul class="divide-y divide-gray-200">
        <AccountListItem
          v-for="account in filteredList"
          :key="account.id"
          :account="account"
          @select="onSelectAccount"
          @edit="onEditAccount"
          @delete="onDeleteAccount"
        />
      </ul>
      <div v-if="filteredList.length === 0" class="px-4 py-8 text-center text-gray-500">
        {{ list.length === 0 ? '尚無帳號資料' : '尚無符合條件的帳號' }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, computed } from 'vue'
import AccountListItem from '@/components/AccountListItem.vue'
import FormInput from '@/components/FormInput.vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'
import { useAccountList } from '@/composables/useAccountList'
import { createAccount, updateAccount, deleteAccount } from '@/api/accounts'
import { getApiErrorMessage } from '@/api/client'
import type { Account, AccountFormDto } from '@/types'
import { ApiStatus, RoleLevel, AccountStatus } from '@/types'

const { list, status, errorMessage, load, ApiStatus } = useAccountList()

const showCreateForm = ref(false)
const createLoading = ref(false)
const createError = ref('')

const editingAccount = ref<Account | null>(null)
const editLoading = ref(false)
const editError = ref('')
const editForm = reactive<AccountFormDto>({
  name: '',
  email: '',
  roleLevel: RoleLevel.User,
  status: AccountStatus.On
})

const createForm = reactive<AccountFormDto>({
  name: '',
  email: '',
  roleLevel: RoleLevel.User,
  status: AccountStatus.On
})

const searchName = ref('')
const searchEmail = ref('')
const searchRole = ref('')

const filteredList = computed(() => {
  let result = [...list.value]
  const name = searchName.value.trim().toLowerCase()
  const email = searchEmail.value.trim().toLowerCase()
  const role = searchRole.value
  if (name) {
    result = result.filter((a) => String(a.name ?? '').toLowerCase().includes(name))
  }
  if (email) {
    result = result.filter((a) => String(a.email ?? '').toLowerCase().includes(email))
  }
  if (role) {
    result = result.filter((a) => a.roleLevel === role)
  }
  return result
})

const enabledCount = computed(() =>
  filteredList.value.filter((a) => a.status === AccountStatus.On).length
)
const disabledCount = computed(() =>
  filteredList.value.filter((a) => a.status === AccountStatus.Off).length
)

function clearSearch() {
  searchName.value = ''
  searchEmail.value = ''
  searchRole.value = ''
}

const roleLevelOptions = computed(() => [
  { value: RoleLevel.Admin, label: 'ADMIN' },
  { value: RoleLevel.Editor, label: 'EDITOR' },
  { value: RoleLevel.User, label: 'USER' },
  { value: RoleLevel.Client, label: 'CLIENT' }
])

const statusOptions = computed(() => [
  { value: AccountStatus.On, label: 'ON（啟用）' },
  { value: AccountStatus.Off, label: 'OFF（停用）' }
])

async function handleCreate() {
  createError.value = ''
  if (!createForm.name.trim() || !createForm.email.trim()) {
    createError.value = '請填寫姓名與電子郵件'
    return
  }
  createLoading.value = true
  try {
    await createAccount({
      name: createForm.name.trim(),
      email: createForm.email.trim(),
      roleLevel: createForm.roleLevel,
      status: createForm.status
    })
    showCreateForm.value = false
    createForm.name = ''
    createForm.email = ''
    createForm.roleLevel = RoleLevel.User
    createForm.status = AccountStatus.On
    await load()
  } catch (e: unknown) {
    createError.value = getApiErrorMessage(e)
  } finally {
    createLoading.value = false
  }
}

function openEditForm(account: Account) {
  editingAccount.value = account
  editForm.name = (account.name as string) ?? ''
  editForm.email = (account.email as string) ?? ''
  editForm.roleLevel = (account.roleLevel as RoleLevel) ?? RoleLevel.User
  editForm.status = (account.status as AccountStatus) ?? AccountStatus.On
  editError.value = ''
}

async function handleUpdate() {
  if (!editingAccount.value) return
  editError.value = ''
  if (!editForm.name.trim() || !editForm.email.trim()) {
    editError.value = '請填寫姓名與電子郵件'
    return
  }
  editLoading.value = true
  try {
    await updateAccount(editingAccount.value.id, {
      name: editForm.name.trim(),
      email: editForm.email.trim(),
      roleLevel: editForm.roleLevel,
      status: editForm.status
    })
    editingAccount.value = null
    await load()
  } catch (e: unknown) {
    editError.value = getApiErrorMessage(e)
  } finally {
    editLoading.value = false
  }
}

function onSelectAccount(account: Account) {
  console.log('Selected:', account)
}

function onEditAccount(account: Account) {
  openEditForm(account)
}

async function onDeleteAccount(account: Account) {
  if (!confirm(`確定要刪除「${account.name ?? account.id}」嗎？`)) return
  try {
    await deleteAccount(account.id)
    await load()
  } catch (e: unknown) {
    alert(getApiErrorMessage(e))
  }
}
</script>
