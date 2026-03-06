<template>
  <div
    class="rounded-lg border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md"
    :class="[paddingClass]"
  >
    <h3 v-if="title" class="mb-2 text-lg font-semibold text-gray-800">{{ title }}</h3>
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    title?: string
    // 要不要用比較緊的 padding
    compact?: boolean
  }>(),
  { title: '', compact: false }
)

const paddingClass = computed(() => (props.compact ? 'p-3' : 'p-4'))
</script>
