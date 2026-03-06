<template>
  <div>
    <label v-if="label" :for="id" class="mb-1 block text-sm font-medium text-gray-700">
      {{ label }}
    </label>
    <input
      :id="id"
      v-model="model"
      :type="type"
      :required="required"
      :placeholder="placeholder"
      :disabled="disabled"
      class="w-full rounded border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:bg-gray-100 disabled:text-gray-500 sm:text-sm"
      :aria-invalid="!!errorMessage"
      :aria-describedby="errorMessage ? `${id}-error` : undefined"
    />
    <p
      v-if="errorMessage"
      :id="`${id}-error`"
      class="mt-1 text-sm text-red-600"
      role="alert"
    >
      {{ errorMessage }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { useId } from 'vue'

const props = withDefaults(
  defineProps<{
    label?: string
    type?: string
    placeholder?: string
    required?: boolean
    disabled?: boolean
    errorMessage?: string
    id?: string
  }>(),
  {
    type: 'text',
    required: false,
    disabled: false
  }
)

const instanceId = useId()
const id = props.id ?? instanceId
const model = defineModel<string>({ default: '' })
</script>
