<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'

interface Props {
  title?: string
}

withDefaults(defineProps<Props>(), {
  title: ''
})

const emit = defineEmits<{
  (e: 'close'): void
}>()

function onKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape') emit('close')
}

onMounted(() => {
  document.addEventListener('keydown', onKeydown)
  document.body.style.overflow = 'hidden'
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <div
      class="modal fade show d-block"
      tabindex="-1"
      role="dialog"
      aria-modal="true"
      style="background-color: rgba(0, 0, 0, 0.5);"
      @click.self="emit('close')"
    >
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content shadow border">
          <div v-if="title" class="modal-header border-0 pb-0">
            <h5 class="modal-title fw-bold fs-6">{{ title }}</h5>
            <button
              type="button"
              class="btn-close"
              aria-label="Close"
              @click="emit('close')"
            ></button>
          </div>
          <div class="modal-body pt-3 pb-2">
            <slot />
          </div>
          <div class="modal-footer border-0 pt-0 justify-content-start gap-2">
            <slot name="actions" />
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>
