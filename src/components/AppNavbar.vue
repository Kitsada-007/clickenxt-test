<script setup lang="ts">
import { computed } from 'vue'
import { getCurrentUser } from '@/services/auth'

const user = computed(() => getCurrentUser())

defineEmits<{
  (e: 'toggle-menu'): void
  (e: 'logout'): void
}>()
</script>

<template>
  <nav class="navbar navbar-expand bg-white border-bottom border-dark border-2 px-3 py-2">
    <div class="container-fluid d-flex align-items-center p-0">
      <button
        type="button"
        class="btn btn-link text-dark p-0 me-3 d-md-none text-decoration-none"
        aria-label="เปิดเมนู"
        @click="$emit('toggle-menu')"
      >
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
      </button>

      <span class="navbar-brand mb-0 h1 fw-bold fs-4 text-dark">Clicknext</span>

      <div class="ms-auto d-flex align-items-center gap-3">
        <span
          v-if="user?.email"
          class="badge bg-light text-dark border d-none d-sm-inline-flex align-items-center gap-1 px-2 py-2 fw-normal"
        >
          <svg
            width="14"
            height="14"
            fill="currentColor"
            viewBox="0 0 16 16"
            aria-hidden="true"
          >
            <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" />
            <path
              fill-rule="evenodd"
              d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1z"
            />
          </svg>
          {{ user.email }}
        </span>

        <button
          type="button"
          class="btn btn-dark btn-sm px-3 fw-semibold"
          @click="$emit('logout')"
        >
          Logout
        </button>
      </div>
    </div>
  </nav>
</template>
