<template>
  <li class="flex items-center justify-between gap-4 px-4 py-3 transition-colors hover:bg-gray-50 sm:px-6">
    <div class="min-w-0 flex-1 cursor-pointer" @click="emit('select', account)">
      <div class="font-medium text-gray-900">{{ account.name ?? account.id }}</div>
      <div v-if="account.email" class="mt-1 text-sm text-gray-500">{{ account.email }}</div>
      <div class="mt-1 flex flex-wrap gap-2 text-xs">
        <span
          v-if="account.roleLevel"
          class="rounded bg-gray-100 px-2 py-0.5 text-gray-700"
        >
          {{ account.roleLevel }}
        </span>
        <span
          v-if="account.status"
          class="rounded px-2 py-0.5"
          :class="statusClass(account.status)"
        >
          {{ account.status }}
        </span>
      </div>
    </div>
    <div class="flex shrink-0 gap-2">
      <button
        type="button"
        class="rounded px-3 py-1.5 text-sm font-medium text-blue-600 hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
        @click.stop="emit('edit', account)"
      >
        編輯
      </button>
      <button
        type="button"
        class="rounded px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-500"
        @click.stop="emit('delete', account)"
      >
        刪除
      </button>
    </div>
  </li>
</template>

<script setup lang="ts">
import type { Account } from '@/types'
import { AccountStatus } from '@/types'

defineProps<{
  account: Account
}>()

const emit = defineEmits<{
  select: [account: Account]
  edit: [account: Account]
  delete: [account: Account]
}>()

function statusClass(status: string) {
  switch (status) {
    case AccountStatus.On:
      return 'bg-green-100 text-green-800'
    case AccountStatus.Off:
      return 'bg-gray-100 text-gray-600'
    default:
      return 'bg-gray-100 text-gray-700'
  }
}
</script>
