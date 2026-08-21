<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, RouterView } from 'vue-router'
import AppNavbar from '@/components/AppNavbar.vue'
import SideMenu from '@/components/SideMenu.vue'
import { logout } from '@/services/auth'

const router = useRouter()
const drawerOpen = ref<boolean>(false)

function onLogout(): void {
  logout()
  drawerOpen.value = false
  router.push({ name: 'login' })
}
</script>

<template>
  <div class="d-flex flex-column min-vh-100 bg-light">
    <AppNavbar @toggle-menu="drawerOpen = !drawerOpen" @logout="onLogout" />

    <div class="flex-grow-1 d-flex">
      <div class="container-fluid p-0 d-flex flex-grow-1">
        <div class="row g-0 w-100 flex-grow-1">
          <aside class="col-md-3 col-lg-2 d-none d-md-block bg-light border-end p-3">
            <SideMenu />
          </aside>

          <main class="col-12 col-md-9 col-lg-10 bg-white p-3 p-md-4">
            <RouterView />
          </main>
        </div>
      </div>
    </div>

    <!-- Mobile Offcanvas Drawer with Bootstrap 5 -->
    <div
      v-if="drawerOpen"
      class="modal-backdrop fade show d-md-none"
      @click="drawerOpen = false"
    ></div>

    <div
      class="offcanvas offcanvas-start d-md-none"
      :class="{ show: drawerOpen, 'd-block': drawerOpen }"
      tabindex="-1"
      :style="{ visibility: drawerOpen ? 'visible' : 'hidden', zIndex: 1055 }"
    >
      <div class="offcanvas-header border-bottom">
        <h5 class="offcanvas-title fw-bold">Menu</h5>
        <button
          type="button"
          class="btn-close text-reset"
          aria-label="Close"
          @click="drawerOpen = false"
        ></button>
      </div>
      <div class="offcanvas-body p-3">
        <SideMenu @navigate="drawerOpen = false" />
        <button
          type="button"
          class="btn btn-outline-secondary w-100 mt-3"
          @click="drawerOpen = false"
        >
          Close
        </button>
      </div>
    </div>
  </div>
</template>
