<script setup lang="ts">
import { RouterLink } from 'vue-router'

interface MenuItem {
  name: string
  label: string
}

const menus: MenuItem[] = [
  { name: 'deposit-withdraw', label: 'Deposit / Withdraw' },
  { name: 'transaction', label: 'Transaction' }
]

const emit = defineEmits<{
  (e: 'navigate'): void
}>()
</script>

<template>
  <nav class="d-grid gap-2">
    <RouterLink
      v-for="menu in menus"
      :key="menu.name"
      v-slot="{ isActive, navigate }"
      :to="{ name: menu.name }"
      custom
    >
      <button
        type="button"
        class="btn text-center py-2 fw-semibold border-0"
        :class="isActive ? 'btn-dark text-white' : 'btn-light text-dark bg-transparent'"
        @click="
          navigate($event);
          emit('navigate')
        "
      >
        {{ menu.label }}
      </button>
    </RouterLink>
  </nav>
</template>
