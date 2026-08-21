<script setup lang="ts">
import { computed, ref } from 'vue'
import AmountInput from '@/components/AmountInput.vue'
import BaseModal from '@/components/BaseModal.vue'
import { useAccountStore } from '@/stores/account'
import { getCurrentUser } from '@/services/auth'
import { formatMoney, validateAmount } from '@/utils/format'
import type { TransactionType } from '@/types'

const account = useAccountStore()
const user = getCurrentUser()

const amount = ref<string>('')
const error = ref<string>('')
const feedback = ref<string>('')
const pendingType = ref<TransactionType | null>(null)

const presets = [500, 1000, 5000, 10000, 50000, 100000]

const pendingLabel = computed<string>(() => (pendingType.value === 'deposit' ? 'ฝาก' : 'ถอน'))

function addPreset(val: number): void {
  const current = Number(amount.value) || 0
  const next = Math.min(current + val, 100000)
  amount.value = String(next)
  error.value = ''
}

function clearAmount(): void {
  amount.value = ''
  error.value = ''
}

function askConfirm(type: TransactionType): void {
  feedback.value = ''
  error.value = validateAmount(amount.value)
  if (error.value) return

  pendingType.value = type
}

function confirm(): void {
  if (!pendingType.value) return

  const result = account.addTransaction({
    type: pendingType.value,
    amount: Number(amount.value),
    email: user?.email ?? ''
  })

  if (!result.success) {
    error.value = result.message || 'เกิดข้อผิดพลาด'
  } else {
    feedback.value = `${pendingLabel.value}เงิน ${formatMoney(amount.value)} บาท เรียบร้อยแล้ว`
    amount.value = ''
    error.value = ''
  }

  pendingType.value = null
}
</script>

<template>
  <section>
    <h1 class="text-center fw-bold fs-3 mb-4 text-dark">
      จำนวนเงินคงเหลือ {{ formatMoney(account.balance) }} บาท
    </h1>

    <div class="row justify-content-center">
      <div class="col-12 col-sm-10 col-md-8 col-lg-5">
        <div class="mb-3">
          <label for="amount" class="form-label fw-semibold">
            จำนวนเงิน <span class="text-danger">*</span>
          </label>
          <AmountInput id="amount" v-model="amount" :invalid="Boolean(error)" />
          <div v-if="error" class="invalid-feedback d-block">{{ error }}</div>
          <div v-else class="form-text">กรอกได้เฉพาะตัวเลข ไม่เกิน 100,000 บาท</div>

          <!-- Quick Amount Preset Buttons -->
          <div class="d-flex flex-wrap align-items-center gap-1 mt-2">
          
            <button
              v-for="preset in presets"
              :key="preset"
              type="button"
              class="btn btn-outline-secondary btn-sm py-0 px-2"
              @click="addPreset(preset)"
            >
              +{{ formatMoney(preset) }}
            </button>
            <button
              v-if="amount"
              type="button"
              class="btn btn-outline-danger btn-sm py-0 px-2 ms-auto"
              @click="clearAmount"
            >
              ล้างค่า
            </button>
          </div>
        </div>

        <div v-if="feedback" class="alert alert-success py-2 mb-3">{{ feedback }}</div>

        <div class="d-flex justify-content-center gap-3 mt-4">
          <button
            type="button"
            class="btn btn-success btn-lg px-4 fw-semibold"
            @click="askConfirm('deposit')"
          >
            ฝาก
          </button>
          <button
            type="button"
            class="btn btn-danger btn-lg px-4 fw-semibold"
            @click="askConfirm('withdraw')"
          >
            ถอน
          </button>
        </div>
      </div>
    </div>

    <BaseModal v-if="pendingType" title="ยืนยันการฝาก-ถอน" @close="pendingType = null">
      <p class="mb-1">รายการ: {{ pendingLabel }}เงิน</p>
      <p class="mb-0">จำนวนเงิน {{ formatMoney(amount) }} บาท</p>

      <template #actions>
        <button type="button" class="btn btn-dark px-4 fw-semibold" @click="confirm">ยืนยัน</button>
        <button
          type="button"
          class="btn btn-link text-secondary text-decoration-none"
          @click="pendingType = null"
        >
          ยกเลิก
        </button>
      </template>
    </BaseModal>
  </section>
</template>
