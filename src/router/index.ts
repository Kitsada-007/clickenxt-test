import {
  createRouter,
  createWebHashHistory,
  type RouteRecordRaw,
  type RouteLocationNormalized
} from 'vue-router'
import { isAuthenticated } from '@/services/auth'

import LoginView from '@/views/LoginView.vue'
import MainView from '@/views/MainView.vue'
import DepositWithdraw from '@/components/DepositWithdraw.vue'
import TransactionList from '@/components/TransactionList.vue'

const routes: RouteRecordRaw[] = [
  { path: '/', redirect: '/deposit-withdraw' },
  {
    path: '/login',
    name: 'login',
    component: LoginView,
    meta: { guestOnly: true, title: 'เข้าสู่ระบบ' }
  },
  {
    path: '/',
    component: MainView,
    meta: { requiresAuth: true },
    children: [
      {
        path: 'deposit-withdraw',
        name: 'deposit-withdraw',
        component: DepositWithdraw,
        meta: { title: 'ฝาก-ถอนเงิน' }
      },
      {
        path: 'transaction',
        name: 'transaction',
        component: TransactionList,
        meta: { title: 'ประวัติรายการ' }
      }
    ]
  },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

router.beforeEach((to: RouteLocationNormalized) => {
  const loggedIn = isAuthenticated()

  if (to.meta.requiresAuth && !loggedIn) return { name: 'login' }
  if (to.meta.guestOnly && loggedIn) return { name: 'deposit-withdraw' }
  return true
})

router.afterEach((to) => {
  const pageTitle = (to.meta.title as string) || ''
  document.title = pageTitle ? `Clicknext | ${pageTitle}` : 'Clicknext'
})

export default router
