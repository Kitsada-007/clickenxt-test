<script setup lang="ts">
import { computed } from 'vue'
import { formatMoney, sanitizeAmountInput } from '@/utils/format'

interface Props {
  modelValue?: string | number
  id?: string
  placeholder?: string
  invalid?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  id: 'amount',
  placeholder: 'กรอกจำนวนเงิน',
  invalid: false
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()

const displayValue = computed<string>(() =>
  props.modelValue === '' || props.modelValue === null || props.modelValue === undefined
    ? ''
    : formatMoney(props.modelValue)
)

function onInput(event: Event): void {
  const target = event.target as HTMLInputElement
  const clean = sanitizeAmountInput(target.value)
  target.value = clean === '' ? '' : formatMoney(clean)
  emit('update:modelValue', clean)
}

/** กันการพิมพ์ตัวอักษรที่ไม่ใช่ตัวเลขตั้งแต่ต้น */
function onKeypress(event: KeyboardEvent): void {
  if (!/\d/.test(event.key)) event.preventDefault()
}

function onPaste(event: ClipboardEvent): void {
  event.preventDefault()
  const clipboard = event.clipboardData || (window as unknown as { clipboardData?: DataTransfer }).clipboardData
  const text = clipboard ? clipboard.getData('text') : ''
  emit('update:modelValue', sanitizeAmountInput(text))
}
</script>

<template>
  <input
    :id="id"
    type="text"
    inputmode="numeric"
    autocomplete="off"
    class="form-control form-control-lg"
    :class="{ 'is-invalid': invalid }"
    :placeholder="placeholder"
    :value="displayValue"
    @input="onInput"
    @keypress="onKeypress"
    @paste="onPaste"
  />
</template>
