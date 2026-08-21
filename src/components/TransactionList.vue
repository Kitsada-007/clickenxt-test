<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import AmountInput from '@/components/AmountInput.vue'
import BaseModal from '@/components/BaseModal.vue'
import { useAccountStore } from '@/stores/account'
import { formatDateTime, formatMoney, validateAmount } from '@/utils/format'
import type { Transaction } from '@/types'

const account = useAccountStore()

const PAGE_SIZE = 5
const page = ref<number>(1)
const filterType = ref<'all' | 'deposit' | 'withdraw'>('all')

const filteredTransactions = computed<Transaction[]>(() => {
  if (filterType.value === 'all') return account.sortedTransactions
  return account.sortedTransactions.filter((tx) => tx.type === filterType.value)
})

const totalPages = computed<number>(() =>
  Math.max(1, Math.ceil(filteredTransactions.value.length / PAGE_SIZE))
)
const pagedTransactions = computed<Transaction[]>(() =>
  filteredTransactions.value.slice((page.value - 1) * PAGE_SIZE, page.value * PAGE_SIZE)
)
const rangeStart = computed<number>(() =>
  filteredTransactions.value.length === 0 ? 0 : (page.value - 1) * PAGE_SIZE + 1
)
const rangeEnd = computed<number>(() =>
  Math.min(page.value * PAGE_SIZE, filteredTransactions.value.length)
)

watch(filterType, () => {
  page.value = 1
})

watch(totalPages, (max) => {
  if (page.value > max) page.value = max
})

/* ---- Edit ---- */
const editing = ref<Transaction | null>(null)
const editAmount = ref<string>('')
const editError = ref<string>('')

function openEdit(tx: Transaction): void {
  editing.value = tx
  editAmount.value = String(tx.amount)
  editError.value = ''
}

function saveEdit(): void {
  if (!editing.value) return

  editError.value = validateAmount(editAmount.value)
  if (editError.value) return

  const result = account.updateTransaction(editing.value.id, Number(editAmount.value))
  if (!result.success) {
    editError.value = result.message || 'ไม่สามารถแก้ไขได้'
    return
  }
  editing.value = null
}

/* ---- Delete ---- */
const deleting = ref<Transaction | null>(null)
const deleteError = ref<string>('')

function openDelete(tx: Transaction): void {
  deleting.value = tx
  deleteError.value = ''
}

function confirmDelete(): void {
  if (!deleting.value) return

  const result = account.deleteTransaction(deleting.value.id)
  if (!result.success) {
    deleteError.value = result.message || 'ไม่สามารถลบได้'
    return
  }
  deleting.value = null
}
</script>

<template>
  <section>
    <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
      <h1 class="h5 fw-bold mb-0 text-dark">ประวัติรายการฝากถอน</h1>
      <span class="text-secondary fw-semibold">
        ยอดเงินคงเหลือ {{ formatMoney(account.balance) }} บาท
      </span>
    </div>

    <!-- Summary Cards -->
    <div class="row g-2 mb-4">
      <div class="col-12 col-sm-4">
        <div class="card border bg-white shadow-sm h-100">
          <div class="card-body py-2 px-3">
            <small class="text-muted d-block">ยอดฝากรวม</small>
            <span class="fs-5 fw-bold text-success">+{{ formatMoney(account.totalDeposit) }}</span>
            <small class="text-muted ms-1">บาท</small>
          </div>
        </div>
      </div>
      <div class="col-12 col-sm-4">
        <div class="card border bg-white shadow-sm h-100">
          <div class="card-body py-2 px-3">
            <small class="text-muted d-block">ยอดถอนรวม</small>
            <span class="fs-5 fw-bold text-danger">-{{ formatMoney(account.totalWithdraw) }}</span>
            <small class="text-muted ms-1">บาท</small>
          </div>
        </div>
      </div>
      <div class="col-12 col-sm-4">
        <div class="card border bg-white shadow-sm h-100">
          <div class="card-body py-2 px-3">
            <small class="text-muted d-block">รายการทั้งหมด</small>
            <span class="fs-5 fw-bold text-dark">{{ formatMoney(account.transactionCount) }}</span>
            <small class="text-muted ms-1">รายการ</small>
          </div>
        </div>
      </div>
    </div>

    <!-- Filter Buttons -->
    <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
      <div class="btn-group btn-group-sm" role="group" aria-label="Filter transactions">
        <button
          type="button"
          class="btn"
          :class="filterType === 'all' ? 'btn-dark' : 'btn-outline-secondary'"
          @click="filterType = 'all'"
        >
          ทั้งหมด
        </button>
        <button
          type="button"
          class="btn"
          :class="filterType === 'deposit' ? 'btn-success' : 'btn-outline-success'"
          @click="filterType = 'deposit'"
        >
          เฉพาะฝาก
        </button>
        <button
          type="button"
          class="btn"
          :class="filterType === 'withdraw' ? 'btn-danger' : 'btn-outline-danger'"
          @click="filterType = 'withdraw'"
        >
          เฉพาะถอน
        </button>
      </div>

      <small class="text-secondary">
        พบ {{ filteredTransactions.length }} รายการ
      </small>
    </div>

    <!-- Mobile: Card list -->
    <div class="d-md-none mb-3">
      <p
        v-if="filteredTransactions.length === 0"
        class="text-center text-secondary py-4 mb-0"
      >
        {{
          account.transactionCount === 0
            ? 'ยังไม่มีรายการฝาก-ถอน เริ่มทำรายการได้ที่เมนู Deposit / Withdraw'
            : 'ไม่พบรายการที่ตรงตามตัวกรอง'
        }}
      </p>

      <div v-for="tx in pagedTransactions" :key="tx.id" class="card shadow-sm mb-2">
        <div class="card-body py-2 px-3">
          <div class="d-flex justify-content-between align-items-center gap-2">
            <small class="text-secondary">{{ formatDateTime(tx.datetime) }}</small>
            <small :class="tx.type === 'deposit' ? 'text-success fw-bold' : 'text-danger fw-bold'">
              {{ tx.type === 'deposit' ? 'ฝาก' : 'ถอน' }}
            </small>
          </div>
          <div class="d-flex justify-content-between align-items-center gap-2 mt-1">
            <span class="fw-bold">{{ formatMoney(tx.amount) }} บาท</span>
            <div class="btn-group btn-group-sm">
              <button type="button" class="btn btn-dark fw-semibold" @click="openEdit(tx)">
                Edit
              </button>
              <button
                type="button"
                class="btn btn-outline-dark fw-semibold"
                @click="openDelete(tx)"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Desktop: Table -->
    <div class="table-responsive d-none d-md-block">
      <table class="table table-bordered table-hover align-middle mb-3">
        <thead class="table-light">
          <tr>
            <th scope="col" class="text-nowrap fw-semibold">Datetime</th>
            <th scope="col" class="text-end text-nowrap fw-semibold">Amount</th>
            <th scope="col" class="text-nowrap fw-semibold">Status</th>
            <th scope="col" class="d-none d-sm-table-cell text-nowrap fw-semibold">Email</th>
            <th scope="col" class="text-center text-nowrap fw-semibold">Action</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="filteredTransactions.length === 0">
            <td colspan="5" class="text-center text-secondary py-4">
              {{
                account.transactionCount === 0
                  ? 'ยังไม่มีรายการฝาก-ถอน เริ่มทำรายการได้ที่เมนู Deposit / Withdraw'
                  : 'ไม่พบรายการที่ตรงตามตัวกรอง'
              }}
            </td>
          </tr>

          <tr v-for="tx in pagedTransactions" :key="tx.id">
            <td class="text-nowrap">{{ formatDateTime(tx.datetime) }}</td>
            <td class="text-end fw-semibold">{{ formatMoney(tx.amount) }}</td>
            <td :class="tx.type === 'deposit' ? 'text-success fw-bold' : 'text-danger fw-bold'">
              {{ tx.type === 'deposit' ? 'ฝาก' : 'ถอน' }}
            </td>
            <td class="d-none d-sm-table-cell">{{ tx.email }}</td>
            <td>
              <div class="d-flex justify-content-center gap-2">
                <button
                  type="button"
                  class="btn btn-dark btn-sm fw-semibold px-2"
                  @click="openEdit(tx)"
                >
                  Edit
                </button>
                <button
                  type="button"
                  class="btn btn-dark btn-sm fw-semibold px-2"
                  @click="openDelete(tx)"
                >
                  Delete
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="d-flex flex-wrap align-items-center justify-content-between gap-2">
      <small class="text-secondary">
        แสดง {{ rangeStart }} ถึง {{ rangeEnd }} จาก {{ filteredTransactions.length }} รายการ
      </small>

      <div v-if="totalPages > 1" class="btn-group btn-group-sm">
        <button
          type="button"
          class="btn btn-outline-dark"
          :disabled="page === 1"
          @click="page -= 1"
        >
          ก่อนหน้า
        </button>
        <button type="button" class="btn btn-outline-dark" disabled>
          {{ page }} / {{ totalPages }}
        </button>
        <button
          type="button"
          class="btn btn-outline-dark"
          :disabled="page === totalPages"
          @click="page += 1"
        >
          ถัดไป
        </button>
      </div>
    </div>

    <BaseModal
      v-if="editing"
      :title="`แก้ไขจำนวนเงิน${editing.type === 'deposit' ? 'ฝาก' : 'ถอน'}`"
      @close="editing = null"
    >
      <p class="mb-1 text-secondary">ของวันที่ {{ formatDateTime(editing.datetime) }}</p>
      <p class="mb-3 text-secondary">จากอีเมล {{ editing.email }}</p>

      <div class="mb-3">
        <label for="edit-amount" class="form-label fw-semibold">
          จำนวนเงิน <span class="text-danger">*</span>
        </label>
        <AmountInput id="edit-amount" v-model="editAmount" :invalid="Boolean(editError)" />
        <div v-if="editError" class="invalid-feedback d-block">{{ editError }}</div>
        <div v-else class="form-text">กรอกได้เฉพาะตัวเลข ไม่เกิน 100,000 บาท</div>
      </div>

      <template #actions>
        <button type="button" class="btn btn-dark px-4 fw-semibold" @click="saveEdit">ยืนยัน</button>
        <button
          type="button"
          class="btn btn-link text-secondary text-decoration-none"
          @click="editing = null"
        >
          ยกเลิก
        </button>
      </template>
    </BaseModal>

    <BaseModal v-if="deleting" title="ยืนยันการลบ" @close="deleting = null">
      <p class="mb-1">
        จำนวนเงิน{{ deleting.type === 'deposit' ? 'ฝาก' : 'ถอน' }}
        {{ formatMoney(deleting.amount) }} บาท
      </p>
      <p class="mb-1">ของวันที่ {{ formatDateTime(deleting.datetime) }}</p>
      <p class="mb-0">จากอีเมล {{ deleting.email }}</p>
      <div v-if="deleteError" class="alert alert-danger py-2 mt-3 mb-0">{{ deleteError }}</div>

      <template #actions>
        <button type="button" class="btn btn-dark px-4 fw-semibold" @click="confirmDelete">
          ยืนยัน
        </button>
        <button
          type="button"
          class="btn btn-link text-secondary text-decoration-none"
          @click="deleting = null"
        >
          ยกเลิก
        </button>
      </template>
    </BaseModal>
  </section>
</template>
